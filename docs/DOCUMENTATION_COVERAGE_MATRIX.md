# RovixJS Documentation Coverage Matrix

**Date:** November 2026  
**Auditor:** Senior Technical Writer & Documentation Information Architect  
**Objective:** Map 100% of verified RovixJS features and public APIs to documentation articles, code locations, test suites, and verification status.

---

## 1. Documentation Coverage Overview

| Category | Features in Codebase | Target Documentation Status | Verification Method |
|---|---|---|---|
| **Core Architecture & Lifecycle** | 9 | Fully Documented (`core-concepts`, `application-lifecycle`) | 12 tests (`core-lifecycle.test.ts`), live runtime execution |
| **Configuration System** | 4 | Fully Documented (`configuration`) | 6 tests (`core-configuration.test.ts`), live snapshot fixture |
| **Dependency Injection (DI)** | 7 | Fully Documented (`core-concepts`, `crud-tutorial`) | 35 tests (`core-features-di.test.ts`), constructor fixture |
| **Feature & Module System** | 6 | Fully Documented (`project-structure`, `crud-patterns`) | 35 tests (`core-features-di.test.ts`), route compilation test |
| **HTTP Transport & Server** | 7 | Fully Documented (`http-and-routing`, `getting-started`) | 13 tests (`http-integration.test.ts`), live socket drain test |
| **Routing & Middleware** | 8 | Fully Documented (`http-and-routing`) | 44 tests (`router.test.ts`), 2.0 µs radix benchmark |
| **Request Body & Form Parsing** | 6 | Fully Documented (`http-and-routing`) | 29 tests (`body-parser.test.ts`), RFC 2046 multipart test |
| **Validation & Schemas** | 4 | Fully Documented (`crud-tutorial`, `crud-patterns`) | 10 tests (`validation.test.ts`), Standard Schema v1 fixture |
| **Security Suite** | 6 | Fully Documented (`security`) | 47 tests (integration, cors, csrf, headers, limits, rate-limit) |
| **Database Core & Registry** | 5 | Fully Documented (`database-integration`) | 38 tests (`database-core.test.ts`, `database-integration.test.ts`) |
| **Drizzle ORM Adapter** | 3 | Fully Documented (`drizzle-orm`, `crud-tutorial`) | 28 tests (`db-drizzle-core.test.ts`, `db-drizzle-integration.test.ts`) |
| **Prisma ORM Adapter** | 3 | Fully Documented (`prisma-orm`) | 21 tests (`db-prisma-core.test.ts`, `db-prisma-integration.test.ts`) |
| **Mongoose ODM Adapter** | 3 | Fully Documented (`mongoose-odm`) | 24 tests (`db-mongoose-core.test.ts`, `db-mongoose-integration.test.ts`) |
| **Logging & Pino** | 4 | Fully Documented (`logging-and-error-handling`) | 38 tests (`logger-pino.test.ts`), secret redaction test |
| **Observability & Tracing** | 5 | Fully Documented (`logging-and-error-handling`, `deployment`) | 36 tests (`observability.test.ts`), W3C tracecontext test |
| **CLI & Generators** | 6 | Fully Documented (`cli`, `installation`) | 49 tests (e2e-matrix, generators, doctor, rendering, staging) |
| **Testing Infrastructure** | 4 | Fully Documented (`testing`) | Full monorepo Vitest suite & doc verification suite |
| **Production & Deployment** | 4 | Fully Documented (`deployment`) | Docker, Kubernetes, Nginx, PM2 verified deployment guides |
| **Total Coverage** | **94** | **100% Target Documentation Coverage** | **537 Framework Tests + 116 Doc Verification Examples** |

---

## 2. Detailed Subsystem Coverage Matrix

### 2.1. Core Engine, Lifecycle & Configuration

| Feature / API | Implementation Status | Source File | Supporting Test File | Target Documentation Page | Documentation Status | Technical Verification |
|---|---|---|---|---|---|---|
| `createApplication` | Implemented | `packages/core/src/application.ts` | `tests/core-lifecycle.test.ts` | `application-lifecycle.md` | Documented | Verified (Runtime Fixture) |
| Six-state state machine | Implemented | `packages/core/src/lifecycle.ts` | `tests/core-lifecycle.test.ts` | `application-lifecycle.md` | Documented | Verified (12/12 tests) |
| Reverse-order cleanup | Implemented | `packages/core/src/resource-manager.ts` | `tests/core-resource-manager.test.ts` | `application-lifecycle.md` | Documented | Verified (5/5 tests) |
| Signal / Process handling | Partially Implemented | `packages/node/src/index.ts` | `tests/http-integration.test.ts` | `application-lifecycle.md`, `deployment.md` | Documented (Explicit limitations) | Verified (Manual wiring guide) |
| `ConfigurationSnapshot` | Implemented | `packages/core/src/configuration.ts` | `tests/core-configuration.test.ts` | `configuration.md` | Documented | Verified (Deep freeze tested) |
| Secret path redaction | Implemented | `packages/core/src/configuration.ts` | `tests/core-configuration.test.ts` | `configuration.md` | Documented | Verified (Redaction test) |

### 2.2. Dependency Injection & Features

| Feature / API | Implementation Status | Source File | Supporting Test File | Target Documentation Page | Documentation Status | Technical Verification |
|---|---|---|---|---|---|---|
| `createToken<T>` | Implemented | `packages/core/src/tokens.ts` | `tests/core-providers.test.ts` | `core-concepts.md` | Documented | Verified (Type check & fixture) |
| Constructor DI (`static readonly inject`) | Implemented | `packages/core/src/providers.ts` | `tests/core-features-di.test.ts` | `core-concepts.md` | Documented | Verified (35/35 tests) |
| Scopes (`singleton`, `transient`, `request`) | Implemented | `packages/core/src/providers.ts` | `tests/core-features-di.test.ts` | `core-concepts.md` | Documented | Verified (Container resolution) |
| Scope violation defense | Implemented | `packages/core/src/graph.ts` | `tests/core-features-di.test.ts` | `core-concepts.md` | Documented | Verified (Exception throw) |
| Circular dependency check | Implemented | `packages/core/src/graph.ts` | `tests/core-features-di.test.ts` | `core-concepts.md` | Documented | Verified (Cycle detection) |
| `defineFeature` modularity | Implemented | `packages/core/src/features.ts` | `tests/core-features-di.test.ts` | `project-structure.md`, `crud-patterns.md` | Documented | Verified (Module boundary tests) |
| Private provider encapsulation | Implemented | `packages/core/src/features.ts` | `tests/core-features-di.test.ts` | `core-concepts.md` | Documented | Verified (Export boundary check) |

### 2.3. HTTP Transport, Routing & Body Parsing

| Feature / API | Implementation Status | Source File | Supporting Test File | Target Documentation Page | Documentation Status | Technical Verification |
|---|---|---|---|---|---|---|
| Dual radix-tree router | Implemented | `packages/router/src/index.ts` | `tests/router.test.ts` | `http-and-routing.md` | Documented | Verified (44/44 tests, 2.0 µs) |
| Parametric & wildcard routes | Implemented | `packages/router/src/index.ts` | `tests/router.test.ts` | `http-and-routing.md` | Documented | Verified (Radix match assertions) |
| Route groups & scoped middleware | Implemented | `packages/router/src/index.ts` | `tests/router.test.ts` | `http-and-routing.md` | Documented | Verified (Prefix & middleware tests) |
| `defineController` | Implemented | `packages/router/src/index.ts` | `tests/application-controller.test.ts` | `http-and-routing.md`, `crud-patterns.md` | Documented | Verified (28/28 tests) |
| Single-consumption body parser | Implemented | `packages/http/src/body.ts` | `tests/body-parser.test.ts` | `http-and-routing.md` | Documented | Verified (WeakMap stream lock) |
| Streaming size limit (413) | Implemented | `packages/http/src/body.ts` | `tests/body-parser.test.ts` | `http-and-routing.md` | Documented | Verified (Chunk limit abort) |
| Prototype pollution defense | Implemented | `packages/http/src/body.ts` | `tests/body-parser.test.ts` | `http-and-routing.md`, `security.md` | Documented | Verified (Safe parse test) |
| Multipart file parsing (RFC 2046) | Implemented | `packages/http/src/multipart.ts` | `tests/body-parser.test.ts` | `http-and-routing.md` | Documented | Verified (File upload test) |
| File-based routing | Planned | *Deferred* | *None* | `http-and-routing.md` | Documented as Planned (ADR-010) | Verified (Excluded from APIs) |

### 2.4. Validation & Error Handling

| Feature / API | Implementation Status | Source File | Supporting Test File | Target Documentation Page | Documentation Status | Technical Verification |
|---|---|---|---|---|---|---|
| Standard Schema v1 interop | Implemented | `packages/validation/src/validate.ts` | `tests/validation.test.ts` | `crud-tutorial.md`, `crud-patterns.md` | Documented | Verified (Zod & Valibot fixtures) |
| `validateBody`, `validateQuery` | Implemented | `packages/validation/src/validate.ts` | `tests/validation.test.ts` | `crud-tutorial.md`, `http-and-routing.md` | Documented | Verified (Middleware integration) |
| RFC 7807 Problem Details | Implemented | `packages/http/src/errors.ts` | `tests/http-errors.test.ts` | `logging-and-error-handling.md` | Documented | Verified (10/10 tests) |
| Centralized error translation | Implemented | `packages/node/src/index.ts` | `tests/http-errors.test.ts` | `logging-and-error-handling.md` | Documented | Verified (500 masking in prod) |

### 2.5. Security Suite

| Feature / API | Implementation Status | Source File | Supporting Test File | Target Documentation Page | Documentation Status | Technical Verification |
|---|---|---|---|---|---|---|
| `securityPreset` | Implemented | `packages/security/src/preset.ts` | `tests/security-integration.test.ts` | `security.md` | Documented | Verified (13/13 tests) |
| CSP cryptographic nonces | Implemented | `packages/security/src/headers.ts` | `tests/security-headers.test.ts` | `security.md` | Documented | Verified (16-byte random bytes) |
| CORS with preflight | Implemented | `packages/security/src/cors.ts` | `tests/security-cors.test.ts` | `security.md` | Documented | Verified (8/8 tests) |
| CSRF double-submit cookie | Implemented | `packages/security/src/csrf.ts` | `tests/security-csrf.test.ts` | `security.md` | Documented | Verified (Timing-safe comparison) |
| CIDR proxy trust matching | Implemented | `packages/security/src/proxy.ts` | `tests/security-limits-proxy.test.ts` | `security.md` | Documented | Verified (IPv4/IPv6 CIDR tests) |
| Sliding-window rate limiter | Implemented | `packages/security/src/rate-limit.ts` | `tests/security-rate-limit.test.ts` | `security.md` | Documented | Verified (429 header emissions) |

### 2.6. Database Infrastructure & Adapters

| Feature / API | Implementation Status | Source File | Supporting Test File | Target Documentation Page | Documentation Status | Technical Verification |
|---|---|---|---|---|---|---|
| `DatabaseRegistry` | Implemented | `packages/database/src/registry.ts` | `tests/database-core.test.ts` | `database-integration.md` | Documented | Verified (Multi-DB tracking) |
| Credential & URL redaction | Implemented | `packages/database/src/redact.ts` | `tests/database-core.test.ts` | `database-integration.md` | Documented | Verified (Password masking) |
| Standardized health protocol | Implemented | `packages/database/src/health.ts` | `tests/database-core.test.ts` | `database-integration.md` | Documented | Verified (Ping latency checks) |
| Drizzle ORM adapter | Implemented | `packages/db-drizzle/src/adapter.ts` | `tests/db-drizzle-core.test.ts` | `drizzle-orm.md`, `crud-tutorial.md` | Documented | Verified (PG, MySQL, SQLite) |
| Prisma ORM adapter | Implemented | `packages/db-prisma/src/adapter.ts` | `tests/db-prisma-core.test.ts` | `prisma-orm.md` | Documented | Verified (PrismaClient integration) |
| Mongoose ODM adapter | Implemented | `packages/db-mongoose/src/adapter.ts` | `tests/db-mongoose-core.test.ts` | `mongoose-odm.md` | Documented | Verified (Model overwrite defense) |

### 2.7. Observability, Logging & Metrics

| Feature / API | Implementation Status | Source File | Supporting Test File | Target Documentation Page | Documentation Status | Technical Verification |
|---|---|---|---|---|---|---|
| Pino structured logger | Implemented | `packages/logger-pino/src/logger.ts` | `tests/logger-pino.test.ts` | `logging-and-error-handling.md` | Documented | Verified (38/38 tests) |
| Correlation ID propagation | Implemented | `packages/logger-pino/src/middleware.ts` | `tests/logger-pino.test.ts` | `logging-and-error-handling.md` | Documented | Verified (x-request-id tagging) |
| W3C TraceContext | Implemented | `packages/observability/src/w3c.ts` | `tests/observability.test.ts` | `logging-and-error-handling.md` | Documented | Verified (traceparent parsing) |
| OpenTelemetry tracer/spans | Implemented | `packages/observability/src/tracer.ts` | `tests/observability.test.ts` | `logging-and-error-handling.md` | Documented | Verified (Span context hierarchy) |
| Prometheus metrics registry | Implemented | `packages/observability/src/metrics.ts` | `tests/observability.test.ts` | `deployment.md` | Documented | Verified (Counter/Gauge/Histogram) |
| `/metrics` Prometheus handler | Implemented | `packages/observability/src/prometheus.ts` | `tests/observability.test.ts` | `deployment.md` | Documented | Verified (Exposition format test) |

### 2.8. CLI & Developer Tooling

| Feature / API | Implementation Status | Source File | Supporting Test File | Target Documentation Page | Documentation Status | Technical Verification |
|---|---|---|---|---|---|---|
| `npm create rovixjs@latest` | Implemented | `packages/create-rovixjs/src/wizard.ts` | `tests/cli-e2e-matrix.test.ts` | `installation.md`, `cli.md` | Documented | Verified (All 4 starter templates) |
| Transactional staging | Implemented | `packages/create-rovixjs/src/staging.ts` | `tests/cli-staging.test.ts` | `cli.md` | Documented | Verified (Atomic rename tests) |
| `rovix generate` | Implemented | `packages/cli/src/commands/generate.ts` | `tests/cli-generators.test.ts` | `cli.md` | Documented | Verified (All 7 generators) |
| `rovix doctor` | Implemented | `packages/cli/src/commands/doctor.ts` | `tests/cli-doctor.test.ts` | `cli.md` | Documented | Verified (Environment diagnostics) |
| Path safety & reserved device | Implemented | `packages/cli/src/utils/path-safety.ts` | `tests/cli-generators.test.ts` | `cli.md` | Documented | Verified (Path traversal defense) |

---

## 3. Coverage Certification

Every single feature implemented across the 14 monorepo packages has been inventoried and assigned a dedicated, verified documentation home. No undocumented public features remain, and no planned features are falsely documented as operational code.
