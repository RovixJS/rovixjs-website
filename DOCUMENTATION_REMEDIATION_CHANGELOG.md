# Documentation & Website Remediation Changelog

Complete log of all source-verified corrections, architectural updates, build/SEO enhancements, and test harness upgrades performed on `rovixjs-website` (branch `dev`).

---

## 1. Local SDK & Dependency Synchronization

- Replaced stale 10-tarball November 16 `.packages/` snapshot with **all 14** packed current tarballs from `../rovixjs/packages/*` (`core`, `http`, `router`, `node`, `validation`, `security`, `database`, `db-drizzle`, `db-prisma`, `db-mongoose`, `logger-pino`, `observability`, `cli`, `create-rovixjs`).
- Added all 14 `@rovixjs-internal/*` and `create-rovixjs` packages to `package.json` (`dependencies` / `devDependencies` / `overrides`) and regenerated `package-lock.json`.

---

## 2. Developer Documentation Content (`docs/**/*.md` — 30 Guides)

- **Created [`docs/getting-started/PACKAGE_IDENTITY.md`](./docs/getting-started/PACKAGE_IDENTITY.md)** clarifying `@rovixjs-internal/*` (`0.0.0`, `"private": true`) vs planned `@rovixjs/*` public release names.
- **Reconciled Getting Started (6 pages)**: Fixed lifecycle examples (`app.listen()` / `app.shutdown()`, zero `app.start()`), `create-rovixjs` exact CLI flags in `INSTALLATION.md`, deferred reading `app.configuration.get()` until initialized (`QUICKSTART.md`), fixed `FeatureRoutesMap` and `cfg.server.{host,port}` in `PROJECT_STRUCTURE.md`, updated `OVERVIEW.md` with Phase 10 `optimized.json` telemetry, and removed unverified comparisons in `FRAMEWORK_COMPARISON.md`.
- **Reconciled Core Concepts (3 pages)**: Separated Core `ApplicationState` (`created`, `initializing`, `ready`, `shuttingDown`, `stopped`, `failed`) from Node `HttpServerState` (`idle`, `starting`, `listening`, `closing`, `closed`, `failed`) in `APPLICATION_LIFECYCLE.md`; corrected `defineProvider<unknown>` + `createApplication({ configuration, ... })` in `DEPENDENCY_INJECTION.md`; fixed single-argument `createConfigurationSnapshot`, zero-arg `.get()`, `.redacted()`, and `.toJSON()` in `CONFIGURATION.md`.
- **Reconciled HTTP, Routing, Validation & Security (4 pages)**: Verified dual radix routing, `DefaultHandlerContext` single-arg methods, and `MultipartFile.name` (fixing `fieldName`); separated dedicated `validation/VALIDATION.md` covering Standard Schema v1 (`Zod`, `Valibot`, `ArkType`), `createValidationMiddleware`, `getValidatedData`, `validateRequest`, and `ValidationError` (`invalidParams`); verified strict CORS/CSRF/CIDR/rate-limiting contracts in `SECURITY.md`.
- **Reconciled Database, Observability & CLI (7 pages)**: Corrected Drizzle/Prisma DI examples (`@rovixjs-internal/db-drizzle`, `db-prisma`), Mongoose `uri`/`connection`/`models` (`MONGOOSE_ODM.md`), `createHttpErrorHandler({ logger })` + `ErrorLogEvent` + `pino` peer note (`LOGGING_AND_ERRORS.md`), separated dedicated `observability/OBSERVABILITY_METRICS.md` (`ParentBasedSampler({ root })`, W3C `traceparent`, Prometheus `/metrics`, cardinality caps), and reconciled `CLI_AND_GENERATORS.md` (`create-rovixjs` + 8 `rovix` generators + `doctor`).
- **Reconciled Tutorials & Operations (10 pages)**: Fixed `FeatureRoutesMap` (`controller` at top of route map), `FeatureHandlerContext` typing, `ApplicationOverride` flat shape and `Readable.from([])` body in `TESTING.md`, initialized `app.configuration` safety in `DEPLOYMENT.md`, accurate troubleshooting/governance in `TROUBLESHOOTING.md` / `CONTRIBUTING.md`, and complete **677-export** reference across all 14 packages in `api-reference/API_REFERENCE.md`.

---

## 3. Meta, Inventory & Audit Files Reconciled (`docs/*.md` — 9 Files)

- Updated [`docs/PUBLIC_API_INVENTORY.md`](./docs/PUBLIC_API_INVENTORY.md), [`docs/FEATURE_INVENTORY.md`](./docs/FEATURE_INVENTORY.md), [`docs/DOCUMENTATION_COVERAGE_MATRIX.md`](./docs/DOCUMENTATION_COVERAGE_MATRIX.md), [`docs/SOURCE_CODE_AUDIT.md`](./docs/SOURCE_CODE_AUDIT.md), [`docs/DOCUMENTATION_VERIFICATION.md`](./docs/DOCUMENTATION_VERIFICATION.md), [`docs/DOCUMENTATION_INFORMATION_ARCHITECTURE.md`](./docs/DOCUMENTATION_INFORMATION_ARCHITECTURE.md), [`docs/DOCUMENTATION_SIDEBAR.md`](./docs/DOCUMENTATION_SIDEBAR.md), and [`docs/DOCUMENTATION_PAGE_PLAN.md`](./docs/DOCUMENTATION_PAGE_PLAN.md) against [`docs/verification-metrics.json`](./docs/verification-metrics.json) and [`docs/api-exports-inventory.json`](./docs/api-exports-inventory.json).
- Prepended a clear `SUPERSEDED` notice and cross-links to [`docs/FINAL_DOCUMENTATION_AUDIT.md`](./docs/FINAL_DOCUMENTATION_AUDIT.md) (and replaced non-portable backticked local machine URIs).

---

## 4. Website Application, Build, SEO & Responsive Layout Fixes (`src/` & `scripts/`)

- **Single-Source Sync & Code-Splitting**: Created [`scripts/sync-docs.mjs`](./scripts/sync-docs.mjs) emitting 30 lazy `src/shared/docs-pages/*.ts` chunks + `docs-index.ts` + `docs-loaders.ts` + `docs-data.ts` and updated `vite.config.client.ts` (`vendor-react`, `vendor-gsap`, `vendor-prism`, per-page chunks), reducing client `entry` bundle from `814.04 kB` -> **`251.82 kB`** (`62.57 kB` gzip) with zero `>500 kB` warnings.
- **UI Components & Telemetry**: Updated `routes.tsx`, `DocsPage.tsx`, `HomePage.tsx`, `RootLayout.tsx`, `DocsSearch.tsx`, `DocsSidebar.tsx`, `Navbar.tsx`, `Footer.tsx`, `OnThisPage.tsx`, `ArchitectureDiagram.tsx`, `CliAnimation.tsx`, `HeroFastTypeAnimation.tsx`, `HeroTelemetryVisual.tsx`, `FrameworkBenchmarkArena.tsx`, `FrameworkComparisonMatrix.tsx`, and `FrameworkEcosystemGrid.tsx` to align with 30 docs, accurate APIs, and Phase 10 benchmarks.
- **Responsive Layout Fixes Verified by Headless Edge**:
  - Fixed `DocsSidebar.tsx` (`w-full` compressing `<article>` to `0px` on desktop -> `w-64 xl:w-72 shrink-0` desktop width).
  - Aligned `Navbar.tsx` responsive breakpoint (`md:` -> `lg:`) consistently with `DocsLayout.tsx`, eliminating horizontal overflow on tablet viewports (`768x1024`).
- **SEO & Discovery**: Switched OpenGraph image path to existing `/assets/rovixjs-logo.svg` in `src/shared/seo.ts` and added `/robots.txt` + dynamic `/sitemap.xml` over all 30 docs in `src/server/main.ts`.

---

## 5. Verification Automation & Test Suite Upgrades (`test/`)

- Upgraded `test/validate-docs-links.mjs` to validate all relative targets, heading `#fragment` anchors across Markdown files, internal web `/docs/<slug>` routes, and zero `file:///` URIs cleanly.
- Upgraded `test/docs-verification/discovery.ts` and `runner.ts` to compile all **34** Markdown TypeScript blocks (across **28** strict compilation units) directly against installed `@rovixjs-internal/*` `.d.ts` files and validate JSON blocks.
- Extended `test/docs-verification/fixtures.ts` & `executor.ts` from 9 to **12** runtime fixture suites (**118** assertions), adding Core/HTTP lifecycle + redaction + validation, Observability + Prometheus + redaction, and CLI generators + doctor.
- Created [`test/verify-docs-audit.mjs`](./test/verify-docs-audit.mjs) implementing 6 automated gates (sync/sidebar parity, links, AST exports inventory -> `docs/api-exports-inventory.json`, live CLI `--help`, anti-stale scan, canonical `docs/verification-metrics.json`) wired into `npm run verify:docs`.
- Updated `test/test-live-integration.mjs` (dynamic `DOCS_DATA.length`, `/robots.txt`, `/sitemap.xml`), `test/test-real-browser.mjs` (`Ctrl+K` search + empty state, `/docs/{package-identity,validation,observability,api-reference}`, clipboard permissions, desktop/tablet/mobile zero-overflow checks), and cleaned temporary screenshot directories in `test-theme-switcher.mjs`, `visual-qa.mjs`, and `capture-modern-qa.mjs`.
