import { NextResponse } from 'next/server';
import { getStorefrontSettings, getStorefrontHomeContent } from '@/services/storefront-settings';

export async function GET() {
    try {
        const [settings, content] = await Promise.all([
            getStorefrontSettings(),
            getStorefrontHomeContent(),
        ]);
        return NextResponse.json({
            settings: {
                brandName: settings.brandName,
                email: settings.email,
                phone: settings.phone,
                address: settings.address,
            },
            content: { whyTitle: content.whyTitle, whySubtitle: content.whySubtitle,
                whyImageUrl: content.whyImageUrl, whyImageAlt: content.whyImageAlt,
                whyImageTitle: content.whyImageTitle },
        });
    } catch {
        return NextResponse.json({ message: 'Store information is temporarily unavailable.' }, { status: 503 });
    }
}
