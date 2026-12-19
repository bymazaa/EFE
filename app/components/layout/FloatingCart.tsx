'use client';

import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useCartCount } from '@/store/cart.store';

export function FloatingCart() {
    const cartCount = useCartCount();
    const pathname = usePathname();

    if (
        cartCount === 0 ||
        pathname === '/cart' ||
        pathname.startsWith('/checkout') ||
        pathname.startsWith('/admin')
    ) return null;

    return (
        <div className="fixed bottom-24 right-4 z-30 sm:bottom-auto sm:right-6 sm:top-1/2 sm:-translate-y-1/2">
            <Link
                href="/cart"
                aria-label={`View cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
                className="group relative flex h-14 w-14 animate-pulse items-center justify-center rounded-full border border-gray-600 bg-gradient-to-br from-gray-700 to-gray-950 text-white shadow-xl shadow-gray-900/25 transition hover:scale-105 hover:from-gray-600 hover:to-gray-900 active:scale-95 motion-reduce:animate-none sm:h-15 sm:w-15"
            >
                <span className="absolute inset-0 rounded-full bg-gray-500/30 motion-reduce:animate-none animate-ping" style={{ animationDuration: '3.2s', animationDelay: '1s' }} />
                <ShoppingCart className="relative h-6 w-6 transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110" strokeWidth={1.9} />
                <span className="absolute -right-1 -top-1 flex h-6 min-w-6 animate-bounce items-center justify-center rounded-full border-2 border-white bg-emerald-500 px-1 text-[10px] font-bold leading-none text-white shadow-md motion-reduce:animate-none">
                    {cartCount > 99 ? '99+' : cartCount}
                </span>
            </Link>
        </div>
    );
}
