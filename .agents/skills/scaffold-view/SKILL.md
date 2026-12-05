---
name: scaffold-view
description: >-
  Scaffolds a new feature view following the ArteliaNails directory tree
  (views/<name>/<name>.view.tsx, views/<name>/components, views/<name>/services)
  and optionally wires a thin Next.js App Router page.tsx. Use when creating a
  new page or feature view.
---

# Scaffold Feature View

Follow this procedure whenever creating a new view in ArteliaNails.

## Step 1: Mandatory Ambiguity Check (Stop and Ask First)

Before running the scaffold script or creating any files, verify that you know:
1. **View name** (lowercase kebab-case in **English**, e.g., `login`, `booking-history`, `gallery`) and **URL route** (e.g., `/login` -> `app/login/page.tsx`). Keep all code identifiers in English and all rendered UI copy in French.
2. **UI composition & states**: What sections, forms, actions, or data displays belong in the view, and which components are view-local (`views/<name>/components/`) vs. already available in shared `components/`.
3. **Service/API requirements**: What data the view reads or mutates, and whether it uses Server Components, Server Actions, or `app/api/.../route.ts`.

> **STOP RULE**: If any of the above details are missing or ambiguous, **stop immediately and ask the user** before proceeding to Step 2.

## Step 2: Run the Scaffold Helper Script

Run the scaffold script from the project root:

```bash
node .agents/skills/scaffold-view/scripts/scaffold-view.mjs <view-name> --route <route-path>
```

- Omit `--route` if the view is rendered conditionally inside another route rather than having its own `app/<route>/page.tsx`.
- Example for `/login`:
  `node .agents/skills/scaffold-view/scripts/scaffold-view.mjs login --route login`

See [scaffold-view.mjs](./scripts/scaffold-view.mjs) for exact generated files:
- `views/<name>/<name>.view.tsx`
- `views/<name>/components/.gitkeep`
- `views/<name>/services/<name>.service.ts`
- `app/<route>/page.tsx` (when `--route` is passed)

## Step 3: Implement Pure Components & View Services

1. Break the view UI into focused components inside `views/<name>/components/` (or import existing shared components from `@/components/...`).
2. Implement view-specific business logic, Server Actions, or API callers inside `views/<name>/services/`.
3. Keep `app/<route>/page.tsx` strictly as a thin route wrapper rendering `<ViewName />`.

## Step 4: Validate

Run `npm run lint` and `npm run build` to verify TypeScript types, `@/` imports, and Next.js App Router compilation.
