# Phase 13 Issue Register

**Date:** November 2026  
**Status:** Active Remediation Tracker  
**Scope:** RovixJS Documentation & Website Repository (`rovixjs-website`)  

---

## Issue Classification Matrix

| Severity | Count | Criteria |
|---|---|---|
| **Critical** | 3 | Technical errors where documented code fails typecheck/runtime, or links fail universally. |
| **High** | 5 | Inaccurate performance claims, misleading package publication status, or missing essential guides. |
| **Medium** | 4 | Incomplete API documentation, temporary files in public structure, or suboptimal pedagogical flow. |
| **Low** | 2 | Duplicate audit summaries or cosmetic inconsistencies. |
| **Total** | **14** | Complete tracked remediation backlog. |

---

## Detailed Issue Register

| ID | File | Location | Issue | Severity | Required fix |
|---|---|---|---|---|---|
| **ISS-01** | `docs/observability/OBSERVABILITY_METRICS.md` | Lines 80–100 | `createCounter`, `createGauge`, and `createHistogram` documented with unsupported options object `({ name, help, labelNames, buckets })`. | **Critical** | Rewrite using actual TypeScript signatures: `createCounter(name, options?)`, `createGauge(name, options?)`, `createHistogram(name, options?)` where options supports `description`, `unit`, and `boundaries`. Update method calls for `.add()` and `.record()` with typed `MetricAttributes`. |
| **ISS-02** | `docs/observability/OBSERVABILITY_METRICS.md` | Lines 55, 58 | `span.setStatus` documented with string literals `{ code: "OK" }` and `{ code: "ERROR" }`. | **Critical** | Import `SpanStatusCode` from `@rovixjs/observability` and pass numeric enum values: `span.setStatus({ code: SpanStatusCode.OK })` and `span.setStatus({ code: SpanStatusCode.ERROR, message: err.message })`. |
| **ISS-03** | `docs/**/*.md` (All 25 articles) | 65 locations across all articles | Documentation links contain absolute Windows workstation URLs (`file:///C:/Users/TONMOY/Documents/rovixjs-website/docs/...`), breaking portability. | **Critical** | Convert all 65 absolute local URLs to relative portable Markdown paths (`../section/ARTICLE.md`) and verify zero broken links via automated link validator. |
| **ISS-04** | `docs/getting-started/OVERVIEW.md`, `docs/getting-started/FRAMEWORK_COMPARISON.md`, `src/shared/routes.tsx` | Overview sections and stats banners | Overclaimed routing latency ("2.0 µs radix routing performance") contradicts latest empirical benchmark data (`latest.json`: min 2.9 µs, median 4.8 µs, mean 5.9 µs, p95 10.9 µs). | **High** | Update all claims to reflect empirical data: state static route resolution operates at sub-5 µs (min 2.9 µs, median 4.8 µs). Accurately separate isolated router microbenchmarks from full HTTP socket throughput (~3,054 req/s). |
| **ISS-05** | `docs/getting-started/INSTALLATION.md`, `docs/getting-started/QUICKSTART.md`, `docs/cli/CLI_AND_GENERATORS.md` | Installation sections | Instructions imply packages are publicly published on npm (`npm install @rovixjs/core`, `npm create rovixjs@latest`), whereas monorepo packages are `0.0.0` and `private: true`. | **High** | Add clear workflow taxonomy: (A) Currently Executable Local Monorepo Workflow (working with checked-out code and local tarballs), (B) Preview / Planned Workflow (future npm release commands clearly labelled as preview), and (C) Verification status. |
| **ISS-06** | `docs/tutorials/` | Directory structure | Practical learning guides for Authentication Guards, Pagination, and Database Error Translation are missing as dedicated Markdown articles in `docs/tutorials/`. | **High** | Author 3 comprehensive standalone tutorial articles: `docs/tutorials/AUTHENTICATION_GUIDE.md`, `docs/tutorials/PAGINATION_GUIDE.md`, and `docs/tutorials/DATABASE_ERROR_TRANSLATION_GUIDE.md`. Ensure full architectural explanation, prerequisites, complete runnable code, error handling, and tests. |
| **ISS-07** | `docs/api-reference/API_REFERENCE.md` | Section 11 (`@rovixjs/observability`) | Incomplete API catalog omitting `SpanStatusCode`, `SpanKind`, `SpanStatus`, `Span`, `ReadableSpan`, `Sampler`, `BatchSpanProcessor`, `SimpleSpanProcessor`, `SpanExporter`, `MetricExporter`, etc. | **High** | Expand Section 11 with complete exported contracts, signatures, parameter descriptions, return types, and code examples matching `packages/observability/src/index.ts`. |
| **ISS-08** | `docs/PUBLIC_API_INVENTORY.md` | Section 2.8 | Listed only 6 symbols for `@rovixjs/observability`, failing to reflect all 90 exported symbols. | **High** | Update the catalog to reflect all public observability symbols, types, constants, and utilities. |
| **ISS-09** | `docs/` | Root of `docs/` | Stale temporary JSON dumps `_temp_public_api_catalog.json` and `_temp_raw_exports.json` pollute public documentation folder. | **Medium** | Purge temporary JSON files from the documentation tree. Retain verified symbol counts and inventory in `PUBLIC_API_INVENTORY.md` and audit reports. |
| **ISS-10** | `docs/**/*.md` (All articles) | Structure of guides | Several articles lack beginner-friendly NestJS-style pedagogical structure (answering: What is this, Why does it exist, When should I use it, How does it work, How do I implement it, What happens internally, Common mistakes, Next steps). | **Medium** | Enhance pedagogical explanations across major concept and tutorial articles without sacrificing technical rigor. |
| **ISS-11** | `test/` | Verification suite | Automated link checking is missing from `test/test-docs-examples.mjs`, allowing non-portable file URLs to escape detection. | **Medium** | Implement automated Markdown link and anchor validator script `test/validate-docs-links.mjs` and integrate into `npm run verify:docs`. |
| **ISS-12** | `src/shared/docs-data.ts`, `src/shared/routes.tsx`, `src/shared/components/DocsSidebar.tsx` | Website UI components | Sidebar navigation and UI routes need alignment with new dedicated tutorial guides (`authentication-guide`, `pagination-guide`, `database-error-translation`). | **Medium** | Update `docs-data.ts`, `DocsSidebar.tsx`, and `routes.tsx` to include the new tutorials in the sidebar hierarchy. |
| **ISS-13** | `FINAL_DOCUMENTATION_AUDIT.md`, `docs/FINAL_DOCUMENTATION_AUDIT.md` | Root and `docs/` | Redundant duplicate files with outdated Phase 11/12 metrics. | **Low** | Synchronize and update final audit reports with verified Phase 13 metrics. |
| **ISS-14** | `docs/DOCUMENTATION_SIDEBAR.md` | Sidebar specification | Sidebar spec references 2.0 µs routing and lacks the new practical tutorial guides. | **Low** | Update sidebar specification to match verified performance metrics and comprehensive tutorial sequence. |

---

## Remediation Sequence & Approval

1. **Step 1 (Complete):** Repository audit and issue register established.
2. **Step 2:** Remediate Observability & Tracing APIs in `docs/observability/OBSERVABILITY_METRICS.md` and `docs-data.ts`.
3. **Step 3:** Correct package installation instructions across all articles.
4. **Step 4:** Correct performance and benchmark claims based on `benchmarks/results/latest.json`.
5. **Step 5:** Convert all 65 absolute `file:///` URLs to relative Markdown links and build link validation tooling.
6. **Step 6:** Author the 3 missing practical tutorial guides (`AUTHENTICATION_GUIDE.md`, `PAGINATION_GUIDE.md`, `DATABASE_ERROR_TRANSLATION_GUIDE.md`).
7. **Step 7:** Enrich beginner explanations and common pitfalls across all core concept articles.
8. **Step 8:** Expand `docs/api-reference/API_REFERENCE.md` and `docs/PUBLIC_API_INVENTORY.md`.
9. **Step 9:** Purge temporary files (`_temp_*`).
10. **Step 10:** Run automated verification tests (`npm run verify:docs`, `npm test`) and record results.
11. **Step 11:** Produce final reports and create Git commit on `dev`.
