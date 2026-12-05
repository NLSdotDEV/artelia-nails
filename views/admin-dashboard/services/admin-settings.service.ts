import "server-only";
import { SiteSetting } from "@/entities";
import { getEm } from "@/services/database/database.service";
import { ensureDatabaseSeeded } from "@/services/database/seed.service";
import type { SiteSettingsRecord } from "@/services/content/site-content.service";

export type SiteSettingsInput = Partial<Omit<SiteSettingsRecord, "id">>;

function formatTelHref(phoneLabel: string): string {
  const normalized = phoneLabel.replace(/[^\d+]/g, "");
  return normalized ? `tel:${normalized}` : "#";
}

export async function updateSiteSettings(
  input: SiteSettingsInput
): Promise<SiteSettingsRecord | null> {
  await ensureDatabaseSeeded();
  const em = await getEm();
  const setting = await em.findOne(SiteSetting, { id: { $gt: 0 } });
  if (!setting) return null;

  if (typeof input.whatsappUrl === "string")
    setting.whatsappUrl = input.whatsappUrl.trim();
  if (typeof input.addressLine1 === "string")
    setting.addressLine1 = input.addressLine1.trim();
  if (typeof input.addressLine2 === "string")
    setting.addressLine2 = input.addressLine2.trim();
  if (typeof input.coordinatesLabel === "string")
    setting.coordinatesLabel = input.coordinatesLabel.trim();
  if (typeof input.mapsUrl === "string") setting.mapsUrl = input.mapsUrl.trim();
  if (typeof input.phoneLabel === "string") {
    const trimmedPhone = input.phoneLabel.trim();
    setting.phoneLabel = trimmedPhone;
    setting.phoneHref = formatTelHref(trimmedPhone);
  }
  if (typeof input.email === "string") setting.email = input.email.trim();
  if (typeof input.tueFriHours === "string")
    setting.tueFriHours = input.tueFriHours.trim();
  if (typeof input.satHours === "string")
    setting.satHours = input.satHours.trim();
  if (typeof input.sunHours === "string")
    setting.sunHours = input.sunHours.trim();
  if (typeof input.monHours === "string")
    setting.monHours = input.monHours.trim();

  await em.flush();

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
