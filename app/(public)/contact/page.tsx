import type { Metadata } from 'next';
import ContactContent from './ContactContent';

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

export default function Page() {
    return <ContactContent />;
}
