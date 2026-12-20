import type { ReactNode } from 'react';

export interface LegalSection {
    id: string;
    label: string;
}

export function LegalLayout({
    eyebrow,
    title,
    intro,
    updatedDate,
    sections,
    children,
}: {
    eyebrow: string;
    title: string;
    intro: string;
    updatedDate: string;
    sections: LegalSection[];
    children: ReactNode;
}) {
    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <header className="border-b border-gray-200 bg-gradient-to-br from-white via-gray-50 to-gray-100/70 px-6 py-16 sm:py-20">
                <div className="mx-auto max-w-3xl text-center">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-600">{eyebrow}</p>
                    <h1 className="storefront-title mt-3 font-sans text-4xl text-gray-950 sm:text-5xl">{title}</h1>
                    <p className="mx-auto mt-5 max-w-xl text-balance text-[15px] leading-relaxed text-chocolate-soft">
                        {intro}
                    </p>
                    <p className="mt-6 text-xs uppercase tracking-[0.14em] text-gray-500">
                        Last updated {updatedDate}
                    </p>
                </div>
            </header>

            {/* Body */}
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 px-6 py-14 md:grid-cols-[200px_1fr] md:gap-16 md:py-20">
                {/* In-page nav */}
                <nav aria-label="Sections" className="hidden md:block">
                    <div className="sticky top-8 space-y-1 border-l border-gray-200 pl-5">
                        {sections.map((section) => (
                            <a
                                key={section.id}
                                href={`#${section.id}`}
                                className="block py-1 text-[13px] leading-snug text-chocolate-soft transition-colors hover:text-gray-950"
                            >
                                {section.label}
                            </a>
                        ))}
                    </div>
                </nav>

                {/* Content */}
                <div className="min-w-0 space-y-12">{children}</div>
            </div>
        </div>
    );
}

export function LegalSection({
    id,
    heading,
    children,
}: {
    id: string;
    heading: string;
    children: ReactNode;
}) {
    return (
        <section id={id} className="scroll-mt-8">
            <h2 className="storefront-title font-sans text-2xl text-chocolate">{heading}</h2>
            <div className="prose-legal mt-4 space-y-4 text-[15px] leading-relaxed text-chocolate-soft">
                {children}
            </div>
        </section>
    );
}

