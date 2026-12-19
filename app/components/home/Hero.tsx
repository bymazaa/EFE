
import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight, Sparkles } from 'lucide-react';

import { buttonVariants } from '@/app/components/ui/Button';
import { categoryName } from '@/lib/constants';
import type { HomePageContentDTO } from '@/services/home-page-content.service';

export function Hero({
    brandName,
    content,
}: {
    brandName: string;
    content: HomePageContentDTO;
}) {
    return (
        <section className="relative overflow-hidden border-b border-gray-200 bg-gradient-to-br from-white via-gray-50 to-gray-100/70">
            {/* Soft background glow */}
            <div
                className="pointer-events-none absolute inset-0"
                style={{
                    background:
                        'radial-gradient(55% 70% at 78% 20%, rgba(148,163,184,0.16) 0%, transparent 72%)',
                }}
            />

            <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8 lg:py-20">
                {/* Left Content */}
                <div className="max-w-xl text-center sm:text-left">
                    <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/90 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-700 shadow-sm">
                        <Sparkles className="h-3.5 w-3.5" />
                        {brandName}
                    </div>

                    <h1 className="mt-5 text-balance font-sans text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.04em] text-gray-950 sm:mt-6 sm:text-5xl lg:text-[4.25rem]">
                        {content.heroTitle}
                        <span className="block text-gray-500">
                            {content.heroSubtitle}
                        </span>
                    </h1>

                    <p className="mx-auto mt-5 max-w-lg text-sm leading-6 text-gray-600 sm:mx-0 sm:mt-6 sm:text-base sm:leading-7">
                        Premium layers and everyday essentials, thoughtfully designed to bring comfort and confidence to your own style.
                    </p>

                    <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row">
                        <Link
                            href="/products"
                            className={buttonVariants({
                                size: 'lg',
                                className:
                                    'group w-full rounded-xl px-6 shadow-md shadow-gray-300/40 sm:w-auto',
                            })}
                        >
                            Shop {categoryName}

                            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </Link>

                        <Link
                            href="/about"
                            className="inline-flex w-full items-center justify-center rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-800 transition hover:border-gray-300 hover:bg-gray-50 sm:w-auto"
                        >
                            Our Story
                        </Link>
                    </div>

                    {/* Small highlights */}
                    <div className="mx-auto mt-8 grid max-w-md grid-cols-3 border-t border-gray-200 pt-5 text-left sm:mx-0 sm:mt-10 sm:pt-6">
                        <div>
                            <p className="font-sans text-xl text-chocolate">
                                Bold
                            </p>
                            <p className="mt-1 text-xs text-chocolate-muted">
                                Streetwear
                            </p>
                        </div>

                        <div className="border-l border-gray-200 pl-4">
                            <p className="font-sans text-xl text-chocolate">
                                Refined
                            </p>
                            <p className="mt-1 text-xs text-chocolate-muted">
                                Everyday Style
                            </p>
                        </div>

                        <div className="border-l border-gray-200 pl-4">
                            <p className="font-sans text-xl text-chocolate">
                                EFE
                            </p>
                            <p className="mt-1 text-xs text-chocolate-muted">
                                Everyday Excellence
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right Image */}
                <div className="relative lg:ml-auto lg:w-full lg:max-w-xl">
                    {/* Glow */}
                    <div className="absolute -inset-4 -z-10 rounded-[3rem] bg-gray-300/25 blur-3xl sm:-inset-6" />

                    {/* Main image */}
                    <div className="relative overflow-hidden rounded-[1.6rem] border border-white bg-white p-1.5 shadow-[0_24px_70px_-42px_rgba(15,23,42,0.45)] sm:rounded-[2rem] sm:p-2">
                        <div className="group/image relative aspect-[4/4.4] overflow-hidden rounded-[1.25rem] bg-gray-100 sm:aspect-[4/4.6] sm:rounded-[1.5rem] lg:aspect-[4/4.8]">
                            <Image
                                src={content.heroImageUrl}
                                alt={content.heroImageAlt}
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover transition duration-700 group-hover/image:scale-[1.03]"
                            />

                            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
                            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 sm:bottom-6 sm:left-6 sm:right-6">
                                <div className="rounded-xl border border-white/25 bg-black/25 px-3.5 py-2.5 text-white shadow-lg backdrop-blur-md sm:px-4">
                                    <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/75 sm:text-[10px]">The EFE edit</p>
                                    <p className="mt-0.5 font-sans text-base sm:text-lg">{content.heroImageTitle}</p>
                                </div>
                                <Link href="/products" aria-label="Explore the collection" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-gray-900 shadow-lg transition hover:scale-105 sm:h-11 sm:w-11">
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Floating badge */}
                    <div className="absolute -right-2 -top-3 rounded-xl border border-gray-200 bg-white/95 px-3.5 py-2.5 shadow-lg shadow-gray-300/20 backdrop-blur sm:-right-4 sm:-top-4 sm:px-4">
                        <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-gray-500">Designed by EFE</p>
                        <p className="mt-0.5 text-xs font-semibold text-gray-900 sm:text-sm">Wear your own way</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

