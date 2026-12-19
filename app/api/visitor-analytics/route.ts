import { NextRequest, NextResponse } from 'next/server';
import { recordPublicVisit } from '@/services/visitor-analytics.service';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json() as { pathname?: unknown };
        const pathname = typeof body.pathname === 'string' ? body.pathname : '/';
        if (!pathname.startsWith('/') || pathname.length > 300 || pathname.startsWith('/admin') || pathname.startsWith('/api/')) {
            return NextResponse.json({ ok: false }, { status: 400 });
        }
        await recordPublicVisit(pathname, request.headers.get('user-agent') ?? '');
        return new NextResponse(null, { status: 204 });
    } catch {
        return NextResponse.json({ ok: false }, { status: 400 });
    }
}

