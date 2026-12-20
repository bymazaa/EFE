import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

import { categoryName } from '@/lib/constants';
import type { HomePageContentDTO } from '@/services/home-page-content.service';

export function Hero({ brandName, content }: {
    brandName: string;
    content: HomePageContentDTO;
}) {
    return (
        <section className="overflow-hidden border-b border-gray-200 bg-[#f7f7f6]">
            <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 sm:px-10 sm:py-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 lg:px-8 lg:py-16">
                <div>
                    <div className="flex items-center gap-3">
                        <span className="h-px w-9 bg-gray-500" />
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-600">{brandName}</p>
                    </div>
                    <h1 className="storefront-title mt-5 max-w-xl font-sans text-[clamp(2.7rem,5.4vw,5.6rem)] text-gray-950">
                        {content.heroTitle}
                        <span className="mt-1 block text-gray-500">{content.heroSubtitle}</span>
                    </h1>
                    <p className="mt-5 max-w-md text-sm leading-7 text-gray-600 sm:mt-6 sm:text-base">
                        Premium layers and everyday essentials, thoughtfully designed to bring comfort and confidence to your own style.
                    </p>
                    <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-9">
                        <Link href="/products" className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-gray-950 px-5 text-sm font-semibold text-white transition hover:bg-gray-700">
                            Shop {categoryName}
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                        <Link href="/about" className="inline-flex min-h-12 items-center gap-2 px-3 text-sm font-semibold text-gray-700 underline decoration-gray-300 underline-offset-4 transition hover:text-gray-950">
                            Our Story <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                    </div>
                    <p className="mt-9 hidden border-t border-gray-300 pt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-500 sm:block">
                        Everyday Fabric Essentials
                    </p>
                </div>
                <div className="group relative mx-auto w-full max-w-[400px] overflow-hidden rounded-2xl bg-gray-200 sm:max-w-[480px] lg:ml-auto lg:mr-0">
                    <div className="relative aspect-[4/5]">
                        <Image src={content.heroImageUrl} alt={content.heroImageAlt} fill priority
                            sizes="(max-width: 640px) 400px, 480px"
                            className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.025] motion-reduce:transform-none" />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/55 to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-white">
                            <div>
                                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80">The EFE edit</p>
                                <p className="mt-1 text-sm font-semibold">{content.heroImageTitle}</p>
                            </div>
                            <Link href="/products" aria-label="Explore the collection" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/60 bg-black/15 transition hover:bg-white hover:text-gray-950">
                                <ArrowUpRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
