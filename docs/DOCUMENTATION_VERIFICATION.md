# RovixJS Documentation Verification Suite Specification

**Canonical Metrics Output:** [`./verification-metrics.json`](./verification-metrics.json)  
**AST Inventory Output:** [`./api-exports-inventory.json`](./api-exports-inventory.json)  
**Examples Summary Output:** [`./examples-verification-summary.json`](./examples-verification-summary.json)

---

## 1. Automated Verification Pipeline (`npm run verify:docs`)

Running `npm run verify:docs` executes four deterministic quality gates in order:

1. **`node scripts/sync-docs.mjs`**
   - Parses all **31** Markdown documentation files listed in `DOCS_MANIFEST`, generates per-page code-split modules (`src/shared/docs-pages/*.ts`), rebuilds the weighted symbol + full-text search index and navigation summary (`src/shared/docs-index.ts`), and writes lazy loaders (`src/shared/docs-loaders.ts`) plus SSR bundle aggregation (`src/shared/docs-data.ts`).
2. **`node test/validate-docs-links.mjs`**
   - Audits all **45** Markdown files across `docs/`.
   - Validates every relative Markdown link target AND `#heading-slug` fragment anchor across guides and meta docs.
   - Verifies zero local file-scheme (`file://...`) URIs exist anywhere outside fenced code blocks.
   - Checks internal `/docs/<slug>` references across UI components (`Navbar`, `Footer`, `FrameworkEcosystemGrid`, `HomePage`) and `docs-index.ts`.
3. **`node test/test-docs-examples.mjs`**
   - **`test/docs-verification/discovery.ts`**: Discovers all fenced code blocks directly from the `31` `DOCS_MANIFEST` Markdown files (recursing into collapsible `<details>` exercise solutions as well — `184` total blocks: `115` compile-verified TypeScript blocks, `9` CLI command blocks, `60` classified JSON/YAML/Bash/Nginx/Env/text/peer-optional blocks).
   - **`test/docs-verification/runner.ts` + `compiler.ts`**: Compiles all `115` TypeScript snippets (grouping multi-file mini-projects per chapter using explicit `**File:**` paths) across `29` strict compilation units against real packed `@rovixjs-internal/*` `.d.ts` files with `strict: true` and `ModuleResolutionKind.NodeNext`. JSON blocks are validated with `JSON.parse()`.
   - **`test/docs-verification/executor.ts` + `fixtures.ts`**: Runs all **12** live runtime fixture suites (**118** assertions total) against real HTTP listeners (`port: 0`), Core/Node lifecycles, DI containers, validation middleware, security middleware, database adapters, observability Prometheus exposition, and CLI tooling (`create-rovixjs` + `@rovixjs-internal/cli`).
4. **`node test/verify-docs-audit.mjs`**
   - **Gate 1 (Sync & Sidebar Parity)**: Confirms `docs/**/*.md`, `src/shared/docs-index.ts`, `src/shared/docs-pages/*.ts`, `DocsSidebar.tsx`, and `routes.tsx` are 100% synchronized with zero drift.
   - **Gate 2 (Links)**: Asserts zero broken links, zero broken anchors, zero local file-scheme URIs.
   - **Gate 3 (AST Exports)**: Extracts all `677` exports across all `14` packages (`node_modules/@rovixjs-internal/*` + `node_modules/create-rovixjs`) using the TypeScript Compiler AST.
   - **Gate 4 (CLI Help Parity)**: Executes live `--help` on `create-rovixjs`, `rovix`, `rovix generate`, and `rovix doctor`.
   - **Gate 5 (Anti-Stale-Claim Scan)**: Rejects unflagged legacy invented symbols (`app.start()`, `app.state === "running"`, `defineClassProvider`, `validateBody`, `CircularDependencyError`, `toRedactedJSON`, `DRIZZLE_TOKEN`, `PRISMA_TOKEN`, `MONGOOSE_TOKEN`) and fabricated benchmarks (`132,400`, `sub-microsecond`).
   - **Gate 6 (Metrics Reconciliation)**: Writes [`./verification-metrics.json`](./verification-metrics.json).

---

## 2. Website & Framework Verification Suites

| Suite | Scope | Command |
| :--- | :--- | :--- |
| Website Full Test Runner | Security unit, Request/Response bridge, JSDOM React 19 Hydration, Live HTTP SSR + SEO, Real Edge Chromium SPA/Search/Responsive, Theme Switcher, Docs Examples | `npm test` (`rovixjs-website`) |
| Starter CLI Smoke Verification | Non-interactive scaffolding (`minimal` + `drizzle` PostgreSQL), `tsc --noEmit`, `tsc` build, ephemeral HTTP boot & clean shutdown | Verified via `create-rovixjs` |
| Framework Monorepo Validation | Workspace ESLint, TypeScript `tsc -b`, package builds, Vitest (`39` files / `561` tests), ESM consumer, packed tarball validation, workspace check | `pnpm run lint`, `typecheck`, `build`, `test`, `validate:packages`, `validate:workspace` (`../rovixjs`) |
