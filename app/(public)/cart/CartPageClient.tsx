'use client';

import Image from 'next/image';
import Link from 'next/link';

import {
    AlertCircle,
    ArrowLeft,
    ArrowRight,
    Minus,
    Plus,
    RefreshCw,
    ShoppingBag,
    Trash2,
} from 'lucide-react';

import {
    useEffect,
    useMemo,
    useState,
} from 'react';

import { toast } from 'sonner';

import { useCartStore } from '@/store/cart.store';

import {
    formatPrice,
    hasDiscount,
} from '@/lib/utils';

import type {
    CartValidationDTO,
    CartValidationItemDTO,
} from '@/services/order.service';

import { validateCartAction } from './action';

import {
    MAX_ITEM_QUANTITY,
} from '@/lib/validation/cart.schema';

import { categoryName } from '@/lib/constants';

/* ========================================================================== */
/* Types                                                                      */
/* ========================================================================== */

type ValidationState = {
    data: CartValidationDTO | null;
    loading: boolean;
    error: string | null;
};

/* ========================================================================== */
/* Helpers                                                                    */
/* ========================================================================== */

/**
 * A cart line is uniquely identified by:
 *
 * productId + size
 *
 * The same product can therefore exist in the cart
 * with different sizes.
 */
function getCartItemKey(
    productId: string,
    size: string,
): string {
    return `${productId}:${size
        .trim()
        .toLowerCase()}`;
}

/**
 * Maximum quantity allowed for a cart line.
 *
 * Both product stock and global cart limit matter.
 */
function getMaxQuantity(
    availableStock: number,
): number {
    return Math.min(
        Math.max(availableStock, 0),
        MAX_ITEM_QUANTITY,
    );
}

/* ========================================================================== */
/* Main Component                                                             */
/* ========================================================================== */

export default function CartPageClient() {
    /* ======================================================================
       Zustand Cart State
    ====================================================================== */

    const items = useCartStore(
        (state) => state.items,
    );

    const removeItem = useCartStore(
        (state) => state.removeItem,
    );

    const setQuantity = useCartStore(
        (state) => state.setQuantity,
    );

    const clear = useCartStore(
        (state) => state.clear,
    );

    /*
     * Zustand/localStorage stores only:
     *
     * - productId
     * - size
     * - quantity
     *
     * Product name, price, image, stock and availability
     * come from the server validation response.
     */

    /* ======================================================================
       Server Validation State
    ====================================================================== */

    const [validation, setValidation] =
        useState<ValidationState>({
            data: null,
            loading: true,
            error: null,
        });

    /* ======================================================================
       Cart Items Key
    ====================================================================== */

    /*
     * Server validation runs when product + size combinations change.
     *
     * Quantity-only changes do NOT trigger another server request.
     */
    const cartItemsKey = useMemo(() => {
        return items
            .map((item) =>
                getCartItemKey(
                    item.productId,
                    item.size,
                ),
            )
            .sort()
            .join(',');
    }, [items]);

    /* ======================================================================
       Validate Cart
    ====================================================================== */

    useEffect(() => {
        let cancelled = false;

        async function validate() {
            const currentItems =
                useCartStore.getState().items;

            /* ----------------------------------------------------------------
               Empty cart
            ---------------------------------------------------------------- */

            if (currentItems.length === 0) {
                setValidation({
                    data: null,
                    loading: false,
                    error: null,
                });

                return;
            }

            /* ----------------------------------------------------------------
               Show validation loading
            ---------------------------------------------------------------- */

            setValidation((prev) => ({
                ...prev,
                loading: true,
                error: null,
            }));

            /* ----------------------------------------------------------------
               Server validation
            ---------------------------------------------------------------- */

            const result =
                await validateCartAction(
                    currentItems,
                );

            /* ----------------------------------------------------------------
               Ignore outdated request
            ---------------------------------------------------------------- */

            if (cancelled) {
                return;
            }

            /* ----------------------------------------------------------------
               Action failed
            ---------------------------------------------------------------- */

            if (!result.success) {
                setValidation({
                    data: null,
                    loading: false,
                    error: result.error,
                });

                return;
            }

            const data = result.data;

            /* ----------------------------------------------------------------
               ActionResult data can be optional
            ---------------------------------------------------------------- */

            if (!data) {
                setValidation({
                    data: null,
                    loading: false,
                    error:
                        'Unable to validate your cart.',
                });

                return;
            }

            /* ----------------------------------------------------------------
               Remove products that no longer exist
            ---------------------------------------------------------------- */

            if (
                data.removedProductIds.length > 0
            ) {
                const latestCart =
                    useCartStore
                        .getState()
                        .items;

                for (const productId of
                    data.removedProductIds) {
                    const productItems =
                        latestCart.filter(
                            (item) =>
                                item.productId ===
                                productId,
                        );

                    for (const item of
                        productItems) {
                        useCartStore
                            .getState()
                            .removeItem(
                                item.productId,
                                item.size,
                            );
                    }
                }

                toast.error(
                    data.removedProductIds
                        .length === 1
                        ? 'A product was removed from your cart because it is no longer available.'
                        : 'Some products were removed from your cart because they are no longer available.',
                );
            }

            /* ----------------------------------------------------------------
               Store validation result
            ---------------------------------------------------------------- */

            setValidation({
                data,
                loading: false,
                error: null,
            });
        }

        validate();

        return () => {
            cancelled = true;
        };

        /*
         * Intentionally depend only on cartItemsKey.
         *
         * Quantity changes stay local and do not trigger
         * another validation request.
         */
    }, [cartItemsKey]);

    /* ======================================================================
       Server Validated Items
    ====================================================================== */

    /* ======================================================================
       Merge Server Data + Local Quantity + Size
    ====================================================================== */

    const currentValidatedItems =
        useMemo(() => {
            const validatedItems = validation.data?.items ?? [];
            /*
             * Fast lookup map:
             *
             * productId + size -> quantity
             */
            const localCartMap =
                new Map(
                    items.map((item) => [
                        getCartItemKey(
                            item.productId,
                            item.size,
                        ),
                        item.quantity,
                    ]),
                );

            /*
             * Keep only product + size combinations
             * that still exist in local Zustand cart.
             */
            return validatedItems
                .filter((item) =>
                    localCartMap.has(
                        getCartItemKey(
                            item.productId,
                            item.size,
                        ),
                    ),
                )
                .map((item) => {
                    const key =
                        getCartItemKey(
                            item.productId,
                            item.size,
                        );

                    const quantity =
                        localCartMap.get(key) ??
                        item.quantity;

                    return {
                        ...item,
                        quantity,
                        lineTotal:
                            item.price *
                            quantity,
                    };
                });
        }, [
            validation.data,
            items,
        ]);

    /* ======================================================================
       Active Products
    ====================================================================== */

    /*
     * An item is active only when:
     *
     * 1. Product/size itself is available
     * 2. Current local quantity does not exceed stock
     *
     * This is important because quantity changes are local and do not
     * trigger another server validation request.
     */
    const activeItems = useMemo(
        () =>
            currentValidatedItems.filter(
                (item) =>
                    item.isActive &&
                    item.availableStock >=
                        item.quantity,
            ),
        [currentValidatedItems],
    );

    /* ======================================================================
       Unavailable Products
    ====================================================================== */

    /*
     * An item becomes unavailable if:
     *
     * - Product/size is unavailable
     * OR
     * - Current local quantity exceeds available stock
     */
    const unavailableItems = useMemo(
        () =>
            currentValidatedItems.filter(
                (item) =>
                    !item.isActive ||
                    item.quantity >
                        item.availableStock,
            ),
        [currentValidatedItems],
    );

    /* ======================================================================
       Item Count
    ====================================================================== */

    const itemCount = useMemo(
        () =>
            activeItems.reduce(
                (total, item) =>
                    total + item.quantity,
                0,
            ),
        [activeItems],
    );

    /* ======================================================================
       Subtotal
    ====================================================================== */

    const subtotal = useMemo(
        () =>
            activeItems.reduce(
                (total, item) =>
                    total + item.lineTotal,
                0,
            ),
        [activeItems],
    );

    /* ======================================================================
       Checkout Permission
    ====================================================================== */

    const canCheckout =
        !validation.loading &&
        activeItems.length > 0 &&
        unavailableItems.length === 0;

    /* ======================================================================
       Increase Quantity
    ====================================================================== */

    const handleIncrease = (
        productId: string,
        size: string,
        quantity: number,
        availableStock: number,
    ) => {
        const maxQuantity =
            getMaxQuantity(
                availableStock,
            );

        /* ------------------------------------------------------------------
           No stock
        ------------------------------------------------------------------ */

        if (availableStock <= 0) {
            toast.warning(
                `Size ${size} is currently out of stock.`,
            );

            return;
        }

        /* ------------------------------------------------------------------
           Stock / global limit reached
        ------------------------------------------------------------------ */

        if (quantity >= maxQuantity) {
            toast.warning(
                `Only ${maxQuantity} available for size ${size}.`,
            );

            return;
        }

        /* ------------------------------------------------------------------
           Local Zustand update
        ------------------------------------------------------------------ */

        setQuantity(
            productId,
            size,
            quantity + 1,
        );
    };

    /* ======================================================================
       Decrease Quantity
    ====================================================================== */

    const handleDecrease = (
        productId: string,
        size: string,
        quantity: number,
    ) => {
        /*
         * Quantity must never go below 1.
         */
        if (quantity <= 1) {
            return;
        }

        setQuantity(
            productId,
            size,
            quantity - 1,
        );
    };

    /* ======================================================================
       Remove Item
    ====================================================================== */

    const handleRemove = (
        productId: string,
        size: string,
        productName: string,
    ) => {
        removeItem(
            productId,
            size,
        );

        toast.success(
            `${productName} (${size}) removed from cart.`,
        );
    };

    /* ======================================================================
       Clear Cart
    ====================================================================== */

    const handleClear = () => {
        clear();

        toast.success(
            'Your cart has been cleared.',
        );
    };


    if (!validation.loading && items.length === 0) {
        return (
            <main className="flex min-h-[65vh] items-center justify-center bg-[#f9fafb] px-4 py-16">
                <div className="w-full max-w-lg rounded-3xl border border-gray-200 bg-white px-6 py-12 text-center shadow-2xl shadow-gray-100 sm:px-10">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100 text-chocolate">
                        <ShoppingBag className="h-7 w-7" strokeWidth={1.5} />
                    </div>
                    <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-chocolate-muted">Shopping cart</p>
                    <h1 className="storefront-title mt-2 font-sans text-3xl font-semibold tracking-tight text-chocolate">Your cart is empty</h1>
                    <p className="mt-3 text-sm leading-6 text-chocolate-soft">Explore our {categoryName} and add your favorite pieces to get started.</p>
                    <Link href="/products" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-button-primary px-6 py-3 text-sm font-semibold text-button-primary-text transition hover:bg-button-primary-hover">
                        Explore {categoryName} <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-[70vh] bg-[#f9fafb] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
            <div className="mx-auto max-w-6xl">
                <Link href="/products" className="inline-flex items-center gap-2 text-sm font-medium text-chocolate-soft transition hover:text-chocolate">
                    <ArrowLeft className="h-4 w-4" /> Continue shopping
                </Link>
                <header className="mt-5 flex flex-wrap items-end justify-between gap-4 border-b border-gray-200 pb-6">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-chocolate-muted">Shopping cart</p>
                        <h1 className="storefront-title mt-2 font-sans text-3xl font-semibold tracking-tight text-chocolate sm:text-4xl">Your cart</h1>
                        <p className="mt-2 text-sm text-chocolate-soft">{validation.loading ? 'Checking your items…' : `${itemCount} ${itemCount === 1 ? 'item' : 'items'} ready for checkout`}</p>
                    </div>
                    {items.length > 0 && <button type="button" onClick={handleClear} disabled={validation.loading} className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-chocolate-soft transition hover:border-red-200 hover:text-red-600 disabled:opacity-50">
                        <Trash2 className="h-4 w-4" /> Clear cart
                    </button>}
                </header>

                {validation.error && <div role="alert" className="mt-6 flex gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    <AlertCircle className="h-5 w-5 shrink-0" />
                    <div><p className="font-semibold">Couldn’t validate your cart</p><p className="mt-1">{validation.error}</p></div>
                </div>}
                {validation.loading && <div role="status" className="mt-6 flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4 text-sm text-chocolate-soft">
                    <RefreshCw className="h-4 w-4 animate-spin" /> Checking prices and availability…
                </div>}

                <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-8">
                    <section aria-label="Cart items" className="min-w-0 space-y-3">
                        <div className="flex items-center justify-between px-1 pb-1">
                            <h2 className="storefront-title text-lg font-semibold text-chocolate">Cart items</h2>
                            <span className="text-xs text-chocolate-muted">{items.length} selections</span>
                        </div>
                        {[...unavailableItems, ...activeItems].map((item) => (
                            <CartItemCard key={getCartItemKey(item.productId, item.size)} item={item}
                                unavailable={!item.isActive || item.quantity > item.availableStock}
                                onRemove={() => handleRemove(item.productId, item.size, item.name)}
                                onIncrease={() => handleIncrease(item.productId, item.size, item.quantity, item.availableStock)}
                                onDecrease={() => handleDecrease(item.productId, item.size, item.quantity)} />
                        ))}
                    </section>
                    <aside className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xl shadow-gray-100 sm:p-6 lg:sticky lg:top-24">
                        <h2 className="storefront-title text-lg font-semibold text-chocolate">Order summary</h2>
                        <div className="mt-5 space-y-3 text-sm">
                            <div className="flex justify-between gap-3 text-chocolate-soft"><span>Items</span><span className="font-medium text-chocolate">{itemCount}</span></div>
                            <div className="flex justify-between gap-3 text-chocolate-soft"><span>Subtotal</span><span className="font-medium text-chocolate">{validation.data ? formatPrice(subtotal) : '—'}</span></div>
                            <div className="flex justify-between gap-3 text-chocolate-soft"><span>Shipping</span><span className="text-xs">At checkout</span></div>
                        </div>
                        <div className="mt-5 flex items-center justify-between gap-3 border-t border-gray-200 pt-5">
                            <span className="font-semibold text-chocolate">Subtotal</span>
                            <span className="text-xl font-bold tracking-tight text-chocolate">{validation.data ? formatPrice(subtotal) : '—'}</span>
                        </div>
                        {unavailableItems.length > 0 && <p className="mt-4 rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-800">Remove unavailable items or reduce their quantities to continue.</p>}
                        {canCheckout ? (
                            <Link href="/checkout" className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-button-primary px-4 py-3.5 text-sm font-semibold text-button-primary-text transition hover:bg-button-primary-hover">
                                Proceed to checkout <ArrowRight className="h-4 w-4" />
                            </Link>
                        ) : (
                            <button type="button" disabled className="mt-6 w-full cursor-not-allowed rounded-xl bg-gray-100 px-4 py-3.5 text-sm font-semibold text-gray-400">Proceed to checkout</button>
                        )}
                        <p className="mt-3 text-center text-xs leading-5 text-chocolate-muted">Final totals and shipping are calculated at checkout.</p>
                    </aside>
                </div>
            </div>
        </main>
    );
}

function CartItemCard({ item, unavailable = false, onRemove, onIncrease, onDecrease }: {
    item: CartValidationItemDTO;
    unavailable?: boolean;
    onRemove: () => void;
    onIncrease: () => void;
    onDecrease: () => void;
}) {
    const discounted = hasDiscount(item.price, item.compareAtPrice);
    const maxQuantity = getMaxQuantity(item.availableStock);
    return (
        <article className={`rounded-2xl border bg-white p-3 shadow-2xl shadow-gray-100 sm:p-5 ${unavailable ? 'border-amber-200' : 'border-gray-200'}`}>
            {unavailable && <div className="mb-3 flex items-center gap-2 rounded-xl bg-amber-50 px-3 py-2 text-xs font-medium text-amber-800">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {item.availableStock <= 0 ? 'This size is out of stock.' : item.quantity > item.availableStock ? `Only ${item.availableStock} available. Reduce quantity.` : 'This product is unavailable.'}
            </div>}
            <div className="flex gap-3 sm:gap-5">
                <Link href={`/products/${item.slug}`} className="relative aspect-[3/4] w-24 shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-gray-100 sm:w-32">
                    {item.image ? <Image src={item.image} alt={item.name} fill sizes="(max-width: 640px) 96px, 128px" className="object-cover" /> : <span className="flex h-full items-center justify-center text-xs text-chocolate-muted">No image</span>}
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                        <Link href={`/products/${item.slug}`} className="min-w-0 hover:underline">
                            <h3 className="line-clamp-2 font-sans text-base font-semibold leading-snug text-chocolate sm:text-lg">{item.name}</h3>
                        </Link>
                        <button type="button" onClick={onRemove} aria-label={`Remove ${item.name}, size ${item.size}`} className="shrink-0 rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-600">
                            <Trash2 className="h-4 w-4" />
                        </button>
                    </div>
                    <p className="mt-1 text-xs text-chocolate-soft">Size <span className="ml-1 font-semibold text-chocolate">{item.size}</span></p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-chocolate">{formatPrice(item.price)}</span>
                        {discounted && <span className="text-xs text-chocolate-muted line-through">{formatPrice(item.compareAtPrice as number)}</span>}
                    </div>
                    <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-4">
                        <div className="inline-flex items-center rounded-lg border border-gray-200 bg-gray-50">
                            <button type="button" onClick={onDecrease} disabled={item.quantity <= 1} aria-label="Decrease quantity" className="flex h-9 w-9 items-center justify-center text-chocolate transition hover:bg-gray-100 disabled:opacity-35"><Minus className="h-3.5 w-3.5" /></button>
                            <span className="min-w-7 text-center text-sm font-semibold text-chocolate">{item.quantity}</span>
                            <button type="button" onClick={onIncrease} disabled={item.quantity >= maxQuantity || !item.isActive} aria-label="Increase quantity" className="flex h-9 w-9 items-center justify-center text-chocolate transition hover:bg-gray-100 disabled:opacity-35"><Plus className="h-3.5 w-3.5" /></button>
                        </div>
                        <div className="text-right"><p className="text-[10px] font-semibold uppercase tracking-wide text-chocolate-muted">Total</p><p className="text-base font-bold text-chocolate">{formatPrice(item.lineTotal)}</p></div>
                    </div>
                    {item.isActive && item.availableStock <= 9 && item.availableStock > 0 && <p className="mt-2 text-xs text-amber-700">Only {item.availableStock} left</p>}
                </div>
            </div>
        </article>
    );
}
