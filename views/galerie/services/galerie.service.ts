import type {
  GalleryRecord,
  SiteSettingsRecord,
} from "@/services/content/site-content.service";
import { WHATSAPP_URL } from "@/services/site/site.service";

export interface GalerieLookItem {
  id: string;
  indexLabel: string;
  title: string;
  category: string;
  description: string;
  src: string;
  alt: string;
}

export interface GaleriePageData {
  hero: {
    eyebrow: string;
    title: string;
    italicAccent: string;
    description: string;
    scrollHint: string;
  };
  looks: GalerieLookItem[];
  ctaBanner: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta: {
      label: string;
      href: string;
    };
  };
}

export function buildGaleriePageData(
  galleryRecords: GalleryRecord[],
  settings: SiteSettingsRecord
): GaleriePageData {
  const whatsappUrl = settings.whatsappUrl || WHATSAPP_URL;

  const looks: GalerieLookItem[] = galleryRecords.map((item, idx) => ({
    id: `look-${item.id}`,
    indexLabel: String(idx + 1).padStart(2, "0"),
    title: item.title,
    category: item.category,
    description: item.description,
    src: item.imageUrl,
    alt: item.altText,
  }));

  return {
    hero: {
      eyebrow: "Le Portfolio Artélia • Daloa",
      title: "Galerie de ",
      italicAccent: "Créations",
      description:
        "Faites défiler pour découvrir nos réalisations authentiques en atelier — chaque pose est pensée comme une pièce haute couture.",
      scrollHint: "Défiler pour explorer",
    },
    looks,
    ctaBanner: {
      eyebrow: "Atelier Privé • Daloa",
      title: "Un Look Vous Inspire ?",
      description:
        "Partagez votre création préférée avec nos Nail Artists et réservez votre séance sur-mesure à Daloa.",
      primaryCta: {
        label: "Réserver sur WhatsApp",
        href: whatsappUrl,
      },
      secondaryCta: {
        label: "Voir Nos Prestations",
        href: "/#prestations",
      },
    },
  };
}
