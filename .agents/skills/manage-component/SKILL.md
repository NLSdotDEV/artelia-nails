---
name: manage-component
description: >-
  Creates pure UI components in the right scope (view-local views/<name>/components
  vs. shared root components/) or promotes a view-local component to global
  components/ when reused across multiple views. Use whenever adding, refactoring,
  or sharing UI components.
---

# Manage Components (View-Local vs. Global Shared)

ArteliaNails is built purely from composable React components with a strict two-tier placement rule.

## Step 1: Ambiguity & Scope Check (Stop and Ask First)

Before creating or moving a component, confirm:
1. **Where will this component be used?**
   - **Single view only** -> `views/<view-name>/components/<ComponentName>.tsx`
   - **Two or more views** -> `components/<ComponentName>.tsx` (or `components/<group>/<ComponentName>.tsx`)
2. **Component contract**: Props, variants, interactive states, accessibility labels, and whether it needs `"use client"`.

> **STOP RULE**: If it is unclear whether the component should be global or view-specific, or if its visual/interactive behavior is underspecified, **stop and ask the user** before writing code.

## Step 2: Creating a Component

- Keep all component file names, symbols, props, and comments in **English**, while keeping all rendered UI copy, `aria-label`s, and `alt` text in **French**.
- Keep components small, pure, and focused on a single responsibility.
- Default to Server Components; add `"use client"` only on interactive leaf components (forms, modals, toggles, client hooks).
- **Global component isolation rule**: Files inside root `components/` must **never** import from `@/views/*`. Pass domain callbacks or formatted data via props.

## Step 3: Promoting a View-Local Component to Global `components/`

When a component in `views/<view-a>/components/<Name>.tsx` is needed by a second view (`<view-b>`):
1. Audit `<Name>.tsx` and remove any imports from `views/<view-a>/services/*` or view-specific types, lifting those dependencies into generic props.
2. Move the file to `components/<Name>.tsx` and export it from `components/index.ts` if appropriate.
3. Update imports in `views/<view-a>/` and `views/<view-b>/` to `@/components/<Name>`.
4. Delete the old file from `views/<view-a>/components/`.

## Step 4: Validate

Run `npm run lint` and `npm run build` to ensure no broken imports or server/client boundary violations exist.
