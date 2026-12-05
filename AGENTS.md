<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

# ArteliaNails Architecture & Agent Rules

## 1. Mandatory Stop-and-Ask Rule (Zero Guessing)

If you do **not** have a clear, complete understanding of what needs to be done, you **MUST STOP IMMEDIATELY** before creating or modifying project files and ask the user for the missing details.

Always stop and ask when any of the following are unclear or underspecified:
- **Feature & UX behavior**: Required fields, validation rules, user flows, empty/loading/error states, or route URLs.
- **Component scope**: Whether a UI piece is specific to a single view (`views/<name>/components/`) or intended to be shared across multiple views (`components/`).
- **Service & API contracts**: Request/response shapes, authentication/authorization requirements, error handling, or whether logic belongs in a view service (`views/<name>/services/`) vs. a global service (`services/`).
- **Database schema**: Entity property types, nullability, uniqueness, defaults, or entity relationships in MikroORM.

Never invent business logic, database columns, or UX flows on assumptions.

## 2. Language Separation Rule (English Code / French UI)

- **Codebase strictly in English**: All file/folder names, TypeScript types/interfaces, component/function/variable names, comments, docstrings, API JSON keys, and MikroORM entity/column names **MUST be written in English**. Never name components, variables, or services in French.
- **Website UI strictly in French**: All user-facing website copy, headings, labels, button text, metadata descriptions, alt text, and user-facing validation/error messages **MUST be written in French** (centered on Artélia Nail's Beauty in Daloa, Côte d'Ivoire).

## 3. Project Directory & Layer Architecture

This application uses a strict component-first, modular view architecture on **Next.js (App Router)** with **MikroORM + SQLite**:

- **`app/` (Thin Routing & HTTP Layer Only)**
  - `app/**/page.tsx`: Thin route entry points that import and render a view from `@/views/<name>/<name>.view` (no inline business logic or large UI trees).
  - `app/api/**/route.ts`: Thin Next.js Route Handlers that parse/validate HTTP input, delegate work to `@/views/<name>/services/*` or `@/services/*`, and return `NextResponse.json(...)`.
- **`views/<name>/` (Feature Views)**
  - Every view follows this exact structure:
    - `views/<name>/<name>.view.tsx` — Main view component.
    - `views/<name>/components/` — Components used **exclusively** within `<name>`.
    - `views/<name>/services/` — Logic, server actions, API client helpers, and data operations specific to `<name>`.
- **`components/` (Global Shared Components)**
  - Pure, reusable UI components shared across **two or more views**.
  - Build UI purely out of small, focused components. Keep single-use components inside `views/<name>/components/` and promote them to root `components/` as soon as a second view needs them.
- **`services/` (Global Services)**
  - Application-wide services reusable everywhere (e.g., `@/services/database/database.service`, auth, notifications, shared domain logic).
- **`entities/` (MikroORM Entities)**
  - Database entities (`entities/<name>.entity.ts`) registered in `@/entities/index.ts` and persisted in SQLite via `mikro-orm.config.ts`.
  - Always obtain a request-isolated `EntityManager` via `await getEm()` (`orm.em.fork()`); never use the global `orm.em` directly.

## 4. Workspace Customizations

- **Skills (`.agents/skills/`)**: Use `scaffold-view` when creating new views, `manage-component` when creating or promoting components, and `api-and-orm` when adding MikroORM entities, services, or API endpoints.
- **Subagents (`.agents/agents/`)**: Delegate specialized UI work to `view-builder`, backend/ORM work to `backend-service-architect`, and structural compliance checks to `architecture-auditor`.
