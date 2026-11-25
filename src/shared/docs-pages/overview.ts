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
      "id": "3-verified-package-ecosystem-14-implemented-packages",
      "text": "3. Verified Package Ecosystem (14 Implemented Packages)",
      "level": 2
    },
    {
      "id": "4-observed-benchmark-evidence-benchmarksresultsoptimizedjson",
      "text": "4. Observed Benchmark Evidence (`benchmarks/results/optimized.json`)",
      "level": 2
    },
    {
      "id": "5-learning-path",
      "text": "5. Learning Path",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. What Is RovixJS?",
      "text": "RovixJS is an independent, performance-oriented Node.js backend framework written in strict TypeScript with pure ECMAScript Modules (`ESM`, `NodeNext`)."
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
      "text": "According to the canonical architecture specification (`ROVIXJS_MASTER_SPEC.md` and `AGENTS.md`), RovixJS prioritizes engineering trade-offs in strict order:",
      "callout": {
        "type": "note",
        "text": "Priority Order: `\\text{Performance} > \\text{Security} > \\text{Developer Experience} > \\text{Scalability} > \\text{Maintainability} > \\text{Reliability}`"
      }
    },
    {
      "text": "Every feature reflects these priorities:",
      "list": [
        "**Function-First Hybrid Programming**: Write concise functional route handlers (`(ctx) => ctx.json(...)`) and feature context slices, or use plain TypeScript classes with constructor injection — both compile onto the exact same precomputed DI graph.",
        "**Explicit Constructor DI Without Reflection**: Declare dependencies with `static readonly inject = [TOKEN] as const` or `defineProvider({ provide, useClass, inject })`. Invalid cycles, missing metadata, or scope violations fail fast at startup before accepting HTTP traffic.",
        "**Transport-Neutral HTTP Contracts**: `@rovixjs/core`, `@rovixjs/http`, and `@rovixjs/router` contain zero Node.js socket code or external runtime dependencies; `@rovixjs/node` bridges Node's built-in `node:http` server cleanly into Core's resource manager.",
        "**Strong Defensive Defaults**: Streaming body limits (`PayloadTooLargeError`), prototype-pollution guards (`Object.create(null)`), RFC 7807 Problem Details formatting, CIDR proxy-trust validation, timing-safe CSRF, and secret redaction."
      ]
    },
    {
      "title": "2. Publication Status Notice",
      "callout": {
        "type": "note",
        "text": "**Preview & Private Workspace Status**: All 14 workspace packages are currently `\"version\": \"0.0.0\"` with `\"private\": true` under the `@rovixjs-internal/*` scope (plus `create-rovixjs`). Public `@rovixjs/*` npm publishing is planned, not yet live. See [Package Identity & Status](/docs/package-identity) before running install commands."
      }
    },
    {
      "title": "3. Verified Package Ecosystem (14 Implemented Packages)",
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
            "`createMongooseAdapter`, `createMongooseFeature`, `getMongooseToken`, `getMongooseModelToken`"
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
      "title": "4. Observed Benchmark Evidence (`benchmarks/results/optimized.json`)",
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
      "title": "5. Learning Path",
      "list": [
        "**[Package Identity & Status](/docs/package-identity)** — Understand private vs planned npm scopes.",
        "**[Installation & Setup](/docs/installation)** — Scaffold locally with `create-rovixjs`.",
        "**[Getting Started](/docs/getting-started)** — Build and test your first server.",
        "**[Project Structure](/docs/project-structure)** — Feature-first application layout.",
        "**[Core Concepts (DI & Features)](/docs/core-concepts)** and **[Application Lifecycle](/docs/application-lifecycle)**.",
        "**[HTTP & Routing](/docs/http-and-routing)**, **[Request Body Parsing](/docs/request-body-parsing)**, **[Validation](/docs/validation)**, and **[Security Suite](/docs/security)**.",
        "**[Database Integration](/docs/database-integration)** and **[Complete Users CRUD Tutorial](/docs/crud-tutorial)**.",
        "**[Testing](/docs/testing)**, **[Production Deployment](/docs/deployment)**, and **[API Reference](/docs/api-reference)**."
      ]
    }
  ]
};

export default doc;
