import type { AnyEntity, EntityClass, EntitySchema } from "@mikro-orm/core";
import { AdminUser } from "./admin-user.entity";
import { GalleryItem } from "./gallery-item.entity";
import { ServiceItem } from "./service-item.entity";
import { SiteSetting } from "./site-setting.entity";

/**
 * Central registry of all MikroORM entities.
 */
export const entities: Array<EntityClass<AnyEntity> | EntitySchema> = [
  AdminUser,
  GalleryItem,
  ServiceItem,
  SiteSetting,
];

export { AdminUser, GalleryItem, ServiceItem, SiteSetting };
