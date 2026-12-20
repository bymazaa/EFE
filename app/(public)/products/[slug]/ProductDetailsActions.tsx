'use client';

import {
    useEffect,
    useMemo,
    useState,
} from 'react';

import { useRouter } from 'next/navigation';

import { toast } from 'sonner';

import {
    Minus,
    Plus,
    ShoppingCart,
    ArrowRight,
} from 'lucide-react';

import { useCartStore } from '@/store/cart.store';

import {
    MAX_ITEM_QUANTITY,
} from '@/lib/validation/cart.schema';

interface ProductVariant {
    size: string;
    stock: number;
}

interface ProductDetailsActionsProps {
    productId: string;
    productName: string;
    variants: ProductVariant[];
}

/* ============================================================
   Helpers
============================================================ */

function normalizeSize(size: string) {
    return size.trim().toLowerCase();
}

/* ============================================================
   Component
============================================================ */

export function ProductDetailsActions({
    productId,
    productName,
    variants,
}: ProductDetailsActionsProps) {
    const router = useRouter();

    /* ==========================================================
       Initial size
    ========================================================== */

    const initialSize = useMemo(() => {
        const firstAvailable = variants.find(
            (variant) => variant.stock > 0,
        );

        return (
            firstAvailable?.size ??
            variants[0]?.size ??
            ''
        );
    }, [variants]);

    const [selectedSize, setSelectedSize] =
        useState(initialSize);

    /* ==========================================================
       Keep selected size valid
    ========================================================== */

    useEffect(() => {
        if (variants.length === 0) {
            setSelectedSize('');
            return;
        }

        const selectedStillExists =
            variants.some(
                (variant) =>
                    normalizeSize(
                        variant.size,
                    ) ===
                    normalizeSize(
                        selectedSize,
                    ),
            );

        if (!selectedStillExists) {
            const firstAvailable =
                variants.find(
                    (variant) =>
                        variant.stock > 0,
                );

            setSelectedSize(
                firstAvailable?.size ??
                    variants[0]?.size ??
                    '',
            );
        }
    }, [variants, selectedSize]);

    /* ==========================================================
       Cart
    ========================================================== */

    const cartItem = useCartStore(
        (state) =>
            state.items.find(
                (item) =>
                    item.productId ===
                        productId &&
                    normalizeSize(
                        item.size,
                    ) ===
                        normalizeSize(
                            selectedSize,
                        ),
            ),
    );

    const addItem = useCartStore(
        (state) => state.addItem,
    );

    const setQuantity = useCartStore(
        (state) => state.setQuantity,
    );

    /* ==========================================================
       Selected variant
    ========================================================== */

    const selectedVariant =
        variants.find(
            (variant) =>
                normalizeSize(
                    variant.size,
                ) ===
                normalizeSize(
                    selectedSize,
                ),
        ) ?? null;

    const stock =
        selectedVariant?.stock ?? 0;

    const quantity =
        cartItem?.quantity ?? 0;

    const isInCart =
        quantity > 0;

    const isOutOfStock =
        !selectedVariant ||
        stock <= 0;

    /* ==========================================================
       Quantity limits
    ========================================================== */

    const maxAllowedQuantity =
        Math.min(
            MAX_ITEM_QUANTITY,
            Math.max(stock, 0),
        );

    const canIncrease =
        !isOutOfStock &&
        quantity < maxAllowedQuantity;

    /* ==========================================================
       Size selection
    ========================================================== */

    const handleSelectSize = (
        size: string,
    ) => {
        setSelectedSize(size);
    };

    /* ==========================================================
       Add to cart
    ========================================================== */

    const handleAddToCart = () => {
        if (!selectedVariant) {
            toast.error(
                'Please select a size.',
            );
            return;
        }

        if (stock <= 0) {
            toast.error(
                `${selectedVariant.size} is currently out of stock.`,
            );
            return;
        }

        if (
            quantity >=
            maxAllowedQuantity
        ) {
            toast.info(
                `You can add up to ${maxAllowedQuantity} of size ${selectedVariant.size}.`,
            );
            return;
        }

        if (isInCart) {
            setQuantity(
                productId,
                selectedVariant.size,
                quantity + 1,
            );
        } else {
            addItem(
                productId,
                selectedVariant.size,
                1,
            );
        }

        toast.success(
            `${productName} (${selectedVariant.size}) added to cart.`,
        );
    };

    /* ==========================================================
       Increase
    ========================================================== */

    const handleIncrease = () => {
        if (
            !selectedVariant ||
            stock <= 0
        ) {
            toast.error(
                'This size is out of stock.',
            );
            return;
        }

        if (
            quantity >=
            maxAllowedQuantity
        ) {
            toast.info(
                `You can add up to ${maxAllowedQuantity} of size ${selectedVariant.size}.`,
            );
            return;
        }

        setQuantity(
            productId,
            selectedVariant.size,
            quantity + 1,
        );
    };

    /* ==========================================================
       Decrease
    ========================================================== */

    const handleDecrease = () => {
        if (!selectedVariant) {
            return;
        }

        if (quantity <= 1) {
            setQuantity(
                productId,
                selectedVariant.size,
                0,
            );

            toast.success(
                `${productName} (${selectedVariant.size}) removed from cart.`,
            );

            return;
        }

        setQuantity(
            productId,
            selectedVariant.size,
            quantity - 1,
        );
    };

    /* ==========================================================
       Buy now
    ========================================================== */

    const handleBuyNow = () => {
        if (!selectedVariant) {
            toast.error(
                'Please select a size.',
            );
            return;
        }

        if (stock <= 0) {
            toast.error(
                `${selectedVariant.size} is currently out of stock.`,
            );
            return;
        }

        if (!isInCart) {
            addItem(
                productId,
                selectedVariant.size,
                1,
            );
        }

        router.push('/cart');
    };

    return (
        <div className="mt-5 w-full">
            {/* ======================================================
                Size Selection
            ====================================================== */}

            {variants.length > 0 ? (
                <div>
                    <div className="mb-3 flex items-end justify-between gap-4">
                        <div>
                            <p className="text-base font-semibold tracking-tight text-chocolate">
                                Select size
                            </p>

                            {selectedVariant ? (
                                <p
                                    className={`mt-1 text-xs ${
                                        isOutOfStock
                                            ? 'font-medium text-red-500'
                                            : stock <= 9
                                              ? 'font-medium text-gray-700'
                                              : 'text-chocolate-soft'
                                    }`}
                                >
                                    {isOutOfStock
                                        ? 'Out of stock'
                                        : stock <= 9
                                          ? `Only ${stock} left`
                                          : `${stock} available`}
                                </p>
                            ) : null}
                        </div>

                        <a
                            href="/size-guide"
                            className="cursor-pointer text-xs font-semibold text-gray-700 underline decoration-gray-300 underline-offset-4 transition hover:text-gray-800 hover:decoration-gray-500"
                        >
                            Size Guide
                        </a>
                    </div>

                    {/* Size buttons */}

                    <div
                        className="grid grid-cols-3 gap-2.5 sm:grid-cols-4"
                        role="group"
                        aria-label="Select product size"
                    >
                        {variants.map(
                            (variant) => {
                                const isSelected =
                                    normalizeSize(
                                        variant.size,
                                    ) ===
                                    normalizeSize(
                                        selectedSize,
                                    );

                                const variantOutOfStock =
                                    variant.stock <=
                                    0;

                                return (
                                    <button
                                        key={
                                            variant.size
                                        }
                                        type="button"
                                        onClick={() =>
                                            handleSelectSize(
                                                variant.size,
                                            )
                                        }
                                        aria-pressed={
                                            isSelected
                                        }
                                        aria-label={`${variant.size}${
                                            variantOutOfStock
                                                ? ' - out of stock'
                                                : ''
                                        }`}
                                        className={`
                                            relative
                                            flex
                                            h-12
                                            cursor-pointer
                                            items-center
                                            justify-center
                                            rounded-xl
                                            border
                                            px-4
                                            text-sm
                                            font-bold
                                            transition-all
                                            duration-200
                                            active:scale-[0.98]
                                            ${
                                                isSelected
                                                    ? 'border-gray-700 bg-gray-700 text-white shadow-md shadow-gray-200'
                                                    : variantOutOfStock
                                                      ? 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400 line-through'
                                                      : 'border-gray-200 bg-white text-chocolate hover:border-gray-400 hover:bg-gray-100'
                                            }
                                        `}
                                    >
                                        {isSelected ? (
                                            <span className="absolute right-2 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-white" />
                                        ) : null}

                                        {variant.size}
                                    </button>
                                );
                            },
                        )}
                    </div>
                </div>
            ) : (
                <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                    Size information is currently unavailable.
                </div>
            )}

            {/* ======================================================
                Selected stock info
            ====================================================== */}

            {selectedVariant ? (
                <div className="mt-4 flex min-h-5 items-center justify-between gap-3">
                    <p
                        className={`text-xs ${
                            isOutOfStock
                                ? 'font-medium text-red-500'
                                : stock <= 9
                                  ? 'font-medium text-gray-700'
                                  : 'text-emerald-600'
                        }`}
                    >
                        {isOutOfStock
                            ? `${selectedVariant.size} is out of stock`
                            : stock <= 9
                              ? `Only ${stock} left in ${selectedVariant.size}`
                              : `${stock} units available in ${selectedVariant.size}`}
                    </p>

                    {isInCart ? (
                        <p className="text-xs font-semibold text-chocolate-soft">
                            {quantity}{' '}
                            in cart
                        </p>
                    ) : null}
                </div>
            ) : null}

            {/* ======================================================
                Actions
            ====================================================== */}

            <div className="mt-5 grid grid-cols-2 gap-2.5">
                {/* Add to Cart / Quantity */}

                {isInCart ? (
                    <div
                        className={`
                            flex
                            h-13
                            w-full
                            items-center
                            justify-between
                            rounded-xl
                            border
                            bg-white
                            px-1.5
                            shadow-sm
                            ${
                                isOutOfStock
                                    ? 'border-red-100'
                                    : 'border-gray-300'
                            }
                        `}
                    >
                        <button
                            type="button"
                            onClick={
                                handleDecrease
                            }
                            aria-label={`Decrease ${productName} size ${selectedSize} quantity`}
                            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-chocolate-soft transition hover:bg-gray-100 hover:text-chocolate active:scale-95"
                        >
                            <Minus
                                className="h-4 w-4"
                                strokeWidth={2}
                            />
                        </button>

                        <div className="text-center">
                            <span
                                aria-live="polite"
                                className="block text-base font-bold leading-none text-chocolate"
                            >
                                {quantity}
                            </span>

                            <span className="mt-1 block text-[10px] font-medium text-chocolate-soft">
                                {selectedVariant?.size ??
                                    selectedSize}
                            </span>
                        </div>

                        <button
                            type="button"
                            onClick={
                                handleIncrease
                            }
                            disabled={
                                !canIncrease
                            }
                            aria-label={`Increase ${productName} size ${selectedSize} quantity`}
                            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-chocolate-soft transition hover:bg-gray-100 hover:text-chocolate active:scale-95 disabled:cursor-not-allowed disabled:opacity-35"
                        >
                            <Plus
                                className="h-4 w-4"
                                strokeWidth={2}
                            />
                        </button>
                    </div>
                ) : (
                    <button
                        type="button"
                        onClick={
                            handleAddToCart
                        }
                        disabled={
                            !selectedVariant ||
                            isOutOfStock
                        }
                        className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-3 text-sm font-semibold text-chocolate shadow-2xl shadow-gray-100 transition-colors duration-200 hover:border-gray-400 hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-400 disabled:cursor-not-allowed disabled:border-gray-200 disabled:bg-gray-100 disabled:text-gray-400 disabled:shadow-none"
                    >
                        <ShoppingCart
                            className="h-4 w-4 shrink-0"
                            strokeWidth={1.75}
                        />

                        {isOutOfStock
                            ? 'Out of Stock'
                            : 'Add to Cart'}
                    </button>
                )}

                {/* Buy Now */}

                <button
                    type="button"
                    onClick={
                        handleBuyNow
                    }
                    disabled={
                        !selectedVariant ||
                        isOutOfStock
                    }
                    className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-900 bg-gray-900 px-3 text-sm font-semibold text-white shadow-2xl shadow-gray-100 transition-colors duration-200 hover:border-gray-700 hover:bg-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-500 disabled:cursor-not-allowed disabled:border-gray-200 disabled:bg-gray-100 disabled:text-gray-400 disabled:shadow-none"
                >
                    <ArrowRight
                        className="h-4 w-4 shrink-0"
                        strokeWidth={2}
                    />

                    Buy Now
                </button>
            </div>

            {/* ======================================================
                Quantity information
            ====================================================== */}

            {isInCart &&
            selectedVariant ? (
                <p className="mt-2.5 text-center text-[11px] text-chocolate-muted">
                    {maxAllowedQuantity <
                    MAX_ITEM_QUANTITY
                        ? `Maximum ${maxAllowedQuantity} available for size ${selectedVariant.size}.`
                        : `Maximum ${MAX_ITEM_QUANTITY} items allowed.`}
                </p>
            ) : null}
        </div>
    );
}

