export const dynamic = 'force-dynamic';

import type { Metadata } from 'next';

import { getFilteredActiveProducts } from '@/services/product.service';
import { ProductGrid } from '@/app/components/products/productGrid';
import { ProductListingControls } from '@/app/components/products/ProductListingControls';

export const metadata: Metadata = {
    title: 'Shop Streetwear',
    description:
        'Browse EFE luxury streetwear, including premium unisex wool jackets and graphic sweatshirts crafted in limited batches for everyday style.',

    alternates: {
        canonical: '/products',
    },

    openGraph: {
        title: 'Shop Streetwear | EFE',
        description:
            'Explore premium wool jackets, graphic sweatshirts, and everyday essentials from EFE, crafted in limited batches with quality fabrics.',
        url: '/products',
        images: [
            {
                url: '/EFE Heritage Wool Jacket new.webp',
                width: 1200,
                height: 630,
                alt: 'EFE luxury streetwear collection',
            },
        ],
    },
};

export default async function ProductsPage({
    searchParams,
}: {
    searchParams: Promise<{ search?: string; sort?: string }>;
}) {
    const params = await searchParams;
    const products = await getFilteredActiveProducts(params);
    const isFiltered = Boolean(params.search || params.sort && params.sort !== 'newest');

    return (
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
            <div className="mb-7 text-center sm:mb-8">
                <h1 className="storefront-title font-sans text-3xl text-chocolate sm:text-4xl">
                    Our Streetwear
                </h1>

                <p className="mt-2 text-sm text-chocolate-soft">
                    Crafted in limited batches, one piece at a time.
                </p>
            </div>

            <ProductListingControls search={params.search} sort={params.sort} />
            <ProductGrid products={products} isFiltered={isFiltered} />
        </div>
    );
}
