import "server-only";
import { GalleryItem, ServiceItem } from "@/entities";
import { getEm } from "@/services/database/database.service";
import { ensureDatabaseSeeded } from "@/services/database/seed.service";
import { deleteStoredImage } from "@/services/storage/storage.service";
import type { ServiceRecord } from "@/services/content/site-content.service";

export interface ServiceInput {
  title: string;
  tag: string;
  tagTone?: "bordeaux" | "gold" | "soft" | "rose";
  description: string;
  duration: string;
  price: string;
  imageUrl: string;
  altText?: string;
  sortOrder?: number;
  isPublished?: boolean;
}

function normalizeTone(
  tone?: string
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

export async function createServiceItem(
  input: ServiceInput
): Promise<ServiceRecord> {
  await ensureDatabaseSeeded();
  const em = await getEm();
  const tagTone = normalizeTone(input.tagTone);

  const item = em.create(ServiceItem, {
    title: input.title.trim(),
    tag: input.tag.trim(),
    tagTone,
    description: input.description.trim(),
    duration: input.duration.trim(),
    price: input.price.trim(),
    imageUrl: input.imageUrl.trim(),
    altText: (input.altText?.trim() || input.title).trim(),
    sortOrder: Number.isFinite(input.sortOrder) ? Number(input.sortOrder) : 0,
    isPublished: input.isPublished ?? true,
    createdAt: new Date(),
  });

  await em.persist(item).flush();

  return {
    id: item.id,
    title: item.title,
    tag: item.tag,
    tagTone,
    description: item.description,
    duration: item.duration,
    price: item.price,
    imageUrl: item.imageUrl,
    altText: item.altText,
    sortOrder: item.sortOrder,
    isPublished: item.isPublished,
  };
}

export async function updateServiceItem(
  id: number,
  input: Partial<ServiceInput>
): Promise<ServiceRecord | null> {
  await ensureDatabaseSeeded();
  const em = await getEm();
  const item = await em.findOne(ServiceItem, { id });
  if (!item) return null;

  if (typeof input.title === "string") item.title = input.title.trim();
  if (typeof input.tag === "string") item.tag = input.tag.trim();
  if (typeof input.tagTone === "string") {
    item.tagTone = normalizeTone(input.tagTone);
  }
  if (typeof input.description === "string")
    item.description = input.description.trim();
  if (typeof input.duration === "string") item.duration = input.duration.trim();
  if (typeof input.price === "string") item.price = input.price.trim();
  if (typeof input.imageUrl === "string") item.imageUrl = input.imageUrl.trim();
  if (typeof input.altText === "string") item.altText = input.altText.trim();
  if (typeof input.sortOrder === "number" && Number.isFinite(input.sortOrder)) {
    item.sortOrder = input.sortOrder;
  }
  if (typeof input.isPublished === "boolean") {
    item.isPublished = input.isPublished;
  }

  await em.flush();

  return {
    id: item.id,
    title: item.title,
    tag: item.tag,
    tagTone: normalizeTone(item.tagTone),
    description: item.description,
    duration: item.duration,
    price: item.price,
    imageUrl: item.imageUrl,
    altText: item.altText,
    sortOrder: item.sortOrder,
    isPublished: item.isPublished,
  };
}

export async function deleteServiceItem(id: number): Promise<boolean> {
  await ensureDatabaseSeeded();
  const em = await getEm();
  const item = await em.findOne(ServiceItem, { id });
  if (!item) return false;

  const imageUrl = item.imageUrl;
  await em.remove(item).flush();

  const [remainingServiceRefs, remainingGalleryRefs] = await Promise.all([
    em.count(ServiceItem, { imageUrl }),
    em.count(GalleryItem, { imageUrl }),
  ]);

  if (remainingServiceRefs === 0 && remainingGalleryRefs === 0) {
    await deleteStoredImage(imageUrl);
  }

  return true;
}
