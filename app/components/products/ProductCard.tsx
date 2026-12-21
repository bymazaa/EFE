import Image from 'next/image';
import Link from 'next/link';
import { Shirt } from 'lucide-react';

import type { ProductDTO } from '@/services/product.service';

import { AddToCartButtons } from './AddToCartButtons';
import { PriceTag } from './PriceTag';

export function ProductCard({ product }: { product: ProductDTO }) {
    const hasDiscount = product.compareAtPrice !== null && product.compareAtPrice > product.price;
    const productHref = `/products/${product.slug}`;

    return (
        <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl shadow-gray-100 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-2xl hover:shadow-gray-200">
            <Link
                href={productHref}
                aria-label={`View ${product.name}`}
                className="relative block aspect-[5/6] w-full overflow-hidden bg-[#f5f5f4] focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-gray-500"
            >
                {product.images[0] ? (
                    <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center text-gray-400">
                        <Shirt className="h-10 w-10" strokeWidth={1.4} />
                    </div>
                )}
                {hasDiscount && (
                    <span className="absolute left-3 top-3 rounded-full border border-white/70 bg-white/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-gray-800 shadow-sm sm:left-4 sm:top-4">
                        Sale
                    </span>
                )}
            </Link>

            <div className="flex flex-1 flex-col p-3.5 sm:p-5">
                <div className="flex-1">
                    <Link href={productHref} className="block rounded-sm focus-visible:outline-2 focus-visible:outline-gray-500">
                        <h3 className="storefront-title line-clamp-2 min-h-[2.7em] text-base leading-[1.35] text-chocolate transition-colors group-hover:text-gray-700 sm:text-lg">
                            {product.name}
                        </h3>
                    </Link>
                    {product.description && (
                        <p className="mt-1 line-clamp-2 text-xs leading-5 text-chocolate-soft sm:text-[13px]">
                            {product.description}
                        </p>
                    )}
                </div>

                <div className="mt-3 sm:mt-4">
                    <PriceTag price={product.price} compareAtPrice={product.compareAtPrice} currency={product.currency} />
                </div>

                <div className="mt-4 border-t border-gray-100 pt-3 sm:mt-5 sm:pt-4">
                    <AddToCartButtons
                        productId={product.id}
                        productName={product.name}
                        productImage={product.images[0]}
                        variants={product.variants}
                        layout="card"
                    />
                </div>
            </div>
        </article>
    );
}
