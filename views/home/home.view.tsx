import { AboutSection } from "./components/AboutSection";
import { BottomBannerCta } from "./components/BottomBannerCta";
import { FeaturedServicesSection } from "./components/FeaturedServicesSection";
import { FloatingWhatsAppConcierge } from "./components/FloatingWhatsAppConcierge";
import { GallerySection } from "./components/GallerySection";
import { HeroSection } from "./components/HeroSection";
import { HomeFooter } from "./components/HomeFooter";
import { MainHeader } from "./components/MainHeader";
import { getHomePageData } from "./services/home.service";

export function HomeView() {
  const data = getHomePageData();

  return (
    <div className="min-h-screen bg-blush-base text-warm-neutral">
      <MainHeader header={data.header} />
      <main>
        <HeroSection hero={data.hero} />
        <AboutSection about={data.about} />
        <FeaturedServicesSection services={data.services} />
        <GallerySection gallery={data.gallery} />
        <BottomBannerCta bannerCta={data.bannerCta} />
      </main>
      <HomeFooter footer={data.footer} />
      <FloatingWhatsAppConcierge concierge={data.concierge} />
    </div>
  );
}
