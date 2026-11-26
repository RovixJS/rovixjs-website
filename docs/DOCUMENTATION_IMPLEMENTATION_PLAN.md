# RovixJS Documentation & Website Implementation Plan

**Created:** 2026-11-26
**Target State:** Complete 47-page beginner-to-production documentation system, AST-verified 14-package API reference (677 exports), interactive React 19 learning tools, zero broken links/renders/E2E assertions.

---

## Execution Phases

### Phase A — Core Introduction, Getting Started & Project Structure Repairs
1. Fix inaccurate starter file tree in `docs/getting-started/PROJECT_STRUCTURE.md` to match the real 15-file `create-rovixjs --starter minimal` output plus Drizzle/Prisma/Mongoose trees.
2. Author `docs/getting-started/ARCHITECTURE_INTERNALS.md` detailing boot phases, container graph resolution, trie compilation, middleware composition, and error boundary behavior.
3. Expand `OVERVIEW.md`, `INSTALLATION.md`, `QUICKSTART.md`, and `FRAMEWORK_COMPARISON.md` (individual Express/Fastify/NestJS trade-offs, When to Use vs Not Use, npm `--` flag forwarding, JS vs TS notes, common beginner mistakes).

### Phase B — Section 05 First-Class Programming Styles (Track A, Track B, Track C)
1. Author `docs/programming-styles/FUNCTIONAL_DEVELOPMENT.md` (Track A): full conceptual + practical guide plus a complete, typed Users CRUD + validation + error handling + repository/DB + tests implementation, including explicit `feature.context` `Object.create(base)` caveats and workarounds.
2. Author `docs/programming-styles/CLASS_BASED_DEVELOPMENT.md` (Track B): full guide to controllers, services, repositories, constructor DI, `static readonly inject`, `erasableSyntaxOnly` discipline, scopes, class middleware/guards/validators, DB integration, tests, plus the exact symmetric Class-Based Users CRUD implementation.
3. Author `docs/programming-styles/CHOOSING_STYLES.md` (Track C): objective comparison across complexity, testing, DI, performance parity, team sizing, hybrid architecture, and file-by-file diff analysis of the Users API.
4. Reconcile `docs/tutorials/CRUD_PATTERNS.md` so it serves as a concise cross-link card rather than conflicting with Section 05.

### Phase C — HTTP, Validation, Security, Database, Observability, Operations, CLI & Tutorials
1. Enrich `VALIDATION.md` (Zod, Valibot, ArkType Standard Schema examples + common mistakes), `SECURITY.md` (Auth/RBAC pattern, edge vs app security boundary, prod checklist), `DRIZZLE_ORM.md` (PostgreSQL `pg`, MySQL `mysql2`, SQLite `better-sqlite3` configs + `drizzle-kit` migrations), `TESTING.md` (functional + class suites), `DEPLOYMENT.md` (verified behavior vs infra templates), and `TROUBLESHOOTING.md` (20-domain `Error -> Cause -> Diagnosis -> Solution -> Verification` reference).
2. Expand CLI documentation into `CLI_AND_GENERATORS.md` (scaffolding + 14 flags + pm behavior + staging safety), `CLI_GENERATORS.md` (exact functional & class templates for all 8 generators + 6 interactive CLI tutorials), and `CLI_DOCTOR.md` (`rovix doctor` checks & JSON schema).
3. Build the Practical Tutorial System: `TUTORIAL_HUB.md`, `BEGINNER_PROJECTS.md` (progressive projects up to Task Management API), `ECOMMERCE_API_TUTORIAL.md`, and `PRODUCTION_API_TUTORIAL.md`.

### Phase D — Automated AST Extraction & 14-Package API Reference (677 Exports)
1. Implement `scripts/generate-api-docs.mjs` reading `.d.ts` files from `node_modules/@rovixjs-internal/*/dist/**/*.d.ts` and `C:\Users\TONMOY\Documents\rovixjs\packages\create-rovixjs` + `docs/api-exports-inventory.json`.
2. Generate/enrich `API_REFERENCE.md` and 6 deep package-group pages (`API_CORE.md`, `API_HTTP_ROUTER.md`, `API_VALIDATION_SECURITY.md`, `API_DATABASE.md`, `API_OBSERVABILITY_LOGGING.md`, `API_CLI.md`) documenting every single exported function, class, interface, type alias, and constant with exact TS signatures, option fields, defaults, error classes, usage notes, and implementation status.

### Phase E — Website UI/UX, Interactive Learning Suite & Bug Fixes
1. Fix `HeroFastTypeAnimation.tsx` (`erasableSyntaxOnly` + `static readonly inject` + `@rovixjs-internal/*` clarity) and clarify pre-release internal package scope across homepage diagrams while preserving official branding/assets.
2. Fix `DocsPage.tsx` lazy navigation sync race causing `test-real-browser.mjs` `[8C]` H1 lag, and add reading progress bar, Functional/Class synchronized code tabs, and clean per-route interactive learning widgets.
3. Enhance `overview` Docs Landing Hub, `DocsSidebar.tsx` (12 coherent groups), and `DocsSearch.tsx` (search term highlighting + category/symbol filtering).
4. Build `InteractiveLearningWidgets.tsx` (CSP-safe / zero inline styles / full dark-light theme contrast):
   - Functional vs Class Style Switcher & Diff Explorer
   - Request Lifecycle & Middleware Pipeline Stepper
   - DI Container & Feature Boundary Visualizer
   - Interactive CLI Command & Generator Explorer
   - Project Structure Explorer
   - RFC 7807 Problem Details Live Payload Explorer
   - LocalStorage Tutorial Progress Tracker
5. Update `scripts/sync-docs.mjs`, `docs/DOCUMENTATION_SIDEBAR.md`, and regenerate typed manifests (`npm run sync:docs`).

### Phase F — Verification, Live Browser Testing & Git Delivery
1. Extend `test/verify-docs-audit.mjs`, `test/validate-docs-links.mjs`, `test/docs-verification/`, `test/test-live-integration.mjs`, and `test/test-real-browser.mjs`.
2. Execute `npm run typecheck`, `npm run verify:docs`, `npm run build`, and `npm test` cleanly until zero failures remain.
3. Commit and push cleanly on `dev` without touching `main`.
