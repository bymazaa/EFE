import type { Metadata } from 'next';

import {
    CircleCheck,
    Clock,
    DollarSign,
    Package,
    ShoppingBag,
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
        { label: 'Pending', value: statusAnalytics.pending, color: 'bg-slate-500', hex: '#64748b' },
        { label: 'Confirmed', value: statusAnalytics.confirmed, color: 'bg-blue-600', hex: '#2563eb' },
        { label: 'Delivered', value: statusAnalytics.delivered, color: 'bg-emerald-600', hex: '#059669' },
        { label: 'Cancelled', value: statusAnalytics.cancelled, color: 'bg-rose-600', hex: '#e11d48' },
    ] as const;
    const statusTotal = statusItems.reduce((total, item) => total + item.value, 0);
    let statusOffset = 0;
    const statusGradient = statusTotal ? `conic-gradient(${statusItems.map((item) => {
        const start = statusOffset;
        statusOffset += item.value / statusTotal * 100;
        return `${item.hex} ${start}% ${statusOffset}%`;
    }).join(', ')})` : '#e5e7eb';

    return (
        <div className="w-full max-w-7xl space-y-6">
            {/* =====================================================
                Header
            ===================================================== */}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="min-w-0">
                    <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-gray-500" />

                        Store Overview
                    </div>

                    <h1 className="font-sans text-3xl font-bold tracking-tight text-chocolate sm:text-4xl">
                        Store Dashboard
                    </h1>

                    <p className="mt-1.5 max-w-xl text-sm text-chocolate-soft">
                        Monitor orders, revenue, payments,
                        and products from one place.
                    </p>
                </div>

                <div className="flex items-center gap-2 self-start rounded-full border border-gray-200 bg-white px-3.5 py-2 shadow-2xl shadow-gray-100 sm:self-auto">
                    <span className="h-2 w-2 rounded-full bg-gray-500" />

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

            <div className="rounded-xl border border-gray-200 bg-gray-100 px-4 py-3">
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

            <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl shadow-gray-100">
                <div className="flex flex-col gap-3 border-b border-gray-200 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                    <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-800"><ShoppingBag className="h-5 w-5" strokeWidth={1.8} /></span>
                        <div>
                            <h2 className="font-sans text-xl font-bold tracking-tight text-chocolate">Orders</h2>
                            <p className="mt-1 text-sm text-chocolate-soft">Order totals and recent status changes.</p>
                        </div>
                    </div>
                    <span className="w-fit rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-700">{summary.range.label}</span>
                </div>

                <div className="p-5 sm:p-6">
                    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <h3 className="text-base font-semibold text-chocolate">Status updates</h3>
                            <p className="mt-1 text-xs text-chocolate-muted">Orders updated during this period, including older orders.</p>
                        </div>
                        <span className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600">{summary.range.label}</span>
                    </div>

                    <div className="grid items-center gap-7 rounded-2xl bg-gray-50 p-4 sm:p-6 md:grid-cols-[220px_minmax(0,1fr)] lg:gap-10">
                        <div className="relative mx-auto flex h-44 w-44 items-center justify-center rounded-full shadow-inner sm:h-52 sm:w-52"
                            style={{ background: statusGradient }} role="img"
                            aria-label={`Order status distribution: ${statusItems.map((item) => `${item.label} ${item.value}`).join(', ')}`}>
                            <div className="flex h-[76%] w-[76%] flex-col items-center justify-center rounded-full bg-gray-50">
                                <span className="text-3xl font-bold tracking-tight text-chocolate sm:text-4xl">{statusTotal.toLocaleString()}</span>
                                <span className="mt-1 text-[11px] font-medium text-chocolate-muted">Updated orders</span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {statusItems.map((item) => {
                                const percent = statusTotal ? item.value / statusTotal * 100 : 0;
                                return (
                                    <div key={item.label}>
                                        <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
                                            <span className="flex items-center gap-2 font-medium text-chocolate">
                                                <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />{item.label}
                                            </span>
                                            <span className="flex items-baseline gap-2">
                                                <span className="font-semibold text-chocolate">{item.value.toLocaleString()}</span>
                                                <span className="w-9 text-right text-xs text-chocolate-muted">{Math.round(percent)}%</span>
                                            </span>
                                        </div>
                                        <div className="h-2 overflow-hidden rounded-full bg-gray-200">
                                            <div className={`h-full rounded-full ${item.color}`} style={{ width: `${percent}%` }} />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                    {!statusTotal && <p className="mt-3 text-center text-sm text-chocolate-muted">No order status updates in this date range.</p>}
                </div>

            </section>

            {/* =====================================================
                Inventory Alerts
            ===================================================== */}

        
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

