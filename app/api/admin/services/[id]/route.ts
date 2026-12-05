import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/services/auth/auth.service";
import { isDatabaseConfigured } from "@/services/database/database.service";
import {
  deleteServiceItem,
  type ServiceInput,
  updateServiceItem,
} from "@/views/admin-dashboard/services/admin-services.service";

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

  const body = (await request.json()) as Partial<ServiceInput>;
  const updated = await updateServiceItem(numericId, body);
  if (!updated) {
    return NextResponse.json(
      { error: "Prestation introuvable." },
      { status: 404 }
    );
  }

  revalidatePath("/");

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

  const deleted = await deleteServiceItem(numericId);
  if (!deleted) {
    return NextResponse.json(
      { error: "Prestation introuvable." },
      { status: 404 }
    );
  }

  revalidatePath("/");

  return NextResponse.json({ ok: true });
}
