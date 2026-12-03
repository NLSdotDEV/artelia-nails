import { FloatingWhatsAppConcierge } from "@/components/layout/FloatingWhatsAppConcierge";
import { MainHeader } from "@/components/layout/MainHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { getSiteChromeData } from "@/services/site/site.service";
import { GalerieCtaBanner } from "./components/GalerieCtaBanner";
import { GalerieHero } from "./components/GalerieHero";
import { ScrollShowcase } from "./components/ScrollShowcase";
import { getGaleriePageData } from "./services/galerie.service";

export function GalerieView() {
  const chrome = getSiteChromeData();
  const data = getGaleriePageData();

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
