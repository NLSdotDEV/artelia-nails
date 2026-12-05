import type { SiteSettingsRecord } from "@/services/content/site-content.service";

export interface SiteLinkAction {
  label: string;
  href: string;
}

export interface SiteOpeningHourItem {
  days: string;
  hours: string;
  isClosed?: boolean;
}

export interface SiteHeaderData {
  brand: string;
  subtitle: string;
  navLinks: SiteLinkAction[];
  cta: SiteLinkAction;
}

export interface SiteFooterData {
  brand: string;
  description: string;
  addressLines: string[];
  mapsLink: SiteLinkAction;
  hoursTitle: string;
  hours: SiteOpeningHourItem[];
  navTitle: string;
  navLinks: SiteLinkAction[];
  conciergeTitle: string;
  conciergeDescription: string;
  phoneLabel: string;
  phoneHref: string;
  email: string;
  copyright: string;
  legalLinks: SiteLinkAction[];
}

export interface WhatsAppConciergeData {
  ariaLabel: string;
  label: string;
  href: string;
}

export interface SiteChromeData {
  header: SiteHeaderData;
  footer: SiteFooterData;
  concierge: WhatsAppConciergeData;
}

export const WHATSAPP_URL = "https://wa.me/message/TRYC5TWJEAXTD1";

export function buildSiteChromeData(
  settings?: SiteSettingsRecord
): SiteChromeData {
  const whatsappUrl = settings?.whatsappUrl ?? WHATSAPP_URL;
  const addressLine1 = settings?.addressLine1 ?? "Balouzon Séminaire, Daloa";
  const addressLine2 = settings?.addressLine2 ?? "Côte d'Ivoire";
  const coordinatesLabel =
    settings?.coordinatesLabel ?? "6.8985° N, 6.4127° W • Google Maps";
  const mapsUrl =
    settings?.mapsUrl ?? "https://www.google.com/maps?q=6.8985,-6.4127";

  return {
    header: {
      brand: "Artélia",
      subtitle: "Nail’s Beauty • Daloa",
      navLinks: [
        { label: "Accueil", href: "/#accueil" },
        { label: "L'Atelier", href: "/#atelier" },
        { label: "Prestations", href: "/#prestations" },
        { label: "Galerie", href: "/galerie" },
        { label: "Contact", href: "/#contact" },
      ],
      cta: {
        label: "Réserver un soin",
        href: whatsappUrl,
      },
    },
    footer: {
      brand: "Artélia",
      description:
        "Salon d'onglerie d'excellence & soins haut de gamme à Daloa. Une adresse confidentielle dédiée aux mains d'exception.",
      addressLines: [addressLine1, addressLine2],
      mapsLink: {
        label: coordinatesLabel,
        href: mapsUrl,
      },
      hoursTitle: "Heures d'Ouverture",
      hours: [
        {
          days: "Mardi - Vendredi :",
          hours: settings?.tueFriHours ?? "09h00 - 19h30",
        },
        { days: "Samedi :", hours: settings?.satHours ?? "09h00 - 20h00" },
        {
          days: "Dimanche (VIP) :",
          hours: settings?.sunHours ?? "11h00 - 18h00",
        },
        {
          days: "Lundi :",
          hours: settings?.monHours ?? "Fermé",
          isClosed: true,
        },
      ],
      navTitle: "Navigation",
      navLinks: [
        { label: "Accueil", href: "/#accueil" },
        { label: "Carte des Soins & Tarifs", href: "/#prestations" },
        { label: "Galerie Complète", href: "/galerie" },
        { label: "Protocole Médical de Stérilisation", href: "/#atelier" },
      ],
      conciergeTitle: "Conciergerie Privée",
      conciergeDescription:
        "Pour des privatisations, mariages ou rendez-vous à domicile :",
      phoneLabel: settings?.phoneLabel ?? "+225 07 00 00 00 00",
      phoneHref: settings?.phoneHref ?? "tel:+2250700000000",
      email: settings?.email ?? "contact@artelia-nails.ci",
      copyright: `© ${new Date().getFullYear()} Artélia Nail's Beauty Daloa. Tous droits réservés.`,
      legalLinks: [
        { label: "Mentions Légales", href: "#" },
        { label: "Confidentialité", href: "#" },
        { label: "CGV Soins", href: "#" },
      ],
    },
    concierge: {
      ariaLabel: "Contacter la conciergerie WhatsApp",
      label: "Concierge WhatsApp",
      href: whatsappUrl,
    },
  };
}

export function getSiteChromeData(): SiteChromeData {
  return buildSiteChromeData();
}
