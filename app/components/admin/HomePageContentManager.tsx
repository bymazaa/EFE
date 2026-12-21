'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { Check, ExternalLink, Image as ImageIcon, LayoutPanelTop, Save } from 'lucide-react';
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
    recommendedSize: string;
    imageRatio: string;
    imageNote: string;
    previewAspect: string;
}[] = [
    { id: 'hero', name: 'Hero section', description: 'Main banner at the top of the home page.', titleKey: 'heroTitle', subtitleKey: 'heroSubtitle', imageUrlKey: 'heroImageUrl', imageTitleKey: 'heroImageTitle', imageAltKey: 'heroImageAlt', recommendedSize: '1600 × 2000 px', imageRatio: '4:5 portrait', imageNote: 'The hero crops to 4:5. Keep the subject centered and leave space near the bottom for the caption.', previewAspect: 'aspect-[4/5]' },
    { id: 'discover', name: 'Discover EFE', description: 'Brand introduction section on the home page.', titleKey: 'discoverTitle', subtitleKey: 'discoverSubtitle', imageUrlKey: 'discoverImageUrl', imageTitleKey: 'discoverImageTitle', imageAltKey: 'discoverImageAlt', recommendedSize: '1400 × 2200 px', imageRatio: '7:11 portrait', imageNote: 'The section displays the full image at its natural ratio. This size follows the current portrait layout.', previewAspect: 'aspect-[7/11]' },
    { id: 'why-started', name: 'Why we started', description: 'Brand story image and heading on the About page.', titleKey: 'whyTitle', subtitleKey: 'whySubtitle', imageUrlKey: 'whyImageUrl', imageTitleKey: 'whyImageTitle', imageAltKey: 'whyImageAlt', recommendedSize: '1600 × 2000 px', imageRatio: '4:5 portrait', imageNote: 'The About page uses a 4:5 frame with the full image visible. Match the frame to avoid empty space.', previewAspect: 'aspect-[4/5]' },
];

export function HomePageContentManager({ initialContent }: { initialContent: HomePageContentDTO }) {
    const [content, setContent] = useState(initialContent);
    const [savedContent, setSavedContent] = useState(initialContent);
    const [activeSection, setActiveSection] = useState(0);
    const [isSaving, setIsSaving] = useState(false);
    const section = sections[activeSection];
    const hasChanges = JSON.stringify(content) !== JSON.stringify(savedContent);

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
            const saved = result.content ?? content;
            setContent(saved);
            setSavedContent(saved);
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
            <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">Storefront content</p>
                    <h1 className="mt-2 font-sans text-2xl font-bold tracking-tight text-chocolate sm:text-3xl">Home Page Content</h1>
                    <p className="mt-1.5 text-sm text-chocolate-soft">Edit the titles, images and captions shown across your storefront.</p>
                </div>
                <button type="button" onClick={() => void saveContent()} disabled={isSaving || !hasChanges}
                    className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-gray-900 px-5 text-sm font-semibold text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-50">
                    <Save className="h-4 w-4" /> {isSaving ? 'Saving…' : 'Save changes'}
                </button>
            </header>

            <div className="grid items-start gap-5 lg:grid-cols-[220px_minmax(0,1fr)]">
                <nav aria-label="Content sections" className="rounded-2xl border border-gray-200 bg-white p-3 shadow-2xl shadow-gray-100">
                    <p className="px-2 pb-2 pt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-gray-500">Sections</p>
                    <div className="grid gap-1 sm:grid-cols-3 lg:grid-cols-1">
                        {sections.map((item, index) => (
                            <button key={item.id} type="button" aria-pressed={activeSection === index} onClick={() => setActiveSection(index)}
                                className={`flex cursor-pointer items-center gap-2.5 rounded-xl px-3 py-3 text-left text-sm font-semibold transition ${activeSection === index ? 'bg-gray-900 text-white' : 'text-gray-700 hover:bg-gray-100'}`}>
                                <LayoutPanelTop className="h-4 w-4 shrink-0" />
                                {item.name}
                            </button>
                        ))}
                    </div>
                </nav>

                <section className="min-w-0 rounded-2xl border border-gray-200 bg-white shadow-2xl shadow-gray-100">
                    <div className="border-b border-gray-100 px-5 py-4 sm:px-6">
                        <h2 className="text-lg font-semibold text-chocolate">{section.name}</h2>
                        <p className="mt-1 text-sm text-chocolate-soft">{section.description}</p>
                    </div>
                    <div className="grid gap-6 p-5 sm:p-6 xl:grid-cols-[minmax(0,1fr)_minmax(220px,0.7fr)]">
                        <fieldset disabled={isSaving} className="min-w-0 space-y-4">
                            <legend className="sr-only">Edit {section.name}</legend>
                            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-500">Text content</p>
                            {textField(section.titleKey, 'Title', section.id === 'hero' ? 140 : 100, true)}
                            {section.subtitleKey && textField(section.subtitleKey, 'Second line', 100)}
                            <div className="border-t border-gray-100 pt-4">
                                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-gray-500">Image details</p>
                                <div className="mb-4 rounded-xl border border-blue-100 bg-blue-50 px-3.5 py-3 text-xs leading-5 text-blue-950">
                                    <p className="font-semibold">Recommended image size</p>
                                    <div className="mt-2 flex flex-wrap gap-2">
                                        <span className="rounded-md bg-white px-2 py-1 font-semibold">{section.recommendedSize}</span>
                                        <span className="rounded-md bg-white px-2 py-1 font-semibold">{section.imageRatio}</span>
                                    </div>
                                    <p className="mt-2 text-blue-800">{section.imageNote}</p>
                                </div>
                                <label className="block text-xs font-semibold text-gray-700">
                                    Image URL
                                    <input type="text" value={content[section.imageUrlKey]} onChange={(event) => setValue(section.imageUrlKey, event.target.value)}
                                        maxLength={2048} placeholder="https://i.postimg.cc/.../image.jpg"
                                        className="mt-1.5 h-11 w-full rounded-xl border border-gray-300 bg-white px-3.5 text-sm font-normal text-gray-900 outline-none focus:border-gray-500 focus:ring-2 focus:ring-gray-200" />
                                    <span className="mt-1 block text-[11px] font-normal text-gray-500">Use a direct HTTPS image link or a local path.</span>
                                </label>
                            </div>
                            {textField(section.imageTitleKey, 'Image caption/title', section.id === 'hero' ? 100 : 120)}
                            {textField(section.imageAltKey, 'Image alt text', 180)}
                        </fieldset>

                        <div className="min-w-0 space-y-3">
                            <div className="rounded-xl border border-gray-200 bg-gray-50 p-3">
                                <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-gray-700">
                                    <ImageIcon className="h-4 w-4" /> Live preview
                                </div>
                                <PreviewImage src={content[section.imageUrlKey]} alt={content[section.imageAltKey]} aspect={section.previewAspect} cover={section.id === 'hero'} />
                                <p className="mt-3 text-base font-semibold leading-tight text-chocolate">{content[section.titleKey] || 'Section title'}</p>
                                {section.subtitleKey && <p className="mt-1 text-sm text-chocolate-soft">{content[section.subtitleKey]}</p>}
                                <p className="mt-2 text-xs text-gray-500">{content[section.imageTitleKey]}</p>
                            </div>
                            <details className="rounded-xl bg-blue-50 px-3.5 py-3 text-xs leading-5 text-blue-950">
                                <summary className="cursor-pointer font-semibold">How to upload an image</summary>
                                <ol className="mt-2 list-decimal space-y-1 pl-4">
                                    <li>Upload to <a href="https://postimages.org/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold underline">Postimages.org <ExternalLink className="h-3 w-3" /></a>.</li>
                                    <li>Copy the Direct link and paste it into Image URL.</li>
                                </ol>
                            </details>
                        </div>
                    </div>
                </section>
            </div>

            <div className="flex items-center gap-2 text-xs text-gray-500">
                <Check className="h-4 w-4" /> {hasChanges ? 'Unsaved changes' : 'All changes saved'}
            </div>
        </div>
    );
}

function PreviewImage({ src, alt, aspect, cover }: { src: string; alt: string; aspect: string; cover: boolean }) {
    const [previewSrc, setPreviewSrc] = useState(src);
    const [failedSrc, setFailedSrc] = useState('');

    useEffect(() => {
        const timer = window.setTimeout(() => setPreviewSrc(src.trim()), 400);
        return () => window.clearTimeout(timer);
    }, [src]);

    let valid = previewSrc.startsWith('/') && !previewSrc.startsWith('//');
    if (!valid) {
        try {
            valid = new URL(previewSrc).protocol === 'https:';
        } catch {
            valid = false;
        }
    }
    if (!valid || failedSrc === previewSrc) {
        return <div className={`flex ${aspect} items-center justify-center rounded-lg bg-gray-200 text-xs text-gray-500`}>Image preview unavailable</div>;
    }
    return (
        <div className={`relative ${aspect} overflow-hidden rounded-lg bg-gray-200`}>
            <Image src={previewSrc} alt={alt || 'Section image preview'} fill unoptimized sizes="320px" className={cover ? 'object-cover' : 'object-contain'} onError={() => setFailedSrc(previewSrc)} />
        </div>
    );
}
