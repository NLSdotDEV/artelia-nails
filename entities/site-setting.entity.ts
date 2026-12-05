import { defineEntity, p } from "@mikro-orm/core";

const SiteSettingSchema = defineEntity({
  name: "SiteSetting",
  tableName: "site_settings",
  properties: {
    id: p.integer().primary(),
    whatsappUrl: p.string(),
    availabilityLabel: p.string(),
    addressLine1: p.string(),
    addressLine2: p.string(),
    coordinatesLabel: p.string(),
    mapsUrl: p.string(),
    phoneLabel: p.string(),
    phoneHref: p.string(),
    email: p.string(),
    tueFriHours: p.string(),
    satHours: p.string(),
    sunHours: p.string(),
    monHours: p.string(),
    updatedAt: p
      .datetime()
      .onCreate(() => new Date())
      .onUpdate(() => new Date()),
  },
});

export class SiteSetting extends SiteSettingSchema.class {}
SiteSettingSchema.setClass(SiteSetting);
