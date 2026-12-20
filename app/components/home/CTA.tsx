import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export function FinalCTA({ brandName }: { brandName: string }) {
    return (
        <section className="relative overflow-hidden border-y border-gray-800 bg-[#202020] text-white">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,#444444_0%,transparent_60%)]" />
            <div className="pointer-events-none absolute -right-8 bottom-0 select-none font-sans text-[clamp(8rem,25vw,24rem)] font-bold leading-none tracking-[-0.09em] text-white/[0.035]" aria-hidden="true">
                EFE
            </div>
            <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
                <div className="grid items-end gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:gap-12">
                    <div className="max-w-2xl">
                        <div className="flex items-center gap-3">
                            <span className="h-px w-8 bg-gray-400" />
                            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-300">Step Into the World of EFE</p>
                        </div>
                        <h2 className="storefront-title mt-5 font-sans text-3xl text-white sm:text-4xl lg:text-5xl">
                            More Than a Brand.
                            <span className="mt-1 block text-gray-400">A Lifestyle of EXCELLENCE!</span>
                        </h2>
                        <p className="mt-5 max-w-xl text-sm leading-7 text-gray-300 sm:text-[15px]">
                            EFE brings urban culture together with refined streetwear for people who value confidence, creativity, and everyday excellence.
                        </p>
                    </div>
                    <div className="flex flex-col gap-2.5 sm:flex-row md:flex-col">
                        <Link href="/products" className="group inline-flex min-h-12 items-center justify-between gap-5 rounded-lg bg-white px-5 text-sm font-semibold text-gray-950 transition hover:bg-gray-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                            Discover Our Collection
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                        <Link href="/about" className="inline-flex min-h-12 items-center justify-between gap-5 rounded-lg border border-gray-500 px-5 text-sm font-semibold text-white transition hover:border-gray-300 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                            Our Story <ArrowUpRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
                <div className="mt-9 flex items-center gap-3 border-t border-white/15 pt-4 text-[11px] font-medium tracking-wide text-gray-400 sm:mt-12">
                    Everyday Fabric Essentials <span aria-hidden="true">·</span> {brandName}
                </div>
            </div>
        </section>
    );
}
