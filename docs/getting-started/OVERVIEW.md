# Documentation Overview

**Applies To:** All 14 RovixJS packages (`@rovixjs-internal/*` / intended `@rovixjs/*`, `create-rovixjs`)  
**Audience:** Complete Beginners, Backend Engineers, Architects, Evaluators  
**Level:** Beginner to Advanced  
**Prerequisites:** Basic TypeScript & Node.js HTTP familiarity  
**Related Guides:** [Installation & Setup](./INSTALLATION.md), [Getting Started](./QUICKSTART.md), [Package Identity & Status](./PACKAGE_IDENTITY.md)

---

## 1. What Is RovixJS?

RovixJS is an independent, performance-oriented Node.js backend framework written in strict TypeScript with pure ECMAScript Modules (`ESM`, `NodeNext`). Every guide follows a structured developer learning model:

**Learn → Understand → Explore API → Practice → Build → Verify**

RovixJS is intentionally **not**:

- A NestJS clone requiring `@Injectable()` decorators or `reflect-metadata`.
- A Fastify or Express wrapper with renamed methods.
- A framework that forces you through synthetic ORM query abstractions.

### Core Identity & Design Priorities

According to the canonical architecture specification (`ROVIXJS_MASTER_SPEC.md` and `AGENTS.md`), RovixJS prioritizes engineering trade-offs in strict order:

$$\text{Performance} > \text{Security} > \text{Developer Experience} > \text{Scalability} > \text{Maintainability} > \text{Reliability}$$

Every architectural choice reflects these priorities:

- **Function-First Hybrid Programming**: Write concise functional route handlers (`(ctx) => ctx.json(...)`) and feature context slices, or use plain TypeScript classes with constructor injection — both compile onto the exact same precomputed DI graph.
- **Explicit Constructor DI Without Reflection**: Declare dependencies with `static readonly inject = [TOKEN] as const` or `defineProvider({ provide, useClass, inject })`. Invalid cycles, missing metadata, or scope violations fail fast at startup before accepting HTTP traffic.
- **Transport-Neutral HTTP Contracts**: `@rovixjs-internal/core`, `@rovixjs-internal/http`, and `@rovixjs-internal/router` contain zero Node.js socket code or external runtime dependencies; `@rovixjs-internal/node` bridges Node's built-in `node:http` server cleanly into Core's resource manager.
- **Strong Defensive Defaults**: Streaming body limits (`PayloadTooLargeError`), prototype-pollution guards (`Object.create(null)`), RFC 7807 Problem Details formatting, CIDR proxy-trust validation, timing-safe CSRF, and secret redaction.

---

## 2. Publication Status Notice

> [!NOTE]
> **Workspace Package Naming & Preview Status**: All 14 workspace packages are currently `"version": "0.0.0"` with `"private": true` under the `@rovixjs-internal/*` scope (plus unscoped `create-rovixjs`). Runnable examples on this website use `@rovixjs-internal/*` directly so every TypeScript module compiles and executes cleanly against the workspace tarballs, matching the default `create-rovixjs` scaffold scope. Public `@rovixjs/*` npm publishing is planned, not yet live — see [Package Identity & Status](./PACKAGE_IDENTITY.md).

---

## 3. Where Should I Start?

| If you want to... | Start here |
| :--- | :--- |
| Run your first RovixJS HTTP server in 5 minutes | [Getting Started](./QUICKSTART.md) |
| Scaffold a new project locally with `create-rovixjs` | [Installation & Setup](./INSTALLATION.md) and [CLI & Generators](../cli/CLI_AND_GENERATORS.md) |
| Understand HTTP responses, query parsing, and Problem Details | [HTTP Contracts & Error Handling](../http-routing/HTTP_AND_ERROR_HANDLING.md) |
| Understand routes, params, controllers, and middleware | [HTTP & Routing](../http-routing/HTTP_AND_ROUTING.md) |
| Organize features with Dependency Injection and Scopes | [Core Concepts (DI & Features)](../core-concepts/DEPENDENCY_INJECTION.md) |
| Build validated, security-hardened JSON APIs | [Validation](../validation/VALIDATION.md) and [Security Suite](../security/SECURITY.md) |
| Connect Drizzle, Prisma, or Mongoose cleanly | [Database Integration](../database/DATABASE_INTEGRATION.md) |
| Look up every exported symbol across all 14 packages | [API Reference](../api-reference/API_REFERENCE.md) |

---

## 4. Verified Package Ecosystem (14 Implemented Packages)

| Package (`@rovixjs-internal/*`) | Role | Key Exported Primitives |
| :--- | :--- | :--- |
| `core` | Lifecycle, DI, config, features, errors | `createApplication`, `defineFeature`, `defineProvider`, `createToken`, `createConfigurationSnapshot` |
| `http` | Transport-neutral HTTP, body parsing, RFC 7807 errors | `composeMiddleware`, `createHttpErrorHandler`, `jsonResponse`, `readJsonBody`, `HttpError` hierarchy |
| `router` | Method-specific radix router, controllers, `HandlerContext` | `createRouter`, `defineController`, `registerController`, `DefaultHandlerContext` |
| `node` | Native `node:http` server & `createNodeHttpApplication` | `createNodeHttpServer`, `createNodeHttpApplication`, `createApplication`, router/http re-exports |
| `security` | Headers, CORS, CSRF, rate limit, proxy trust, body helpers | `securityHeaders`, `cors`, `csrf`, `rateLimit`, `compileProxyTrust`, `securityPreset`, `requestTimeout` |
| `validation` | Standard Schema v1 & validator middleware | `createValidationMiddleware`, `validateRequest`, `getValidatedData`, `compileValidator`, `ValidationError` |
| `database` | Shared adapter/connection contracts, registry, health checks | `DatabaseRegistry`, `createDatabaseHealthChecker`, `createDatabaseFeature`, `redactDatabaseUrl` |
| `db-drizzle` | Drizzle ORM lifecycle adapter & DI tokens | `createDrizzleAdapter`, `createDrizzleFeature`, `getDrizzleToken`, `getDrizzleClient` |
| `db-prisma` | Prisma Client lifecycle adapter & DI tokens | `createPrismaAdapter`, `createPrismaFeature`, `getPrismaToken`, `getPrismaClient` |
| `db-mongoose` | Mongoose connection & model adapter & tokens | `createMongooseAdapter`, `createMongooseFeature`, `getMongooseToken`, `getMongooseModel` |
| `logger-pino` | Pino wrapper, redaction, serializers, request logger | `createLogger`, `requestLogger`, `createLoggingFeature`, `LOGGER_TOKEN`, `REQUEST_LOGGER_TOKEN` |
| `observability` | W3C trace context, spans, Prometheus metrics, middleware | `observability`, `createObservabilityManager`, `createObservabilityFeature`, `formatPrometheus` |
| `cli` | Local `rovix` code generator & project diagnostics | `runCli`, 8 generators (`route`, `controller`, `service`, `repository`, `middleware`, `guard`, `validator`, `feature`), `doctor` |
| `create-rovixjs` | Interactive & flag/plan-driven project initializer | `runCli`, `generateProject`, `compileProjectPlan`, transactional staging |

---

## 5. Observed Benchmark Evidence (`benchmarks/results/optimized.json`)

The committed Phase 10 benchmark artifact (`benchmarks/results/optimized.json`, recorded on Node.js on Windows x64, 20 connections, 1,500 ms per HTTP test after 500 ms warmup) measures isolated microbenchmarks separately from live local TCP HTTP runs:

- **Live Local TCP HTTP (`http` & `lifecycle` suites)**:
  - Native `node:http`: `3,263.14 req/s`, `6.09 ms` mean latency (`8.41 ms` p95).
  - RovixJS Static GET (`/api/health`): `4,141.24 req/s`, `4.81 ms` mean latency (`7.55 ms` p95).
  - RovixJS Dynamic GET (`/api/users/:id?page=1`): `3,935.93 req/s`, `5.06 ms` mean latency (`8.17 ms` p95).
  - Full POST Request Lifecycle (params + query + middleware + JSON body): `3,130.39 req/s`, `6.36 ms` mean latency (`9.92 ms` p95).
- **Isolated In-Memory Microbenchmarks (excluding socket/TCP I/O)**:
  - Static route match: `457,966.18 ops/s`, `2.0 µs` (`0.002 ms`) mean.
  - Single-param route match: `222,266.16 ops/s`, `4.3 µs` (`0.0043 ms`) mean.
  - Multi-param route match: `309,177.86 ops/s`, `3.1 µs` (`0.0031 ms`) mean.
  - Singleton DI token resolution: `3,365,169.97 ops/s`, `0.1 µs` (`0.0001 ms`) mean.
  - Class controller dispatch (DI resolved): `1,468,360.71 ops/s`, `0.5 µs` (`0.0005 ms`) mean.

No external framework (`Express`, `Fastify`, `Hono`, `NestJS`) raw benchmark dataset is committed or claimed here.

---

## 6. Seven Structured Learning Paths

### Path 1 — Getting Started

1. **[Package Identity & Status](./PACKAGE_IDENTITY.md)** — Understand private workspace packages vs intended public npm scope.
2. **[Installation & Setup](./INSTALLATION.md)** — Verify Node.js prerequisites and scaffold locally with `create-rovixjs`.
3. **[Getting Started](./QUICKSTART.md)** — Build your first endpoints and complete the **Greeting and Health API** mini-project.
4. **[Project Structure](./PROJECT_STRUCTURE.md)** — Feature-oriented directory topology for minimal and database apps.
5. **[Framework Comparison](./FRAMEWORK_COMPARISON.md)** — Architectural comparison and mental-model shifts from Express, Fastify, or NestJS.

### Path 2 — Core Concepts

1. **[Application Lifecycle](../core-concepts/APPLICATION_LIFECYCLE.md)** — 6-state Core `ApplicationState`, 6-state `HttpServerState`, startup rollback, and **Worker & Graceful Drain Service**.
2. **[Configuration Management](../core-concepts/CONFIGURATION.md)** — `createConfigurationSnapshot`, immutable deep freezes, and **Secret-Safe Service Configuration Pipeline**.
3. **[Core Concepts (DI & Features)](../core-concepts/DEPENDENCY_INJECTION.md)** — Tokens, `defineProvider`, scopes, `defineFeature`, overrides, and **Notification & Billing Feature Suite**.

### Path 3 — HTTP, Routing, Validation & Security

1. **[HTTP Contracts & Error Handling](../http-routing/HTTP_AND_ERROR_HANDLING.md)** — Response builders, query parsing, `HttpError` hierarchy, RFC 7807 Problem Details, and **Account Problem-Details API**.
2. **[HTTP & Routing](../http-routing/HTTP_AND_ROUTING.md)** — Dual radix tries, `RouteContext`, `defineController`, `composeMiddleware`, and **Product Catalog REST API**.
3. **[Request Body Parsing](../http-routing/REQUEST_BODY_PARSING.md)** — Streaming parsers, size limits, multipart uploads, and **Upload & Webhook Intake Endpoint**.
4. **[Validation & Standard Schema](../validation/VALIDATION.md)** — Standard Schema v1 (`~standard`) & custom validators, `WeakMap` storage, and **Validated Registration API**.
5. **[Security Suite](../security/SECURITY.md)** — Trust boundaries, security headers, CORS, CSRF, CIDR proxy trust, rate limiting, and **Hardened Public Gateway API**.

### Path 4 — Database Integration

1. **[Database Integration](../database/DATABASE_INTEGRATION.md)** — `ADR-017` native-client architecture, `DatabaseRegistry`, health checks, mock adapter, and **Persistent Notes Feature**.
2. **ORM/ODM Guides**: [Drizzle ORM](../database/DRIZZLE_ORM.md), [Prisma ORM](../database/PRISMA_ORM.md), and [Mongoose ODM](../database/MONGOOSE_ODM.md).

### Path 5 — Observability & Logging

1. **[Logging & Error Correlation](../observability/LOGGING_AND_ERRORS.md)** — `@rovixjs-internal/logger-pino`, secret redaction, request loggers, and `X-Request-Id`.
2. **[Observability, Tracing & Metrics](../observability/OBSERVABILITY_METRICS.md)** — W3C `traceparent`, `AsyncLocalStorage` spans, Prometheus exposition, and **Monitored Order Checkout API**.

### Path 6 — CLI & Practical Tutorials

1. **[CLI & Generators](../cli/CLI_AND_GENERATORS.md)** — Complete options, 8 generators, `rovix doctor`, generated file trees, and 5 step-by-step CLI tutorials.
2. **Production Patterns & Tutorials**: [Users CRUD Tutorial](../tutorials/CRUD_TUTORIAL.md), [CRUD Patterns](../tutorials/CRUD_PATTERNS.md), [Authentication & Guards](../tutorials/AUTHENTICATION_GUIDE.md), [Pagination & Filtering](../tutorials/PAGINATION_GUIDE.md), [Database Error Translation](../tutorials/DATABASE_ERROR_TRANSLATION_GUIDE.md).

### Path 7 — Operations & API Reference

1. **[Testing Guide](../operations/TESTING.md)**, **[Production Deployment](../operations/DEPLOYMENT.md)**, **[Troubleshooting Guide](../operations/TROUBLESHOOTING.md)**, **[Contributing & Architecture](../operations/CONTRIBUTING.md)**, and **[API Reference](../api-reference/API_REFERENCE.md)**.
