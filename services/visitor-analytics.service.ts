import { headers } from 'next/headers';
import { connectDB } from '@/lib/mongodb';
import { VisitEvent } from '@/models/VisitEvent';

const RETENTION_DAYS = 30;

function decodeHeaderValue(value: string) {
    try {
        return decodeURIComponent(value.replace(/\+/g, ' '));
    } catch {
        return value;
    }
}

function headerValue(value: string | null, fallback: string) {
    return (value ? decodeHeaderValue(value).trim().slice(0, 160) : '') || fallback;
}

function countryName(countryCode: string | null, suppliedName: string | null) {
    if (suppliedName?.trim()) return decodeHeaderValue(suppliedName).trim().slice(0, 100);
    const code = countryCode?.trim().toUpperCase();
    if (!code || code === 'XX' || code === 'T1') return 'Unknown';
    try {
        return new Intl.DisplayNames(['en'], { type: 'region' }).of(code) || code;
    } catch {
        return code;
    }
}

function getDeviceType(userAgent: string) {
    if (/ipad|tablet|playbook|silk/i.test(userAgent)) return 'Tablet' as const;
    if (/mobile|iphone|ipod|android.*mobile|windows phone/i.test(userAgent)) return 'Mobile' as const;
    if (/windows|macintosh|linux|cros/i.test(userAgent)) return 'Desktop' as const;
    return 'Unknown' as const;
}

export async function recordPublicVisit(pagePath = '/', userAgent = '') {
    if (pagePath !== '/') return;
    try {
        const requestHeaders = await headers();
        const forwardedFor = requestHeaders.get('x-forwarded-for');
        const ip = (requestHeaders.get('x-real-ip') || forwardedFor?.split(',')[0] || 'Unknown').trim().slice(0, 64);
        const countryCode = requestHeaders.get('x-vercel-ip-country') || requestHeaders.get('cf-ipcountry');
        const country = countryName(countryCode, requestHeaders.get('x-vercel-ip-country-name'));
        const city = headerValue(requestHeaders.get('x-vercel-ip-city'), 'Unknown');

        await connectDB();
        await VisitEvent.create({
            ip,
            country,
            city,
            pagePath: pagePath.slice(0, 300),
            deviceType: getDeviceType(userAgent),
        });
    } catch (error) {
        console.error('Unable to record public visit:', error);
    }
}

const VISITOR_PAGE_SIZE = 10;
const RECENT_REQUEST_PAGE_SIZE = 10;
const MAX_VISITOR_ROWS = 500;

function pageNumber(value: string | undefined) {
    const parsed = Number.parseInt(value ?? '1', 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}

function validTimeZone(value?: string) {
    if (!value || value.length > 100) return 'UTC';
    try {
        return new Intl.DateTimeFormat('en-US', { timeZone: value }).resolvedOptions().timeZone;
    } catch {
        return 'UTC';
    }
}

export async function getVisitorAnalytics(options: { visitorPage?: string; requestPage?: string; hoursRange?: string; timeZone?: string } = {}) {
    await connectDB();
    const since = new Date(Date.now() - RETENTION_DAYS * 24 * 60 * 60 * 1000);
    const match = { createdAt: { $gte: since }, pagePath: '/' };

    const hoursRange = ['today', '3d', '7d', '30d'].includes(options.hoursRange ?? '') ? options.hoursRange! : '30d';
    const rangeDays = ({ today: 1, '3d': 3, '7d': 7, '30d': 30 } as Record<string, number>)[hoursRange];
    const hourTimeZone = validTimeZone(options.timeZone);
    const requestedVisitorPage = pageNumber(options.visitorPage);
    const requestedRequestPage = pageNumber(options.requestPage);

    const [totalRequests, uniqueIps, visitorCount, countries, cities, devices, recentRequestCount, trafficBreakdown] = await Promise.all([
        VisitEvent.countDocuments(match),
        VisitEvent.distinct('ip', match),
        VisitEvent.aggregate([
            { $match: match },
            { $sort: { createdAt: -1 } },
            { $group: {
                _id: '$ip',
                country: { $first: '$country' },
                city: { $first: '$city' },
                lastSeen: { $first: '$createdAt' },
                firstSeen: { $min: '$createdAt' },
                requests: { $sum: 1 },
                pages: { $addToSet: '$pagePath' },
                deviceType: { $first: '$deviceType' },
            } },
            { $sort: { lastSeen: -1 } },
            { $count: 'total' },
        ]),
        VisitEvent.aggregate([
            { $match: match },
            { $group: { _id: '$country', requests: { $sum: 1 } } },
            { $sort: { requests: -1 } },
            { $limit: 8 },
        ]),
        VisitEvent.aggregate([
            { $match: { ...match, city: { $nin: ['Unknown', ''] } } },
            { $group: { _id: { city: '$city', country: '$country' }, requests: { $sum: 1 } } },
            { $sort: { requests: -1 } },
            { $limit: 8 },
        ]),
        VisitEvent.aggregate([
            { $match: match },
            { $group: { _id: '$deviceType', requests: { $sum: 1 } } },
            { $sort: { requests: -1 } },
        ]),
        VisitEvent.countDocuments(match),
        VisitEvent.aggregate([
            { $match: match },
            { $facet: {
                hours: [
                    { $match: { $expr: { $gte: ['$createdAt', { $dateSubtract: {
                        startDate: { $dateTrunc: { date: '$$NOW', unit: 'day', timezone: hourTimeZone } },
                        unit: 'day', amount: rangeDays - 1, timezone: hourTimeZone,
                    } }] } } },
                    { $group: { _id: { $hour: { date: '$createdAt', timezone: hourTimeZone } }, requests: { $sum: 1 } } },
                    { $sort: { _id: 1 } },
                ],
                weekdays: [
                    { $group: { _id: { $dayOfWeek: { date: '$createdAt', timezone: hourTimeZone } }, requests: { $sum: 1 } } },
                    { $sort: { _id: 1 } },
                ],
            } },
        ]),
    ]);

    const totalVisitors = visitorCount[0]?.total ?? 0;
    const visitorTotalPages = Math.max(1, Math.ceil(Math.min(totalVisitors, MAX_VISITOR_ROWS) / VISITOR_PAGE_SIZE));
    const requestTotalPages = Math.max(1, Math.ceil(recentRequestCount / RECENT_REQUEST_PAGE_SIZE));
    const currentVisitorPage = Math.min(requestedVisitorPage, visitorTotalPages);
    const currentRequestPage = Math.min(requestedRequestPage, requestTotalPages);

    const [visitorRows, recentEvents] = await Promise.all([
        VisitEvent.aggregate([
            { $match: match },
            { $sort: { createdAt: -1 } },
            { $group: {
                _id: '$ip',
                country: { $first: '$country' },
                city: { $first: '$city' },
                lastSeen: { $first: '$createdAt' },
                firstSeen: { $min: '$createdAt' },
                requests: { $sum: 1 },
                pages: { $addToSet: '$pagePath' },
                deviceType: { $first: '$deviceType' },
            } },
            { $sort: { lastSeen: -1 } },
            { $limit: MAX_VISITOR_ROWS },
            { $skip: (currentVisitorPage - 1) * VISITOR_PAGE_SIZE },
            { $limit: VISITOR_PAGE_SIZE },
        ]),
        VisitEvent.find(match).sort({ createdAt: -1 }).skip((currentRequestPage - 1) * RECENT_REQUEST_PAGE_SIZE).limit(RECENT_REQUEST_PAGE_SIZE).lean(),
    ]);

    return {
        totalRequests,
        uniqueVisitors: uniqueIps.length,
        visitors: visitorRows.map((visitor) => ({
            ip: visitor._id,
            country: visitor.country,
            city: visitor.city,
            requests: visitor.requests,
            firstSeen: visitor.firstSeen.toISOString(),
            lastSeen: visitor.lastSeen.toISOString(),
            pages: visitor.pages.slice(0, 5),
            deviceType: visitor.deviceType || 'Unknown',
        })),
        countries: countries.map((row) => ({ name: row._id || 'Unknown', requests: row.requests })),
        cities: cities.map((row) => ({ city: row._id.city || 'Unknown', country: row._id.country || 'Unknown', requests: row.requests })),
        devices: devices.map((row) => ({ name: row._id || 'Unknown', requests: row.requests })),
        hoursRange,
        hourTimeZone,
        hours: (trafficBreakdown[0]?.hours ?? []) as { _id: number; requests: number }[],
        weekdays: (trafficBreakdown[0]?.weekdays ?? []) as { _id: number; requests: number }[],
        recentEvents: recentEvents.map((event) => ({
            ip: event.ip,
            country: event.country,
            city: event.city,
            pagePath: event.pagePath || '/',
            deviceType: event.deviceType || 'Unknown',
            createdAt: event.createdAt.toISOString(),
        })),
        visitorPagination: { page: currentVisitorPage, totalPages: visitorTotalPages, total: totalVisitors },
        requestPagination: { page: currentRequestPage, totalPages: requestTotalPages, total: recentRequestCount },
        retentionDays: RETENTION_DAYS,
    };
}

export async function countVisitEventsBetween(start: Date, end: Date) {
    await connectDB();
    return VisitEvent.countDocuments({ createdAt: { $gte: start, $lt: end }, pagePath: '/' });
}

export async function clearExpiredVisitorData() {
    await connectDB();
    const cutoff = new Date(Date.now() - RETENTION_DAYS * 24 * 60 * 60 * 1000);
    const result = await VisitEvent.deleteMany({ createdAt: { $lt: cutoff } });
    return result.deletedCount;
}
