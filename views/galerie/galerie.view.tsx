import { connection } from "next/server";
import { FloatingWhatsAppConcierge } from "@/components/layout/FloatingWhatsAppConcierge";
import { MainHeader } from "@/components/layout/MainHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import {
  getSiteSettings,
  listGalleryItems,
} from "@/services/content/site-content.service";
import { buildSiteChromeData } from "@/services/site/site.service";
import { GalerieCtaBanner } from "./components/GalerieCtaBanner";
import { GalerieHero } from "./components/GalerieHero";
import { ScrollShowcase } from "./components/ScrollShowcase";
import { buildGaleriePageData } from "./services/galerie.service";

export async function GalerieView() {
  await connection();
  const [galleryItems, settings] = await Promise.all([
    listGalleryItems(),
    getSiteSettings(),
  ]);

  const chrome = buildSiteChromeData(settings);
  const data = buildGaleriePageData(galleryItems, settings);

  return (
    <div className="min-h-screen bg-blush-base text-warm-neutral">
      <MainHeader header={chrome.header} activePath="/galerie" />
      <main>
        <GalerieHero hero={data.hero} />
        <ScrollShowcase looks={data.looks} />
        <GalerieCtaBanner ctaBanner={data.ctaBanner} />
      </main>
      <SiteFooter footer={chrome.footer} />
      <FloatingWhatsAppConcierge concierge={chrome.concierge} />
    </div>
  );
}
