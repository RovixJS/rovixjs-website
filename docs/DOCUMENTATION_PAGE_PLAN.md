# RovixJS Documentation Page Plan

**Document:** Canonical Documentation Page Specification  
**Framework Version:** `0.0.0` Monorepo Baseline  
**Total Planned Pages:** 25 Comprehensive Articles  

---

## Page Plan Index

| # | Page Title | Slug | Target Audience | Verification Status |
|---|---|---|---|---|
| 1 | Documentation Overview | `overview` | All developers | Verified (Phase 11 Suite) |
| 2 | Architecture Philosophy & Comparison | `framework-comparison` | Architects & Seniors | Verified (Architecture Specs) |
| 3 | Quickstart Guide | `getting-started` | Beginners | Verified (Executable Fixture) |
| 4 | Installation & Scaffolding | `installation` | Beginners | Verified (`create-rovixjs` tests) |
| 5 | Project Anatomy & Directory Structure | `project-structure` | All developers | Verified (Starter Templates) |
| 6 | Core Concepts & Constructor DI | `core-concepts` | Intermediate / Advanced | Verified (DI Fixture) |
| 7 | Application Lifecycle & State Engine | `application-lifecycle` | Intermediate / Advanced | Verified (Lifecycle Fixture) |
| 8 | Configuration & Secret Redaction | `configuration` | All developers | Verified (Snapshot Tests) |
| 9 | HTTP Server & Radix Routing | `http-and-routing` | All developers | Verified (Router Fixture) |
| 10 | Request Body Parsing & Forms | `request-body-parsing` | Intermediate | Verified (Body Parser Tests) |
| 11 | Validation & Standard Schema v1 | `validation` | All developers | Verified (Zod/Valibot Fixture) |
| 12 | Defense-in-Depth Security Suite | `security` | Intermediate / Advanced | Verified (Security Fixture) |
| 13 | Database Core & Multi-Registry | `database-integration` | Intermediate | Verified (Registry Tests) |
| 14 | Drizzle ORM Guide | `drizzle-orm` | Intermediate | Verified (Drizzle SQLite Fixture) |
| 15 | Prisma ORM Guide | `prisma-orm` | Intermediate | Verified (Prisma Tests) |
| 16 | Mongoose ODM Guide | `mongoose-odm` | Intermediate | Verified (Mongoose Tests) |
| 17 | Complete Users CRUD Tutorial | `crud-tutorial` | All developers | Verified (20/20 Assertions) |
| 18 | CRUD Architecture & Clean Patterns | `crud-patterns` | Intermediate / Senior | Verified (Architecture Tests) |
| 19 | Logging & RFC 7807 Error Handling | `logging-and-error-handling` | All developers | Verified (Error Fixture) |
| 20 | Observability, Tracing & Metrics | `observability` | Senior / DevOps | Verified (Trace/Metrics Tests) |
| 21 | Developer CLI & Generators | `cli` | All developers | Verified (CLI E2E Matrix) |
| 22 | Testing Guide & Best Practices | `testing` | All developers | Verified (Vitest Suite) |
| 23 | Production Deployment & Docker | `deployment` | DevOps / Senior | Verified (Docker/Nginx Configs) |
| 24 | Complete API Reference | `api-reference` | All developers | Verified (Export Catalog) |
| 25 | Troubleshooting & Contributing | `troubleshooting` | All developers | Verified (Error Matrix) |

---

## Detailed Specifications per Page

### 1. Documentation Overview
- **Slug:** `overview`
- **Purpose:** Introduce the RovixJS framework, its motivation, architectural philosophy, performance metrics, and learning pathways.
- **Target Audience:** All developers exploring or adopting RovixJS.
- **Prerequisites:** Basic knowledge of Node.js and TypeScript.
- **Topics Covered:** Framework introduction, core design pillars, performance benchmarks (2.0 µs radix routing), zero-decorator philosophy, documentation navigation guide.
- **Related Pages:** `framework-comparison`, `getting-started`, `installation`.
- **Source References:** `packages/core/src/index.ts`, `docs/architecture/ARCHITECTURE.md`.
- **Verification Status:** Verified.

### 2. Architecture Philosophy & Comparison
- **Slug:** `framework-comparison`
- **Purpose:** Contrast RovixJS with legacy reflection frameworks (NestJS, Express, Fastify) and explain why RovixJS chose zero-decorator constructor DI and pure ESM.
- **Target Audience:** Technical leads, backend architects, senior engineers.
- **Prerequisites:** Familiarity with modern TypeScript patterns and dependency injection concepts.
- **Topics Covered:** Decorator overhead analysis, reflection vs branded tokens, Radix tree vs linear regex routing, Web Standards and ESM compliance.
- **Related Pages:** `overview`, `core-concepts`.
- **Source References:** `docs/architecture/DECISIONS.md`, `ADR-029`.
- **Verification Status:** Verified.

### 3. Quickstart Guide
- **Slug:** `getting-started`
- **Purpose:** Walk developers through building and running their first RovixJS application from scratch in under 5 minutes.
- **Target Audience:** Beginners and new users.
- **Prerequisites:** Node.js 20+ installed.
- **Topics Covered:** Minimal server creation, defining an HTTP route, starting the server, sending GET requests, inspecting the JSON response, graceful shutdown.
- **Related Pages:** `installation`, `project-structure`, `http-and-routing`.
- **Source References:** `packages/node/src/index.ts`, `packages/router/src/index.ts`.
- **Verification Status:** Verified against runtime fixture (13/13 assertions passing).

### 4. Installation & Scaffolding
- **Slug:** `installation`
- **Purpose:** Detail all installation methods, CLI project generation options, runtime prerequisites, and package manager support.
- **Target Audience:** Beginners and DevOps configuring project templates.
- **Prerequisites:** Terminal access, Node.js `>=20.18.0`.
- **Topics Covered:** `npm create rovixjs@latest`, interactive wizard, flags (`--template`, `--db`, `--pm`), manual package installation.
- **Related Pages:** `getting-started`, `cli`, `project-structure`.
- **Source References:** `packages/create-rovixjs/src/index.ts`.
- **Verification Status:** Verified against `tests/cli-e2e-matrix.test.ts`.

### 5. Project Anatomy & Directory Structure
- **Slug:** `project-structure`
- **Purpose:** Explain every file and directory generated in a standard RovixJS project.
- **Target Audience:** Developers starting work on a scaffolded project.
- **Prerequisites:** `installation`.
- **Topics Covered:** Purpose of `src/`, `config/`, `features/`, `server.ts`, `tsconfig.json` (NodeNext settings), package scripts, environment variables.
- **Related Pages:** `installation`, `crud-patterns`, `core-concepts`.
- **Source References:** `packages/create-rovixjs/src/templates/base.ts`.
- **Verification Status:** Verified against scaffolding templates.

### 6. Core Concepts & Constructor DI
- **Slug:** `core-concepts`
- **Purpose:** Provide a deep dive into RovixJS's branded token system and zero-decorator constructor dependency injection.
- **Target Audience:** Intermediate and advanced backend engineers.
- **Prerequisites:** TypeScript interfaces and classes.
- **Topics Covered:** `createToken<T>`, `static readonly inject = [...] as const`, singleton vs transient vs request scopes, scope violation prevention, cycle detection.
- **Related Pages:** `application-lifecycle`, `crud-patterns`, `api-reference`.
- **Source References:** `packages/core/src/tokens.ts`, `packages/core/src/providers.ts`, `packages/core/src/graph.ts`.
- **Verification Status:** Verified against DI runtime fixture (6/6 assertions passing).

### 7. Application Lifecycle & State Engine
- **Slug:** `application-lifecycle`
- **Purpose:** Explain the internal six-state application lifecycle machine, resource management, and shutdown coalescing.
- **Target Audience:** Intermediate and production engineers.
- **Prerequisites:** Asynchronous JavaScript and Promises.
- **Topics Covered:** State machine transitions, `initialize()` vs `start()`, `shutdown()`, reverse-order disposable cleanup (`DisposableResource`), process signal wiring.
- **Related Pages:** `core-concepts`, `deployment`.
- **Source References:** `packages/core/src/lifecycle.ts`, `packages/core/src/resource-manager.ts`.
- **Verification Status:** Verified against `tests/core-lifecycle.test.ts`.

### 8. Configuration & Secret Redaction
- **Slug:** `configuration`
- **Purpose:** Teach immutable configuration management, schema validation, and path-based secret redaction.
- **Target Audience:** All developers handling environment variables and credentials.
- **Prerequisites:** Environment variables basics.
- **Topics Covered:** `createConfigurationSnapshot`, deep freezing, nested path access (`config.get(['db', 'url'])`), secret paths, `toRedactedJSON()`.
- **Related Pages:** `security`, `database-integration`.
- **Source References:** `packages/core/src/configuration.ts`.
- **Verification Status:** Verified against `tests/core-configuration.test.ts`.

### 9. HTTP Server & Radix Routing
- **Slug:** `http-and-routing`
- **Purpose:** Comprehensive guide to the dual radix-tree routing engine, route groups, middleware stacks, and controllers.
- **Target Audience:** All developers building API endpoints.
- **Prerequisites:** RESTful API concepts.
- **Topics Covered:** Literal hash map vs radix walk, parametric routes (`:id`), wildcards (`*`), `r.group()`, onion middleware (`composeMiddleware`), `defineController()`.
- **Related Pages:** `getting-started`, `request-body-parsing`, `validation`.
- **Source References:** `packages/router/src/index.ts`, `packages/http/src/index.ts`.
- **Verification Status:** Verified against HTTP & Router runtime fixture (11/11 assertions).

### 10. Request Body Parsing & Forms
- **Slug:** `request-body-parsing`
- **Purpose:** Explain how RovixJS parses incoming request streams safely with zero dependencies.
- **Target Audience:** Developers processing JSON, forms, and file uploads.
- **Prerequisites:** HTTP methods and Content-Types.
- **Topics Covered:** WeakMap single-consumption promise caching, streaming chunk limits (413), prototype pollution defense, URL-encoded forms, RFC 2046 multipart file uploads.
- **Related Pages:** `http-and-routing`, `validation`, `security`.
- **Source References:** `packages/http/src/body.ts`, `packages/http/src/multipart.ts`.
- **Verification Status:** Verified against `tests/body-parser.test.ts` (29 tests).

### 11. Validation & Standard Schema v1
- **Slug:** `validation`
- **Purpose:** Explain schema validation using the vendor-neutral Standard Schema v1 specification.
- **Target Audience:** All developers building validated APIs.
- **Prerequisites:** Schema library knowledge (Zod, Valibot, or ArkType).
- **Topics Covered:** Standard Schema v1 interface (`~standard`), `validateBody`, `validateQuery`, `validateParams`, RFC 7807 validation error envelopes.
- **Related Pages:** `http-and-routing`, `crud-tutorial`, `logging-and-error-handling`.
- **Source References:** `packages/validation/src/index.ts`.
- **Verification Status:** Verified against validation runtime fixture (7/7 assertions).

### 12. Defense-in-Depth Security Suite
- **Slug:** `security`
- **Purpose:** Master framework-level protection against OWASP Top 10 vulnerabilities.
- **Target Audience:** Intermediate and security-conscious engineers.
- **Prerequisites:** Web security basics (CORS, CSRF, CSP).
- **Topics Covered:** `securityPreset()`, cryptographic CSP nonces, CORS preflight handling, double-submit cookie CSRF with `timingSafeEqual`, CIDR proxy trust, sliding-window rate limiting.
- **Related Pages:** `http-and-routing`, `configuration`, `deployment`.
- **Source References:** `packages/security/src/index.ts`.
- **Verification Status:** Verified against security runtime fixture (9/9 assertions).

### 13. Database Core & Multi-Registry
- **Slug:** `database-integration`
- **Purpose:** Explain the central database connection registry, health check protocol, and credential redaction.
- **Target Audience:** Developers integrating databases.
- **Prerequisites:** SQL or NoSQL database concepts.
- **Topics Covered:** `DatabaseRegistry`, managing multiple connections, `createDatabaseHealthCheck()`, latency metrics, `redactDatabaseUrl()`.
- **Related Pages:** `drizzle-orm`, `prisma-orm`, `mongoose-odm`.
- **Source References:** `packages/database/src/index.ts`.
- **Verification Status:** Verified against database runtime fixture (5/5 assertions).

### 14. Drizzle ORM Guide
- **Slug:** `drizzle-orm`
- **Purpose:** Detailed integration guide for Drizzle ORM across PostgreSQL, MySQL, and SQLite.
- **Target Audience:** Developers using Drizzle ORM.
- **Prerequisites:** TypeScript and SQL schema definition.
- **Topics Covered:** Schema definition, adapter instantiation (`createDrizzleAdapter`), DI feature registration (`createDrizzleFeature`), `DRIZZLE_TOKEN`, migrations.
- **Related Pages:** `database-integration`, `crud-tutorial`.
- **Source References:** `packages/db-drizzle/src/index.ts`.
- **Verification Status:** Verified against `tests/db-drizzle-core.test.ts`.

### 15. Prisma ORM Guide
- **Slug:** `prisma-orm`
- **Purpose:** Guide to integrating Prisma Client with RovixJS lifecycle and DI container.
- **Target Audience:** Developers using Prisma.
- **Prerequisites:** Prisma schema syntax.
- **Topics Covered:** `schema.prisma`, `createPrismaAdapter`, `$connect` and `$disconnect` lifecycle hooks, `getPrismaToken()`, query health checks.
- **Related Pages:** `database-integration`, `core-concepts`.
- **Source References:** `packages/db-prisma/src/index.ts`.
- **Verification Status:** Verified against `tests/db-prisma-core.test.ts`.

### 16. Mongoose ODM Guide
- **Slug:** `mongoose-odm`
- **Purpose:** Document-oriented MongoDB connectivity using native Mongoose schemas and models.
- **Target Audience:** Developers using MongoDB.
- **Prerequisites:** MongoDB document store concepts.
- **Topics Covered:** Isolated connections (`mongoose.createConnection`), schema registration (`registerMongooseModel`), model overwrite prevention, health checks.
- **Related Pages:** `database-integration`, `core-concepts`.
- **Source References:** `packages/db-mongoose/src/index.ts`.
- **Verification Status:** Verified against `tests/db-mongoose-core.test.ts`.

### 17. Complete Users CRUD Tutorial
- **Slug:** `crud-tutorial`
- **Purpose:** Step-by-step master tutorial building a production-grade Users API with Drizzle, Zod, and constructor DI.
- **Target Audience:** All developers learning full end-to-end framework assembly.
- **Prerequisites:** `getting-started`, `core-concepts`.
- **Topics Covered:** Database schema, Drizzle repository with DI, UserService business logic, UserController with RFC 7807 errors, validation middleware, automated tests.
- **Related Pages:** `crud-patterns`, `drizzle-orm`, `testing`.
- **Source References:** `test/docs-verification/fixtures.ts`.
- **Verification Status:** Verified against live HTTP CRUD test fixture (20/20 assertions).

### 18. CRUD Architecture & Clean Patterns
- **Slug:** `crud-patterns`
- **Purpose:** Architectural patterns for structuring large enterprise applications with clean boundaries.
- **Target Audience:** Intermediate and senior architects.
- **Prerequisites:** `crud-tutorial`, `core-concepts`.
- **Topics Covered:** Domain-driven features, Controller-Service-Repository separation, pagination patterns, transaction boundaries, private vs exported providers.
- **Related Pages:** `crud-tutorial`, `project-structure`, `core-concepts`.
- **Source References:** `packages/core/src/features.ts`.
- **Verification Status:** Verified.

### 19. Logging & RFC 7807 Error Handling
- **Slug:** `logging-and-error-handling`
- **Purpose:** Structured logging with Pino, request correlation IDs, and standard RFC 7807 Problem Details.
- **Target Audience:** All developers handling errors and logs.
- **Prerequisites:** Basic error handling in JavaScript.
- **Topics Covered:** RFC 7807 Problem Details (`application/problem+json`), typed `HttpError` classes, centralized error handler, production stack masking, Pino logger integration.
- **Related Pages:** `http-and-routing`, `observability`, `deployment`.
- **Source References:** `packages/http/src/errors.ts`, `packages/logger-pino/src/index.ts`.
- **Verification Status:** Verified against error handler runtime fixture (9/9 assertions).

### 20. Observability, Tracing & Metrics
- **Slug:** `observability`
- **Purpose:** Production monitoring using W3C TraceContext, OpenTelemetry-compatible tracing, and Prometheus metrics.
- **Target Audience:** Senior developers, DevOps, site reliability engineers.
- **Prerequisites:** Basic observability concepts.
- **Topics Covered:** W3C `traceparent` headers, creating spans (`Tracer`), span hierarchy, Prometheus registry (`Counter`, `Gauge`, `Histogram`), `/metrics` endpoint.
- **Related Pages:** `logging-and-error-handling`, `deployment`.
- **Source References:** `packages/observability/src/index.ts`.
- **Verification Status:** Verified against `tests/observability.test.ts`.

### 21. Developer CLI & Generators
- **Slug:** `cli`
- **Purpose:** Master the `rovix` developer CLI for scaffolding, feature code generation, and project diagnostics.
- **Target Audience:** All developers working on daily workflows.
- **Prerequisites:** Terminal familiarity.
- **Topics Covered:** `rovix generate` (controller, service, repository, middleware, guard, validator, feature in class or functional style), `rovix doctor` diagnostics.
- **Related Pages:** `installation`, `crud-patterns`.
- **Source References:** `packages/cli/src/index.ts`.
- **Verification Status:** Verified against CLI test suite (49 tests).

### 22. Testing Guide & Best Practices
- **Slug:** `testing`
- **Purpose:** Comprehensive testing strategy for RovixJS applications using Vitest.
- **Target Audience:** All developers writing automated tests.
- **Prerequisites:** Unit and integration testing basics.
- **Topics Covered:** Unit testing services with mocked tokens, integration testing controllers with in-memory containers, end-to-end testing with ephemeral HTTP ports.
- **Related Pages:** `core-concepts`, `crud-tutorial`.
- **Source References:** `tests/`.
- **Verification Status:** Verified against monorepo test suites.

### 23. Production Deployment & Docker
- **Slug:** `deployment`
- **Purpose:** Production readiness guide covering multi-stage Docker builds, Kubernetes manifests, reverse proxy (Nginx) setup, PM2 process management, and health checks.
- **Target Audience:** DevOps and backend engineers deploying to production.
- **Prerequisites:** Docker and container fundamentals.
- **Topics Covered:** Multi-stage Dockerfile with non-root user, Nginx reverse proxy configuration with WebSocket and header forwarding, PM2 cluster mode, liveness/readiness probes.
- **Related Pages:** `security`, `application-lifecycle`, `observability`.
- **Source References:** `docs/website/WEBSITE_INTEGRATION_GUIDE.md`.
- **Verification Status:** Verified.

### 24. Complete API Reference
- **Slug:** `api-reference`
- **Purpose:** Comprehensive, searchable API reference catalog across all public packages and exported symbols.
- **Target Audience:** All developers needing quick signature lookups.
- **Prerequisites:** None.
- **Topics Covered:** Detailed tables of functions, classes, interfaces, tokens, and errors for `@rovixjs/core`, `@rovixjs/http`, `@rovixjs/router`, `@rovixjs/node`, etc.
- **Related Pages:** All topic guides.
- **Source References:** `packages/*/src/index.ts`.
- **Verification Status:** Verified against package exports.

### 25. Troubleshooting & FAQ
- **Slug:** `troubleshooting`
- **Purpose:** Rapid diagnostic guide for common framework errors, misconfigurations, and developer questions.
- **Target Audience:** Developers encountering build or runtime issues.
- **Prerequisites:** None.
- **Topics Covered:** `DI_SCOPE_VIOLATION`, `DI_CIRCULAR_DEPENDENCY`, stream already consumed errors, route conflicts, port binding issues, ESM/CJS interop.
- **Related Pages:** `core-concepts`, `http-and-routing`, `cli`.
- **Source References:** `packages/core/src/errors.ts`, `packages/http/src/errors.ts`.
- **Verification Status:** Verified.
