import type { Metadata } from 'next';

import {
    Clock3,
    Mail,
    MapPin,
    MessageCircle,
    Phone,
    Send,
} from 'lucide-react';

import { getSettings } from '@/services/settings.service';
import { ContactForm } from '@/app/components/home/ContactForm';


export const metadata: Metadata = {
    title: 'Contact Us',
    description:
        'Get in touch with us for questions about our clothing, jackets, sweaters, sweatshirts, orders, sizing, or anything else.',
    alternates: {
        canonical: '/contact',
    },
    openGraph: {
        title: 'Contact Us',
        description:
            'Have a question about our clothing, your order, or sizing? Get in touch with us.',
        url: '/contact',
        images: [
            {
                url: '/og-image.jpg',
                width: 1200,
                height: 630,
                alt: 'EFE Apparel streetwear collection',
            },
        ],
    },
};

export default async function ContactPage() {
    const settings = await getSettings();

    return (
        <main className="min-h-screen bg-[#f9fafb]">
            {/* ==================================================
                Hero
            ================================================== */}
            <section className="relative overflow-hidden border-b border-gray-200">
                <div className="pointer-events-none absolute inset-0">
                    <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-gray-300/30 blur-3xl" />
                    <div className="absolute -right-20 top-20 h-64 w-64 rounded-full bg-amber-100/50 blur-3xl" />
                </div>

                <div className="relative mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-24 lg:px-8">
                    <span className="inline-flex rounded-full border border-gray-300 bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-800 shadow-sm">
                        Get in touch
                    </span>

                    <h1 className="storefront-title mt-6 font-sans text-4xl leading-tight tracking-tight text-chocolate sm:text-5xl lg:text-6xl">
                        We&apos;d love to{' '}
                        <span className="text-gray-700">
                            hear from you.
                        </span>
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-chocolate-soft sm:text-base">
                        Have a question about an order, product, sizing, or
                        anything else? Send us a message and we&apos;ll get back
                        to you as soon as we can.
                    </p>
                </div>
            </section>

            {/* ==================================================
                Contact Content
            ================================================== */}
            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
                <div className="grid gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
                    {/* ==================================================
                        Left Contact Info
                    ================================================== */}
                    <div className="space-y-5">
                        {/* Contact Card */}
                        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-2xl shadow-gray-50">
                            <div className="mb-6">
                                <p className="text-xs font-bold uppercase tracking-[0.14em] text-gray-700">
                                    Contact Information
                                </p>

                                <h2 className="storefront-title mt-2 font-sans text-2xl text-chocolate">
                                    Let&apos;s talk.
                                </h2>

                                <p className="mt-2 text-sm leading-6 text-chocolate-soft">
                                    Reach us through any of the channels below.
                                </p>
                            </div>

                            <div className="space-y-3">
                                {settings.email ? (
                                    <a
                                        href={`mailto:${settings.email}`}
                                        className="group flex items-start gap-4 rounded-2xl border border-gray-200 bg-[#f9fafb] p-4 transition hover:border-gray-300 hover:bg-gray-100"
                                    >
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-gray-700 shadow-sm">
                                            <Mail className="h-4 w-4" />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="text-xs font-semibold uppercase tracking-wide text-chocolate-muted">
                                                Email
                                            </p>

                                            <p className="mt-1 break-all text-sm font-semibold text-chocolate group-hover:text-gray-800">
                                                {settings.email}
                                            </p>
                                        </div>
                                    </a>
                                ) : null}

                                {settings.phone ? (
                                    <a
                                        href={`tel:${settings.phone}`}
                                        className="group flex items-start gap-4 rounded-2xl border border-gray-200 bg-[#f9fafb] p-4 transition hover:border-gray-300 hover:bg-gray-100"
                                    >
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-gray-700 shadow-sm">
                                            <Phone className="h-4 w-4" />
                                        </div>

                                        <div>
                                            <p className="text-xs font-semibold uppercase tracking-wide text-chocolate-muted">
                                                Phone
                                            </p>

                                            <p className="mt-1 text-sm font-semibold text-chocolate group-hover:text-gray-800">
                                                {settings.phone}
                                            </p>
                                        </div>
                                    </a>
                                ) : null}

                                {settings.address ? (
                                    <div className="flex items-start gap-4 rounded-2xl border border-gray-200 bg-[#f9fafb] p-4">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-gray-700 shadow-sm">
                                            <MapPin className="h-4 w-4" />
                                        </div>

                                        <div>
                                            <p className="text-xs font-semibold uppercase tracking-wide text-chocolate-muted">
                                                Address
                                            </p>

                                            <p className="mt-1 text-sm font-semibold leading-6 text-chocolate">
                                                {settings.address}
                                            </p>
                                        </div>
                                    </div>
                                ) : null}
                            </div>
                        </div>

                        {/* Hours */}
                        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-2xl shadow-gray-50">
                            <div className="flex items-start gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gray-100 text-gray-700">
                                    <Clock3 className="h-5 w-5" />
                                </div>

                                <div>
                                    <h3 className="storefront-title font-semibold text-chocolate">
                                        Business Hours
                                    </h3>

                                    <p className="mt-2 text-sm leading-6 text-chocolate-soft">
                                        Monday – Friday
                                        <br />
                                        9:00 AM – 6:00 PM
                                    </p>

                                    <p className="mt-2 text-xs text-chocolate-muted">
                                        We usually reply within one business
                                        day.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Quick Message */}
                        <div className="rounded-3xl bg-gradient-to-br from-gray-200 via-gray-100 to-amber-50 p-6 shadow-2xl shadow-gray-200/40">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-gray-700 shadow-sm">
                                <MessageCircle className="h-5 w-5" />
                            </div>

                            <h3 className="storefront-title mt-5 font-sans text-xl text-chocolate">
                                Need a quick conversation?
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-chocolate-soft">
                                Have a question about sizing, products, orders,
                                or shipping? Reach out and our team will be
                                happy to help.
                            </p>

                            {settings.email ? (
                                <a
                                    href={`mailto:${settings.email}`}
                                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-gray-800 transition hover:text-gray-900"
                                >
                                    Email us
                                    <Send className="h-4 w-4" />
                                </a>
                            ) : null}
                        </div>
                    </div>

                    {/* ==================================================
                        Contact Form
                    ================================================== */}
                    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-2xl shadow-gray-50 sm:p-8 lg:p-10">
                        <div className="mb-8">
                            <p className="text-xs font-bold uppercase tracking-[0.14em] text-gray-700">
                                Send a message
                            </p>

                            <h2 className="storefront-title mt-2 font-sans text-3xl text-chocolate">
                                How can we help?
                            </h2>

                            <p className="mt-2 max-w-xl text-sm leading-6 text-chocolate-soft">
                                Fill out the form below and tell us a little
                                about what you need.
                            </p>
                        </div>

                        <ContactForm />
                    </div>
                </div>
            </section>

            {/* ==================================================
                Bottom CTA
            ================================================== */}
            <section className="border-t border-gray-200 bg-white">
                <div className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 lg:px-8">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-gray-700">
                        Still exploring?
                    </span>

                    <h2 className="storefront-title mt-3 font-sans text-3xl text-chocolate">
                        Explore our latest collection.
                    </h2>

                    <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-chocolate-soft">
                        Discover jackets, sweaters, sweatshirts, and other
                        streetwear essentials designed for everyday style.
                    </p>

                    <a
                        href="/products"
                        className="mt-6 inline-flex items-center justify-center rounded-2xl bg-chocolate px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:opacity-90"
                    >
                        Browse Collection
                    </a>
                </div>
            </section>
        </main>
    );
}
