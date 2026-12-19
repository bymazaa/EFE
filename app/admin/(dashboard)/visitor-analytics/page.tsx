import { Globe2, MousePointerClick, UsersRound } from 'lucide-react';
import { getVisitorAnalytics } from '@/services/visitor-analytics.service';
import { ClearExpiredDataButton } from './ClearExpiredDataButton';

function formatDate(value: string) {
    return new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));
}

function SummaryCard({ label, value, icon: Icon }: { label: string; value: string; icon: typeof UsersRound }) {
    return (
        <div className="rounded-lg border border-border bg-white p-5 shadow-2xl shadow-gray-50">
            <div className="flex items-center justify-between text-sm font-medium text-chocolate-soft">
                {label}<Icon className="h-5 w-5 text-amber-700" />
            </div>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-chocolate">{value}</p>
            <p className="mt-1 text-xs text-chocolate-muted">Last 30 days</p>
        </div>
    );
}

export default async function VisitorAnalyticsPage() {
    const analytics = await getVisitorAnalytics();

    return (
        <div className="w-full max-w-7xl space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-700">Traffic overview</p>
                    <h1 className="mt-2 font-serif text-2xl font-bold text-chocolate sm:text-3xl">Visited Users</h1>
                    <p className="mt-1 max-w-2xl text-sm text-chocolate-soft">Visitor IP and approximate location, traffic source, and request trends. Location depends on available hosting headers and may be unavailable.</p>
                </div>
                <ClearExpiredDataButton />
            </div>

            <section className="grid gap-4 sm:grid-cols-3">
                <SummaryCard label="Total requests" value={analytics.totalRequests.toLocaleString()} icon={MousePointerClick} />
                <SummaryCard label="Unique IPs" value={analytics.uniqueVisitors.toLocaleString()} icon={UsersRound} />
                <SummaryCard label="Countries tracked" value={analytics.countries.filter((item) => item.name !== 'Unknown').length.toLocaleString()} icon={Globe2} />
            </section>

            <section className="grid gap-5 lg:grid-cols-2">
                <div className="rounded-lg border border-border bg-white p-5 shadow-2xl shadow-gray-50">
                    <h2 className="text-base font-semibold text-slate-900">Requests by country</h2>
                    <div className="mt-4 space-y-3">
                        {analytics.countries.length ? analytics.countries.map((item) => (
                            <div key={item.name} className="flex items-center justify-between gap-4 text-sm">
                                <span className="truncate text-slate-600">{item.name}</span><span className="font-semibold text-slate-900">{item.requests.toLocaleString()}</span>
                            </div>
                        )) : <p className="text-sm text-slate-500">No visitor data yet.</p>}
                    </div>
                </div>
                <div className="rounded-lg border border-border bg-white p-5 shadow-2xl shadow-gray-50">
                    <h2 className="text-base font-semibold text-slate-900">Traffic sources</h2>
                    <div className="mt-4 space-y-3">
                        {analytics.sources.length ? analytics.sources.map((item) => (
                            <div key={item.name} className="flex items-center justify-between gap-4 text-sm">
                                <span className="truncate text-slate-600">{item.name}</span><span className="font-semibold text-slate-900">{item.requests.toLocaleString()}</span>
                            </div>
                        )) : <p className="text-sm text-slate-500">No traffic source data yet.</p>}
                    </div>
                </div>
            </section>

            <section className="overflow-hidden rounded-lg border border-border bg-white shadow-2xl shadow-gray-50">
                <div className="border-b border-amber-100 px-5 py-4">
                    <h2 className="text-base font-semibold text-slate-900">Visitors by IP</h2>
                    <p className="mt-1 text-xs text-slate-500">Showing up to 500 IPs with requests from the last 30 days.</p>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[760px] text-left text-sm">
                        <thead className="bg-amber-50/60 text-xs uppercase tracking-wide text-slate-500">
                            <tr><th className="px-5 py-3 font-semibold">IP address</th><th className="px-5 py-3 font-semibold">Location</th><th className="px-5 py-3 font-semibold">Requests</th><th className="px-5 py-3 font-semibold">Sources</th><th className="px-5 py-3 font-semibold">First seen</th><th className="px-5 py-3 font-semibold">Last seen</th></tr>
                        </thead>
                        <tbody className="divide-y divide-amber-50">
                            {analytics.visitors.map((visitor) => (
                                <tr key={visitor.ip}>
                                    <td className="px-5 py-3 font-mono text-xs text-slate-700">{visitor.ip}</td>
                                    <td className="px-5 py-3 text-slate-600">{[visitor.city, visitor.country].filter((value) => value !== 'Unknown').join(', ') || 'Unknown'}</td>
                                    <td className="px-5 py-3 font-semibold text-slate-800">{visitor.requests.toLocaleString()}</td>
                                    <td className="max-w-48 truncate px-5 py-3 text-slate-600">{visitor.sources.join(', ') || 'Direct'}</td>
                                    <td className="whitespace-nowrap px-5 py-3 text-slate-500">{formatDate(visitor.firstSeen)}</td>
                                    <td className="whitespace-nowrap px-5 py-3 text-slate-500">{formatDate(visitor.lastSeen)}</td>
                                </tr>
                            ))}
                            {!analytics.visitors.length && <tr><td colSpan={6} className="px-5 py-10 text-center text-sm text-slate-500">No visitor data yet. Public page requests will appear here.</td></tr>}
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="overflow-hidden rounded-lg border border-border bg-white shadow-2xl shadow-gray-50">
                <div className="border-b border-amber-100 px-5 py-4">
                    <h2 className="text-base font-semibold text-slate-900">Recent requests</h2>
                </div>
                <div className="divide-y divide-amber-50">
                    {analytics.recentEvents.length ? analytics.recentEvents.map((event, index) => (
                        <div key={`${event.ip}-${event.createdAt}-${index}`} className="flex flex-col gap-1 px-5 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
                            <span className="font-mono text-xs text-slate-700">{event.ip}</span>
                            <span className="text-slate-600">{[event.city, event.country].filter((value) => value !== 'Unknown').join(', ') || 'Unknown location'} · {event.source}</span>
                            <time className="text-xs text-slate-400">{formatDate(event.createdAt)}</time>
                        </div>
                    )) : <p className="px-5 py-8 text-sm text-slate-500">No visitor data yet.</p>}
                </div>
            </section>
        </div>
    );
}

