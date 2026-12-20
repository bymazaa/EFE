
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

import { getActiveProducts } from '@/services/product.service';
import { ProductGrid } from '../products/productGrid';
import { categoryName } from '@/lib/constants';


export async function FeaturedProducts() {
    const products = await getActiveProducts();

    const featuredProducts = products.slice(0, 4);

    return (
        <section className="border-b border-gray-200 bg-white">
            <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
                {/* Header */}
                <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                    <div className="max-w-2xl">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-300 bg-gray-100 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-800">
                            <Sparkles className="h-3 w-3" />
                            Explore Our Essentials
                        </span>

                        <h2 className="storefront-title mt-5 text-balance font-sans text-3xl font-semibold leading-[1.04] tracking-[-0.04em] text-gray-950 sm:text-4xl">
                            Streetwear made for
                            <span className="text-gray-500">
                                {' '}your moments
                            </span>
                        </h2>

                        <p className="mt-4 max-w-xl text-[15px] leading-7 text-chocolate-soft">
                            Bold, high-quality apparel designed for confidence, creativity, and everyday style.
                        </p>
                    </div>

                    <Link
                        href="/products"
                        className="group inline-flex w-fit items-center gap-2 rounded-2xl border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-chocolate shadow-2xl shadow-gray-50 transition hover:border-gray-400 hover:bg-gray-100"
                    >
                        View All {categoryName}

                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                </div>

                {/* Products */}
                <div className="mt-10">
                    <ProductGrid
                        products={featuredProducts}
                    />
                </div>

                {/* Bottom CTA */}
                {featuredProducts.length > 0 ? (
                    <div className="mt-10 flex justify-center sm:hidden">
                        <Link
                            href="/products"
                            className="inline-flex items-center gap-2 rounded-2xl bg-button-primary px-6 py-3 text-sm font-bold text-button-primary-text shadow-lg shadow-gray-200 transition hover:bg-button-primary-hover"
                        >
                            Explore All Products

                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                ) : null}
            </div>
        </section>
    );
}

