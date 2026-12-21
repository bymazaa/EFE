'use client';

import { useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
    Menu,
    ShoppingBag,
    X,
} from 'lucide-react';

import { cn } from '@/lib/utils';
import { useCartCount } from '@/store/cart.store';

const FALLBACK_LOGO = '/EFE%20_edited.avif';

const NAV_ITEMS = [
    { href: '/', label: 'Home' },
    { href: '/products', label: 'Products' },
    { href: '/order-status', label: 'Status' },
    { href: '/size-guide', label: 'Size Guide' },
    { href: '/about', label: 'Our Story' },
    { href: '/contact', label: 'Contact' },
] as const;

export function Header({
    brandName,
    logoUrl,
}: {
    brandName: string;
    logoUrl: string;
}) {
    const pathname = usePathname();

    const [isMenuOpen, setIsMenuOpen] =
        useState(false);
    const [failedLogoUrl, setFailedLogoUrl] = useState('');
    const [fallbackFailed, setFallbackFailed] = useState(false);
    const displayedLogo = logoUrl && logoUrl !== failedLogoUrl ? logoUrl : FALLBACK_LOGO;
    const cartCount = useCartCount();

    const isActive = (href: string) =>
        href === '/'
            ? pathname === '/'
            : pathname.startsWith(href);

    return (
        <header className="sticky top-0 z-40 border-b border-gray-200/80 bg-[#f9fafb]/90 shadow-sm shadow-gray-200/30 backdrop-blur-xl">
            <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

                {/* ================================================== */}
                {/* Logo */}
                {/* ================================================== */}

                <Link
                    href="/"
                    onClick={() => setIsMenuOpen(false)}
                    className="group flex min-w-0 items-center gap-2.5 sm:gap-3"
                >
                    {!fallbackFailed || displayedLogo !== FALLBACK_LOGO ? (
                        <span className="relative flex h-10 w-10 shrink-0 overflow-hidden rounded-xl bg-white shadow-2xl shadow-gray-100 ring-1 ring-gray-200/80 sm:h-11 sm:w-11">
                            <Image
                                src={displayedLogo}
                                alt=""
                                fill
                                sizes="44px"
                                className="object-contain p-1"
                                onError={() => {
                                    if (displayedLogo === FALLBACK_LOGO) setFallbackFailed(true);
                                    else setFailedLogoUrl(displayedLogo);
                                }}
                            />
                        </span>
                    ) : (
                        <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-900 text-lg font-bold text-white sm:h-11 sm:w-11">
                            {brandName.slice(0, 1).toUpperCase()}
                        </span>
                    )}

                    <span className="min-w-0 leading-none">
                        <span className="block truncate text-[19px] font-bold tracking-[-0.05em] text-gray-950 transition-colors group-hover:text-gray-700 sm:text-[22px]"
                            style={{ fontFamily: "'Manrope', sans-serif" }}>
                            {brandName}
                        </span>
                        <span className="mt-1 block truncate text-[9px] font-semibold uppercase tracking-[0.13em] text-gray-500 sm:text-[10px]">
                            Everyday Fabric Essentials
                        </span>
                    </span>
                </Link>

                {/* ================================================== */}
                {/* Desktop Navigation */}
                {/* ================================================== */}

                <nav className="hidden items-center gap-8 md:flex">
                    {NAV_ITEMS.map(
                        ({ href, label }) => {
                            const active =
                                isActive(href);

                            return (
                                <Link
                                    key={href}
                                    href={href}
                                    className={cn(
                                        'group relative py-2 text-[14px] font-medium transition-colors duration-200',
                                        active
                                            ? 'text-chocolate'
                                            : 'text-chocolate-soft hover:text-chocolate',
                                    )}
                                >
                                    {label}

                                    <span
                                        className={cn(
                                            'absolute bottom-0 left-0 h-0.5 rounded-full bg-gray-700 transition-all duration-300',
                                            active
                                                ? 'w-full'
                                                : 'w-0 group-hover:w-1/2',
                                        )}
                                    />
                                </Link>
                            );
                        },
                    )}
                </nav>

                {/* ================================================== */}
                {/* Right Actions */}
                {/* ================================================== */}

                <div className="flex items-center gap-1.5">

                    {/* Go Admin */}
                    <Link
                        href="/admin"
                        className="hidden rounded-xl px-3 py-2 text-[14px] font-semibold text-chocolate-soft transition-all duration-200 hover:bg-gray-100 hover:text-chocolate sm:flex"
                    >
                        Go Admin
                    </Link>

                    {/* Cart */}
                    <Link
                        href="/cart"
                        aria-label={`View cart${cartCount > 0 ? `, ${cartCount} items` : ''}`}
                        className="group relative flex h-10 w-10 items-center justify-center rounded-xl text-chocolate-soft transition-all duration-200 hover:bg-gray-100 hover:text-chocolate"
                    >
                        <ShoppingBag className="h-5 w-5 transition-transform duration-200 group-hover:scale-105" strokeWidth={1.75} />
                        {cartCount > 0 ? (
                            <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gray-800 px-1 text-[10px] font-bold leading-none text-white shadow-sm">
                                {cartCount > 9 ? '9+' : cartCount}
                            </span>
                        ) : null}
                    </Link>

                    {/* Mobile Toggle */}
                    <button
                        type="button"
                        onClick={() =>
                            setIsMenuOpen(
                                (prev) => !prev,
                            )
                        }
                        aria-label={
                            isMenuOpen
                                ? 'Close menu'
                                : 'Open menu'
                        }
                        aria-expanded={
                            isMenuOpen
                        }
                        className="flex h-10 w-10 items-center justify-center rounded-xl text-chocolate-soft transition-all duration-200 hover:bg-gray-100 hover:text-chocolate md:hidden"
                    >
                        {isMenuOpen ? (
                            <X
                                className="h-5 w-5"
                                strokeWidth={1.8}
                            />
                        ) : (
                            <Menu
                                className="h-5 w-5"
                                strokeWidth={1.8}
                            />
                        )}
                    </button>
                </div>
            </div>

            {/* ================================================== */}
            {/* Mobile Navigation */}
            {/* ================================================== */}

            <div
                className={cn(
                    'overflow-hidden border-t border-gray-200/80 bg-[#f9fafb] transition-all duration-300 md:hidden',
                    isMenuOpen
                        ? 'max-h-[80vh] opacity-100'
                        : 'max-h-0 border-transparent opacity-0',
                )}
            >
                <nav className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
                    <div className="rounded-2xl border border-gray-200 bg-white p-3 shadow-2xl shadow-gray-100">
                        <div className="mb-2 flex items-center justify-between px-2 py-1">
                            <div>
                                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-500">Explore</p>
                                <p className="mt-0.5 text-sm font-semibold text-chocolate">Browse {brandName}</p>
                            </div>
                            <span className="rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-medium text-gray-600">Menu</span>
                        </div>

                        <div className="grid grid-cols-2 gap-1">
                        {NAV_ITEMS.map(
                            ({
                                href,
                                label,
                            }) => {
                                const active =
                                    isActive(href);

                                return (
                                    <Link
                                        key={href}
                                        href={href}
                                        onClick={() =>
                                            setIsMenuOpen(
                                                false,
                                            )
                                        }
                                        className={cn(
                                            'flex min-h-12 items-center justify-between rounded-xl px-3.5 py-3 text-sm font-medium transition-all duration-200',
                                            active
                                                ? 'bg-gray-100 text-gray-900'
                                                : 'text-chocolate-soft hover:bg-gray-50 hover:text-chocolate',
                                        )}
                                    >
                                        <span>
                                            {label}
                                        </span>

                                        {active ? (
                                            <span className="h-1.5 w-1.5 rounded-full bg-gray-700" />
                                        ) : null}
                                    </Link>
                                );
                            },
                        )}
                        </div>

                        <div className="mt-3 grid grid-cols-2 gap-2 border-t border-gray-100 pt-3">
                            <Link href="/admin" onClick={() => setIsMenuOpen(false)} className="flex min-h-12 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 px-3 py-3 text-sm font-semibold text-chocolate transition hover:bg-gray-100">
                                Go Admin
                            </Link>
                            <Link href="/cart" onClick={() => setIsMenuOpen(false)} aria-label={`View cart${cartCount > 0 ? `, ${cartCount} items` : ''}`} className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gray-900 px-3 py-3 text-sm font-semibold text-white transition hover:bg-gray-800">
                                <ShoppingBag className="h-4 w-4" />
                                View Cart
                                {cartCount > 0 ? <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold text-gray-900">{cartCount > 99 ? '99+' : cartCount}</span> : null}
                            </Link>
                        </div>
                    </div>
                </nav>
            </div>
        </header>
    );
}

