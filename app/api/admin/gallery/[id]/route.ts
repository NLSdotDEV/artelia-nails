import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/services/auth/auth.service";
import { isDatabaseConfigured } from "@/services/database/database.service";
import {
  deleteGalleryItem,
  type GalleryInput,
  updateGalleryItem,
} from "@/views/admin-dashboard/services/admin-gallery.service";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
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

  const { id } = await context.params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return NextResponse.json({ error: "Identifiant invalide." }, { status: 400 });
  }

  const body = (await request.json()) as Partial<GalleryInput>;
  const updated = await updateGalleryItem(numericId, body);
  if (!updated) {
    return NextResponse.json(
      { error: "Création introuvable." },
      { status: 404 }
    );
  }

  revalidatePath("/");
  revalidatePath("/galerie");

  return NextResponse.json({ item: updated });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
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

  const { id } = await context.params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return NextResponse.json({ error: "Identifiant invalide." }, { status: 400 });
  }

  const deleted = await deleteGalleryItem(numericId);
  if (!deleted) {
    return NextResponse.json(
      { error: "Création introuvable." },
      { status: 404 }
    );
  }

  revalidatePath("/");
  revalidatePath("/galerie");

  return NextResponse.json({ ok: true });
}
