'use client';

import {
    useEffect,
    useMemo,
    useState,
    type MouseEvent,
} from 'react';

import { createPortal } from 'react-dom';

import { useRouter } from 'next/navigation';
import Image from 'next/image';

import { toast } from 'sonner';

import {
    ArrowRight,
    Check,
    ShoppingBag,
    X,
    Zap,
} from 'lucide-react';

import { useCartStore } from '@/store/cart.store';

import {
    MAX_ITEM_QUANTITY,
} from '@/lib/validation/cart.schema';

import { cn } from '@/lib/utils';

import {
    buttonVariants,
} from '@/app/components/ui/Button';

/* ------------------------------------------------------------------
   Types
------------------------------------------------------------------ */

interface ProductVariant {
    size: string;
    stock: number;
}

type PendingAction = 'cart' | 'buy' | null;

interface AddToCartButtonsProps {
    productId: string;
    productName: string;
    productImage?: string;
    variants: ProductVariant[];
    quantity?: number;
    layout?: 'row' | 'stack' | 'card';
}

/* ------------------------------------------------------------------
   Helpers
------------------------------------------------------------------ */

function normalizeSize(size: string) {
    return size.trim().toLowerCase();
}

/* ------------------------------------------------------------------
   Component
------------------------------------------------------------------ */

export function AddToCartButtons({
    productId,
    productName,
    productImage,
    variants,
    quantity = 1,
    layout = 'row',
}: AddToCartButtonsProps) {
    const router = useRouter();

    const [
        isSizePickerOpen,
        setIsSizePickerOpen,
    ] = useState(false);

    const [
        selectedSize,
        setSelectedSize,
    ] = useState('');

    const [
        pendingAction,
        setPendingAction,
    ] = useState<PendingAction>(null);

    /* ================================================================
       Portal mount
    ================================================================ */

    /* ================================================================
       Cart
    ================================================================ */

    const cartItems = useCartStore(
        (state) => state.items,
    );

    const addItem = useCartStore(
        (state) => state.addItem,
    );

    /* ================================================================
       Variants
    ================================================================ */

    const normalizedVariants = useMemo(() => {
        return variants
            .map((variant) => ({
                size: variant.size.trim(),
                stock: Math.max(
                    0,
                    variant.stock,
                ),
            }))
            .filter(
                (variant) => variant.size,
            );
    }, [variants]);

    const availableVariants = useMemo(
        () =>
            normalizedVariants.filter(
                (variant) =>
                    variant.stock > 0,
            ),
        [normalizedVariants],
    );

    const hasAnyStock =
        availableVariants.length > 0;

    const hasMultipleSizes =
        normalizedVariants.length > 1;

    const isStack = layout === 'stack';

    /* ================================================================
       Selected variant
    ================================================================ */

    const selectedVariant =
        normalizedVariants.find(
            (variant) =>
                normalizeSize(
                    variant.size,
                ) ===
                normalizeSize(
                    selectedSize,
                ),
        ) ?? null;

    /* ================================================================
       Current selected cart quantity
    ================================================================ */

    const selectedCartItemQuantity =
        selectedSize
            ? (cartItems.find(
                  (item) =>
                      item.productId ===
                          productId &&
                      normalizeSize(
                          item.size,
                      ) ===
                          normalizeSize(
                              selectedSize,
                          ),
              )?.quantity ?? 0)
            : 0;

    /* ================================================================
       Close modal
    ================================================================ */

    const closeSizePicker = () => {
        setIsSizePickerOpen(false);
        setPendingAction(null);
    };

    /* ================================================================
       Perform action
    ================================================================ */

    const handleAction = (
        action: Exclude<
            PendingAction,
            null
        >,
        size: string,
    ) => {
        const variant =
            normalizedVariants.find(
                (item) =>
                    normalizeSize(
                        item.size,
                    ) ===
                    normalizeSize(size),
            );

        if (!variant) {
            toast.error(
                'Please select a valid size.',
            );
            return;
        }

        if (variant.stock <= 0) {
            toast.error(
                `${variant.size} is currently out of stock.`,
            );
            return;
        }

        const safeQuantity = Math.max(
            1,
            Math.floor(quantity),
        );

        if (
            safeQuantity >
            MAX_ITEM_QUANTITY
        ) {
            toast.info(
                `You can add up to ${MAX_ITEM_QUANTITY} items.`,
            );
            return;
        }

        const existingQuantity =
            cartItems.find(
                (item) =>
                    item.productId ===
                        productId &&
                    normalizeSize(
                        item.size,
                    ) ===
                        normalizeSize(
                            variant.size,
                        ),
            )?.quantity ?? 0;

        const maximumQuantity =
            Math.min(
                variant.stock,
                MAX_ITEM_QUANTITY,
            );

        /* ------------------------------------------------------------
           Add to cart
        ------------------------------------------------------------ */

        if (action === 'cart') {
            const nextQuantity =
                existingQuantity +
                safeQuantity;

            if (
                nextQuantity >
                maximumQuantity
            ) {
                const remaining =
                    maximumQuantity -
                    existingQuantity;

                if (remaining <= 0) {
                    toast.info(
                        `You already have the maximum available quantity of size ${variant.size} in your cart.`,
                    );
                } else {
                    toast.info(
                        `Only ${remaining} more available for size ${variant.size}.`,
                    );
                }

                return;
            }

            addItem(
                productId,
                variant.size,
                safeQuantity,
            );

            toast.success(
                `${productName} (${variant.size}) added to cart.`,
            );

            closeSizePicker();
            return;
        }

        /* ------------------------------------------------------------
           Buy now
        ------------------------------------------------------------ */

        if (existingQuantity === 0) {
            if (
                safeQuantity >
                maximumQuantity
            ) {
                toast.info(
                    `Only ${maximumQuantity} available for size ${variant.size}.`,
                );

                return;
            }

            addItem(
                productId,
                variant.size,
                safeQuantity,
            );
        }

        closeSizePicker();
        router.push('/cart');
    };

    /* ================================================================
       Open size picker
    ================================================================ */

    const openSizePicker = (
        action: Exclude<
            PendingAction,
            null
        >,
    ) => {
        if (!normalizedVariants.length) {
            toast.error(
                'Size information is currently unavailable.',
            );
            return;
        }

        if (!hasAnyStock) {
            toast.error(
                `${productName} is currently out of stock.`,
            );
            return;
        }

        /* One size */

        if (!hasMultipleSizes) {
            const onlyVariant =
                availableVariants[0];

            if (!onlyVariant) {
                toast.error(
                    `${productName} is currently out of stock.`,
                );
                return;
            }

            handleAction(
                action,
                onlyVariant.size,
            );
            return;
        }

        /* Multiple sizes */

        const firstAvailable =
            availableVariants[0];

        setSelectedSize(
            firstAvailable?.size ??
                normalizedVariants[0]?.size ??
                '',
        );

        setPendingAction(action);
        setIsSizePickerOpen(true);
    };

    /* ================================================================
       Confirm
    ================================================================ */

    const handleConfirmSelection = () => {
        if (!pendingAction) {
            return;
        }

        if (!selectedSize) {
            toast.error(
                'Please select a size.',
            );
            return;
        }

        handleAction(
            pendingAction,
            selectedSize,
        );
    };

    /* ================================================================
       Button handlers
    ================================================================ */

    const handleAddToCart = (
        event: MouseEvent<HTMLButtonElement>,
    ) => {
        event.preventDefault();
        event.stopPropagation();

        openSizePicker('cart');
    };

    const handleBuyNow = (
        event: MouseEvent<HTMLButtonElement>,
    ) => {
        event.preventDefault();
        event.stopPropagation();

        openSizePicker('buy');
    };

    /* ================================================================
       Body scroll lock + Escape
    ================================================================ */

    useEffect(() => {
        if (!isSizePickerOpen) {
            return;
        }

        const previousOverflow =
            document.body.style.overflow;

        document.body.style.overflow =
            'hidden';

        const handleEscape = (
            event: KeyboardEvent,
        ) => {
            if (event.key === 'Escape') {
                closeSizePicker();
            }
        };

        document.addEventListener(
            'keydown',
            handleEscape,
        );

        return () => {
            document.body.style.overflow =
                previousOverflow;

            document.removeEventListener(
                'keydown',
                handleEscape,
            );
        };
    }, [isSizePickerOpen]);

    /* ================================================================
       Modal
    ================================================================ */

    const sizePickerModal = isSizePickerOpen && typeof document !== 'undefined'
        ? createPortal(
            <div
                className="fixed inset-0 z-[9999] flex items-end justify-center bg-black/50 p-0 backdrop-blur-sm sm:items-center sm:p-6"
                role="dialog"
                aria-modal="true"
                aria-labelledby="product-size-picker-title"
                onMouseDown={(event) => {
                    if (event.target === event.currentTarget) closeSizePicker();
                }}
            >
                <div className="max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-t-[2rem] border border-gray-200 bg-white shadow-2xl shadow-gray-900/20 sm:rounded-3xl">
                    <div className="flex items-start gap-4 border-b border-gray-100 bg-gray-50 px-5 py-5 sm:px-6">
                        {productImage && (
                            <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-100">
                                <Image src={productImage} alt="" fill sizes="64px" className="object-cover" />
                            </div>
                        )}
                        <div className="min-w-0 flex-1 self-center">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gray-500">
                                {pendingAction === 'buy' ? 'Buy now' : 'Add to cart'}
                            </p>
                            <h2 id="product-size-picker-title" className="mt-1 line-clamp-2 font-sans text-xl font-semibold leading-tight tracking-tight text-chocolate">
                                {productName}
                            </h2>
                        </div>
                        <button type="button" onClick={closeSizePicker} aria-label="Close size selector"
                            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-100 hover:text-gray-900">
                            <X className="h-4 w-4" />
                        </button>
                    </div>

                    <div className="px-5 py-6 sm:px-6">
                        <div className="flex items-center justify-between gap-3">
                            <div>
                                <p className="text-lg font-semibold tracking-tight text-chocolate">Choose a size</p>
                                <p className="mt-1 text-xs text-chocolate-soft">Select an available size to continue.</p>
                            </div>
                            <span className="rounded-full bg-gray-100 px-2.5 py-1 text-[10px] font-semibold text-gray-600">
                                {availableVariants.length} available
                            </span>
                        </div>

                        <div className="mt-5 grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                            {normalizedVariants.map((variant) => {
                                const isSelected = normalizeSize(variant.size) === normalizeSize(selectedSize);
                                const isOutOfStock = variant.stock <= 0;
                                return (
                                    <button
                                        key={variant.size}
                                        type="button"
                                        disabled={isOutOfStock}
                                        onClick={() => setSelectedSize(variant.size)}
                                        aria-pressed={isSelected}
                                        className={cn(
                                            'relative flex min-h-[70px] flex-col items-center justify-center rounded-xl border px-2 py-2 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-700',
                                            isSelected
                                                ? 'cursor-pointer border-gray-900 bg-gray-900 text-white shadow-md shadow-gray-200'
                                                : isOutOfStock
                                                    ? 'cursor-not-allowed border-gray-100 bg-gray-50 text-gray-400'
                                                    : 'cursor-pointer border-gray-200 bg-white text-chocolate hover:border-gray-500 hover:bg-gray-50',
                                        )}
                                    >
                                        {isSelected && <Check className="absolute right-1.5 top-1.5 h-3 w-3" />}
                                        <span className="text-sm font-bold">{variant.size}</span>
                                        <span className={cn('mt-1 text-[10px]', isSelected ? 'text-white/80' : isOutOfStock ? 'text-gray-400' : 'text-emerald-700')}>
                                            {isOutOfStock ? 'Sold out' : variant.stock <= 9 ? `${variant.stock} left` : 'In stock'}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="mt-5 rounded-xl border border-gray-100 bg-gray-50 px-4 py-3" aria-live="polite">
                            {selectedVariant ? (
                                <div className="flex items-center justify-between gap-3">
                                    <div>
                                        <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-500">Selected size</p>
                                        <p className="mt-0.5 text-sm font-semibold text-chocolate">{selectedVariant.size}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs font-medium text-emerald-700">{selectedVariant.stock} available</p>
                                        {selectedCartItemQuantity > 0 && <p className="mt-0.5 text-[10px] text-gray-500">{selectedCartItemQuantity} already in cart</p>}
                                    </div>
                                </div>
                            ) : <p className="text-xs text-gray-500">No size selected yet</p>}
                        </div>

                        <button type="button" onClick={handleConfirmSelection} disabled={!selectedVariant || selectedVariant.stock <= 0}
                            className="mt-5 flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gray-900 px-5 text-sm font-semibold text-white shadow-lg shadow-gray-200 transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400 disabled:shadow-none">
                            {pendingAction === 'buy' ? <ArrowRight className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
                            {pendingAction === 'buy' ? 'Buy Now' : 'Add to Cart'}
                        </button>
                        <button type="button" onClick={closeSizePicker}
                            className="mt-2 min-h-10 w-full cursor-pointer rounded-xl text-xs font-semibold text-gray-600 transition hover:bg-gray-100">
                            Cancel
                        </button>
                    </div>
                </div>
            </div>,
            document.body,
        )
        : null;


    /* ================================================================
       Render
    ================================================================ */

    return (
        <>
            {layout === 'card' ? (
                <div className="@container grid grid-cols-[1.2fr_0.9fr] gap-2">
                    <button
                        type="button"
                        onClick={handleAddToCart}
                        disabled={!hasAnyStock}
                        className="inline-flex min-h-10 min-w-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-gray-200 bg-white px-1.5 py-2 text-[11px] font-semibold text-gray-800 shadow-sm shadow-gray-100 transition hover:border-gray-300 hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-400 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400 @min-[230px]:text-xs"
                    >
                        <ShoppingBag className="hidden h-3.5 w-3.5 shrink-0 @min-[230px]:block" strokeWidth={1.75} />
                        {hasAnyStock ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                    <button
                        type="button"
                        onClick={handleBuyNow}
                        disabled={!hasAnyStock}
                        aria-label="Buy Now"
                        className="inline-flex min-h-10 min-w-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-gray-900 bg-gray-900 px-1.5 py-2 text-[11px] font-semibold text-white shadow-sm shadow-gray-200 transition hover:border-gray-700 hover:bg-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-400 disabled:cursor-not-allowed disabled:border-gray-200 disabled:bg-gray-100 disabled:text-gray-400 @min-[230px]:text-xs"
                    >
                        Buy<span className="hidden @min-[180px]:inline"> Now</span>
                        <ArrowRight className="h-3 w-3 shrink-0 @min-[180px]:h-3.5 @min-[180px]:w-3.5" strokeWidth={1.75} />
                    </button>
                </div>
            ) : (
            <div
                className={cn(
                    'flex w-full gap-2',
                    isStack
                        ? 'flex-col'
                        : 'flex-col sm:flex-row',
                )}
            >
                {/* Add to Cart */}

                <button
                    type="button"
                    onClick={handleAddToCart}
                    disabled={!hasAnyStock}
                    className={buttonVariants({
                        variant: 'secondary',
                        size: isStack
                            ? 'lg'
                            : 'sm',
                        className:
                            'w-full cursor-pointer gap-1 border-gray-200 bg-gray-100 text-gray-900 transition-colors hover:border-gray-300 hover:bg-gray-200 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400',
                    })}
                >
                    <ShoppingBag
                        className="h-4 w-4 shrink-0"
                        strokeWidth={1.75}
                    />

                    {hasAnyStock
                        ? 'Add to Cart'
                        : 'Out of Stock'}
                </button>

                {/* Buy Now */}

                <button
                    type="button"
                    onClick={handleBuyNow}
                    disabled={!hasAnyStock}
                    className={buttonVariants({
                        size: isStack
                            ? 'lg'
                            : 'sm',
                        className:
                            'w-full cursor-pointer gap-1.5 border border-gray-950 bg-gray-950 text-white shadow-sm hover:border-black hover:bg-black disabled:cursor-not-allowed disabled:border-gray-200 disabled:bg-gray-100 disabled:text-gray-400 disabled:shadow-none',
                    })}
                >
                    <Zap
                        className="h-4 w-4 shrink-0"
                        fill="currentColor"
                        strokeWidth={1.6}
                    />

                    Buy Now
                </button>
            </div>
            )}

            {sizePickerModal}
        </>
    );
}

