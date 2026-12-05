---
trigger: glob
globs: "**/services/**/*.ts, **/entities/**/*.ts, **/app/api/**/*.ts, **/mikro-orm.config.ts"
---

# Services, Next.js API & MikroORM Rules

1. **English Code / French User Messages**:
   - Write all service names, entity names, table/column names, TypeScript interfaces, JSON payload keys, and code comments in **English**.
   - Write any user-facing validation or error strings returned to the UI in **French**.

2. **Stop and Ask on Logic/Schema Ambiguity**:
   - If entity fields, types, nullability, uniqueness, relations, validation rules, or API request/response contracts are not explicitly clear, **stop immediately and ask the user** before writing or altering schema/service code.

2. **MikroORM + SQLite Conventions**:
   - Define entities in `entities/<name>.entity.ts` using MikroORM's Turbopack-safe `defineEntity` + `p` builder pattern, and register every entity in `entities/index.ts`.
   - Always mark database and Node-only services with `import "server-only";` at line 1 so they cannot be bundled into client components.
   - Always call `const em = await getEm();` from `@/services/database/database.service` to get a forked `EntityManager` (`orm.em.fork()`) per request or server action. Never mutate or query the global `orm.em` directly.

3. **Global Services vs. View Services**:
   - **`services/` (root)**: Global infrastructure and domain services used across multiple views or API endpoints (e.g., `services/database/database.service.ts`, auth/session services, shared domain services).
   - **`views/<view-name>/services/`**: Business logic, Server Actions (`"use server"`), and API client helpers specific to a single view.
   - Global `services/` must never import from `views/*`.

4. **Thin Next.js Route Handlers (`app/api/**/route.ts`) & `cacheComponents` SQLite Rule**:
   - Keep `route.ts` focused on HTTP concerns (parsing `Request`, status codes, headers/cookies, `NextResponse.json`).
   - Delegate all business logic and MikroORM persistence to functions in `@/services/*` or `@/views/<view-name>/services/*`.
   - `cacheComponents: true` is enabled in `next.config.ts`: do not use `export const dynamic = ...`. Because `@mikro-orm/sqlite` (`better-sqlite3`) executes synchronously, call `await connection()` from `"next/server"` before uncached request-time SQLite reads (or wrap in `<Suspense>` in UI routes), or opt into caching explicitly with `"use cache"` + `cacheLife(...)`.
