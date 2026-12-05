import "server-only";
import { GalleryItem, ServiceItem } from "@/entities";
import { getEm } from "@/services/database/database.service";
import { ensureDatabaseSeeded } from "@/services/database/seed.service";
import { deleteStoredImage } from "@/services/storage/storage.service";
import type { GalleryRecord } from "@/services/content/site-content.service";

export interface GalleryInput {
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  altText?: string;
  sortOrder?: number;
  isPublished?: boolean;
}

export async function createGalleryItem(
  input: GalleryInput
): Promise<GalleryRecord> {
  await ensureDatabaseSeeded();
  const em = await getEm();

  const item = em.create(GalleryItem, {
    title: input.title.trim(),
    category: input.category.trim(),
    description: input.description.trim(),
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
    category: item.category,
    description: item.description,
    imageUrl: item.imageUrl,
    altText: item.altText,
    sortOrder: item.sortOrder,
    isPublished: item.isPublished,
  };
}

export async function updateGalleryItem(
  id: number,
  input: Partial<GalleryInput>
): Promise<GalleryRecord | null> {
  await ensureDatabaseSeeded();
  const em = await getEm();
  const item = await em.findOne(GalleryItem, { id });
  if (!item) return null;

  if (typeof input.title === "string") item.title = input.title.trim();
  if (typeof input.category === "string") item.category = input.category.trim();
  if (typeof input.description === "string")
    item.description = input.description.trim();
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
    category: item.category,
    description: item.description,
    imageUrl: item.imageUrl,
    altText: item.altText,
    sortOrder: item.sortOrder,
    isPublished: item.isPublished,
  };
}

export async function deleteGalleryItem(id: number): Promise<boolean> {
  await ensureDatabaseSeeded();
  const em = await getEm();
  const item = await em.findOne(GalleryItem, { id });
  if (!item) return false;

  const imageUrl = item.imageUrl;
  await em.remove(item).flush();

  const [remainingGalleryRefs, remainingServiceRefs] = await Promise.all([
    em.count(GalleryItem, { imageUrl }),
    em.count(ServiceItem, { imageUrl }),
  ]);

  if (remainingGalleryRefs === 0 && remainingServiceRefs === 0) {
    await deleteStoredImage(imageUrl);
  }

  return true;
}
