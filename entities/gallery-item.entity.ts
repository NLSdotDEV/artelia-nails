import { defineEntity, p } from "@mikro-orm/core";

const GalleryItemSchema = defineEntity({
  name: "GalleryItem",
  tableName: "gallery_items",
  properties: {
    id: p.integer().primary(),
    title: p.string(),
    category: p.string(),
    description: p.text(),
    imageUrl: p.string(),
    altText: p.string(),
    sortOrder: p.integer().default(0),
    isPublished: p.boolean().default(true),
    createdAt: p.datetime().onCreate(() => new Date()),
  },
});

export class GalleryItem extends GalleryItemSchema.class {}
GalleryItemSchema.setClass(GalleryItem);
