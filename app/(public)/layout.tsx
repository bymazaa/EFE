import type { SiteSettingsDTO } from '@/services/settings.service';

import { getSettings } from '@/services/settings.service';

import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { PromoPopupLoader } from '../components/home/PromoPopupLoader';
import { VisitorAnalyticsTracker } from '@/app/components/layout/VisitorAnalyticsTracker';
import { FloatingCart } from '@/app/components/layout/FloatingCart';

// The shared header and footer use live store settings from MongoDB.
export const dynamic = 'force-dynamic';

const DEFAULT_SETTINGS: SiteSettingsDTO = {
    brandName: 'EFE Apparel',
    logoUrl: '',
    description:
        'Premium streetwear essentials, jackets, sweaters, and sweatshirts designed for modern everyday style.',
    email: '',
    phone: '',
    address: '',
    social: {
        facebook: '',
        instagram: '',
        twitter: '',
        tiktok: '',
        whatsapp: '',
    },
    shippingCost: 0,
    websiteUrl: '',
    updatedAt: new Date(),
};

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
    let settings: SiteSettingsDTO;

    try {
        const result = await getSettings();

        settings = result ?? DEFAULT_SETTINGS;
    } catch {
        settings = DEFAULT_SETTINGS;
    }

    return (
        <div className="flex min-h-screen flex-col bg-cream">
            <VisitorAnalyticsTracker />
            <Header brandName={settings.brandName} logoUrl={settings.logoUrl || '/EFE%20_edited.avif'} />
            <FloatingCart />

            <main className="flex-1">{children}</main>

            <PromoPopupLoader />

            <Footer settings={settings} />
        </div>
    );
}

