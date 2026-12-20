'use client';

import { useEffect, useState, type ComponentType } from 'react';

export function PromoPopupLoader() {
    const [Popup, setPopup] = useState<ComponentType | null>(null);

    useEffect(() => {
        let cancelled = false;
        try {
            if (sessionStorage.getItem('promo-popup-shown')) return;
        } catch {
            // The popup can still be shown when browser storage is unavailable.
        }

        const timer = window.setTimeout(() => {
            void import('./PromoPopup').then(({ PromoPopup }) => {
                if (cancelled) return;
                try {
                    sessionStorage.setItem('promo-popup-shown', 'true');
                } catch {
                    // Storage is optional.
                }
                setPopup(() => PromoPopup);
            }).catch(() => {
                // A failed optional popup should not interrupt browsing.
            });
        }, 2000);

        return () => {
            cancelled = true;
            window.clearTimeout(timer);
        };
    }, []);

    return Popup ? <Popup /> : null;
}
