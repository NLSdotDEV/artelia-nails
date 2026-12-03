import path from "node:path";
import { defineConfig } from "@mikro-orm/sqlite";
import { entities } from "./entities";

export default defineConfig({
  dbName:
    process.env.DATABASE_PATH ??
    path.join(process.cwd(), "data", "artelia.sqlite"),
  entities,
  discovery: {
    warnWhenNoEntities: false,
  },
  debug: process.env.NODE_ENV === "development",
});
