import { defineConfig } from "@mikro-orm/postgresql";
import { entities } from "./entities";

const connectionUrl =
  process.env.DATABASE_URL ??
  process.env.POSTGRES_URL_NON_POOLING ??
  process.env.POSTGRES_URL ??
  "postgresql://postgres:postgres@localhost:5432/artelia_nails";

const usesRemoteSsl =
  connectionUrl.includes("sslmode=require") ||
  connectionUrl.includes("supabase.com") ||
  connectionUrl.includes("supabase.co");

export default defineConfig({
  clientUrl: connectionUrl,
  entities,
  discovery: {
    warnWhenNoEntities: false,
  },
  driverOptions: usesRemoteSsl
    ? {
        ssl: { rejectUnauthorized: false },
      }
    : undefined,
  debug: process.env.NODE_ENV === "development",
});
