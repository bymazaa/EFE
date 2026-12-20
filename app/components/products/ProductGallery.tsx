'use client';

import { useState } from 'react';

import Image from 'next/image';

import { ImageIcon } from 'lucide-react';

import { cn } from '@/lib/utils';

import { ProductImageZoom } from './ProductImageZoom';

export function ProductGallery({
    images,
    productName,
}: {
    images: string[];
    productName: string;
}) {
    const [activeIndex, setActiveIndex] =
        useState(0);

    const gallery =
        images.length > 0 ? images : [''];

    const activeImage =
        gallery[activeIndex];

    return (
        <div className="space-y-3">
            {/* Main Image */}

            <div className="relative overflow-hidden rounded-2xl bg-[#f4f4f4]">
                <div className="relative aspect-[4/5] max-h-[680px] overflow-hidden">
                    {activeImage ? (
                        <ProductImageZoom
                            src={activeImage}
                            alt={productName}
                            sizes="
                                (min-width:1280px) 50vw,
                                (min-width:1024px) 50vw,
                                100vw
                            "
                        />
                    ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center text-center">
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-gray-400 shadow-2xl shadow-gray-50">
                                <ImageIcon
                                    className="h-7 w-7"
                                    strokeWidth={1.5}
                                />
                            </div>

                            <p className="mt-4 text-sm font-medium text-chocolate-muted">
                                No product image
                            </p>
                        </div>
                    )}

                    {/* Image counter */}

                    {images.length > 1 ? (
                        <div className="pointer-events-none absolute bottom-4 right-4 z-20 rounded-full bg-black/45 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                            {activeIndex + 1} /{' '}
                            {images.length}
                        </div>
                    ) : null}
                </div>
            </div>

            {/* Thumbnails */}

            {images.length > 1 ? (
                <div className="flex gap-2.5 overflow-x-auto px-1 py-2">
                    {images.map(
                        (image, index) => {
                            const isActive =
                                index ===
                                activeIndex;

                            return (
                                <button
                                    key={`${image}-${index}`}
                                    type="button"
                                    onClick={() =>
                                        setActiveIndex(
                                            index,
                                        )
                                    }
                                    aria-label={`Show image ${
                                        index + 1
                                    }`}
                                    aria-current={
                                        isActive
                                    }
                                    className={cn(
                                        'group relative h-16 w-16 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 bg-white transition-all duration-200 sm:h-20 sm:w-20',
                                        isActive
                                            ? 'border-gray-700 ring-2 ring-gray-200'
                                            : 'border-gray-200 hover:border-gray-400',
                                    )}
                                >
                                    <Image
                                        src={image}
                                        alt={`${productName} image ${
                                            index + 1
                                        }`}
                                        fill
                                        sizes="80px"
                                        className="object-cover transition duration-300 group-hover:scale-105"
                                    />

                                    {!isActive ? (
                                        <span className="absolute inset-0 bg-black/0 transition group-hover:bg-black/5" />
                                    ) : null}
                                </button>
                            );
                        },
                    )}
                </div>
            ) : null}
        </div>
    );
}
