---
trigger: glob
globs: "**/views/**/*.ts, **/views/**/*.tsx, **/components/**/*.ts, **/components/**/*.tsx, **/app/**/*.tsx"
---

# Views & Pure Components Rules

1. **English Code / French UI Copy**:
   - Write all file names, component names, props, types, hooks, and comments in **English**.
   - Write all user-facing text (headings, buttons, placeholders, alt text, aria-labels, metadata) in **French**.

2. **Stop and Ask on UI/Scope Ambiguity**:
   - Before building or modifying a view or component, verify that all required UI states, props, interactions, routes, and reuse boundaries are clear. If details are missing, **stop and ask the user before writing code**.

2. **Strict View Folder Tree**:
   - Every view under `views/<view-name>/` must follow:
     - `views/<view-name>/<view-name>.view.tsx` (kebab-case folder & filename prefix, PascalCase `<ViewName>View` named export)
     - `views/<view-name>/components/` (PascalCase `.tsx` components used **only** by `<view-name>`)
     - `views/<view-name>/services/` (`<name>.service.ts` or `<name>.actions.ts` for logic scoped to `<view-name>`)

3. **Pure Component Architecture & Placement**:
   - Compose views out of focused, single-responsibility components rather than large monolithic JSX files.
   - **Used in 1 view only** -> Place in `views/<view-name>/components/`.
   - **Used in 2+ views** -> Place in root `components/` (or promote from `views/<view-name>/components/` to `components/`).
   - Components inside root `components/` must remain view-agnostic: never import from `@/views/*` inside `@/components/*`.

4. **Thin `app/` Pages & Next.js Boundaries**:
   - `app/**/page.tsx` must stay a thin wrapper rendering `<ViewName />` (passing resolved `params` / `searchParams` props when needed; remember `params` and `searchParams` are Promises in Next.js 16+).
   - Default to React Server Components. Add `"use client"` only to interactive leaf components that use state, effects, or browser event handlers, and never import `"server-only"` modules into `"use client"` files.
