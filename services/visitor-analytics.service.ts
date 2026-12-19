import { headers } from 'next/headers';
import { connectDB } from '@/lib/mongodb';
import { VisitEvent } from '@/models/VisitEvent';

const RETENTION_DAYS = 30;
const SOCIAL_HOSTS = ['facebook.com', 'instagram.com', 'tiktok.com', 'youtube.com', 'x.com', 't.co'];

function headerValue(value: string | null, fallback: string) {
    return value?.trim().slice(0, 160) || fallback;
}

function countryName(countryCode: string | null, suppliedName: string | null) {
    if (suppliedName?.trim()) return suppliedName.trim().slice(0, 100);
    const code = countryCode?.trim().toUpperCase();
    if (!code || code === 'XX' || code === 'T1') return 'Unknown';
    try {
        return new Intl.DisplayNames(['en'], { type: 'region' }).of(code) || code;
    } catch {
        return code;
    }
}

function getTrafficSource(referrer: string | null) {
    if (!referrer) return 'Direct';
    try {
        const host = new URL(referrer).hostname.toLowerCase().replace(/^www\./, '');
        if (host.includes('google.')) return 'Google';
        if (SOCIAL_HOSTS.some((site) => host === site || host.endsWith(`.${site}`))) return 'Social media';
        return host;
    } catch {
        return 'Direct';
    }
}

export async function recordPublicVisit() {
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
            source: getTrafficSource(requestHeaders.get('referer')),
        });
    } catch (error) {
        console.error('Unable to record public visit:', error);
    }
}

export async function getVisitorAnalytics() {
    await connectDB();
    const since = new Date(Date.now() - RETENTION_DAYS * 24 * 60 * 60 * 1000);
    const match = { createdAt: { $gte: since } };

    const [totalRequests, uniqueIps, visitors, countries, sources, recentEvents] = await Promise.all([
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
                sources: { $addToSet: '$source' },
            } },
            { $sort: { lastSeen: -1 } },
            { $limit: 500 },
        ]),
        VisitEvent.aggregate([
            { $match: match },
            { $group: { _id: '$country', requests: { $sum: 1 } } },
            { $sort: { requests: -1 } },
            { $limit: 8 },
        ]),
        VisitEvent.aggregate([
            { $match: match },
            { $group: { _id: '$source', requests: { $sum: 1 } } },
            { $sort: { requests: -1 } },
            { $limit: 8 },
        ]),
        VisitEvent.find(match).sort({ createdAt: -1 }).limit(12).lean(),
    ]);

    return {
        totalRequests,
        uniqueVisitors: uniqueIps.length,
        visitors: visitors.map((visitor) => ({
            ip: visitor._id,
            country: visitor.country,
            city: visitor.city,
            requests: visitor.requests,
            firstSeen: visitor.firstSeen.toISOString(),
            lastSeen: visitor.lastSeen.toISOString(),
            sources: visitor.sources,
        })),
        countries: countries.map((row) => ({ name: row._id || 'Unknown', requests: row.requests })),
        sources: sources.map((row) => ({ name: row._id || 'Direct', requests: row.requests })),
        recentEvents: recentEvents.map((event) => ({
            ip: event.ip,
            country: event.country,
            city: event.city,
            source: event.source,
            createdAt: event.createdAt.toISOString(),
        })),
        retentionDays: RETENTION_DAYS,
    };
}

export async function clearExpiredVisitorData() {
    await connectDB();
    const cutoff = new Date(Date.now() - RETENTION_DAYS * 24 * 60 * 60 * 1000);
    const result = await VisitEvent.deleteMany({ createdAt: { $lt: cutoff } });
    return result.deletedCount;
}
