'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { isProductDetailPath } from '@/lib/visitor-analytics-path';

export function VisitorAnalyticsTracker() {
    const pathname = usePathname();
    const lastTrackedPath = useRef('');

    useEffect(() => {
        if (!pathname || isProductDetailPath(pathname) || lastTrackedPath.current === pathname) return;
        lastTrackedPath.current = pathname;
        void fetch('/api/visitor-analytics', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ pathname }),
            keepalive: true,
        }).catch(() => {});
    }, [pathname]);

    return null;
}

