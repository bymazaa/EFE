import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import {
    ChevronRight,
    ArrowRight,
    Sparkles,
} from 'lucide-react';

import { getProductBySlug, getSuggestedProducts } from '@/services/product.service';
import { SITE_NAME, SITE_URL } from '@/lib/constants';

import { ProductGallery } from '@/app/components/products/ProductGallery';
import { PriceTag } from '@/app/components/products/PriceTag';

import { ProductDetailsActions } from './ProductDetailsActions';
import { ProductCard } from '@/app/components/products/ProductCard';

/* ------------------------------------------------------------------ */
/* Metadata                                                           */
/* ------------------------------------------------------------------ */

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;

    const product = await getProductBySlug(slug);

    if (!product) {
        return {
            title: 'Product not found',
        };
    }

    const fullDescription =
        product.description ||
        `${product.name} - premium streetwear piece.`;
    const description = fullDescription.length > 160
        ? `${fullDescription.slice(0, 157).trimEnd()}...`
        : fullDescription;

    return {
        title: product.name,

        description,
        keywords: [product.name, `${product.name} streetwear`, 'EFE Apparel', 'streetwear clothing'],

        alternates: {
            canonical: `/products/${product.slug}`,
        },

        openGraph: {
            type: 'website',
            siteName: SITE_NAME,
            url: `/products/${product.slug}`,
            title: product.name,

            description,

            images: product.images[0]
                ? [
                      {
                          url: product.images[0],
                          alt: product.name,
                      },
                  ]
                : undefined,
        },
    };
}

/* ------------------------------------------------------------------ */
/* Page                                                               */
/* ------------------------------------------------------------------ */

export default async function ProductDetailsPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;

    const product = await getProductBySlug(slug);

    if (!product) {
        notFound();
    }

    const hasVariants =
        product.variants.length > 0;

    const hasStock = product.variants.some(
        (variant) => variant.stock > 0,
    );
    const suggestions = await getSuggestedProducts(product.slug, 4);
    const productStructuredData = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Product',
                name: product.name,
                description: product.description || `${product.name} by ${SITE_NAME}.`,
                image: product.images.map((image) => new URL(image, SITE_URL).toString()),
                sku: product.slug,
                brand: { '@type': 'Brand', name: SITE_NAME },
                category: 'Apparel & Accessories > Clothing',
                offers: {
                    '@type': 'Offer',
                    url: `${SITE_URL}/products/${product.slug}`,
                    priceCurrency: product.currency,
                    price: product.price.toFixed(2),
                    availability: hasStock
                        ? 'https://schema.org/InStock'
                        : 'https://schema.org/OutOfStock',
                    itemCondition: 'https://schema.org/NewCondition',
                    seller: { '@type': 'Organization', name: SITE_NAME },
                },
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
                    { '@type': 'ListItem', position: 2, name: 'Products', item: `${SITE_URL}/products` },
                    { '@type': 'ListItem', position: 3, name: product.name, item: `${SITE_URL}/products/${product.slug}` },
                ],
            },
        ],
    };

    return (
        <main className="min-h-screen bg-white">
            <script type="application/ld+json" dangerouslySetInnerHTML={{
                __html: JSON.stringify(productStructuredData).replace(/</g, '\\u003c'),
            }} />
            <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
                <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-chocolate-soft sm:mb-8">
                    <Link href="/" className="shrink-0 hover:text-chocolate">Home</Link>
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-gray-400" />
                    <Link href="/products" className="shrink-0 hover:text-chocolate">Products</Link>
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-gray-400" />
                    <span className="truncate font-medium text-chocolate">{product.name}</span>
                </nav>

                <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-10">
                    <div className="min-w-0">
                        <ProductGallery images={product.images} productName={product.name} />
                    </div>

                    <section className="min-w-0 lg:py-3">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-chocolate-muted">EFE Apparel</p>
                            <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${hasStock ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>
                                <span className={`h-2 w-2 rounded-full ${hasStock ? 'bg-emerald-500' : 'bg-gray-400'}`} />
                                {hasStock ? 'In stock' : 'Out of stock'}
                            </span>
                        </div>

                        <h1 className="storefront-title mt-4 font-sans text-3xl font-semibold leading-tight tracking-tight text-chocolate sm:text-4xl">
                            {product.name}
                        </h1>
                        <div className="mt-4">
                            <PriceTag price={product.price} compareAtPrice={product.compareAtPrice} currency={product.currency} size="lg" />
                        </div>

                        {product.description && (
                            <p className="mt-5 line-clamp-4 whitespace-pre-line text-sm leading-7 text-chocolate-soft sm:text-[15px]">{product.description}</p>
                        )}

                        <div className="mt-6 border-t border-gray-200 pt-1">
                            <ProductDetailsActions productId={product.id} productName={product.name} variants={product.variants} />
                        </div>

                        <div className="mt-6 flex items-start gap-2.5 border-t border-gray-200 pt-4">
                            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gray-600" />
                            <p className="text-xs leading-5 text-chocolate-soft">
                                {hasVariants ? `Available in ${product.variants.filter((variant) => variant.stock > 0).length} sizes. Check the size guide to find your fit.` : 'Size information is currently unavailable.'}
                            </p>
                        </div>
                    </section>
                </div>

                {product.description && (
                    <section className="mt-10 border-t border-gray-200 pt-7 sm:mt-12 sm:pt-9">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-chocolate-muted">Product information</p>
                        <h2 className="storefront-title mt-2 font-sans text-2xl font-semibold tracking-tight text-chocolate">About this piece</h2>
                        <p className="mt-4 max-w-3xl whitespace-pre-line text-sm leading-7 text-chocolate-soft sm:text-[15px]">{product.description}</p>
                    </section>
                )}
            </div>

            {suggestions.length > 0 && (
                <section className="border-t border-gray-200 bg-white py-10 sm:py-14">
                    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-6 flex items-end justify-between gap-4">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-chocolate-muted">Keep exploring</p>
                                <h2 className="storefront-title mt-2 font-sans text-2xl font-semibold tracking-tight text-chocolate sm:text-3xl">You may also like</h2>
                            </div>
                            <Link href="/products" className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-chocolate-soft hover:text-chocolate">
                                View all <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                            {suggestions.map((suggestion) => <ProductCard key={suggestion.id} product={suggestion} />)}
                        </div>
                    </div>
                </section>
            )}
        </main>
    );
}
