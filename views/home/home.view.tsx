import { connection } from "next/server";
import { FloatingWhatsAppConcierge } from "@/components/layout/FloatingWhatsAppConcierge";
import { MainHeader } from "@/components/layout/MainHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import {
  getSiteSettings,
  listGalleryItems,
  listServiceItems,
} from "@/services/content/site-content.service";
import { buildSiteChromeData } from "@/services/site/site.service";
import { AboutSection } from "./components/AboutSection";
import { BottomBannerCta } from "./components/BottomBannerCta";
import { FeaturedServicesSection } from "./components/FeaturedServicesSection";
import { GallerySection } from "./components/GallerySection";
import { HeroSection } from "./components/HeroSection";
import { buildHomePageData } from "./services/home.service";

export async function HomeView() {
  await connection();
  const [galleryItems, serviceItems, settings] = await Promise.all([
    listGalleryItems(),
    listServiceItems(),
    getSiteSettings(),
  ]);

  const chrome = buildSiteChromeData(settings);
  const data = buildHomePageData(galleryItems, serviceItems, settings);

  return (
    <div className="min-h-screen bg-blush-base text-warm-neutral">
      <MainHeader header={chrome.header} activePath="/" />
      <main>
        <HeroSection hero={data.hero} />
        <AboutSection about={data.about} />
        <FeaturedServicesSection services={data.services} />
        <GallerySection gallery={data.gallery} />
        <BottomBannerCta bannerCta={data.bannerCta} />
      </main>
      <SiteFooter footer={chrome.footer} />
      <FloatingWhatsAppConcierge concierge={chrome.concierge} />
    </div>
  );
}
