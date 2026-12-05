import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/services/auth/auth.service";
import { listServiceItems } from "@/services/content/site-content.service";
import { isDatabaseConfigured } from "@/services/database/database.service";
import {
  createServiceItem,
  type ServiceInput,
} from "@/views/admin-dashboard/services/admin-services.service";

export async function GET() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json(
      { error: "Authentification requise." },
      { status: 401 }
    );
  }

  const items = await listServiceItems(true);
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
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

  const body = (await request.json()) as Partial<ServiceInput>;
  if (
    !body.title ||
    !body.tag ||
    !body.description ||
    !body.duration ||
    !body.price ||
    !body.imageUrl
  ) {
    return NextResponse.json(
      { error: "Veuillez remplir tous les champs obligatoires de la prestation." },
      { status: 400 }
    );
  }

  const item = await createServiceItem({
    title: body.title,
    tag: body.tag,
    tagTone: body.tagTone,
    description: body.description,
    duration: body.duration,
    price: body.price,
    imageUrl: body.imageUrl,
    altText: body.altText,
    sortOrder: body.sortOrder,
    isPublished: body.isPublished,
  });

  revalidatePath("/");

  return NextResponse.json({ item }, { status: 201 });
}
