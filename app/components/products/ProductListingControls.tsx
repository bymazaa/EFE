import { ArrowRight, Search } from 'lucide-react';

export function ProductListingControls({
    search,
    sort,
}: {
    search?: string;
    sort?: string;
}) {
    const selectClass = 'h-12 w-full rounded-xl border border-gray-200 bg-white px-3.5 text-sm text-gray-700 outline-none transition focus:border-gray-400 focus:ring-2 focus:ring-gray-200 sm:w-[190px]';

    return (
        <form action="/products" className="mb-8 rounded-2xl border border-gray-200 bg-gradient-to-br from-white to-gray-50 p-4 shadow-2xl shadow-gray-100 sm:p-5">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-gray-500">
                <Search className="h-4 w-4" />
                Find your next favorite
            </div>
            <div className="flex flex-col gap-2.5 sm:flex-row">
                <label className="relative min-w-0 flex-1">
                    <span className="sr-only">Search products</span>
                    <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input type="search" name="search" defaultValue={search} placeholder="Search by product name or details..." className="h-12 w-full rounded-xl border border-gray-200 bg-white pl-11 pr-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-gray-400 focus:ring-2 focus:ring-gray-200" />
                </label>
                <div className="flex flex-col gap-2 sm:flex-row">
                    <label className="sr-only" htmlFor="product-sort">Sort products</label>
                    <select id="product-sort" name="sort" defaultValue={sort || 'newest'} className={selectClass}>
                        <option value="newest">Sort: Newest</option>
                        <option value="price-low">Price: Low to high</option>
                        <option value="price-high">Price: High to low</option>
                        <option value="name">Name: A to Z</option>
                    </select>
                    <button type="submit" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gray-900 px-5 text-sm font-semibold text-white transition hover:bg-gray-700">
                        Search <ArrowRight className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </form>
    );
}
