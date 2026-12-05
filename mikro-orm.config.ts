import { defineConfig } from "@mikro-orm/postgresql";
import { entities } from "./entities";

const connectionUrl =
  process.env.DATABASE_URL ??
  process.env.POSTGRES_URL ??
  process.env.POSTGRES_PRISMA_URL ??
  process.env.POSTGRES_URL_NON_POOLING ??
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
  pool: {
    min: 0,
    max: 1,
    idleTimeoutMillis: 10000,
  },
  driverOptions: usesRemoteSsl
    ? {
        ssl: { rejectUnauthorized: false },
      }
    : undefined,
  debug: process.env.NODE_ENV === "development",
});
