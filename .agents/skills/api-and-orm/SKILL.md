---
name: api-and-orm
description: >-
  Defines MikroORM SQLite entities in entities/, implements global services in
  services/ or view services in views/<name>/services/, and wires Next.js App
  Router API Route Handlers (app/api/**/route.ts) or Server Actions. Use whenever
  working on database models, backend logic, or API endpoints.
---

# Next.js API, Services & MikroORM SQLite Workflow

Follow this procedure when adding or updating database entities, backend services, or API endpoints.

## Step 1: Mandatory Ambiguity Check (Stop and Ask First)

Before touching `entities/`, `services/`, `views/*/services/`, or `app/api/`, verify:
1. **Entity schema**: Exact field names, types, nullability, unique constraints, default values, and relations (`manyToOne`, `oneToMany`, `manyToMany`).
2. **Service scope**: Does the logic serve multiple views/endpoints (`services/<domain>.service.ts`) or a single view (`views/<view>/services/<view>.service.ts`)?
3. **API / Action contract**: HTTP route path & methods (`GET`, `POST`, `PATCH`, `DELETE`), input validation rules, authentication checks, and response/error JSON structure.

> **STOP RULE**: Never guess database columns, constraints, or API contracts. If any detail is missing, **stop immediately and ask the user**.

## Step 2: Define & Register MikroORM Entities (`entities/`)

Keep all entity names, table/column names, service functions, JSON keys, and comments in **English** (only user-facing error/validation messages displayed in the UI should be in **French**).
Use MikroORM's Turbopack-safe `defineEntity` + `p` property builder in `entities/<name>.entity.ts`:

```ts
import { defineEntity, p } from "@mikro-orm/core";

const CustomerSchema = defineEntity({
  name: "Customer",
  tableName: "customers",
  properties: {
    id: p.integer().primary(),
    email: p.string().unique(),
    fullName: p.string(),
    phone: p.string().nullable(),
    createdAt: p.datetime().onCreate(() => new Date()),
  },
});

export class Customer extends CustomerSchema.class {}
CustomerSchema.setClass(Customer);
```

Then register `Customer` in `entities/index.ts` inside the `entities` array, and sync the local SQLite schema:

```bash
npm run db:schema:update
```

## Step 3: Implement Services (`services/` or `views/<name>/services/`)

1. Add `import "server-only";` at the top of any service file that imports `@/services/database/database.service` or MikroORM entities.
2. Obtain a forked `EntityManager` per call with `const em = await getEm();` — never reuse a single `EntityManager` across requests.

```ts
import "server-only";
import { getEm } from "@/services/database/database.service";
import { Customer } from "@/entities/customer.entity";

export async function listCustomers() {
  const em = await getEm();
  return em.findAll(Customer, { orderBy: { createdAt: "DESC" } });
}
```

## Step 4: Expose via Next.js Route Handler or Server Action

- **Route Handler (`app/api/<resource>/route.ts`)**: Parse `Request`, call the service function, and return `NextResponse.json(...)` with explicit HTTP status codes. Do **not** export `dynamic = ...` (incompatible with `cacheComponents: true` in Next.js 16.5). For uncached `GET` handlers querying SQLite (`better-sqlite3`), call `await connection()` from `"next/server"` first so Next.js runs the query at request time rather than during build prerendering.
- **Server Action (`views/<name>/services/<name>.actions.ts`)**: Mark with `"use server";`, validate `FormData` or typed input, call `getEm()` or domain services, and revalidate tags/paths as needed.

## Step 5: Validate

1. Run `npm run db:schema:check` / `npm run db:schema:update`.
2. Run `npm run lint` and `npm run build`.
