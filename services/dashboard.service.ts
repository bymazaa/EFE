import { connectDB } from '@/lib/mongodb';

import { Product } from '@/models/Product';
import { Order } from '@/models/Order';

import { roundMoney } from '@/lib/utils';
import { LOW_STOCK_THRESHOLD } from '@/lib/constants';

/* ============================================================
   Types
============================================================ */

export type DashboardRange =
    | 'today'
    | '3d'
    | '7d'
    | '1m'
    | 'custom';

export interface DashboardDateFilter {
    range: DashboardRange;
    fromDate?: string;
    toDate?: string;
}

export interface DashboardSummaryDTO {
    totalProducts: number;
    activeProducts: number;

    totalOrders: number;
    pendingOrders: number;
    confirmedOrders: number;
    deliveredOrders: number;
    cancelledOrders: number;

    totalRevenue: number;

    pendingPayments: {
        count: number;
        amount: number;
    };

    range: {
        from: Date | null;
        to: Date | null;
        label: string;
    };
}

/* ============================================================
   Date helpers
============================================================ */

function startOfUtcDay(date: Date): Date {
    return new Date(
        Date.UTC(
            date.getUTCFullYear(),
            date.getUTCMonth(),
            date.getUTCDate(),
            0,
            0,
            0,
            0,
        ),
    );
}

function startOfNextUtcDay(date: Date): Date {
    const result = startOfUtcDay(date);

    result.setUTCDate(
        result.getUTCDate() + 1,
    );

    return result;
}

function subtractUtcDays(
    date: Date,
    days: number,
): Date {
    const result = new Date(date);

    result.setUTCDate(
        result.getUTCDate() - days,
    );

    return result;
}

function parseDateInput(
    value?: string,
): Date | null {
    if (!value) {
        return null;
    }

    const match =
        /^\d{4}-\d{2}-\d{2}$/.test(value);

    if (!match) {
        return null;
    }

    const date = new Date(
        `${value}T00:00:00.000Z`,
    );

    if (Number.isNaN(date.getTime())) {
        return null;
    }

    return date;
}

/* ============================================================
   Dashboard range
============================================================ */

function getDashboardDateRange(
    filter?: DashboardDateFilter,
): {
    from: Date | null;
    to: Date | null;
    label: string;
} {
    const now = new Date();

    const today = startOfUtcDay(now);

    const range = filter?.range ?? '7d';

    switch (range) {
        case 'today':
            return {
                from: today,
                to: startOfNextUtcDay(today),
                label: 'Today',
            };

        case '3d': {
            const from = subtractUtcDays(
                today,
                2,
            );

            return {
                from,
                to: startOfNextUtcDay(today),
                label: 'Last 3 days',
            };
        }

        case '7d': {
            const from = subtractUtcDays(
                today,
                6,
            );

            return {
                from,
                to: startOfNextUtcDay(today),
                label: 'Last 7 days',
            };
        }

        case '1m': {
            /*
             * Rolling 30-day period including today.
             */
            const from = subtractUtcDays(
                today,
                29,
            );

            return {
                from,
                to: startOfNextUtcDay(today),
                label: 'Last 1 month',
            };
        }

        case 'custom': {
            const customFrom =
                parseDateInput(
                    filter?.fromDate,
                );

            const customTo =
                parseDateInput(
                    filter?.toDate,
                );

            /*
             * Invalid/incomplete custom range
             * falls back to 7 days.
             */
            if (
                !customFrom ||
                !customTo ||
                customFrom > customTo
            ) {
                const from =
                    subtractUtcDays(
                        today,
                        6,
                    );

                return {
                    from,
                    to: startOfNextUtcDay(today),
                    label: 'Last 7 days',
                };
            }

            return {
                from: customFrom,
                to: startOfNextUtcDay(
                    customTo,
                ),
                label: 'Custom range',
            };
        }

        default:
            return {
                from: subtractUtcDays(
                    today,
                    6,
                ),
                to: startOfNextUtcDay(today),
                label: 'Last 7 days',
            };
    }
}

/* ============================================================
   Order filter
============================================================ */

function buildOrderDateFilter(
    dateRange: {
        from: Date | null;
        to: Date | null;
    },
) {
    if (
        !dateRange.from ||
        !dateRange.to
    ) {
        return {};
    }

    return {
        createdAt: {
            $gte: dateRange.from,
            $lt: dateRange.to,
        },
    };
}

/* ============================================================
   Revenue
============================================================ */

/* ============================================================
   Dashboard summary
============================================================ */

export async function getDashboardSummary(
    filter?: DashboardDateFilter,
): Promise<DashboardSummaryDTO> {
    await connectDB();

    const dateRange = getDashboardDateRange(filter);
    const orderDateFilter = buildOrderDateFilter(dateRange);

    // Calculate related totals in a single pass over each collection.
    const [productRows, orderRows] = await Promise.all([
        Product.aggregate<{ total: number; active: number }>([
            { $match: { deletedAt: null } },
            { $group: {
                _id: null,
                total: { $sum: 1 },
                active: { $sum: { $cond: [{ $eq: ['$isActive', true] }, 1, 0] } },
            } },
        ]),
        Order.aggregate<{
            total: number;
            pending: number;
            confirmed: number;
            delivered: number;
            cancelled: number;
            revenue: number;
            pendingPayments: number;
            pendingAmount: number;
        }>([
            { $match: orderDateFilter },
            { $group: {
                _id: null,
                total: { $sum: 1 },
                pending: { $sum: { $cond: [{ $eq: ['$orderStatus', 'pending'] }, 1, 0] } },
                confirmed: { $sum: { $cond: [{ $eq: ['$orderStatus', 'confirmed'] }, 1, 0] } },
                delivered: { $sum: { $cond: [{ $eq: ['$orderStatus', 'delivered'] }, 1, 0] } },
                cancelled: { $sum: { $cond: [{ $eq: ['$orderStatus', 'cancelled'] }, 1, 0] } },
                revenue: { $sum: { $cond: [{ $eq: ['$paymentStatus', 'paid'] }, '$totalAmount', 0] } },
                pendingPayments: { $sum: { $cond: [{ $eq: ['$paymentStatus', 'pending'] }, 1, 0] } },
                pendingAmount: { $sum: { $cond: [{ $eq: ['$paymentStatus', 'pending'] }, '$totalAmount', 0] } },
            } },
        ]),
    ]);

    const products = productRows[0];
    const orders = orderRows[0];
    return {
        totalProducts: products?.total ?? 0,
        activeProducts: products?.active ?? 0,
        totalOrders: orders?.total ?? 0,
        pendingOrders: orders?.pending ?? 0,
        confirmedOrders: orders?.confirmed ?? 0,
        deliveredOrders: orders?.delivered ?? 0,
        cancelledOrders: orders?.cancelled ?? 0,
        totalRevenue: roundMoney(orders?.revenue ?? 0),
        pendingPayments: {
            count: orders?.pendingPayments ?? 0,
            amount: roundMoney(orders?.pendingAmount ?? 0),
        },
        range: {
            from: dateRange.from,
            to: dateRange.to,
            label: dateRange.label,
        },
    };
}


export interface DashboardStatusAnalytics {
    total: number;
    pending: number;
    confirmed: number;
    delivered: number;
    cancelled: number;
}

export async function getDashboardStatusAnalytics(filter?: DashboardDateFilter): Promise<DashboardStatusAnalytics> {
    await connectDB();
    const dateRange = getDashboardDateRange(filter);
    const updatedAt: Record<string, Date> = {};
    if (dateRange.from) updatedAt.$gte = dateRange.from;
    if (dateRange.to) updatedAt.$lt = dateRange.to;
    const rows = await Order.aggregate([
        { $match: Object.keys(updatedAt).length ? { updatedAt } : {} },
        { $group: { _id: '$orderStatus', count: { $sum: 1 } } },
    ]);
    const counts = new Map<string, number>(rows.map((row) => [row._id, row.count]));
    const pending = counts.get('pending') ?? 0;
    const confirmed = counts.get('confirmed') ?? 0;
    const delivered = counts.get('delivered') ?? 0;
    const cancelled = counts.get('cancelled') ?? 0;
    return { pending, confirmed, delivered, cancelled, total: pending + confirmed + delivered + cancelled };
}

export interface DashboardInventoryProduct {
    id: string;
    name: string;
    variants: Array<{
        size: string;
        stock: number;
    }>;
}

export async function getInventoryAlertProducts(): Promise<
    DashboardInventoryProduct[]
> {
    await connectDB();

    const products = await Product.find(
        {
            deletedAt: null,
            isActive: true,
            variants: {
                $elemMatch: {
                    stock: {
                        $lte: LOW_STOCK_THRESHOLD                             ,
                    },
                },
            },
        },
        {
            name: 1,
            variants: 1,
        },
    )
        .lean()
        .exec();

    return products.map((product) => ({
        id: product._id.toString(),
        name: product.name,
        variants: (product.variants ?? []).map(
            (variant) => ({
                size: variant.size,
                stock: variant.stock,
            }),
        ),
    }));
}
