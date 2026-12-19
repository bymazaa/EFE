import { Shirt, Sparkles } from 'lucide-react';

import type { ProductDTO } from '@/services/product.service';

import { ProductCard } from './ProductCard';
import Link from 'next/link';

export function ProductGrid({ products, isFiltered = false }: { products: ProductDTO[]; isFiltered?: boolean }) {
    /*
     * ============================================================
     * Empty State
     * ============================================================
     */
    if (products.length === 0) {
        return (
            <div className="rounded-3xl border border-gray-200 bg-[#f9fafb] px-5 py-16 text-center shadow-2xl shadow-gray-50 sm:px-6 sm:py-20">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 text-gray-500 sm:h-16 sm:w-16">
                    <Shirt className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.6} />
                </div>

                <h3 className="mt-5 font-serif text-xl text-chocolate sm:text-2xl">
                    {isFiltered ? 'No products found' : 'No streetwear available'}
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-chocolate-soft">
                    {isFiltered
                        ? 'Try a different search or adjust your filters to explore more of the collection.'
                        : 'We\'re preparing something new. Please check back soon for our latest streetwear collection.'}
                </p>
                {isFiltered ? <Link href="/products" className="mt-5 inline-flex rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-700">Clear search and filters</Link> : null}
            </div>
        );
    }

    /*
     * ============================================================
     * Product Grid
     * ============================================================
     */

    return (
        <div className="w-full min-w-0 space-y-6 sm:space-y-8">
            {/* Product Count */}

            <div className="flex min-w-0 items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2 text-sm text-chocolate-soft">
                    <Sparkles className="h-4 w-4 shrink-0 text-gray-700" strokeWidth={1.7} />

                    <span className="truncate">
                        {products.length} {products.length === 1 ? 'piece' : 'pieces'} available
                    </span>
                </div>
            </div>

            {/* Products */}

            <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
                {products.map((product) => (
                    <div key={product.id} className="min-w-0">
                        <ProductCard product={product} />
                    </div>
                ))}
            </div>
        </div>
    );
}
