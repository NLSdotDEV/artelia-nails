import type {
  GalleryRecord,
  ServiceRecord,
  SiteSettingsRecord,
} from "@/services/content/site-content.service";
import { WHATSAPP_URL } from "@/services/site/site.service";

export interface ImageAsset {
  src: string;
  alt: string;
}

export interface LinkAction {
  label: string;
  href: string;
}

export interface AboutMosaicTile extends ImageAsset {
  id: string;
  caption: string;
}

export interface FeaturedServiceItem extends ImageAsset {
  id: string;
  tag: string;
  tagTone: "bordeaux" | "gold" | "soft" | "rose";
  title: string;
  description: string;
  duration: string;
  price: string;
  bookingHref: string;
}

export interface GalleryItem extends ImageAsset {
  id: string;
  caption: string;
}

export interface PolaroidReelItem extends ImageAsset {
  id: string;
  transformClass: string;
}

export interface HomePageData {
  hero: {
    eyebrowNotice: string;
    accentImage: ImageAsset;
    headlineLine1: string;
    headlineItalic: string;
    headlineLine2: string;
    discoverCta: LinkAction;
    videoWidget: {
      image: ImageAsset;
      title: string;
      subtitle: string;
    };
    featuredImage: ImageAsset;
    sealText: string;
  };
  about: {
    eyebrow: string;
    title: string;
    description: string;
    badgePercent: string;
    badgeTitle: string;
    badgeSubtitle: string;
    leftTiles: AboutMosaicTile[];
    rightTiles: AboutMosaicTile[];
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FeaturedServiceItem[];
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: GalleryItem[];
    instagramCta: LinkAction;
  };
  bannerCta: {
    polaroidCards: PolaroidReelItem[];
    title: string;
    description: string;
    availabilityLabel: string;
    bookingCta: LinkAction;
    paymentMethodsNote: string;
  };
}

const POLAROID_TRANSFORMS = [
  "-rotate-12 translate-y-4",
  "-rotate-6 translate-y-1",
  "-rotate-2 -translate-y-2",
  "rotate-2 -translate-y-2",
  "rotate-6 translate-y-1",
  "rotate-12 translate-y-4",
];

export function buildHomePageData(
  galleryRecords: GalleryRecord[],
  serviceRecords: ServiceRecord[],
  settings: SiteSettingsRecord
): HomePageData {
  const whatsappUrl = settings.whatsappUrl || WHATSAPP_URL;

  const galleryPreview: GalleryItem[] = galleryRecords
    .slice(0, 6)
    .map((item) => ({
      id: `gallery-${item.id}`,
      src: item.imageUrl,
      alt: item.altText,
      caption: item.title,
    }));

  const polaroidCards: PolaroidReelItem[] = galleryRecords
    .slice(0, 6)
    .map((item, idx) => ({
      id: `fan-${item.id}`,
      src: item.imageUrl,
      alt: item.altText,
      transformClass:
        POLAROID_TRANSFORMS[idx % POLAROID_TRANSFORMS.length] ?? "",
    }));

  const featuredServices: FeaturedServiceItem[] = serviceRecords.map(
    (service) => ({
      id: `service-${service.id}`,
      src: service.imageUrl,
      alt: service.altText,
      tag: service.tag,
      tagTone: service.tagTone,
      title: service.title,
      description: service.description,
      duration: service.duration,
      price: service.price,
      bookingHref: whatsappUrl,
    })
  );

  return {
    hero: {
      eyebrowNotice: `Formules Véganes & Haute Manucure • ${settings.addressLine1}`,
      accentImage: {
        src: "/assets/glossy-nude-almond.jpeg",
        alt: "Manucure amande nude ultra brillante",
      },
      headlineLine1: "L'ART DE L'ONGLE",
      headlineItalic: "pour vos plus",
      headlineLine2: "BEAUX MOMENTS.",
      discoverCta: {
        label: "Découvrir l'Atelier",
        href: "#prestations",
      },
      videoWidget: {
        image: {
          src: "/assets/classic-french-almond.jpeg",
          alt: "French manucure classique sur ongles amande",
        },
        title: "Le Geste d'Artiste",
        subtitle: "Immersion au cœur de notre salon de manucure à Daloa.",
      },
      featuredImage: {
        src: "/assets/amber-floral-gold-chrome-swirl.jpeg",
        alt: "Manucure amande nude ornée de vagues dorées et fleurs ambrées",
      },
      sealText: "• ARTÉLIA EXPERTS IN TOWN • DALOA •",
    },
    about: {
      eyebrow: "À Propos d'Artélia",
      title: "Une Beauté Haute Couture Accessible & Raffinée",
      description:
        "Niché au cœur de Daloa, notre atelier célèbre l’élégance et la haute précision des soins d’onglerie. Chaque pose est une pièce unique réalisée avec des gels premium et une stérilisation de grade médical certifiée.",
      badgePercent: "100%",
      badgeTitle: "Stérilisation Autoclave",
      badgeSubtitle: "Normes Hospitalières Certifiées",
      leftTiles: [
        {
          id: "tile-left-1",
          src: "/assets/french-gold-halo-almond.jpeg",
          alt: "French manucure amande avec contour doré sculptural",
          caption: "Expérience Privilège",
        },
        {
          id: "tile-left-2",
          src: "/assets/glossy-nude-almond.jpeg",
          alt: "Pose gel nude brillant finition miroir",
          caption: "Écoute & Conseils Sur-Mesure",
        },
      ],
      rightTiles: [
        {
          id: "tile-right-1",
          src: "/assets/french-square-pink-outline.jpeg",
          alt: "French manucure carrée soulignée d'un fin liseré rose",
          caption: "Vernis 10-Free Végans",
        },
        {
          id: "tile-right-2",
          src: "/assets/tortoiseshell-french-gold-studs.jpeg",
          alt: "Manucure amande écaille de tortue et perles dorées",
          caption: "Finitions Or & Sur-Mesure",
        },
      ],
    },
    services: {
      eyebrow: "Nos Prestations",
      title: "Prestations Vedettes",
      subtitle:
        "Des rituels précis, indolores et durables jusqu'à 5 semaines",
      items: featuredServices,
    },
    gallery: {
      eyebrow: "Notre Galerie",
      title: "Notre Galerie de Créations",
      subtitle: "Réalisations exclusives par nos Nail Artists de Daloa",
      items: galleryPreview,
      instagramCta: {
        label: "Découvrir Toute la Galerie",
        href: "/galerie",
      },
    },
    bannerCta: {
      polaroidCards,
      title: "Rejoignez l'Expérience Artélia",
      description:
        "Prenez rendez-vous dans notre havre de paix à Daloa. Nos créneaux privés sont ouverts du mardi au dimanche avec accueil champagne et douceurs ivoiriennes.",
      availabilityLabel: settings.availabilityLabel,
      bookingCta: {
        label: "Prendre Rendez-vous en Ligne",
        href: whatsappUrl,
      },
      paymentMethodsNote: "Paiements acceptés : Wave, Orange Money & Espèces",
    },
  };
}
