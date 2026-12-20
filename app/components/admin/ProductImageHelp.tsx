'use client';

import { useEffect, useState } from 'react';

export function ProductImageHelp() {
    return (
        <div className="mb-4 rounded-xl border border-blue-100 bg-blue-50/70 px-4 py-3 text-xs leading-5 text-blue-950 sm:text-sm">
            <p className="font-semibold">How to add product images</p>
            <p className="mt-1">
                Upload your image to{' '}
                <a href="https://postimages.org/" target="_blank" rel="noreferrer" className="font-semibold text-blue-700 underline underline-offset-2">
                    Postimages.org
                </a>
                . Copy the <strong>Direct link</strong> and paste it into the image URL field below.
            </p>
            <p className="mt-1 text-blue-800">Use the direct image URL (e.g. https://i.postimg.cc/.../image.jpg), not the gallery or sharing page.</p>
        </div>
    );
}

export function ProductImagePreview({ url, index }: { url: string; index: number }) {
    const [previewUrl, setPreviewUrl] = useState('');
    const [failedUrl, setFailedUrl] = useState('');

    useEffect(() => {
        const timer = window.setTimeout(() => {
            const value = url.trim();
            try {
                const parsed = new URL(value);
                setPreviewUrl(parsed.protocol === 'https:' || parsed.protocol === 'http:' ? value : '');
            } catch {
                setPreviewUrl('');
            }
        }, 400);
        return () => window.clearTimeout(timer);
    }, [url]);

    if (!previewUrl) return null;

    return (
        <div className="mt-3 flex items-center gap-3 rounded-lg bg-white p-2.5">
            {failedUrl === previewUrl ? (
                <p className="text-xs text-red-600">Could not load the preview. Check the direct image link.</p>
            ) : (
                <>
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={previewUrl} alt={`Product image ${index + 1} preview`} className="h-full w-full object-contain" onError={() => setFailedUrl(previewUrl)} />
                    </div>
                    <span className="text-xs font-medium text-gray-600">Image {index + 1} preview</span>
                </>
            )}
        </div>
    );
}
