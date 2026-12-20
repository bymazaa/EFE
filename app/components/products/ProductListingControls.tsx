import Link from 'next/link';
import { ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react';

export function ProductListingControls({ search, sort }: {
    search?: string;
    sort?: string;
}) {
    const hasFilters = Boolean(search || (sort && sort !== 'newest'));

    return (
        <section aria-labelledby="product-search-title" className="mb-7 rounded-2xl bg-gray-100/80 px-3.5 py-5 sm:mb-9 sm:rounded-3xl sm:px-7 sm:py-8 lg:px-9">
            <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gray-500">Explore the collection</p>
                    <h2 id="product-search-title" className="storefront-title mt-2 font-sans text-2xl text-chocolate sm:text-4xl">
                        Find your next favorite
                    </h2>
                </div>
                {hasFilters && <Link href="/products" className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 underline decoration-gray-300 underline-offset-4 hover:text-gray-950">
                    <X className="h-3.5 w-3.5" /> Clear filters
                </Link>}
            </div>

            <form action="/products" className="mt-5 flex min-w-0 flex-col gap-3 sm:mt-6 sm:flex-row sm:items-center">
                <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-full bg-white p-1.5 shadow-2xl shadow-gray-100 sm:gap-2">
                    <label htmlFor="product-search" className="sr-only">Search products</label>
                    <Search className="ml-2 h-4 w-4 shrink-0 text-gray-500 sm:ml-4 sm:h-5 sm:w-5" />
                    <input id="product-search" type="search" name="search" defaultValue={search} placeholder="Search products..."
                        className="product-search-input h-11 min-w-0 flex-1 bg-transparent text-sm font-medium text-gray-950 placeholder:font-normal placeholder:text-gray-400" />
                    <button type="submit" className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-gray-900 px-3 text-xs font-semibold text-white transition hover:bg-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-600 sm:h-11 sm:px-6 sm:text-sm">
                        Search
                    </button>
                </div>
                <label className="relative inline-flex h-12 shrink-0 items-center gap-2 self-start rounded-full bg-white pl-4 pr-3 text-gray-700 shadow-2xl shadow-gray-100 sm:h-14 sm:self-auto">
                    <SlidersHorizontal className="h-4 w-4 shrink-0 text-gray-600" />
                    <span className="sr-only">Sort products</span>
                    <select name="sort" aria-label="Sort products" defaultValue={sort || 'newest'}
                        className="product-sort-input h-full cursor-pointer appearance-none rounded-full bg-transparent pr-5 text-sm font-semibold">
                        <option value="newest">Newest</option>
                        <option value="price-low">Price: Low to high</option>
                        <option value="price-high">Price: High to low</option>
                        <option value="name">Name: A to Z</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3 h-3.5 w-3.5" />
                </label>
            </form>
        </section>
    );
}
