// AUTO-GENERATED from docs/getting-started/OVERVIEW.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "overview",
  "title": "Documentation Overview",
  "section": "Getting Started",
  "description": "Architecture overview, value priorities, 14-package inventory, verified benchmark metrics, and learning path for RovixJS.",
  "keywords": [
    "overview",
    "architecture",
    "packages",
    "benchmarks",
    "roadmap",
    "getting started"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-what-is-rovixjs",
      "text": "1. What Is RovixJS?",
      "level": 2
    },
    {
      "id": "core-identity-&-design-priorities",
      "text": "Core Identity & Design Priorities",
      "level": 3
    },
    {
      "id": "2-publication-status-notice",
      "text": "2. Publication Status Notice",
      "level": 2
    },
    {
      "id": "3-where-should-i-start",
      "text": "3. Where Should I Start?",
      "level": 2
    },
    {
      "id": "4-verified-package-ecosystem-14-implemented-packages",
      "text": "4. Verified Package Ecosystem (14 Implemented Packages)",
      "level": 2
    },
    {
      "id": "5-observed-benchmark-evidence-benchmarksresultsoptimizedjson",
      "text": "5. Observed Benchmark Evidence (`benchmarks/results/optimized.json`)",
      "level": 2
    },
    {
      "id": "6-seven-structured-learning-paths",
      "text": "6. Seven Structured Learning Paths",
      "level": 2
    },
    {
      "id": "path-1-—-getting-started",
      "text": "Path 1 — Getting Started",
      "level": 3
    },
    {
      "id": "path-2-—-core-concepts",
      "text": "Path 2 — Core Concepts",
      "level": 3
    },
    {
      "id": "path-3-—-http-routing-validation-&-security",
      "text": "Path 3 — HTTP, Routing, Validation & Security",
      "level": 3
    },
    {
      "id": "path-4-—-database-integration",
      "text": "Path 4 — Database Integration",
      "level": 3
    },
    {
      "id": "path-5-—-observability-&-logging",
      "text": "Path 5 — Observability & Logging",
      "level": 3
    },
    {
      "id": "path-6-—-cli-&-practical-tutorials",
      "text": "Path 6 — CLI & Practical Tutorials",
      "level": 3
    },
    {
      "id": "path-7-—-operations-&-api-reference",
      "text": "Path 7 — Operations & API Reference",
      "level": 3
    }
  ],
  "sections": [
    {
      "title": "1. What Is RovixJS?",
      "text": "RovixJS is an independent, performance-oriented Node.js backend framework written in strict TypeScript with pure ECMAScript Modules (`ESM`, `NodeNext`). Every guide follows a structured developer learning model:"
    },
    {
      "text": "**Learn → Understand → Explore API → Practice → Build → Verify**"
    },
    {
      "text": "RovixJS is intentionally **not**:",
      "list": [
        "A NestJS clone requiring `@Injectable()` decorators or `reflect-metadata`.",
        "A Fastify or Express wrapper with renamed methods.",
        "A framework that forces you through synthetic ORM query abstractions."
      ]
    },
    {
      "title": "Core Identity & Design Priorities",
      "headingLevel": 3,
      "text": "According to the canonical architecture specification (`ROVIXJS_MASTER_SPEC.md` and `AGENTS.md`), RovixJS prioritizes engineering trade-offs in strict order:",
      "callout": {
        "type": "note",
        "text": "Priority Order: `\\text{Performance} > \\text{Security} > \\text{Developer Experience} > \\text{Scalability} > \\text{Maintainability} > \\text{Reliability}`"
      }
    },
    {
      "text": "Every architectural choice reflects these priorities:",
      "list": [
        "**Function-First Hybrid Programming**: Write concise functional route handlers (`(ctx) => ctx.json(...)`) and feature context slices, or use plain TypeScript classes with constructor injection — both compile onto the exact same precomputed DI graph.",
        "**Explicit Constructor DI Without Reflection**: Declare dependencies with `static readonly inject = [TOKEN] as const` or `defineProvider({ provide, useClass, inject })`. Invalid cycles, missing metadata, or scope violations fail fast at startup before accepting HTTP traffic.",
        "**Transport-Neutral HTTP Contracts**: `@rovixjs-internal/core`, `@rovixjs-internal/http`, and `@rovixjs-internal/router` contain zero Node.js socket code or external runtime dependencies; `@rovixjs-internal/node` bridges Node's built-in `node:http` server cleanly into Core's resource manager.",
        "**Strong Defensive Defaults**: Streaming body limits (`PayloadTooLargeError`), prototype-pollution guards (`Object.create(null)`), RFC 7807 Problem Details formatting, CIDR proxy-trust validation, timing-safe CSRF, and secret redaction."
      ]
    },
    {
      "title": "2. Publication Status Notice",
      "callout": {
        "type": "note",
        "text": "**Workspace Package Naming & Preview Status**: All 14 workspace packages are currently `\"version\": \"0.0.0\"` with `\"private\": true` under the `@rovixjs-internal/*` scope (plus unscoped `create-rovixjs`). Runnable examples on this website use `@rovixjs-internal/*` directly so every TypeScript module compiles and executes cleanly against the workspace tarballs, matching the default `create-rovixjs` scaffold scope. Public `@rovixjs/*` npm publishing is planned, not yet live — see [Package Identity & Status](/docs/package-identity)."
      }
    },
    {
      "title": "3. Where Should I Start?",
      "table": {
        "headers": [
          "If you want to...",
          "Start here"
        ],
        "rows": [
          [
            "Run your first RovixJS HTTP server in 5 minutes",
            "[Getting Started](/docs/getting-started)"
          ],
          [
            "Scaffold a new project locally with `create-rovixjs`",
            "[Installation & Setup](/docs/installation) and [CLI & Generators](/docs/cli)"
          ],
          [
            "Understand HTTP responses, query parsing, and Problem Details",
            "[HTTP Contracts & Error Handling](/docs/http-and-error-handling)"
          ],
          [
            "Understand routes, params, controllers, and middleware",
            "[HTTP & Routing](/docs/http-and-routing)"
          ],
          [
            "Organize features with Dependency Injection and Scopes",
            "[Core Concepts (DI & Features)](/docs/core-concepts)"
          ],
          [
            "Build validated, security-hardened JSON APIs",
            "[Validation](/docs/validation) and [Security Suite](/docs/security)"
          ],
          [
            "Connect Drizzle, Prisma, or Mongoose cleanly",
            "[Database Integration](/docs/database-integration)"
          ],
          [
            "Look up every exported symbol across all 14 packages",
            "[API Reference](/docs/api-reference)"
          ]
        ]
      }
    },
    {
      "title": "4. Verified Package Ecosystem (14 Implemented Packages)",
      "table": {
        "headers": [
          "Package (`@rovixjs-internal/*`)",
          "Role",
          "Key Exported Primitives"
        ],
        "rows": [
          [
            "`core`",
            "Lifecycle, DI, config, features, errors",
            "`createApplication`, `defineFeature`, `defineProvider`, `createToken`, `createConfigurationSnapshot`"
          ],
          [
            "`http`",
            "Transport-neutral HTTP, body parsing, RFC 7807 errors",
            "`composeMiddleware`, `createHttpErrorHandler`, `jsonResponse`, `readJsonBody`, `HttpError` hierarchy"
          ],
          [
            "`router`",
            "Method-specific radix router, controllers, `HandlerContext`",
            "`createRouter`, `defineController`, `registerController`, `DefaultHandlerContext`"
          ],
          [
            "`node`",
            "Native `node:http` server & `createNodeHttpApplication`",
            "`createNodeHttpServer`, `createNodeHttpApplication`, `createApplication`, router/http re-exports"
          ],
          [
            "`security`",
            "Headers, CORS, CSRF, rate limit, proxy trust, body helpers",
            "`securityHeaders`, `cors`, `csrf`, `rateLimit`, `compileProxyTrust`, `securityPreset`, `requestTimeout`"
          ],
          [
            "`validation`",
            "Standard Schema v1 & validator middleware",
            "`createValidationMiddleware`, `validateRequest`, `getValidatedData`, `compileValidator`, `ValidationError`"
          ],
          [
            "`database`",
            "Shared adapter/connection contracts, registry, health checks",
            "`DatabaseRegistry`, `createDatabaseHealthChecker`, `createDatabaseFeature`, `redactDatabaseUrl`"
          ],
          [
            "`db-drizzle`",
            "Drizzle ORM lifecycle adapter & DI tokens",
            "`createDrizzleAdapter`, `createDrizzleFeature`, `getDrizzleToken`, `getDrizzleClient`"
          ],
          [
            "`db-prisma`",
            "Prisma Client lifecycle adapter & DI tokens",
            "`createPrismaAdapter`, `createPrismaFeature`, `getPrismaToken`, `getPrismaClient`"
          ],
          [
            "`db-mongoose`",
            "Mongoose connection & model adapter & tokens",
            "`createMongooseAdapter`, `createMongooseFeature`, `getMongooseToken`, `getMongooseModel`"
          ],
          [
            "`logger-pino`",
            "Pino wrapper, redaction, serializers, request logger",
            "`createLogger`, `requestLogger`, `createLoggingFeature`, `LOGGER_TOKEN`, `REQUEST_LOGGER_TOKEN`"
          ],
          [
            "`observability`",
            "W3C trace context, spans, Prometheus metrics, middleware",
            "`observability`, `createObservabilityManager`, `createObservabilityFeature`, `formatPrometheus`"
          ],
          [
            "`cli`",
            "Local `rovix` code generator & project diagnostics",
            "`runCli`, 8 generators (`route`, `controller`, `service`, `repository`, `middleware`, `guard`, `validator`, `feature`), `doctor`"
          ],
          [
            "`create-rovixjs`",
            "Interactive & flag/plan-driven project initializer",
            "`runCli`, `generateProject`, `compileProjectPlan`, transactional staging"
          ]
        ]
      }
    },
    {
      "title": "5. Observed Benchmark Evidence (`benchmarks/results/optimized.json`)",
      "text": "The committed Phase 10 benchmark artifact (`benchmarks/results/optimized.json`, recorded on Node.js on Windows x64, 20 connections, 1,500 ms per HTTP test after 500 ms warmup) measures isolated microbenchmarks separately from live local TCP HTTP runs:",
      "list": [
        "**Live Local TCP HTTP (`http` & `lifecycle` suites)**:",
        "Native `node:http`: `3,263.14 req/s`, `6.09 ms` mean latency (`8.41 ms` p95).",
        "RovixJS Static GET (`/api/health`): `4,141.24 req/s`, `4.81 ms` mean latency (`7.55 ms` p95).",
        "RovixJS Dynamic GET (`/api/users/:id?page=1`): `3,935.93 req/s`, `5.06 ms` mean latency (`8.17 ms` p95).",
        "Full POST Request Lifecycle (params + query + middleware + JSON body): `3,130.39 req/s`, `6.36 ms` mean latency (`9.92 ms` p95).",
        "**Isolated In-Memory Microbenchmarks (excluding socket/TCP I/O)**:",
        "Static route match: `457,966.18 ops/s`, `2.0 µs` (`0.002 ms`) mean.",
        "Single-param route match: `222,266.16 ops/s`, `4.3 µs` (`0.0043 ms`) mean.",
        "Multi-param route match: `309,177.86 ops/s`, `3.1 µs` (`0.0031 ms`) mean.",
        "Singleton DI token resolution: `3,365,169.97 ops/s`, `0.1 µs` (`0.0001 ms`) mean.",
        "Class controller dispatch (DI resolved): `1,468,360.71 ops/s`, `0.5 µs` (`0.0005 ms`) mean."
      ]
    },
    {
      "text": "No external framework (`Express`, `Fastify`, `Hono`, `NestJS`) raw benchmark dataset is committed or claimed here."
    },
    {
      "title": "6. Seven Structured Learning Paths"
    },
    {
      "title": "Path 1 — Getting Started",
      "headingLevel": 3,
      "list": [
        "**[Package Identity & Status](/docs/package-identity)** — Understand private workspace packages vs intended public npm scope.",
        "**[Installation & Setup](/docs/installation)** — Verify Node.js prerequisites and scaffold locally with `create-rovixjs`.",
        "**[Getting Started](/docs/getting-started)** — Build your first endpoints and complete the **Greeting and Health API** mini-project.",
        "**[Project Structure](/docs/project-structure)** — Feature-oriented directory topology for minimal and database apps.",
        "**[Framework Comparison](/docs/framework-comparison)** — Architectural comparison and mental-model shifts from Express, Fastify, or NestJS."
      ],
      "listOrdered": true
    },
    {
      "title": "Path 2 — Core Concepts",
      "headingLevel": 3,
      "list": [
        "**[Application Lifecycle](/docs/application-lifecycle)** — 6-state Core `ApplicationState`, 6-state `HttpServerState`, startup rollback, and **Worker & Graceful Drain Service**.",
        "**[Configuration Management](/docs/configuration)** — `createConfigurationSnapshot`, immutable deep freezes, and **Secret-Safe Service Configuration Pipeline**.",
        "**[Core Concepts (DI & Features)](/docs/core-concepts)** — Tokens, `defineProvider`, scopes, `defineFeature`, overrides, and **Notification & Billing Feature Suite**."
      ],
      "listOrdered": true
    },
    {
      "title": "Path 3 — HTTP, Routing, Validation & Security",
      "headingLevel": 3,
      "list": [
        "**[HTTP Contracts & Error Handling](/docs/http-and-error-handling)** — Response builders, query parsing, `HttpError` hierarchy, RFC 7807 Problem Details, and **Account Problem-Details API**.",
        "**[HTTP & Routing](/docs/http-and-routing)** — Dual radix tries, `RouteContext`, `defineController`, `composeMiddleware`, and **Product Catalog REST API**.",
        "**[Request Body Parsing](/docs/request-body-parsing)** — Streaming parsers, size limits, multipart uploads, and **Upload & Webhook Intake Endpoint**.",
        "**[Validation & Standard Schema](/docs/validation)** — Standard Schema v1 (`~standard`) & custom validators, `WeakMap` storage, and **Validated Registration API**.",
        "**[Security Suite](/docs/security)** — Trust boundaries, security headers, CORS, CSRF, CIDR proxy trust, rate limiting, and **Hardened Public Gateway API**."
      ],
      "listOrdered": true
    },
    {
      "title": "Path 4 — Database Integration",
      "headingLevel": 3,
      "list": [
        "**[Database Integration](/docs/database-integration)** — `ADR-017` native-client architecture, `DatabaseRegistry`, health checks, mock adapter, and **Persistent Notes Feature**.",
        "**ORM/ODM Guides**: [Drizzle ORM](/docs/drizzle-orm), [Prisma ORM](/docs/prisma-orm), and [Mongoose ODM](/docs/mongoose-odm)."
      ],
      "listOrdered": true
    },
    {
      "title": "Path 5 — Observability & Logging",
      "headingLevel": 3,
      "list": [
        "**[Logging & Error Correlation](/docs/logging-and-error-handling)** — `@rovixjs-internal/logger-pino`, secret redaction, request loggers, and `X-Request-Id`.",
        "**[Observability, Tracing & Metrics](/docs/observability)** — W3C `traceparent`, `AsyncLocalStorage` spans, Prometheus exposition, and **Monitored Order Checkout API**."
      ],
      "listOrdered": true
    },
    {
      "title": "Path 6 — CLI & Practical Tutorials",
      "headingLevel": 3,
      "list": [
        "**[CLI & Generators](/docs/cli)** — Complete options, 8 generators, `rovix doctor`, generated file trees, and 5 step-by-step CLI tutorials.",
        "**Production Patterns & Tutorials**: [Users CRUD Tutorial](/docs/crud-tutorial), [CRUD Patterns](/docs/crud-patterns), [Authentication & Guards](/docs/authentication-guide), [Pagination & Filtering](/docs/pagination-guide), [Database Error Translation](/docs/database-error-translation-guide)."
      ],
      "listOrdered": true
    },
    {
      "title": "Path 7 — Operations & API Reference",
      "headingLevel": 3,
      "list": [
        "**[Testing Guide](/docs/testing)**, **[Production Deployment](/docs/deployment)**, **[Troubleshooting Guide](/docs/troubleshooting)**, **[Contributing & Architecture](/docs/contributing)**, and **[API Reference](/docs/api-reference)**."
      ],
      "listOrdered": true
    }
  ]
};

export default doc;
