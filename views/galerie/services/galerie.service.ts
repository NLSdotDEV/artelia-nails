import { WHATSAPP_BASE } from "@/services/site/site.service";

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

export function getGaleriePageData(): GaleriePageData {
  return {
    hero: {
      eyebrow: "Le Portfolio Artélia • Daloa",
      title: "Galerie de ",
      italicAccent: "Créations",
      description:
        "Faites défiler pour découvrir nos réalisations authentiques en atelier — chaque pose est pensée comme une pièce haute couture.",
      scrollHint: "Défiler pour explorer",
    },
    looks: [
      {
        id: "look-01",
        indexLabel: "01",
        title: "Relief Or & Fleurs Ambrées",
        category: "Haute Couture",
        description:
          "Vagues chromées dorées en relief, fleurs ambrées peintes à main levée et perles métalliques sur base nude lactée.",
        src: "/assets/amber-floral-gold-chrome-swirl.jpeg",
        alt: "Manucure amande nude ornée de vagues dorées et fleurs ambrées",
      },
      {
        id: "look-02",
        indexLabel: "02",
        title: "French & Halo Doré Sculpté",
        category: "Édition Signature",
        description:
          "Pointes blanches nettes sur forme amande rehaussées d’un contour organique en chrome doré.",
        src: "/assets/french-gold-halo-almond.jpeg",
        alt: "French manucure amande avec contour doré sculptural",
      },
      {
        id: "look-03",
        indexLabel: "03",
        title: "Écaille de Tortue & Perles d'Or",
        category: "Art Contemporain",
        description:
          "Contraste audacieux entre motifs écaille ambrés, traits noirs graphiques et micro-perles d’or.",
        src: "/assets/tortoiseshell-french-gold-studs.jpeg",
        alt: "Manucure amande écaille de tortue et perles dorées",
      },
      {
        id: "look-04",
        indexLabel: "04",
        title: "French Carrée • Liseré Rose",
        category: "Minimalisme Chic",
        description:
          "Architecture carrée nette à sourire blanc pur souligné d’un fin trait rose poudré.",
        src: "/assets/french-square-pink-outline.jpeg",
        alt: "French manucure carrée soulignée d'un fin liseré rose",
      },
      {
        id: "look-05",
        indexLabel: "05",
        title: "French Classique Amande",
        category: "Intemporel",
        description:
          "La pureté d’une French manucure blanche sur base rosée translucide et limage amande doux.",
        src: "/assets/classic-french-almond.jpeg",
        alt: "French manucure classique sur ongles amande",
      },
      {
        id: "look-06",
        indexLabel: "06",
        title: "Nude Lacté Brillance Miroir",
        category: "Beauté Naturelle",
        description:
          "Gainage structuré et teinte nude poudrée à finition miroir pour une élégance sobre au quotidien.",
        src: "/assets/glossy-nude-almond.jpeg",
        alt: "Manucure amande nude ultra brillante",
      },
      {
        id: "look-07",
        indexLabel: "07",
        title: "French Rose Vif & Fleurs Fines",
        category: "Tendance",
        description:
          "Pointes rose fuchsia vibrantes et délicats motifs floraux dessinés sur ongles courts carrés.",
        src: "/assets/neon-pink-french-floral-square.jpeg",
        alt: "French rose vif avec motifs floraux sur ongles carrés",
      },
    ],
    ctaBanner: {
      eyebrow: "Atelier Privé • Daloa",
      title: "Un Look Vous Inspire ?",
      description:
        "Partagez votre création préférée avec nos Nail Artists et réservez votre séance sur-mesure à Daloa.",
      primaryCta: {
        label: "Réserver sur WhatsApp",
        href: `${WHATSAPP_BASE}?text=Bonjour%20Artélia,%20j'ai%20repéré%20une%20création%20dans%20la%20galerie%20et%20je%20souhaite%20réserver`,
      },
      secondaryCta: {
        label: "Voir Nos Prestations",
        href: "/#prestations",
      },
    },
  };
}
