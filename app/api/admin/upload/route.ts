import { put } from "@vercel/blob";
import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/services/auth/auth.service";

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const SUPABASE_BUCKET = "artelia-assets";

async function uploadToSupabaseStorage(
  file: File,
  objectPath: string
): Promise<string> {
  const supabaseUrl = process.env.SUPABASE_URL!;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

  // Ensure public bucket exists (ignore 409 if already created).
  await fetch(`${supabaseUrl}/storage/v1/bucket`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${serviceRoleKey}`,
      apikey: serviceRoleKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id: SUPABASE_BUCKET,
      name: SUPABASE_BUCKET,
      public: true,
    }),
  });

  const arrayBuffer = await file.arrayBuffer();
  const uploadResponse = await fetch(
    `${supabaseUrl}/storage/v1/object/${SUPABASE_BUCKET}/${objectPath}`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${serviceRoleKey}`,
        apikey: serviceRoleKey,
        "Content-Type": file.type,
        "x-upsert": "true",
      },
      body: arrayBuffer,
    }
  );

  if (!uploadResponse.ok) {
    const errorText = await uploadResponse.text();
    throw new Error(`Supabase Storage upload failed: ${errorText}`);
  }

  return `${supabaseUrl}/storage/v1/object/public/${SUPABASE_BUCKET}/${objectPath}`;
}

export async function POST(request: Request) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json(
      { error: "Authentification requise." },
      { status: 401 }
    );
  }

  const formData = await request.formData();
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: "Aucun fichier image fourni." },
      { status: 400 }
    );
  }

  if (!file.type.startsWith("image/")) {
    return NextResponse.json(
      { error: "Seuls les fichiers image (JPG, PNG, WebP) sont autorisés." },
      { status: 400 }
    );
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return NextResponse.json(
      { error: "L'image ne doit pas dépasser 5 Mo." },
      { status: 400 }
    );
  }

  const sanitizedName = file.name
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, "-")
    .replace(/-+/g, "-");
  const objectPath = `artelia/${Date.now()}-${sanitizedName}`;

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const blob = await put(objectPath, file, { access: "public" });
    return NextResponse.json({ url: blob.url });
  }

  if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const publicUrl = await uploadToSupabaseStorage(file, objectPath);
    return NextResponse.json({ url: publicUrl });
  }

  return NextResponse.json(
    {
      error:
        "Aucun stockage configuré (BLOB_READ_WRITE_TOKEN ou SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY requis).",
    },
    { status: 503 }
  );
}
