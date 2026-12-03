import "server-only";
import fs from "node:fs";
import path from "node:path";
import { MikroORM, type EntityManager } from "@mikro-orm/sqlite";
import config from "@/mikro-orm.config";

const globalForOrm = globalThis as unknown as {
  __mikroOrmPromise?: Promise<MikroORM>;
};

async function initOrm(): Promise<MikroORM> {
  const dbPath = config.dbName;
  if (dbPath && dbPath !== ":memory:") {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }

  const orm = await MikroORM.init(config);

  if (process.env.NODE_ENV !== "production" && config.entities && config.entities.length > 0) {
    await orm.schema.update();
  }

  return orm;
}

/**
 * Returns the singleton MikroORM instance (cached across HMR in development).
 */
export async function getOrm(): Promise<MikroORM> {
  if (!globalForOrm.__mikroOrmPromise) {
    globalForOrm.__mikroOrmPromise = initOrm().catch((error) => {
      globalForOrm.__mikroOrmPromise = undefined;
      throw error;
    });
  }
  return globalForOrm.__mikroOrmPromise;
}

/**
 * Returns a forked EntityManager isolated to the current request or server action.
 * Always use `getEm()` instead of accessing `orm.em` directly.
 */
export async function getEm(): Promise<EntityManager> {
  const orm = await getOrm();
  return orm.em.fork();
}
