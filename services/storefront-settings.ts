import { unstable_cache } from 'next/cache';
import { getHomePageContent } from '@/services/home-page-content.service';
import { getSettings } from '@/services/settings.service';

export const getStorefrontSettings = unstable_cache(
    getSettings,
    ['storefront-settings'],
    { revalidate: 300, tags: ['storefront-settings'] },
);


export const getStorefrontHomeContent = unstable_cache(
    getHomePageContent,
    ['storefront-home-content'],
    { revalidate: 300, tags: ['storefront-home-content'] },
);
