import "server-only";
import { del } from "@vercel/blob";

const SUPABASE_BUCKET = "artelia-assets";

/**
 * Deletes an uploaded image from Vercel Blob or Supabase Storage.
 * Local `/assets/...` paths are intentionally left untouched.
 */
export async function deleteStoredImage(imageUrl: string): Promise<void> {
  if (!imageUrl || imageUrl.startsWith("/")) {
    return;
  }

  try {
    if (
      imageUrl.includes(".blob.vercel-storage.com") &&
      process.env.BLOB_READ_WRITE_TOKEN
    ) {
      await del(imageUrl);
      return;
    }

    const supabaseUrl = process.env.SUPABASE_URL;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const publicPrefix = supabaseUrl
      ? `${supabaseUrl}/storage/v1/object/public/${SUPABASE_BUCKET}/`
      : null;

    if (
      supabaseUrl &&
      serviceRoleKey &&
      publicPrefix &&
      imageUrl.startsWith(publicPrefix)
    ) {
      const objectPath = imageUrl.slice(publicPrefix.length);
      await fetch(
        `${supabaseUrl}/storage/v1/object/${SUPABASE_BUCKET}/${objectPath}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${serviceRoleKey}`,
            apikey: serviceRoleKey,
          },
        }
      );
    }
  } catch {
    // Ignore remote cleanup failures so DB deletion still succeeds cleanly.
  }
}
