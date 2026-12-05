import "server-only";
import {
  AdminUser,
  GalleryItem,
  ServiceItem,
  SiteSetting,
} from "@/entities";
import { hashPassword } from "@/services/auth/auth.service";
import { getEm, isDatabaseConfigured } from "@/services/database/database.service";
import { WHATSAPP_URL } from "@/services/site/site.service";

export const DEFAULT_GALLERY_ITEMS = [
  {
    title: "Relief Or & Fleurs Ambrées",
    category: "Haute Couture",
    description:
      "Vagues chromées dorées en relief, fleurs ambrées peintes à main levée et perles métalliques sur base nude lactée.",
    imageUrl: "/assets/amber-floral-gold-chrome-swirl.jpeg",
    altText: "Manucure amande nude ornée de vagues dorées et fleurs ambrées",
    sortOrder: 1,
    isPublished: true,
  },
  {
    title: "French & Halo Doré Sculpté",
    category: "Édition Signature",
    description:
      "Pointes blanches nettes sur forme amande rehaussées d’un contour organique en chrome doré.",
    imageUrl: "/assets/french-gold-halo-almond.jpeg",
    altText: "French manucure amande avec contour doré sculptural",
    sortOrder: 2,
    isPublished: true,
  },
  {
    title: "Écaille de Tortue & Perles d'Or",
    category: "Art Contemporain",
    description:
      "Contraste audacieux entre motifs écaille ambrés, traits noirs graphiques et micro-perles d’or.",
    imageUrl: "/assets/tortoiseshell-french-gold-studs.jpeg",
    altText: "Manucure amande écaille de tortue et perles dorées",
    sortOrder: 3,
    isPublished: true,
  },
  {
    title: "French Carrée • Liseré Rose",
    category: "Minimalisme Chic",
    description:
      "Architecture carrée nette à sourire blanc pur souligné d’un fin trait rose poudré.",
    imageUrl: "/assets/french-square-pink-outline.jpeg",
    altText: "French manucure carrée soulignée d'un fin liseré rose",
    sortOrder: 4,
    isPublished: true,
  },
  {
    title: "French Classique Amande",
    category: "Intemporel",
    description:
      "La pureté d’une French manucure blanche sur base rosée translucide et limage amande doux.",
    imageUrl: "/assets/classic-french-almond.jpeg",
    altText: "French manucure classique sur ongles amande",
    sortOrder: 5,
    isPublished: true,
  },
  {
    title: "Nude Lacté Brillance Miroir",
    category: "Beauté Naturelle",
    description:
      "Gainage structuré et teinte nude poudrée à finition miroir pour une élégance sobre au quotidien.",
    imageUrl: "/assets/glossy-nude-almond.jpeg",
    altText: "Manucure amande nude ultra brillante",
    sortOrder: 6,
    isPublished: true,
  },
  {
    title: "French Rose Vif & Fleurs Fines",
    category: "Tendance",
    description:
      "Pointes rose fuchsia vibrantes et délicats motifs floraux dessinés sur ongles courts carrés.",
    imageUrl: "/assets/neon-pink-french-floral-square.jpeg",
    altText: "French rose vif avec motifs floraux sur ongles carrés",
    sortOrder: 7,
    isPublished: true,
  },
];

export const DEFAULT_SERVICE_ITEMS = [
  {
    title: "Manucure Signature Artélia",
    tag: "Best-Seller",
    tagTone: "bordeaux",
    description:
      "Nettoyage profond des cuticules à l’embout diamant, gainage kératine et couleur sous la cuticule.",
    duration: "Durée: 1h45",
    price: "45 000 FCFA",
    imageUrl: "/assets/classic-french-almond.jpeg",
    altText: "Manucure Signature Artélia",
    sortOrder: 1,
    isPublished: true,
  },
  {
    title: "Pose Gel & Nail Art 3D",
    tag: "Haute Couture",
    tagTone: "gold",
    description:
      "Extensions chablons sans capsules, design nacré, bijoux d'ongles, dorures et reliefs artistiques.",
    duration: "Durée: 2h30",
    price: "65 000 FCFA",
    imageUrl: "/assets/amber-floral-gold-chrome-swirl.jpeg",
    altText: "Pose Gel Artistique & Nail Art 3D",
    sortOrder: 2,
    isPublished: true,
  },
  {
    title: "Pédicure Spa & Soin Éclat",
    tag: "Relaxation",
    tagTone: "soft",
    description:
      "Bain relaxant aux pétales, gommage aux sels minéraux, soin des talons râpe médicale et pose semi-permanent.",
    duration: "Durée: 1h30",
    price: "35 000 FCFA",
    imageUrl: "/assets/neon-pink-french-floral-square.jpeg",
    altText: "Soin Éclat & French Fleurie",
    sortOrder: 3,
    isPublished: true,
  },
  {
    title: "Gainage & Chrome Glazed",
    tag: "Tendance",
    tagTone: "rose",
    description:
      "Soin fortifiant structurel pour ongles naturels, finition poudre de nacre chromée façon donut glaze.",
    duration: "Durée: 1h15",
    price: "40 000 FCFA",
    imageUrl: "/assets/french-gold-halo-almond.jpeg",
    altText: "Renfort Gainage & Chrome Doré",
    sortOrder: 4,
    isPublished: true,
  },
];

export const DEFAULT_SITE_SETTING = {
  whatsappUrl: WHATSAPP_URL,
  availabilityLabel: "Prochain créneau : Demain à 14h30",
  addressLine1: "Balouzon Séminaire, Daloa",
  addressLine2: "Côte d'Ivoire",
  coordinatesLabel: "6.8985° N, 6.4127° W • Google Maps",
  mapsUrl: "https://www.google.com/maps?q=6.8985,-6.4127",
  phoneLabel: "+225 07 00 00 00 00",
  phoneHref: "tel:+2250700000000",
  email: "contact@artelia-nails.ci",
  tueFriHours: "09h00 - 19h30",
  satHours: "09h00 - 20h00",
  sunHours: "11h00 - 18h00",
  monHours: "Fermé",
};

const globalForSeed = globalThis as unknown as {
  __arteliaSeedPromise?: Promise<void>;
};

async function runSeed(): Promise<void> {
  if (!isDatabaseConfigured()) return;

  const em = await getEm();

  const adminCount = await em.count(AdminUser);
  if (adminCount === 0 && process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
    const admin = em.create(AdminUser, {
      email: process.env.ADMIN_EMAIL.trim().toLowerCase(),
      passwordHash: hashPassword(process.env.ADMIN_PASSWORD),
      name: "Admin Artélia",
      createdAt: new Date(),
    });
    em.persist(admin);
  }

  const galleryCount = await em.count(GalleryItem);
  if (galleryCount === 0) {
    for (const item of DEFAULT_GALLERY_ITEMS) {
      em.persist(
        em.create(GalleryItem, {
          ...item,
          createdAt: new Date(),
        })
      );
    }
  }

  const serviceCount = await em.count(ServiceItem);
  if (serviceCount === 0) {
    for (const item of DEFAULT_SERVICE_ITEMS) {
      em.persist(
        em.create(ServiceItem, {
          ...item,
          createdAt: new Date(),
        })
      );
    }
  }

  const settingsCount = await em.count(SiteSetting);
  if (settingsCount === 0) {
    em.persist(
      em.create(SiteSetting, {
        ...DEFAULT_SITE_SETTING,
        updatedAt: new Date(),
      })
    );
  }

  await em.flush();
}

export async function ensureDatabaseSeeded(): Promise<void> {
  if (!isDatabaseConfigured()) return;
  if (!globalForSeed.__arteliaSeedPromise) {
    globalForSeed.__arteliaSeedPromise = runSeed().catch((error) => {
      globalForSeed.__arteliaSeedPromise = undefined;
      throw error;
    });
  }
  return globalForSeed.__arteliaSeedPromise;
}
