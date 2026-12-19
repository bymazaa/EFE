import { Search } from 'lucide-react';

export function ProductFilters({
    basePath,
    search,
    status,
    inventory,
}: {
    basePath: string;
    search?: string;
    status?: string;
    inventory?: string;
}) {
    const selectClass = 'h-10 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-700 outline-none transition focus:border-gray-400 focus:ring-2 focus:ring-gray-200 sm:w-auto';

    return (
        <form action={basePath} className="flex w-full flex-col gap-2 rounded-2xl border border-gray-200 bg-gray-50/70 p-3 sm:flex-row sm:flex-wrap sm:items-center sm:p-4">
            <label className="relative min-w-0 flex-1 sm:min-w-[220px]">
                <span className="sr-only">Search products</span>
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input type="search" name="search" placeholder="Search products..." defaultValue={search} className="h-10 w-full rounded-lg border border-gray-200 bg-white pl-9 pr-3 text-sm text-gray-800 outline-none placeholder:text-gray-400 transition focus:border-gray-400 focus:ring-2 focus:ring-gray-200" />
            </label>
            <select aria-label="Filter by product status" name="status" defaultValue={status || 'all'} className={selectClass}>
                <option value="all">All statuses</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
            </select>
            <select aria-label="Filter by inventory" name="inventory" defaultValue={inventory || 'all'} className={selectClass}>
                <option value="all">All inventory</option>
                <option value="in-stock">In stock</option>
                <option value="low-stock">Low stock</option>
                <option value="out-of-stock">Out of stock</option>
            </select>
            <input type="hidden" name="page" value="1" />
            <button type="submit" className="h-10 rounded-lg bg-gray-900 px-4 text-sm font-semibold text-white transition hover:bg-gray-700">Apply filters</button>
        </form>
    );
}
