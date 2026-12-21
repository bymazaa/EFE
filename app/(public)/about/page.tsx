import type { Metadata } from 'next';
import AboutContent from './AboutContent';

export const metadata: Metadata = {
    title: 'Our Story',
    description:
        'Learn the story behind our brand and discover why we create thoughtful streetwear with quality, style, and care.',

    alternates: {
        canonical: '/about',
    },

    openGraph: {
        title: 'Our Story',
        description:
            'Discover the story, values, and craftsmanship behind our streetwear collection.',
        url: '/about',
        images: [
            {
                url: '/EFE Heritage Wool Jacket new.webp',
                width: 1200,
                height: 630,
                alt: 'Our streetwear collection',
            },
        ],
    },
};

export default function Page() {
    return <AboutContent />;
}
