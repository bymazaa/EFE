'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ExternalLink, Image as ImageIcon, Save } from 'lucide-react';
import { toast } from 'sonner';

import type { HomePageContentDTO } from '@/services/home-page-content.service';

type ContentKey = keyof HomePageContentDTO;

const sections: {
    id: string;
    name: string;
    description: string;
    titleKey: ContentKey;
    subtitleKey?: ContentKey;
    imageUrlKey: ContentKey;
    imageTitleKey: ContentKey;
    imageAltKey: ContentKey;
}[] = [
    { id: 'hero', name: 'Hero section', description: 'Main banner at the top of the home page.', titleKey: 'heroTitle', subtitleKey: 'heroSubtitle', imageUrlKey: 'heroImageUrl', imageTitleKey: 'heroImageTitle', imageAltKey: 'heroImageAlt' },
    { id: 'discover', name: 'Discover EFE', description: 'Brand introduction section on the home page.', titleKey: 'discoverTitle', subtitleKey: 'discoverSubtitle', imageUrlKey: 'discoverImageUrl', imageTitleKey: 'discoverImageTitle', imageAltKey: 'discoverImageAlt' },
    { id: 'why-started', name: 'Why we started', description: 'Brand story image and heading on the About page.', titleKey: 'whyTitle', subtitleKey: 'whySubtitle', imageUrlKey: 'whyImageUrl', imageTitleKey: 'whyImageTitle', imageAltKey: 'whyImageAlt' },
];

export function HomePageContentManager({ initialContent }: { initialContent: HomePageContentDTO }) {
    const [content, setContent] = useState(initialContent);
    const [isSaving, setIsSaving] = useState(false);

    function setValue(key: ContentKey, value: string) {
        setContent((current) => ({ ...current, [key]: value }));
    }

    async function saveContent() {
        setIsSaving(true);
        try {
            const response = await fetch('/api/home-page-content', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(content),
            });
            const result = await response.json() as { content?: HomePageContentDTO; message?: string };
            if (!response.ok) throw new Error(result.message || 'Could not save homepage content.');
            if (result.content) setContent(result.content);
            toast.success(result.message || 'Homepage content saved.');
        } catch (error) {
            toast.error(error instanceof Error ? error.message : 'Could not save homepage content.');
        } finally {
            setIsSaving(false);
        }
    }

    function textField(key: ContentKey, label: string, maxLength: number, multiline = false) {
        const common = {
            value: content[key],
            onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setValue(key, event.target.value),
            maxLength,
            className: 'mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500 focus:ring-2 focus:ring-gray-200',
        };
        return (
            <label className="block text-xs font-semibold text-gray-700">
                {label}
                {multiline ? <textarea {...common} rows={2} /> : <input {...common} />}
                <span className="mt-1 block text-right text-[10px] font-normal text-gray-400">{content[key].length}/{maxLength}</span>
            </label>
        );
    }

    return (
        <div className="w-full max-w-7xl space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-600">Storefront content</p>
                    <h1 className="mt-2 font-sans text-2xl font-bold text-chocolate sm:text-3xl">Home Page Content</h1>
                    <p className="mt-1 text-sm text-chocolate-soft">Manage the image links and titles used by the fixed homepage sections.</p>
                </div>
                <button type="button" onClick={() => void saveContent()} disabled={isSaving} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gray-900 px-5 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-wait disabled:opacity-60">
                    <Save className="h-4 w-4" />{isSaving ? 'Saving…' : 'Save changes'}
                </button>
            </div>

            <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-5 sm:p-6">
                <div className="flex items-start gap-3">
                    <ImageIcon className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
                    <div className="text-sm leading-6 text-blue-950">
                        <p className="font-semibold">How to add an image with Postimages</p>
                        <ol className="mt-2 list-decimal space-y-1 pl-5 text-blue-900">
                            <li>Open <a href="https://postimages.org/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold underline underline-offset-2">Postimages.org <ExternalLink className="h-3 w-3" /></a> and upload your image there.</li>
                            <li>Copy its <strong>Direct link</strong> after upload. It should point to the image itself, often starting with <code className="rounded bg-white/80 px-1">https://i.postimg.cc/</code>.</li>
                            <li>Paste that direct image link into the matching section&apos;s Image URL field, then save.</li>
                        </ol>
                        <p className="mt-2 text-xs text-blue-800">Do not paste the Postimages gallery/share page or thumbnail link. The site saves the URL in MongoDB; Postimages stores the image. For faster loading, use a compressed image around 2 MB or less. Postimages applies its own upload limits.</p>
                    </div>
                </div>
            </div>

            <div className="grid gap-5 xl:grid-cols-3">
                {sections.map((section) => (
                    <section key={section.id} className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl shadow-gray-100">
                        <div className="border-b border-gray-100 bg-gray-50 px-5 py-4">
                            <h2 className="text-base font-semibold text-chocolate">{section.name}</h2>
                            <p className="mt-1 text-xs leading-5 text-chocolate-soft">{section.description}</p>
                        </div>
                        <div className="space-y-4 p-5">
                            {textField(section.titleKey, section.subtitleKey ? 'Title' : 'Headline', 140, true)}
                            {section.subtitleKey ? textField(section.subtitleKey, 'Second line', 100) : null}
                            <label className="block text-xs font-semibold text-gray-700">
                                Image URL
                                <input type="url" value={content[section.imageUrlKey]} onChange={(event) => setValue(section.imageUrlKey, event.target.value)} maxLength={2048} placeholder="https://i.postimg.cc/.../image.jpg" className="mt-1.5 h-11 w-full rounded-xl border border-gray-300 bg-white px-3.5 text-sm font-normal text-gray-900 outline-none transition focus:border-gray-500 focus:ring-2 focus:ring-gray-200" />
                                <span className="mt-1 block text-[10px] font-normal text-gray-500">Paste an HTTPS direct image link, or a local path such as /image.webp.</span>
                            </label>
                            {textField(section.imageTitleKey, 'Image caption/title', 120)}
                            {textField(section.imageAltKey, 'Image alt text', 180)}
                            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-gray-200 bg-gray-100">
                                <Image src={content[section.imageUrlKey] || '/EFE Heritage Wool Jacket.webp'} alt={content[section.imageAltKey]} fill unoptimized sizes="(max-width: 1280px) 100vw, 33vw" className="object-cover" />
                            </div>
                        </div>
                    </section>
                ))}
            </div>

            <div className="flex justify-end">
                <button type="button" onClick={() => void saveContent()} disabled={isSaving} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gray-900 px-5 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-wait disabled:opacity-60">
                    <Save className="h-4 w-4" />{isSaving ? 'Saving…' : 'Save changes'}
                </button>
            </div>
        </div>
    );
}
