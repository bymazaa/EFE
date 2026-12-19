import { connectDB } from '@/lib/mongodb';
import { HomePageContent } from '@/models/HomePageContent';

export type HomePageContentDTO = {
    heroTitle: string;
    heroSubtitle: string;
    heroImageUrl: string;
    heroImageTitle: string;
    heroImageAlt: string;
    discoverTitle: string;
    discoverSubtitle: string;
    discoverImageUrl: string;
    discoverImageTitle: string;
    discoverImageAlt: string;
    whyTitle: string;
    whySubtitle: string;
    whyImageUrl: string;
    whyImageTitle: string;
    whyImageAlt: string;
};

export const DEFAULT_HOME_PAGE_CONTENT: HomePageContentDTO = {
    heroTitle: 'Streetwear,',
    heroSubtitle: 'refined for every day.',
    heroImageUrl: '/0445b4_9a1dd1a2896a4bda98208c9d30cebc0b~mv2.webp',
    heroImageTitle: 'Made for your everyday',
    heroImageAlt: 'EFE Apparel premium streetwear jacket',
    discoverTitle: 'More Than a Brand.',
    discoverSubtitle: 'A Lifestyle of EXCELLENCE!',
    discoverImageUrl: 'https://static.wixstatic.com/media/0445b4_813fb4d164b042e6b82be38d525b2747~mv2.png',
    discoverImageTitle: 'More Than a Brand. A Lifestyle of Excellence.',
    discoverImageAlt: 'EFE Apparel brand and streetwear collection',
    whyTitle: 'More than clothing.',
    whySubtitle: 'A feeling.',
    whyImageUrl: '/0445b4_05aad7afa7084f70abef792b88dad929~mv2.avif',
    whyImageTitle: 'Simple design. Everyday style.',
    whyImageAlt: 'EFE Apparel streetwear collection',
};

export async function getHomePageContent(): Promise<HomePageContentDTO> {
    try {
        await connectDB();
        const saved = await HomePageContent.findOne({ key: 'main' }).lean();
        if (!saved) return DEFAULT_HOME_PAGE_CONTENT;

        return Object.fromEntries(
            Object.entries(DEFAULT_HOME_PAGE_CONTENT).map(([key, fallback]) => [
                key,
                typeof saved[key as keyof typeof DEFAULT_HOME_PAGE_CONTENT] === 'string' && saved[key as keyof typeof DEFAULT_HOME_PAGE_CONTENT]
                    ? saved[key as keyof typeof DEFAULT_HOME_PAGE_CONTENT]
                    : fallback,
            ]),
        ) as HomePageContentDTO;
    } catch (error) {
        console.error('Could not load saved home page content; using defaults.', error);
        return DEFAULT_HOME_PAGE_CONTENT;
    }
}
