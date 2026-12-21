import { CalendarDays } from 'lucide-react';

export function BusiestDays({ weekdays, timeZone }: { weekdays: { _id: number; requests: number }[]; timeZone: string }) {
    const peakDay = weekdays.reduce<{ _id: number; requests: number } | null>((peak, item) => !peak || item.requests > peak.requests ? item : peak, null);
    const maxDay = peakDay?.requests || 1;
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const dayCounts = new Map(weekdays.map((item) => [item._id, item.requests]));
    const card = 'rounded-lg border border-border bg-white p-5 shadow-2xl shadow-gray-50';
    return (
            <div className={card}>
                <h2 className="flex items-center gap-2 text-base font-semibold text-slate-900"><CalendarDays className="h-4 w-4 text-gray-700" /> Busiest days</h2>
                <p className="mt-1 text-xs text-slate-500">Visits by day of week · Local time ({timeZone}) · Last 30 days</p>
                {peakDay && <p className="mt-4 text-sm font-semibold text-slate-800">Peak day <span className="font-normal text-slate-600">{dayNames[peakDay._id - 1]} · {peakDay.requests.toLocaleString()} visits</span></p>}
                <div className="mt-4 space-y-2.5">
                    {dayNames.map((day, index) => {
                        const count = dayCounts.get(index + 1) || 0;
                        return <div key={day} className="flex items-center gap-3 text-xs">
                            <span className="w-20 shrink-0 text-slate-600">{day}</span>
                            <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-100"><div className="h-full rounded-full bg-teal-500" style={{ width: `${count / maxDay * 100}%` }} /></div>
                            <span className="w-10 text-right font-semibold text-slate-700">{count.toLocaleString()}</span>
                        </div>;
                    })}
                </div>
            </div>
    );
}
