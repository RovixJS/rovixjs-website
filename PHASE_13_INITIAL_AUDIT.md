# Phase 13 Initial Repository Audit

**Date:** November 2026  
**Auditor:** Senior Node.js Framework Architect, TypeScript Engineer, Technical Documentation Lead, API Verification Specialist, and DX Engineer  
**Scope:** RovixJS Framework Monorepo (`../rovixjs`) and Documentation / Website Repository (`rovixjs-website`)  
**Working Branch:** `dev`  

---

## 1. Executive Summary

Phase 13 conducts a rigorous, independent technical accuracy remediation and quality assurance audit across the entire RovixJS framework documentation ecosystem.

The audit has verified both input repositories:
1. **Framework Source Repository (`../rovixjs`)**: The ultimate technical source of truth. Comprises 14 TypeScript packages, 641 total exported public/internal symbols across packages, an extensive Vitest suite (561 unit tests), and comprehensive benchmark suites in `benchmarks/results/latest.json`.
2. **Documentation & Website Repository (`rovixjs-website`)**: The primary target for remediation. Contains 25 core Markdown documentation articles in `docs/`, 7 architectural audit reports, the live SSR website (`src/`), and an automated documentation test harness (`test/docs-verification/`).

The preliminary audit confirms that while earlier phases established solid foundational architecture, multiple **critical technical inaccuracies, non-portable file links, unsupported API signatures, and overclaimed performance metrics** persist in the documentation.

---

## 2. Framework Monorepo Inventory & Technical Source of Truth

### 2.1 Workspace Configuration & Manifest Status
- Monorepo package manager: `pnpm` (workspace declared in `pnpm-workspace.yaml`).
- All 14 packages currently declare `"version": "0.0.0"` and `"private": true`.
- Package namespaces use `@rovixjs-internal/*` in package manifests (e.g., `@rovixjs-internal/core`, `@rovixjs-internal/observability`), with `create-rovixjs` declaring `"name": "create-rovixjs"`.
- **Publication Status**: No package is published to the public npm registry. All consumer references must distinguish between the current local monorepo workflow (tarball/workspace links) and the planned/preview npm workflow.

### 2.2 Package Inventory (14 Monorepo Packages)

| Directory | Package Name | Version | Private | Bin | Public Symbols | Core Responsibility |
|---|---|---|---|---|---|---|
| `cli` | `@rovixjs-internal/cli` | `0.0.0` | `true` | `rovix` | 32 | Developer CLI (`generate`, `doctor`), path traversal protection |
| `core` | `@rovixjs-internal/core` | `0.0.0` | `true` | - | 74 | Application lifecycle machine, DI container, immutable configuration, feature encapsulation |
| `create-rovixjs` | `create-rovixjs` | `0.0.0` | `true` | `create-rovixjs` | 0 (CLI only) | Project scaffolding wizard with transactional sibling staging |
| `database` | `@rovixjs-internal/database` | `0.0.0` | `true` | - | 47 | Multi-connection registry, standardized health ping protocol, secret redaction |
| `db-drizzle` | `@rovixjs-internal/db-drizzle` | `0.0.0` | `true` | - | 15 | Official Drizzle ORM adapter (PostgreSQL, MySQL, SQLite) |
| `db-mongoose` | `@rovixjs-internal/db-mongoose` | `0.0.0` | `true` | - | 25 | Official Mongoose ODM MongoDB adapter with model overwrite defense |
| `db-prisma` | `@rovixjs-internal/db-prisma` | `0.0.0` | `true` | - | 15 | Official Prisma ORM adapter with connection lifecycle hooks |
| `http` | `@rovixjs-internal/http` | `0.0.0` | `true` | - | 93 | Transport-neutral HTTP contracts, streaming body parser, RFC 7807 error hierarchy |
| `logger-pino` | `@rovixjs-internal/logger-pino` | `0.0.0` | `true` | - | 29 | Structured JSON logger with request correlation IDs and secret redaction |
| `node` | `@rovixjs-internal/node` | `0.0.0` | `true` | - | 104 | Node.js native HTTP server adapter, socket abort propagation, connection draining |
| `observability` | `@rovixjs-internal/observability` | `0.0.0` | `true` | - | 90 | W3C trace context (`traceparent`), OpenTelemetry spans, Prometheus metrics |
| `router` | `@rovixjs-internal/router` | `0.0.0` | `true` | - | 69 | Dual radix router (literal hash map + radix prefix tree), route groups, controller mapping |
| `security` | `@rovixjs-internal/security` | `0.0.0` | `true` | - | 31 | CSP nonces, CORS, CSRF, CIDR proxy trust, sliding-window rate limiting |
| `validation` | `@rovixjs-internal/validation` | `0.0.0` | `true` | - | 17 | Vendor-neutral Standard Schema v1 validation middleware (Zod, Valibot, ArkType) |

**Total Public Exported Symbols:** 641 symbols cataloged across package `index.ts` files.

---

## 3. Empirical Benchmark Verification vs Marketing Claims

Analysis of `benchmarks/results/latest.json` (executed on Node.js `v24.20.0`, Windows `x64`) reveals significant variance between empirical metrics and historical documentation statements:

| Benchmark Target | Metric in Existing Docs | Empirical Measurement (`latest.json`) | Discrepancy & Finding |
|---|---|---|---|
| **Static Route Radix Match** | `"2.0 µs"` | **Min: 2.9 µs**, **Median: 4.8 µs**, **Mean: 5.9 µs**, **p95: 10.9 µs** | Marketing claim of 2.0 µs is unsupported by latest benchmark data. 2.9 µs is the minimum observed; median is 4.8 µs. |
| **Parametric Route Match (`:id`)** | Not highlighted | **Min: 5.0 µs**, **Median: 9.3 µs**, **Mean: 9.7 µs**, **p95: 15.5 µs** | Parametric matching requires radix tree node traversal, taking ~9.3 µs median. |
| **Multi-Param Match (`:org/:team/:item`)** | Not highlighted | **Min: 5.9 µs**, **Median: 12.0 µs**, **Mean: 17.7 µs** | Deep parametric matching operates in ~12–18 µs. |
| **Catch-all Route (`*slug`)** | Not highlighted | **Min: 4.2 µs**, **Median: 73.6 µs**, **Mean: 59.8 µs** | Wildcard traversal requires subpath slicing and array joining. |
| **End-to-End HTTP Server (Static `/api/health`)** | Up to 132,400 req/s (synthetic) | **3,054.22 req/s** (median latency: 6.41 ms) | End-to-end socket throughput under realistic concurrency (20 workers) is 3,054 req/s on Windows test rig. |
| **End-to-End HTTP Server (Dynamic `/api/users/:id`)** | Not highlighted | **2,636.71 req/s** (median latency: 7.66 ms) | Real socket HTTP performance with dynamic parameter parsing. |
| **Full Request Lifecycle (POST + JSON + MW)** | Not highlighted | **2,597.84 req/s** (median latency: 7.60 ms) | Complete pipeline execution over live HTTP sockets. |
| **DI Singleton Resolution** | `"Zero Overhead"` | **Min: 0.0 µs**, **Median: 0.1 µs**, **Mean: 0.1 µs** | Sub-microsecond (< 100 ns) map lookup confirms true near-zero overhead. |
| **Security Combined Preset** | Not highlighted | **Min: 2.4 µs**, **Median: 3.8 µs**, **Mean: 4.4 µs** | Full security suite adds under 4 µs overhead per dispatch. |

**Audit Directive**: All documentation must eliminate the unqualified "2.0 µs" marketing claim and replace it with empirical ranges: sub-5 µs static route lookup (min 2.9 µs, median 4.8 µs) and clearly distinguish between isolated router microbenchmarks and full TCP/HTTP socket throughput.

---

## 4. Documentation Discrepancies & Inaccuracies Identified

### 4.1 Observability & Metrics API Signature Mismatch
In `docs/observability/OBSERVABILITY_METRICS.md`:
- Counters and Histograms were documented using an unsupported single-options-object signature:
  ```typescript
  // INCORRECT DOCUMENTED CALL
  metrics.createCounter({ name: "http_requests_total", help: "...", labelNames: [...] });
  ```
- **Real Framework Signature (`packages/observability/src/metrics.ts`)**:
  ```typescript
  createCounter(name: string, options?: MetricOptions): Counter
  createGauge(name: string, options?: MetricOptions): Gauge
  createHistogram(name: string, options?: HistogramOptions): Histogram
  ```
  Where `MetricOptions` has `{ description?: string; unit?: string }`, and `HistogramOptions` has `{ boundaries?: readonly number[] }` (not `buckets`!).
- Calling `.add()` and `.record()` was documented with outdated label dictionaries instead of `MetricAttributes: Readonly<Record<string, string | number | boolean>>`.

### 4.2 Distributed Tracing Status Code Error
In `docs/observability/OBSERVABILITY_METRICS.md`:
- Spans were set with string status codes:
  ```typescript
  // INCORRECT DOCUMENTED CALL
  span.setStatus({ code: "OK" });
  span.setStatus({ code: "ERROR", message: err.message });
  ```
- **Real Framework Contract (`packages/observability/src/contracts.ts`)**:
  `SpanStatusCode` is an object constant of numeric values:
  ```typescript
  export const SpanStatusCode = { UNSET: 0, OK: 1, ERROR: 2 } as const;
  export type SpanStatusCode = (typeof SpanStatusCode)[keyof typeof SpanStatusCode];
  ```
  The correct API requires importing and passing `SpanStatusCode.OK` or `SpanStatusCode.ERROR`.

### 4.3 Documentation Link Portability Failure
- 65 links across all 25 articles use absolute Windows developer paths:
  `file:///C:/Users/TONMOY/Documents/rovixjs-website/docs/...`
- These links completely break for any developer outside the author's local workstation.
- All must be converted to portable relative Markdown links or valid website routes.

### 4.4 Missing Standalone Learning Guides
- Practical production guides for Authentication Guards, Query Parameter Pagination, and Database Error Translation were referenced in Phase 12 reports but never authored as standalone Markdown tutorial articles in `docs/tutorials/`.

### 4.5 Stale Temporary Artifacts
- `docs/_temp_public_api_catalog.json` (115 KB) and `docs/_temp_raw_exports.json` (117 KB) remain present in the documentation folder and must be purged.

---

## 5. Audit Conclusion & Remediation Roadmap

The documentation suite has strong structural foundations, but requires systematic remediation across 11 key operational phases. Documentation modification will proceed strictly following the `PHASE_13_ISSUE_REGISTER.md` action plan.
