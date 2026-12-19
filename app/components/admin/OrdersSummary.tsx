import {
    CheckCircle2,
    Clock3,
    PackageCheck,
    ShoppingBag,
    XCircle,
} from 'lucide-react';

interface OrdersSummaryProps {
    summary: {
        total: number;
        pending: number;
        confirmed: number;
        delivered: number;
        cancelled: number;
    };
}

export function OrdersSummary({
    summary,
}: OrdersSummaryProps) {
    const items = [
        {
            label: 'Total Orders',
            value: summary.total,
            icon: ShoppingBag,
            iconWrapper:
                'bg-slate-100 text-slate-700',
            valueColor: 'text-slate-900',
            cardTone: 'border-slate-200 bg-slate-50/80 hover:bg-slate-50',
        },
        {
            label: 'Pending',
            value: summary.pending,
            icon: Clock3,
            iconWrapper:
                'bg-amber-50 text-amber-700',
            valueColor: 'text-amber-800',
            cardTone: 'border-amber-100 bg-amber-50/60 hover:bg-amber-50/80',
        },
        {
            label: 'Confirmed',
            value: summary.confirmed,
            icon: CheckCircle2,
            iconWrapper:
                'bg-sky-50 text-sky-700',
            valueColor: 'text-sky-800',
            cardTone: 'border-sky-100 bg-sky-50/60 hover:bg-sky-50/80',
        },
        {
            label: 'Delivered',
            value: summary.delivered,
            icon: PackageCheck,
            iconWrapper:
                'bg-emerald-50 text-emerald-700',
            valueColor: 'text-emerald-800',
            cardTone: 'border-emerald-100 bg-emerald-50/60 hover:bg-emerald-50/80',
        },
        {
            label: 'Cancelled',
            value: summary.cancelled,
            icon: XCircle,
            iconWrapper:
                'bg-rose-50 text-rose-700',
            valueColor: 'text-rose-800',
            cardTone: 'border-rose-100 bg-rose-50/60 hover:bg-rose-50/80',
        },
    ];

    return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {items.map((item) => {
                const Icon = item.icon;

                return (
                    <div
                        key={item.label}
                        className={`group rounded-xl border p-4 shadow-2xl shadow-gray-50 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${item.cardTone}`}
                    >
                        <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                                <p className="truncate text-xs font-medium text-slate-500">
                                    {item.label}
                                </p>

                                <p
                                    className={`mt-2 text-2xl font-semibold leading-none ${item.valueColor}`}
                                >
                                    {item.value}
                                </p>
                            </div>

                            <div
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${item.iconWrapper}`}
                            >
                                <Icon
                                    className="h-4.5 w-4.5"
                                    strokeWidth={1.8}
                                />
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
