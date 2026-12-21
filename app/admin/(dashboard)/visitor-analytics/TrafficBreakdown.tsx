import Link from 'next/link';
import { Clock3 } from 'lucide-react';

type Count = { _id: number; requests: number };
const ranges = [
    { value: 'today', label: 'Today' },
    { value: '3d', label: 'Last 3 days' },
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
];

function hourLabel(hour: number) {
    return `${hour % 12 || 12} ${hour < 12 ? 'AM' : 'PM'}`;
}

export function BusyHours({ hours, range, timeZone, params }: {
    hours: Count[];
    range: string;
    timeZone: string;
    params: { visitorPage?: string; requestPage?: string; timeZone?: string };
}) {
    const peak = hours.reduce<Count | null>((best, item) => !best || item.requests > best.requests ? item : best, null);
    const max = peak?.requests || 1;
    const counts = new Map(hours.map((item) => [item._id, item.requests]));
    const total = hours.reduce((sum, item) => sum + item.requests, 0);

    function rangeHref(value: string) {
        const query = new URLSearchParams({ hoursRange: value });
        if (params.timeZone) query.set('timeZone', params.timeZone);
        if (params.visitorPage) query.set('visitorPage', params.visitorPage);
        if (params.requestPage) query.set('requestPage', params.requestPage);
        return `/admin/visitor-analytics?${query.toString()}`;
    }

    return (
        <section className="rounded-lg border border-border bg-white p-5 shadow-2xl shadow-gray-50">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div>
                    <h2 className="flex items-center gap-2 text-base font-semibold text-slate-900"><Clock3 className="h-4 w-4 text-gray-700" /> Busy hours</h2>
                    <p className="mt-1 text-xs text-slate-500">Home page visits by hour · Local time ({timeZone})</p>
                </div>
                <nav aria-label="Busy hours date range" className="flex flex-wrap gap-1 rounded-xl bg-gray-100 p-1">
                    {ranges.map((item) => (
                        <Link key={item.value} href={rangeHref(item.value)} prefetch={false} aria-current={range === item.value ? 'true' : undefined}
                            className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${range === item.value ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:bg-white/70'}`}>
                            {item.label}
                        </Link>
                    ))}
                </nav>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-600">
                <p><span className="font-semibold text-slate-900">{total.toLocaleString()}</span> visits</p>
                {peak && <p>Peak hour <span className="font-semibold text-slate-900">{hourLabel(peak._id)}</span> · {peak.requests.toLocaleString()} visits</p>}
            </div>
            <div className="mt-4 overflow-x-auto pb-2">
                <div className="min-w-[600px]">
                    <div className="grid h-40 grid-cols-[repeat(24,minmax(0,1fr))] gap-1 border-b border-gray-200" role="group" aria-label={`Visits by hour in ${timeZone}`}>
                        {Array.from({ length: 24 }, (_, hour) => {
                            const count = counts.get(hour) || 0;
                            const percent = total ? (count / total * 100).toFixed(1) : '0';
                            const label = `${hourLabel(hour)} – ${hourLabel((hour + 1) % 24)}`;
                            return <div key={hour} tabIndex={0} role="img" aria-label={`${label}, ${count} visits, ${percent} percent`}
                                className="group relative flex items-end outline-none focus-visible:ring-2 focus-visible:ring-teal-700">
                                <div className={`w-full rounded-t-sm ${hour === peak?._id ? 'bg-teal-700' : 'bg-teal-300'}`} style={{ height: `${count / max * 100}%`, minHeight: 2 }} />
                                <div aria-hidden="true" className={`pointer-events-none absolute top-0 z-30 hidden w-max rounded-lg bg-slate-900 px-3 py-2 text-xs text-white shadow-lg group-hover:block group-focus:block ${hour < 4 ? 'left-0' : hour > 19 ? 'right-0' : 'left-1/2 -translate-x-1/2'}`}>
                                    <p className="font-semibold">{label}</p>
                                    <p className="mt-0.5 text-slate-200">{count.toLocaleString()} visits · {percent}%</p>
                                </div>
                            </div>;
                        })}
                    </div>
                    <div className="mt-2 grid grid-cols-[repeat(24,minmax(0,1fr))] gap-1 text-center text-[10px] text-slate-500">
                        {Array.from({ length: 24 }, (_, hour) => <span key={hour}>{String(hour).padStart(2, '0')}</span>)}
                    </div>
                </div>
            </div>
            {!total && <p className="mt-2 text-sm text-slate-500">No visits in this period.</p>}
        </section>
    );
}
