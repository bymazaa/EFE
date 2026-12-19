import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import {
    Check,
    ChevronRight,
    ArrowRight,
    ShieldCheck,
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

    /*
     * Total inventory across all sizes.
     *
     * This is informational only. Actual purchase validation
     * still happens server-side using the selected size.
     */
    const totalStock = product.variants.reduce(
        (total, variant) =>
            total + Math.max(variant.stock, 0),
        0,
    );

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
        <main className="min-h-screen bg-[#f9fafb]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(productStructuredData).replace(/</g, '\\u003c'),
                }}
            />
            <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
                {/* =====================================================
                    Breadcrumb
                ===================================================== */}

                <nav
                    aria-label="Breadcrumb"
                    className="mb-6 flex items-center gap-1.5 overflow-hidden text-xs text-chocolate-soft sm:mb-8"
                >
                    <Link
                        href="/"
                        className="shrink-0 cursor-pointer transition hover:text-chocolate"
                    >
                        Home
                    </Link>

                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" />

                    <Link
                        href="/products"
                        className="shrink-0 cursor-pointer transition hover:text-chocolate"
                    >
                        Products
                    </Link>

                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300" />

                    <span className="truncate font-medium text-chocolate">
                        {product.name}
                    </span>
                </nav>

                {/* =====================================================
                    Main Product
                ===================================================== */}

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
                    {/* =================================================
                        Product Gallery
                    ================================================= */}

                    <div className="min-w-0">
                        <ProductGallery
                            images={product.images}
                            productName={product.name}
                        />
                    </div>

                    {/* =================================================
                        Product Information
                    ================================================= */}

                    <div className="min-w-0 lg:pt-2">
                        {/* Small Label */}

                        <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-gray-700">
                            <Sparkles className="h-3.5 w-3.5" />

                            Premium streetwear
                        </div>

                        {/* Title */}

                        <h1 className="max-w-xl font-serif text-3xl leading-tight text-chocolate sm:text-4xl lg:text-[2.6rem]">
                            {product.name}
                        </h1>

                        {/* Price */}

                        <div className="mt-4">
                            <PriceTag
                                price={product.price}
                                compareAtPrice={
                                    product.compareAtPrice
                                }
                                currency={
                                    product.currency
                                }
                                size="lg"
                            />
                        </div>

                        {/* Short Description */}

                        {product.description ? (
                            <p className="mt-5 max-w-xl line-clamp-4 whitespace-pre-line text-sm leading-7 text-chocolate-soft sm:text-[15px]">
                                {
                                    product.description
                                }
                            </p>
                        ) : null}

                        {/* =================================================
                            Stock Summary
                        ================================================= */}

                        <div className="mt-5">
                            {!hasVariants ? (
                                <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3">
                                    <p className="text-sm font-semibold text-red-600">
                                        Size information is
                                        currently unavailable.
                                    </p>
                                </div>
                            ) : !hasStock ? (
                                <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3">
                                    <p className="text-sm font-semibold text-red-600">
                                        This product is
                                        currently out of
                                        stock.
                                    </p>
                                </div>
                            ) : (
                                <div className="flex items-center gap-2 text-xs font-medium text-emerald-600">
                                    <span className="h-2 w-2 rounded-full bg-emerald-500" />

                                    {totalStock} total units
                                    available
                                </div>
                            )}
                        </div>

                        {/* =================================================
                            Product Actions
                        ================================================= */}

                        <ProductDetailsActions
                            productId={product.id}
                            productName={product.name}
                            variants={
                                product.variants
                            }
                        />

                        {/* =================================================
                            Product Benefits
                        ================================================= */}

                        <div className="mt-7 grid max-w-lg grid-cols-1 gap-3 border-y border-gray-200 py-5 sm:grid-cols-3">
                            <div className="flex items-center gap-2">
                                <Check className="h-4 w-4 shrink-0 text-gray-700" />

                                <span className="text-xs font-medium text-chocolate-soft">
                                    Quality made
                                </span>
                            </div>

                            <div className="flex items-center gap-2">
                                <ShieldCheck className="h-4 w-4 shrink-0 text-gray-700" />

                                <span className="text-xs font-medium text-chocolate-soft">
                                    Secure checkout
                                </span>
                            </div>

                            <div className="flex items-center gap-2">
                                <Sparkles className="h-4 w-4 shrink-0 text-gray-700" />

                                <span className="text-xs font-medium text-chocolate-soft">
                                    Premium fabric
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* =====================================================
                    Full Description
                ===================================================== */}

                {product.description ? (
                    <section className="mt-12 border-t border-gray-200 pt-10 sm:mt-16 sm:pt-12">
                        <div className="max-w-3xl">
                            <p className="text-xs font-bold uppercase tracking-[0.14em] text-gray-700">
                                Product Details
                            </p>

                            <h2 className="mt-2 font-serif text-2xl text-chocolate sm:text-3xl">
                                About this piece
                            </h2>

                            <p className="mt-5 whitespace-pre-line text-sm leading-7 text-chocolate-soft sm:text-[15px] sm:leading-8">
                                {
                                    product.description
                                }
                            </p>
                        </div>
                    </section>
                ) : null}

                {/* =====================================================
                    Size Availability
                ===================================================== */}

                {hasVariants ? (
                    <section className="mt-12 border-t border-gray-200 pt-10 sm:mt-16 sm:pt-12">
                        <div className="max-w-3xl">
                            <p className="text-xs font-bold uppercase tracking-[0.14em] text-gray-700">
                                Available Sizes
                            </p>

                            <h2 className="mt-2 font-serif text-2xl text-chocolate sm:text-3xl">
                                Choose your fit
                            </h2>

                            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                                {product.variants.map(
                                    (variant) => {
                                        const outOfStock =
                                            variant.stock <=
                                            0;

                                        return (
                                            <div
                                                key={
                                                    variant.size
                                                }
                                                className={`rounded-xl border bg-white px-4 py-4 ${
                                                    outOfStock
                                                        ? 'border-slate-200'
                                                        : 'border-gray-200'
                                                }`}
                                            >
                                                <div className="flex items-center justify-between gap-2">
                                                    <span className="text-sm font-bold text-chocolate">
                                                        {
                                                            variant.size
                                                        }
                                                    </span>

                                                    <span
                                                        className={`h-2 w-2 rounded-full ${
                                                            outOfStock
                                                                ? 'bg-slate-300'
                                                                : variant.stock <=
                                                                    9
                                                                  ? 'bg-gray-500'
                                                                  : 'bg-emerald-500'
                                                        }`}
                                                    />
                                                </div>

                                                <p className="mt-2 text-xs text-chocolate-soft">
                                                    {outOfStock
                                                        ? 'Out of stock'
                                                        : variant.stock <=
                                                            9
                                                          ? `Only ${variant.stock} left`
                                                          : `${variant.stock} available`}
                                                </p>
                                            </div>
                                        );
                                    },
                                )}
                            </div>
                        </div>
                    </section>
                ) : null}
            </div>

            {suggestions.length > 0 ? (
                <section className="border-t border-gray-200 bg-white py-14 sm:py-16">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-7 flex items-end justify-between gap-4">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">Keep exploring</p>
                                <h2 className="mt-2 font-serif text-2xl font-semibold text-gray-900 sm:text-3xl">You may also like</h2>
                            </div>
                            <Link href="/products" className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-gray-700 transition hover:text-gray-950">
                                View all <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
                            {suggestions.map((suggestion) => <ProductCard key={suggestion.id} product={suggestion} />)}
                        </div>
                    </div>
                </section>
            ) : null}
        </main>
    );
}
