import type { Metadata } from 'next';

import {
    CircleCheck,
    Clock,
    DollarSign,
    Package,
    ShoppingBag,
    Timer,
    Truck,
    XCircle,
} from 'lucide-react';

import {
    getDashboardSummary,
    getDashboardStatusAnalytics,
    getInventoryAlertProducts,
    type DashboardRange,
} from '@/services/dashboard.service';

import { StatCard } from '@/app/components/admin/StatCard';

import {
    DashboardDateFilter,
} from '@/app/components/admin/DashboardDateFilter';

import {
    InventoryAlerts,
} from '@/app/components/admin/InventoryAlerts';

import { formatPrice } from '@/lib/utils';

export const metadata: Metadata = {
    title: 'Dashboard',
};

interface DashboardPageProps {
    searchParams: Promise<
        Record<string, string | string[] | undefined>
    >;
}

/* ============================================================
   Search Param Helpers
============================================================ */

function getParam(
    value:
        | string
        | string[]
        | undefined,
): string {
    if (Array.isArray(value)) {
        return value[0] ?? '';
    }

    return value ?? '';
}

function getValidRange(
    value: string,
): DashboardRange {
    switch (value) {
        case 'today':
        case '3d':
        case '7d':
        case '1m':
        case 'custom':
            return value;

        default:
            return '7d';
    }
}

function getRangeDescription(
    range: DashboardRange,
): string {
    switch (range) {
        case 'today':
            return 'Showing order and payment activity from today.';

        case '3d':
            return 'Showing order and payment activity from the last 3 days.';

        case '7d':
            return 'Showing order and payment activity from the last 7 days.';

        case '1m':
            return 'Showing order and payment activity from the last 30 days.';

        case 'custom':
            return 'Showing order and payment activity for your selected date range.';

        default:
            return 'Showing order and payment activity from the last 7 days.';
    }
}

/* ============================================================
   Dashboard Page
============================================================ */

export default async function AdminDashboardPage({
    searchParams,
}: DashboardPageProps) {
    const params = await searchParams;

    const range = getValidRange(
        getParam(params.range),
    );

    const fromDate = getParam(
        params.fromDate,
    );

    const toDate = getParam(
        params.toDate,
    );

    /* ==========================================================
       Dashboard Data

       Summary and inventory alerts are loaded in parallel.
    ========================================================== */

    const [
        summary,
        statusAnalytics,
        inventoryProducts,
    ] = await Promise.all([
        getDashboardSummary({
            range,
            fromDate:
                range === 'custom'
                    ? fromDate
                    : undefined,
            toDate:
                range === 'custom'
                    ? toDate
                    : undefined,
        }),

        getDashboardStatusAnalytics({
            range,
            fromDate: range === 'custom' ? fromDate : undefined,
            toDate: range === 'custom' ? toDate : undefined,
        }),

        getInventoryAlertProducts(),
    ]);

    const statusItems = [
        { label: 'Pending', value: statusAnalytics.pending, color: 'bg-amber-400', hex: '#fbbf24' },
        { label: 'Confirmed', value: statusAnalytics.confirmed, color: 'bg-sky-500', hex: '#0ea5e9' },
        { label: 'Delivered', value: statusAnalytics.delivered, color: 'bg-emerald-500', hex: '#10b981' },
        { label: 'Cancelled', value: statusAnalytics.cancelled, color: 'bg-rose-400', hex: '#fb7185' },
    ] as const;
    let chartProgress = 0;
    const chartSegments = statusItems.map((item) => {
        const start = chartProgress;
        chartProgress += statusAnalytics.total
            ? (item.value / statusAnalytics.total) * 100
            : 0;
        return `${item.hex} ${start}% ${chartProgress}%`;
    });
    const chartBackground = statusAnalytics.total
        ? `conic-gradient(${chartSegments.join(', ')})`
        : 'conic-gradient(#e5e7eb 0% 100%)';

    return (
        <div className="w-full max-w-7xl space-y-6">
            {/* =====================================================
                Header
            ===================================================== */}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="min-w-0">
                    <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />

                        Store Overview
                    </div>

                    <h1 className="font-serif text-3xl font-bold tracking-tight text-chocolate sm:text-4xl">
                        Store Dashboard
                    </h1>

                    <p className="mt-1.5 max-w-xl text-sm text-chocolate-soft">
                        Monitor orders, revenue, payments,
                        and products from one place.
                    </p>
                </div>

                <div className="flex items-center gap-2 self-start rounded-full border border-orange-100 bg-white px-3.5 py-2 shadow-2xl shadow-gray-100 sm:self-auto">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />

                    <span className="text-xs font-medium text-chocolate-soft">
                        Store activity
                    </span>
                </div>
            </div>

            {/* =====================================================
                Date Filter
            ===================================================== */}

            <DashboardDateFilter
                range={range}
                fromDate={
                    range === 'custom'
                        ? fromDate
                        : ''
                }
                toDate={
                    range === 'custom'
                        ? toDate
                        : ''
                }
            />

            {/* =====================================================
                Active Period
            ===================================================== */}

            <div className="rounded-xl border border-orange-100 bg-[#fffaf6] px-4 py-3">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs font-medium text-chocolate-soft">
                        Showing metrics for{' '}
                        <span className="font-semibold text-chocolate">
                            {summary.range.label}
                        </span>
                    </p>

                    <p className="text-[11px] text-chocolate-muted">
                        {getRangeDescription(
                            range,
                        )}
                    </p>
                </div>
            </div>

            <section className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-2xl shadow-gray-50">
                <div className="flex flex-col gap-3 border-b border-orange-100 bg-gradient-to-r from-[#fffaf6] to-white px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                    <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-700">Store analytics</p>
                        <h2 className="mt-1 font-serif text-xl font-bold text-chocolate">Order status overview</h2>
                    </div>
                    <span className="w-fit rounded-full border border-orange-100 bg-white px-3 py-1.5 text-[11px] font-semibold text-chocolate-soft">Updated during {summary.range.label.toLowerCase()}</span>
                </div>

                <div className="grid gap-7 p-5 sm:p-6 md:grid-cols-[220px_minmax(0,1fr)] md:items-center">
                    <div className="flex flex-col items-center gap-3">
                        <div
                            className="relative flex h-48 w-48 items-center justify-center rounded-full p-3"
                            style={{ background: chartBackground }}
                            role="img"
                            aria-label={`Order status distribution for ${summary.range.label}`}
                        >
                            <div className="flex h-full w-full flex-col items-center justify-center rounded-full border border-orange-50 bg-white shadow-inner">
                                <span className="text-3xl font-bold tracking-tight text-chocolate">{statusAnalytics.total.toLocaleString()}</span>
                                <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-chocolate-muted">Orders updated</span>
                            </div>
                        </div>
                        {!statusAnalytics.total && <p className="text-center text-xs text-chocolate-muted">No order updates in this date range.</p>}
                    </div>

                    <div className="space-y-4">
                        {statusItems.map((item) => {
                            const percent = statusAnalytics.total
                                ? Math.round((item.value / statusAnalytics.total) * 100)
                                : 0;
                            return (
                                <div key={item.label}>
                                    <div className="mb-1.5 flex items-center justify-between gap-3">
                                        <span className="flex items-center gap-2 text-sm font-medium text-chocolate-soft">
                                            <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                                            {item.label}
                                        </span>
                                        <span className="text-sm font-semibold text-chocolate">{item.value.toLocaleString()} <span className="text-xs font-normal text-chocolate-muted">· {percent}%</span></span>
                                    </div>
                                    <div className="h-2 overflow-hidden rounded-full bg-gray-100" role="progressbar" aria-label={`${item.label} orders`} aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
                                        <div className={`h-full rounded-full ${item.color} transition-[width] duration-500`} style={{ width: `${percent}%` }} />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* =====================================================
                Inventory Alerts
            ===================================================== */}

        
            {/* =====================================================
                Orders
            ===================================================== */}

            <section className="space-y-3">
                <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                        <ShoppingBag
                            className="h-4.5 w-4.5"
                            strokeWidth={1.8}
                        />
                    </div>

                    <div>
                        <h2 className="text-base font-semibold text-chocolate sm:text-lg">
                            Orders
                        </h2>

                        <p className="text-xs text-chocolate-muted">
                            Track your current order activity.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                    <StatCard
                        label="Total orders"
                        value={
                            summary.totalOrders
                        }
                        icon={
                            <ShoppingBag
                                className="h-4 w-4"
                                strokeWidth={1.75}
                            />
                        }
                    />

                    <StatCard
                        label="Pending"
                        value={
                            summary.pendingOrders
                        }
                        accent="var(--color-status-pending)"
                        icon={
                            <Timer
                                className="h-4 w-4"
                                strokeWidth={1.75}
                            />
                        }
                    />

                    <StatCard
                        label="Confirmed"
                        value={
                            summary.confirmedOrders
                        }
                        accent="var(--color-status-confirmed)"
                        icon={
                            <CircleCheck
                                className="h-4 w-4"
                                strokeWidth={1.75}
                            />
                        }
                    />

                    <StatCard
                        label="Delivered"
                        value={
                            summary.deliveredOrders
                        }
                        accent="var(--color-status-delivered)"
                        icon={
                            <Truck
                                className="h-4 w-4"
                                strokeWidth={1.75}
                            />
                        }
                    />

                    <StatCard
                        label="Cancelled"
                        value={
                            summary.cancelledOrders
                        }
                        accent="var(--color-status-cancelled)"
                        icon={
                            <XCircle
                                className="h-4 w-4"
                                strokeWidth={1.75}
                            />
                        }
                    />
                </div>
            </section>

            {/* =====================================================
                Revenue & Payments
            ===================================================== */}

            <section className="space-y-3">
                <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                        <DollarSign
                            className="h-4.5 w-4.5"
                            strokeWidth={1.8}
                        />
                    </div>

                    <div>
                        <h2 className="text-base font-semibold text-chocolate sm:text-lg">
                            Revenue &amp; Payments
                        </h2>

                        <p className="text-xs text-chocolate-muted">
                            Monitor revenue and outstanding payments.
                        </p>
                    </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                    <StatCard
                        label="Total revenue"
                        value={formatPrice(
                            summary.totalRevenue,
                        )}
                        sublabel="From paid orders"
                        icon={
                            <DollarSign
                                className="h-4 w-4"
                                strokeWidth={1.75}
                            />
                        }
                    />

                    <StatCard
                        label="Pending payments"
                        value={
                            summary
                                .pendingPayments
                                .count
                        }
                        sublabel={`${formatPrice(
                            summary
                                .pendingPayments
                                .amount,
                        )} awaiting payment`}
                        accent="var(--color-status-pending)"
                        icon={
                            <Clock
                                className="h-4 w-4"
                                strokeWidth={1.75}
                            />
                        }
                    />
                </div>
            </section>

            {/* =====================================================
                Products
            ===================================================== */}

            <section className="space-y-3">
                <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                        <Package
                            className="h-4.5 w-4.5"
                            strokeWidth={1.8}
                        />
                    </div>

                    <div>
                        <h2 className="text-base font-semibold text-chocolate sm:text-lg">
                            Products
                        </h2>

                        <p className="text-xs text-chocolate-muted">
                            Current product catalog overview.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:max-w-2xl">
                    <StatCard
                        label="Total products"
                        value={
                            summary.totalProducts
                        }
                        icon={
                            <Package
                                className="h-4 w-4"
                                strokeWidth={1.75}
                            />
                        }
                    />

                    <StatCard
                        label="Active products"
                        value={
                            summary.activeProducts
                        }
                        accent="var(--color-status-delivered)"
                        icon={
                            <CircleCheck
                                className="h-4 w-4"
                                strokeWidth={1.75}
                            />
                        }
                    />
                </div>
            </section>

                <InventoryAlerts
                products={inventoryProducts}
            />

        </div>
    );
}
