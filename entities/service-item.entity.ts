import { defineEntity, p } from "@mikro-orm/core";

const ServiceItemSchema = defineEntity({
  name: "ServiceItem",
  tableName: "service_items",
  properties: {
    id: p.integer().primary(),
    title: p.string(),
    tag: p.string(),
    tagTone: p.string().default("bordeaux"),
    description: p.text(),
    duration: p.string(),
    price: p.string(),
    imageUrl: p.string(),
    altText: p.string(),
    sortOrder: p.integer().default(0),
    isPublished: p.boolean().default(true),
    createdAt: p.datetime().onCreate(() => new Date()),
  },
});

export class ServiceItem extends ServiceItemSchema.class {}
ServiceItemSchema.setClass(ServiceItem);
