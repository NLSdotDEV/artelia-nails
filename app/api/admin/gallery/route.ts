import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/services/auth/auth.service";
import { listGalleryItems } from "@/services/content/site-content.service";
import { isDatabaseConfigured } from "@/services/database/database.service";
import {
  createGalleryItem,
  type GalleryInput,
} from "@/views/admin-dashboard/services/admin-gallery.service";

export async function GET() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json(
      { error: "Authentification requise." },
      { status: 401 }
    );
  }

  const items = await listGalleryItems(true);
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

  const body = (await request.json()) as Partial<GalleryInput>;
  if (!body.title || !body.category || !body.description || !body.imageUrl) {
    return NextResponse.json(
      {
        error:
          "Veuillez renseigner le titre, la catégorie, la description et l'image.",
      },
      { status: 400 }
    );
  }

  const item = await createGalleryItem({
    title: body.title,
    category: body.category,
    description: body.description,
    imageUrl: body.imageUrl,
    altText: body.altText,
    sortOrder: body.sortOrder,
    isPublished: body.isPublished,
  });

  revalidatePath("/");
  revalidatePath("/galerie");

  return NextResponse.json({ item }, { status: 201 });
}
