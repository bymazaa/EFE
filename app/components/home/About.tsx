
import Image from 'next/image';
import Link from 'next/link';

import {
    ArrowRight,
    Heart,
    Sparkles,
} from 'lucide-react';

import { buttonVariants } from '@/app/components/ui/Button';
import { categoryName } from '@/lib/constants';
import type { HomePageContentDTO } from '@/services/home-page-content.service';

export function BrandAbout({
    brandName,
    content,
}: {
    brandName: string;
    content: HomePageContentDTO;
}) {
    return (
        <section className="relative overflow-hidden border-b border-gray-200 bg-[#f9fafb]">
            {/* Decorative background */}
            <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-gray-300/30 blur-3xl" />

            <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-2 lg:gap-20 lg:px-8">
                {/* Image */}
              <div className="relative">
    <div className="absolute -inset-5 rounded-[3rem] bg-gray-300/30 blur-2xl" />

    <div className="relative overflow-hidden rounded-[2rem] border border-gray-200 bg-white p-2 shadow-2xl shadow-gray-100">
        <div className="relative overflow-hidden rounded-[1.5rem]">
            <Image
                src={content.discoverImageUrl}
                alt={content.discoverImageAlt || `${brandName} handcrafted`}
                width={713}
                height={1121}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-auto w-full object-contain"
            />

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/75">
                    Discover EFE
                </p>

                <p className="mt-2 max-w-xs font-sans text-2xl leading-tight text-white">
                    {content.discoverImageTitle}
                </p>
            </div>
        </div>
    </div>

    <div className="absolute -bottom-5 -right-3 rounded-2xl border border-gray-200 bg-white px-4 py-3 shadow-xl shadow-gray-100 sm:-right-5">
        <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-700">
                <Heart
                    className="h-4 w-4"
                    fill="currentColor"
                    strokeWidth={1.5}
                />
            </div>

            <div>
                <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-700">
                    From us
                </p>

                <p className="text-sm font-semibold text-chocolate">
                    With love
                </p>
            </div>
        </div>
    </div>
</div>
                {/* Content */}
                <div className="max-w-xl">
                    <span className="inline-flex rounded-full border border-gray-300 bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-800 shadow-sm">
                        Discover EFE
                    </span>

                    <h2 className="storefront-title mt-6 font-sans text-3xl leading-tight text-chocolate sm:text-4xl lg:text-5xl">
                        {content.discoverTitle}
                        <span className="block text-gray-700">
                            {content.discoverSubtitle}
                        </span>
                    </h2>

                    <div className="mt-6 space-y-4 text-[15px] leading-7 text-chocolate-soft">
                        <p>
                            {brandName} is a modern streetwear brand that merges urban culture with upscale luxury. We create bold, high-quality apparel for people who value confidence, creativity, and style.
                        </p>

                        <p>
                            Everyday Fabric Essentials represents ambition, refinement, and everyday excellence. Our pieces make a statement while keeping timeless sophistication at the heart of every look.
                        </p>

                        <p>
                            Our mission is to empower you to express your individual style through carefully designed clothing that reflects the energy of street culture.
                        </p>
                    </div>

                    {/* Highlights */}
                    <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
                        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-2xl shadow-gray-50">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-100 text-gray-700">
                                <Sparkles
                                    className="h-4 w-4"
                                    strokeWidth={1.7}
                                />
                            </div>

                            <p className="mt-3 font-sans text-xl text-chocolate">
                                Confidence
                            </p>

                            <p className="mt-1 text-xs text-chocolate-muted">
                                In Every Look
                            </p>
                        </div>

                        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-2xl shadow-gray-50">
                            <p className="font-sans text-2xl text-chocolate">
                                Bold
                            </p>

                            <p className="mt-1 text-xs text-chocolate-muted">
                                Creativity
                            </p>
                        </div>

                        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-2xl shadow-gray-50">
                            <p className="font-sans text-2xl text-chocolate">
                                Everyday
                            </p>

                            <p className="mt-1 text-xs text-chocolate-muted">
                                Excellence
                            </p>
                        </div>
                    </div>

                    {/* CTA */}
                    <div className="mt-8">
                        <Link
                            href="/about"
                            className={buttonVariants({
                                size: 'lg',
                                className:
                                    'group rounded-2xl shadow-lg shadow-gray-200',
                            })}
                        >
                            Explore Our Brand Story

                            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}

