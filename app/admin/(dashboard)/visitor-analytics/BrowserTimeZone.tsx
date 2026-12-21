'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export function BrowserTimeZone() {
    const router = useRouter();

    useEffect(() => {
        function syncTimeZone() {
            const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
            if (!timeZone) return;
            const url = new URL(window.location.href);
            if (url.searchParams.get('timeZone') === timeZone) return;
            url.searchParams.set('timeZone', timeZone);
            router.replace(`${url.pathname}?${url.searchParams.toString()}`, { scroll: false });
        }

        syncTimeZone();
        window.addEventListener('focus', syncTimeZone);
        return () => window.removeEventListener('focus', syncTimeZone);
    }, [router]);

    return null;
}
