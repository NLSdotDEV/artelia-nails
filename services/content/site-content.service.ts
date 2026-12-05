import "server-only";
import { GalleryItem, ServiceItem, SiteSetting } from "@/entities";
import { getEm, isDatabaseConfigured } from "@/services/database/database.service";
import {
  DEFAULT_GALLERY_ITEMS,
  DEFAULT_SERVICE_ITEMS,
  DEFAULT_SITE_SETTING,
  ensureDatabaseSeeded,
} from "@/services/database/seed.service";

export interface GalleryRecord {
  id: number;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  altText: string;
  sortOrder: number;
  isPublished: boolean;
}

export interface ServiceRecord {
  id: number;
  title: string;
  tag: string;
  tagTone: "bordeaux" | "gold" | "soft" | "rose";
  description: string;
  duration: string;
  price: string;
  imageUrl: string;
  altText: string;
  sortOrder: number;
  isPublished: boolean;
}

export interface SiteSettingsRecord {
  id: number;
  whatsappUrl: string;
  availabilityLabel: string;
  addressLine1: string;
  addressLine2: string;
  coordinatesLabel: string;
  mapsUrl: string;
  phoneLabel: string;
  phoneHref: string;
  email: string;
  tueFriHours: string;
  satHours: string;
  sunHours: string;
  monHours: string;
}

function normalizeTagTone(
  tone: string
): "bordeaux" | "gold" | "soft" | "rose" {
  if (
    tone === "bordeaux" ||
    tone === "gold" ||
    tone === "soft" ||
    tone === "rose"
  ) {
    return tone;
  }
  return "bordeaux";
}

export async function listGalleryItems(
  includeUnpublished = false
): Promise<GalleryRecord[]> {
  if (!isDatabaseConfigured()) {
    return DEFAULT_GALLERY_ITEMS.map((item, index) => ({
      id: index + 1,
      ...item,
    }));
  }

  await ensureDatabaseSeeded();
  const em = await getEm();
  const items = await em.find(
    GalleryItem,
    includeUnpublished ? {} : { isPublished: true },
    { orderBy: { sortOrder: "ASC", id: "ASC" } }
  );

  return items.map((item) => ({
    id: item.id,
    title: item.title,
    category: item.category,
    description: item.description,
    imageUrl: item.imageUrl,
    altText: item.altText,
    sortOrder: item.sortOrder,
    isPublished: item.isPublished,
  }));
}

export async function listServiceItems(
  includeUnpublished = false
): Promise<ServiceRecord[]> {
  if (!isDatabaseConfigured()) {
    return DEFAULT_SERVICE_ITEMS.map((item, index) => ({
      id: index + 1,
      ...item,
      tagTone: normalizeTagTone(item.tagTone),
    }));
  }

  await ensureDatabaseSeeded();
  const em = await getEm();
  const items = await em.find(
    ServiceItem,
    includeUnpublished ? {} : { isPublished: true },
    { orderBy: { sortOrder: "ASC", id: "ASC" } }
  );

  return items.map((item) => ({
    id: item.id,
    title: item.title,
    tag: item.tag,
    tagTone: normalizeTagTone(item.tagTone),
    description: item.description,
    duration: item.duration,
    price: item.price,
    imageUrl: item.imageUrl,
    altText: item.altText,
    sortOrder: item.sortOrder,
    isPublished: item.isPublished,
  }));
}

export async function getSiteSettings(): Promise<SiteSettingsRecord> {
  if (!isDatabaseConfigured()) {
    return {
      id: 1,
      ...DEFAULT_SITE_SETTING,
    };
  }

  await ensureDatabaseSeeded();
  const em = await getEm();
  const setting = await em.findOne(SiteSetting, { id: { $gt: 0 } });
  if (!setting) {
    return {
      id: 1,
      ...DEFAULT_SITE_SETTING,
    };
  }

  return {
    id: setting.id,
    whatsappUrl: setting.whatsappUrl,
    availabilityLabel: setting.availabilityLabel,
    addressLine1: setting.addressLine1,
    addressLine2: setting.addressLine2,
    coordinatesLabel: setting.coordinatesLabel,
    mapsUrl: setting.mapsUrl,
    phoneLabel: setting.phoneLabel,
    phoneHref: setting.phoneHref,
    email: setting.email,
    tueFriHours: setting.tueFriHours,
    satHours: setting.satHours,
    sunHours: setting.sunHours,
    monHours: setting.monHours,
  };
}
