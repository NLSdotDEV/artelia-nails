import type { AnyEntity, EntityClass, EntitySchema } from "@mikro-orm/core";

/**
 * Central registry of all MikroORM entities.
 * Register every new `entities/<name>.entity.ts` schema/class here.
 */
export const entities: Array<EntityClass<AnyEntity> | EntitySchema> = [];
