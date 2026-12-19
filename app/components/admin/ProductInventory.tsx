'use client';

import { useEffect, useState } from 'react';
import { X, PackageCheck, Boxes } from 'lucide-react';

import type { ProductVariantDTO } from '@/services/product.service';
import { LOW_STOCK_THRESHOLD } from '@/lib/constants';



type ProductInventoryProps = {
    variants: ProductVariantDTO[];
};

function getStockStatus(stock: number) {
    if (stock === 0) {
        return {
            label: 'Out of stock',
            textClass: 'text-red-600',
            valueClass: 'text-red-600',
        };
    }

    if (stock < LOW_STOCK_THRESHOLD) {
        return {
            label: 'Low stock',
            textClass: 'text-amber-600',
            valueClass: 'text-amber-700',
        };
    }

    return {
        label: 'In stock',
        textClass: 'text-emerald-600',
        valueClass: 'text-slate-900',
    };
}

export function ProductInventory({
    variants,
}: ProductInventoryProps) {
    const [isOpen, setIsOpen] = useState(false);

    const normalizedVariants = variants ?? [];

    const totalStock = normalizedVariants.reduce(
        (total, variant) => total + variant.stock,
        0,
    );

    const totalSizes = normalizedVariants.length;

    const isLowStock =
        totalStock > 0 &&
        totalStock < LOW_STOCK_THRESHOLD;

    const isOutOfStock =
        totalStock === 0 && totalSizes > 0;

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const handleKeyDown = (
            event: KeyboardEvent,
        ) => {
            if (event.key === 'Escape') {
                setIsOpen(false);
            }
        };

        const previousOverflow =
            document.body.style.overflow;

        document.body.style.overflow = 'hidden';

        window.addEventListener(
            'keydown',
            handleKeyDown,
        );

        return () => {
            document.body.style.overflow =
                previousOverflow;

            window.removeEventListener(
                'keydown',
                handleKeyDown,
            );
        };
    }, [isOpen]);

    let summaryTextClass = 'text-slate-900';

    if (isOutOfStock) {
        summaryTextClass = 'text-red-600';
    } else if (isLowStock) {
        summaryTextClass = 'text-amber-700';
    }

    return (
        <>
            {/* Inventory Summary */}
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-label={`View inventory details. ${totalStock} total units across ${totalSizes} sizes.`}
                aria-haspopup="dialog"
                className="group w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
            >
                <div className="min-w-[130px] rounded-xl border border-orange-100 bg-white px-3 py-2.5 transition group-hover:border-orange-200 group-hover:bg-orange-50/40">
                    <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                            <p
                                className={`text-sm font-bold ${summaryTextClass}`}
                            >
                                {totalStock} units
                            </p>

                            <p className="mt-0.5 text-xs text-chocolate-muted">
                                {totalSizes}{' '}
                                {totalSizes === 1
                                    ? 'size'
                                    : 'sizes'}
                            </p>
                        </div>

                        {(isLowStock ||
                            isOutOfStock) && (
                            <span
                                className={`pt-0.5 text-[11px] font-semibold ${
                                    isOutOfStock
                                        ? 'text-red-600'
                                        : 'text-amber-600'
                                }`}
                            >
                                {isOutOfStock
                                    ? 'Out'
                                    : 'Low'}
                            </span>
                        )}
                    </div>
                </div>
            </button>

            {/* Modal */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-900/35 p-4 backdrop-blur-sm"
                    onMouseDown={(event) => {
                        if (
                            event.target ===
                            event.currentTarget
                        ) {
                            setIsOpen(false);
                        }
                    }}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="inventory-modal-title"
                        className="w-full max-w-lg overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-md shadow-gray-500/20"
                    >
                        {/* Header */}
                        <div className="flex items-start justify-between gap-4 border-b border-orange-100 bg-[#fffaf6] px-5 py-5 sm:px-6">
                            <div className="min-w-0">
                                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-orange-600">
                                    <PackageCheck className="h-4 w-4" />
                                    Inventory overview
                                </div>

                                <h2
                                    id="inventory-modal-title"
                                    className="mt-2 font-serif text-xl font-bold text-chocolate sm:text-2xl"
                                >
                                    Stock by size
                                </h2>

                                <p className="mt-1 text-sm text-chocolate-soft">
                                    Current available inventory for each size.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() =>
                                    setIsOpen(false)
                                }
                                aria-label="Close inventory details"
                                className="shrink-0 cursor-pointer rounded-lg p-2 text-chocolate-muted transition hover:bg-orange-100 hover:text-chocolate"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        {/* Summary */}
                        <div className="grid grid-cols-2 gap-3 border-b border-orange-100 bg-white p-4 sm:px-6">
                            <div className="rounded-xl border border-orange-100 bg-[#fffaf6] px-4 py-3">
                                <p className="text-xs font-medium text-chocolate-muted">
                                    Total available
                                </p>

                                <p
                                    className={`mt-1 text-2xl font-bold ${summaryTextClass}`}
                                >
                                    {totalStock} units
                                </p>
                            </div>

                            <div className="rounded-xl border border-orange-100 bg-[#fffaf6] px-4 py-3">
                                <p className="flex items-center gap-1.5 text-xs font-medium text-chocolate-muted">
                                    <Boxes className="h-3.5 w-3.5" />
                                    Sizes
                                </p>

                                <p className="mt-1 text-2xl font-bold text-chocolate">
                                    {totalSizes}
                                </p>
                            </div>
                        </div>

                        {/* Inventory Table */}
                        <div className="max-h-[380px] overflow-y-auto">
                            {normalizedVariants.length ===
                            0 ? (
                                <div className="px-5 py-12 text-center">
                                    <Boxes className="mx-auto h-8 w-8 text-orange-300" />
                                    <p className="mt-3 text-sm font-semibold text-chocolate">
                                        No inventory added
                                    </p>

                                    <p className="mt-1 text-sm text-chocolate-muted">
                                        Add sizes and stock from
                                        the product edit page.
                                    </p>
                                </div>
                            ) : (
                                <div>
                                    {/* Table Header */}
                                    <div className="grid grid-cols-[1fr_auto_auto] items-center gap-4 border-b border-orange-100 bg-[#fffaf6] px-5 py-3.5 sm:px-6">
                                        <p className="text-[11px] font-bold uppercase tracking-wide text-chocolate-muted">
                                            Size
                                        </p>

                                        <p className="text-[11px] font-bold uppercase tracking-wide text-chocolate-muted">
                                            Status
                                        </p>

                                        <p className="text-right text-[11px] font-bold uppercase tracking-wide text-chocolate-muted">
                                            Available
                                        </p>
                                    </div>

                                    {/* Rows */}
                                    {normalizedVariants.map(
                                        (variant) => {
                                            const status =
                                                getStockStatus(
                                                    variant.stock,
                                                );

                                            return (
                                                <div
                                                    key={
                                                        variant.size
                                                    }
                                                    className="grid grid-cols-[1fr_auto_auto] items-center gap-4 border-b border-orange-50 px-5 py-4 transition-colors last:border-b-0 hover:bg-orange-50/40 sm:px-6"
                                                >
                                                    <p className="min-w-0 break-words text-sm font-semibold text-chocolate">
                                                        {variant.size}
                                                    </p>

                                                    <p
                                                        className={`text-xs font-semibold ${status.textClass}`}
                                                    >
                                                        {
                                                            status.label
                                                        }
                                                    </p>

                                                    <p
                                                        className={`min-w-[45px] text-right text-sm font-bold ${status.valueClass}`}
                                                    >
                                                        {
                                                            variant.stock
                                                        }
                                                    </p>
                                                </div>
                                            );
                                        },
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="flex flex-col gap-3 border-t border-orange-100 bg-[#fffaf6] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                            <div>
                                {isOutOfStock ? (
                                    <p className="text-xs font-semibold text-red-600">
                                        All sizes are currently out
                                        of stock.
                                    </p>
                                ) : isLowStock ? (
                                    <p className="text-xs font-semibold text-amber-600">
                                        Total inventory is below 10
                                        units.
                                    </p>
                                ) : (
                                    <p className="text-xs text-chocolate-muted">
                                        Inventory is managed
                                        separately for each size.
                                    </p>
                                )}
                            </div>

                            <button
                                type="button"
                                onClick={() =>
                                    setIsOpen(false)
                                }
                                className="shrink-0 cursor-pointer rounded-xl bg-orange-500 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
