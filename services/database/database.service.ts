import "server-only";
import { MikroORM, type EntityManager } from "@mikro-orm/postgresql";
import config from "@/mikro-orm.config";

const globalForOrm = globalThis as unknown as {
  __mikroOrmPromise?: Promise<MikroORM>;
};

export function isDatabaseConfigured(): boolean {
  return Boolean(
    process.env.DATABASE_URL ||
      process.env.POSTGRES_URL ||
      process.env.POSTGRES_PRISMA_URL ||
      process.env.POSTGRES_URL_NON_POOLING
  );
}

async function initOrm(): Promise<MikroORM> {
  const orm = await MikroORM.init(config);
  if (process.env.NODE_ENV !== "production") {
    await orm.schema.update({ safe: true });
  }
  return orm;
}

/**
 * Returns the singleton MikroORM PostgreSQL instance.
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
 */
export async function getEm(): Promise<EntityManager> {
  const orm = await getOrm();
  return orm.em.fork();
}
