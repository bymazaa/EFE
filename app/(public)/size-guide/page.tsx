import type { Metadata } from 'next';

import { Ruler, Shirt, MoveVertical } from 'lucide-react';

import { SITE_CONTACT } from '@/lib/site-contact';

export const metadata: Metadata = {
    title: 'Size Guide',
    description: `Find the right fit with our sweatshirt and jacket size guide, including chest, waist, hip, sleeve and length measurements.`,
    alternates: {
        canonical: '/size-guide',
    },
};

const sweatshirtSizes = [
    {
        size: 'M',
        chest: '38–40',
        waist: '32–34',
        hip: '38–40',
        length: '28',
    },
    {
        size: 'L',
        chest: '42–44',
        waist: '36–38',
        hip: '42–44',
        length: '29',
    },
    {
        size: 'XL',
        chest: '46–48',
        waist: '40–42',
        hip: '46–48',
        length: '30',
    },
    {
        size: '2XL',
        chest: '50–52',
        waist: '44–46',
        hip: '50–52',
        length: '31',
    },
    {
        size: '3XL',
        chest: '54–56',
        waist: '48–50',
        hip: '54–56',
        length: '32',
    },
    {
        size: '4XL',
        chest: '58–60',
        waist: '52–54',
        hip: '58–60',
        length: '33',
    },
    {
        size: '5XL',
        chest: '62–64',
        waist: '56–58',
        hip: '62–64',
        length: '34',
    },
];

const jacketSizes = [
    {
        size: 'M',
        chest: '38–40',
        waist: '32–34',
        hip: '38–40',
        sleeve: '33.5',
        jacket: '26.5',
    },
    {
        size: 'L',
        chest: '42–44',
        waist: '36–38',
        hip: '42–44',
        sleeve: '34.5',
        jacket: '27.5',
    },
    {
        size: 'XL',
        chest: '46–48',
        waist: '40–42',
        hip: '46–48',
        sleeve: '35.5',
        jacket: '28.5',
    },
    {
        size: '2XL',
        chest: '50–52',
        waist: '44–46',
        hip: '50–52',
        sleeve: '36.25',
        jacket: '29.5',
    },
    {
        size: '3XL',
        chest: '54–56',
        waist: '48–50',
        hip: '54–56',
        sleeve: '37.0',
        jacket: '30.5',
    },
    {
        size: '4XL',
        chest: '58–60',
        waist: '52–54',
        hip: '58–60',
        sleeve: '37.75',
        jacket: '31.5',
    },
    {
        size: '5XL',
        chest: '62–64',
        waist: '56–58',
        hip: '62–64',
        sleeve: '38.5',
        jacket: '32.5',
    },
];

export default function SizeGuidePage() {
    return (
        <main className="min-h-screen bg-[#f9fafb]">
            {/* ================================================== */}
            {/* How to Measure */}
            {/* ================================================== */}

            <section className="border-b border-gray-200 bg-[#f9fafb]">
                <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <span className="text-xs font-bold uppercase tracking-[0.16em] text-gray-700">
                            How to Measure
                        </span>

                        <h2 className="storefront-title mt-4 font-sans text-3xl text-chocolate sm:text-4xl">
                            Get your measurements right
                        </h2>

                        <p className="mt-4 text-[15px] leading-7 text-chocolate-soft">
                            Take your measurements while standing naturally
                            and keep the measuring tape comfortably snug,
                            not too tight.
                        </p>
                    </div>

                    <div className="mx-auto mt-10 grid max-w-5xl items-center gap-8 rounded-2xl border border-gray-200 bg-white p-5 shadow-2xl shadow-gray-100 sm:p-8 lg:grid-cols-2 lg:gap-12">
                        <figure className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 via-white to-gray-100 p-4 shadow-inner shadow-gray-200/60 sm:p-5">
                            <div className="mb-1 flex items-center justify-between gap-3">
                                <div>
                                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gray-500">Fit reference</p>
                                    <p className="mt-1 text-sm font-semibold text-gray-900">Measurement points</p>
                                </div>
                                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-700"><Ruler className="h-4 w-4" strokeWidth={1.7} /></span>
                            </div>
                            <svg viewBox="0 0 400 500" role="img" aria-labelledby="measurement-diagram-title measurement-diagram-description" className="h-auto w-full">
                                <title id="measurement-diagram-title">Bust, waist, and hip measurement diagram</title>
                                <desc id="measurement-diagram-description">A simple front-view body outline with horizontal guides showing where to measure the bust, waist, and hips.</desc>
                                <path d="M176 28v48c-20 4-37 13-56 28l-31 24c-6 5-9 12-7 19l29 85 27-8c-9 24-12 45-9 68 4 29-8 50-26 72-19 24-28 58-30 108h254c-2-50-11-84-30-108-18-22-30-43-26-72 3-23 0-44-9-68l27 8 29-85c2-7-1-14-7-19l-31-24c-19-15-36-24-56-28V28Z" fill="#f3f4f6" stroke="#4b5563" strokeWidth="2.2" strokeLinejoin="round" />
                                <path d="M176 76c8 9 16 13 24 13s16-4 24-13M200 89v383M146 222c17 10 35 15 54 15s37-5 54-15M139 290c18 6 38 9 61 9s43-3 61-9" fill="none" stroke="#9ca3af" strokeWidth="1.4" />
                                <path d="M104 166h192M132 286h136M100 365h200" fill="none" stroke="#15803d" strokeWidth="2.5" strokeDasharray="5 5" />
                                <path d="M61 166h39M61 286h69M61 365h37" fill="none" stroke="#9ca3af" strokeWidth="1.5" />
                                <circle cx="104" cy="166" r="4" fill="#15803d" /><circle cx="296" cy="166" r="4" fill="#15803d" />
                                <circle cx="132" cy="286" r="4" fill="#15803d" /><circle cx="268" cy="286" r="4" fill="#15803d" />
                                <circle cx="100" cy="365" r="4" fill="#15803d" /><circle cx="300" cy="365" r="4" fill="#15803d" />
                                <text x="10" y="170" fill="#374151" fontSize="13" fontWeight="600">Bust</text>
                                <text x="10" y="290" fill="#374151" fontSize="13" fontWeight="600">Waist</text>
                                <text x="10" y="369" fill="#374151" fontSize="13" fontWeight="600">Hips</text>
                            </svg>
                            <figcaption className="mt-1 border-t border-gray-200 pt-3 text-center text-xs leading-5 text-gray-600">Keep the tape level and comfortably snug at each measurement point.</figcaption>
                        </figure>

                        <div className="divide-y divide-gray-100">
                            <div className="flex gap-4 py-5 first:pt-0">
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-700"><Ruler className="h-5 w-5" strokeWidth={1.7} /></span>
                                <div><h3 className="storefront-title font-sans text-xl text-chocolate">Bust</h3><p className="mt-1.5 text-sm leading-6 text-chocolate-soft">Wrap the tape around the fullest part of your chest and keep it level.</p></div>
                            </div>
                            <div className="flex gap-4 py-5">
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-700"><Shirt className="h-5 w-5" strokeWidth={1.7} /></span>
                                <div><h3 className="storefront-title font-sans text-xl text-chocolate">Waist</h3><p className="mt-1.5 text-sm leading-6 text-chocolate-soft">Measure around the narrowest part of your waist without pulling the tape tight.</p></div>
                            </div>
                            <div className="flex gap-4 py-5 last:pb-0">
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-700"><MoveVertical className="h-5 w-5" strokeWidth={1.7} /></span>
                                <div><h3 className="storefront-title font-sans text-xl text-chocolate">Hips</h3><p className="mt-1.5 text-sm leading-6 text-chocolate-soft">Measure around the fullest part of your hips while standing naturally with your feet together.</p></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================================================== */}
            {/* Sweatshirt Size Chart */}
            {/* ================================================== */}

            <section className="border-b border-gray-200 bg-white">
                <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
                    <div className="mb-8">
                        <span className="text-xs font-bold uppercase tracking-[0.16em] text-gray-700">
                            Size Chart
                        </span>

                        <h2 className="storefront-title mt-3 font-sans text-3xl text-chocolate sm:text-4xl">
                            Sweatshirt Size Chart
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-chocolate-soft">
                            All measurements are in inches.
                        </p>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl shadow-gray-100">
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[760px] border-collapse text-left">
                                <thead>
                                    <tr className="bg-gray-800">
                                        <th className="border-r border-gray-700 px-5 py-4 text-center text-sm font-bold text-white sm:text-base">
                                            Size
                                        </th>

                                        <th className="border-r border-gray-700 px-5 py-4 text-center text-sm font-bold text-white sm:text-base">
                                            Chest (inches)
                                        </th>

                                        <th className="border-r border-gray-700 px-5 py-4 text-center text-sm font-bold text-white sm:text-base">
                                            Waist (inches)
                                        </th>

                                        <th className="border-r border-gray-700 px-5 py-4 text-center text-sm font-bold text-white sm:text-base">
                                            Hip (inches)
                                        </th>

                                        <th className="px-5 py-4 text-center text-sm font-bold text-white sm:text-base">
                                            Length (inches)
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {sweatshirtSizes.map((item) => (
                                        <tr
                                            key={item.size}
                                            className="border-t border-gray-200 transition hover:bg-[#f9fafb]"
                                        >
                                            <td className="border-r border-gray-200 px-5 py-4 text-center font-bold text-gray-800">
                                                {item.size}
                                            </td>

                                            <td className="border-r border-gray-200 px-5 py-4 text-center font-semibold text-gray-800">
                                                {item.chest}
                                            </td>

                                            <td className="border-r border-gray-200 px-5 py-4 text-center font-semibold text-gray-800">
                                                {item.waist}
                                            </td>

                                            <td className="border-r border-gray-200 px-5 py-4 text-center font-semibold text-gray-800">
                                                {item.hip}
                                            </td>

                                            <td className="px-5 py-4 text-center font-semibold text-gray-800">
                                                {item.length}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================================================== */}
            {/* Jacket Size Chart */}
            {/* ================================================== */}

            <section className="bg-[#f9fafb]">
                <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
                    <div className="mb-8">
                        <span className="text-xs font-bold uppercase tracking-[0.16em] text-gray-700">
                            Size Chart
                        </span>

                        <h2 className="storefront-title mt-3 font-sans text-3xl text-chocolate sm:text-4xl">
                            Jacket Size Chart
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-chocolate-soft">
                            All measurements are in inches.
                        </p>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl shadow-gray-100">
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[900px] border-collapse text-left">
                                <thead>
                                    <tr className="bg-gray-800">
                                        <th className="border-r border-gray-700 px-5 py-4 text-center text-sm font-bold text-white sm:text-base">
                                            Size
                                        </th>

                                        <th className="border-r border-gray-700 px-5 py-4 text-center text-sm font-bold text-white sm:text-base">
                                            Chest (inches)
                                        </th>

                                        <th className="border-r border-gray-700 px-5 py-4 text-center text-sm font-bold text-white sm:text-base">
                                            Waist (inches)
                                        </th>

                                        <th className="border-r border-gray-700 px-5 py-4 text-center text-sm font-bold text-white sm:text-base">
                                            Hip (inches)
                                        </th>

                                        <th className="border-r border-gray-700 px-5 py-4 text-center text-sm font-bold text-white sm:text-base">
                                            Sleeve Length
                                            <span className="block text-xs">
                                                (inches)
                                            </span>
                                        </th>

                                        <th className="px-5 py-4 text-center text-sm font-bold text-white sm:text-base">
                                            Jacket Length
                                            <span className="block text-xs">
                                                (inches)
                                            </span>
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {jacketSizes.map((item) => (
                                        <tr
                                            key={item.size}
                                            className="border-t border-gray-200 transition hover:bg-[#f9fafb]"
                                        >
                                            <td className="border-r border-gray-200 px-5 py-4 text-center font-bold text-gray-800">
                                                {item.size}
                                            </td>

                                            <td className="border-r border-gray-200 px-5 py-4 text-center font-semibold text-gray-800">
                                                {item.chest}
                                            </td>

                                            <td className="border-r border-gray-200 px-5 py-4 text-center font-semibold text-gray-800">
                                                {item.waist}
                                            </td>

                                            <td className="border-r border-gray-200 px-5 py-4 text-center font-semibold text-gray-800">
                                                {item.hip}
                                            </td>

                                            <td className="border-r border-gray-200 px-5 py-4 text-center font-semibold text-gray-800">
                                                {item.sleeve}
                                            </td>

                                            <td className="px-5 py-4 text-center font-semibold text-gray-800">
                                                {item.jacket}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================================================== */}
            {/* Fit Note */}
            {/* ================================================== */}

            <section className="bg-white">
                <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 sm:py-16">
                    <p className="text-sm leading-7 text-chocolate-soft">
                        Measurements are intended as a general sizing guide.
                        For the best fit, compare your body measurements with
                        the chart above before placing your order.
                    </p>
                </div>
            </section>
        </main>
    );
}
