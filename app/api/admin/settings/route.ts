import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/services/auth/auth.service";
import { getSiteSettings } from "@/services/content/site-content.service";
import { isDatabaseConfigured } from "@/services/database/database.service";
import {
  type SiteSettingsInput,
  updateSiteSettings,
} from "@/views/admin-dashboard/services/admin-settings.service";

export async function GET() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json(
      { error: "Authentification requise." },
      { status: 401 }
    );
  }

  const settings = await getSiteSettings();
  return NextResponse.json({ settings });
}

export async function PATCH(request: Request) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json(
      { error: "Authentification requise." },
      { status: 401 }
    );
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "DATABASE_URL non configuré." },
      { status: 503 }
    );
  }

  const body = (await request.json()) as SiteSettingsInput;
  const settings = await updateSiteSettings(body);
  if (!settings) {
    return NextResponse.json(
      { error: "Paramètres introuvables." },
      { status: 404 }
    );
  }

  revalidatePath("/");
  revalidatePath("/galerie");

  return NextResponse.json({ settings });
}
