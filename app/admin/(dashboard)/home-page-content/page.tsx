import type { Metadata } from 'next';

import { HomePageContentManager } from '@/app/components/admin/HomePageContentManager';
import { getHomePageContent } from '@/services/home-page-content.service';

export const metadata: Metadata = {
    title: 'Home Page Content',
    description: 'Manage image links and titles for the storefront sections.',
};

export default async function HomePageContentPage() {
    const content = await getHomePageContent();
    return <HomePageContentManager initialContent={content} />;
}
