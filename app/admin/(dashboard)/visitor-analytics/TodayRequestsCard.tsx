'use client';

import { useEffect, useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { getTodayRequestCountAction } from './actions';

export function TodayRequestsCard() {
    const [count, setCount] = useState<number | null>(null);

    useEffect(() => {
        const start = new Date();
        start.setHours(0, 0, 0, 0);
        const end = new Date(start);
        end.setDate(end.getDate() + 1);

        getTodayRequestCountAction(start.toISOString(), end.toISOString())
            .then((result) => setCount(result.count))
            .catch(() => setCount(0));
    }, []);

    return (
        <div className="rounded-lg border border-emerald-100 bg-emerald-50/60 p-5 shadow-2xl shadow-gray-50">
            <div className="flex items-center justify-between text-sm font-medium text-chocolate-soft">
                Today requests
                <CalendarDays className="h-5 w-5 text-emerald-700" />
            </div>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-emerald-900">
                {count === null ? '—' : count.toLocaleString()}
            </p>
            <p className="mt-1 text-xs text-chocolate-muted">Since local midnight</p>
        </div>
    );
}
