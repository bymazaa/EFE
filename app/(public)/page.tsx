export const dynamic = 'force-dynamic';

import type { Metadata } from "next";
import { getSettings } from "@/services/settings.service";
import { Hero } from "@/app/components/home/Hero";
import { WhyChooseUs } from "../components/home/WhyChoosUs";
import { BrandAbout } from "../components/home/About";
import { FinalCTA } from "../components/home/CTA";
import { FeaturedProducts } from "../components/home/FeaturedProducts";
import { redirect } from 'next/navigation';
import { isInitialSetupComplete } from '@/services/setup.service';
import { getHomePageContent } from '@/services/home-page-content.service';

export const metadata: Metadata = {
    title: 'Premium Streetwear for Everyday',

    description:
        'Explore EFE Apparel for modern streetwear, distinctive jackets, and everyday essentials. Shop refined, comfortable styles designed for confidence and self-expression.',

    alternates: {
        canonical: '/',
    },

    openGraph: {
        title: 'EFE Apparel | Premium Streetwear for Everyday',

        description:
            'Explore modern streetwear, distinctive jackets, and everyday essentials from EFE Apparel.',

        url: '/',

        images: [
            {
                url: '/EFE Heritage Wool Jacket new.webp',
                width: 1200,
                height: 630,
                alt: 'EFE Apparel Heritage Wool Jacket',
            },
        ],
    },
};
export default async function HomePage() {
  if (!(await isInitialSetupComplete())) redirect('/setup');
  const settings = await getSettings();
  const homeContent = await getHomePageContent();

  return (
    <>
      <Hero brandName={settings.brandName} content={homeContent} />
      <FeaturedProducts/>
      {/* Featured Products, Brand/About, Why Choose Us, and CTA sections come next */}
      <WhyChooseUs/>
      <BrandAbout brandName={settings.brandName} content={homeContent}/>
      <FinalCTA brandName={settings.brandName} />
    </>
  );
}

