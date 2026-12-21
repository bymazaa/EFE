import { connectDB } from '@/lib/mongodb';
import { HomePageContent } from '@/models/HomePageContent';

export { DEFAULT_HOME_PAGE_CONTENT, type HomePageContentDTO } from '@/lib/home-page-content';
import { DEFAULT_HOME_PAGE_CONTENT, type HomePageContentDTO } from '@/lib/home-page-content';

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
