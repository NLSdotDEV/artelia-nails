import { WHATSAPP_BASE } from "@/services/site/site.service";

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

export function getHomePageData(): HomePageData {
  return {
    hero: {
      eyebrowNotice: "Formules Véganes & Haute Manucure • Daloa",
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
      items: [
        {
          id: "manucure-signature",
          src: "/assets/classic-french-almond.jpeg",
          alt: "Manucure Signature Artélia",
          tag: "Best-Seller",
          tagTone: "bordeaux",
          title: "Manucure Signature Artélia",
          description:
            "Nettoyage profond des cuticules à l’embout diamant, gainage kératine et couleur sous la cuticule.",
          duration: "Durée: 1h45",
          price: "45 000 FCFA",
          bookingHref: `${WHATSAPP_BASE}?text=Bonjour,%20je%20souhaite%20réserver%20la%20Manucure%20Signature%20Artélia`,
        },
        {
          id: "pose-gel-nail-art-3d",
          src: "/assets/amber-floral-gold-chrome-swirl.jpeg",
          alt: "Pose Gel Artistique & Nail Art 3D",
          tag: "Haute Couture",
          tagTone: "gold",
          title: "Pose Gel & Nail Art 3D",
          description:
            "Extensions chablons sans capsules, design nacré, bijoux d'ongles, dorures et reliefs artistiques.",
          duration: "Durée: 2h30",
          price: "65 000 FCFA",
          bookingHref: `${WHATSAPP_BASE}?text=Bonjour,%20je%20souhaite%20réserver%20la%20Pose%20Gel%20%26%20Nail%20Art%203D`,
        },
        {
          id: "pedicure-spa-eclat",
          src: "/assets/neon-pink-french-floral-square.jpeg",
          alt: "Soin Éclat & French Fleurie",
          tag: "Relaxation",
          tagTone: "soft",
          title: "Pédicure Spa & Soin Éclat",
          description:
            "Bain relaxant aux pétales, gommage aux sels minéraux, soin des talons râpe médicale et pose semi-permanent.",
          duration: "Durée: 1h30",
          price: "35 000 FCFA",
          bookingHref: `${WHATSAPP_BASE}?text=Bonjour,%20je%20souhaite%20réserver%20la%20Pédicure%20Spa%20%26%20Soin%20Éclat`,
        },
        {
          id: "gainage-chrome-glazed",
          src: "/assets/french-gold-halo-almond.jpeg",
          alt: "Renfort Gainage & Chrome Doré",
          tag: "Tendance",
          tagTone: "rose",
          title: "Gainage & Chrome Glazed",
          description:
            "Soin fortifiant structurel pour ongles naturels, finition poudre de nacre chromée façon donut glaze.",
          duration: "Durée: 1h15",
          price: "40 000 FCFA",
          bookingHref: `${WHATSAPP_BASE}?text=Bonjour,%20je%20souhaite%20réserver%20le%20Gainage%20%26%20Chrome%20Glazed`,
        },
      ],
    },
    gallery: {
      eyebrow: "Notre Galerie",
      title: "Notre Galerie de Créations",
      subtitle: "Réalisations exclusives par nos Nail Artists de Daloa",
      items: [
        {
          id: "gallery-1",
          src: "/assets/amber-floral-gold-chrome-swirl.jpeg",
          alt: "Nail art vagues dorées et fleurs ambrées",
          caption: "Relief Or & Fleurs Ambrées",
        },
        {
          id: "gallery-2",
          src: "/assets/french-square-pink-outline.jpeg",
          alt: "French manucure carrée avec liseré rose",
          caption: "French Carrée • Liseré Rose",
        },
        {
          id: "gallery-3",
          src: "/assets/classic-french-almond.jpeg",
          alt: "French manucure classique sur forme amande",
          caption: "French Classique Amande",
        },
        {
          id: "gallery-4",
          src: "/assets/french-gold-halo-almond.jpeg",
          alt: "French blanche et contour métallique doré",
          caption: "French & Halo Doré Sculpté",
        },
        {
          id: "gallery-5",
          src: "/assets/tortoiseshell-french-gold-studs.jpeg",
          alt: "Design écaille de tortue et perles dorées",
          caption: "Écaille de Tortue & Perles d'Or",
        },
        {
          id: "gallery-6",
          src: "/assets/neon-pink-french-floral-square.jpeg",
          alt: "French rose vif avec motifs floraux",
          caption: "French Rose Vif & Fleurs Fines",
        },
      ],
      instagramCta: {
        label: "Découvrir Toute la Galerie",
        href: "/galerie",
      },
    },
    bannerCta: {
      polaroidCards: [
        {
          id: "fan-1",
          src: "/assets/french-square-pink-outline.jpeg",
          alt: "French carrée liseré rose",
          transformClass: "-rotate-12 translate-y-4",
        },
        {
          id: "fan-2",
          src: "/assets/glossy-nude-almond.jpeg",
          alt: "Manucure nude brillante",
          transformClass: "-rotate-6 translate-y-1",
        },
        {
          id: "fan-3",
          src: "/assets/amber-floral-gold-chrome-swirl.jpeg",
          alt: "Nail art vagues dorées",
          transformClass: "-rotate-2 -translate-y-2",
        },
        {
          id: "fan-4",
          src: "/assets/french-gold-halo-almond.jpeg",
          alt: "French amande halo doré",
          transformClass: "rotate-2 -translate-y-2",
        },
        {
          id: "fan-5",
          src: "/assets/tortoiseshell-french-gold-studs.jpeg",
          alt: "Manucure écaille et dorures",
          transformClass: "rotate-6 translate-y-1",
        },
        {
          id: "fan-6",
          src: "/assets/neon-pink-french-floral-square.jpeg",
          alt: "French rose vif fleurie",
          transformClass: "rotate-12 translate-y-4",
        },
      ],
      title: "Rejoignez l'Expérience Artélia",
      description:
        "Prenez rendez-vous dans notre havre de paix à Daloa. Nos créneaux privés sont ouverts du mardi au dimanche avec accueil champagne et douceurs ivoiriennes.",
      availabilityLabel: "Prochain créneau : Demain à 14h30",
      bookingCta: {
        label: "Prendre Rendez-vous en Ligne",
        href: `${WHATSAPP_BASE}?text=Bonjour%20Artélia,%20je%20souhaite%20réserver%20une%20séance%20manucure`,
      },
      paymentMethodsNote: "Paiements acceptés : Wave, Orange Money & Espèces",
    },
  };
}
