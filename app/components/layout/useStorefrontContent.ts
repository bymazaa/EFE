'use client';

import { useEffect, useState } from 'react';
import { DEFAULT_HOME_PAGE_CONTENT } from '@/lib/home-page-content';

const initialContent = {
    settings: { brandName: 'EFE Apparel', email: '', phone: '', address: '' },
    content: {
        whyTitle: DEFAULT_HOME_PAGE_CONTENT.whyTitle,
        whySubtitle: DEFAULT_HOME_PAGE_CONTENT.whySubtitle,
        whyImageUrl: DEFAULT_HOME_PAGE_CONTENT.whyImageUrl,
        whyImageAlt: DEFAULT_HOME_PAGE_CONTENT.whyImageAlt,
        whyImageTitle: DEFAULT_HOME_PAGE_CONTENT.whyImageTitle,
    },
};

let pending: Promise<typeof initialContent> | undefined;

export function useStorefrontContent() {
    const [data, setData] = useState(initialContent);
    useEffect(() => {
        let active = true;
        if (!pending) {
            pending = fetch('/api/storefront-content')
                .then((response) => {
                    if (!response.ok) throw new Error('Store content unavailable');
                    return response.json() as Promise<typeof initialContent>;
                })
                .catch((error: unknown) => {
                    pending = undefined;
                    throw error;
                });
        }
        void pending.then((result) => { if (active) setData(result); }).catch(() => {});
        return () => { active = false; };
    }, []);
    return data;
}
