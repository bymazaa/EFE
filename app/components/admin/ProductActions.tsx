'use client';

import Image from 'next/image';
import { useState, useTransition } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { Eye, Pencil, Trash2, Loader2, X, Package } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ConfirmModal } from '@/app/components/ui/ConfirmModal';
import {
    setProductActiveAction,
    deleteProductAction,
} from '@/app/admin/(dashboard)/products/actions';

export function ProductActions({
    id,
    isActive,
    name,
    slug,
    description,
    price,
    compareAtPrice,
    currency,
    images,
    variants,
    createdAt,
    updatedAt,
}: {
    id: string;
    isActive: boolean;
    name: string;
    slug: string;
    description: string;
    price: number;
    compareAtPrice: number | null;
    currency: string;
    images: string[];
    variants: { size: string; stock: number }[];
    createdAt: string;
    updatedAt: string;
}) {
    const [isPending, startTransition] = useTransition();
    const [pendingAction, setPendingAction] = useState<'toggle' | 'delete' | null>(null);
    const [isToggleOpen, setIsToggleOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [isViewOpen, setIsViewOpen] = useState(false);
    const totalStock = variants.reduce((total, variant) => total + variant.stock, 0);
    const money = new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(price);

    const handleToggle = () => {
        setIsToggleOpen(false);
        setPendingAction('toggle');
        startTransition(async () => {
            const result = await setProductActiveAction(id, !isActive);
            if (result.success)
                toast.success('Status Updated', {
                    description: isActive
                        ? 'Product hidden from customers.'
                        : 'Product visible to customers.',
                });
            else toast.error(result.error);
            setPendingAction(null);
        });
    };

    const handleDelete = () => {
        setIsDeleteOpen(false);
        setPendingAction('delete');

        startTransition(async () => {
            const result = await deleteProductAction(id);

            if (result.success)
                toast.success('Product Removed', {
                    description: 'Product deleted successfully.',
                });
            else toast.error(result.error);

            setPendingAction(null);
        });
    };

    return (
        <>
            <div className="flex items-center justify-end gap-1.5">
                <button
                    type="button"
                    onClick={() => setIsViewOpen(true)}
                    aria-label={`View ${name}`}
                    title="View details"
                    className="rounded-md p-2 text-chocolate-muted transition-colors hover:bg-surface-muted hover:text-chocolate"
                >
                    <Eye className="h-4 w-4" strokeWidth={1.75} />
                </button>
                <button
                    type="button"
                    onClick={() => setIsToggleOpen(true)}
                    disabled={isPending}
                    className={cn(
                        'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer disabled:pointer-events-none disabled:opacity-50',
                        isActive
                            ? 'bg-status-cancelled-bg text-status-cancelled hover:bg-status-cancelled/15'
                            : 'bg-status-delivered-bg text-status-delivered hover:bg-status-delivered/15',
                    )}
                >
                    {isPending && pendingAction === 'toggle' ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.75} />
                    ) : null}
                    {isActive ? 'Hide ' : 'Show'}
                </button>

                <Link
                    href={`/admin/products/${id}/edit`}
                    aria-label={`Edit ${name}`}
                    title="Edit"
                    className="rounded-md p-2 text-chocolate-muted transition-colors hover:bg-surface-muted hover:text-chocolate"
                >
                    <Pencil className="h-4 w-4" strokeWidth={1.75} />
                </Link>

                <button
                    type="button"
                    onClick={() => setIsDeleteOpen(true)}
                    disabled={isPending}
                    aria-label={`Delete ${name}`}
                    title="Delete"
                    className="rounded-md p-2 cursor-pointer text-chocolate-muted transition-colors hover:bg-surface-muted hover:text-chocolate disabled:pointer-events-none disabled:opacity-40"
                >
                    {isPending && pendingAction === 'delete' ? (
                        <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} />
                    ) : (
                        <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                    )}
                </button>
            </div>

            {isViewOpen ? (
                <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-black/40 p-3 backdrop-blur-sm sm:p-6" role="dialog" aria-modal="true" aria-labelledby={`product-view-${id}`} onMouseDown={(event) => { if (event.target === event.currentTarget) setIsViewOpen(false); }}>
                    <section className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">
                        <header className="flex items-start justify-between gap-4 border-b border-gray-200 bg-gray-50 px-5 py-4 sm:px-6">
                            <div className="min-w-0">
                                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-500">Product details</p>
                                <h2 id={`product-view-${id}`} className="mt-1 truncate text-xl font-semibold text-gray-900">{name}</h2>
                                <p className="mt-1 truncate text-xs text-gray-500">/{slug}</p>
                            </div>
                            <button type="button" onClick={() => setIsViewOpen(false)} aria-label="Close product details" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 hover:bg-gray-100"><X className="h-4 w-4" /></button>
                        </header>
                        <div className="grid gap-5 p-5 sm:grid-cols-[180px_minmax(0,1fr)] sm:p-6">
                            <div className="relative aspect-square overflow-hidden rounded-xl border border-gray-100 bg-gray-50">
                                {images[0] ? <Image src={images[0]} alt={name} fill sizes="180px" className="object-cover" /> : <div className="flex h-full items-center justify-center text-gray-400"><Package className="h-8 w-8" /></div>}
                            </div>
                            <div className="min-w-0 space-y-4">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="text-2xl font-semibold text-gray-900">{money}</span>
                                    {compareAtPrice !== null && compareAtPrice > price ? <span className="text-sm text-gray-400 line-through">{new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(compareAtPrice)}</span> : null}
                                    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${isActive ? 'bg-gray-100 text-gray-700' : 'bg-gray-50 text-gray-500'}`}>{isActive ? 'Active' : 'Inactive'}</span>
                                </div>
                                <p className="max-h-24 overflow-y-auto whitespace-pre-wrap text-sm leading-6 text-gray-600">{description || 'No description provided.'}</p>
                                <div className="rounded-xl border border-gray-100 bg-gray-50 p-3">
                                    <div className="flex items-center justify-between text-sm"><span className="font-medium text-gray-700">Inventory</span><span className="font-semibold text-gray-900">{totalStock} units</span></div>
                                    <div className="mt-2 flex flex-wrap gap-2">{variants.map((variant) => <span key={variant.size} className="rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-xs text-gray-600">{variant.size}<span className="ml-1.5 font-semibold text-gray-900">{variant.stock}</span></span>)}</div>
                                </div>
                                <p className="text-xs text-gray-400">Created {new Date(createdAt).toLocaleDateString()} · Updated {new Date(updatedAt).toLocaleDateString()}</p>
                            </div>
                        </div>
                        <footer className="flex justify-end border-t border-gray-100 bg-gray-50/70 px-5 py-3 sm:px-6">
                            <button type="button" onClick={() => setIsViewOpen(false)} className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-700">Close</button>
                        </footer>
                    </section>
                </div>
            ) : null}

            <ConfirmModal
                open={isToggleOpen}
                title={isActive ? `Hide "${name}"?` : `Show "${name}"?`}
                description={
                    isActive
                        ? 'Customers will no longer be able to see or purchase this product.'
                        : 'This product will become visible and purchasable in the store.'
                }
                confirmLabel={isActive ? 'Hide' : 'Show'}
                cancelLabel="Cancel"
                isConfirming={isPending && pendingAction === 'toggle'}
                variant={isActive ? 'danger' : 'default'}
                onConfirm={handleToggle}
                onCancel={() => setIsToggleOpen(false)}
            />

            <ConfirmModal
                open={isDeleteOpen}
                title={`Delete "${name}"?`}
                description="This action cannot be undone."
                confirmLabel="Delete"
                cancelLabel="Cancel"
                isConfirming={isPending && pendingAction === 'delete'}
                variant="danger"
                onConfirm={handleDelete}
                onCancel={() => setIsDeleteOpen(false)}
            />
        </>
    );
}

