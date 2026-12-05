import { defineEntity, p } from "@mikro-orm/core";

const AdminUserSchema = defineEntity({
  name: "AdminUser",
  tableName: "admin_users",
  properties: {
    id: p.integer().primary(),
    email: p.string().unique(),
    passwordHash: p.string(),
    name: p.string().default("Admin Artélia"),
    createdAt: p.datetime().onCreate(() => new Date()),
  },
});

export class AdminUser extends AdminUserSchema.class {}
AdminUserSchema.setClass(AdminUser);
