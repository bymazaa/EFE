import { Globe2, MousePointerClick, UsersRound, MonitorSmartphone, FileText, MapPin, Clock3, Laptop, Smartphone, Tablet } from 'lucide-react';
import { getVisitorAnalytics } from '@/services/visitor-analytics.service';
import { LocalDateTime } from '@/app/components/ui/Timeformat';
import { ClearExpiredDataButton } from './ClearExpiredDataButton';
import { TodayRequestsCard } from './TodayRequestsCard';
import { Pagination } from '@/app/components/admin/Pagination';

function displayPagePath(path: string) {
    return path === '/' ? 'Home page' : path;
}

function SummaryCard({ label, value, icon: Icon, tone }: { label: string; value: string; icon: typeof UsersRound; tone: 'slate' | 'violet' | 'cyan' | 'teal' }) {
    const tones = {
        slate: { card: 'border-slate-200 bg-slate-50/80', icon: 'text-slate-700', value: 'text-slate-900' },
        violet: { card: 'border-violet-100 bg-violet-50/60', icon: 'text-violet-700', value: 'text-violet-900' },
        cyan: { card: 'border-cyan-100 bg-cyan-50/60', icon: 'text-cyan-700', value: 'text-cyan-900' },
        teal: { card: 'border-teal-100 bg-teal-50/60', icon: 'text-teal-700', value: 'text-teal-900' },
    }[tone];
    return (
        <div className={`rounded-lg border p-5 shadow-2xl shadow-gray-50 ${tones.card}`}>
            <div className="flex items-center justify-between text-sm font-medium text-chocolate-soft">
                {label}<Icon className={`h-5 w-5 ${tones.icon}`} />
            </div>
            <p className={`mt-3 text-3xl font-semibold tracking-tight ${tones.value}`}>{value}</p>
            <p className="mt-1 text-xs text-chocolate-muted">Last 30 days</p>
        </div>
    );
}

export default async function VisitorAnalyticsPage({ searchParams }: { searchParams: Promise<{ visitorPage?: string; requestPage?: string }> }) {
    const params = await searchParams;
    const analytics = await getVisitorAnalytics(params);
    const deviceColors: Record<string, string> = { Desktop: '#16a34a', Mobile: '#0f766e', Tablet: '#84cc16', Unknown: '#cbd5e1' };
    let deviceProgress = 0;
    const deviceSegments = analytics.devices.map((device) => {
        const start = deviceProgress;
        deviceProgress += analytics.totalRequests ? device.requests / analytics.totalRequests * 100 : 0;
        return `${deviceColors[device.name] ?? '#cbd5e1'} ${start}% ${deviceProgress}%`;
    });
    const deviceChartBackground = analytics.totalRequests
        ? `conic-gradient(${deviceSegments.join(', ')})`
        : 'conic-gradient(#e5e7eb 0% 100%)';
    const DeviceIcon = (name: string) => name === 'Mobile' ? Smartphone : name === 'Tablet' ? Tablet : Laptop;

    return (
        <div className="w-full max-w-7xl space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-700">Traffic overview</p>
                    <h1 className="mt-2 font-sans text-2xl font-bold text-chocolate sm:text-3xl">Visited Users</h1>
                    <p className="mt-1 max-w-2xl text-sm text-chocolate-soft">Visitor IP and approximate location, traffic source, and request trends. Location depends on available hosting headers and may be unavailable.</p>
                </div>
                <ClearExpiredDataButton />
            </div>

            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <SummaryCard label="Total requests" value={analytics.totalRequests.toLocaleString()} icon={MousePointerClick} tone="slate" />
                <TodayRequestsCard />
                <SummaryCard label="Unique IPs" value={analytics.uniqueVisitors.toLocaleString()} icon={UsersRound} tone="violet" />
                <SummaryCard label="Countries tracked" value={analytics.countries.filter((item) => item.name !== 'Unknown').length.toLocaleString()} icon={Globe2} tone="cyan" />
            </section>

            <section className="grid gap-5 lg:grid-cols-2">
                <div className="rounded-lg border border-border bg-white p-5 shadow-2xl shadow-gray-50">
                    <h2 className="flex items-center gap-2 text-base font-semibold text-slate-900"><Globe2 className="h-4 w-4 text-gray-700" /> Requests by country</h2>
                    <div className="mt-4 space-y-3">
                        {analytics.countries.length ? analytics.countries.map((item) => (
                            <div key={item.name} className="flex items-center justify-between gap-4 text-sm">
                                <span className="truncate text-slate-600">{item.name}</span><span className="font-semibold text-slate-900">{item.requests.toLocaleString()}</span>
                            </div>
                        )) : <p className="text-sm text-slate-500">No visitor data yet.</p>}
                    </div>
                </div>
                <div className="rounded-lg border border-border bg-white p-5 shadow-2xl shadow-gray-50">
                    <h2 className="flex items-center gap-2 text-base font-semibold text-slate-900"><MapPin className="h-4 w-4 text-gray-700" /> Top cities</h2>
                    <div className="mt-4 space-y-3">
                        {analytics.cities.length ? analytics.cities.map((item) => (
                            <div key={`${item.city}-${item.country}`} className="flex items-center justify-between gap-4 text-sm">
                                <span className="min-w-0 truncate text-slate-600">{item.city}<span className="ml-1.5 text-xs text-slate-400">{item.country}</span></span><span className="shrink-0 font-semibold text-slate-900">{item.requests.toLocaleString()}</span>
                            </div>
                        )) : <p className="text-sm text-slate-500">No city data available yet.</p>}
                    </div>
                </div>
            </section>

            <section className="grid gap-5 lg:grid-cols-2">
                <div className="rounded-lg border border-border bg-white p-5 shadow-2xl shadow-gray-50">
                    <h2 className="flex items-center gap-2 text-base font-semibold text-slate-900"><FileText className="h-4 w-4 text-gray-700" /> Popular pages</h2>
                    <p className="mt-1 text-xs text-slate-500">Most requested public pages in the last 30 days.</p>
                    <div className="mt-5 space-y-4">
                        {analytics.popularPages.length ? analytics.popularPages.map((item) => {
                            const max = analytics.popularPages[0]?.requests || 1;
                            const percent = Math.round(item.requests / max * 100);
                            return <div key={item.name}>
                                <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
                                    <span className="truncate font-mono text-xs text-slate-600">{displayPagePath(item.name)}</span>
                                    <span className="shrink-0 font-semibold text-slate-900">{item.requests.toLocaleString()}</span>
                                </div>
                                <div className="h-2 overflow-hidden rounded-full bg-gray-100"><div className="h-full rounded-full bg-gray-500" style={{ width: `${percent}%` }} /></div>
                            </div>;
                        }) : <p className="text-sm text-slate-500">No page data yet.</p>}
                    </div>
                </div>
                <div className="rounded-lg border border-border bg-white p-5 shadow-2xl shadow-gray-50">
                    <h2 className="flex items-center gap-2 text-base font-semibold text-slate-900"><MonitorSmartphone className="h-4 w-4 text-gray-700" /> Device types</h2>
                    <p className="mt-1 text-xs text-slate-500">Visits by device over the last 30 days.</p>
                    <div className="mt-5 flex flex-col items-center gap-6 sm:flex-row sm:justify-center sm:gap-8">
                        <div className="relative flex h-36 w-36 shrink-0 items-center justify-center rounded-full p-3" style={{ background: deviceChartBackground }} role="img" aria-label="Circular device type distribution chart">
                            <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-white shadow-inner">
                                <span className="text-2xl font-bold text-slate-900">{analytics.totalRequests.toLocaleString()}</span>
                                <span className="text-[10px] uppercase tracking-wide text-slate-400">Requests</span>
                            </div>
                        </div>
                        <div className="w-full max-w-[220px] space-y-3">
                            {analytics.devices.length ? analytics.devices.map((item) => {
                                const percent = analytics.totalRequests ? Math.round(item.requests / analytics.totalRequests * 100) : 0;
                                const Icon = DeviceIcon(item.name);
                                return <div key={item.name} className="flex items-center justify-between gap-3 text-sm">
                                    <span className="flex items-center gap-2 text-slate-600"><Icon className="h-4 w-4" style={{ color: deviceColors[item.name] ?? '#94a3b8' }} />{item.name}</span>
                                    <span className="font-semibold text-slate-900">{item.requests.toLocaleString()} <span className="font-normal text-slate-400">({percent}%)</span></span>
                                </div>;
                            }) : <p className="text-sm text-slate-500">No device data yet.</p>}
                        </div>
                    </div>
                </div>
            </section>

            <section className="overflow-hidden rounded-lg border border-border bg-white shadow-2xl shadow-gray-50">
                <div className="border-b border-gray-200 px-5 py-4">
                    <h2 className="flex items-center gap-2 text-base font-semibold text-slate-900"><UsersRound className="h-4 w-4 text-gray-700" /> Visitors by IP</h2>
                    <p className="mt-1 text-xs text-slate-500">Showing up to 500 unique IPs from the last 30 days ({analytics.visitorPagination.total} total).</p>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[760px] text-left text-sm">
                        <thead className="bg-gray-50 text-xs uppercase tracking-wide text-slate-500">
                            <tr><th className="px-5 py-3 font-semibold">IP address</th><th className="px-5 py-3 font-semibold">Location</th><th className="px-5 py-3 font-semibold">Device</th><th className="px-5 py-3 font-semibold">Requests</th><th className="px-5 py-3 font-semibold">Top pages</th><th className="px-5 py-3 font-semibold">Sources</th><th className="px-5 py-3 font-semibold">First seen</th><th className="px-5 py-3 font-semibold">Last seen</th></tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {analytics.visitors.map((visitor) => (
                                <tr key={visitor.ip}>
                                    <td className="px-5 py-3 font-mono text-xs text-slate-700">{visitor.ip}</td>
                                    <td className="px-5 py-3 text-slate-600">{[visitor.city, visitor.country].filter((value) => value !== 'Unknown').join(', ') || 'Unknown'}</td>
                                    <td className="px-5 py-3 text-slate-600">{visitor.deviceType}</td>
                                    <td className="px-5 py-3 font-semibold text-slate-800">{visitor.requests.toLocaleString()}</td>
                                    <td className="max-w-56 px-5 py-3 font-mono text-xs text-slate-600">{visitor.pages.map(displayPagePath).join(', ') || '—'}</td>
                                    <td className="max-w-48 truncate px-5 py-3 text-slate-600">{visitor.sources.join(', ') || 'Direct'}</td>
                                    <td className="whitespace-nowrap px-5 py-3 text-slate-500"><LocalDateTime date={visitor.firstSeen} /></td>
                                    <td className="whitespace-nowrap px-5 py-3 text-slate-500"><LocalDateTime date={visitor.lastSeen} /></td>
                                </tr>
                            ))}
                            {!analytics.visitors.length && <tr><td colSpan={8} className="px-5 py-10 text-center text-sm text-slate-500">No visitor data yet. Public page requests will appear here.</td></tr>}
                        </tbody>
                    </table>
                </div>
                <Pagination basePath="/admin/visitor-analytics" page={analytics.visitorPagination.page} totalPages={analytics.visitorPagination.totalPages} pageParam="visitorPage" searchParams={{ requestPage: params.requestPage }} />
            </section>

            <section className="overflow-hidden rounded-lg border border-border bg-white shadow-2xl shadow-gray-50">
                <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
                    <div>
                        <h2 className="flex items-center gap-2 text-base font-semibold text-slate-900"><Clock3 className="h-4 w-4 text-gray-700" /> Recent requests</h2>
                        <p className="mt-1 text-xs text-slate-500">Latest visitor activity with page and device details.</p>
                    </div>
                    <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-700">{analytics.requestPagination.total.toLocaleString()} total</span>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[850px] text-left text-sm">
                        <thead className="bg-gray-50 text-[11px] uppercase tracking-wide text-slate-500">
                            <tr><th className="px-5 py-3 font-semibold">Time</th><th className="px-5 py-3 font-semibold">IP address</th><th className="px-5 py-3 font-semibold">Location</th><th className="px-5 py-3 font-semibold">Device</th><th className="px-5 py-3 font-semibold">Page</th><th className="px-5 py-3 font-semibold">Source</th></tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {analytics.recentEvents.map((event, index) => {
                                const Icon = DeviceIcon(event.deviceType);
                                return <tr key={`${event.ip}-${event.createdAt}-${index}`} className="transition-colors hover:bg-gray-50">
                                    <td className="whitespace-nowrap px-5 py-3 text-xs text-slate-500"><LocalDateTime date={event.createdAt} /></td>
                                    <td className="px-5 py-3 font-mono text-xs text-slate-700">{event.ip}</td>
                                    <td className="px-5 py-3 text-slate-600">{[event.city, event.country].filter((value) => value !== 'Unknown').join(', ') || 'Unknown'}</td>
                                    <td className="px-5 py-3 text-slate-600"><span className="inline-flex items-center gap-1.5"><Icon className="h-4 w-4 text-gray-700" />{event.deviceType}</span></td>
                                    <td className="px-5 py-3 font-mono text-xs text-slate-600">{displayPagePath(event.pagePath)}</td>
                                    <td className="px-5 py-3 text-slate-600">{event.source}</td>
                                </tr>;
                            })}
                            {!analytics.recentEvents.length && <tr><td colSpan={6} className="px-5 py-10 text-center text-sm text-slate-500">No visitor data yet.</td></tr>}
                        </tbody>
                    </table>
                </div>
                <Pagination basePath="/admin/visitor-analytics" page={analytics.requestPagination.page} totalPages={analytics.requestPagination.totalPages} pageParam="requestPage" searchParams={{ visitorPage: params.visitorPage }} />
            </section>
        </div>
    );
}


