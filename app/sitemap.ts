import type { MetadataRoute } from 'next';

import { getActiveProducts } from '@/services/product.service';
import { SITE_URL } from '@/lib/constants';

// Product URLs are database-backed, so generate the sitemap at request time.
export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const siteUrl = SITE_URL;

    const products = await getActiveProducts();

    const staticPages: MetadataRoute.Sitemap = [
        {
            url: siteUrl,
            changeFrequency: 'weekly',
            priority: 1,
        },

        {
            url: `${siteUrl}/products`,
            changeFrequency: 'daily',
            priority: 0.9,
        },

        {
            url: `${siteUrl}/about`,
            changeFrequency: 'monthly',
            priority: 0.6,
        },

        {
            url: `${siteUrl}/contact`,
            changeFrequency: 'monthly',
            priority: 0.5,
        },

        {
            url: `${siteUrl}/size-guide`,
            changeFrequency: 'monthly',
            priority: 0.5,
        },

        {
            url: `${siteUrl}/privacy-policy`,
            changeFrequency: 'yearly',
            priority: 0.3,
        },

        {
            url: `${siteUrl}/terms`,
            changeFrequency: 'yearly',
            priority: 0.3,
        },
    ];

    const productPages: MetadataRoute.Sitemap = products.map((product) => ({
        url: `${siteUrl}/products/${product.slug}`,

        lastModified: product.updatedAt ?? product.createdAt ?? new Date(),

        changeFrequency: 'weekly',

        priority: 0.8,
    }));

    return [...staticPages, ...productPages];
}

