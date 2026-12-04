// AUTO-GENERATED from docs/**/*.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocNavSummary } from "./types.js";

export interface SearchResult {
  slug: string;
  anchorId?: string;
  title: string;
  section: string;
  matchContext: string;
}

export const ALL_DOCS_SUMMARY: DocNavSummary[] = [
  {
    "slug": "overview",
    "title": "Documentation Overview",
    "section": "Introduction",
    "description": "Architecture overview, value priorities, 14-package inventory, verified benchmark metrics, and learning path for RovixJS.",
    "status": "stable"
  },
  {
    "slug": "package-identity",
    "title": "Package Identity & Status",
    "section": "Introduction",
    "description": "Canonical reference of all 14 RovixJS workspace packages (@rovixjs-internal/* and create-rovixjs), private 0.0.0 status, and planned public @rovixjs/* release model.",
    "status": "stable"
  },
  {
    "slug": "framework-comparison",
    "title": "Framework Comparison",
    "section": "Introduction",
    "description": "Factual architectural comparison across Express, Fastify, NestJS, and RovixJS without unverified external benchmarks.",
    "status": "stable"
  },
  {
    "slug": "architecture-internals",
    "title": "How RovixJS Works Internally",
    "section": "Introduction",
    "description": "Boot phases, DI graph compilation, radix trie construction, onion middleware composition, feature.context rules, and reverse disposal.",
    "status": "stable"
  },
  {
    "slug": "installation",
    "title": "Installation & Setup",
    "section": "Getting Started",
    "description": "Install prerequisites, exact create-rovixjs flags (--starter, --database, --dialect, --package-manager, --plan), interactive wizard, and local monorepo usage.",
    "status": "stable"
  },
  {
    "slug": "getting-started",
    "title": "Getting Started",
    "section": "Getting Started",
    "description": "Quick start guide to scaffolding a RovixJS service, defining routes with single-argument HandlerContext, starting with app.listen(), and verifying endpoints.",
    "status": "stable"
  },
  {
    "slug": "project-structure",
    "title": "Project Structure",
    "section": "Getting Started",
    "description": "Feature-oriented directory conventions, configuration loading, DI feature registration, and clean server bootstrapping.",
    "status": "stable"
  },
  {
    "slug": "core-concepts",
    "title": "Core Concepts",
    "section": "Core Concepts",
    "description": "Zero-decorator constructor DI, branded tokens, unified defineProvider(), singleton/request/transient scopes, feature boundaries, and core error codes.",
    "status": "stable"
  },
  {
    "slug": "application-lifecycle",
    "title": "Application Lifecycle",
    "section": "Core Concepts",
    "description": "Separate Core ApplicationState (created/initializing/ready/shuttingDown/stopped/failed) and Node HttpServerState (idle/starting/listening/closing/closed/failed), rollback, and probes.",
    "status": "stable"
  },
  {
    "slug": "configuration",
    "title": "Configuration",
    "section": "Core Concepts",
    "description": "Async configuration validation via createConfigurationSnapshot(), deep-frozen config.get(), and automatic secretPaths redaction via config.redacted().",
    "status": "stable"
  },
  {
    "slug": "functional-development",
    "title": "Functional Development (Track A)",
    "section": "Programming Styles",
    "description": "Complete functional architecture track: factories, closures, functional features, middleware, guards, validators, repositories, testing, and Users CRUD API.",
    "status": "stable"
  },
  {
    "slug": "class-based-development",
    "title": "Class-Based Development (Track B)",
    "section": "Programming Styles",
    "description": "Complete class-based architecture track: controllers, services, repositories, static readonly inject, erasableSyntaxOnly rules, and Users CRUD API.",
    "status": "stable"
  },
  {
    "slug": "choosing-styles",
    "title": "Choosing Between Styles (Track C)",
    "section": "Programming Styles",
    "description": "Side-by-side comparison of Functional vs Class-Based RovixJS development, performance parity, testing, team scaling, and hybrid architecture.",
    "status": "stable"
  },
  {
    "slug": "http-and-error-handling",
    "title": "HTTP Contracts & Error Handling",
    "section": "HTTP & Routing",
    "description": "HTTP status constants, response builders, query parsing, typed HttpError hierarchy, RFC 7807 Problem Details, and createHttpErrorHandler.",
    "status": "stable"
  },
  {
    "slug": "http-and-routing",
    "title": "HTTP and Routing",
    "section": "HTTP & Routing",
    "description": "Dual radix-tree routing, single-argument HandlerContext, route groups, named catch-all wildcards, class controllers, and autoHead/autoOptions/405 negotiation.",
    "status": "stable"
  },
  {
    "slug": "request-body-parsing",
    "title": "Request Body Parsing",
    "section": "HTTP & Routing",
    "description": "Zero-dependency streaming JSON, text, URL-encoded, and multipart body parsing with WeakMap single-consumption caching and byte limits.",
    "status": "stable"
  },
  {
    "slug": "validation",
    "title": "Validation & Standard Schema",
    "section": "Validation & Security",
    "description": "Request validation using Standard Schema v1 (Zod, Valibot, ArkType), custom validators, createValidationMiddleware(), getValidatedData(), and ValidationError.",
    "status": "stable"
  },
  {
    "slug": "security",
    "title": "Security Suite",
    "section": "Validation & Security",
    "description": "Defensive HTTP headers, strict CORS allowlists, Double Submit Cookie CSRF, CIDR proxy trust, sliding-window rate limiting, timeouts, and edge/WAF boundaries.",
    "status": "stable"
  },
  {
    "slug": "database-integration",
    "title": "Database Integration",
    "section": "Database",
    "description": "DatabaseRegistry, multi-connection lifecycle teardown, aggregate health checks, secret redaction, and ORM independence (ADR-017/ADR-031).",
    "status": "stable"
  },
  {
    "slug": "drizzle-orm",
    "title": "Drizzle ORM Guide",
    "section": "Database",
    "description": "Using @rovixjs-internal/db-drizzle for PostgreSQL, MySQL, and SQLite with getDrizzleToken(), lifecycle cleanup, and health checks.",
    "status": "stable"
  },
  {
    "slug": "prisma-orm",
    "title": "Prisma ORM Guide",
    "section": "Database",
    "description": "Connecting Prisma Client with createPrismaFeature(), getPrismaToken(), graceful $disconnect(), and native migrations.",
    "status": "stable"
  },
  {
    "slug": "mongoose-odm",
    "title": "Mongoose ODM Guide",
    "section": "Database",
    "description": "Isolated Mongoose Connections, per-model DI tokens via getMongooseModelToken(), model array registration, and replica set transactions.",
    "status": "stable"
  },
  {
    "slug": "logging-and-error-handling",
    "title": "Logging and Error Handling",
    "section": "Observability",
    "description": "Typed HttpError hierarchy, RFC 7807 Problem Details (https://rovixjs.dev/errors/*), production sanitization, and Pino request correlation.",
    "status": "stable"
  },
  {
    "slug": "observability",
    "title": "Observability, Tracing & Metrics",
    "section": "Observability",
    "description": "W3C traceparent propagation, distributed spans, cardinality-bounded HTTP metrics, Prometheus exposition, and opt-in AsyncLocalStorage.",
    "status": "stable"
  },
  {
    "slug": "cli",
    "title": "CLI & Developer Tooling",
    "section": "CLI & Tooling",
    "description": "create-rovixjs project initializer, 8 rovix code generators (route, controller, service, repository, middleware, guard, validator, feature), and rovix doctor.",
    "status": "stable"
  },
  {
    "slug": "cli-generators",
    "title": "CLI Code Generators",
    "section": "CLI & Tooling",
    "description": "Complete reference for rovix generate across all 8 artifact types in both functional and class styles, flags, caveats, and 6 hands-on CLI tutorials.",
    "status": "stable"
  },
  {
    "slug": "cli-doctor",
    "title": "CLI Doctor Diagnostics",
    "section": "CLI & Tooling",
    "description": "Run rovix doctor non-mutating health diagnostics across project root, dependency scopes, TypeScript strictness, templates, and Node runtime.",
    "status": "stable"
  },
  {
    "slug": "crud-tutorial",
    "title": "Complete Users CRUD Tutorial",
    "section": "Tutorials",
    "description": "End-to-end typed Users CRUD API tutorial covering Standard Schema validation, DI service, controller, feature wiring, curl tests, and Vitest integration tests.",
    "status": "stable"
  },
  {
    "slug": "crud-patterns",
    "title": "CRUD Architecture & Patterns",
    "section": "Tutorials",
    "description": "Compare functional feature context slices with layered Repository-Service-Controller DI architecture in RovixJS.",
    "status": "stable"
  },
  {
    "slug": "authentication-guide",
    "title": "Authentication & Auth Guards",
    "section": "Tutorials",
    "description": "Implement stateless Bearer authentication and RBAC authorization middleware with typed 401/403 RFC 7807 responses.",
    "status": "stable"
  },
  {
    "slug": "pagination-guide",
    "title": "Pagination, Sorting & Filtering",
    "section": "Tutorials",
    "description": "Validated query pagination bounds, allowlisted sort fields to prevent SQL injection, and uniform paginated JSON responses.",
    "status": "stable"
  },
  {
    "slug": "database-error-translation-guide",
    "title": "Database Error Translation",
    "section": "Tutorials",
    "description": "Translate PostgreSQL and MySQL constraint codes into sanitized HTTP 400/409 Problem Details while logging full causes safely.",
    "status": "stable"
  },
  {
    "slug": "tutorial-hub",
    "title": "Practical Tutorial Hub",
    "section": "Tutorials",
    "description": "Progressive Beginner, Intermediate, and Advanced tutorial roadmap from Hello World to full multi-feature production REST services.",
    "status": "stable"
  },
  {
    "slug": "beginner-projects",
    "title": "Beginner Progressive Projects",
    "section": "Tutorials",
    "description": "Step-by-step beginner projects: Hello World parameters endpoint and validated Task Management API with middleware and assertions.",
    "status": "stable"
  },
  {
    "slug": "ecommerce-api-tutorial",
    "title": "E-Commerce Orders API Tutorial",
    "section": "Tutorials",
    "description": "Intermediate multi-feature Catalog + Orders API using feature visibility boundaries, stock reservation conflicts, and app.handle integration tests.",
    "status": "stable"
  },
  {
    "slug": "production-api-tutorial",
    "title": "Production-Ready REST API",
    "section": "Tutorials",
    "description": "Advanced capstone combining redacted configuration, Pino logging, OpenTelemetry tracing, Prometheus /metrics, securityPreset, and database probes.",
    "status": "stable"
  },
  {
    "slug": "testing",
    "title": "Testing Guide",
    "section": "Operations",
    "description": "In-memory route dispatch with app.handle(), live ephemeral port: 0 server testing with app.listen()/app.shutdown(), DI overrides, and mock DB adapters.",
    "status": "stable"
  },
  {
    "slug": "deployment",
    "title": "Production Deployment",
    "section": "Operations",
    "description": "Production bootstrap, signal trapping, /health/live and /health/ready probes, Nginx reverse proxy configuration, and Kubernetes probes.",
    "status": "stable"
  },
  {
    "slug": "troubleshooting",
    "title": "Troubleshooting Guide",
    "section": "Operations",
    "description": "Diagnose real RovixJS Core DI, lifecycle, routing, body parsing, validation, and private-package CLI issues quickly.",
    "status": "stable"
  },
  {
    "slug": "contributing",
    "title": "Contributing & Architecture",
    "section": "Operations",
    "description": "Source-of-truth hierarchy, package dependency rules, dev branch workflow, owner gates, and validation scripts.",
    "status": "stable"
  },
  {
    "slug": "api-reference",
    "title": "API Reference",
    "section": "API Reference",
    "description": "Source-verified public export index across all 14 RovixJS packages (core, http, router, node, validation, security, databases, logger, observability, cli, create-rovixjs).",
    "status": "stable"
  },
  {
    "slug": "api-core",
    "title": "API Reference — Core Kernel & DI",
    "section": "API Reference",
    "description": "Complete AST-verified symbol reference for @rovixjs-internal/core: createApplication, tokens, providers, features, configuration, lifecycle errors.",
    "status": "stable"
  },
  {
    "slug": "api-http-router",
    "title": "API Reference — HTTP, Router & Node",
    "section": "API Reference",
    "description": "Complete AST-verified symbol reference for @rovixjs-internal/http, @rovixjs-internal/router, and @rovixjs-internal/node (265 exports).",
    "status": "stable"
  },
  {
    "slug": "api-validation-security",
    "title": "API Reference — Validation & Security",
    "section": "API Reference",
    "description": "Complete AST-verified symbol reference for @rovixjs-internal/validation and @rovixjs-internal/security (48 exports).",
    "status": "stable"
  },
  {
    "slug": "api-database",
    "title": "API Reference — Database & ORM Adapters",
    "section": "API Reference",
    "description": "Complete AST-verified symbol reference for database, db-drizzle, db-prisma, and db-mongoose (102 exports).",
    "status": "stable"
  },
  {
    "slug": "api-observability-logging",
    "title": "API Reference — Logging & Observability",
    "section": "API Reference",
    "description": "Complete AST-verified symbol reference for @rovixjs-internal/logger-pino and @rovixjs-internal/observability (119 exports).",
    "status": "stable"
  },
  {
    "slug": "api-cli",
    "title": "API Reference — CLI & Project Initializer",
    "section": "API Reference",
    "description": "Complete AST-verified symbol reference for @rovixjs-internal/cli and create-rovixjs (69 exports).",
    "status": "stable"
  }
];

interface SearchDocEntry {
  slug: string;
  title: string;
  section: string;
  description: string;
  keywords: string[];
  symbols: string[];
  sections: { id?: string; title?: string; text?: string }[];
}

const DOCS_SEARCH_INDEX: SearchDocEntry[] = [
  {
    "slug": "overview",
    "title": "Documentation Overview",
    "section": "Introduction",
    "description": "Architecture overview, value priorities, 14-package inventory, verified benchmark metrics, and learning path for RovixJS.",
    "keywords": [
      "overview",
      "architecture",
      "packages",
      "benchmarks",
      "roadmap",
      "getting started"
    ],
    "symbols": [
      ">=20.19.0",
      ">=22.0.0",
      "@rovixjs/core",
      "@rovixjs/http",
      "@rovixjs/router",
      "@rovixjs/node",
      "emitdecoratormetadata",
      "static readonly inject",
      "reflect-metadata",
      "secretpaths",
      "exports",
      "createtoken",
      "__proto__",
      "constructor",
      "prototype",
      "application/problem+json",
      "erasablesyntaxonly",
      "strict: true",
      "exactoptionalpropertytypes: true",
      "erasablesyntaxonly: true",
      "nodenext",
      "uint8array",
      "abortsignal",
      "readable",
      "drizzle",
      "prisma",
      "mongoose",
      "pino",
      "node",
      "/api/health",
      "4.8073 ms",
      "node:http",
      "3,263.14 req/s",
      "0.002 ms",
      "@rovixjs/security",
      "x-frame-options",
      "resolveclientip",
      "core kernel & di",
      "http, routing & runtime",
      "validation & security",
      "database layer",
      "telemetry & logging",
      "tooling & scaffolding",
      "strict",
      "exactoptionalpropertytypes",
      "@rovixjs/*",
      "0.0.0",
      "@rovixjs/auth",
      "@rovixjs/cache",
      "@controller",
      "@injectable"
    ],
    "sections": [
      {
        "id": "what-is-rovixjs",
        "title": "What Is RovixJS?",
        "text": "**RovixJS** is a modular, strict-TypeScript backend framework for Node.js (`>=20.19.0`, tested with `>=22.0.0`). It combines an explicit dependency-injection runtime (`@rovixjs/core`), a radix-trie router and RFC 7807 er"
      },
      {
        "id": "why-rovixjs-framework-philosophy",
        "title": "Why RovixJS? Framework Philosophy",
        "text": "Traditional Node.js frameworks often force a painful binary choice:"
      },
      {
        "text": "RovixJS is engineered around five explicit principles:"
      },
      {
        "id": "performance-&-security-philosophy",
        "title": "Performance & Security Philosophy",
        "text": "**Performance Without Microbenchmark Theater**: Static routes resolve from a flat exact-match table before parametric/wildcard radix traversal, routes compile once at startup instead of dynamically per request, and middl"
      },
      {
        "id": "high-level-architecture-at-a-glance",
        "title": "High-Level Architecture at a Glance"
      },
      {
        "text": "Dive deeper in How RovixJS Works Internally."
      },
      {
        "id": "when-to-use-rovixjs-and-when-not-to",
        "title": "When to Use RovixJS (and When Not To)"
      },
      {
        "id": "choose-rovixjs-when-you-want",
        "title": "Choose RovixJS when you want:",
        "text": "Type-safe Node.js REST APIs or modular monoliths without decorator/reflection magic. • Flexibility to combine functional modules for lightweight endpoints with class controllers/repositories for complex domain services."
      },
      {
        "id": "do-not-choose-rovixjs-today-if-you-need",
        "title": "Do NOT choose RovixJS today if you need:",
        "text": "**Public npm Registry Consumption Right Now**: Framework packages are currently private (`@rovixjs/*`, `0.0.0`) inside the development workspace until public package publishing gates close. • **Built-in Auth, Caching, or"
      },
      {
        "id": "recommended-starting-paths",
        "title": "Recommended Starting Paths",
        "text": "**New to RovixJS?** Follow Installation & Workspace Setup -> Quickstart -> Project Structure. • **Choosing Your Style?** Read Functional Development, Class-Based Development, and Choosing Between Styles."
      }
    ]
  },
  {
    "slug": "package-identity",
    "title": "Package Identity & Status",
    "section": "Introduction",
    "description": "Canonical reference of all 14 RovixJS workspace packages (@rovixjs-internal/* and create-rovixjs), private 0.0.0 status, and planned public @rovixjs/* release model.",
    "keywords": [
      "packages",
      "scope",
      "@rovixjs-internal",
      "@rovixjs",
      "npm",
      "private",
      "identity"
    ],
    "symbols": [
      "@rovixjs/*",
      "create-rovixjs",
      "0.1.0",
      "workspace:*",
      "rovixjs",
      "packages/*",
      "packages/*/package.json",
      "\"version\": \"0.1.0\"",
      "\"license\": \"mit\"",
      "@rovixjs/core",
      "@rovixjs/http",
      "@rovixjs/router",
      "@rovixjs/node",
      "@rovixjs/security",
      "@rovixjs/validation",
      "@rovixjs/database",
      "@rovixjs/db-drizzle",
      "@rovixjs/db-prisma",
      "@rovixjs/db-mongoose",
      "@rovixjs/logger-pino",
      "@rovixjs/observability",
      "@rovixjs/testing",
      "@rovixjs/cli",
      "packages/",
      "@rovixjs/cache",
      "pkg-014",
      "defineprovider",
      "ratelimitstore",
      "@rovixjs/auth",
      "httpmiddleware",
      "@rovixjs/db-typeorm",
      "@rovixjs/db-mikroorm",
      "adr-031",
      "public npm release",
      "generated apps (default)",
      "framework monorepo development",
      "import { createapplication } from \"@rovixjs/node\"",
      "npx create-rovixjs@latest"
    ],
    "sections": [
      {
        "id": "1-what-is-this-&-why-does-it-matter",
        "title": "1. What Is This & Why Does It Matter?",
        "text": "RovixJS is organized as a 15-package TypeScript ESM monorepo published to the public npm registry under the `@rovixjs/*` scope (plus `create-rovixjs`):"
      },
      {
        "id": "2-canonical-package-inventory-packages",
        "title": "2. Canonical Package Inventory (`packages/*`)",
        "text": "Every published manifest in `packages/*/package.json` declares `\"version\": \"0.1.0\"` and `\"license\": \"MIT\"`:"
      },
      {
        "id": "3-planned-or-deferred-packages-do-not-import-today",
        "title": "3. Planned or Deferred Packages (Do Not Import Today)",
        "text": "Several roadmap and architectural concepts **do not exist in `packages/`** and are **not implemented** yet:"
      },
      {
        "id": "4-distribution-models-explained",
        "title": "4. Distribution Models Explained"
      },
      {
        "id": "5-how-documentation-imports-work-across-guides",
        "title": "5. How Documentation Imports Work Across Guides",
        "text": "Every TypeScript snippet on this website uses the published `@rovixjs/*` imports (for example `import { createApplication } from \"@rovixjs/node\"`), matching the public npm packages and `create-rovixjs` scaffold output."
      },
      {
        "id": "6-next-steps",
        "title": "6. Next Steps",
        "text": "Installation & Setup — Generate a starter project using `npx create-rovixjs@latest`. • Getting Started — Write your first HTTP server, run exercises, and build the Greeting and Health API."
      }
    ]
  },
  {
    "slug": "framework-comparison",
    "title": "Framework Comparison",
    "section": "Introduction",
    "description": "Factual architectural comparison across Express, Fastify, NestJS, and RovixJS without unverified external benchmarks.",
    "keywords": [
      "comparison",
      "nestjs",
      "fastify",
      "express",
      "zero-decorator",
      "architecture"
    ],
    "symbols": [
      "programming paradigms",
      "typescript ergonomics",
      "routing engine",
      "validation contract",
      "error format",
      "lifecycle & shutdown",
      "ecosystem maturity",
      "body-parser",
      "__proto__",
      "constructor",
      "prototype",
      "rollbacktimeoutms",
      "sigint",
      "sigterm",
      "fastify-plugin",
      "json schema",
      "createtoken",
      "definefeature",
      "singleton",
      "transient",
      "request",
      "fastify.decorate(...)",
      "fast-json-stringify",
      "reflect-metadata",
      "emitdecoratormetadata",
      "erasablesyntaxonly",
      "token<t>",
      "static readonly inject = [...]",
      "@module",
      "benchmarks/results/optimized.json",
      "autocannon",
      "/api/health",
      "createnodehttpapplication",
      "rovixjs /api/health (createnodehttpapplication)",
      "@rovixjs/router",
      "isolated static router lookup (@rovixjs/router)"
    ],
    "sections": [
      {
        "id": "high-level-feature-matrix",
        "title": "High-Level Feature Matrix"
      },
      {
        "id": "rovixjs-vs-express",
        "title": "RovixJS vs Express",
        "text": "Express remains ubiquitous for small scripts and legacy maintenance, but it leaves nearly every production concern to third-party glue:"
      },
      {
        "id": "rovixjs-vs-fastify",
        "title": "RovixJS vs Fastify",
        "text": "Fastify and RovixJS both value explicit modular boundaries and upfront compilation:"
      },
      {
        "id": "rovixjs-vs-nestjs",
        "title": "RovixJS vs NestJS",
        "text": "NestJS introduced structured enterprise architecture to Node.js, primarily via TypeScript decorators and reflection metadata:"
      },
      {
        "id": "benchmark-transparency",
        "title": "Benchmark Transparency",
        "text": "RovixJS does **not** publish cherry-picked microbenchmarks claiming artificial speeds. All published repository numbers come directly from `benchmarks/results/optimized.json` under the local workspace harness (`autocanno"
      },
      {
        "text": "Always benchmark **your actual database queries, serialization payloads, and security middleware stack** on your target deployment hardware rather than relying on synthetic empty-handler numbers."
      }
    ]
  },
  {
    "slug": "architecture-internals",
    "title": "How RovixJS Works Internally",
    "section": "Introduction",
    "description": "Boot phases, DI graph compilation, radix trie construction, onion middleware composition, feature.context rules, and reverse disposal.",
    "keywords": [
      "internals",
      "architecture",
      "lifecycle",
      "radix",
      "compileAppRouter",
      "feature.context"
    ],
    "symbols": [
      "createnodehttpapplication",
      "await app.initialize()",
      "createnodehttpapplication(...)",
      "core",
      "configuration.input",
      "configuration.validate",
      "app.state",
      "\"created\"",
      "\"initializing\"",
      "app.initialize()",
      "\"ready\"",
      "\"stopped\"",
      "exports",
      "global: true",
      "overrides",
      "initialize",
      "dispose",
      "rollbacktimeoutms",
      "app.state = \"failed\"",
      "node",
      "router",
      "options.handler",
      "compileapprouter(container)",
      "app.get/post/...",
      "app.controller(...)",
      "app.group(...)",
      "feature.routes",
      "app.listen(port, host)",
      "node:http",
      "app.server.state = \"listening\"",
      "handler",
      "createnodehttpapplication({ handler })",
      "compileapprouter()",
      "options.observability",
      "options.bodyparser",
      "app.use()",
      "app.get()",
      "create-rovixjs",
      "createrouter(...)",
      "@rovixjs/core",
      "features.ts",
      "compilefeatureroutes",
      "{ prefix, middleware, controller, routes: [...] }",
      "routes: { routes: [...] }",
      "app.get(...)",
      "registerxroutes(routes)",
      "feature.context",
      "#private",
      "feature",
      "context(container)",
      "routes",
      "defaulthandlercontext",
      "object.create(basecontext)",
      "#fields",
      "#body",
      "#query",
      "#state",
      "#extra",
      "object.create(base)",
      "typeerror",
      ") for methods like ",
      ", ",
      ", and ",
      "readjsonbody(ctx.request)",
      "@rovixjs/http",
      "ctx.request",
      "new url(ctx.request.url, \"http://localhost\").searchparams",
      "app.get/post(...)",
      "definecontroller(...)",
      "object.create",
      "nodehttpserverimplementation",
      "nodehttprequest",
      "method",
      "url",
      "headers",
      "body",
      "signal",
      "raw",
      "incomingmessage",
      "o(1)",
      ":id",
      "/*path",
      "autohead",
      "head",
      "get",
      "405 method not allowed",
      "allow",
      "404 not found",
      "composemiddleware",
      "observability",
      "bodyparser",
      "app.use(...)",
      "httperror",
      "catch",
      "cors",
      "securityheaders",
      "createhttperrorhandler",
      "http",
      "application/problem+json; charset=utf-8",
      "app.shutdown()",
      "app.close(signal)",
      "server.close(...)",
      "abortsignal"
    ],
    "sections": [
      {
        "id": "architecture-overview",
        "title": "Architecture Overview",
        "text": "RovixJS is intentionally split into focused layers where **core** knows nothing about Node.js sockets and **router/http** know nothing about your database or DI tokens unless wired together by `createNodeHttpApplication`"
      },
      {
        "id": "phase-1-application-boot-&-feature-initialization",
        "title": "Phase 1: Application Boot & Feature Initialization",
        "text": "When `await app.initialize()` is called on `createNodeHttpApplication(...)`:"
      },
      {
        "text": "**Critical Bypass Behavior (`options.handler`)** Passing a custom `handler` function to `createNodeHttpApplication({ handler })` **replaces** internal `compileAppRouter()`. When you pass custom `handler`, `options.observ"
      },
      {
        "id": "phase-2-route-compilation-&-feature-context-rules",
        "title": "Phase 2: Route Compilation & Feature Context Rules",
        "text": "Understanding two internal subtleties saves hours of debugging:"
      },
      {
        "id": "1-functional-featureroutes-vs-callback-form",
        "title": "1. Functional `feature.routes` vs Callback Form",
        "text": "In `@rovixjs/core` (`features.ts`), `compileFeatureRoutes` processes object-form route definitions:"
      },
      {
        "id": "2-why-featurecontext-mutates-prototype-lookup-#private-fields",
        "title": "2. Why `feature.context` Mutates Prototype Lookup (`#private` Fields)",
        "text": "When a functional `feature` defines `context(container)` **and** `routes` using object-form definitions, the router wraps the incoming `DefaultHandlerContext` using `Object.create(baseContext)` to attach your feature con"
      },
      {
        "text": "Because `DefaultHandlerContext` uses JavaScript private `#fields` (`#body`, `#query`, `#state`, `#extra`), calling prototype methods directly on an `Object.create(base)` wrapper throws a runtime `TypeError` (`Cannot read"
      },
      {
        "text": "**Safe solutions:**"
      },
      {
        "id": "phase-3-request-execution-pipeline",
        "title": "Phase 3: Request Execution Pipeline",
        "text": "For every HTTP request hitting a listening RovixJS server:"
      },
      {
        "id": "phase-4-graceful-shutdown-&-reverse-disposal",
        "title": "Phase 4: Graceful Shutdown & Reverse Disposal",
        "text": "When `app.shutdown()` or `app.close(signal)` runs:"
      },
      {
        "id": "next-steps",
        "title": "Next Steps",
        "text": "Compare RovixJS architectural trade-offs against Express, Fastify, and NestJS in Framework Comparison. • Explore both Functional Development and Class-Based Development to see how these internals surface in your daily co"
      }
    ]
  },
  {
    "slug": "installation",
    "title": "Installation & Setup",
    "section": "Getting Started",
    "description": "Install prerequisites, exact create-rovixjs flags (--starter, --database, --dialect, --package-manager, --plan), interactive wizard, and local monorepo usage.",
    "keywords": [
      "install",
      "setup",
      "create-rovixjs",
      "starter",
      "dialect",
      "pnpm",
      "npm",
      "yarn"
    ],
    "symbols": [
      "create-rovixjs",
      "nodenext",
      "node:*",
      "util.parseargs",
      "node.js >= 18.3.0",
      "v0.1.0",
      "0.1.0",
      "@rovixjs/*",
      "npm create",
      "--",
      "npm create rovixjs@latest my-app -- --starter database --yes",
      "npm",
      "--starter",
      "packages/create-rovixjs/src/args.ts",
      "create-rovixjs --help",
      "--starter <type>",
      "--database <orm>",
      "--dialect <dialect>",
      "--package-manager <pm>",
      "--install",
      "--skip-install",
      "--install / --skip-install",
      "--git",
      "--skip-git",
      "--git / --skip-git",
      "--plan <file.json>",
      "--yes",
      "--dry-run",
      "--package-scope <scope>",
      "--help",
      "--version",
      "--template",
      "--db",
      "--pm",
      "packages/create-rovixjs/src/wizard.ts",
      "project-plan.json",
      "\"initgit\"",
      "\"initializegit\"",
      "--plan",
      "minimal",
      "database",
      "prisma",
      "drizzle",
      "mongoose",
      "postgresql",
      "mysql",
      "sqlite",
      "pnpm",
      "yarn",
      "git init",
      ".rovixjs-staging-<hex>",
      "sigint",
      "sigterm",
      "rovix generate"
    ],
    "sections": [
      {
        "id": "1-learn-why-create-rovixjs-exists",
        "title": "1. Learn: Why `create-rovixjs` Exists",
        "text": "Instead of configuring TypeScript `NodeNext` ESM resolution, strict compiler flags, starter health probes, configuration redaction, database adapters, and Vitest test scripts by hand, `create-rovixjs` validates your choi"
      },
      {
        "text": "`create-rovixjs` requires **zero runtime npm dependencies** (`node:*` built-ins only), including Node's native `util.parseArgs` (`Node.js >= 18.3.0`)."
      },
      {
        "id": "2-quick-installation-from-npm-v010",
        "title": "2. Quick Installation from npm (`v0.1.0`)",
        "text": "RovixJS (`0.1.0`) is published on the public npm registry (`@rovixjs/*` and `create-rovixjs`)."
      },
      {
        "id": "option-a-scaffold-a-new-project-recommended",
        "title": "Option A: Scaffold a New Project (Recommended)"
      },
      {
        "text": "**Passing Flags Through `npm create`**: When invoking via `npm create`, you must insert `--` before CLI flags (for example `npm create rovixjs@latest my-app -- --starter database --yes`), otherwise `npm` consumes `--star"
      },
      {
        "id": "option-b-run-from-a-local-rovixjs-monorepo-checkout",
        "title": "Option B: Run from a Local RovixJS Monorepo Checkout",
        "text": "If you are contributing to the framework monorepo itself:"
      },
      {
        "id": "3-explore-api-exact-supported-create-rovixjs-flags",
        "title": "3. Explore API: Exact Supported `create-rovixjs` Flags",
        "text": "All flags below are verified against `packages/create-rovixjs/src/args.ts` and `create-rovixjs --help`:"
      },
      {
        "text": "Legacy or shortened aliases such as `--template`, `--db`, and `--pm` are **not supported** by `create-rovixjs`. Unknown flags fail parsing immediately with exit code `1` instead of silently falling back."
      },
      {
        "id": "4-verified-cli-command-recipes",
        "title": "4. Verified CLI Command Recipes",
        "text": "All examples below match `packages/create-rovixjs/src/args.ts` and `packages/create-rovixjs/src/wizard.ts` (replace `create-rovixjs` with `node /path/to/rovixjs/packages/create-rovixjs/bin/create-rovixjs.js` inside a loc"
      },
      {
        "text": "Example `project-plan.json`:"
      },
      {
        "text": "*(Legacy `\"initGit\"` is also accepted as an alias for `\"initializeGit\"` when passed inside a `--plan` JSON file.)*"
      },
      {
        "id": "5-understand-interactive-wizard-&-safety-guarantees",
        "title": "5. Understand: Interactive Wizard & Safety Guarantees"
      },
      {
        "id": "interactive-prompt-sequence",
        "title": "Interactive Prompt Sequence",
        "text": "When invoked without `--yes` or `--plan` in a TTY terminal, `create-rovixjs` prompts step-by-step:"
      },
      {
        "id": "transactional-staging-&-existing-directory-policy",
        "title": "Transactional Staging & Existing Directory Policy",
        "text": "To protect existing workspaces and avoid half-written projects:"
      },
      {
        "id": "6-next-steps",
        "title": "6. Next Steps",
        "text": "Getting Started — Write your first HTTP server and complete interactive exercises. • Project Structure — Inspect the Minimal and Database starter file trees."
      }
    ]
  },
  {
    "slug": "getting-started",
    "title": "Getting Started",
    "section": "Getting Started",
    "description": "Quick start guide to scaffolding a RovixJS service, defining routes with single-argument HandlerContext, starting with app.listen(), and verifying endpoints.",
    "keywords": [
      "quickstart",
      "getting started",
      "hello world",
      "createNodeHttpApplication",
      "listen"
    ],
    "symbols": [
      "@controller",
      "@injectable",
      "reflect-metadata",
      "create-rovixjs",
      "@rovixjs/*",
      "httpresponse",
      "res",
      "res.send()",
      "ctx.json(...)",
      "ctx.text(...)",
      "httpresponse.json(...)",
      "await app.listen(port, host)",
      "await app.shutdown()",
      "app",
      "createapplication()",
      "listen()",
      "initialize()",
      "createapplication(...)",
      "app.state",
      "\"created\"",
      "app.server.state",
      "\"idle\"",
      "app.state === \"created\"",
      "app.initialize()",
      "initialize",
      "\"ready\"",
      "incomingmessage",
      "nodehttprequest",
      "abortsignal",
      "httperror",
      "application/problem+json",
      "\"shuttingdown\"",
      "\"stopped\"",
      "app.server.state === \"closed\"",
      "/health/live",
      "/health/ready",
      "observability()",
      "createapplication",
      "createnodehttpapplication",
      "@rovixjs/node",
      "src/quick-start.ts",
      "nodenext",
      "@rovixjs/core",
      "nodehttpapplicationoptions<t>",
      "bodyparser",
      "boolean | bodyparseroptions",
      "false",
      "true",
      "configuration",
      "configurationdefinition<t>",
      "{ validate: () => ({}) }",
      "features",
      "readonly featuredefinition[]",
      "providers",
      "readonly (classconstructor | providerdefinition)[]",
      "routes",
      "(routes: routeregistry<nodehttprequest>) => void",
      "observability",
      "routemiddleware | httpmiddleware",
      "@rovixjs/observability",
      "rollbacktimeoutms",
      "number",
      "10_000",
      "shutdowntimeoutms",
      "nodehttpapplication<t>",
      "get",
      "post",
      "put",
      "patch",
      "delete",
      "group",
      "use",
      "controller",
      "listen",
      "shutdown",
      "close",
      "app.handle",
      "options.handler",
      "options.observability",
      "options.bodyparser",
      "app.use(...)",
      "app.get(...)",
      "features[].routes",
      "ctx",
      "badrequesterror",
      "src/echo-app.ts",
      "createhttperrorhandler",
      "400",
      "get /ping",
      "get /status",
      "\"pong\"",
      "200",
      "{ service: \"starter-api\", status: \"healthy\" }",
      "x-service-mode: learning",
      "src/exercises/ex1-status.ts",
      " (",
      "), call ",
      ", assert status, body, and header, then call ",
      "get /notes/:id",
      "notfounderror",
      "map<string, { id: string; title: string }>",
      "ctx.getparam(\"id\")",
      "new notfounderror(\\",
      "404",
      "app.handle(...)",
      "src/exercises/ex2-notes.ts",
      "get /health",
      "get /greet/:name",
      "?tone=formal|casual",
      "post /greet",
      "name",
      "language",
      "201 created",
      ") and clean ",
      "src/greeting.routes.ts",
      "src/main.ts",
      "registergreetingroutes(routes)",
      "eaddrinuse",
      ".js",
      "\"./greeting.routes.js\"",
      "{ \"service\": \"greeting-api\", \"status\": \"ok\" }",
      "get /greet/ada?tone=formal",
      "{ \"message\": \"good day, ada.\", \"tone\": \"formal\" }",
      "{ \"name\": \"grace\", \"language\": \"fr\" }",
      "201",
      "{ \"greeting\": \"bonjour, grace!\", \"language\": \"fr\" }",
      "{ \"name\": \"\" }",
      "\"code\": \"rovix_http_bad_request\"",
      "app.start()",
      "calling app.start() fails typescript compilation",
      "(req, ctx) => ...",
      "app.state === \"running\"",
      "lifecyclestateerror",
      "lifecyclestateerror when adding a route",
      "ctx.readjson()",
      "ctx.body",
      "ctx.readjson() throws or ctx.body is undefined",
      "err_module_not_found",
      "node err_module_not_found on relative imports",
      "src/config.ts",
      "src/app.ts",
      "src/server.ts",
      "src/features/health/",
      "src/features/greeting/",
      "vitest.config.ts",
      "tsconfig.json",
      "vitest.config.ts, tsconfig.json",
      "--",
      "npm create",
      "npm",
      "pnpm",
      "yarn",
      "--no-install",
      "--skip-install",
      "strict: true",
      "exactoptionalpropertytypes: true",
      "erasablesyntaxonly: true",
      "\"strict\": true",
      "\"module\": \"nodenext\"",
      "\"erasablesyntaxonly\": true",
      "token<t>",
      "rovix generate",
      ".ts",
      "\"moduleresolution\": \"nodenext\"",
      "import { createapp } from \"./app.js\"",
      "app.listen()",
      "app.handle(req)",
      "createapp()",
      "port: 0",
      "app.get()",
      "handler",
      "createnodehttpapplication({ handler })",
      "feature.context",
      "readjsonbody(ctx.request)",
      "@rovixjs/http",
      "\"running\"",
      "await app.listen()",
      "await app.initialize()",
      "app.state === \"ready\"",
      "app.server.state === \"listening\""
    ],
    "sections": [
      {
        "id": "1-learn-introduction-to-rovixjs",
        "title": "1. Learn: Introduction to RovixJS",
        "text": "**RovixJS** is a strict TypeScript backend framework designed directly for **Node.js**. Instead of hiding HTTP and lifecycle mechanics behind decorators (`@Controller`, `@Injectable`) or runtime reflection (`reflect-meta"
      },
      {
        "text": "Use this guide when you are:"
      },
      {
        "text": "**Workspace Package Imports**: Runnable examples on this documentation site use `@rovixjs/*` imports (matching local workspace packages and the default `create-rovixjs` scope). See Package Identity & Status for how `@rov"
      },
      {
        "id": "2-understand-core-mental-model-&-request-flow",
        "title": "2. Understand: Core Mental Model & Request Flow",
        "text": "A RovixJS HTTP service connects three layers cleanly:"
      },
      {
        "text": "Key beginner takeaways:"
      },
      {
        "id": "internal-initialization-order",
        "title": "Internal Initialization Order",
        "text": "**Before `listen()` or `initialize()`**: `createApplication(...)` constructs the Core application, route registry, and Node HTTP server adapter **without opening a socket**. `app.state` is `\"created\"`, and `app.server.st"
      },
      {
        "id": "3-quick-start",
        "title": "3. Quick Start"
      },
      {
        "id": "quick-start-via-cli",
        "title": "Quick Start via CLI",
        "text": "The fastest way to bootstrap a full starter project (including configuration snapshots, health probes `/health/live` and `/health/ready`, `observability()`, and Vitest tests) is with `create-rovixjs`:"
      },
      {
        "text": "See Installation & Setup and CLI & Generators for full starter trees, database options, and tarball linking."
      },
      {
        "id": "minimal-http-server-in-typescript",
        "title": "Minimal HTTP Server in TypeScript",
        "text": "You can also create a standalone server in one TypeScript file using `createApplication` (an alias of `createNodeHttpApplication`) from `@rovixjs/node`:"
      },
      {
        "text": "**File:** `src/quick-start.ts`"
      },
      {
        "id": "run-&-verify",
        "title": "Run & Verify",
        "text": "Compile with TypeScript (`NodeNext` ESM) and execute with Node.js:"
      },
      {
        "text": "In a second terminal, query both routes:"
      },
      {
        "id": "expected-output",
        "title": "Expected Output"
      },
      {
        "id": "4-explore-api-choosing-createapplication-&-key-options",
        "title": "4. Explore API: Choosing `createApplication` & Key Options",
        "text": "Two functions share the name `createApplication` in RovixJS — picking the right package entry point matters:"
      },
      {
        "text": "For HTTP web APIs and REST services, import `createApplication` from `@rovixjs/node`."
      },
      {
        "id": "createapplication-@rovixjsnode",
        "title": "`createApplication` (`@rovixjs/node`)",
        "text": "Creates a Node.js HTTP application combining Core lifecycle/DI ownership, precompiled routing, RFC 7807 error handling, and graceful socket drain."
      },
      {
        "text": "**Key Options (`NodeHttpApplicationOptions<T>`)**: • `bodyParser` (`boolean | BodyParserOptions`, default: `false`): Enables lazy caching body parsing middleware globally when set to `true` or an options object."
      },
      {
        "text": "If you pass a custom raw `options.handler` function to `createNodeHttpApplication`, incoming requests bypass the internal router completely — `options.observability`, `options.bodyParser`, `app.use(...)`, `app.get(...)`,"
      },
      {
        "id": "5-practical-example-params-queries-bodies-&-rfc-7807-errors",
        "title": "5. Practical Example: Params, Queries, Bodies & RFC 7807 Errors",
        "text": "This helper builds an echo application demonstrating single-argument `ctx` inspection, JSON parsing, plain-text vs JSON negotiation, and typed `BadRequestError` serialization:"
      },
      {
        "text": "**File:** `src/echo-app.ts`"
      },
      {
        "text": "Throwing `BadRequestError` is automatically caught by `@rovixjs/node`'s default `createHttpErrorHandler` and formatted as RFC 7807 `application/problem+json` with status `400`."
      },
      {
        "id": "6-practice-progressive-exercises",
        "title": "6. Practice: Progressive Exercises",
        "text": "Complete both exercises before opening the solutions below."
      },
      {
        "id": "exercise-1-beginner-status-&-uptime-endpoint",
        "title": "Exercise 1 (Beginner): Status & Uptime Endpoint",
        "text": "**Objective**: Create an application exposing `GET /ping` and `GET /status`. • **Requirements**:"
      },
      {
        "id": "exercise-2-intermediate-in-memory-note-lookup-with-404-errors",
        "title": "Exercise 2 (Intermediate): In-Memory Note Lookup with 404 Errors",
        "text": "**Objective**: Build `GET /notes/:id` returning a note or throwing `NotFoundError`. • **Requirements**:"
      },
      {
        "text": "**File:** `src/exercises/ex1-status.ts`"
      },
      {
        "text": "**File:** `src/exercises/ex2-notes.ts`"
      },
      {
        "id": "7-build-greeting-and-health-api-mini-project",
        "title": "7. Build: Greeting and Health API Mini-Project"
      },
      {
        "id": "objective",
        "title": "Objective",
        "text": "Build a cohesive two-file HTTP API supporting:"
      },
      {
        "id": "directory-structure",
        "title": "Directory Structure"
      },
      {
        "id": "complete-source-files",
        "title": "Complete Source Files",
        "text": "**File:** `src/greeting.routes.ts`"
      },
      {
        "text": "**File:** `src/main.ts`"
      },
      {
        "id": "design-decisions-&-verify",
        "title": "Design Decisions & Verify",
        "text": "Extracting `registerGreetingRoutes(routes)` allows unit tests (`app.handle`) and live servers to share exact route definitions cleanly. • Passing port `0` during self-tests allocates a free OS ephemeral port automaticall"
      },
      {
        "text": "Expected responses:"
      },
      {
        "id": "8-common-mistakes-&-troubleshooting",
        "title": "8. Common Mistakes & Troubleshooting"
      },
      {
        "id": "9-next-steps",
        "title": "9. Next Steps",
        "text": "Project Structure — Organize larger applications into config, features, controllers, and tests. • Application Lifecycle — Understand Core states vs Node HTTP server states and shutdown draining."
      },
      {
        "id": "understanding-generated-files-scripts-and-common-beginner-mistakes",
        "title": "Understanding Generated Files, Scripts, and Common Beginner Mistakes"
      },
      {
        "id": "what-create-rovixjs-generates-in-the-minimal-starter",
        "title": "What `create-rovixjs` Generates in the Minimal Starter"
      },
      {
        "id": "using-when-forwarding-flags-through-npm-create",
        "title": "Using `--` When Forwarding Flags Through `npm create`",
        "text": "With `npm`, flags meant for `create-rovixjs` require an explicit `--` separator; `pnpm` and `yarn` accept flags directly:"
      },
      {
        "text": "*(Note: `--no-install` is also accepted as an alias for `--skip-install`.)*"
      },
      {
        "id": "typescript-vs-javascript-usage",
        "title": "TypeScript vs. JavaScript Usage",
        "text": "RovixJS framework packages are compiled under strict settings (`strict: true`, `exactOptionalPropertyTypes: true`, `erasableSyntaxOnly: true`), and starter templates configure `\"strict\": true` with `\"module\": \"NodeNext\"`"
      },
      {
        "id": "five-common-beginner-mistakes",
        "title": "Five Common Beginner Mistakes",
        "text": "**Omitting `.js` in relative ESM TypeScript imports**: Under `\"moduleResolution\": \"NodeNext\"`, write `import { createApp } from \"./app.js\"`, even though the source file on disk is `src/app.ts`. • **Opening sockets inside"
      }
    ]
  },
  {
    "slug": "project-structure",
    "title": "Project Structure",
    "section": "Getting Started",
    "description": "Feature-oriented directory conventions, configuration loading, DI feature registration, and clean server bootstrapping.",
    "keywords": [
      "project structure",
      "folders",
      "features",
      "layout",
      "architecture"
    ],
    "symbols": [
      "--starter minimal",
      "create-rovixjs <name> --starter minimal",
      "base",
      "minimal",
      "package.json",
      "--starter database",
      "--database drizzle",
      "prisma",
      "mongoose",
      "create-rovixjs",
      "greeting",
      "users",
      "--database prisma",
      "prisma/schema.prisma",
      "src/database/prisma.ts",
      "src/features/users/users.service.ts",
      "--database mongoose",
      "src/database/models/user.model.ts",
      "src/database/connection.ts",
      "createmongoosefeature",
      "createmodelfeature",
      "src/features/<name>/",
      "src/shared/",
      "src/config.ts",
      "src/app.ts",
      "src/server.ts",
      "*.routes.ts",
      "routes (.routes.ts)",
      "*.controller.ts",
      "controllers (.controller.ts)",
      "*.service.ts",
      "services (.service.ts)",
      "*.repository.ts",
      "repositories (.repository.ts)",
      "*.middleware.ts",
      "middleware (.middleware.ts)",
      "*.guard.ts",
      "guards (.guard.ts)",
      "*.validator.ts",
      "validators (.validator.ts)",
      "src/database/",
      "database (src/database/)",
      "tests/",
      "*.test.ts",
      "tests (tests/, .test.ts)",
      "shared (src/shared/)",
      "definefeature(...)",
      "ordersfeature",
      "billingfeature",
      "exports",
      "dependencies: [ordersfeature]",
      "databasefeature",
      "global: true",
      "dependencies",
      "rovix generate"
    ],
    "sections": [
      {
        "id": "minimal-starter-starter-minimal",
        "title": "Minimal Starter (`--starter minimal`)",
        "text": "Generated by `create-rovixjs <name> --starter minimal`:"
      },
      {
        "text": "Total files generated: **15 files** (`base` template + `minimal` template + `package.json`)."
      },
      {
        "id": "database-starter-starter-database",
        "title": "Database Starter (`--starter database`)",
        "text": "When you pass `--starter database` with `--database drizzle`, `prisma`, or `mongoose`, `create-rovixjs` replaces the sample `greeting` feature with database wiring and a working `users` persistence feature:"
      },
      {
        "id": "drizzle-orm-variant-database-drizzle",
        "title": "Drizzle ORM Variant (`--database drizzle`)"
      },
      {
        "id": "prisma-orm-variant-database-prisma",
        "title": "Prisma ORM Variant (`--database prisma`)",
        "text": "Replaces Drizzle files with `prisma/schema.prisma`, `src/database/prisma.ts`, and Prisma-backed `src/features/users/users.service.ts`."
      },
      {
        "id": "mongoose-odm-variant-database-mongoose",
        "title": "Mongoose ODM Variant (`--database mongoose`)",
        "text": "Replaces SQL schema files with `src/database/models/user.model.ts` and `src/database/connection.ts` using `createMongooseFeature` and `createModelFeature`."
      },
      {
        "id": "scaling-into-layered-feature-modules",
        "title": "Scaling Into Layered Feature Modules",
        "text": "As your backend grows (either **Functional** or **Class-Based**), expand each folder under `src/features/<name>/` and reserve `src/shared/` strictly for truly cross-cutting helpers:"
      },
      {
        "id": "role-of-every-directory-and-layer",
        "title": "Role of Every Directory and Layer"
      },
      {
        "id": "feature-boundaries-&-encapsulation",
        "title": "Feature Boundaries & Encapsulation",
        "text": "In RovixJS, a feature created with `defineFeature(...)` acts as an explicit DI encapsulation boundary:"
      },
      {
        "id": "next-steps",
        "title": "Next Steps",
        "text": "Learn the two first-class coding styles in Functional Development and Class-Based Development. • Scaffold additional modules quickly with `rovix generate`."
      }
    ]
  },
  {
    "slug": "core-concepts",
    "title": "Core Concepts",
    "section": "Core Concepts",
    "description": "Zero-decorator constructor DI, branded tokens, unified defineProvider(), singleton/request/transient scopes, feature boundaries, and core error codes.",
    "keywords": [
      "dependency injection",
      "di",
      "tokens",
      "defineProvider",
      "defineFeature",
      "scopes"
    ],
    "symbols": [
      "@injectable",
      "@module",
      "reflect-metadata",
      "createtoken",
      "defineprovider",
      "static readonly inject",
      "definefeature",
      "adr-029",
      "erasablesyntaxonly",
      "applicationcontainer",
      "app.container",
      "static readonly inject = [token_a, token_b] as const;",
      "defineprovider({ provide, inject, factory })",
      "definefeature({ context, routes })",
      "providertoken<t>",
      "token<t>",
      "const clock_token = createtoken<clock>(\"clock\")",
      "istoken()",
      "tokenname()",
      "mailerservice",
      "providertoken<mailerservice>",
      "\"singleton\"",
      "\"singleton\" (default)",
      "\"transient\"",
      "\"request\"",
      "providerscopeerror",
      "rovix_di_scope_violation",
      "definefeature(...)",
      "exports: [...]",
      "dependencies: [peerfeature]",
      "global: true",
      "src/di-quickstart.ts",
      "@rovixjs/core",
      ". two ",
      "description",
      "string",
      "typeerror",
      "symbol",
      "defineclassprovider",
      "{ provide, usevalue, final?, initialize?, dispose? }",
      "{ provide, useexisting, final? }",
      "scope",
      "initialize(instance)",
      "dispose(instance, signal)",
      "final: true",
      "provideroverrideerror",
      "initialize",
      "dispose",
      "instance: t",
      "providerdefinition<myservice>",
      "providerdefinition<unknown>",
      "providers",
      "defineprovider<unknown>({ ... })",
      "as providerdefinition",
      "name",
      "id",
      "dependencies",
      "readonly featuredefinition[]",
      "exports",
      "readonly (classconstructor | providerdefinition)[]",
      "readonly providertoken[]",
      "global",
      "boolean",
      "context",
      "(container: container) => tcontext",
      "ctx.context",
      "compilefeatureroutes",
      "container",
      "feature.context",
      "middleware",
      "readonly unknown[]",
      "routes",
      ") compiled automatically by ",
      " at startup. *(note: callback-form functions on ",
      " are skipped by ",
      "; pass builder callbacks via ",
      " or mount ",
      "routecontext",
      "object.create(base)",
      "ctx.readjson()",
      "ctx.query",
      "ctx.getquery()",
      "ctx.state",
      "ctx.logger",
      "ctx.container",
      "object.create",
      "feature.routes",
      "readjsonbody(ctx.request)",
      "@rovixjs/node",
      "@rovixjs/router",
      "@rovixjs/http",
      "app.post(...)",
      "featuredefinition[]",
      "compiledfeatureroute[]",
      ".get<t>(token)",
      "providermissingerror",
      ".has(token)",
      ".createrequestscope(): requestscopecontainer",
      "requestscopecontainer",
      "request",
      ".dispose(signal?)",
      "src/services/mailer.service.ts",
      " in ",
      " allows ",
      "src/features/shared-audit.ts",
      "dependencies: [sharedauditfeature]",
      "audit_log_token",
      "featurevisibilityerror",
      "overrides",
      "createapplication",
      "createnodehttpapplication",
      "src/features/overrides-demo.ts",
      "request_id = createtoken<string>(\"requestid\")",
      "scope: \"request\"",
      "randomuuid()",
      "src/exercises/ex1-request-scope.ts",
      "billingfeature",
      "internal_key",
      "exports: [internal_key]",
      "reportingfeature",
      "dependencies: [billingfeature]",
      "applicationinitializationerror",
      "src/exercises/ex2-visibility.ts",
      "notificationservice",
      "src/notifications.feature.ts",
      "src/billing.feature.ts",
      "src/main.ts",
      "providercycleerror",
      "providerduplicateerror",
      "providermetadataerror",
      "featurecycleerror",
      "definecontroller"
    ],
    "sections": [
      {
        "id": "1-learn-why-dependency-injection-without-decorators-exists",
        "title": "1. Learn: Why Dependency Injection Without Decorators Exists",
        "text": "**RovixJS** solves modularity and testability without decorator magic (`@Injectable`, `@Module`) or runtime reflection (`reflect-metadata`). Instead, dependencies are declared explicitly using typed tokens (`createToken`"
      },
      {
        "text": "At application startup — never during request handling — RovixJS builds the entire dependency graph, detects cycles, catches singleton-depending-on-request scope bugs, verifies feature export visibility, and compiles all"
      },
      {
        "text": "Key benefits:"
      },
      {
        "id": "2-understand-parity-tokens-scopes-&-encapsulation",
        "title": "2. Understand: Parity, Tokens, Scopes & Encapsulation"
      },
      {
        "id": "functional-&-class-parity",
        "title": "Functional & Class Parity",
        "text": "Both styles compile to the exact same internal graph and execute with equal runtime guarantees:"
      },
      {
        "id": "branded-tokens-&-class-tokens-providertokent",
        "title": "Branded Tokens & Class Tokens (`ProviderToken<T>`)",
        "text": "Every provider is keyed by a `ProviderToken<T>`:"
      },
      {
        "id": "provider-scopes",
        "title": "Provider Scopes"
      },
      {
        "text": "If a `\"singleton\"` attempts to inject a `\"request\"`-scoped provider, RovixJS rejects startup with `ProviderScopeError` (`ROVIX_DI_SCOPE_VIOLATION`)."
      },
      {
        "id": "feature-encapsulation-boundaries",
        "title": "Feature Encapsulation Boundaries",
        "text": "Providers declared inside a `defineFeature(...)` module are **private to that feature** unless:"
      },
      {
        "id": "3-quick-start-complete-feature-+-functional-route-slice",
        "title": "3. Quick Start: Complete Feature + Functional Route Slice",
        "text": "**File:** `src/di-quickstart.ts`"
      },
      {
        "id": "4-explore-api-core-di-&-feature-primitives",
        "title": "4. Explore API: Core DI & Feature Primitives"
      },
      {
        "id": "createtoken-@rovixjscore",
        "title": "`createToken` (`@rovixjs/core`)",
        "text": "Creates a unique, branded DI token carrying TypeScript type `T`. Two `createToken(\"Clock\")` calls produce distinct tokens."
      },
      {
        "text": "**Parameters**: `description` (`string`, must be non-empty; throws `TypeError` otherwise). • **Returns**: Frozen `Token<T>` object with unique `symbol` identity and readable description."
      },
      {
        "id": "defineprovider-@rovixjscore",
        "title": "`defineProvider` (`@rovixjs/core`)",
        "text": "Unified factory declaring a frozen provider definition (never `defineClassProvider` or separate per-strategy helpers)."
      },
      {
        "text": "Four mutually exclusive strategies:"
      },
      {
        "text": "Defaults: `scope` defaults to `\"singleton\"`. Lifecycle hooks `initialize(instance)` and `dispose(instance, signal)` run automatically on startup and shutdown. Setting `final: true` prevents test overrides (`ProviderOverr"
      },
      {
        "text": "**TypeScript Variance Note**: Because `initialize` and `dispose` accept `instance: T` contravariantly, concrete `ProviderDefinition<MyService>` values do not implicitly widen to `ProviderDefinition<unknown>` when placed "
      },
      {
        "id": "definefeature-@rovixjscore",
        "title": "`defineFeature` (`@rovixjs/core`)",
        "text": "Defines a cohesive domain module (`name` string — not `id`) with private providers, explicit dependencies, exported tokens, middleware, and routes."
      },
      {
        "text": "**Key Properties**: • `name` (`string`, required non-empty)"
      },
      {
        "text": "**Functional Feature Routes & Prototype-Wrapped `RouteContext`**: When a feature defines both `context` and functional `routes`, `compileFeatureRoutes` wraps incoming `RouteContext` via `Object.create(base)` to attach `c"
      },
      {
        "id": "compilefeatureroutes-@rovixjscore",
        "title": "`compileFeatureRoutes` (`@rovixjs/core`)",
        "text": "Low-level compiler converting `FeatureDefinition[]` into `CompiledFeatureRoute[]` bound to a `Container`. Used internally by `@rovixjs/node`; direct callers can inspect compiled routes in custom runners."
      },
      {
        "id": "5-class-and-container-contracts",
        "title": "5. Class and Container Contracts",
        "text": "**`Container`**: `.get<T>(token)` resolves a provider synchronously (throwing `ProviderMissingError` if unregistered or non-visible across feature boundaries) and `.has(token)` checks existence. • **`ApplicationContainer"
      },
      {
        "id": "independent-class-di-example",
        "title": "Independent Class DI Example",
        "text": "**File:** `src/services/mailer.service.ts`"
      },
      {
        "text": "Passing `[defineProvider({ provide: MAIL_CONFIG_TOKEN, useValue: { fromAddress: \"noreply@rovixjs.dev\" } }), MailerService]` in `providers` allows `container.get(MailerService)` directly — no extra token required unless y"
      },
      {
        "id": "6-practical-examples",
        "title": "6. Practical Examples"
      },
      {
        "id": "example-1-cross-feature-exports-and-encapsulation",
        "title": "Example 1: Cross-Feature Exports and Encapsulation",
        "text": "**File:** `src/features/shared-audit.ts`"
      },
      {
        "text": "Another feature lists `dependencies: [sharedAuditFeature]` and can resolve `AUDIT_LOG_TOKEN`, while unexported providers remain private (`FeatureVisibilityError` if referenced across boundaries)."
      },
      {
        "id": "example-2-replacing-providers-with-overrides-in-tests",
        "title": "Example 2: Replacing Providers with `overrides` in Tests",
        "text": "Tests can replace or disable features or individual providers using `overrides` on `createApplication` or `createNodeHttpApplication`, unless a provider sets `final: true` (`ProviderOverrideError`):"
      },
      {
        "text": "**File:** `src/features/overrides-demo.ts`"
      },
      {
        "id": "7-practice-progressive-exercises",
        "title": "7. Practice: Progressive Exercises"
      },
      {
        "id": "exercise-1-beginner-per-request-counter-request-scope",
        "title": "Exercise 1 (Beginner): Per-Request Counter (`\"request\"` Scope)",
        "text": "**Objective**: Observe lifetime isolation between `\"singleton\"` and `\"request\"` scopes. • **Requirements**:"
      },
      {
        "id": "exercise-2-intermediate-feature-boundary-protection",
        "title": "Exercise 2 (Intermediate): Feature Boundary Protection",
        "text": "**Objective**: Verify RovixJS blocks unexported provider access between features. • **Requirements**:"
      },
      {
        "text": "**File:** `src/exercises/ex1-request-scope.ts`"
      },
      {
        "text": "**File:** `src/exercises/ex2-visibility.ts`"
      },
      {
        "id": "8-build-notification-and-billing-feature-suite-mini-project",
        "title": "8. Build: Notification and Billing Feature Suite Mini-Project"
      },
      {
        "id": "objective",
        "title": "Objective",
        "text": "Combine an exported `NotificationService` feature with a consuming `billingFeature` using class constructor DI (`static readonly inject`) and functional feature route context (`readJsonBody(ctx.request)`)."
      },
      {
        "id": "directory-structure",
        "title": "Directory Structure"
      },
      {
        "id": "complete-source-files",
        "title": "Complete Source Files",
        "text": "**File:** `src/notifications.feature.ts`"
      },
      {
        "text": "**File:** `src/billing.feature.ts`"
      },
      {
        "text": "**File:** `src/main.ts`"
      },
      {
        "id": "9-real-core-di-&-feature-error-reference",
        "title": "9. Real Core DI & Feature Error Reference",
        "text": "Every error class below is exported directly from `@rovixjs/core`:"
      },
      {
        "id": "10-next-steps",
        "title": "10. Next Steps",
        "text": "Application Lifecycle — Learn how Core and Node HTTP states interact during startup and shutdown. • HTTP & Routing — Wire class controllers (`defineController`) and radix routes cleanly."
      }
    ]
  },
  {
    "slug": "application-lifecycle",
    "title": "Application Lifecycle",
    "section": "Core Concepts",
    "description": "Separate Core ApplicationState (created/initializing/ready/shuttingDown/stopped/failed) and Node HttpServerState (idle/starting/listening/closing/closed/failed), rollback, and probes.",
    "keywords": [
      "lifecycle",
      "ApplicationState",
      "HttpServerState",
      "initialize",
      "shutdown",
      "listen",
      "health"
    ],
    "symbols": [
      "adr-023",
      "adr-027",
      "@rovixjs/core",
      "node:http",
      "@rovixjs/node",
      "@rovixjs/http",
      "httpserverstate",
      "applicationstate",
      "\"created\"",
      "\"initializing\"",
      "\"ready\"",
      "\"shuttingdown\"",
      "\"stopped\"",
      "\"failed\"",
      "\"idle\"",
      "\"starting\"",
      "\"listening\"",
      "\"closing\"",
      "\"closed\"",
      "\"running\"",
      "\"uninitialized\"",
      "app.start()",
      "created",
      "initializing",
      "ready",
      "shuttingdown",
      "failed",
      "stopped",
      "createnodehttpapplication",
      "app.address === undefined",
      "app.listen(port, host)",
      "app.initialize()",
      "options.initialize(context)",
      "\"http:node-server\"",
      "resourcemanager",
      "server.state",
      "127.0.0.1:3000",
      "http: { port: 0 }",
      "port: 0",
      "app.handle(req)",
      "eaddrinuse",
      "app.state",
      "createapplication()",
      "createrouter()",
      "app.shutdown()",
      "app.close(signal)",
      "shutdowntimeoutms",
      "abortsignal",
      "closeallconnections()",
      "app.state === \"stopped\"",
      "server.state === \"closed\"",
      "src/lifecycle-quickstart.ts",
      "createapplication",
      "configuration",
      "configurationdefinition<t>",
      "features",
      "providers",
      "overrides",
      "initialize",
      "): startup hook receiving ",
      ", ",
      ", and compiled ",
      "logger",
      "corelogger",
      "rollbacktimeoutms",
      "number",
      "10_000",
      "rangeerror",
      "islifecycletransitionallowed",
      "src/check-transitions.ts",
      "coreapplication<t>",
      "app.configuration",
      "configurationsnapshot<t> | undefined",
      "app.container",
      "applicationcontainer | undefined",
      "app.routes",
      "readonly compiledfeatureroute[]",
      "app.failure",
      "app.initialize(): promise<void>",
      "\"created\" -> \"initializing\" -> \"ready\"",
      "1–128",
      "app.shutdown(): promise<void>",
      "app.close(signal?)",
      "nodehttpapplication",
      "src/rollback-demo.ts",
      "src/signal-shutdown.ts",
      "\"first-resource\"",
      "\"second-resource\"",
      "initialize(context)",
      "dispose()",
      "initialize()",
      "shutdown()",
      "[\"second-resource\", \"first-resource\"]",
      "src/exercises/ex1-reverse-cleanup.ts",
      "shutdowntimeoutms: 50",
      "dispose(signal)",
      "signal.addeventlistener(\"abort\", ...)",
      "await app.shutdown()",
      "applicationshutdownerror",
      "app.state === \"failed\"",
      "src/exercises/ex2-abort-timeout.ts",
      "context.registerresource",
      "src/telemetry-worker.ts",
      "src/server.ts",
      "app.state === \"running\"",
      "resourceregistrationerror",
      "resourceregistrationerror during shutdown",
      "lifecyclestateerror: cannot initialize ... stopped",
      "process hangs after await app.shutdown()",
      "mutating routes after startup fails",
      "/health/live",
      "/health/ready"
    ],
    "sections": [
      {
        "id": "1-learn-why-rovixjs-separates-core-and-http-lifecycles",
        "title": "1. Learn: Why RovixJS Separates Core and HTTP Lifecycles",
        "text": "Production services must start deterministically, validate configuration and dependencies before serving traffic, roll back partial startup if initialization fails, and drain active HTTP responses cleanly on shutdown."
      },
      {
        "text": "RovixJS achieves this through `ADR-023` and `ADR-027` by **decoupling Core application orchestration from HTTP transport**:"
      },
      {
        "text": "**Critical State Facts**: 1. Core `ApplicationState` has **6 states**: `\"created\"`, `\"initializing\"`, `\"ready\"`, `\"shuttingDown\"`, `\"stopped\"`, `\"failed\"`. 2. Node HTTP `HttpServerState` has **6 separate states**: `\"idle"
      },
      {
        "id": "2-understand-state-machines-&-transactional-rollback",
        "title": "2. Understand: State Machines & Transactional Rollback"
      },
      {
        "id": "core-applicationstate-machine",
        "title": "Core `ApplicationState` Machine"
      },
      {
        "id": "node-httpserverstate-machine",
        "title": "Node `HttpServerState` Machine"
      },
      {
        "id": "how-createnodehttpapplication-bridges-both-lifecycles",
        "title": "How `createNodeHttpApplication` Bridges Both Lifecycles",
        "text": "**Construction (`\"created\"` / `\"idle\"`)**: Zero side effects; no TCP port opened (`app.address === undefined`). • **Initialization (`app.listen(port, host)` or `app.initialize()`)**:"
      },
      {
        "id": "3-quick-start-headless-core-worker-lifecycle",
        "title": "3. Quick Start: Headless Core Worker Lifecycle",
        "text": "**File:** `src/lifecycle-quickstart.ts`"
      },
      {
        "text": "Expected output:"
      },
      {
        "id": "4-explore-api-lifecycle-functions-&-application-contracts",
        "title": "4. Explore API: Lifecycle Functions & Application Contracts"
      },
      {
        "id": "createapplication-@rovixjscore",
        "title": "`createApplication` (`@rovixjs/core`)"
      },
      {
        "text": "**`configuration`** (`ConfigurationDefinition<T>`, **required**): Validated before providers start. • **`features`**, **`providers`**, **`overrides`**: Feature modules, top-level providers, and test replacements."
      },
      {
        "id": "islifecycletransitionallowed-@rovixjscore",
        "title": "`isLifecycleTransitionAllowed` (`@rovixjs/core`)",
        "text": "**File:** `src/check-transitions.ts`"
      },
      {
        "id": "properties-&-methods-on-coreapplicationt",
        "title": "Properties & Methods on `CoreApplication<T>`",
        "text": "`app.state`: `\"created\" | \"initializing\" | \"ready\" | \"shuttingDown\" | \"stopped\" | \"failed\"`. • `app.configuration`: `ConfigurationSnapshot<T> | undefined`."
      },
      {
        "id": "5-practical-examples",
        "title": "5. Practical Examples"
      },
      {
        "id": "example-1-automatic-startup-rollback-proof",
        "title": "Example 1: Automatic Startup Rollback Proof",
        "text": "**File:** `src/rollback-demo.ts`"
      },
      {
        "id": "example-2-explicit-signal-shutdown-&-readiness-probe",
        "title": "Example 2: Explicit Signal Shutdown & Readiness Probe",
        "text": "**File:** `src/signal-shutdown.ts`"
      },
      {
        "id": "6-practice-progressive-exercises",
        "title": "6. Practice: Progressive Exercises"
      },
      {
        "id": "exercise-1-beginner-ordered-resource-cleanup",
        "title": "Exercise 1 (Beginner): Ordered Resource Cleanup",
        "text": "**Objective**: Verify reverse disposal order for multiple registered resources. • **Requirements**:"
      },
      {
        "id": "exercise-2-intermediate-cooperative-abortsignal-deadline",
        "title": "Exercise 2 (Intermediate): Cooperative `AbortSignal` Deadline",
        "text": "**Objective**: Observe timeout cancellation when a slow resource refuses to close. • **Requirements**:"
      },
      {
        "text": "**File:** `src/exercises/ex1-reverse-cleanup.ts`"
      },
      {
        "text": "**File:** `src/exercises/ex2-abort-timeout.ts`"
      },
      {
        "id": "7-build-worker-and-graceful-http-drain-service-mini-project",
        "title": "7. Build: Worker and Graceful HTTP Drain Service Mini-Project"
      },
      {
        "id": "objective",
        "title": "Objective",
        "text": "Manage an interval worker via `context.registerResource` inside a Node HTTP API so both startup and graceful shutdown leave zero leaked timers or open sockets."
      },
      {
        "id": "directory-structure",
        "title": "Directory Structure"
      },
      {
        "id": "complete-source-files",
        "title": "Complete Source Files",
        "text": "**File:** `src/telemetry-worker.ts`"
      },
      {
        "text": "**File:** `src/server.ts`"
      },
      {
        "text": "Expected output:"
      },
      {
        "id": "8-common-mistakes-&-troubleshooting",
        "title": "8. Common Mistakes & Troubleshooting"
      },
      {
        "id": "9-next-steps",
        "title": "9. Next Steps",
        "text": "Configuration — Validate and freeze application configuration before `\"ready\"`. • Production Deployment — Configure `/health/live`, `/health/ready`, and container termination grace periods."
      }
    ]
  },
  {
    "slug": "configuration",
    "title": "Configuration",
    "section": "Core Concepts",
    "description": "Async configuration validation via createConfigurationSnapshot(), deep-frozen config.get(), and automatic secretPaths redaction via config.redacted().",
    "keywords": [
      "configuration",
      "config",
      "createConfigurationSnapshot",
      "secretPaths",
      "redacted"
    ],
    "symbols": [
      "process.env[\"port\"]",
      "@rovixjs/core",
      "createconfigurationsnapshot",
      "configurationsnapshot<t>",
      "adr-024",
      "secretpaths",
      "definition.validate(mergedinput)",
      "configurationvalidationerror",
      "rovix_core_configuration_invalid",
      "__proto__",
      "constructor",
      "prototype",
      "configurationvalueerror",
      "rovix_core_configuration_value_invalid",
      "snapshot.get()",
      "deepreadonly<t>",
      "snapshot.redacted()",
      "json.stringify(snapshot)",
      "\"[redacted]\"",
      "src/config-quickstart.ts",
      "defaults",
      "input",
      "validate",
      "configurationdefinition<t>",
      "unknown",
      "readonly configurationpath[]",
      "[\"auth\", \"jwtsecret\"]",
      "[\"webhooks\", 0, \"secret\"]",
      ".redacted()",
      ".tojson()",
      "(input: unknown) => promise<t> | t",
      "validate()",
      "get()",
      "typeerror",
      "redacted()",
      "tojson()",
      "toredactedjson",
      "process.env",
      "src/config/load-config.ts",
      "configurationsnapshot",
      "{ service: \"billing\", webhooks: [{ secret: \"whsec_123\" }] }",
      "secretpaths: [[\"webhooks\", 0, \"secret\"]]",
      "snapshot.get().webhooks[0]?.secret",
      "\"whsec_123\"",
      "src/exercises/ex1-redact-array.ts",
      "app.initialize()",
      "port: -5",
      "createapplication({ configuration: ... })",
      "applicationinitializationerror",
      ".cause instanceof configurationvalidationerror",
      "app.state === \"failed\"",
      "src/exercises/ex2-invalid-config.ts",
      "configurationdefinition",
      "get /debug/config",
      "app.configuration?.redacted()",
      "src/server.ts",
      "configurationvalueerror on input object",
      "app.configuration.get()",
      "secret field still visible in json logs",
      "redactdatabaseurl"
    ],
    "sections": [
      {
        "id": "1-learn-why-configuration-snapshots-exist",
        "title": "1. Learn: Why Configuration Snapshots Exist",
        "text": "Reading raw `process.env[\"PORT\"]` strings scattered across route handlers causes silent coercion bugs, late production crashes, and accidental credential leaks in crash diagnostics or JSON dumps."
      },
      {
        "text": "`@rovixjs/core` handles configuration deterministically through `createConfigurationSnapshot` and `ConfigurationSnapshot<T>` (`ADR-024`): merging defaults safely, validating upfront before ports open, freezing nested obj"
      },
      {
        "id": "2-understand-four-snapshot-safety-guarantees",
        "title": "2. Understand: Four Snapshot Safety Guarantees",
        "text": "**Startup-Time Validation**: Configuration passes through `definition.validate(mergedInput)` at initialization. Errors throw `ConfigurationValidationError` (`ROVIX_CORE_CONFIGURATION_INVALID`) before opening sockets or p"
      },
      {
        "id": "3-quick-start",
        "title": "3. Quick Start",
        "text": "**File:** `src/config-quickstart.ts`"
      },
      {
        "text": "Expected output:"
      },
      {
        "id": "4-explore-api-functions-&-configurationsnapshott",
        "title": "4. Explore API: Functions & `ConfigurationSnapshot<T>`"
      },
      {
        "id": "createconfigurationsnapshot-@rovixjscore",
        "title": "`createConfigurationSnapshot` (`@rovixjs/core`)",
        "text": "Single-argument async factory merging optional `defaults` and `input`, running `validate`, and returning an immutable `ConfigurationSnapshot<T>`."
      },
      {
        "text": "**Parameters (`ConfigurationDefinition<T>`)**: • `defaults` (`unknown`, optional): Base configuration object merged recursively with `input` (`input` overrides `defaults`)."
      },
      {
        "id": "configurationsnapshott-@rovixjscore",
        "title": "`ConfigurationSnapshot<T>` (`@rovixjs/core`)"
      },
      {
        "text": "**`get()`**: Zero-argument accessor returning deeply frozen `DeepReadonly<T>`. Attempting mutation throws a runtime `TypeError`. • **`redacted()`**: Clones the validated value and replaces every path listed in `secretPat"
      },
      {
        "id": "5-practical-example-loading-processenv-into-a-typed-schema",
        "title": "5. Practical Example: Loading `process.env` into a Typed Schema",
        "text": "**File:** `src/config/load-config.ts`"
      },
      {
        "id": "6-practice-progressive-exercises",
        "title": "6. Practice: Progressive Exercises"
      },
      {
        "id": "exercise-1-beginner-redact-nested-array-credentials",
        "title": "Exercise 1 (Beginner): Redact Nested Array Credentials",
        "text": "**Objective**: Redact sensitive entries inside nested arrays. • **Requirements**:"
      },
      {
        "id": "exercise-2-intermediate-handle-configurationvalidationerror-at-startup",
        "title": "Exercise 2 (Intermediate): Handle `ConfigurationValidationError` at Startup",
        "text": "**Objective**: Confirm invalid configuration aborts `app.initialize()` before opening ports. • **Requirements**:"
      },
      {
        "text": "**File:** `src/exercises/ex1-redact-array.ts`"
      },
      {
        "text": "**File:** `src/exercises/ex2-invalid-config.ts`"
      },
      {
        "id": "7-build-secret-safe-service-configuration-pipeline-mini-project",
        "title": "7. Build: Secret-Safe Service Configuration Pipeline Mini-Project"
      },
      {
        "id": "objective",
        "title": "Objective",
        "text": "Integrate `ConfigurationDefinition` into a Node HTTP application exposing `GET /debug/config` safely with `app.configuration?.redacted()` while reading unredacted values internally."
      },
      {
        "id": "directory-structure",
        "title": "Directory Structure"
      },
      {
        "text": "**File:** `src/server.ts`"
      },
      {
        "id": "expected-result",
        "title": "Expected Result"
      },
      {
        "id": "8-common-mistakes-&-troubleshooting",
        "title": "8. Common Mistakes & Troubleshooting"
      },
      {
        "id": "9-next-steps",
        "title": "9. Next Steps",
        "text": "Application Lifecycle — See when configuration initializes relative to providers and sockets. • Database Integration — Redact database connection strings safely with `redactDatabaseUrl`."
      }
    ]
  },
  {
    "slug": "functional-development",
    "title": "Functional Development (Track A)",
    "section": "Programming Styles",
    "description": "Complete functional architecture track: factories, closures, functional features, middleware, guards, validators, repositories, testing, and Users CRUD API.",
    "keywords": [
      "functional",
      "factories",
      "feature.context",
      "middleware",
      "guards",
      "users crud"
    ],
    "symbols": [
      "this",
      "object.freeze({ ... })",
      "feature",
      "routecontext",
      "httpresponse",
      "ctx.json(...)",
      "ctx.empty(...)",
      "defineprovider",
      "dispose",
      "createtoken<t>",
      "factory",
      "inject",
      "definefeature",
      "class",
      "src/functional/feature-basics.ts",
      "clockfeature",
      "dependencies: [clockfeature]",
      "clock_token",
      "inject: [clock_token]",
      "app.container?.get(clock_token)",
      "defineprovider<unknown>(...) as providerdefinition",
      "\"strictfunctiontypes\": true",
      "providerdefinition<t>",
      "initialize?(instance: t)",
      "dispose?(instance: t)",
      "providerdefinition<clockservice>",
      "providerdefinition<unknown>[]",
      "registeruserroutes(app)",
      "app.group",
      "ctx.readjson()",
      "ctx.getquery()",
      "ctx.state",
      "ctx.logger",
      "ctx.container",
      "defaulthandlercontext",
      "context",
      "feature.routes",
      "feature.context",
      "context(container)",
      "routes",
      "object.create(basecontext)",
      "#body",
      "#query",
      "#state",
      "#extra",
      "#fields",
      "typeerror",
      "readjsonbody(ctx.request)",
      "@rovixjs/http",
      "new url(ctx.request.url, \"http://localhost\").searchparams",
      "app.get/post(...)",
      "src/functional/context-routes.ts",
      "feature.context(container)",
      "\"singleton\"",
      "\"transient\"",
      "\"request\"",
      "httpmiddleware<routecontext>",
      "(value: unknown) => output",
      "validationschema",
      "validaterequest",
      "createvalidationmiddleware",
      "validaterequest(raw, parsecreatetaskinput)",
      "createvalidationmiddleware({ body: parsecreatetaskinput })",
      "compilevalidator",
      "validationerror",
      "error",
      "databaseconnection",
      "src/functional/user-repository-pattern.ts",
      "createtoken",
      "createuservalidator",
      "updateuservalidator",
      "get /api/users",
      "get /api/users/:id",
      "post /api/users",
      "patch /api/users/:id",
      "delete /api/users/:id",
      "400",
      "404",
      "409",
      "app.handle(req)",
      "src/functional/users-api.ts",
      "createnodehttpapplication.initialize()",
      "http.host",
      "http.port",
      "127.0.0.1:3000",
      "http: { port: 0 }",
      "users-api.ts",
      "src/functional/users-api.verify.ts",
      "createusersservice(mockrepo)",
      "src/functional/users-api.test.ts",
      "src/features/users/",
      "users.repository.ts",
      "users.service.ts",
      "users.validator.ts",
      "users.routes.ts",
      "users.feature.ts",
      "exports: [...]",
      "object.freeze",
      "erasablesyntaxonly",
      "defineprovider({ factory, inject })",
      "app.group(...)",
      "() => app.container!.get(...)",
      "app.initialize()",
      "static readonly inject"
    ],
    "sections": [
      {
        "id": "1-functional-philosophy-in-rovixjs",
        "title": "1. Functional Philosophy in RovixJS",
        "text": "Functional RovixJS applications avoid class hierarchies, mutable `this` state, and reflection metadata in favor of:"
      },
      {
        "id": "2-functional-feature-definitions-&-dependency-access",
        "title": "2. Functional Feature Definitions & Dependency Access",
        "text": "In a functional codebase, `createToken<T>` + `defineProvider` (`factory` + `inject`) + `defineFeature` compose dependency graphs cleanly without writing a single `class`:"
      },
      {
        "text": "**File:** `src/functional/feature-basics.ts`"
      },
      {
        "text": "Consuming features depend on `clockFeature` via `dependencies: [clockFeature]` and resolve `CLOCK_TOKEN` through `inject: [CLOCK_TOKEN]` in downstream factories or via `app.container?.get(CLOCK_TOKEN)`."
      },
      {
        "text": "**Why `defineProvider<unknown>(...) as ProviderDefinition`?** Under TypeScript `\"strictFunctionTypes\": true`, `ProviderDefinition<T>` is contravariant in its optional lifecycle hooks (`initialize?(instance: T)` and `disp"
      },
      {
        "id": "3-functional-route-handlers-&-feature-context",
        "title": "3. Functional Route Handlers & Feature Context",
        "text": "You can organize functional HTTP endpoints in two ways:"
      },
      {
        "text": "**Critical Runtime Rule for `feature.context` Handlers** When a feature defines `context(container)` AND declares object-form `routes`, RovixJS wraps `RouteContext` with `Object.create(baseContext)`. Because internal `De"
      },
      {
        "text": "Here is the safe `feature.context` pattern:"
      },
      {
        "text": "**File:** `src/functional/context-routes.ts`"
      },
      {
        "text": "Remember that `feature.context(container)` executes **once at application startup**, so it must only resolve `\"singleton\"` (or root `\"transient\"`) tokens—never `\"request\"`-scoped tokens."
      },
      {
        "id": "4-functional-middleware-guards-and-validators",
        "title": "4. Functional Middleware, Guards, and Validators",
        "text": "In RovixJS, **middleware** (`HttpMiddleware<RouteContext>`), **guards**, and **validators** are all composable functions:"
      },
      {
        "id": "functional-middleware",
        "title": "Functional Middleware"
      },
      {
        "id": "functional-guard",
        "title": "Functional Guard"
      },
      {
        "id": "functional-validator",
        "title": "Functional Validator",
        "text": "Functions taking `(value: unknown) => Output` (or objects implementing `ValidationSchema` or Standard Schema v1) plug directly into `validateRequest` or `createValidationMiddleware`:"
      },
      {
        "text": "When calling `validateRequest(raw, parseCreateTaskInput)` inside a handler or `createValidationMiddleware({ body: parseCreateTaskInput })`, `compileValidator` converts thrown `ValidationError` instances or plain `Error` "
      },
      {
        "id": "5-functional-database-integration-&-repository-functions",
        "title": "5. Functional Database Integration & Repository Functions",
        "text": "Instead of stateful classes, pass your Drizzle/Prisma/Mongoose client (or `DatabaseConnection`) into a factory returning pure data functions:"
      },
      {
        "text": "**File:** `src/functional/user-repository-pattern.ts`"
      },
      {
        "id": "6-complete-runnable-example-functional-users-api",
        "title": "6. Complete Runnable Example: Functional Users API",
        "text": "Below is the complete **Users CRUD API** built in pure Functional style—covering:"
      },
      {
        "text": "**File:** `src/functional/users-api.ts`"
      },
      {
        "text": "Note that `createNodeHttpApplication.initialize()` binds `http.host` / `http.port` (default `127.0.0.1:3000`). Keeping verification inside a dedicated entrypoint with `http: { port: 0 }` keeps `users-api.ts` side-effect-"
      },
      {
        "text": "**File:** `src/functional/users-api.verify.ts`"
      },
      {
        "id": "7-testing-functional-components-&-scaling-large-apps",
        "title": "7. Testing Functional Components & Scaling Large Apps"
      },
      {
        "id": "unit-testing-pure-factories",
        "title": "Unit Testing Pure Factories",
        "text": "Because `createUsersService(mockRepo)` has no framework wrapper or container dependency, you can test domain logic directly in milliseconds:"
      },
      {
        "text": "**File:** `src/functional/users-api.test.ts`"
      },
      {
        "id": "organizing-large-functional-applications",
        "title": "Organizing Large Functional Applications",
        "text": "Keep each feature folder (`src/features/users/`) split into `users.repository.ts`, `users.service.ts`, `users.validator.ts`, `users.routes.ts`, and `users.feature.ts`. • Export only public **service tokens** via `exports"
      },
      {
        "id": "8-best-practices-&-limitations-of-functional-style",
        "title": "8. Best Practices & Limitations of Functional Style"
      },
      {
        "id": "strengths",
        "title": "Strengths",
        "text": "Minimal syntactic noise (`Object.freeze` objects, zero `this` binding bugs, zero `erasableSyntaxOnly` constructor pitfalls). • Trivial unit testing without instantiating DI containers."
      },
      {
        "id": "limitations-to-watch",
        "title": "Limitations to Watch",
        "text": "**Explicit Container Handoff for Dynamic Route Groups**: Functional route groups inside `app.group(...)` should capture a container getter (`() => app.container!.get(...)`) resolved when handlers run (after `app.initiali"
      },
      {
        "id": "next-steps",
        "title": "Next Steps",
        "text": "Explore Class-Based Development (Track B) to compare the exact same Users API built with controllers, classes, and `static readonly inject`. • Read Choosing Between Functional & Class Styles for architecture recommendati"
      }
    ]
  },
  {
    "slug": "class-based-development",
    "title": "Class-Based Development (Track B)",
    "section": "Programming Styles",
    "description": "Complete class-based architecture track: controllers, services, repositories, static readonly inject, erasableSyntaxOnly rules, and Users CRUD API.",
    "keywords": [
      "class",
      "controller",
      "defineController",
      "static readonly inject",
      "erasableSyntaxOnly"
    ],
    "symbols": [
      "list",
      "getbyid",
      "create",
      "update",
      "remove",
      "static readonly inject",
      "static readonly inject = [token_a, token_b] as const",
      "erasablesyntaxonly",
      "constructor(...)",
      "constructor(private readonly x)",
      "definecontroller",
      "@get()",
      "definecontroller({ controller, prefix, routes })",
      "\"method /path\"",
      "src/class-based/di-basics.ts",
      "defineprovider<unknown>",
      "erasablesyntaxonly: true",
      "\"erasablesyntaxonly\": true",
      "readonly #repo: ...;",
      "private readonly repo: ...;",
      "constructor(private readonly repo: ...)",
      "defineprovider<unknown>(...) as providerdefinition",
      "\"strictfunctiontypes\": true",
      "providerdefinition<t>",
      "initialize?(instance: t)",
      "dispose?(instance: t)",
      "providerdefinition<loggerport>",
      "providerdefinition<unknown>[]",
      "defineprovider",
      "userrepository",
      "providers: [userrepository]",
      "createtoken<iuserrepository>",
      "\"singleton\"",
      "app.initialize()",
      "app.shutdown()",
      "\"transient\"",
      "get()",
      "\"request\"",
      "container.createrequestscope()",
      "feature.context",
      "providerscopeerror",
      "@rovixjs/router",
      "app.group(\"/api\", (routes) => routes.controller(...))",
      "application.container",
      "app.controller(def, { prefix })",
      "feature.routes",
      "), and include the controller class in **",
      "** so the di container resolves ",
      " automatically instead of invoking ",
      "src/class-based/audit-controller.ts",
      "as unknown as classconstructor",
      "classconstructor<t>",
      "new (...args: readonly unknown[]) => t",
      "constructor(audit: auditservice)",
      "nonemptyemailvalidator",
      "{ validate(value) => validationresult }",
      "validaterequest(payload, new nonemptyemailvalidator())",
      "usersservice",
      "userscontroller",
      "definefeature",
      "createuservalidator",
      "patchuservalidator",
      "validationschema",
      "app.controller(...)",
      "get /api/users",
      "get /api/users/:id",
      "post /api/users",
      "patch /api/users/:id",
      "delete /api/users/:id",
      "app.handle(req)",
      "src/class-based/users-api.ts",
      "users-override.test.ts",
      "src/class-based/users-api.verify.ts",
      "user_repository_token",
      "overrides",
      "src/class-based/users-override.test.ts",
      "new userscontroller(...)",
      "new userscontroller(stubservice)",
      "controller -> service -> repository",
      "feature.routes.controller",
      "providermetadataerror",
      "constructor(private readonly x: t)",
      "mycontroller as unknown as classconstructor",
      "...args: readonly unknown[]"
    ],
    "sections": [
      {
        "id": "1-class-based-philosophy-in-rovixjs",
        "title": "1. Class-Based Philosophy in RovixJS",
        "text": "Class-based modules appeal to developers who prefer cohesive object encapsulation, explicit method groups (`list`, `getById`, `create`, `update`, `remove`), and automatic constructor dependency wiring:"
      },
      {
        "id": "2-constructor-dependency-injection-&-static-readonly-inject",
        "title": "2. Constructor Dependency Injection & `static readonly inject`",
        "text": "Every injectable class lists its constructor dependencies in `static readonly inject`:"
      },
      {
        "text": "**File:** `src/class-based/di-basics.ts`"
      },
      {
        "text": "**Avoid TypeScript Parameter Properties & Understand `defineProvider<unknown>`** - **Explicit Fields (`erasableSyntaxOnly: true`)**: RovixJS compiles packages with `\"erasableSyntaxOnly\": true` so code works cleanly with "
      },
      {
        "id": "3-tokens-defineprovider-scopes-&-feature-encapsulation",
        "title": "3. Tokens, `defineProvider`, Scopes & Feature Encapsulation",
        "text": "When you want interface-driven loose coupling (e.g., swapping a Drizzle repository for an in-memory double in tests):"
      },
      {
        "id": "4-class-controllers-middleware-&-mounting-rules",
        "title": "4. Class Controllers, Middleware & Mounting Rules",
        "text": "Use `defineController` from `@rovixjs/router` to pair a controller class with a path prefix, middleware, and route action map."
      },
      {
        "text": "**Controller Mounting & DI Container Visibility** `app.group(\"/api\", (routes) => routes.controller(...))` registers nested paths inside a sub-group registry that does **not** forward `application.container`. Always mount"
      },
      {
        "text": "**File:** `src/class-based/audit-controller.ts`"
      },
      {
        "text": "**Why `as unknown as ClassConstructor`?** `@rovixjs/router`'s `ClassConstructor<T>` is typed as `new (...args: readonly unknown[]) => T`, whereas concrete controllers declare strongly typed constructor parameters (`const"
      },
      {
        "id": "class-based-middleware-guards-&-validators",
        "title": "Class-Based Middleware, Guards & Validators",
        "text": "Classes encapsulate reusable stateful or configurable policies without decorators:"
      },
      {
        "text": "Notice how `NonEmptyEmailValidator` implements `{ validate(value) => ValidationResult }` cleanly, plugging straight into `validateRequest(payload, new NonEmptyEmailValidator())` or `createValidationMiddleware({ body: new"
      },
      {
        "id": "5-complete-runnable-example-class-based-users-api",
        "title": "5. Complete Runnable Example: Class-Based Users API",
        "text": "Compare this directly line-for-line against the Functional Development (Track A) Users API:"
      },
      {
        "text": "**File:** `src/class-based/users-api.ts`"
      },
      {
        "text": "Keeping verification inside a dedicated entrypoint prevents `users-override.test.ts` from executing side effects on import:"
      },
      {
        "text": "**File:** `src/class-based/users-api.verify.ts`"
      },
      {
        "id": "6-testing-class-based-components-&-di-overrides",
        "title": "6. Testing Class-Based Components & DI Overrides",
        "text": "Because every dependency enters through `constructor(...)`, you can swap internal providers such as `USER_REPOSITORY_TOKEN` globally using `overrides` without touching production code:"
      },
      {
        "text": "**File:** `src/class-based/users-override.test.ts`"
      },
      {
        "text": "Notice `new UsersController(...)` itself also stays directly unit-testable if you pass a stub `UsersService` directly to `new UsersController(stubService)`!"
      },
      {
        "id": "7-best-practices-&-limitations-of-class-based-style",
        "title": "7. Best Practices & Limitations of Class-Based Style"
      },
      {
        "id": "strengths",
        "title": "Strengths",
        "text": "Familiar MVC / service-repository hierarchy (`Controller -> Service -> Repository`) for medium-to-large backend teams. • Container automatically instantiates controllers registered via `app.controller(...)` or `feature.r"
      },
      {
        "id": "limitations-to-watch",
        "title": "Limitations to Watch",
        "text": "**`static readonly inject` Discipline**: Omitting `static readonly inject` on a class with constructor parameters causes `ProviderMetadataError` at container startup. • **strict `erasableSyntaxOnly` Rules**: Avoid `const"
      },
      {
        "id": "next-steps",
        "title": "Next Steps",
        "text": "Compare both tracks side-by-side in Choosing Between Functional & Class Styles. • Explore real PostgreSQL, MySQL, SQLite, and MongoDB adapters in Database Integration."
      }
    ]
  },
  {
    "slug": "choosing-styles",
    "title": "Choosing Between Styles (Track C)",
    "section": "Programming Styles",
    "description": "Side-by-side comparison of Functional vs Class-Based RovixJS development, performance parity, testing, team scaling, and hybrid architecture.",
    "keywords": [
      "comparison",
      "functional vs class",
      "hybrid",
      "architecture decision",
      "users api diff"
    ],
    "symbols": [
      "route binding",
      "service definition",
      "di wiring",
      "encapsulation",
      "testing",
      "typescript friction",
      "method-level middleware",
      "@rovixjs/router",
      "@rovixjs/node",
      "factory: (...) => createusersservice(...)",
      "useclass: usersservice",
      "scope: \"singleton\"",
      "app.initialize()",
      "composemiddleware",
      "defaulthandlercontext",
      "feature.context",
      "routecontext",
      "object.create",
      "user_repository_token",
      "users_service_token",
      "notfounderror",
      "conflicterror",
      "validationerror",
      "createhttperrorhandler",
      "application/problem+json",
      "validaterequest(payload, validator)",
      "@rovixjs/validation",
      "app.handle(req)",
      "app.listen()",
      "repository",
      "service",
      "validator",
      "http wiring",
      "readjsonbody(ctx.request)",
      "orderscontroller",
      "rovix generate controller",
      "rovix generate service --style class",
      "token<t>",
      "createdrizzlefeature",
      "createloggingfeature",
      "global: true",
      "ordersservice",
      "orders_service_token",
      "app.container!.get(orders_service_token)",
      "orders/",
      "createtoken<ordersservice>(...)",
      "calculateinvoicetotal(...)",
      "rovix generate <type> --style <functional|class>"
    ],
    "sections": [
      {
        "id": "1-side-by-side-comparison",
        "title": "1. Side-by-Side Comparison"
      },
      {
        "id": "2-performance-&-runtime-parity",
        "title": "2. Performance & Runtime Parity",
        "text": "Measurable throughput and routing performance are governed by the compiled radix trie (`@rovixjs/router`) and Node transport (`@rovixjs/node`), not by whether business logic lives inside a closure or a class method:"
      },
      {
        "id": "3-side-by-side-diff-identical-users-api",
        "title": "3. Side-by-Side Diff: Identical Users API",
        "text": "Look closely at what **changed** and what **stayed identical** between the Functional Users API (Track A) and Class-Based Users API (Track B):"
      },
      {
        "id": "what-remained-identical",
        "title": "What Remained Identical",
        "text": "**Feature Boundary & DI Tokens**: Both declare `USER_REPOSITORY_TOKEN` internally and export `USERS_SERVICE_TOKEN` via `defineFeature({ name, providers, exports: [USERS_SERVICE_TOKEN] })`. • **Error Handling**: Both thro"
      },
      {
        "id": "what-changed",
        "title": "What Changed"
      },
      {
        "id": "4-when-to-choose-each-style",
        "title": "4. When to Choose Each Style"
      },
      {
        "id": "prefer-functional-style-when",
        "title": "Prefer Functional Style When:",
        "text": "Building **small-to-medium microservices**, webhooks, or edge-adjacent HTTP APIs where brevity shines. • Your team prefers **immutable factories**, closure state, and minimal syntactic ceremony."
      },
      {
        "id": "prefer-class-based-style-when",
        "title": "Prefer Class-Based Style When:",
        "text": "Migrating teams familiar with NestJS / Spring / Clean Architecture controller-service-repository layering. • Managing **large multi-feature domains** where grouping 6–12 related endpoints on a single `OrdersController` k"
      },
      {
        "id": "5-hybrid-architecture-mixing-both-cleanly",
        "title": "5. Hybrid Architecture (Mixing Both Cleanly)",
        "text": "Because DI visibility operates purely through typed `Token<T>` values, you **can mix styles without friction**:"
      },
      {
        "id": "rules-for-clean-hybrid-codebases",
        "title": "Rules for Clean Hybrid Codebases",
        "text": "**Pick a default convention per feature** (`orders/` uses controllers OR functional route groups—avoid mixing both routing styles inside the same feature folder). • **Always bind dependencies via Tokens** (`createToken<O"
      },
      {
        "id": "next-steps",
        "title": "Next Steps",
        "text": "Inspect how `rovix generate <type> --style <functional|class>` scaffolds both tracks in CLI Code Generators. • Deepen HTTP lifecycle mastery in HTTP & Routing."
      }
    ]
  },
  {
    "slug": "http-and-error-handling",
    "title": "HTTP Contracts & Error Handling",
    "section": "HTTP & Routing",
    "description": "HTTP status constants, response builders, query parsing, typed HttpError hierarchy, RFC 7807 Problem Details, and createHttpErrorHandler.",
    "keywords": [
      "http",
      "HttpError",
      "Problem Details",
      "HttpResponse",
      "createHttpErrorHandler",
      "parseQueryString",
      "error handling"
    ],
    "symbols": [
      "@rovixjs/http",
      "@rovixjs/node",
      "@rovixjs/router",
      "serverresponse",
      "httprequest",
      "httpresponse",
      "badrequesterror",
      "syntaxerror",
      "createhttperrorhandler",
      "application/problem+json",
      "adr-010",
      "adr-026",
      "adr-030",
      "jsonresponse",
      "textresponse",
      "htmlresponse",
      "emptyresponse",
      "redirectresponse",
      "httpresponse.*",
      "\\r",
      "\\n",
      "httpresponseerror",
      "rovix_http_response_invalid",
      "statuscode < 500",
      "expose: true",
      ".message",
      "detail",
      ".issues",
      "invalidparams",
      "internalservererror",
      "serviceunavailableerror",
      "expose: false",
      "node_env === \"production\"",
      "environment: \"production\"",
      "\"an unexpected error occurred.\"",
      "stack",
      "diagnostics",
      "{ cause }",
      "logger",
      "src/http-errors-quickstart.ts",
      "{ statuscode?, headers? }",
      "json",
      "text",
      "html",
      "empty",
      "redirect",
      "httpresponse.{json, text, html, empty, redirect}",
      "statuscode = 200",
      "statuscode = 204",
      "statuscode = 302",
      "{301, 302, 303, 307, 308}",
      "location",
      "parsequerystring",
      "__proto__",
      "constructor",
      "prototype",
      "src/query-helper.ts",
      "resolvehttpserverconfiguration",
      "getstatustitle",
      "resolvehttpserverconfiguration(input?)",
      "{ host, port }",
      "host: \"127.0.0.1\"",
      "port: 3000",
      "httpserverconfigurationerror",
      "host",
      "getstatustitle(statuscode)",
      "404 -> \"not found\"",
      "422 -> \"unprocessable entity\"",
      "\"internal server error\"",
      ">= 500",
      "\"bad request\"",
      "httperrorhandler<trequest>",
      "problemdetails",
      "createhttperrorhandleroptions",
      "environment",
      "\"development\" | \"production\" | \"test\"",
      "defaulterrormessage",
      "correlationidheader",
      "\"x-correlation-id\"",
      "\"x-request-id\"",
      "randomuuid()",
      "defaultheaders",
      "{ correlationid, error, level, message, request }",
      "src/custom-error-handler.ts",
      "httperror",
      "withheaders",
      "unauthorizederror",
      "forbiddenerror",
      "notfounderror",
      "methodnotallowederror",
      "requesttimeouterror",
      "conflicterror",
      "payloadtoolargeerror",
      "unsupportedmediatypeerror",
      "unprocessableentityerror",
      "toomanyrequestserror",
      "src/domain/payment-error.ts",
      "status: 502",
      "code: \"payment_upstream_failure\"",
      "title",
      "httpresponse.redirect",
      "httpresponse.empty",
      "301",
      "\"/v2/docs\"",
      "204",
      "\"x-session-cleared\": \"true\"",
      "httpresponse.redirect(\"/bad\\r\\n\")",
      "try/catch",
      "src/exercises/ex1-responses.ts",
      "\"development\"",
      "\"production\"",
      "src/exercises/ex2-error-redaction.ts",
      "get /accounts/:id",
      "post /accounts/:id/withdraw",
      "accountnotfounderror",
      "insufficientfundserror",
      "http.handlerequesterror",
      "src/account.errors.ts",
      "src/server.ts",
      "get /accounts/acct-999",
      "404",
      "\"code\": \"account_not_found\"",
      "\"req-missing-1\"",
      "post /accounts/acct-2/withdraw",
      "{ \"amount\": 500 }",
      "409",
      "\"code\": \"insufficient_funds\"",
      "\"req-overdraft-2\"",
      "500",
      "500 response hides custom message in production",
      "null",
      "undefined",
      "returning null or undefined fails typescript",
      "headers dropped when throwing inside middleware",
      "@rovixjs/logger-pino",
      "x-request-id"
    ],
    "sections": [
      {
        "id": "1-learn-transport-neutral-http-&-rfc-7807-errors",
        "title": "1. Learn: Transport-Neutral HTTP & RFC 7807 Errors",
        "text": "**RovixJS** separates transport-neutral HTTP semantics (`@rovixjs/http`) from the Node.js socket server (`@rovixjs/node`) and radix-trie router (`@rovixjs/router`). Route handlers never mutate Node's raw `ServerResponse`"
      },
      {
        "text": "When anything throws — whether a typed `BadRequestError`, malformed JSON `SyntaxError`, or an unexpected runtime exception — a centralized RFC 7807 error boundary (`createHttpErrorHandler`) serializes clean `application/"
      },
      {
        "id": "2-understand-frozen-responses-&-error-exposure-boundaries",
        "title": "2. Understand: Frozen Responses & Error Exposure Boundaries"
      },
      {
        "id": "frozen-responses-&-crlf-defense",
        "title": "Frozen Responses & CRLF Defense",
        "text": "Every response builder (`jsonResponse`, `textResponse`, `htmlResponse`, `emptyResponse`, `redirectResponse`, or `HttpResponse.*`) creates a frozen `HttpResponse` object with lowercase, null-prototype headers. • Header va"
      },
      {
        "id": "client-vs-server-error-exposure-boundary",
        "title": "Client vs. Server Error Exposure Boundary",
        "text": "**Client errors (`statusCode < 500`)**: Default to `expose: true`, surfacing `.message` inside the Problem Details `detail` field and preserving optional `.issues` as `invalidParams`. • **Server errors (`InternalServerEr"
      },
      {
        "id": "3-quick-start",
        "title": "3. Quick Start",
        "text": "**File:** `src/http-errors-quickstart.ts`"
      },
      {
        "id": "4-explore-api-http-contracts-&-error-handlers",
        "title": "4. Explore API: HTTP Contracts & Error Handlers"
      },
      {
        "id": "response-builders-@rovixjshttp-@rovixjsnode",
        "title": "Response Builders (`@rovixjs/http` / `@rovixjs/node`)",
        "text": "All response builders accept either a numeric status code or `{ statusCode?, headers? }`:"
      },
      {
        "text": "Short aliases `json`, `text`, `html`, `empty`, `redirect` and namespace `HttpResponse.{json, text, html, empty, redirect}` are exported as well:"
      },
      {
        "id": "parsequerystring-@rovixjshttp-@rovixjsnode",
        "title": "`parseQueryString` (`@rovixjs/http` / `@rovixjs/node`)",
        "text": "Parses a query string into a frozen null-prototype dictionary, stripping dangerous keys (`__proto__`, `constructor`, `prototype`):"
      },
      {
        "text": "**File:** `src/query-helper.ts`"
      },
      {
        "id": "resolvehttpserverconfiguration-&-getstatustitle",
        "title": "`resolveHttpServerConfiguration` & `getStatusTitle`",
        "text": "`resolveHttpServerConfiguration(input?)`: Validates and freezes `{ host, port }` against defaults (`host: \"127.0.0.1\"`, `port: 3000`), throwing `HttpServerConfigurationError` on invalid ports or control characters in `ho"
      },
      {
        "id": "createhttperrorhandler",
        "title": "`createHttpErrorHandler`",
        "text": "Builds an `HttpErrorHandler<TRequest>` converting errors into RFC 7807 `ProblemDetails` JSON with correlation IDs and environment-aware redaction:"
      },
      {
        "text": "**Options (`CreateHttpErrorHandlerOptions`)**: • `environment`: `\"development\" | \"production\" | \"test\"` (defaults to `process.env[\"NODE_ENV\"] === \"production\" ? \"production\" : non-prod`)."
      },
      {
        "text": "**File:** `src/custom-error-handler.ts`"
      },
      {
        "id": "5-class-reference-httperror-hierarchy",
        "title": "5. Class Reference: `HttpError` Hierarchy"
      },
      {
        "id": "httperror",
        "title": "`HttpError`",
        "text": "Base HTTP exception carrying RFC 7807 metadata and fluent header enrichment (`withHeaders`):"
      },
      {
        "id": "built-in-subclasses-@rovixjshttp-&-@rovixjsnode",
        "title": "Built-In Subclasses (`@rovixjs/http` & `@rovixjs/node`)"
      },
      {
        "id": "domain-subclass-example",
        "title": "Domain Subclass Example",
        "text": "**File:** `src/domain/payment-error.ts`"
      },
      {
        "text": "In production, `createHttpErrorHandler` preserves `status: 502` and `code: \"PAYMENT_UPSTREAM_FAILURE\"`, normalizes `title` to `\"Internal Server Error\"`, replaces `detail` with `\"An unexpected error occurred.\"`, and omits"
      },
      {
        "id": "6-practice-progressive-exercises",
        "title": "6. Practice: Progressive Exercises"
      },
      {
        "id": "exercise-1-beginner-redirect-&-empty-responses",
        "title": "Exercise 1 (Beginner): Redirect & Empty Responses",
        "text": "**Objective**: Use `HttpResponse.redirect` and `HttpResponse.empty` safely. • **Requirements**:"
      },
      {
        "id": "exercise-2-intermediate-production-vs-development-error-redaction",
        "title": "Exercise 2 (Intermediate): Production vs. Development Error Redaction",
        "text": "**Objective**: Compare RFC 7807 JSON emitted by `createHttpErrorHandler` across environments. • **Requirements**:"
      },
      {
        "text": "**File:** `src/exercises/ex1-responses.ts`"
      },
      {
        "text": "**File:** `src/exercises/ex2-error-redaction.ts`"
      },
      {
        "id": "7-build-centralized-account-problem-details-api-mini-project",
        "title": "7. Build: Centralized Account Problem-Details API Mini-Project"
      },
      {
        "id": "objective",
        "title": "Objective",
        "text": "Build account lookup (`GET /accounts/:id`) and withdrawal (`POST /accounts/:id/withdraw`) endpoints with custom domain errors (`AccountNotFoundError`, `InsufficientFundsError`), centralized correlation-ID logging via `ht"
      },
      {
        "id": "directory-structure",
        "title": "Directory Structure"
      },
      {
        "id": "complete-source-files",
        "title": "Complete Source Files",
        "text": "**File:** `src/account.errors.ts`"
      },
      {
        "text": "**File:** `src/server.ts`"
      },
      {
        "id": "verify-expected-output",
        "title": "Verify Expected Output",
        "text": "`GET /accounts/acct-999` → `404` with `\"code\": \"ACCOUNT_NOT_FOUND\"` and correlation ID `\"req-missing-1\"`. • `POST /accounts/acct-2/withdraw` with `{ \"amount\": 500 }` → `409` with `\"code\": \"INSUFFICIENT_FUNDS\"` and `\"req-"
      },
      {
        "id": "8-common-mistakes-&-troubleshooting",
        "title": "8. Common Mistakes & Troubleshooting"
      },
      {
        "id": "9-next-steps",
        "title": "9. Next Steps",
        "text": "HTTP & Routing — Radix-trie matching, groups, class controllers, and middleware guards. • Request Body Parsing — Streaming JSON, text, URL-encoded, and multipart limits."
      }
    ]
  },
  {
    "slug": "http-and-routing",
    "title": "HTTP and Routing",
    "section": "HTTP & Routing",
    "description": "Dual radix-tree routing, single-argument HandlerContext, route groups, named catch-all wildcards, class controllers, and autoHead/autoOptions/405 negotiation.",
    "keywords": [
      "http",
      "router",
      "radix",
      "routes",
      "controller",
      "middleware",
      "context"
    ],
    "symbols": [
      "@rovixjs/router",
      "composemiddleware",
      "adr-028",
      "definecontroller",
      "registercontroller",
      "405 method not allowed",
      "head",
      "options",
      "/users/profile",
      "/users/:id",
      "decodeuricomponent",
      "/assets/*filepath",
      "get /users/:id",
      "get /users/:userid",
      "routeconflicterror",
      "rovix_router_conflict",
      "use(...)",
      "group(...)",
      "options.middleware",
      "next()",
      "middlewarecontinuationerror",
      "httpresponse",
      "src/routing-quickstart.ts",
      "createrouter",
      "@rovixjs/node",
      "routeroptions<trequest>",
      "trailingslash",
      "\"ignore\" | \"strict\"",
      "\"ignore\"",
      "/users",
      "/users/",
      "autohead",
      "boolean",
      "false",
      "createnodehttpapplication",
      "true",
      "get",
      "autooptions",
      "204 no content",
      "allow",
      "methodnotallowed",
      "boolean | routemethodnotallowedhandler",
      "405",
      "404",
      "notfound",
      "routehandler",
      "container",
      "unknown",
      "routecontext.container",
      "logger",
      "routecontext.logger",
      "routedefinitionerror",
      "routeregistry",
      "controllerdefinition",
      "options.container",
      "new controllerclass()",
      "classconstructor<t> = new (...args: readonly unknown[]) => t",
      "mycontroller as unknown as classconstructor",
      "functiontypes",
      "providers",
      "app.controller(def, { prefix })",
      "definefeature({ routes: { controller, ... } })",
      ".controller()",
      "app.group(...)",
      "application.container",
      "httprequest",
      "@rovixjs/http",
      "nodehttprequest",
      "src/controllers/health.controller.ts",
      "httpmiddleware<tcontext, tresult>",
      "src/compose-demo.ts",
      "reason: \"repeated\" | \"inactive\"",
      "routecontext",
      "httprouter",
      "routecontext<trequest, tparams>",
      "defaulthandlercontext",
      "method",
      "pathname",
      "url",
      "method, pathname, url",
      "params",
      "query",
      "querystring",
      "query, querystring",
      "headers",
      "state",
      "metadata",
      "route",
      "metadata, route",
      "signal",
      "raw",
      "signal, raw, container",
      "getheader(name)",
      "getparam(name)",
      "getquery(name)",
      "getqueryall(name)",
      "json",
      "text",
      "html",
      "empty",
      "redirect",
      "json, text, html, empty, redirect",
      "readjson",
      "readtext",
      "readmultipart",
      "readurlencoded",
      "readbody",
      "parsebody",
      "match(method, url)",
      "routematch | undefined",
      "findallowedmethods(url)",
      "handle(request)",
      "promise<httpresponse>",
      "routes",
      "routeinfo[]",
      "src/middleware-guard.ts",
      "router.match()",
      "src/routing-precedence.ts",
      "ctx.getqueryall",
      "ctx.getquery",
      "get /search",
      "{ q: ctx.getquery(\"q\") ?? \"\", tags: ctx.getqueryall(\"tag\") }",
      "router.handle(...)",
      "\"/search?q=rovix&tag=node&tag=esm\"",
      "tags",
      "[\"node\", \"esm\"]",
      "src/exercises/ex1-query.ts",
      "/users/:name",
      "methodnotallowed: true",
      "get /ping",
      "post /ping",
      "allow: \"get\"",
      "src/exercises/ex2-conflicts-405.ts",
      "productscontroller",
      "app.controller(..., { prefix })",
      "src/products.controller.ts",
      "src/server.ts",
      "middlewarecontinuationerror during request",
      "this",
      "undefined",
      "controller action this dependency is undefined",
      "handler",
      "body"
    ],
    "sections": [
      {
        "id": "1-learn-precompiled-radix-routing-&-guarded-middleware",
        "title": "1. Learn: Precompiled Radix Routing & Guarded Middleware",
        "text": "**RovixJS** resolves incoming URLs using **method-specific precompiled radix tries** (`@rovixjs/router`) and executes **guarded middleware pipelines** (`composeMiddleware`, `ADR-028`). All route paths, parameter validato"
      },
      {
        "text": "Use this guide to master route registration, URL parameters and catch-alls, route groups, DI class controllers (`defineController` / `registerController`), middleware ordering, and automatic `405 Method Not Allowed`, `HE"
      },
      {
        "id": "2-understand-radix-precedence-&-middleware-order",
        "title": "2. Understand: Radix Precedence & Middleware Order"
      },
      {
        "id": "radix-trie-precedence",
        "title": "Radix-Trie Precedence",
        "text": "When matching a request pathname for a given HTTP method, RovixJS evaluates segments in deterministic order:"
      },
      {
        "text": "Structural conflicts (for example registering both `GET /users/:id` and `GET /users/:userId`) fail eagerly at startup with `RouteConflictError` (`ROVIX_ROUTER_CONFLICT`)."
      },
      {
        "id": "middleware-execution-order",
        "title": "Middleware Execution Order",
        "text": "Global middleware registered via `use(...)` wraps `group(...)` middleware, which wraps route-level `options.middleware`, which wraps the terminal handler:"
      },
      {
        "text": "Calling `next()` more than once or calling `next()` after the middleware function resolves throws `MiddlewareContinuationError`. Returning an `HttpResponse` without calling `next()` cleanly short-circuits downstream exec"
      },
      {
        "id": "3-quick-start",
        "title": "3. Quick Start",
        "text": "**File:** `src/routing-quickstart.ts`"
      },
      {
        "id": "4-explore-api-router-controllers-&-middleware-composition",
        "title": "4. Explore API: Router, Controllers & Middleware Composition"
      },
      {
        "id": "createrouter-@rovixjsrouter-@rovixjsnode",
        "title": "`createRouter` (`@rovixjs/router` / `@rovixjs/node`)",
        "text": "Creates a standalone precompiled router without opening a network socket — ideal for custom adapters and ultra-fast unit tests."
      },
      {
        "text": "**Key Options (`RouterOptions<TRequest>`)**: • `trailingSlash` (`\"ignore\" | \"strict\"`, default: `\"ignore\"`): Whether `/users` and `/users/` normalize to the same trie node."
      },
      {
        "id": "definecontroller-&-registercontroller-@rovixjsrouter-@rovixjsnode",
        "title": "`defineController` & `registerController` (`@rovixjs/router` / `@rovixjs/node`)",
        "text": "`defineController` binds a plain/DI class controller or route callback into `RouteRegistry`; `registerController` mounts a `ControllerDefinition`, controller class, instance, or callback onto a registry (resolving class "
      },
      {
        "text": "**TypeScript & DI Wiring Notes**: • `@rovixjs/router` defines `ClassConstructor<T> = new (...args: readonly unknown[]) => T`, so classes whose constructors take typed DI parameters require `MyController as unknown as Cla"
      },
      {
        "id": "independent-class-controller-example",
        "title": "Independent Class Controller Example",
        "text": "**File:** `src/controllers/health.controller.ts`"
      },
      {
        "id": "composemiddleware-@rovixjshttp",
        "title": "`composeMiddleware` (`@rovixjs/http`)",
        "text": "Composes an ordered array of `HttpMiddleware<TContext, TResult>` around a terminal handler with single-call `next()` enforcement (`MiddlewareContinuationError`):"
      },
      {
        "text": "**File:** `src/compose-demo.ts`"
      },
      {
        "text": "Calling `next()` more than once or after returning throws `MiddlewareContinuationError` (`reason: \"repeated\" | \"inactive\"`)."
      },
      {
        "id": "5-class-reference-routecontext-&-httprouter",
        "title": "5. Class Reference: `RouteContext` & `HttpRouter`",
        "text": "Every route handler and middleware receives a frozen single-argument `RouteContext<TRequest, TParams>` backed by `DefaultHandlerContext`:"
      },
      {
        "id": "httprouter-methods-createrouter-return-value",
        "title": "`HttpRouter` Methods (`createRouter` return value)",
        "text": "`match(method, url)`: Pure lookup returning `RouteMatch | undefined` (params, pathname, queryString, route info) without running middleware. • `findAllowedMethods(url)`: Returns sorted array of registered HTTP methods fo"
      },
      {
        "id": "6-practical-examples",
        "title": "6. Practical Examples"
      },
      {
        "id": "example-1-guarding-a-route-group-with-middleware-short-circuiting",
        "title": "Example 1: Guarding a Route Group with Middleware Short-Circuiting",
        "text": "**File:** `src/middleware-guard.ts`"
      },
      {
        "id": "example-2-inspecting-route-precedence-with-routermatch",
        "title": "Example 2: Inspecting Route Precedence with `router.match()`",
        "text": "**File:** `src/routing-precedence.ts`"
      },
      {
        "id": "7-practice-progressive-exercises",
        "title": "7. Practice: Progressive Exercises"
      },
      {
        "id": "exercise-1-beginner-query-multi-value-filtering",
        "title": "Exercise 1 (Beginner): Query Multi-Value Filtering",
        "text": "**Objective**: Use `ctx.getQueryAll` and `ctx.getQuery`. • **Requirements**:"
      },
      {
        "id": "exercise-2-intermediate-route-conflict-&-405-detection",
        "title": "Exercise 2 (Intermediate): Route Conflict & 405 Detection",
        "text": "**Objective**: Observe eager startup conflict detection and `405` negotiation. • **Requirements**:"
      },
      {
        "text": "**File:** `src/exercises/ex1-query.ts`"
      },
      {
        "text": "**File:** `src/exercises/ex2-conflicts-405.ts`"
      },
      {
        "id": "8-build-product-catalog-rest-api-mini-project",
        "title": "8. Build: Product Catalog REST API Mini-Project"
      },
      {
        "id": "objective",
        "title": "Objective",
        "text": "Combine global middleware header enrichment, a DI-injected `ProductsController` bound via `defineController` and `app.controller(..., { prefix })`, query filtering, JSON creation, and `methodNotAllowed: true`."
      },
      {
        "id": "directory-structure",
        "title": "Directory Structure"
      },
      {
        "id": "complete-source-files",
        "title": "Complete Source Files",
        "text": "**File:** `src/products.controller.ts`"
      },
      {
        "text": "**File:** `src/server.ts`"
      },
      {
        "id": "9-common-mistakes-&-troubleshooting",
        "title": "9. Common Mistakes & Troubleshooting"
      },
      {
        "id": "10-next-steps",
        "title": "10. Next Steps",
        "text": "HTTP Contracts & Error Handling — Explore response builders and custom RFC 7807 errors. • Request Body Parsing — Read JSON, text, URL-encoded, and multipart payloads with streaming limits."
      }
    ]
  },
  {
    "slug": "request-body-parsing",
    "title": "Request Body Parsing",
    "section": "HTTP & Routing",
    "description": "Zero-dependency streaming JSON, text, URL-encoded, and multipart body parsing with WeakMap single-consumption caching and byte limits.",
    "keywords": [
      "body",
      "json",
      "multipart",
      "upload",
      "bodyParser",
      "readJson",
      "limits"
    ],
    "symbols": [
      "post",
      "put",
      "patch",
      "delete",
      "asynciterable<uint8array>",
      "adr-034",
      "application/json",
      "text/*",
      "application/x-www-form-urlencoded",
      "multipart/form-data",
      "get",
      "head",
      "weakmap",
      "__proto__",
      "constructor",
      "prototype",
      "*/*+json",
      "application/json, /+json",
      "text/ (plain, html, csv)",
      "src/direct-readers.ts",
      "ctx.parsebody()",
      "content-type",
      "bodyparser",
      "bodyparser: true",
      "ctx.body",
      "feature.routes",
      "feature.context",
      "compilefeatureroutes",
      "routecontext",
      "object.create(base)",
      "ctx.context",
      "ctx.readjson()",
      "readjsonbody(ctx.request)",
      "app.post(...)",
      "default_max_body_bytes = 1_048_576",
      "default_max_multipart_bytes = 10_485_760",
      "default_max_file_size = 10_485_760",
      "default_max_fields_size = 1_048_576",
      "default_max_fields = 1000",
      "default_max_files = 10",
      "content-length",
      "413 payload too large",
      "transfer-encoding: chunked",
      "maxbytes",
      "payloadtoolargeerror",
      "rovix_body_too_large",
      "sanitizefilename",
      "sanitizefilename(rawname)",
      "../../etc/passwd",
      "passwd",
      "c:\\windows\\calc.exe",
      "calc.exe",
      "@rovixjs/http",
      "@rovixjs/node",
      "readbodybuffer(request, options?)",
      "readjsonbody<t>(request, options?)",
      "readtextbody(request, options?)",
      "readurlencodedbody<t>(request, options?)",
      "readmultipartbody(request, options?)",
      "parserequestbody<t>(request, options?)",
      "bodyparser(options?)",
      "sanitizefilename(filename)",
      "parsemediatype(headervalue)",
      "createvalidationmiddleware",
      "body",
      "readjsonbody",
      "{\"name\":\"ada\",\"__proto__\":{\"isadmin\":true}}",
      "object.prototype",
      "src/exercises/ex1-proto-safe.ts",
      "ctx.readtext({ maxbytes: 128 })",
      "200",
      "413",
      "\"rovix_body_too_large\"",
      "src/exercises/ex2-body-limit.ts",
      "src/upload-intake.ts",
      "safename",
      "\"invoice.txt\"",
      "\"size\": 16",
      "201 created",
      "malformed json syntax",
      "empty json body",
      "malformed url-encoding",
      "unsupported encoding",
      "missing boundary",
      "malformed multipart",
      "payload too large",
      "unsupported media type",
      "missing content-type",
      "client abort / timeout",
      "invalidparams"
    ],
    "sections": [
      {
        "id": "1-learn-why-bounded-streaming-body-parsing-exists",
        "title": "1. Learn: Why Bounded Streaming Body Parsing Exists",
        "text": "In HTTP, `POST`, `PUT`, `PATCH`, and `DELETE` requests carry payloads arriving over raw Node.js sockets as continuous chunks (`AsyncIterable<Uint8Array>`). Before business logic uses that input, the framework must bound "
      },
      {
        "text": "RovixJS handles all four primary content types (`application/json`, `text/*`, `application/x-www-form-urlencoded`, and `multipart/form-data`) using zero third-party runtime dependencies:"
      },
      {
        "id": "2-understand-supported-content-types-&-accessing-parsed-data",
        "title": "2. Understand: Supported Content Types & Accessing Parsed Data"
      },
      {
        "id": "style-1-direct-async-context-methods-targeted-routes",
        "title": "Style 1: Direct Async Context Methods (Targeted Routes)",
        "text": "**File:** `src/direct-readers.ts`"
      },
      {
        "id": "style-2-automatic-negotiation-ctxparsebody",
        "title": "Style 2: Automatic Negotiation (`ctx.parseBody()`)",
        "text": "Inspects `Content-Type` automatically and dispatches to JSON, URL-encoded, text, or multipart parsers:"
      },
      {
        "id": "style-3-pre-parsing-middleware-bodyparser",
        "title": "Style 3: Pre-Parsing Middleware (`bodyParser`)",
        "text": "Enable `bodyParser: true` globally or per route to pre-populate `ctx.body`:"
      },
      {
        "text": "When writing functional `feature.routes` alongside `feature.context`, `compileFeatureRoutes` wraps `RouteContext` in `Object.create(base)` to attach `ctx.context`, which prevents private-field methods like `ctx.readJson("
      },
      {
        "id": "3-understand-size-limits-&-multipart-uploads",
        "title": "3. Understand: Size Limits & Multipart Uploads",
        "text": "**Default Limits**: • `DEFAULT_MAX_BODY_BYTES = 1_048_576` (1 MB) for JSON, Text, and URL-encoded payloads."
      },
      {
        "id": "customizing-limits-per-route",
        "title": "Customizing Limits Per Route"
      },
      {
        "id": "multipart-structures-&-path-traversal-defense-sanitizefilename",
        "title": "Multipart Structures & Path-Traversal Defense (`sanitizeFilename`)"
      },
      {
        "text": "Uploaded file parts automatically run through `sanitizeFilename(rawName)`, stripping directory traversal (`../../etc/passwd` → `passwd`), Windows paths (`C:\\Windows\\calc.exe` → `calc.exe`), null bytes, and control charac"
      },
      {
        "id": "4-explore-api-function-reference-@rovixjshttp-@rovixjsnode",
        "title": "4. Explore API: Function Reference (`@rovixjs/http` / `@rovixjs/node`)"
      },
      {
        "id": "5-validation-middleware-integration",
        "title": "5. Validation Middleware Integration",
        "text": "When `createValidationMiddleware` receives a `body` validator and `ctx.body` has not yet been populated, it invokes `ctx.parseBody()` lazily under the hood:"
      },
      {
        "id": "6-practice-progressive-exercises",
        "title": "6. Practice: Progressive Exercises"
      },
      {
        "id": "exercise-1-beginner-prototype-pollution-defense-verification",
        "title": "Exercise 1 (Beginner): Prototype-Pollution Defense Verification",
        "text": "**Objective**: Confirm `readJsonBody` neutralizes `__proto__` payloads automatically. • **Requirements**: Post `{\"name\":\"Ada\",\"__proto__\":{\"isAdmin\":true}}` and verify `Object.prototype` remains untouched."
      },
      {
        "id": "exercise-2-intermediate-strict-128-byte-body-cap-413-payload-too-large",
        "title": "Exercise 2 (Intermediate): Strict 128-Byte Body Cap (`413 Payload Too Large`)",
        "text": "**Objective**: Reject oversized request streams before memory buffers grow. • **Requirements**: Enforce `ctx.readText({ maxBytes: 128 })`; test a 5-byte payload (`200`) and a 300-byte payload (`413` with `\"ROVIX_BODY_TOO"
      },
      {
        "text": "**File:** `src/exercises/ex1-proto-safe.ts`"
      },
      {
        "text": "**File:** `src/exercises/ex2-body-limit.ts`"
      },
      {
        "id": "7-build-streaming-upload-and-webhook-intake-mini-project",
        "title": "7. Build: Streaming Upload and Webhook Intake Mini-Project",
        "text": "**File:** `src/upload-intake.ts`"
      },
      {
        "text": "Expected result: `safeName` resolves to `\"invoice.txt\"` with `\"size\": 16` (`201 Created`)."
      },
      {
        "id": "8-error-codes-&-security-recommendations",
        "title": "8. Error Codes & Security Recommendations"
      },
      {
        "text": "Security checklist: set strict per-route `maxBytes` caps on auth/webhook endpoints, verify magic bytes for binary files rather than trusting `Content-Type` headers, always sanitize filenames with `sanitizeFilename`, and "
      },
      {
        "id": "9-next-steps",
        "title": "9. Next Steps",
        "text": "Validation & Standard Schema — Add typed schemas and RFC 7807 `invalidParams`. • Security Suite — Protect upload endpoints with timeouts, rate limits, and CORS."
      }
    ]
  },
  {
    "slug": "validation",
    "title": "Validation & Standard Schema",
    "section": "Validation & Security",
    "description": "Request validation using Standard Schema v1 (Zod, Valibot, ArkType), custom validators, createValidationMiddleware(), getValidatedData(), and ValidationError.",
    "keywords": [
      "validation",
      "standard schema",
      "zod",
      "createValidationMiddleware",
      "getValidatedData"
    ],
    "symbols": [
      "@rovixjs/validation",
      "~standard",
      "validationschema",
      "validationerror",
      "400 bad request",
      "application/problem+json",
      "invalidparams",
      "weakmap",
      "schemavalidator<tinput, toutput>",
      "standardschemav1",
      "~standard: { version: 1, vendor, validate }",
      "validate(value): validationresult<t>",
      "{ success: true, data } | { success: false, issues }",
      "validatorfunction<t>",
      "(value: unknown) => promise<t> | t",
      "error",
      "routecontext",
      "ctx.validated = ...",
      "createvalidationmiddleware",
      "validatedrequestdata",
      "getvalidateddata<t>(ctx)",
      "validatebody()",
      "body",
      "options.getbody(ctx)",
      "ctx.body",
      "bodyparser: true",
      "await ctx.parsebody()",
      "src/validation-quickstart.ts",
      "requestvalidationoptions",
      "schemavalidator<unknown, tbody>",
      "query",
      "schemavalidator<unknown, tquery>",
      "context.querystring",
      "parsequerystring",
      "params",
      "schemavalidator<unknown, tparams>",
      "context.params",
      "headers",
      "schemavalidator<unknown, theaders>",
      "context.request.headers",
      "getbody",
      "(context) => unknown",
      "issue.path",
      "\"body\"",
      "\"query\"",
      "\"params\"",
      "\"headers\"",
      "getvalidateddata",
      "{ body, query, params, headers }",
      "error(\"no validated data found for this context.\")",
      "validaterequest",
      "compilevalidator",
      "isstandardschema",
      "compilevalidator<toutput>(validator)",
      "schemavalidator",
      "(value: unknown) => promise<validationresult<toutput>>",
      "isstandardschema(value)",
      "\"~standard\"",
      "validate",
      "badrequesterror",
      "statuscode = 400",
      "code = \"rovix_validation_error\"",
      "expose = true",
      "readonly issues: readonly validationissue[]",
      "zod",
      "pnpm add zod",
      "src/schemas/register-zod.example.ts",
      "validatorfunction",
      "src/validators/pagination.ts",
      "params.id",
      "/^ord-[0-9]+$/",
      "query.currency",
      "\"usd\" | \"eur\"",
      "src/exercises/ex1-params-query.ts",
      "validationerror.issues",
      "src/exercises/ex2-standalone.ts",
      "post /users/register",
      "get /users/:userid",
      "409",
      "src/user.schemas.ts",
      "src/server.ts",
      "schema[\"~standard\"].version === 1",
      "zod@^3.24",
      "zod/v4",
      "zod (zod@^3.24 or zod/v4)",
      "valibot@^1.0",
      "valibot (valibot@^1.0)",
      "arktype@^2.0",
      "arktype (arktype@^2.0)",
      "legacy joi / yup / custom classes",
      "error: no validated data found for this context.",
      "assigning ctx.validated = ... crashes"
    ],
    "sections": [
      {
        "id": "1-learn-schema-agnostic-request-validation",
        "title": "1. Learn: Schema-Agnostic Request Validation",
        "text": "**RovixJS** (`@rovixjs/validation`) provides zero-dependency request validation across bodies, query strings, route parameters, and headers. Rather than locking your codebase into a single schema library, RovixJS nativel"
      },
      {
        "text": "Validation failures throw `ValidationError` (`400 Bad Request`), automatically converted into RFC 7807 `application/problem+json` with structured `invalidParams`."
      },
      {
        "id": "2-understand-validators-weakmap-storage-&-body-order",
        "title": "2. Understand: Validators, `WeakMap` Storage & Body Order"
      },
      {
        "id": "three-interoperable-validator-forms",
        "title": "Three Interoperable Validator Forms",
        "text": "`SchemaValidator<TInput, TOutput>` accepts any of:"
      },
      {
        "id": "non-destructive-weakmap-storage",
        "title": "Non-Destructive `WeakMap` Storage",
        "text": "RovixJS freezes `RouteContext` objects per request. Mutating `ctx.validated = ...` directly would throw in strict mode, so `createValidationMiddleware` stores frozen `ValidatedRequestData` inside an internal `WeakMap` ke"
      },
      {
        "id": "automatic-body-reading-order",
        "title": "Automatic Body Reading Order",
        "text": "When validating `body`, `createValidationMiddleware` resolves raw input in order:"
      },
      {
        "id": "3-quick-start",
        "title": "3. Quick Start",
        "text": "**File:** `src/validation-quickstart.ts`"
      },
      {
        "id": "4-explore-api-validation-functions-&-validationerror",
        "title": "4. Explore API: Validation Functions & `ValidationError`"
      },
      {
        "id": "createvalidationmiddleware",
        "title": "`createValidationMiddleware`"
      },
      {
        "text": "**Parameters (`RequestValidationOptions`)**: • `body`: `SchemaValidator<unknown, TBody>`"
      },
      {
        "id": "getvalidateddata",
        "title": "`getValidatedData`"
      },
      {
        "text": "Returns frozen `{ body, query, params, headers }`. Throws `Error(\"No validated data found for this context.\")` if invoked without running validation middleware first."
      },
      {
        "id": "validaterequest",
        "title": "`validateRequest`",
        "text": "Standalone async validator usable inside services, scripts, or custom guards:"
      },
      {
        "id": "compilevalidator-&-isstandardschema",
        "title": "`compileValidator` & `isStandardSchema`",
        "text": "`compileValidator<TOutput>(validator)`: Normalizes any `SchemaValidator` once at startup into `(value: unknown) => Promise<ValidationResult<TOutput>>`. • `isStandardSchema(value)`: Type guard verifying `\"~standard\"` with"
      },
      {
        "id": "validationerror",
        "title": "`ValidationError`",
        "text": "Extends `BadRequestError` (`statusCode = 400`, `code = \"ROVIX_VALIDATION_ERROR\"`, `expose = true`). Exposes `readonly issues: readonly ValidationIssue[]`, automatically serialized as `invalidParams` in RFC 7807 Problem D"
      },
      {
        "id": "5-practical-examples",
        "title": "5. Practical Examples"
      },
      {
        "id": "using-standard-schema-v1-libraries-such-as-zod-—-optional-peer",
        "title": "Using Standard Schema v1 Libraries (such as Zod — Optional Peer)",
        "text": "**Optional Peer Prerequisite**: `zod` is not bundled inside `@rovixjs/validation`. Install `zod` (`pnpm add zod`) in your application before importing it."
      },
      {
        "text": "**File:** `src/schemas/register-zod.example.ts`"
      },
      {
        "id": "independent-validatorfunction-example-zero-external-deps",
        "title": "Independent `ValidatorFunction` Example (Zero External Deps)",
        "text": "**File:** `src/validators/pagination.ts`"
      },
      {
        "id": "6-practice-progressive-exercises",
        "title": "6. Practice: Progressive Exercises"
      },
      {
        "id": "exercise-1-beginner-validate-route-params-+-query-together",
        "title": "Exercise 1 (Beginner): Validate Route Params + Query Together",
        "text": "**Objective**: Enforce both `params.id` (`/^ord-[0-9]+$/`) and `query.currency` (`\"USD\" | \"EUR\"`) in one `createValidationMiddleware` call. • **Suggested File**: `src/exercises/ex1-params-query.ts`"
      },
      {
        "id": "exercise-2-intermediate-standalone-domain-input-validation",
        "title": "Exercise 2 (Intermediate): Standalone Domain Input Validation",
        "text": "**Objective**: Normalize & validate email strings directly inside business logic using `validateRequest` and inspect `ValidationError.issues`. • **Suggested File**: `src/exercises/ex2-standalone.ts`"
      },
      {
        "text": "**File:** `src/exercises/ex1-params-query.ts`"
      },
      {
        "text": "**File:** `src/exercises/ex2-standalone.ts`"
      },
      {
        "id": "7-build-validated-user-registration-api-mini-project",
        "title": "7. Build: Validated User Registration API Mini-Project"
      },
      {
        "id": "objective",
        "title": "Objective",
        "text": "Implement `POST /users/register` and `GET /users/:userId` with multi-field schema validation, duplicate email conflict detection (`409`), and RFC 7807 `invalidParams`."
      },
      {
        "id": "directory-structure",
        "title": "Directory Structure"
      },
      {
        "id": "complete-source-files",
        "title": "Complete Source Files",
        "text": "**File:** `src/user.schemas.ts`"
      },
      {
        "text": "**File:** `src/server.ts`"
      },
      {
        "id": "7b-third-party-standard-schema-libraries-zod-valibot-arktype",
        "title": "7B. Third-Party Standard Schema Libraries (Zod, Valibot, ArkType)",
        "text": "Because `@rovixjs/validation` inspects the open **Standard Schema v1** (`schema[\"~standard\"].version === 1`) contract at runtime, any schema library exporting `~standard` works identically with `validateRequest` and `cre"
      },
      {
        "id": "verifying-any-schema-at-startup-with-isstandardschema",
        "title": "Verifying Any Schema at Startup with `isStandardSchema`"
      },
      {
        "id": "8-common-mistakes-&-troubleshooting",
        "title": "8. Common Mistakes & Troubleshooting"
      },
      {
        "id": "9-next-steps",
        "title": "9. Next Steps",
        "text": "Security Suite — Layer security headers, CORS, CSRF, and rate limiting onto validated routes. • Pagination & Filtering Guide — Apply validated query bounds safely to collections."
      }
    ]
  },
  {
    "slug": "security",
    "title": "Security Suite",
    "section": "Validation & Security",
    "description": "Defensive HTTP headers, strict CORS allowlists, Double Submit Cookie CSRF, CIDR proxy trust, sliding-window rate limiting, timeouts, and edge/WAF boundaries.",
    "keywords": [
      "security",
      "csp",
      "cors",
      "csrf",
      "rate limit",
      "trustProxy",
      "securityPreset"
    ],
    "symbols": [
      "adr-019",
      "adr-030",
      "@rovixjs/security",
      "x-forwarded-for",
      "trustproxy",
      "false",
      "resolveclientip",
      "securityheaders",
      "cors",
      "httperror",
      "cause.withheaders(...)",
      "401",
      "403",
      "404",
      "429",
      "src/security-quickstart.ts",
      "compilesecurityheaders",
      "defaultsecurityheaders",
      "x-content-type-options: nosniff",
      "x-frame-options: deny",
      "referrer-policy: no-referrer",
      "cross-origin-opener-policy: same-origin",
      "cross-origin-resource-policy: same-origin",
      "origin-agent-cluster: ?1",
      "x-dns-prefetch-control: off",
      "x-download-options: noopen",
      "x-permitted-cross-domain-policies: none",
      "stricttransportsecurity",
      "stricttransportsecurityoptions",
      "contentsecuritypolicy",
      "contentsecuritypolicyoptions",
      "reportonly",
      "204 no content",
      "vary: origin",
      "origin: \"*\"",
      "credentials: false",
      "methods: [\"get\", \"head\", \"put\", \"patch\", \"post\", \"delete\"]",
      "credentials: true",
      "typeerror",
      "csrf",
      "generatecsrftoken",
      "crypto.timingsafeequal",
      "cookie.name = \"rvx-csrf\"",
      "cookie.path = \"/\"",
      "cookie.samesite = \"lax\"",
      "cookie.secure = true",
      "ignoredmethods = [\"get\", \"head\", \"options\"]",
      "x-csrf-token",
      "x-xsrf-token",
      "gettoken(context)",
      "forbiddenerror",
      "rovix_csrf_missing",
      "rovix_csrf_invalid",
      "cookie: { secure: false }",
      "http://127.0.0.1",
      "compileproxytrust",
      "resolveclientprotocol",
      "boolean | number | readonly string[] | ((ip: string) => boolean)",
      "::ffff:10.0.0.1",
      "10.0.0.0/8",
      "src/proxy-check.ts",
      "ratelimit",
      "memoryratelimitstore",
      "ratelimit-limit",
      "ratelimit-remaining",
      "ratelimit-reset",
      "toomanyrequestserror",
      "rovix_rate_limited",
      "retry-after >= 1",
      "maxrequests",
      "windowms: 60_000",
      "maxrequests: 100",
      "trustproxy: false",
      "message: \"too many requests, please try again later.\"",
      "ratelimitstore",
      "store.dispose()",
      "requesttimeout",
      "securitypreset",
      "requesttimeout(timeoutms)",
      "requesttimeouterror",
      "408",
      "timeoutms",
      "readbody",
      "readtextbody",
      "readjsonbody",
      "defaultmaxbodybytes",
      "1_048_576",
      "413 payload too large",
      "securitypreset({ headers, cors, ratelimit })",
      "timeout",
      "cors()",
      "src/exercises/ex1-cors-guard.ts",
      "maxrequests: 2",
      "retry-after",
      "src/exercises/ex2-rate-limit.ts",
      "get /csrf-token",
      "post /account/profile",
      "src/server.ts",
      "typeerror when configuring cors()",
      "403 rovix_csrf_invalid",
      "403 rovix_csrf_invalid over local http tests",
      "resolveclientip ignores x-forwarded-for",
      "content-security-policy",
      "content-security-policy absent by default",
      "ctx.getheader(\"authorization\")",
      "unauthorizederror",
      "ctx.state[\"auth\"]",
      "true",
      "cookie.secure: true",
      "csrf(...)",
      "resolveclientprotocol(ctx.request, trustproxy) === \"https\"",
      "securitypreset({ headers })",
      "secretpaths",
      "createconfigurationsnapshot",
      "redact",
      "authorization",
      "cookie",
      "password",
      "*.token",
      "maxbytes: 1_048_576",
      "requesttimeout(15_000)"
    ],
    "sections": [
      {
        "id": "1-learn-explicit-application-trust-boundaries-adr-019-adr-030",
        "title": "1. Learn: Explicit Application Trust Boundaries (`ADR-019`, `ADR-030`)",
        "text": "**RovixJS** (`@rovixjs/security`) embeds zero-dependency defense-in-depth primitives directly at the application layer: security headers, strict CORS rules, timing-safe Double Submit Cookie CSRF protection, CIDR-verified"
      },
      {
        "id": "core-security-principles",
        "title": "Core Security Principles",
        "text": "**All external input is untrusted**: URLs, queries, `X-Forwarded-For`, cookies, JSON payloads, and upload filenames are treated safely before reaching business logic. • **Proxies are untrusted by default**: `trustProxy` "
      },
      {
        "id": "2-quick-start",
        "title": "2. Quick Start",
        "text": "**File:** `src/security-quickstart.ts`"
      },
      {
        "id": "3-explore-api-middleware-&-security-primitives",
        "title": "3. Explore API: Middleware & Security Primitives"
      },
      {
        "id": "securityheaders-&-compilesecurityheaders",
        "title": "`securityHeaders` & `compileSecurityHeaders`",
        "text": "Precompiles defensive headers once at startup and attaches them on normal responses and error unwinds:"
      },
      {
        "text": "**Default Headers (`defaultSecurityHeaders`)**: `x-content-type-options: nosniff`, `x-frame-options: DENY`, `referrer-policy: no-referrer`, `cross-origin-opener-policy: same-origin`, `cross-origin-resource-policy: same-o"
      },
      {
        "id": "cors",
        "title": "`cors`",
        "text": "Configures strict Cross-Origin Resource Sharing with `204 No Content` preflight responses and `Vary: Origin` preservation:"
      },
      {
        "text": "**Defaults**: `origin: \"*\"`, `credentials: false`, `methods: [\"GET\", \"HEAD\", \"PUT\", \"PATCH\", \"POST\", \"DELETE\"]`. • **Safety Invariant**: Combining `credentials: true` with `origin: \"*\"` throws `TypeError` immediately at "
      },
      {
        "id": "csrf-&-generatecsrftoken",
        "title": "`csrf` & `generateCsrfToken`",
        "text": "Double Submit Cookie CSRF protection using UTF-8 normalized `crypto.timingSafeEqual` (intended for browser cookie sessions rather than stateless bearer APIs):"
      },
      {
        "text": "**Defaults**: `cookie.name = \"rvx-csrf\"`, `cookie.path = \"/\"`, `cookie.sameSite = \"lax\"`, `cookie.secure = true`, `ignoredMethods = [\"GET\", \"HEAD\", \"OPTIONS\"]`. • **Behavior**: Safe methods issue the cookie if absent; mu"
      },
      {
        "id": "compileproxytrust-resolveclientip-&-resolveclientprotocol",
        "title": "`compileProxyTrust`, `resolveClientIp` & `resolveClientProtocol`",
        "text": "Evaluates `X-Forwarded-For` right-to-left only when the socket peer matches your trust policy (`boolean | number | readonly string[] | ((ip: string) => boolean)`). Normalizes IPv4-mapped IPv6 addresses (`::ffff:10.0.0.1`"
      },
      {
        "text": "**File:** `src/proxy-check.ts`"
      },
      {
        "id": "ratelimit-&-memoryratelimitstore",
        "title": "`rateLimit` & `MemoryRateLimitStore`",
        "text": "Sliding-bucket rate limiter setting `ratelimit-limit`, `ratelimit-remaining`, and `ratelimit-reset`, throwing `TooManyRequestsError` (`429`, `ROVIX_RATE_LIMITED`, `retry-after >= 1`) when `maxRequests` is exceeded:"
      },
      {
        "text": "**Defaults**: `windowMs: 60_000`, `maxRequests: 100`, `trustProxy: false`, `message: \"Too many requests, please try again later.\"`. • **Scaling Note**: In clustered or multi-container deployments, implement `RateLimitSto"
      },
      {
        "id": "requesttimeout-body-helpers-&-securitypreset",
        "title": "`requestTimeout`, Body Helpers & `securityPreset`",
        "text": "`requestTimeout(timeoutMs)`: Rejects with `RequestTimeoutError` (`408`) if downstream execution exceeds `timeoutMs` (throws `TypeError` for non-positive or non-finite values). • `readBody`, `readTextBody`, `readJsonBody`"
      },
      {
        "id": "4-practice-progressive-exercises",
        "title": "4. Practice: Progressive Exercises"
      },
      {
        "id": "exercise-1-beginner-reject-unsafe-cors-credentials-+-wildcard",
        "title": "Exercise 1 (Beginner): Reject Unsafe CORS Credentials + Wildcard",
        "text": "**Objective**: Verify `cors()` fails fast on wildcard credentials and succeeds with an explicit origin allowlist. • **Suggested File**: `src/exercises/ex1-cors-guard.ts`"
      },
      {
        "id": "exercise-2-intermediate-rate-limit-enforcement-&-custom-store-cleanup",
        "title": "Exercise 2 (Intermediate): Rate-Limit Enforcement & Custom Store Cleanup",
        "text": "**Objective**: Configure `maxRequests: 2`, trigger HTTP `429` + `retry-after`, and register `store.dispose()` on shutdown. • **Suggested File**: `src/exercises/ex2-rate-limit.ts`"
      },
      {
        "text": "**File:** `src/exercises/ex1-cors-guard.ts`"
      },
      {
        "text": "**File:** `src/exercises/ex2-rate-limit.ts`"
      },
      {
        "id": "5-build-hardened-public-gateway-api-mini-project",
        "title": "5. Build: Hardened Public Gateway API Mini-Project"
      },
      {
        "id": "objective",
        "title": "Objective",
        "text": "Assemble `requestTimeout`, `securityPreset` (CSP, allowlist CORS, `MemoryRateLimitStore`), CSRF bootstrap (`GET /csrf-token`), and Double Submit Cookie `csrf` protection on `POST /account/profile`."
      },
      {
        "id": "complete-source-code",
        "title": "Complete Source Code",
        "text": "**File:** `src/server.ts`"
      },
      {
        "id": "6-common-mistakes-&-troubleshooting",
        "title": "6. Common Mistakes & Troubleshooting"
      },
      {
        "id": "6b-authentication-authorization-&-production-security-checklist",
        "title": "6B. Authentication, Authorization & Production Security Checklist",
        "text": "RovixJS handles transport headers, CORS, CSRF, rate limiting, trusted proxy resolution, request size limits, and timeouts out of the box—while delegating session/JWT signing and user stores to your application guards:"
      },
      {
        "id": "7-next-steps",
        "title": "7. Next Steps",
        "text": "Request Body Parsing — Configure upload caps and filename sanitization. • Authentication Guide — Implement bearer-token & role-based route guards."
      }
    ]
  },
  {
    "slug": "database-integration",
    "title": "Database Integration",
    "section": "Database",
    "description": "DatabaseRegistry, multi-connection lifecycle teardown, aggregate health checks, secret redaction, and ORM independence (ADR-017/ADR-031).",
    "keywords": [
      "database",
      "registry",
      "health check",
      "redactDatabaseUrl",
      "drizzle",
      "prisma",
      "mongoose"
    ],
    "symbols": [
      "adr-017",
      "adr-031",
      "@rovixjs/database",
      "core contracts & mock",
      "pg",
      "mysql2",
      "better-sqlite3",
      "drizzle orm (pg, mysql2, better-sqlite3)",
      "prisma client",
      "mongoose odm (mongodb)",
      "raw drivers (pg, redis clients)",
      "typeorm / mikroorm adapters",
      "drizzle-orm",
      "@prisma/client",
      "mongoose",
      "createmockdatabaseadapter",
      "createdatabasefeature(...)",
      "getdatabaseconnectiontoken(name)",
      "databaseconnection<tclient>",
      ".ping()",
      ".close()",
      ".state",
      "getdatabasetoken(name)",
      "connection.client",
      "optional: true",
      "optional: false",
      "app.initialize()",
      "databaseinitializationerror",
      "createunavailableconnection()",
      "ping()",
      "{ status: \"unavailable\" }",
      "db.transaction(...)",
      "prisma.$transaction(...)",
      "connection.startsession()",
      "drizzle-kit migrate",
      "prisma migrate deploy",
      "rovix migrate",
      "adr-032",
      "src/database-quickstart.ts",
      "getdatabasetoken<t>(name = \"default\")",
      "getdatabaseconnectiontoken<t>(name = \"default\")",
      "createdatabasetoken<t>(name)",
      "token",
      "name",
      "normalizeconnectionname",
      "createdatabasefeature(options)",
      "definedatabasefeature",
      "databaseadapter",
      "optional?: boolean",
      "createdatabasehealthcheck(connection)",
      "createdatabasehealthchecker(connections)",
      "check(name?, signal?)",
      "checkall(signal?)",
      "\"healthy\" | \"degraded\" | \"unhealthy\"",
      "redactdatabasesecrets(text)",
      "redactdatabaseurl(url)",
      "redactdatabaseerror(error)",
      "postgres://user:pass@host/db",
      "createmockdatabaseadapter(options?)",
      "connectcalls",
      "closecalls",
      "pingcalls",
      "recordedqueries",
      "shouldfailconnect",
      "shouldfailping",
      "databaseregistry",
      "createdatabaseregistry",
      "primary",
      "analytics",
      ".register(registration)",
      "databaseduplicateconnectionerror",
      ".has(name)",
      ".get(name)",
      ".getnames()",
      ".clear()",
      ".tofeature(options?)",
      "drizzle orm",
      "mongoose odm",
      "redactdatabaseurl",
      "redactdatabasesecrets",
      "src/exercises/ex1-redact-db.ts",
      "\"primary\"",
      "\"analytics\"",
      "shouldfailconnect: true",
      "createdatabaseregistry()",
      "checkall()",
      "\"degraded\"",
      "src/exercises/ex2-multi-health.ts",
      "notesservice",
      "createdatabasehealthchecker",
      "readjsonbody(ctx.request)",
      "src/notes.feature.ts",
      "src/server.ts",
      "/health/live",
      "databasenotfounderror",
      "checker.check()",
      "databasenotfounderror from checker.check()",
      "app fails startup on non-critical analytics db",
      "pool.end()",
      "raw pool.end() never runs on drizzle shutdown"
    ],
    "sections": [
      {
        "id": "1-learn-orm-independence-adr-017-adr-031",
        "title": "1. Learn: ORM Independence (`ADR-017`, `ADR-031`)",
        "text": "Many frameworks wrap database libraries in synthetic repository base classes or restrictive query builders. **RovixJS** intentionally avoids that (`ADR-017`). Instead, `@rovixjs/database` manages **connection lifecycle, "
      },
      {
        "text": "Currently implemented workspace database packages:"
      },
      {
        "text": "**Optional Peer Dependencies**: Production adapters require installing the corresponding ORM/driver (`drizzle-orm` + `pg`/`mysql2`/`better-sqlite3`, `@prisma/client`, or `mongoose`), whereas `@rovixjs/database` and `crea"
      },
      {
        "id": "native-client-ownership-required-vs-optional-boot-transactions-&-migrations",
        "title": "Native Client Ownership, Required vs. Optional Boot, Transactions & Migrations",
        "text": "**Two Singleton Providers Per Connection**: Calling `createDatabaseFeature(...)` binds both `getDatabaseConnectionToken(name)` (`DatabaseConnection<TClient>` with `.ping()`, `.close()`, `.state`) and `getDatabaseToken(na"
      },
      {
        "id": "2-quick-start-zero-dependency-mock-adapter",
        "title": "2. Quick Start (Zero-Dependency Mock Adapter)",
        "text": "Because `@rovixjs/database` ships `createMockDatabaseAdapter`, you can run and test full lifecycle startup, DI wiring, SQL logging, health probes, and reverse shutdown without provisioning PostgreSQL or MongoDB first."
      },
      {
        "text": "**File:** `src/database-quickstart.ts`"
      },
      {
        "id": "3-explore-api-database-contracts-&-multi-connection-registry",
        "title": "3. Explore API: Database Contracts & Multi-Connection Registry"
      },
      {
        "id": "core-exports-@rovixjsdatabase",
        "title": "Core Exports (`@rovixjs/database`)",
        "text": "**`getDatabaseToken<T>(name = \"default\")`** / **`getDatabaseConnectionToken<T>(name = \"default\")`** / **`createDatabaseToken<T>(name)`**: Return cached or distinct branded DI `Token` instances after normalizing `name` (`"
      },
      {
        "id": "class-databaseregistry-createdatabaseregistry",
        "title": "Class: `DatabaseRegistry` (`createDatabaseRegistry`)",
        "text": "Centralizes multi-database registration (`primary` PostgreSQL + optional `analytics` store) into one coordinated feature:"
      },
      {
        "id": "adapter-package-summary",
        "title": "Adapter Package Summary"
      },
      {
        "id": "4-practice-progressive-exercises",
        "title": "4. Practice: Progressive Exercises"
      },
      {
        "id": "exercise-1-beginner-redact-connection-strings-in-diagnostics",
        "title": "Exercise 1 (Beginner): Redact Connection Strings in Diagnostics",
        "text": "**Objective**: Confirm `redactDatabaseUrl` and `redactDatabaseSecrets` hide credentials. • **Suggested File**: `src/exercises/ex1-redact-db.ts`"
      },
      {
        "id": "exercise-2-intermediate-aggregate-multi-connection-health-checker",
        "title": "Exercise 2 (Intermediate): Aggregate Multi-Connection Health Checker",
        "text": "**Objective**: Register `\"primary\"` (healthy) and `\"analytics\"` (`shouldFailConnect: true`, `optional: true`) via `createDatabaseRegistry()`, run `checkAll()`, and assert aggregate status `\"degraded\"`. • **Suggested File"
      },
      {
        "text": "**File:** `src/exercises/ex1-redact-db.ts`"
      },
      {
        "text": "**File:** `src/exercises/ex2-multi-health.ts`"
      },
      {
        "id": "5-build-persistent-notes-api-mini-project",
        "title": "5. Build: Persistent Notes API Mini-Project"
      },
      {
        "id": "objective",
        "title": "Objective",
        "text": "Combine constructor-injected `NotesService`, `@rovixjs/database`'s `DatabaseRegistry`, `createDatabaseHealthChecker`, `readJsonBody(ctx.request)` inside functional feature routes, and graceful shutdown."
      },
      {
        "id": "complete-source-files",
        "title": "Complete Source Files",
        "text": "**File:** `src/notes.feature.ts`"
      },
      {
        "text": "**File:** `src/server.ts`"
      },
      {
        "id": "6-common-mistakes-&-troubleshooting",
        "title": "6. Common Mistakes & Troubleshooting"
      },
      {
        "id": "7-next-steps",
        "title": "7. Next Steps",
        "text": "Drizzle ORM Guide • Prisma ORM Guide"
      }
    ]
  },
  {
    "slug": "drizzle-orm",
    "title": "Drizzle ORM Guide",
    "section": "Database",
    "description": "Using @rovixjs-internal/db-drizzle for PostgreSQL, MySQL, and SQLite with getDrizzleToken(), lifecycle cleanup, and health checks.",
    "keywords": [
      "drizzle",
      "postgresql",
      "mysql",
      "sqlite",
      "getDrizzleToken",
      "createDrizzleFeature"
    ],
    "symbols": [
      "@rovixjs/db-drizzle",
      "drizzle-orm/node-postgres",
      "drizzle-orm/mysql2",
      "drizzle-orm/better-sqlite3",
      "adr-017",
      "adr-031",
      "drizzle-orm",
      "pg",
      "mysql2",
      "better-sqlite3",
      "drizzle-kit",
      "drizzledatabaselike",
      "createdrizzlefeature(options)",
      "definedrizzlefeature",
      "createdrizzleadapter(options)",
      "getdrizzletoken<t>(name = \"default\")",
      "getdrizzleconnectiontoken<t>(name = \"default\")",
      "getdrizzleclient<t>(container, name = \"default\")",
      "isdrizzleclientavailable(client)",
      "{ db, close }",
      "app.shutdown()",
      "src/drizzle-quickstart.example.ts",
      "close()",
      "src/drizzle-structural.ts",
      "getdrizzletoken()",
      "src/health-service-drizzle.ts",
      "createdrizzlefeature",
      "optional: true",
      "getdrizzleclient(container)",
      "databaseconnectionerror",
      "await db.transaction(async (tx) => { ... })",
      "drizzle.config.ts",
      "drizzle-kit generate",
      "drizzle-kit migrate",
      "await app.shutdown()",
      "{ db, close: () => pool.end() }",
      "drizzle(pool)",
      ", rovixjs generates matching driver imports, schema tables, and ",
      "node-postgres",
      "mysql2/promise",
      "drizzlerepository",
      "23505",
      "23503",
      "400",
      "409"
    ],
    "sections": [
      {
        "id": "1-learn-why-@rovixjsdb-drizzle-exists",
        "title": "1. Learn: Why `@rovixjs/db-drizzle` Exists",
        "text": "`@rovixjs/db-drizzle` connects Drizzle ORM (`drizzle-orm/node-postgres`, `drizzle-orm/mysql2`, `drizzle-orm/better-sqlite3`) into RovixJS's DI container, health probes, secret redaction, and reverse-order shutdown (`ADR-"
      },
      {
        "text": "**Optional Peer Dependencies**: Production usage requires installing `drizzle-orm` and your SQL driver (`pg`, `mysql2`, or `better-sqlite3`) plus `drizzle-kit` for migrations. Structural mocks matching `DrizzleDatabaseLi"
      },
      {
        "id": "2-explore-api-exported-contracts-@rovixjsdb-drizzle",
        "title": "2. Explore API: Exported Contracts (`@rovixjs/db-drizzle`)"
      },
      {
        "id": "3-quick-start-with-drizzle-orm-+-pg-peers",
        "title": "3. Quick Start (With `drizzle-orm` + `pg` Peers)",
        "text": "Pass a factory returning `{ db, close }` so `app.shutdown()` drains and closes the underlying driver pool cleanly:"
      },
      {
        "text": "**File:** `src/drizzle-quickstart.example.ts`"
      },
      {
        "id": "4-runnable-examples-zero-external-db-required",
        "title": "4. Runnable Examples (Zero External DB Required)"
      },
      {
        "id": "example-1-feature-lifecycle-&-close-teardown-verification",
        "title": "Example 1: Feature Lifecycle & `close()` Teardown Verification",
        "text": "**File:** `src/drizzle-structural.ts`"
      },
      {
        "id": "example-2-injecting-getdrizzletoken-into-class-services",
        "title": "Example 2: Injecting `getDrizzleToken()` into Class Services",
        "text": "**File:** `src/health-service-drizzle.ts`"
      },
      {
        "id": "5-practice-transactions-&-troubleshooting",
        "title": "5. Practice, Transactions & Troubleshooting",
        "text": "**Practice**: Update `createDrizzleFeature` to return an async factory that rejects and set `optional: true`; verify `isDrizzleClientAvailable(client)` handles degraded mode while `getDrizzleClient(container)` throws `Da"
      },
      {
        "id": "5b-dialect-configurations-&-migration-workflow-postgresql-mysql-sqlite",
        "title": "5B. Dialect Configurations & Migration Workflow (PostgreSQL, MySQL, SQLite)",
        "text": "When scaffolding with `create-rovixjs --starter database --database drizzle --dialect <postgresql|mysql|sqlite>`, RovixJS generates matching driver imports, schema tables, and `drizzle.config.ts`:"
      },
      {
        "id": "postgresql-node-postgres-+-pg",
        "title": "PostgreSQL (`node-postgres` + `pg`)"
      },
      {
        "id": "mysql-mysql2promise",
        "title": "MySQL (`mysql2/promise`)"
      },
      {
        "id": "sqlite-better-sqlite3",
        "title": "SQLite (`better-sqlite3`)"
      },
      {
        "id": "step-by-step-drizzle-kit-migrations",
        "title": "Step-by-Step Drizzle Kit Migrations"
      },
      {
        "id": "6-next-steps",
        "title": "6. Next Steps",
        "text": "Complete Users CRUD Tutorial — Pair the Users CRUD feature architecture with the `DrizzleRepository` from Section 4. • Database Error Translation — Translate SQL constraint codes (`23505`, `23503`) into HTTP `400`/`409`."
      }
    ]
  },
  {
    "slug": "prisma-orm",
    "title": "Prisma ORM Guide",
    "section": "Database",
    "description": "Connecting Prisma Client with createPrismaFeature(), getPrismaToken(), graceful $disconnect(), and native migrations.",
    "keywords": [
      "prisma",
      "getPrismaToken",
      "createPrismaFeature",
      "orm",
      "sql"
    ],
    "symbols": [
      "prismaclient",
      "adr-017",
      "adr-031",
      "@rovixjs/db-prisma",
      "$connect()",
      "$disconnect()",
      "@prisma/client",
      "prisma generate",
      "prismaclientlike",
      "$connect",
      "$disconnect",
      "createprismafeature(options)",
      "defineprismafeature",
      "createprismaadapter(options)",
      "getprismatoken<t>(name = \"default\")",
      "getprismaconnectiontoken<t>(name = \"default\")",
      "getprismaclient<t>(container, name = \"default\")",
      "isprismaclientavailable(client)",
      "src/prisma-quickstart.example.ts",
      "src/prisma-structural.ts",
      "src/prisma-service-di.ts",
      "optional: true",
      "createprismafeature",
      "false",
      "await prisma.$transaction(async (tx) => { ... })",
      "npx prisma generate",
      "npx prisma migrate deploy",
      "createapplication",
      "@rovixjs/core",
      "configuration",
      "@rovixjs/node",
      "databaseregistry",
      "--starter database --database prisma"
    ],
    "sections": [
      {
        "id": "1-learn-managed-prismaclient-lifecycle-adr-017-adr-031",
        "title": "1. Learn: Managed `PrismaClient` Lifecycle (`ADR-017`, `ADR-031`)",
        "text": "`@rovixjs/db-prisma` manages `PrismaClient` connection (`$connect()`), graceful disconnection (`$disconnect()`) during Core shutdown, secret-redacted startup diagnostics, optional degraded startup, and health checks — wi"
      },
      {
        "text": "**Optional Peer Dependency**: Production apps must install `@prisma/client` and run `prisma generate`. Structurally compatible mock clients implementing `PrismaClientLike` (`$connect`, `$disconnect`) compile and run clea"
      },
      {
        "id": "2-explore-api-exported-contracts-@rovixjsdb-prisma",
        "title": "2. Explore API: Exported Contracts (`@rovixjs/db-prisma`)"
      },
      {
        "id": "3-quick-start-with-@prismaclient-peer",
        "title": "3. Quick Start (With `@prisma/client` Peer)",
        "text": "**File:** `src/prisma-quickstart.example.ts`"
      },
      {
        "id": "4-runnable-structural-examples-zero-external-db-required",
        "title": "4. Runnable Structural Examples (Zero External DB Required)"
      },
      {
        "id": "example-1-availability-check-&-clean-$disconnect",
        "title": "Example 1: Availability Check & Clean `$disconnect()`",
        "text": "**File:** `src/prisma-structural.ts`"
      },
      {
        "id": "example-2-injecting-prisma-into-class-services",
        "title": "Example 2: Injecting Prisma into Class Services",
        "text": "**File:** `src/prisma-service-di.ts`"
      },
      {
        "id": "5-practice-transactions-&-troubleshooting",
        "title": "5. Practice, Transactions & Troubleshooting",
        "text": "**Practice**: Pass `optional: true` and a failing `$connect()` factory into `createPrismaFeature`, boot the application, and confirm `isPrismaClientAvailable(client)` evaluates to `false` without crashing startup. • **Tr"
      },
      {
        "id": "6-next-steps",
        "title": "6. Next Steps",
        "text": "Database Integration — Health check aggregation via `DatabaseRegistry`. • CLI & Generators — Generate `--starter database --database prisma` projects."
      }
    ]
  },
  {
    "slug": "mongoose-odm",
    "title": "Mongoose ODM Guide",
    "section": "Database",
    "description": "Isolated Mongoose Connections, per-model DI tokens via getMongooseModelToken(), model array registration, and replica set transactions.",
    "keywords": [
      "mongoose",
      "mongodb",
      "models",
      "getMongooseToken",
      "createMongooseFeature"
    ],
    "symbols": [
      "adr-031",
      "mongoose.connect()",
      "@rovixjs/db-mongoose",
      "connection",
      "mongoose.createconnection()",
      "app.shutdown()",
      "mongoose",
      "mongooseconnectionlike",
      "createmongoosefeature(options)",
      "definemongoosefeature",
      "getmongoosetoken(name = \"default\")",
      "getmongooseconnectiontoken(name = \"default\")",
      "getmongoosemodeltoken(modelname, connname = \"default\")",
      "getmongooseclient(container, name)",
      "getmongoosemodel(container, modelname, connname)",
      "registermongoosemodel(connection, def)",
      "registermongoosemodels(connection, defs)",
      "ismongooseclientavailable",
      "ismongoosemodelavailable",
      "src/mongoose-quickstart.example.ts",
      "getmongoosemodel()",
      "src/mongoose-structural.ts",
      "src/mongoose-service-di.ts",
      "await session.withtransaction(...)",
      "connection.startsession()",
      "mongod",
      "session.endsession()",
      "finally",
      "mongodb_uri",
      "optional: true"
    ],
    "sections": [
      {
        "id": "1-learn-isolated-mongoose-connections-adr-031",
        "title": "1. Learn: Isolated Mongoose Connections (`ADR-031`)",
        "text": "Standard Mongoose usage often calls the global `mongoose.connect()` singleton, leaking shared connection state across parallel test suites and preventing multi-database isolation."
      },
      {
        "text": "`@rovixjs/db-mongoose` creates **isolated Mongoose `Connection` instances** (`mongoose.createConnection()`) and binds per-model DI tokens into Core's application container, closing connections automatically during `app.s"
      },
      {
        "text": "**Optional Peer Dependency**: Production MongoDB persistence requires installing `mongoose` and running MongoDB. Structural doubles matching `MongooseConnectionLike` allow zero-database local testing."
      },
      {
        "id": "2-explore-api-verified-contracts-@rovixjsdb-mongoose",
        "title": "2. Explore API: Verified Contracts (`@rovixjs/db-mongoose`)"
      },
      {
        "id": "3-quick-start-with-mongoose-peer",
        "title": "3. Quick Start (With `mongoose` Peer)",
        "text": "**File:** `src/mongoose-quickstart.example.ts`"
      },
      {
        "id": "4-runnable-structural-examples-zero-external-mongodb-required",
        "title": "4. Runnable Structural Examples (Zero External MongoDB Required)"
      },
      {
        "id": "example-1-structural-model-resolution-via-getmongoosemodel",
        "title": "Example 1: Structural Model Resolution via `getMongooseModel()`",
        "text": "**File:** `src/mongoose-structural.ts`"
      },
      {
        "id": "example-2-injecting-model-&-connection-tokens-in-services",
        "title": "Example 2: Injecting Model & Connection Tokens in Services",
        "text": "**File:** `src/mongoose-service-di.ts`"
      },
      {
        "id": "5-transactions-replica-sets-&-troubleshooting",
        "title": "5. Transactions, Replica Sets & Troubleshooting",
        "text": "**Transactions**: Multi-document MongoDB transactions (`await session.withTransaction(...)` via `connection.startSession()`) require a **MongoDB Replica Set** (standalone single-node `mongod` instances reject transaction"
      },
      {
        "id": "6-next-steps",
        "title": "6. Next Steps",
        "text": "Database Integration — Health check aggregation across multiple connections. • Testing Guide — Test Mongoose services deterministically using isolated connection instances."
      }
    ]
  },
  {
    "slug": "logging-and-error-handling",
    "title": "Logging and Error Handling",
    "section": "Observability",
    "description": "Typed HttpError hierarchy, RFC 7807 Problem Details (https://rovixjs.dev/errors/*), production sanitization, and Pino request correlation.",
    "keywords": [
      "logging",
      "pino",
      "errors",
      "problem details",
      "rfc 7807",
      "createLoggingFeature"
    ],
    "symbols": [
      "@rovixjs/http",
      "application/problem+json",
      "@rovixjs/logger-pino",
      "x-request-id",
      "x-correlation-id",
      "traceid",
      "spanid",
      "adr-035",
      "pino",
      "pino-pretty",
      "minimal",
      "createlogger()",
      "createloggingfeature()",
      "bash pnpm add pino # or: npm install pino ",
      "src/logger-quickstart.ts",
      "createlogger(options?)",
      "logger",
      "trace",
      "debug",
      "info",
      "warn",
      "error",
      "fatal",
      "child()",
      "flush()",
      "ascorelogger()",
      "default_redact_paths",
      "\"[redacted]\"",
      "requestlogger(options?)",
      "{ reqid, traceid, spanid }",
      "weakmap",
      "getrequestlogger(ctx)",
      "hasrequestlogger(ctx)",
      "setrequestlogger(ctx, logger)",
      "ctx.logger",
      "unknown",
      "requestlogger()",
      "createloggingfeature(options?)",
      "logger_token",
      "getloggertoken(name)",
      "singleton",
      "request_logger_token",
      "request",
      ") with automatic ",
      "logger.ascorelogger()",
      ".ascorelogger()",
      "createapplication({ logger })",
      "createhttperrorhandler",
      "default_censor",
      "resolveredaction",
      "redactsecrets(text)",
      "createerrorserializer",
      "frameworkerrorserializer",
      "requestserializer",
      "responseserializer",
      "src/correlated-logging.ts",
      " replaces secrets with ",
      " into a core app, resolve ",
      "src/exercises/ex-logging.ts",
      "error: no request-scoped logger found",
      "log entries missing traceid / spanid",
      "applicationoptions.logger",
      "conflicterror"
    ],
    "sections": [
      {
        "id": "1-learn-coordinated-client-errors-&-server-telemetry",
        "title": "1. Learn: Coordinated Client Errors & Server Telemetry",
        "text": "Production backends need two coordinated signals whenever work succeeds or fails:"
      },
      {
        "text": "**Installing the Optional `pino` Peer Dependency** `@rovixjs/logger-pino` delegates formatting to `pino` at runtime via Node module resolution (and optional `pino-pretty` in development), and is not automatically bundled"
      },
      {
        "id": "2-quick-start-per-request-child-loggers-&-redaction",
        "title": "2. Quick Start: Per-Request Child Loggers & Redaction",
        "text": "**File:** `src/logger-quickstart.ts`"
      },
      {
        "id": "3-explore-api-@rovixjslogger-pino-&-error-correlation",
        "title": "3. Explore API: `@rovixjs/logger-pino` & Error Correlation"
      },
      {
        "id": "logger-factory-middleware-&-di-feature",
        "title": "Logger Factory, Middleware & DI Feature",
        "text": "**`createLogger(options?)`**: Creates a Pino-backed `Logger` (`trace`, `debug`, `info`, `warn`, `error`, `fatal`, `child()`, `flush()`, `asCoreLogger()`). Deep path redaction is enabled automatically (`DEFAULT_REDACT_PAT"
      },
      {
        "id": "correlating-rfc-7807-errors-with-server-logs",
        "title": "Correlating RFC 7807 Errors with Server Logs",
        "text": "**File:** `src/correlated-logging.ts`"
      },
      {
        "id": "4-practice-redaction-&-di-feature-logging",
        "title": "4. Practice: Redaction & DI Feature Logging",
        "text": "**Beginner**: Verify `redactSecrets(\"postgres://user:my-pass@host/db authorization=Bearer tok\")` replaces secrets with `\"[REDACTED]\"`. • **Intermediate**: Wire `createLoggingFeature({ options: { level: \"debug\", name: \"wo"
      },
      {
        "text": "**File:** `src/exercises/ex-logging.ts`"
      },
      {
        "id": "5-common-mistakes-&-troubleshooting",
        "title": "5. Common Mistakes & Troubleshooting"
      },
      {
        "id": "6-next-steps",
        "title": "6. Next Steps",
        "text": "Observability, Tracing & Metrics — Correlate W3C spans and Prometheus metrics automatically. • Database Error Translation — Map constraint violations to `ConflictError` while logging causes securely."
      }
    ]
  },
  {
    "slug": "observability",
    "title": "Observability, Tracing & Metrics",
    "section": "Observability",
    "description": "W3C traceparent propagation, distributed spans, cardinality-bounded HTTP metrics, Prometheus exposition, and opt-in AsyncLocalStorage.",
    "keywords": [
      "observability",
      "tracing",
      "w3c",
      "metrics",
      "prometheus",
      "span",
      "opentelemetry"
    ],
    "symbols": [
      "adr-035",
      "@rovixjs/observability",
      "traceparent",
      "tracestate",
      "/metrics",
      "@rovixjs/logger-pino",
      "observability()",
      "createapplication({ observability })",
      "app.use(requestlogger())",
      "traceid",
      "spanid",
      "ctx.span",
      "ctx.logger",
      "unknown",
      "routecontext",
      "getactivespan(ctx)",
      "gettracecontext(ctx)",
      "getrequestlogger(ctx)",
      "http.route",
      "/orders/:id",
      "\"unmatched\"",
      "exactoptionalpropertytypes: true",
      "observability<{ readonly request: httprequest }>(manager)",
      "src/observability-quickstart.ts",
      "requestlogger()",
      "pino",
      "pnpm add pino",
      "middleware & lifecycle",
      "w3c trace context",
      "tracer & processors",
      "metrics & prometheus",
      "context & asynclocalstorage",
      "redaction",
      "http.server.request.count",
      "http.server.request.duration",
      "http.server.active_requests",
      "http.server.errors.count",
      "src/tracing-als.ts",
      "src/exercises/ex1-redact.ts",
      "metricsregistry",
      "\"orders.created\"",
      "{ tier: \"pro\" }",
      "formatprometheus",
      "src/exercises/ex2-custom-metric.ts",
      "observability",
      "requestlogger",
      "spankind.internal",
      "src/server.ts",
      "undefined",
      "getactivespan(ctx) returns undefined",
      "'ctx.span' is of type 'unknown'",
      "ts error 'ctx.span' is of type 'unknown'",
      "unbounded metric memory growth",
      "inmemoryspanexporter"
    ],
    "sections": [
      {
        "id": "1-learn-the-three-pillars-of-telemetry-adr-035",
        "title": "1. Learn: The Three Pillars of Telemetry (`ADR-035`)",
        "text": "`@rovixjs/observability` delivers dependency-free (Node built-ins only), OpenTelemetry-aligned distributed tracing, W3C Trace Context propagation (`traceparent`, `tracestate`), cardinality-guarded HTTP metrics, Prometheu"
      },
      {
        "id": "critical-architectural-rules",
        "title": "Critical Architectural Rules",
        "text": "**Middleware Ordering Matters**: Pass `observability()` in `createApplication({ observability })` (so it runs **before** global `app.use(requestLogger())`), guaranteeing `traceId` and `spanId` exist before the child logg"
      },
      {
        "id": "2-quick-start-tracing-+-logging-+-metrics-together",
        "title": "2. Quick Start: Tracing + Logging + `/metrics` Together",
        "text": "Under TypeScript `exactOptionalPropertyTypes: true`, type-parameterize `observability<{ readonly request: HttpRequest }>(manager)` when assigning to `createApplication({ observability })`. Running `src/observability-quic"
      },
      {
        "text": "**File:** `src/observability-quickstart.ts`"
      },
      {
        "id": "3-explore-api-exported-symbols-&-built-in-metrics",
        "title": "3. Explore API: Exported Symbols & Built-In Metrics"
      },
      {
        "id": "@rovixjsobservability-surface",
        "title": "`@rovixjs/observability` Surface"
      },
      {
        "id": "built-in-http-metrics-recorded-automatically",
        "title": "Built-In HTTP Metrics Recorded Automatically"
      },
      {
        "id": "4-practical-example-propagating-spans-across-nested-async-services-als",
        "title": "4. Practical Example: Propagating Spans Across Nested Async Services (ALS)",
        "text": "**File:** `src/tracing-als.ts`"
      },
      {
        "id": "5-practice-progressive-exercises",
        "title": "5. Practice: Progressive Exercises"
      },
      {
        "id": "exercise-1-beginner-secret-redaction-on-urls-&-headers",
        "title": "Exercise 1 (Beginner): Secret Redaction on URLs & Headers",
        "text": "**Objective**: Verify passwords, tokens, and authorization values mask cleanly before hitting spans or logs. • **Suggested File**: `src/exercises/ex1-redact.ts`"
      },
      {
        "id": "exercise-2-intermediate-custom-business-metric-+-prometheus-export",
        "title": "Exercise 2 (Intermediate): Custom Business Metric + Prometheus Export",
        "text": "**Objective**: Create a `MetricsRegistry`, record `\"orders.created\"` with label `{ tier: \"pro\" }`, and export Prometheus exposition text via `formatPrometheus`. • **Suggested File**: `src/exercises/ex2-custom-metric.ts`"
      },
      {
        "text": "**File:** `src/exercises/ex1-redact.ts`"
      },
      {
        "text": "**File:** `src/exercises/ex2-custom-metric.ts`"
      },
      {
        "id": "6-build-monitored-order-checkout-api-mini-project",
        "title": "6. Build: Monitored Order Checkout API Mini-Project"
      },
      {
        "id": "objective",
        "title": "Objective",
        "text": "Combine `observability`, `requestLogger`, custom business child spans (`SpanKind.INTERNAL`), custom counter metrics, structured in-memory log capture, and a Prometheus `/metrics` endpoint."
      },
      {
        "text": "**File:** `src/server.ts`"
      },
      {
        "id": "7-common-mistakes-&-troubleshooting",
        "title": "7. Common Mistakes & Troubleshooting"
      },
      {
        "id": "8-next-steps",
        "title": "8. Next Steps",
        "text": "Logging & Error Correlation — Configure Pino log redaction and RFC 7807 error logging. • Testing Guide — Assert emitted telemetry spans using `InMemorySpanExporter`."
      }
    ]
  },
  {
    "slug": "cli",
    "title": "CLI & Developer Tooling",
    "section": "CLI & Tooling",
    "description": "create-rovixjs project initializer, 8 rovix code generators (route, controller, service, repository, middleware, guard, validator, feature), and rovix doctor.",
    "keywords": [
      "cli",
      "create-rovixjs",
      "rovix",
      "generate",
      "doctor",
      "scaffolding"
    ],
    "symbols": [
      "adr-032",
      "adr-036",
      "node:*",
      "node.js >= 18.3.0",
      "create-rovixjs",
      "packages/create-rovixjs",
      "@rovixjs/cli",
      "rovix",
      "packages/cli",
      "devdependency",
      "rovix start",
      "rovix build",
      "rovix generate",
      "rovix inspect",
      "rovix protocol",
      "rovix doctor",
      "adr-031",
      "adr-038",
      "packages/create-rovixjs/src/args.ts",
      "--starter <type>",
      "--database <orm>",
      "--dialect <dialect>",
      "--package-manager <pm>",
      "--install",
      "--skip-install",
      "--install / --skip-install",
      "--git",
      "--skip-git",
      "--git / --skip-git",
      "--plan <file.json>",
      "--yes",
      "--dry-run",
      "--package-scope <scope>",
      "--help",
      "--version",
      "--help / --version",
      "--template",
      "--db",
      "--pm",
      "--plan",
      "\"initgit\"",
      "\"initializegit\"",
      "--starter minimal",
      "--starter database",
      "src/server.ts",
      "src/config.ts",
      "src/app.ts",
      "src/features/health/health.feature.ts",
      "tests/app.test.ts",
      "drizzle",
      "prisma",
      "mongoose",
      "pnpm exec rovix",
      "npm exec -- rovix",
      "yarn rovix",
      "npm run generate -- ...",
      "rovix start [options]",
      "rovix build [options]",
      "rovix generate <type> <name>",
      "rovix help",
      "rovix version",
      "rovix generate module",
      "rovix inspect:di",
      "rovix dev",
      "rovix migrate",
      "package.json",
      "--watch",
      "--debug [port|host:port]",
      "--inspect [port|host:port]",
      "--inspect-brk [port|host:port]",
      "--prod",
      "--port <number>",
      "--host <address>",
      "--entry <path>",
      "--tsconfig <path>",
      "--cwd <path>",
      "--clean",
      "--verbose",
      "controller",
      "route",
      "service",
      "repository",
      "middleware",
      "guard",
      "validator",
      "feature",
      "packages/cli/src/commands/generate.ts",
      "--style, -s <functional|class>",
      "--directory, -d <path>",
      "--overwrite",
      "@rovixjs",
      "--help, -h",
      "packages/cli/src/commands/doctor.ts",
      "--json",
      "--strict",
      "core",
      "node",
      "router",
      "@rovixjs/*",
      "db-prisma",
      "db-drizzle",
      "db-mongoose",
      "observability",
      "logger-pino",
      "security",
      "validation",
      "\"type\": \"module\"",
      "tsconfig.json",
      "strict: true",
      "\"module\": \"nodenext\"",
      ".env.example",
      ">= 18.3.0",
      " when ",
      ", and ",
      " when any ",
      " diagnostic occurs. never reads or prints ",
      "get http://127.0.0.1:3000/health/live",
      "get http://127.0.0.1:3000/health/ready",
      "get http://127.0.0.1:3000/api/greeting",
      "post http://127.0.0.1:3000/api/greeting",
      "--database drizzle",
      "users",
      "static readonly inject",
      "erasablesyntaxonly",
      "src/validators/create-user.validator.ts",
      "src/guards/auth.guard.ts",
      "src/features/users/users.repository.ts",
      "src/features/users/users.service.ts",
      "src/features/users/users.controller.ts",
      "src/features/users/users.feature.ts",
      "../escape",
      "con",
      "prn",
      "aux",
      "target directory \"...\" exists and is not empty.",
      "error: unknown generator type \"...\"",
      "mixed package scopes detected",
      "mixed package scopes detected in rovix doctor",
      "503 service unavailable",
      "/health/ready",
      "npm create --"
    ],
    "sections": [
      {
        "id": "1-two-tier-cli-architecture-adr-032-adr-036",
        "title": "1. Two-Tier CLI Architecture (`ADR-032`, `ADR-036`)",
        "text": "RovixJS cleanly separates project scaffolding from in-project code generation and diagnostics across two packages built exclusively on `node:*` standard library modules (`Node.js >= 18.3.0`):"
      },
      {
        "text": "The CLI uses only Node.js built-in modules (`Node.js >= 18.3.0`) and never wraps ORM migration binaries (`ADR-031`, `ADR-032`, `ADR-038`)."
      },
      {
        "id": "2-project-initializer-create-rovixjs",
        "title": "2. Project Initializer: `create-rovixjs`"
      },
      {
        "id": "supported-options-packagescreate-rovixjssrcargsts",
        "title": "Supported Options (`packages/create-rovixjs/src/args.ts`)"
      },
      {
        "text": "*(Legacy flags such as `--template`, `--db`, or `--pm` do not exist and are rejected immediately.)*"
      },
      {
        "id": "declarative-json-plan-plan",
        "title": "Declarative JSON Plan (`--plan`)"
      },
      {
        "text": "*(Note: `--plan` also accepts legacy `\"initGit\"` as an alias for `\"initializeGit\"`.)*"
      },
      {
        "id": "generated-starter-structures",
        "title": "Generated Starter Structures"
      },
      {
        "title": "Minimal Starter (`--starter minimal` — 15 Files)"
      },
      {
        "title": "Database Starters (`--starter database`)",
        "text": "All database starters share `src/server.ts`, `src/config.ts`, `src/app.ts`, `src/features/health/health.feature.ts`, `tests/app.test.ts`, and add ORM-specific integration:"
      },
      {
        "id": "3-developer-cli-rovix-@rovixjscli",
        "title": "3. Developer CLI: `rovix` (`@rovixjs/cli`)",
        "text": "Run via package manager exec (`pnpm exec rovix`, `npm exec -- rovix`, `yarn rovix`) or `npm run generate -- ...`:"
      },
      {
        "id": "top-level-commands",
        "title": "Top-Level Commands"
      },
      {
        "text": "*(Commands like `rovix generate module`, `rovix inspect:di`, `rovix dev`, or `rovix migrate` do **not** exist.)*"
      },
      {
        "id": "application-startup-&-build-rovix-start-rovix-build",
        "title": "Application Startup & Build (`rovix start`, `rovix build`)",
        "text": "Generated projects expose standard `package.json` scripts powered directly by `rovix`:"
      },
      {
        "id": "exact-supported-generator-types-8-types",
        "title": "Exact Supported Generator Types (`8` Types)"
      },
      {
        "id": "generator-flags-packagesclisrccommandsgeneratets",
        "title": "Generator Flags (`packages/cli/src/commands/generate.ts`)",
        "text": "`--style, -s <functional|class>`: Choose functional factory vs plain class style. • `--directory, -d <path>`: Override default destination directory."
      },
      {
        "id": "4-rovix-doctor-diagnostics-packagesclisrccommandsdoctorts",
        "title": "4. `rovix doctor` Diagnostics (`packages/cli/src/commands/doctor.ts`)",
        "text": "`rovix doctor` never modifies files or connects to remote registries. Supported flags are `--cwd <path>` and `--json` (there is no `--strict` flag). It verifies:"
      },
      {
        "id": "5-practical-cli-workflows-&-end-to-end-tutorial",
        "title": "5. Practical CLI Workflows & End-to-End Tutorial"
      },
      {
        "id": "workflow-1-scaffold-a-minimal-starter-&-verify-health-probes",
        "title": "Workflow 1: Scaffold a Minimal Starter & Verify Health Probes"
      },
      {
        "text": "Verify `GET http://127.0.0.1:3000/health/live`, `GET http://127.0.0.1:3000/health/ready`, `GET http://127.0.0.1:3000/api/greeting`, and `POST http://127.0.0.1:3000/api/greeting`."
      },
      {
        "id": "workflow-2-scaffold-a-database-ready-starter-database-drizzle",
        "title": "Workflow 2: Scaffold a Database-Ready Starter (`--database drizzle`)"
      },
      {
        "id": "workflow-3-generate-a-full-users-feature-with-rovix-generate",
        "title": "Workflow 3: Generate a Full `users` Feature with `rovix generate`",
        "text": "Run the generator commands inside your project to create validator, repository, service, guard, controller, and feature manifests with `--dry-run` safety first:"
      },
      {
        "text": "Wire the generated files cleanly with `static readonly inject` and explicit private fields (`erasableSyntaxOnly` safe):"
      },
      {
        "text": "**File:** `src/validators/create-user.validator.ts`"
      },
      {
        "text": "**File:** `src/guards/auth.guard.ts`"
      },
      {
        "text": "**File:** `src/features/users/users.repository.ts`"
      },
      {
        "text": "**File:** `src/features/users/users.service.ts`"
      },
      {
        "text": "**File:** `src/features/users/users.controller.ts`"
      },
      {
        "text": "**File:** `src/features/users/users.feature.ts`"
      },
      {
        "id": "6-security-input-guards-troubleshooting-&-faq",
        "title": "6. Security Input Guards, Troubleshooting & FAQ",
        "text": "`rovix generate` validates names before touching disk, rejecting path traversal (`../escape`), Windows reserved device names (`CON`, `PRN`, `AUX`), and overwriting existing files unless `--overwrite` is supplied."
      },
      {
        "id": "7-next-steps",
        "title": "7. Next Steps",
        "text": "CLI Code Generators (`rovix generate`) — Compare all 8 functional vs. class code templates and work through 6 hands-on CLI tutorials. • CLI Doctor Diagnostics (`rovix doctor`) — Inspect all 5 check categories, `--json` o"
      }
    ]
  },
  {
    "slug": "cli-generators",
    "title": "CLI Code Generators",
    "section": "CLI & Tooling",
    "description": "Complete reference for rovix generate across all 8 artifact types in both functional and class styles, flags, caveats, and 6 hands-on CLI tutorials.",
    "keywords": [
      "rovix generate",
      "generators",
      "controller",
      "service",
      "repository",
      "guard",
      "validator"
    ],
    "symbols": [
      "feature",
      "feature (f)",
      "controller",
      "controller (c)",
      "route",
      "rt",
      "route (rt)",
      "service",
      "service (s)",
      "repository",
      "repository (r)",
      "middleware",
      "middleware (m)",
      "guard",
      "validator",
      "validator (v)",
      "--style",
      "-s <functional|class>",
      "--style, -s <functional|class>",
      "--directory",
      "-d <path>",
      "--directory, -d <path>",
      "--cwd <path>",
      "--overwrite",
      "--dry-run",
      "--package-scope <scope>",
      "--help",
      "-h",
      "--help, -h",
      "@rovixjs/cli",
      "rovix g feature orders",
      "--style functional",
      "--style class",
      "service --style functional",
      "createordersservice(): ordersservice",
      "findall",
      "findbyid",
      "create",
      "service --style class",
      "export class ordersservice",
      "repository --style functional",
      "createordersrepository(): ordersrepository",
      "save",
      "delete",
      "repository --style class",
      "export class ordersrepository",
      "middleware --style functional",
      "createordersmiddleware()",
      "ordersmiddleware",
      "readonly handle",
      "validator --style functional",
      "validateorders(value)",
      "validationerror",
      "ordersvalidator implements validationschema",
      "guard --style functional",
      "createordersguard(options)",
      "ordersguard",
      "erasablesyntaxonly: true",
      "@rovixjs/*",
      "0.0.0",
      "create-rovixjs",
      "rovix",
      "--skip-install",
      ".packages/*.tgz",
      "orders",
      "invoices",
      "rovix doctor --json",
      ", ",
      "--plan"
    ],
    "sections": [
      {
        "id": "supported-generator-types-&-default-destinations",
        "title": "Supported Generator Types & Default Destinations"
      },
      {
        "id": "generator-cli-flags",
        "title": "Generator CLI Flags"
      },
      {
        "id": "verified-functional-vs-class-generated-templates",
        "title": "Verified Functional vs. Class Generated Templates",
        "text": "Every template below reflects live output emitted by `@rovixjs/cli`:"
      },
      {
        "id": "1-feature-rovix-g-feature-orders",
        "title": "1. Feature (`rovix g feature orders`)"
      },
      {
        "id": "2-controller-style-functional-vs-style-class",
        "title": "2. Controller (`--style functional` vs `--style class`)"
      },
      {
        "id": "3-service-&-repository-style-functional-vs-style-class",
        "title": "3. Service & Repository (`--style functional` vs `--style class`)",
        "text": "`service --style functional` emits `createOrdersService(): OrdersService` (`findAll`, `findById`, `create`). • `service --style class` emits `export class OrdersService` with identical async method signatures."
      },
      {
        "id": "4-middleware-guard-&-validator",
        "title": "4. Middleware, Guard & Validator",
        "text": "`middleware --style functional` returns `createOrdersMiddleware()`; `--style class` emits `OrdersMiddleware` with `readonly handle`. • `validator --style functional` emits `validateOrders(value)` throwing `ValidationErro"
      },
      {
        "id": "six-practical-cli-tutorials",
        "title": "Six Practical CLI Tutorials",
        "text": "**Pre-Release Package Execution Note** `@rovixjs/*` packages are currently pre-release (`0.0.0`, unpublished on public npm; see Package Identity). Outside the monorepo, invoke your local `create-rovixjs` / `rovix` binary"
      },
      {
        "id": "tutorial-1-minimal-api-creation-non-interactive",
        "title": "Tutorial 1: Minimal API Creation (Non-Interactive)"
      },
      {
        "id": "tutorial-2-database-app-creation-with-drizzle-postgresql",
        "title": "Tutorial 2: Database App Creation with Drizzle PostgreSQL"
      },
      {
        "id": "tutorial-3-preview-any-scaffolding-plan-safely-with-dry-run",
        "title": "Tutorial 3: Preview Any Scaffolding Plan Safely with `--dry-run`"
      },
      {
        "text": "Inspects target directory validation and outputs the exact file plan without writing files to disk."
      },
      {
        "id": "tutorial-4-generate-functional-feature-stack-orders",
        "title": "Tutorial 4: Generate Functional Feature Stack (`orders`)"
      },
      {
        "id": "tutorial-5-generate-class-based-stack-invoices",
        "title": "Tutorial 5: Generate Class-Based Stack (`invoices`)"
      },
      {
        "id": "tutorial-6-machine-readable-workspace-audit-rovix-doctor-json",
        "title": "Tutorial 6: Machine-Readable Workspace Audit (`rovix doctor --json`)"
      },
      {
        "text": "Verify exit code `0`, `isHealthy: true`, matching package scopes, strict TypeScript config, and runtime floor in CI before running tests."
      },
      {
        "id": "next-steps",
        "title": "Next Steps",
        "text": "Check diagnostic rule details in CLI Doctor Diagnostics. • Review `create-rovixjs` flags, symlink protection, and `--plan` schemas in Scaffolding with `create-rovixjs`."
      }
    ]
  },
  {
    "slug": "cli-doctor",
    "title": "CLI Doctor Diagnostics",
    "section": "CLI & Tooling",
    "description": "Run rovix doctor non-mutating health diagnostics across project root, dependency scopes, TypeScript strictness, templates, and Node runtime.",
    "keywords": [
      "rovix doctor",
      "diagnostics",
      "--json",
      "tsconfig",
      "scope consistency"
    ],
    "symbols": [
      "--cwd <path>",
      "--json",
      "--help",
      "-h",
      "--help, -h",
      "project",
      "dependencies",
      "configuration",
      "structure",
      "runtime",
      "rovix doctor --cwd ./my-app --json",
      "create-rovixjs",
      "doctorreport",
      "diagnostics",
      "ishealthy",
      "rovix doctor --json",
      "tsconfig.json",
      "--cwd",
      "package.json",
      "\"file\""
    ],
    "sections": [
      {
        "id": "command-usage-&-options",
        "title": "Command Usage & Options"
      },
      {
        "id": "diagnostic-categories",
        "title": "Diagnostic Categories"
      },
      {
        "id": "live-sample-json-report",
        "title": "Live Sample `--json` Report",
        "text": "Running `rovix doctor --cwd ./my-app --json` on a freshly scaffolded `create-rovixjs` minimal project outputs the full `DoctorReport` object (`diagnostics` across all 5 categories plus summary counts and `isHealthy`):"
      },
      {
        "id": "ci-usage-&-common-caveats",
        "title": "CI Usage & Common Caveats",
        "text": "**Zero Side Effects**: Safe to run in CI pipelines (`rovix doctor --json`) to catch accidental scope mixing or relaxed `tsconfig.json` flags before build steps run. • **Project Root Walk-Up Behavior**: If `--cwd` points "
      },
      {
        "id": "next-steps",
        "title": "Next Steps",
        "text": "Learn every code generator template in CLI Code Generators. • Review full CLI initialization options in Scaffolding with `create-rovixjs`."
      }
    ]
  },
  {
    "slug": "crud-tutorial",
    "title": "Complete Users CRUD Tutorial",
    "section": "Tutorials",
    "description": "End-to-end typed Users CRUD API tutorial covering Standard Schema validation, DI service, controller, feature wiring, curl tests, and Vitest integration tests.",
    "keywords": [
      "crud",
      "tutorial",
      "users",
      "validation",
      "vitest",
      "rest api"
    ],
    "symbols": [
      "get",
      "post",
      "put",
      "delete",
      "createvalidationmiddleware",
      "httperror",
      "usersservice",
      "map",
      "@rovixjs/db-drizzle",
      "@rovixjs/db-prisma",
      "erasablesyntaxonly",
      ".js",
      "src/features/users/",
      "~standard",
      "validationschema",
      "z.object(...)",
      "src/features/users/users.schema.ts",
      "getdrizzletoken()",
      "getprismatoken()",
      "static readonly inject",
      "src/features/users/users.service.ts",
      "(ctx)",
      "routecontext<nodehttprequest>",
      "ctx",
      "getvalidateddata(...)",
      "@rovixjs/validation",
      "src/features/users/users.controller.ts",
      "defineprovider",
      "src/features/users/users.feature.ts",
      "createusersapp()",
      "app.listen()",
      "src/app.ts",
      "src/server.ts",
      "curl",
      "await app.listen(0, \"127.0.0.1\")",
      "afterall(() => app.shutdown())",
      "app.start()",
      "tests/users.test.ts",
      "post /api/users",
      "409 conflict",
      "rovix_http_conflict",
      "userservice",
      "mockdatabaseclient",
      "get /api/users"
    ],
    "sections": [
      {
        "id": "1-learn-what-we-are-building",
        "title": "1. Learn: What We Are Building",
        "text": "In this tutorial you will build a feature-oriented, production-structured Users CRUD API (`GET`, `POST`, `PUT`, `DELETE`) backed by RovixJS's dependency injection container, `createValidationMiddleware`, typed `HttpError"
      },
      {
        "text": "Every class uses explicit field declarations (`erasableSyntaxOnly` compatible) and pure ESM `.js` relative imports."
      },
      {
        "id": "2-folder-topology-srcfeaturesusers",
        "title": "2. Folder Topology (`src/features/users/`)"
      },
      {
        "id": "3-step-1-request-validation-schemas",
        "title": "3. Step 1: Request Validation Schemas",
        "text": "`createValidationMiddleware` accepts Zod schemas (implementing Standard Schema v1 `~standard`), Valibot, ArkType, `ValidationSchema`, or validator functions. Here is a zero-dependency Standard Schema v1 implementation yo"
      },
      {
        "text": "**File:** `src/features/users/users.schema.ts`"
      },
      {
        "id": "4-step-2-domain-service",
        "title": "4. Step 2: Domain Service",
        "text": "In a Drizzle- or Prisma-backed app, inject `getDrizzleToken()` or `getPrismaToken()` via `static readonly inject` (see Drizzle ORM Guide). For a standalone runnable walkthrough, use an encapsulated service storing record"
      },
      {
        "text": "**File:** `src/features/users/users.service.ts`"
      },
      {
        "id": "5-step-3-controller-with-single-argument-ctx-handlers",
        "title": "5. Step 3: Controller with Single-Argument `(ctx)` Handlers",
        "text": "Every action method accepts **one** `RouteContext<NodeHttpRequest>` parameter (`ctx`) and reads validated payloads using `getValidatedData(...)` from `@rovixjs/validation`:"
      },
      {
        "text": "**File:** `src/features/users/users.controller.ts`"
      },
      {
        "id": "6-step-4-feature-definition",
        "title": "6. Step 4: Feature Definition",
        "text": "Wire providers with `defineProvider` and attach `createValidationMiddleware` cleanly per route:"
      },
      {
        "text": "**File:** `src/features/users/users.feature.ts`"
      },
      {
        "id": "7-step-5-application-bootstrap-&-server-entry-point",
        "title": "7. Step 5: Application Bootstrap & Server Entry Point",
        "text": "Separating `createUsersApp()` from `app.listen()` keeps test harnesses fast and repeatable:"
      },
      {
        "text": "**File:** `src/app.ts`"
      },
      {
        "text": "**File:** `src/server.ts`"
      },
      {
        "id": "8-step-6-verifying-with-curl-&-vitest",
        "title": "8. Step 6: Verifying with `curl` & Vitest"
      },
      {
        "text": "In Vitest, bind an ephemeral port via `await app.listen(0, \"127.0.0.1\")` and clean up in `afterAll(() => app.shutdown())` (never `app.start()`):"
      },
      {
        "text": "**File:** `tests/users.test.ts`"
      },
      {
        "id": "9-practice-extensions-&-next-steps",
        "title": "9. Practice Extensions & Next Steps",
        "text": "**Beginner Challenge**: Send two `POST /api/users` requests with identical emails and assert HTTP `409 Conflict` (`ROVIX_HTTP_CONFLICT`). • **Intermediate Challenge**: Replace the in-memory `Map` in `UserService` with a "
      }
    ]
  },
  {
    "slug": "crud-patterns",
    "title": "CRUD Architecture & Patterns",
    "section": "Tutorials",
    "description": "Compare functional feature context slices with layered Repository-Service-Controller DI architecture in RovixJS.",
    "keywords": [
      "patterns",
      "functional",
      "class",
      "repository",
      "service",
      "architecture"
    ],
    "symbols": [
      "app.group",
      "definecontroller",
      "app.controller(def)",
      "feature.routes",
      "app.group(...)",
      "@rovixjs/validation",
      "validaterequest",
      "createvalidationmiddleware",
      "httperror",
      "notfounderror",
      "conflicterror",
      "validationerror",
      "createhttperrorhandler"
    ],
    "sections": [
      {
        "id": "functional-vs-class-crud-wiring-summary",
        "title": "Functional vs. Class CRUD Wiring Summary"
      },
      {
        "id": "1-functional-repository-+-factory-route-group-appgroup",
        "title": "1. Functional Repository + Factory Route Group (`app.group`)"
      },
      {
        "id": "2-class-based-controller-+-definecontroller",
        "title": "2. Class-Based Controller + `defineController`"
      },
      {
        "id": "key-rules-to-remember-across-both-patterns",
        "title": "Key Rules to Remember Across Both Patterns",
        "text": "**Always handle DI controller mounting cleanly**: Register controllers using `app.controller(def)` or `feature.routes` rather than inside `app.group(...)`. • **Never trust unvalidated payloads**: Pair JSON reading with `"
      },
      {
        "id": "continue-learning",
        "title": "Continue Learning",
        "text": "Complete Functional Track (with Users CRUD + Tests) • Complete Class-Based Track (with Users CRUD + Tests)"
      }
    ]
  },
  {
    "slug": "authentication-guide",
    "title": "Authentication & Auth Guards",
    "section": "Tutorials",
    "description": "Implement stateless Bearer authentication and RBAC authorization middleware with typed 401/403 RFC 7807 responses.",
    "keywords": [
      "authentication",
      "authorization",
      "guards",
      "rbac",
      "bearer",
      "middleware"
    ],
    "symbols": [
      "@rovixjs/auth",
      "httpmiddleware",
      "(ctx, next) => ...",
      "ctx.state",
      "unauthorizederror",
      "401",
      "forbiddenerror",
      "403",
      "(ctx, next)",
      "(ctx)",
      "src/auth-app.ts",
      "src/auth-verify.ts",
      "authguard",
      "requirerole",
      "createhttperrorhandler",
      "object.create(null)",
      "(req, ctx, next)",
      "csrf()",
      "@rovixjs/security",
      "authorization: bearer",
      "createprotectedapp(\"test-secret\")",
      "listen(0, \"127.0.0.1\")",
      "get /api/account/profile",
      "{ sub: \"u1\", role: \"member\" }",
      "200",
      "/profile",
      "/purge",
      "cors()",
      "ratelimit()",
      "app.handle()"
    ],
    "sections": [
      {
        "id": "1-learn-middleware-guards-without-package-overhead",
        "title": "1. Learn: Middleware Guards Without Package Overhead",
        "text": "RovixJS does not ship a proprietary authentication framework (`@rovixjs/auth` is **Planned / Deferred**). Instead, authentication and RBAC authorization run cleanly as typed `HttpMiddleware` functions (`(ctx, next) => .."
      },
      {
        "id": "2-build-stateless-hmac-bearer-auth-&-role-guards",
        "title": "2. Build: Stateless HMAC Bearer Auth & Role Guards",
        "text": "Notice every middleware takes **two** parameters `(ctx, next)`, and every route handler takes **one** parameter `(ctx)`:"
      },
      {
        "text": "**File:** `src/auth-app.ts`"
      },
      {
        "id": "verify-with-ephemeral-http-assertions",
        "title": "Verify with Ephemeral HTTP Assertions",
        "text": "**File:** `src/auth-verify.ts`"
      },
      {
        "id": "3-understand-rfc-7807-auth-error-payloads",
        "title": "3. Understand: RFC 7807 Auth Error Payloads",
        "text": "When `authGuard` or `requireRole` throws `UnauthorizedError` or `ForbiddenError`, `createHttpErrorHandler` responds cleanly with:"
      },
      {
        "text": "**403 Forbidden**:"
      },
      {
        "text": "*(Note: `ctx.state` initializes a fresh `Object.create(null)` dictionary per request, isolating request claims and blocking prototype pollution.)*"
      },
      {
        "id": "4-common-mistakes-&-verify",
        "title": "4. Common Mistakes & Verify",
        "text": "**Writing `(req, ctx, next)` in middleware**: RovixJS middleware receives `(ctx, next)`. • **Applying `csrf()` to stateless Bearer APIs**: Double Submit Cookie CSRF (`@rovixjs/security`) protects cookie-authenticated bro"
      },
      {
        "id": "5-next-steps",
        "title": "5. Next Steps",
        "text": "Security Suite — Configure `csrf()`, `cors()`, and `rateLimit()`. • Testing Guide — Test guarded routes cleanly via ephemeral HTTP sockets or `app.handle()`."
      }
    ]
  },
  {
    "slug": "pagination-guide",
    "title": "Pagination, Sorting & Filtering",
    "section": "Tutorials",
    "description": "Validated query pagination bounds, allowlisted sort fields to prevent SQL injection, and uniform paginated JSON responses.",
    "keywords": [
      "pagination",
      "sorting",
      "filtering",
      "query",
      "createValidationMiddleware"
    ],
    "symbols": [
      "page",
      ">= 1",
      "limit",
      "1–100",
      "sort",
      "order",
      "\"asc\" | \"desc\"",
      "createvalidationmiddleware({ query })",
      "getvalidateddata(ctx)",
      "src/pagination-app.ts",
      "src/pagination-verify.ts",
      "validationerror",
      "400 bad request",
      "application/problem+json",
      "(req, ctx)",
      "(ctx)",
      "createnodehttpapplication({ router })",
      "httprouter",
      "options.router",
      "routeroptions",
      "{ trailingslash, methodnotallowed, autohead }",
      "options.routes",
      "app.get(...)"
    ],
    "sections": [
      {
        "id": "1-learn-bounding-collections-&-preventing-sql-sort-injection",
        "title": "1. Learn: Bounding Collections & Preventing SQL Sort Injection",
        "text": "Unbounded list endpoints return entire tables at once, causing memory spikes and slow SQL queries. Production list APIs enforce:"
      },
      {
        "id": "2-build-validated-pagination-middleware-&-endpoint",
        "title": "2. Build: Validated Pagination Middleware & Endpoint",
        "text": "**File:** `src/pagination-app.ts`"
      },
      {
        "id": "run-&-verify-pagination-bounds-+-error-payload",
        "title": "Run & Verify Pagination Bounds + Error Payload",
        "text": "**File:** `src/pagination-verify.ts`"
      },
      {
        "id": "3-verify-&-inspect-rfc-7807-invalid-query-output",
        "title": "3. Verify & Inspect RFC 7807 Invalid Query Output"
      },
      {
        "text": "An allowlist mismatch returns `ValidationError` (`400 Bad Request`, `application/problem+json`):"
      },
      {
        "id": "4-common-mistakes-&-next-steps",
        "title": "4. Common Mistakes & Next Steps",
        "text": "**Passing `(req, ctx)` to handlers**: Route handlers take single-argument `(ctx)`. • **Assuming `createNodeHttpApplication({ router })` accepts an `HttpRouter`**: `options.router` takes `RouterOptions` (`{ trailingSlash,"
      }
    ]
  },
  {
    "slug": "database-error-translation-guide",
    "title": "Database Error Translation",
    "section": "Tutorials",
    "description": "Translate PostgreSQL and MySQL constraint codes into sanitized HTTP 400/409 Problem Details while logging full causes safely.",
    "keywords": [
      "database errors",
      "23505",
      "conflict",
      "problem details",
      "cause",
      "translation"
    ],
    "symbols": [
      "23505",
      "23503",
      "adr-017",
      "httperror",
      "{ cause }",
      "1062",
      "pg 23505 / mysql 1062",
      "1452",
      "pg 23503 / mysql 1452",
      "23502",
      "1048",
      "pg 23502 / mysql 1048",
      "22p02",
      "pg 22p02",
      "40001",
      "pg 40001",
      "unknown / unexpected",
      "getdrizzletoken()",
      "createloggingfeature({ options: { level, redact } })",
      "level",
      "redact",
      "options",
      "src/account-repository.ts",
      "409 conflict",
      "type: \"https://rovixjs.dev/errors/409\"",
      "createhttperrorhandler",
      "logger(event)",
      "event.error",
      ".cause",
      "event.correlationid",
      "{ code: \"23505\" }",
      "translatedatabaseerror(...)"
    ],
    "sections": [
      {
        "id": "1-learn-protecting-internal-schema-details-at-repository-boundaries",
        "title": "1. Learn: Protecting Internal Schema Details at Repository Boundaries",
        "text": "Database drivers throw raw engine errors exposing table names, SQL constraint names, and internal codes (such as PostgreSQL `23505` unique violation or `23503` foreign key violation). Because RovixJS injects native ORM c"
      },
      {
        "id": "2-database-driver-error-mapping",
        "title": "2. Database Driver Error Mapping"
      },
      {
        "id": "3-build-error-translator-&-di-repository-example",
        "title": "3. Build: Error Translator & DI Repository Example",
        "text": "Notice `getDrizzleToken()` provides the Drizzle DI token cleanly and `createLoggingFeature({ options: { level, redact } })` places `level`/`redact` inside `options`:"
      },
      {
        "text": "**File:** `src/account-repository.ts`"
      },
      {
        "id": "4-client-response-vs-internal-log-separation-&-verify",
        "title": "4. Client Response vs Internal Log Separation & Verify",
        "text": "**HTTP Client**: Receives a sanitized RFC 7807 `409 Conflict` payload (`type: \"https://rovixjs.dev/errors/409\"`), leaking zero table/index names. • **Server Telemetry**: `createHttpErrorHandler`'s `logger(event)` callbac"
      },
      {
        "id": "5-next-steps",
        "title": "5. Next Steps",
        "text": "Logging & Error Correlation • Drizzle ORM Guide"
      }
    ]
  },
  {
    "slug": "tutorial-hub",
    "title": "Practical Tutorial Hub",
    "section": "Tutorials",
    "description": "Progressive Beginner, Intermediate, and Advanced tutorial roadmap from Hello World to full multi-feature production REST services.",
    "keywords": [
      "tutorials",
      "curriculum",
      "beginner",
      "intermediate",
      "advanced",
      "projects"
    ],
    "symbols": [
      "1. first steps & hello world api",
      "2. middleware & request validation",
      "3. functional vs. class users api",
      "4. feature-structured in-memory users crud api",
      "5. authentication & rbac guards",
      "6. pagination, filtering & sorting",
      "7. database error translation",
      "8. multi-feature e-commerce orders api",
      "9. production-ready modular api",
      "10. cli codegen & diagnostics flow",
      "@rovixjs/*",
      "0.0.0",
      "create-rovixjs",
      ".packages",
      "--skip-install",
      "pino",
      "src/",
      "npx tsc",
      "node dist/src/...",
      "\"rootdir\": \"./\"",
      "npx tsx src/...",
      "npm run verify:docs"
    ],
    "sections": [
      {
        "id": "learning-roadmap",
        "title": "Learning Roadmap"
      },
      {
        "id": "level-1-—-beginner-track",
        "title": "Level 1 — Beginner Track",
        "text": "Build foundational confidence with HTTP handlers, middleware execution order, configuration, and in-memory CRUD:"
      },
      {
        "id": "level-2-—-intermediate-track",
        "title": "Level 2 — Intermediate Track",
        "text": "Connect real databases, implement access control, paginate cleanly, and handle domain transactions:"
      },
      {
        "id": "level-3-—-advanced-&-production-track",
        "title": "Level 3 — Advanced & Production Track",
        "text": "Harden services for Kubernetes, CI verification, metrics scraping, and zero-downtime deploys:"
      },
      {
        "id": "how-to-run-every-tutorial-locally",
        "title": "How to Run Every Tutorial Locally",
        "text": "Because workspace packages are currently pre-release (`@rovixjs/*` at `0.0.0`, see Package Identity), `create-rovixjs` is **not published to public npm yet**. Run it from your local monorepo checkout (or tarball `.packag"
      },
      {
        "text": "Then place each tutorial's files inside `src/`, compile with `npx tsc`, and run the emitted JavaScript (`node dist/src/...` with starter `\"rootDir\": \"./\"`, or `npx tsx src/...` directly in development). Every runnable co"
      }
    ]
  },
  {
    "slug": "beginner-projects",
    "title": "Beginner Progressive Projects",
    "section": "Tutorials",
    "description": "Step-by-step beginner projects: Hello World parameters endpoint and validated Task Management API with middleware and assertions.",
    "keywords": [
      "beginner",
      "hello world",
      "tasks api",
      "middleware",
      "validation",
      "tutorial"
    ],
    "symbols": [
      "createnodehttpapplication",
      "ctx.getparam",
      "ctx.getquery",
      "src/hello-api.ts",
      "get /hello/rovix?excited=true",
      "200 ok",
      "{ \"greeting\": \"hello, rovix!\" }",
      "@rovixjs/validation",
      "validaterequest",
      "400 bad request",
      "404 not found",
      "createhttperrorhandler",
      "x-request-id",
      "src/tasks.store.ts",
      "src/tasks.validator.ts",
      "src/server.ts",
      "ctx.readjson()",
      "post",
      "http: { handlerequesterror }",
      "badrequesterror",
      "400",
      "rovix_invalid_json",
      "res.headers",
      "object.freeze({ ...(res.headers ?? {}), ... })"
    ],
    "sections": [
      {
        "id": "project-1-hello-world-&-route-parameters-10-min",
        "title": "Project 1: Hello World & Route Parameters (10 min)"
      },
      {
        "id": "project-1-learning-objectives",
        "title": "Project 1: Learning Objectives",
        "text": "Create a `createNodeHttpApplication` server bound to an ephemeral port (`0`). • Read path parameters (`ctx.getParam`) and query parameters (`ctx.getQuery`)."
      },
      {
        "id": "complete-runnable-file-srchello-apits",
        "title": "Complete Runnable File (`src/hello-api.ts`)"
      },
      {
        "id": "expected-console-&-api-response",
        "title": "Expected Console & API Response",
        "text": "`GET /hello/rovix?excited=true` -> `200 OK` `{ \"greeting\": \"HELLO, ROVIX!\" }`"
      },
      {
        "id": "project-2-middleware-&-validated-tasks-api-25-min",
        "title": "Project 2: Middleware & Validated Tasks API (25 min)"
      },
      {
        "id": "project-2-learning-objectives",
        "title": "Project 2: Learning Objectives",
        "text": "Build an end-to-end **Task Management API** supporting create, list, toggle completion, and delete. • Enforce request validation using `@rovixjs/validation` (`validateRequest`)."
      },
      {
        "id": "project-directory-layout",
        "title": "Project Directory Layout"
      },
      {
        "id": "complete-source-files",
        "title": "Complete Source Files",
        "text": "**File:** `src/tasks.store.ts`"
      },
      {
        "text": "**File:** `src/tasks.validator.ts`"
      },
      {
        "text": "**File:** `src/server.ts`"
      },
      {
        "id": "common-beginner-mistakes-to-avoid",
        "title": "Common Beginner Mistakes to Avoid",
        "text": "Calling `ctx.readJson()` inside `POST` routes without error handling? When `http: { handleRequestError }` is wired, invalid JSON throws `BadRequestError` automatically (`400`, `ROVIX_INVALID_JSON`). • Mutating frozen `re"
      },
      {
        "id": "next-steps",
        "title": "Next Steps",
        "text": "Compare how the same CRUD resource scales with Dependency Injection in Functional Development and Class-Based Development. • Continue to Level 2: Complete Users CRUD Tutorial."
      }
    ]
  },
  {
    "slug": "ecommerce-api-tutorial",
    "title": "E-Commerce Orders API Tutorial",
    "section": "Tutorials",
    "description": "Intermediate multi-feature Catalog + Orders API using feature visibility boundaries, stock reservation conflicts, and app.handle integration tests.",
    "keywords": [
      "ecommerce",
      "orders",
      "catalog",
      "feature dependencies",
      "intermediate",
      "transactions"
    ],
    "symbols": [
      "src/catalog.feature.ts",
      "src/orders.feature.ts",
      "src/main.ts",
      "inmemorycatalogservice.reservestock",
      "update ... where stock >= $qty",
      "db.transaction(async (tx) => ...)",
      "prisma.$transaction(async (tx) => ...)",
      "catalog_port_token",
      "dependencies: [databasefeature]"
    ],
    "sections": [
      {
        "id": "directory-layout",
        "title": "Directory Layout"
      },
      {
        "id": "complete-source-files",
        "title": "Complete Source Files",
        "text": "**File:** `src/catalog.feature.ts`"
      },
      {
        "text": "**File:** `src/orders.feature.ts`"
      },
      {
        "text": "**File:** `src/main.ts`"
      },
      {
        "id": "swapping-in-memory-storage-for-real-sql-transactions",
        "title": "Swapping In-Memory Storage for Real SQL Transactions",
        "text": "To persist orders with PostgreSQL/Drizzle or Prisma, replace `InMemoryCatalogService.reserveStock` with an atomic conditional `UPDATE ... WHERE stock >= $qty` inside `db.transaction(async (tx) => ...)` (Drizzle) or `pris"
      },
      {
        "id": "next-steps",
        "title": "Next Steps",
        "text": "Progress to Production-Ready Modular REST API for observability, security hardening, and deployment readiness."
      }
    ]
  },
  {
    "slug": "production-api-tutorial",
    "title": "Production-Ready REST API",
    "section": "Tutorials",
    "description": "Advanced capstone combining redacted configuration, Pino logging, OpenTelemetry tracing, Prometheus /metrics, securityPreset, and database probes.",
    "keywords": [
      "production api",
      "advanced",
      "observability",
      "metrics",
      "security",
      "health ready"
    ],
    "symbols": [
      "@rovixjs/logger-pino",
      "pino",
      "create-rovixjs --starter minimal",
      "configuration",
      "configurationdefinition<t>",
      "createconfigurationsnapshot",
      ". passing ",
      " (",
      "3000",
      "tsconfig.json",
      "\"rootdir\": \"./\"",
      "dist/src/",
      "src/production-server.ts",
      "createdrizzlefeature",
      "createprismafeature",
      "createmongoosefeature",
      "sigint",
      "sigterm",
      "src/server.ts",
      "await app.close(signal)",
      "shutdowntimeoutms"
    ],
    "sections": [
      {
        "id": "prerequisites-&-how-to-run",
        "title": "Prerequisites & How to Run",
        "text": "`@rovixjs/logger-pino` delegates log formatting to the optional peer dependency `pino` at runtime (`create-rovixjs --starter minimal` does not install `pino` automatically). Install `pino` in your project before running "
      },
      {
        "text": "Also note that `configuration` (`ConfigurationDefinition<T>`) validates application settings cleanly via `createConfigurationSnapshot`, while HTTP server binding configuration belongs under `createNodeHttpApplication({ h"
      },
      {
        "text": "Compile and execute from your scaffolded project root (where `tsconfig.json` uses `\"rootDir\": \"./\"` and emits into `dist/src/`):"
      },
      {
        "id": "complete-runnable-application-srcproduction-serverts",
        "title": "Complete Runnable Application (`src/production-server.ts`)",
        "text": "**File:** `src/production-server.ts`"
      },
      {
        "id": "production-hardening-checklist",
        "title": "Production Hardening Checklist",
        "text": "Replace mock database adapter with `createDrizzleFeature`, `createPrismaFeature`, or `createMongooseFeature`. • Trap `SIGINT` / `SIGTERM` in `src/server.ts` with `await app.close(signal)`."
      },
      {
        "id": "next-steps",
        "title": "Next Steps",
        "text": "Deploy cleanly with Docker, Nginx, and Kubernetes probes in Production Deployment. • Explore every exported symbol across all 14 packages in the API Reference."
      }
    ]
  },
  {
    "slug": "testing",
    "title": "Testing Guide",
    "section": "Operations",
    "description": "In-memory route dispatch with app.handle(), live ephemeral port: 0 server testing with app.listen()/app.shutdown(), DI overrides, and mock DB adapters.",
    "keywords": [
      "testing",
      "vitest",
      "app.handle",
      "ephemeral port",
      "overrides",
      "mock adapter"
    ],
    "symbols": [
      "node:test",
      "@rovixjs/testing",
      "test-004",
      "assert",
      "services & sanitizers",
      "core di, features & config",
      "router paths, 405 & validation",
      "full http api + body/auth/errors",
      "database repos & health probes",
      "tracing spans & metrics",
      "port: 0",
      "eaddrinuse",
      "tests/health-endpoint.test.ts",
      "static readonly inject",
      "src/orders.service.ts",
      "src/orders.unit.test.ts",
      "overrides",
      "src/orders.overrides.test.ts",
      "{ action: \"disable\", feature: \"metrics-cron\" }",
      "createrouter",
      "app.handle",
      "httprequest",
      "src/test-router-helper.ts",
      "app.handle(...)",
      "tests/in-memory-vitest.test.ts",
      "app.state === \"failed\"",
      "initialize()",
      "applicationinitializationerror",
      "src/exercises/ex1-config-failure.test.ts",
      "createmockdatabaseadapter({ shouldfailping: true })",
      "inmemoryspanexporter",
      "get /health",
      "503",
      "exporter.getfinishedspans().length >= 1",
      "src/exercises/ex2-db-spans.test.ts",
      "tasksfeature",
      "404",
      "clock_token",
      "post",
      "get",
      "400",
      "src/app.ts",
      "tests/tasks.test.ts",
      "rovixjs",
      "pnpm test",
      "pnpm validate:packages",
      "eaddrinuse during parallel test runs",
      "test process hangs after assertions pass",
      "app.handle(req)"
    ],
    "sections": [
      {
        "id": "1-learn-isolation-tiers-without-decorator-hacks",
        "title": "1. Learn: Isolation Tiers Without Decorator Hacks",
        "text": "Because RovixJS avoids mutable global singletons, multiple independent applications can execute concurrently inside the same Vitest or `node:test` worker without port collisions or leaking database pools."
      },
      {
        "text": "`@rovixjs/testing` (`TEST-004`) is **Planned / Deferred** and does not exist today. Instead, RovixJS supports four layered testing patterns out of the box using standard Vitest or Node `assert`."
      },
      {
        "id": "2-quick-start-ephemeral-port-http-test-port-0",
        "title": "2. Quick Start: Ephemeral Port HTTP Test (`port: 0`)",
        "text": "Passing port `0` asks the operating system for a free ephemeral port so parallel tests never fail with `EADDRINUSE`:"
      },
      {
        "text": "**File:** `tests/health-endpoint.test.ts`"
      },
      {
        "id": "3-understand-&-explore-patterns",
        "title": "3. Understand & Explore Patterns"
      },
      {
        "id": "pattern-a-pure-unit-testing-constructor-injected-services",
        "title": "Pattern A: Pure Unit Testing Constructor-Injected Services",
        "text": "Because `static readonly inject` adds zero runtime reflection hooks, instantiate services directly with inline doubles:"
      },
      {
        "text": "**File:** `src/orders.service.ts`"
      },
      {
        "text": "**File:** `src/orders.unit.test.ts`"
      },
      {
        "id": "pattern-b-swapping-providers-with-overrides",
        "title": "Pattern B: Swapping Providers with `overrides`",
        "text": "**File:** `src/orders.overrides.test.ts`"
      },
      {
        "text": "Disable unrelated background modules in tests with `{ action: \"disable\", feature: \"metrics-cron\" }`."
      },
      {
        "id": "pattern-c-socket-free-createrouter-&-apphandle-dispatch",
        "title": "Pattern C: Socket-Free `createRouter` & `app.handle` Dispatch",
        "text": "Build synthetic `HttpRequest` payloads directly without binding sockets:"
      },
      {
        "text": "**File:** `src/test-router-helper.ts`"
      },
      {
        "text": "And with Vitest `app.handle(...)` (`tests/in-memory-vitest.test.ts`):"
      },
      {
        "text": "**File:** `tests/in-memory-vitest.test.ts`"
      },
      {
        "id": "4-practice-progressive-exercises",
        "title": "4. Practice: Progressive Exercises"
      },
      {
        "id": "exercise-1-beginner-test-startup-rollback-when-config-validation-fails",
        "title": "Exercise 1 (Beginner): Test Startup Rollback When Config Validation Fails",
        "text": "**Objective**: Confirm invalid configuration puts Core `app.state === \"failed\"` and rejects `initialize()` with `ApplicationInitializationError`. • **Suggested File**: `src/exercises/ex1-config-failure.test.ts`"
      },
      {
        "id": "exercise-2-intermediate-verify-spans-&-mock-db-unhealthy-readiness",
        "title": "Exercise 2 (Intermediate): Verify Spans & Mock DB Unhealthy Readiness",
        "text": "**Objective**: Pair `createMockDatabaseAdapter({ shouldFailPing: true })` and `InMemorySpanExporter`, call `GET /health`, and assert HTTP `503` plus `exporter.getFinishedSpans().length >= 1`. • **Suggested File**: `src/e"
      },
      {
        "text": "**File:** `src/exercises/ex1-config-failure.test.ts`"
      },
      {
        "text": "**File:** `src/exercises/ex2-db-spans.test.ts`"
      },
      {
        "id": "5-build-tested-task-api-suite-mini-project",
        "title": "5. Build: Tested Task API Suite Mini-Project"
      },
      {
        "id": "objective",
        "title": "Objective",
        "text": "Build a `tasksFeature` with validation and RFC 7807 `404` handling alongside an integration test suite verifying unit service timestamps, deterministic `CLOCK_TOKEN` overrides, and live `POST` / `GET` / `400` / `404` res"
      },
      {
        "id": "complete-source-files",
        "title": "Complete Source Files",
        "text": "**File:** `src/app.ts`"
      },
      {
        "text": "**File:** `tests/tasks.test.ts`"
      },
      {
        "id": "6-framework-verification-benchmark-&-common-mistakes",
        "title": "6. Framework Verification Benchmark & Common Mistakes",
        "text": "Inside the framework monorepo (`rovixjs`), suites verify **561 tests across 39 test files** (`pnpm test`) alongside ESM consumer verification (`pnpm validate:packages`)."
      },
      {
        "id": "7-next-steps",
        "title": "7. Next Steps",
        "text": "Production Deployment — Configure readiness probes and graceful teardown. • Troubleshooting Guide — Diagnose test lifecycle or DI failures fast."
      }
    ]
  },
  {
    "slug": "deployment",
    "title": "Production Deployment",
    "section": "Operations",
    "description": "Production bootstrap, signal trapping, /health/live and /health/ready probes, Nginx reverse proxy configuration, and Kubernetes probes.",
    "keywords": [
      "deployment",
      "production",
      "nginx",
      "kubernetes",
      "health probes",
      "shutdown"
    ],
    "symbols": [
      "dist/",
      "node",
      "node_env=production",
      "application/problem+json",
      "/health/live",
      "/health/ready",
      "adr-019",
      "[\"10.0.0.0/8\", \"127.0.0.1\"]",
      "ratelimit",
      "resolveclientip",
      "shutdowntimeoutms",
      "sigint",
      "sigterm",
      "node_env",
      "host",
      "port",
      "host / port",
      "securitypreset",
      "trustproxy",
      "startserver",
      "initialize(ctx)",
      "src/main.ts",
      "src/entrypoint.ts",
      "nginx",
      "terminationgraceperiodseconds",
      "memoryratelimitstore",
      "ratelimitstore",
      "createprometheusmetricshandler",
      "replicacount * maxpoolsize <= dbmaxconnections",
      "listening port & host",
      "health probes",
      "graceful shutdown",
      "forwarded client ip",
      "node:22-alpine",
      "ratelimit(...)",
      "[\"127.0.0.1\", \"10.0.0.0/8\"]",
      "startserver(0, \"127.0.0.1\")",
      "\"detail\"",
      "\"an unexpected error occurred.\"",
      "await app.shutdown()",
      "app.state === \"stopped\"",
      "src/verify-prod.ts"
    ],
    "sections": [
      {
        "id": "1-learn-five-production-operational-guarantees",
        "title": "1. Learn: Five Production Operational Guarantees",
        "text": "Deploying a **RovixJS** service to production centers on five architectural guarantees:"
      },
      {
        "id": "2-production-configuration-checklist",
        "title": "2. Production Configuration Checklist"
      },
      {
        "id": "3-standalone-production-bootstrap-&-signal-entrypoint",
        "title": "3. Standalone Production Bootstrap & Signal Entrypoint",
        "text": "Notice how `startServer` reads `HOST` and `PORT` dynamically from the environment (rather than ignoring them in favor of defaults) and registers disposable resources cleanly in `initialize(ctx)`:"
      },
      {
        "text": "**File:** `src/main.ts`"
      },
      {
        "text": "**File:** `src/entrypoint.ts`"
      },
      {
        "id": "4-reverse-proxy-nginx-&-kubernetes-probes",
        "title": "4. Reverse Proxy (`nginx`) & Kubernetes Probes",
        "text": "Configure Nginx to terminate TLS and forward protocol and client IP headers (`trustProxy` matches the reverse proxy IP/CIDR):"
      },
      {
        "text": "Kubernetes probes (`terminationGracePeriodSeconds` should exceed RovixJS `shutdownTimeoutMs`):"
      },
      {
        "id": "5-build-diagnostics-&-horizontal-scaling-caveats",
        "title": "5. Build, Diagnostics & Horizontal Scaling Caveats"
      },
      {
        "id": "compilation-&-health-check-before-shipping",
        "title": "Compilation & Health Check Before Shipping"
      },
      {
        "id": "horizontal-scaling-operational-notes",
        "title": "Horizontal Scaling Operational Notes",
        "text": "**`MemoryRateLimitStore` is single-process**: Replace with a shared external `RateLimitStore` (such as Redis or Valkey) when scaling multiple replicas. • **Metrics Scraping**: `createPrometheusMetricsHandler` emits per-p"
      },
      {
        "id": "verified-runtime-behavior-vs-recommended-infrastructure-templates",
        "title": "Verified Runtime Behavior vs. Recommended Infrastructure Templates"
      },
      {
        "id": "recommended-production-dockerfile-node22-alpine",
        "title": "Recommended Production Dockerfile (`node:22-alpine`)"
      },
      {
        "text": "Ensure `trustProxy` in `rateLimit(...)` lists only your reverse proxy's internal IP/CIDR (`[\"127.0.0.1\", \"10.0.0.0/8\"]`)."
      },
      {
        "id": "6-practice-&-verification-solution",
        "title": "6. Practice & Verification Solution",
        "text": "**Beginner**: Boot `startServer(0, \"127.0.0.1\")` with `NODE_ENV=production`, trigger an unexpected 500 error, and confirm `\"detail\"` returns `\"An unexpected error occurred.\"` with no stack trace. • **Intermediate**: Quer"
      },
      {
        "text": "**File:** `src/verify-prod.ts`"
      },
      {
        "id": "7-next-steps",
        "title": "7. Next Steps",
        "text": "Observability, Tracing & Metrics • Troubleshooting Guide"
      }
    ]
  },
  {
    "slug": "troubleshooting",
    "title": "Troubleshooting Guide",
    "section": "Operations",
    "description": "Diagnose real RovixJS Core DI, lifecycle, routing, body parsing, validation, and private-package CLI issues quickly.",
    "keywords": [
      "troubleshooting",
      "errors",
      "ProviderCycleError",
      "LifecycleStateError",
      "EADDRINUSE"
    ],
    "symbols": [
      "err_module_not_found",
      "cannot find package '@rovixjs/core'",
      "\"private\": true",
      "0.0.0",
      "@rovixjs/*",
      "package.json",
      "node_modules/@rovixjs",
      "create-rovixjs",
      "--package-scope @rovixjs",
      "rovixjs_public_packages",
      "\"true\"",
      "rovix doctor --json",
      "npm create rovixjs@latest",
      "--starter",
      "--yes",
      "--",
      "npm create",
      "npm",
      "--dry-run",
      "./app",
      "tsconfig",
      "\"module\": \"nodenext\"",
      "\"moduleresolution\": \"nodenext\"",
      ".js",
      "from \"./users.service\"",
      "import { usersservice } from \"./users.service.js\"",
      ".ts",
      "npm run typecheck",
      "npm run build",
      "node dist/src/server.js",
      "node dist/server.js",
      "tsconfig.json",
      "\"rootdir\": \"src\"",
      "syntaxerror",
      "util.parseargs",
      "< 20.19.0",
      "node -v",
      "20.19+",
      "22+",
      "rovix doctor",
      "constructor(private readonly service: usersservice)",
      "erasablesyntaxonly: true",
      "constructor(private|public|protected ...)",
      "constructor",
      "tsc --noemit",
      "defineprovider<mytype>({ ..., dispose(inst) { ... } })",
      "providerdefinition[]",
      "providerdefinition<unknown>",
      "providerdefinition<myclient>",
      "defineprovider<unknown>({ ... })",
      "factory",
      "as providerdefinition",
      "definecontroller",
      "classconstructor",
      "userscontroller",
      "constructor(service: usersservice)",
      "@rovixjs/router",
      "new (...args: readonly unknown[]) => unknown",
      "userscontroller as unknown as classconstructor",
      "definecontroller(...)",
      "providermetadataerror",
      "rovix_di_metadata_missing",
      "static readonly inject = [...] as const",
      "inject: [...]",
      "defineprovider",
      "<classname>",
      "static readonly inject = [dep_token_a] as const",
      "await app.initialize()",
      "featurevisibilityerror",
      "rovix_feature_visibility_error",
      " injects a token provided by feature ",
      " without ",
      " listing it in ",
      " or ",
      " declaring ",
      "exports",
      "dependencies",
      "global: true",
      "providercycleerror",
      "rovix_core_provider_cycle",
      "featurecycleerror",
      "a -> b -> a",
      "providerscopeerror",
      "rovix_di_scope_violation",
      "\"singleton\"",
      "feature.context(container)",
      "\"request\"",
      "requestcontainer.get(token)",
      "provideroverrideerror",
      "rovix_di_override_forbidden",
      "final: true",
      "overrides",
      "lifecyclestateerror",
      "cannot initialize ... stopped",
      "\"running\"",
      "applicationstate",
      " (there is **no** ",
      " state and **no** ",
      "shutdown()",
      "createnodehttpapplication(...)",
      "beforeeach",
      "await app.listen()",
      "typeerror: cannot read private member #body/#query/#state",
      "feature.context",
      "context(container)",
      "feature.routes",
      "defaulthandlercontext",
      "object.create(basecontext)",
      "#field",
      "ctx.readjson()",
      "ctx.getquery()",
      "ctx.state",
      "ctx.logger",
      "post",
      "put",
      "context(...)",
      "readjsonbody(ctx.request)",
      "@rovixjs/http",
      "new url(ctx.request.url, \"http://localhost\").searchparams",
      "app.controller(...)",
      "app.group(...)",
      "app.group(prefix, g => g.controller(...))",
      "application.container",
      "app.controller(def, { prefix })",
      "definefeature({ routes: { controller, ... } })",
      "app.use(...)",
      "app.get(...)",
      "options.observability",
      "options.handler",
      "createnodehttpapplication({ handler })",
      "compileapprouter()",
      "app.*",
      "bodyparser",
      "observability",
      "createrouter(...)",
      "routeconflicterror",
      "/users/:id",
      "/users/:userid",
      "413 payloadtoolargeerror",
      "rovix_body_too_large",
      "1_048_576",
      "1 mb",
      "10_485_760",
      "10 mb",
      "maxbytes",
      "maxtotalbytes",
      "ctx.readmultipart({ maxfilesize: ..., maxtotalbytes: ... })",
      "bodyparser: { maxbytes }",
      "415 unsupportedmediatypeerror",
      "rovix_missing_content_type",
      "content-type",
      "allowmissingcontenttype",
      "content-type: application/json",
      "400 validationerror",
      "rovix_validation_error",
      "ctx.validated",
      "zod",
      "valibot",
      "arktype",
      "createvalidationmiddleware",
      "getvalidateddata(ctx)",
      "invalidparams",
      "await validaterequest(body, schema)",
      "regexp",
      "credentials: true",
      "403 rovix_csrf_invalid",
      "rovix_csrf_missing",
      "secure",
      "secure: true",
      "http://localhost",
      "x-csrf-token",
      "resolveclientip",
      "trustproxy",
      "false",
      "x-forwarded-for",
      "trustproxy: [\"10.0.0.0/8\", \"127.0.0.1\"]",
      "trustproxy: true",
      "databaseinitializationerror",
      "redactdatabaseerror",
      "err.cause",
      ".env",
      "database_url",
      "optional: true",
      "\"unavailable\"",
      "pg",
      "mysql2",
      "better-sqlite3",
      "dialect",
      "drizzle.config.ts",
      "postgresql",
      "mysql",
      "sqlite",
      "createdrizzleadapter",
      "p2002",
      "p2025",
      "500",
      "conflicterror",
      "notfounderror",
      "session.withtransaction",
      "rs.initiate()",
      "mongod",
      "app.configuration.get()",
      "config.redacted()",
      "secretpaths",
      "createconfigurationsnapshot",
      "@rovixjs/logger-pino",
      "password",
      "authorization",
      "cookie",
      "observability()",
      "exactoptionalpropertytypes",
      "createnodehttpapplication",
      "observability(manager)",
      "observability<{ readonly request: httprequest }>(manager)",
      "getactivespan(ctx)",
      "undefined",
      "observability(...)",
      "/metrics",
      "userid",
      "counter",
      "histogram",
      "method",
      "route",
      "status_code",
      "maxcardinality",
      "erasablesyntaxonly",
      "ts1294",
      "constructor(private readonly options: myoptions)",
      "\"erasablesyntaxonly\": true",
      "node --experimental-strip-types",
      "private readonly options: myoptions;",
      "readonly #options: myoptions;",
      "@rovixjs/cli",
      "rovix generate guard --style class",
      "eaddrinuse",
      "port: 3000",
      "aftereach",
      "port: 0",
      "app.listen(0, \"127.0.0.1\")",
      "await app.handle(req)",
      "await app.shutdown()",
      "afterall",
      "finally",
      "sigterm",
      "shutdowntimeoutms",
      "process.exit(0)",
      "await app.close(signal)",
      "terminationgraceperiodseconds"
    ],
    "sections": [
      {
        "id": "1-installation-&-workspace-resolution",
        "title": "1. Installation & Workspace Resolution"
      },
      {
        "id": "errmodulenotfound-or-cannot-find-package-@rovixjscore",
        "title": "`ERR_MODULE_NOT_FOUND` or `Cannot find package '@rovixjs/core'`",
        "text": "**Cause:** RovixJS workspace packages are currently `\"private\": true` at version `0.0.0` under `@rovixjs/*` (not published to public npm under `@rovixjs/*`). • **Diagnosis:** Inspect `package.json` dependencies and `node"
      },
      {
        "id": "npm-create-rovixjs@latest-ignores-flags-starter-yes",
        "title": "`npm create rovixjs@latest` ignores flags (`--starter`, `--yes`)",
        "text": "**Cause:** Without `--`, `npm create` interprets flags for `npm` instead of passing them to `create-rovixjs`. • **Diagnosis:** Check whether prompts still appear interactively."
      },
      {
        "text": "**Verification:** Add `--dry-run` first to print the planned files cleanly."
      },
      {
        "id": "2-nodejs-runtime-&-esm-module-resolution",
        "title": "2. Node.js Runtime & ESM Module Resolution"
      },
      {
        "id": "errmodulenotfound-importing-app-in-typescript",
        "title": "`ERR_MODULE_NOT_FOUND` importing `./app` in TypeScript",
        "text": "**Cause:** Framework `tsconfig` uses `\"module\": \"NodeNext\"` and `\"moduleResolution\": \"NodeNext\"`, requiring explicit `.js` extensions on relative ESM imports. • **Diagnosis:** Search for extensionless relative imports (`"
      },
      {
        "id": "unsupported-nodejs-version-syntaxerror-or-utilparseargs-gaps",
        "title": "Unsupported Node.js Version (`SyntaxError` or `util.parseArgs` gaps)",
        "text": "**Cause:** Running on Node `< 20.19.0`. • **Diagnosis:** Run `node -v`."
      },
      {
        "id": "3-typescript-strictness-&-compiler-errors",
        "title": "3. TypeScript Strictness & Compiler Errors"
      },
      {
        "id": "ts1294-this-syntax-is-not-allowed-when-erasablesyntaxonly-is-enabled",
        "title": "`TS1294: This syntax is not allowed when 'erasableSyntaxOnly' is enabled`",
        "text": "**Cause:** Used TypeScript constructor parameter properties (`constructor(private readonly service: UsersService)`), enums with values, or parameter decorators disallowed by `erasableSyntaxOnly: true`. • **Diagnosis:** I"
      },
      {
        "text": "**Verification:** Re-run `tsc --noEmit`."
      },
      {
        "id": "ts2322-property-inject-providerdefinition-contravariance-on-dispose",
        "title": "`TS2322: Property 'inject' / ProviderDefinition contravariance on 'dispose'`",
        "text": "**Cause:** Passing a concretely typed `defineProvider<MyType>({ ..., dispose(inst) { ... } })` into a heterologous `ProviderDefinition[]` array fails contravariant check against `ProviderDefinition<unknown>`. • **Diagnos"
      },
      {
        "id": "definecontroller-constructor-parameter-mismatch-classconstructor",
        "title": "`defineController` constructor parameter mismatch (`ClassConstructor`)",
        "text": "**Cause:** `UsersController` expects typed arguments (`constructor(service: UsersService)`), whereas `@rovixjs/router`'s `ClassConstructor` expects `new (...args: readonly unknown[]) => unknown`. • **Diagnosis:** TS repo"
      },
      {
        "id": "4-dependency-injection-&-feature-visibility",
        "title": "4. Dependency Injection & Feature Visibility"
      },
      {
        "id": "providermetadataerror-rovixdimetadatamissing",
        "title": "`ProviderMetadataError` (`ROVIX_DI_METADATA_MISSING`)",
        "text": "**Cause:** Registered a class taking constructor arguments without declaring `static readonly inject = [...] as const` (or `inject: [...]` on `defineProvider`). • **Diagnosis:** Container initialization fails citing miss"
      },
      {
        "id": "featurevisibilityerror-rovixfeaturevisibilityerror",
        "title": "`FeatureVisibilityError` (`ROVIX_FEATURE_VISIBILITY_ERROR`)",
        "text": "**Cause:** Feature `A` injects a token provided by Feature `B` without `B` listing it in `exports` or `A` declaring `dependencies: [featureB]`. • **Diagnosis:** Inspect error message showing requesting feature and unexpo"
      },
      {
        "id": "providercycleerror-rovixcoreprovidercycle-featurecycleerror",
        "title": "`ProviderCycleError` (`ROVIX_CORE_PROVIDER_CYCLE`) / `FeatureCycleError`",
        "text": "**Cause:** Feature or provider dependency cycle (`A -> B -> A`). • **Solution:** Extract shared logic into a third foundational feature/provider consumed by both."
      },
      {
        "id": "providerscopeerror-rovixdiscopeviolation",
        "title": "`ProviderScopeError` (`ROVIX_DI_SCOPE_VIOLATION`)",
        "text": "**Cause:** A `\"singleton\"` provider (or `feature.context(container)` at startup) tried to inject a `\"request\"`-scoped token. • **Solution:** Move request-specific resolution inside handlers via `requestContainer.get(TOKE"
      },
      {
        "id": "provideroverrideerror-rovixdioverrideforbidden",
        "title": "`ProviderOverrideError` (`ROVIX_DI_OVERRIDE_FORBIDDEN`)",
        "text": "**Cause:** Attempted to replace a provider marked `final: true` via `overrides`. • **Solution:** Remove `final: true` on providers intended to be swappable in tests."
      },
      {
        "id": "5-application-lifecycle-&-state-transitions",
        "title": "5. Application Lifecycle & State Transitions"
      },
      {
        "id": "lifecyclestateerror-cannot-initialize-stopped-or-confusion-with-running",
        "title": "`LifecycleStateError` (`Cannot initialize ... stopped`) or confusion with `\"running\"`",
        "text": "**Cause:** RovixJS `ApplicationState` uses `\"created\" | \"initializing\" | \"ready\" | \"shuttingDown\" | \"stopped\" | \"failed\"` (there is **no** `\"running\"` state and **no** `app.start()` method). Stopped applications cannot b"
      },
      {
        "id": "6-routing-controllers-&-middleware-execution",
        "title": "6. Routing, Controllers & Middleware Execution"
      },
      {
        "id": "typeerror-cannot-read-private-member-#body#query#state-in-featurecontext-route",
        "title": "`TypeError: Cannot read private member #body/#query/#state` in `feature.context` route",
        "text": "**Cause:** When a feature defines `context(container)` AND object-form `feature.routes`, the router wraps `DefaultHandlerContext` using `Object.create(baseContext)`, breaking private `#field` accessors (`ctx.readJson()`,"
      },
      {
        "id": "controller-dependencies-undefined-when-mounted-inside-appgroup",
        "title": "Controller Dependencies Undefined When Mounted Inside `app.group(...)`",
        "text": "**Cause:** Nested sub-group registries inside `app.group(prefix, g => g.controller(...))` do not propagate `application.container`. • **Solution:** Mount DI controllers via `app.controller(def, { prefix })` or inside `de"
      },
      {
        "id": "appuse-appget-optionsobservability-ignored",
        "title": "`app.use(...)` / `app.get(...)` / `options.observability` Ignored!",
        "text": "**Cause:** Passed custom `options.handler` to `createNodeHttpApplication({ handler })`, which bypasses internal `compileAppRouter()`. • **Solution:** Omit `options.handler` when using `app.*` routes, `bodyParser`, and `o"
      },
      {
        "id": "routeconflicterror-at-startup",
        "title": "`RouteConflictError` at Startup",
        "text": "**Cause:** Registering conflicting dynamic segment names at the same depth (e.g., `/users/:id` and `/users/:userId`). • **Solution:** Standardize parameter names at each trie segment (`/users/:id`)."
      },
      {
        "id": "7-body-parsing-size-limits-&-validation",
        "title": "7. Body Parsing, Size Limits & Validation"
      },
      {
        "id": "413-payloadtoolargeerror-rovixbodytoolarge",
        "title": "`413 PayloadTooLargeError` (`ROVIX_BODY_TOO_LARGE`)",
        "text": "**Cause:** Body exceeded default `1_048_576` bytes (`1 MB`) or `10_485_760` bytes (`10 MB` multipart) / custom `maxBytes`. • **Solution:** Increase `maxBytes` / `maxTotalBytes` per upload route (`ctx.readMultipart({ maxF"
      },
      {
        "id": "415-unsupportedmediatypeerror-rovixmissingcontenttype",
        "title": "`415 UnsupportedMediaTypeError` (`ROVIX_MISSING_CONTENT_TYPE`)",
        "text": "**Cause:** Request carries body without `Content-Type` header when `allowMissingContentType` is unset. • **Solution:** Send `Content-Type: application/json` (or explicitly opt in where legacy webhooks require it)."
      },
      {
        "id": "400-validationerror-rovixvalidationerror-missing-ctxvalidated",
        "title": "`400 ValidationError` (`ROVIX_VALIDATION_ERROR`) / missing `ctx.validated`",
        "text": "**Cause:** Payload failed Standard Schema (`Zod`/`Valibot`/`ArkType`) or custom validation, OR forgot to include `createValidationMiddleware` before reading `getValidatedData(ctx)`. • **Solution:** Inspect RFC 7807 `inva"
      },
      {
        "id": "8-security-suite-cors-csrf-rate-limit-proxies",
        "title": "8. Security Suite (CORS, CSRF, Rate Limit, Proxies)"
      },
      {
        "id": "typeerror-cors-misconfiguration-wildcard-origin-cannot-be-used-when-credentials-are-true",
        "title": "`TypeError: CORS misconfiguration: Wildcard origin ('*') cannot be used when credentials are true`",
        "text": "**Solution:** Provide explicit allowed origin string, array, `RegExp`, or async validator callback alongside `credentials: true`."
      },
      {
        "id": "403-rovixcsrfinvalid-rovixcsrfmissing-in-local-http-tests",
        "title": "`403 ROVIX_CSRF_INVALID` / `ROVIX_CSRF_MISSING` in Local HTTP Tests",
        "text": "**Cause:** Default CSRF cookie sets `Secure` (`secure: true`), which plain `http://localhost` rejects, or client omitted cookie / `x-csrf-token` header. • **Solution:** Configure `csrf({ cookie: { secure: process.env.NOD"
      },
      {
        "id": "resolveclientip-rate-limiter-groups-all-users-behind-proxy",
        "title": "`resolveClientIp` / Rate Limiter Groups All Users Behind Proxy",
        "text": "**Cause:** Default `trustProxy` is `false` so Node ignores spoofable `X-Forwarded-For` headers. • **Solution:** Configure trusted proxy IPs/CIDRs (`trustProxy: [\"10.0.0.0/8\", \"127.0.0.1\"]`) or exact hop count behind your"
      },
      {
        "id": "9-database-orms-drizzle-prisma-mongoose-&-transactions",
        "title": "9. Database, ORMs (Drizzle / Prisma / Mongoose) & Transactions"
      },
      {
        "id": "databaseinitializationerror-redacted-message-vs-real-cause",
        "title": "`DatabaseInitializationError` Redacted Message vs Real Cause",
        "text": "**Cause:** RovixJS redacts credentials/URIs via `redactDatabaseError` before throwing `DatabaseInitializationError`. • **Diagnosis:** Inspect underlying `err.cause` safely in structured server logs (never return raw erro"
      },
      {
        "id": "drizzle-sql-dialect-driver-errors",
        "title": "Drizzle SQL Dialect Driver Errors",
        "text": "**Cause:** Mixing Postgres (`pg`) connection string or driver options with `mysql2` or `better-sqlite3` config. • **Solution:** Align `dialect` in `drizzle.config.ts` (`postgresql` | `mysql` | `sqlite`), installed driver"
      },
      {
        "id": "prisma-p2002-unique-constraint-or-p2025-not-found-bubbles-as-http-500",
        "title": "Prisma `P2002` Unique Constraint or `P2025` Not Found Bubbles as HTTP `500`",
        "text": "**Solution:** Map database constraint codes explicitly using Database Error Translation into `ConflictError` (409) or `NotFoundError` (404)."
      },
      {
        "id": "mongoose-sessionwithtransaction-fails-on-local-mongodb",
        "title": "Mongoose `session.withTransaction` Fails on Local MongoDB",
        "text": "**Cause:** MongoDB ACID multi-document transactions require a **replica set** or sharded cluster (`rs.initiate()`), not standalone single-node `mongod`. • **Solution:** Initialize a single-node replica set in local Docke"
      },
      {
        "id": "10-logging-observability-cli-build-testing-&-deployment",
        "title": "10. Logging, Observability, CLI, Build, Testing & Deployment"
      },
      {
        "id": "structured-secrets-leaked-in-custom-logs",
        "title": "Structured Secrets Leaked in Custom Logs",
        "text": "**Cause:** Logged raw config snapshots (`app.configuration.get()`) or request headers instead of redacted forms. • **Solution:** Always log `config.redacted()`, configure `secretPaths` in `createConfigurationSnapshot`, a"
      },
      {
        "id": "observability-typescript-error-exactoptionalpropertytypes",
        "title": "`observability()` TypeScript Error (`exactOptionalPropertyTypes`)",
        "text": "**Cause:** Missing explicit request generic when combining `createNodeHttpApplication` and `observability(manager)`. • **Solution:** Pass `observability<{ readonly request: HttpRequest }>(manager)`."
      },
      {
        "id": "getactivespanctx-returns-undefined",
        "title": "`getActiveSpan(ctx)` Returns `undefined`",
        "text": "**Solution:** Pass `observability(...)` in `createNodeHttpApplication` options (without overriding with bare `options.handler`) so telemetry middleware wraps requests before route dispatch."
      },
      {
        "id": "high-memory-usage-from-prometheus-metrics",
        "title": "High Memory Usage from Prometheus `/metrics`",
        "text": "**Cause:** Using unbounded high-cardinality attributes (`userId`, full URL path with IDs, UUIDs) on `Counter` / `Histogram`. • **Solution:** Restrict attributes to bounded enums (`method`, `route` pattern, `status_code`)"
      },
      {
        "id": "custom-classes-fail-erasablesyntaxonly-check-ts1294",
        "title": "Custom Classes Fail `erasableSyntaxOnly` Check (`TS1294`)",
        "text": "**Cause:** Writing TypeScript constructor parameter properties such as `constructor(private readonly options: MyOptions)` instead of explicit class field declarations. • **Diagnosis:** Running `tsc --noEmit` (with `\"eras"
      },
      {
        "id": "port-already-in-use-eaddrinuse-during-vitest-suites",
        "title": "Port Already In Use (`EADDRINUSE`) During Vitest Suites",
        "text": "**Cause:** Tests hardcoded `port: 3000` instead of ephemeral port binding or failed to close apps cleanly in `afterEach`. • **Solution:** Always pass `port: 0` in tests (`app.listen(0, \"127.0.0.1\")`) or test routes purel"
      },
      {
        "id": "container-stops-prematurely-before-graceful-request-drain",
        "title": "Container Stops Prematurely Before Graceful Request Drain",
        "text": "**Cause:** Kubernetes / Docker `SIGTERM` grace period is shorter than `shutdownTimeoutMs`, or process handler exits immediately via `process.exit(0)` before `await app.close(signal)` finishes. • **Solution:** Set `shutdo"
      }
    ]
  },
  {
    "slug": "contributing",
    "title": "Contributing & Architecture",
    "section": "Operations",
    "description": "Source-of-truth hierarchy, package dependency rules, dev branch workflow, owner gates, and validation scripts.",
    "keywords": [
      "contributing",
      "AGENTS.md",
      "architecture",
      "monorepo",
      "dev branch",
      "pnpm"
    ],
    "symbols": [
      "agents.md",
      "rovixjs_master_spec.md",
      "docs/architecture/decisions.md",
      "docs/architecture/adr/*",
      "docs/architecture/architecture.md",
      "project_status.md",
      "roadmap.md",
      "@rovixjs/core",
      "@rovixjs/http",
      "core",
      "@rovixjs/router",
      "http",
      "router -> http",
      "@rovixjs/node",
      "router",
      "node:http",
      "db-prisma",
      "db-drizzle",
      "db-mongoose",
      "logger-pino",
      "observability",
      "validation",
      "security",
      "dev",
      "main",
      "route-010",
      "open-004",
      "open-001",
      "open-002",
      "open-006",
      "decisions.md",
      "reflect-metadata",
      "adr-001",
      "adr-029",
      "erasablesyntaxonly",
      "rovixjs",
      "c56f0f7",
      "rovixjs-website"
    ],
    "sections": [
      {
        "id": "1-repository-architecture-&-source-of-truth-hierarchy",
        "title": "1. Repository Architecture & Source-of-Truth Hierarchy",
        "text": "Contributors must respect the authoritative hierarchy defined in `AGENTS.md`:"
      },
      {
        "text": "Documentation claims must strictly match the real implementation:"
      },
      {
        "text": "**Framework Implementation → Framework Documentation → Official Website Documentation**"
      },
      {
        "id": "2-package-dependency-direction-rules",
        "title": "2. Package Dependency Direction Rules",
        "text": "Package boundaries are enforced strictly across the monorepo (`ROVIXJS_MASTER_SPEC.md`):"
      },
      {
        "id": "3-git-&-collaboration-rules",
        "title": "3. Git & Collaboration Rules",
        "text": "**Work on `dev`**, never directly on `main`. • **Never force-push** or merge into `main` without explicit owner approval."
      },
      {
        "id": "4-verification-commands-before-committing",
        "title": "4. Verification Commands Before Committing"
      },
      {
        "id": "framework-monorepo-rovixjs-—-verified-baseline-c56f0f7",
        "title": "Framework Monorepo (`rovixjs` — verified baseline `c56f0f7`)"
      },
      {
        "text": "*(Note: In `rovixjs`, all active code and edited documentation pass formatting; three historical status/progress files retain pre-existing Prettier formatting differences tracked without altering project history.)*"
      },
      {
        "id": "documentation-website-rovixjs-website",
        "title": "Documentation Website (`rovixjs-website`)"
      }
    ]
  },
  {
    "slug": "api-reference",
    "title": "API Reference",
    "section": "API Reference",
    "description": "Source-verified public export index across all 14 RovixJS packages (core, http, router, node, validation, security, databases, logger, observability, cli, create-rovixjs).",
    "keywords": [
      "api reference",
      "exports",
      "symbols",
      "packages",
      "signatures",
      "types"
    ],
    "symbols": [
      "[core kernel & di](/docs/api-core)",
      "[database & orm adapters](/docs/api-database)",
      "[cli & project initializer](/docs/api-cli)",
      "10",
      "11",
      "12",
      "13",
      "14",
      "@rovixjs/*",
      ".d.ts",
      "0.0.0",
      "@rovixjs/testing",
      "@rovixjs/auth",
      "@rovixjs/cache",
      "@controller",
      "@injectable",
      "node scripts/generate-api-docs.mjs",
      "npm run verify:docs"
    ],
    "sections": [
      {
        "id": "subsystem-reference-portals",
        "title": "Subsystem Reference Portals"
      },
      {
        "id": "complete-14-package-symbol-inventory",
        "title": "Complete 14-Package Symbol Inventory"
      },
      {
        "id": "unimplemented-&-planned-symbols-notice",
        "title": "Unimplemented & Planned Symbols Notice",
        "text": "The following names do **not** exist in any `@rovixjs/*` `.d.ts` declaration today and must not be imported:"
      },
      {
        "text": "Regenerate reproducibly anytime with `node scripts/generate-api-docs.mjs` and validate with `npm run verify:docs`."
      }
    ]
  },
  {
    "slug": "api-core",
    "title": "API Reference — Core Kernel & DI",
    "section": "API Reference",
    "description": "Complete AST-verified symbol reference for @rovixjs-internal/core: createApplication, tokens, providers, features, configuration, lifecycle errors.",
    "keywords": [
      "api",
      "@rovixjs-internal/core",
      "createApplication",
      "createToken",
      "defineFeature"
    ],
    "symbols": [
      "@rovixjs/core",
      "aliasprovider",
      "[aliasprovider](#aliasprovider)",
      "applicationcontainer",
      "[applicationcontainer](#applicationcontainer)",
      "applicationinitializationcontext",
      "applicationinitializationerror",
      "applicationoptions",
      "[applicationoptions](#applicationoptions)",
      "applicationoverride",
      "[applicationoverride](#applicationoverride)",
      "applicationshutdownerror",
      "applicationstate",
      "[applicationstate](#applicationstate)",
      "classconstructor",
      "[classconstructor](#classconstructor)",
      "classprovider",
      "[classprovider](#classprovider)",
      "cleanupfailure",
      "[cleanupfailure](#cleanupfailure)",
      "compiledfeatureroute",
      "[compiledfeatureroute](#compiledfeatureroute)",
      "compiledprovidergraph",
      "[compiledprovidergraph](#compiledprovidergraph)",
      "compilefeatureroutes",
      "[compilefeatureroutes](#compilefeatureroutes)",
      "configurationdefinition",
      "configurationpath",
      "[configurationpath](#configurationpath)",
      "configurationpathsegment",
      "configurationsnapshot",
      "[configurationsnapshot](#configurationsnapshot)",
      "configurationvalidationerror",
      "configurationvalueerror",
      "container",
      "[container](#container)",
      "coreapplication",
      "[coreapplication](#coreapplication)",
      "corelogevent",
      "[corelogevent](#corelogevent)",
      "corelogger",
      "[corelogger](#corelogger)",
      "createapplication",
      "[createapplication](#createapplication)",
      "createconfigurationsnapshot",
      "createtoken",
      "[createtoken](#createtoken)",
      "deepreadonly",
      "[deepreadonly](#deepreadonly)",
      "definealiasprovideroptions",
      "defineclassprovideroptions",
      "definefactoryprovideroptions",
      "definefeature",
      "[definefeature](#definefeature)",
      "defineprovider",
      "[defineprovider](#defineprovider)",
      "defineprovideroptions",
      "[defineprovideroptions](#defineprovideroptions)",
      "definevalueprovideroptions",
      "diagnosticcontextvalue",
      "disposableresource",
      "[disposableresource](#disposableresource)",
      "factoryprovider",
      "[factoryprovider](#factoryprovider)",
      "featureactionerror",
      "[featureactionerror](#featureactionerror)",
      "featurecycleerror",
      "[featurecycleerror](#featurecycleerror)",
      "featuredefinition",
      "[featuredefinition](#featuredefinition)",
      "featureduplicateerror",
      "[featureduplicateerror](#featureduplicateerror)",
      "featurehandlercontext",
      "[featurehandlercontext](#featurehandlercontext)",
      "featureoverride",
      "[featureoverride](#featureoverride)",
      "featureoverrideerror",
      "[featureoverrideerror](#featureoverrideerror)",
      "featureroutesdefinition",
      "featureroutesmap",
      "[featureroutesmap](#featureroutesmap)",
      "featurevisibilityerror",
      "graphbuilderoptions",
      "[graphbuilderoptions](#graphbuilderoptions)",
      "islifecycletransitionallowed",
      "istoken",
      "[istoken](#istoken)",
      "lifecyclestateerror",
      "[lifecyclestateerror](#lifecyclestateerror)",
      "providerbase",
      "[providerbase](#providerbase)",
      "providercycleerror",
      "[providercycleerror](#providercycleerror)",
      "providerdefinition",
      "[providerdefinition](#providerdefinition)",
      "providerduplicateerror",
      "providergraphbuilder",
      "[providergraphbuilder](#providergraphbuilder)",
      "providerlifecycle",
      "[providerlifecycle](#providerlifecycle)",
      "providermetadataerror",
      "[providermetadataerror](#providermetadataerror)",
      "providermissingerror",
      "[providermissingerror](#providermissingerror)",
      "provideroverride",
      "[provideroverride](#provideroverride)",
      "provideroverrideerror",
      "[provideroverrideerror](#provideroverrideerror)",
      "providerscope",
      "[providerscope](#providerscope)",
      "providerscopeerror",
      "[providerscopeerror](#providerscopeerror)",
      "providertoken",
      "[providertoken](#providertoken)",
      "requestscopecontainer",
      "[requestscopecontainer](#requestscopecontainer)",
      "resourcecleanuptimeouterror",
      "resourceregistrationerror",
      "rovixdiagnostic",
      "[rovixdiagnostic](#rovixdiagnostic)",
      "rovixerror",
      "[rovixerror](#rovixerror)",
      "rovixerrorcategory",
      "[rovixerrorcategory](#rovixerrorcategory)",
      "token",
      "[token](#token)",
      "tokenname",
      "[tokenname](#tokenname)",
      "valueprovider",
      "[valueprovider](#valueprovider)",
      "import type { aliasprovider } from \"@rovixjs/core\";",
      "interface",
      "final",
      "kind",
      "useexisting",
      "import type { applicationcontainer } from \"@rovixjs/core\";",
      "createrequestscope",
      "configuration",
      "registerresource",
      "routes",
      "import { applicationinitializationerror } from \"@rovixjs/core\";",
      "class",
      "cause",
      "cleanupfailures",
      "import type { applicationoptions } from \"@rovixjs/core\";",
      "features",
      "initialize",
      "logger",
      "overrides",
      "providers",
      "rollbacktimeoutms",
      "shutdowntimeoutms",
      "import type { applicationoverride } from \"@rovixjs/core\";",
      "type",
      "import { applicationshutdownerror } from \"@rovixjs/core\";",
      "import type { applicationstate } from \"@rovixjs/core\";",
      "import type { classconstructor } from \"@rovixjs/core\";",
      "import type { classprovider } from \"@rovixjs/core\";",
      "useclass",
      "import type { cleanupfailure } from \"@rovixjs/core\";",
      "resource",
      "timedout",
      "import type { compiledfeatureroute } from \"@rovixjs/core\";",
      "action",
      "controller",
      "feature",
      "handler",
      "method",
      "middleware",
      "path",
      "import { compiledprovidergraph } from \"@rovixjs/core\";",
      "definitions",
      "order",
      "initializationorder",
      "has",
      "get",
      "import { compilefeatureroutes } from \"@rovixjs/core\";",
      "function",
      "import type { configurationdefinition } from \"@rovixjs/core\";",
      "defaults",
      "input",
      "secretpaths",
      "validate",
      "import type { configurationpath } from \"@rovixjs/core\";",
      "import type { configurationpathsegment } from \"@rovixjs/core\";",
      "import { configurationsnapshot } from \"@rovixjs/core\";",
      "value",
      "redacted",
      "tojson",
      "import { configurationvalidationerror } from \"@rovixjs/core\";",
      "import { configurationvalueerror } from \"@rovixjs/core\";",
      "reason",
      "import type { container } from \"@rovixjs/core\";",
      "import type { coreapplication } from \"@rovixjs/core\";",
      "failure",
      "state",
      "shutdown",
      "import type { corelogevent } from \"@rovixjs/core\";",
      "diagnostic",
      "event",
      "import type { corelogger } from \"@rovixjs/core\";",
      "debug",
      "error",
      "info",
      "warn",
      "import { createapplication } from \"@rovixjs/core\";",
      "options",
      "import { createconfigurationsnapshot } from \"@rovixjs/core\";",
      "definition",
      "import { createtoken } from \"@rovixjs/core\";",
      "description",
      "import type { deepreadonly } from \"@rovixjs/core\";",
      "import type { definealiasprovideroptions } from \"@rovixjs/core\";",
      "provide",
      "import type { defineclassprovideroptions } from \"@rovixjs/core\";",
      "inject",
      "scope",
      "factory",
      "import { definefeature } from \"@rovixjs/core\";",
      "import { defineprovider } from \"@rovixjs/core\";",
      "import type { defineprovideroptions } from \"@rovixjs/core\";",
      "import type { definevalueprovideroptions } from \"@rovixjs/core\";",
      "usevalue",
      "import type { diagnosticcontextvalue } from \"@rovixjs/core\";",
      "import type { disposableresource } from \"@rovixjs/core\";",
      "dispose",
      "name",
      "import type { factoryprovider } from \"@rovixjs/core\";",
      "import { featureactionerror } from \"@rovixjs/core\";",
      "message",
      "context",
      "import { featurecycleerror } from \"@rovixjs/core\";",
      "import type { featuredefinition } from \"@rovixjs/core\";",
      "dependencies",
      "exports",
      "global",
      "import { featureduplicateerror } from \"@rovixjs/core\";",
      "import type { featurehandlercontext } from \"@rovixjs/core\";",
      "import type { featureoverride } from \"@rovixjs/core\";",
      "import { featureoverrideerror } from \"@rovixjs/core\";",
      "import type { featureroutesdefinition } from \"@rovixjs/core\";",
      "import type { featureroutesmap } from \"@rovixjs/core\";",
      "prefix",
      "import { featurevisibilityerror } from \"@rovixjs/core\";",
      "import type { graphbuilderoptions } from \"@rovixjs/core\";",
      "import { islifecycletransitionallowed } from \"@rovixjs/core\";",
      "from",
      "to",
      "import { istoken } from \"@rovixjs/core\";",
      "import { lifecyclestateerror } from \"@rovixjs/core\";",
      "operation",
      "import type { providerbase } from \"@rovixjs/core\";",
      "import { providercycleerror } from \"@rovixjs/core\";",
      "import type { providerdefinition } from \"@rovixjs/core\";",
      "import { providerduplicateerror } from \"@rovixjs/core\";",
      "import { providergraphbuilder } from \"@rovixjs/core\";",
      "build",
      "import type { providerlifecycle } from \"@rovixjs/core\";",
      "import { providermetadataerror } from \"@rovixjs/core\";",
      "import { providermissingerror } from \"@rovixjs/core\";",
      "import type { provideroverride } from \"@rovixjs/core\";",
      "import { provideroverrideerror } from \"@rovixjs/core\";",
      "import type { providerscope } from \"@rovixjs/core\";",
      "import { providerscopeerror } from \"@rovixjs/core\";",
      "import type { providertoken } from \"@rovixjs/core\";",
      "import type { requestscopecontainer } from \"@rovixjs/core\";",
      "import { resourcecleanuptimeouterror } from \"@rovixjs/core\";",
      "timeoutms",
      "import { resourceregistrationerror } from \"@rovixjs/core\";",
      "import type { rovixdiagnostic } from \"@rovixjs/core\";",
      "category",
      "code",
      "import { rovixerror } from \"@rovixjs/core\";",
      "todiagnostic",
      "[nodeinspectsymbol]",
      "import type { rovixerrorcategory } from \"@rovixjs/core\";",
      "import type { token } from \"@rovixjs/core\";",
      "[tokenbrand]",
      "__type",
      "tostring",
      "import { tokenname } from \"@rovixjs/core\";",
      "import type { valueprovider } from \"@rovixjs/core\";"
    ],
    "sections": [
      {
        "id": "packages-covered",
        "title": "Packages Covered"
      },
      {
        "id": "@rovixjscore",
        "title": "`@rovixjs/core`",
        "text": "Application container, feature boundaries, configuration snapshots, provider lifecycle, and typed runtime errors. Total AST-verified exports: **74** (**74** canonical, **0** re-exports)."
      },
      {
        "id": "aliasprovider",
        "title": "`AliasProvider`",
        "text": "**Import:** `import type { AliasProvider } from \"@rovixjs/core\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `DefineAliasProviderOptions` · `ProviderDefinition` · `defineProvider`"
      },
      {
        "id": "applicationcontainer",
        "title": "`ApplicationContainer`",
        "text": "**Import:** `import type { ApplicationContainer } from \"@rovixjs/core\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `Container` · `RequestScopeContainer` · `CompiledProviderGraph`"
      },
      {
        "id": "applicationinitializationcontext",
        "title": "`ApplicationInitializationContext`",
        "text": "**Import:** `import type { ApplicationInitializationContext } from \"@rovixjs/core\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `ApplicationOptions` · `createApplication` · `ConfigurationSnapshot` · `ApplicationContainer` · `DisposableResource` · `CompiledFeatureRoute`"
      },
      {
        "id": "applicationinitializationerror",
        "title": "`ApplicationInitializationError`",
        "text": "**Import:** `import { ApplicationInitializationError } from \"@rovixjs/core\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `RovixError` · `CleanupFailure` · `CoreApplication` · `ApplicationShutdownError`"
      },
      {
        "id": "applicationoptions",
        "title": "`ApplicationOptions`",
        "text": "**Import:** `import type { ApplicationOptions } from \"@rovixjs/core\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createApplication` · `CoreApplication` · `ConfigurationDefinition` · `FeatureDefinition` · `ApplicationOverride` · `ProviderDefinition` · `CoreLogger`"
      },
      {
        "id": "applicationoverride",
        "title": "`ApplicationOverride`",
        "text": "**Import:** `import type { ApplicationOverride } from \"@rovixjs/core\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `FeatureOverride` · `ProviderOverride` · `ApplicationOptions` · `GraphBuilderOptions`"
      },
      {
        "id": "applicationshutdownerror",
        "title": "`ApplicationShutdownError`",
        "text": "**Import:** `import { ApplicationShutdownError } from \"@rovixjs/core\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `RovixError` · `CleanupFailure` · `CoreApplication` · `ApplicationInitializationError`"
      },
      {
        "id": "applicationstate",
        "title": "`ApplicationState`",
        "text": "**Import:** `import type { ApplicationState } from \"@rovixjs/core\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `isLifecycleTransitionAllowed` · `CoreApplication` · `LifecycleStateError`"
      },
      {
        "id": "classconstructor",
        "title": "`ClassConstructor`",
        "text": "**Import:** `import type { ClassConstructor } from \"@rovixjs/core\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `ProviderToken` · `ClassProvider` · `FeatureRoutesMap` · `ApplicationOptions`"
      },
      {
        "id": "classprovider",
        "title": "`ClassProvider`",
        "text": "**Import:** `import type { ClassProvider } from \"@rovixjs/core\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `DefineClassProviderOptions` · `ProviderBase` · `ProviderDefinition` · `defineProvider`"
      },
      {
        "id": "cleanupfailure",
        "title": "`CleanupFailure`",
        "text": "**Import:** `import type { CleanupFailure } from \"@rovixjs/core\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `ApplicationInitializationError` · `ApplicationShutdownError` · `ResourceCleanupTimeoutError` · `DisposableResource`"
      },
      {
        "id": "compiledfeatureroute",
        "title": "`CompiledFeatureRoute`",
        "text": "**Import:** `import type { CompiledFeatureRoute } from \"@rovixjs/core\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `compileFeatureRoutes` · `CoreApplication` · `ApplicationInitializationContext`"
      },
      {
        "id": "compiledprovidergraph",
        "title": "`CompiledProviderGraph`",
        "text": "**Import:** `import { CompiledProviderGraph } from \"@rovixjs/core\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `ProviderGraphBuilder` · `ApplicationContainer` · `RequestScopeContainer` · `ProviderMissingError` · `ProviderScopeError`"
      },
      {
        "id": "compilefeatureroutes",
        "title": "`compileFeatureRoutes`",
        "text": "**Import:** `import { compileFeatureRoutes } from \"@rovixjs/core\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `defineFeature` · `CompiledFeatureRoute` · `FeatureDefinition` · `FeatureRoutesMap` · `FeatureActionError`"
      },
      {
        "id": "configurationdefinition",
        "title": "`ConfigurationDefinition`",
        "text": "**Import:** `import type { ConfigurationDefinition } from \"@rovixjs/core\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createConfigurationSnapshot` · `ConfigurationSnapshot` · `ConfigurationPath` · `ApplicationOptions`"
      },
      {
        "id": "configurationpath",
        "title": "`ConfigurationPath`",
        "text": "**Import:** `import type { ConfigurationPath } from \"@rovixjs/core\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `ConfigurationPathSegment` · `ConfigurationDefinition` · `ConfigurationSnapshot` · `ConfigurationValueError`"
      },
      {
        "id": "configurationpathsegment",
        "title": "`ConfigurationPathSegment`",
        "text": "**Import:** `import type { ConfigurationPathSegment } from \"@rovixjs/core\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `ConfigurationPath` · `ConfigurationSnapshot`"
      },
      {
        "id": "configurationsnapshot",
        "title": "`ConfigurationSnapshot`",
        "text": "**Import:** `import { ConfigurationSnapshot } from \"@rovixjs/core\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `createConfigurationSnapshot` · `ConfigurationDefinition` · `ConfigurationPath` · `DeepReadonly` · `ConfigurationValueError`"
      },
      {
        "id": "configurationvalidationerror",
        "title": "`ConfigurationValidationError`",
        "text": "**Import:** `import { ConfigurationValidationError } from \"@rovixjs/core\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `RovixError` · `createConfigurationSnapshot` · `ConfigurationDefinition` · `ConfigurationValueError`"
      },
      {
        "id": "configurationvalueerror",
        "title": "`ConfigurationValueError`",
        "text": "**Import:** `import { ConfigurationValueError } from \"@rovixjs/core\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `RovixError` · `ConfigurationSnapshot` · `createConfigurationSnapshot` · `ConfigurationValidationError`"
      },
      {
        "id": "container",
        "title": "`Container`",
        "text": "**Import:** `import type { Container } from \"@rovixjs/core\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `ApplicationContainer` · `RequestScopeContainer` · `ProviderToken` · `CompiledProviderGraph`"
      },
      {
        "id": "coreapplication",
        "title": "`CoreApplication`",
        "text": "**Import:** `import type { CoreApplication } from \"@rovixjs/core\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createApplication` · `ApplicationOptions` · `ApplicationState` · `ApplicationInitializationError` · `ApplicationShutdownError` · `LifecycleStateError`"
      },
      {
        "id": "corelogevent",
        "title": "`CoreLogEvent`",
        "text": "**Import:** `import type { CoreLogEvent } from \"@rovixjs/core\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `CoreLogger` · `RovixDiagnostic` · `ApplicationOptions`"
      },
      {
        "id": "corelogger",
        "title": "`CoreLogger`",
        "text": "**Import:** `import type { CoreLogger } from \"@rovixjs/core\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `CoreLogEvent` · `ApplicationOptions`"
      },
      {
        "id": "createapplication",
        "title": "`createApplication`",
        "text": "**Import:** `import { createApplication } from \"@rovixjs/core\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `ApplicationOptions` · `CoreApplication` · `ApplicationInitializationContext` · `LifecycleStateError`"
      },
      {
        "id": "createconfigurationsnapshot",
        "title": "`createConfigurationSnapshot`",
        "text": "**Import:** `import { createConfigurationSnapshot } from \"@rovixjs/core\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `ConfigurationSnapshot` · `ConfigurationDefinition` · `ConfigurationValidationError` · `ConfigurationValueError`"
      },
      {
        "id": "createtoken",
        "title": "`createToken`",
        "text": "**Import:** `import { createToken } from \"@rovixjs/core\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `Token` · `isToken` · `tokenName` · `ProviderToken`"
      },
      {
        "id": "deepreadonly",
        "title": "`DeepReadonly`",
        "text": "**Import:** `import type { DeepReadonly } from \"@rovixjs/core\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `ConfigurationSnapshot` · `createConfigurationSnapshot`"
      },
      {
        "id": "definealiasprovideroptions",
        "title": "`DefineAliasProviderOptions`",
        "text": "**Import:** `import type { DefineAliasProviderOptions } from \"@rovixjs/core\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `defineProvider` · `AliasProvider` · `DefineProviderOptions`"
      },
      {
        "id": "defineclassprovideroptions",
        "title": "`DefineClassProviderOptions`",
        "text": "**Import:** `import type { DefineClassProviderOptions } from \"@rovixjs/core\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `defineProvider` · `ClassProvider` · `DefineProviderOptions` · `ProviderLifecycle`"
      },
      {
        "id": "definefactoryprovideroptions",
        "title": "`DefineFactoryProviderOptions`",
        "text": "**Import:** `import type { DefineFactoryProviderOptions } from \"@rovixjs/core\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `defineProvider` · `FactoryProvider` · `DefineProviderOptions` · `ProviderLifecycle`"
      },
      {
        "id": "definefeature",
        "title": "`defineFeature`",
        "text": "**Import:** `import { defineFeature } from \"@rovixjs/core\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `FeatureDefinition` · `compileFeatureRoutes` · `ProviderGraphBuilder`"
      },
      {
        "id": "defineprovider",
        "title": "`defineProvider`",
        "text": "**Import:** `import { defineProvider } from \"@rovixjs/core\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `DefineProviderOptions` · `ProviderDefinition` · `ProviderGraphBuilder` · `createToken`"
      },
      {
        "id": "defineprovideroptions",
        "title": "`DefineProviderOptions`",
        "text": "**Import:** `import type { DefineProviderOptions } from \"@rovixjs/core\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `defineProvider` · `ProviderDefinition`"
      },
      {
        "id": "definevalueprovideroptions",
        "title": "`DefineValueProviderOptions`",
        "text": "**Import:** `import type { DefineValueProviderOptions } from \"@rovixjs/core\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `defineProvider` · `ValueProvider` · `DefineProviderOptions`"
      },
      {
        "id": "diagnosticcontextvalue",
        "title": "`DiagnosticContextValue`",
        "text": "**Import:** `import type { DiagnosticContextValue } from \"@rovixjs/core\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `RovixDiagnostic` · `RovixError`"
      },
      {
        "id": "disposableresource",
        "title": "`DisposableResource`",
        "text": "**Import:** `import type { DisposableResource } from \"@rovixjs/core\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `ApplicationInitializationContext` · `ResourceRegistrationError` · `ResourceCleanupTimeoutError` · `CleanupFailure`"
      },
      {
        "id": "factoryprovider",
        "title": "`FactoryProvider`",
        "text": "**Import:** `import type { FactoryProvider } from \"@rovixjs/core\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `DefineFactoryProviderOptions` · `ProviderBase` · `ProviderDefinition` · `defineProvider`"
      },
      {
        "id": "featureactionerror",
        "title": "`FeatureActionError`",
        "text": "**Import:** `import { FeatureActionError } from \"@rovixjs/core\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `RovixError` · `compileFeatureRoutes` · `FeatureRoutesMap`"
      },
      {
        "id": "featurecycleerror",
        "title": "`FeatureCycleError`",
        "text": "**Import:** `import { FeatureCycleError } from \"@rovixjs/core\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `RovixError` · `ProviderGraphBuilder` · `FeatureDefinition` · `ProviderCycleError`"
      },
      {
        "id": "featuredefinition",
        "title": "`FeatureDefinition`",
        "text": "**Import:** `import type { FeatureDefinition } from \"@rovixjs/core\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `defineFeature` · `compileFeatureRoutes` · `FeatureRoutesDefinition` · `FeatureOverride`"
      },
      {
        "id": "featureduplicateerror",
        "title": "`FeatureDuplicateError`",
        "text": "**Import:** `import { FeatureDuplicateError } from \"@rovixjs/core\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `RovixError` · `ProviderGraphBuilder` · `FeatureDefinition` · `ProviderDuplicateError`"
      },
      {
        "id": "featurehandlercontext",
        "title": "`FeatureHandlerContext`",
        "text": "**Import:** `import type { FeatureHandlerContext } from \"@rovixjs/core\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `FeatureDefinition` · `compileFeatureRoutes`"
      },
      {
        "id": "featureoverride",
        "title": "`FeatureOverride`",
        "text": "**Import:** `import type { FeatureOverride } from \"@rovixjs/core\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `ApplicationOverride` · `ProviderOverride` · `ProviderGraphBuilder` · `FeatureOverrideError`"
      },
      {
        "id": "featureoverrideerror",
        "title": "`FeatureOverrideError`",
        "text": "**Import:** `import { FeatureOverrideError } from \"@rovixjs/core\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `RovixError` · `FeatureOverride` · `ApplicationOverride` · `ProviderOverrideError`"
      },
      {
        "id": "featureroutesdefinition",
        "title": "`FeatureRoutesDefinition`",
        "text": "**Import:** `import type { FeatureRoutesDefinition } from \"@rovixjs/core\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `FeatureRoutesMap` · `FeatureDefinition` · `compileFeatureRoutes`"
      },
      {
        "id": "featureroutesmap",
        "title": "`FeatureRoutesMap`",
        "text": "**Import:** `import type { FeatureRoutesMap } from \"@rovixjs/core\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `FeatureRoutesDefinition` · `compileFeatureRoutes` · `FeatureActionError`"
      },
      {
        "id": "featurevisibilityerror",
        "title": "`FeatureVisibilityError`",
        "text": "**Import:** `import { FeatureVisibilityError } from \"@rovixjs/core\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `RovixError` · `ProviderGraphBuilder` · `FeatureDefinition`"
      },
      {
        "id": "graphbuilderoptions",
        "title": "`GraphBuilderOptions`",
        "text": "**Import:** `import type { GraphBuilderOptions } from \"@rovixjs/core\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `ProviderGraphBuilder` · `CompiledProviderGraph` · `ApplicationOptions`"
      },
      {
        "id": "islifecycletransitionallowed",
        "title": "`isLifecycleTransitionAllowed`",
        "text": "**Import:** `import { isLifecycleTransitionAllowed } from \"@rovixjs/core\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `ApplicationState` · `LifecycleStateError` · `CoreApplication`"
      },
      {
        "id": "istoken",
        "title": "`isToken`",
        "text": "**Import:** `import { isToken } from \"@rovixjs/core\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `Token` · `createToken` · `tokenName`"
      },
      {
        "id": "lifecyclestateerror",
        "title": "`LifecycleStateError`",
        "text": "**Import:** `import { LifecycleStateError } from \"@rovixjs/core\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `RovixError` · `ApplicationState` · `isLifecycleTransitionAllowed` · `CoreApplication`"
      },
      {
        "id": "providerbase",
        "title": "`ProviderBase`",
        "text": "**Import:** `import type { ProviderBase } from \"@rovixjs/core\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `ProviderLifecycle` · `ClassProvider` · `FactoryProvider` · `ProviderScope`"
      },
      {
        "id": "providercycleerror",
        "title": "`ProviderCycleError`",
        "text": "**Import:** `import { ProviderCycleError } from \"@rovixjs/core\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `RovixError` · `ProviderGraphBuilder` · `ProviderMissingError` · `FeatureCycleError`"
      },
      {
        "id": "providerdefinition",
        "title": "`ProviderDefinition`",
        "text": "**Import:** `import type { ProviderDefinition } from \"@rovixjs/core\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `defineProvider` · `DefineProviderOptions` · `ApplicationOptions` · `FeatureDefinition`"
      },
      {
        "id": "providerduplicateerror",
        "title": "`ProviderDuplicateError`",
        "text": "**Import:** `import { ProviderDuplicateError } from \"@rovixjs/core\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `RovixError` · `ProviderGraphBuilder` · `ProviderOverrideError` · `FeatureDuplicateError`"
      },
      {
        "id": "providergraphbuilder",
        "title": "`ProviderGraphBuilder`",
        "text": "**Import:** `import { ProviderGraphBuilder } from \"@rovixjs/core\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `CompiledProviderGraph` · `GraphBuilderOptions` · `defineProvider` · `defineFeature`"
      },
      {
        "id": "providerlifecycle",
        "title": "`ProviderLifecycle`",
        "text": "**Import:** `import type { ProviderLifecycle } from \"@rovixjs/core\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `ProviderBase` · `ValueProvider` · `CompiledProviderGraph`"
      },
      {
        "id": "providermetadataerror",
        "title": "`ProviderMetadataError`",
        "text": "**Import:** `import { ProviderMetadataError } from \"@rovixjs/core\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `RovixError` · `ProviderGraphBuilder` · `ClassProvider` · `defineProvider`"
      },
      {
        "id": "providermissingerror",
        "title": "`ProviderMissingError`",
        "text": "**Import:** `import { ProviderMissingError } from \"@rovixjs/core\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `RovixError` · `ProviderGraphBuilder` · `CompiledProviderGraph` · `ProviderCycleError`"
      },
      {
        "id": "provideroverride",
        "title": "`ProviderOverride`",
        "text": "**Import:** `import type { ProviderOverride } from \"@rovixjs/core\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `ApplicationOverride` · `FeatureOverride` · `ProviderGraphBuilder` · `ProviderOverrideError`"
      },
      {
        "id": "provideroverrideerror",
        "title": "`ProviderOverrideError`",
        "text": "**Import:** `import { ProviderOverrideError } from \"@rovixjs/core\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `RovixError` · `ProviderOverride` · `ProviderGraphBuilder` · `ProviderBase`"
      },
      {
        "id": "providerscope",
        "title": "`ProviderScope`",
        "text": "**Import:** `import type { ProviderScope } from \"@rovixjs/core\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `ProviderBase` · `ProviderScopeError` · `CompiledProviderGraph`"
      },
      {
        "id": "providerscopeerror",
        "title": "`ProviderScopeError`",
        "text": "**Import:** `import { ProviderScopeError } from \"@rovixjs/core\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `RovixError` · `ProviderScope` · `ProviderGraphBuilder` · `CompiledProviderGraph`"
      },
      {
        "id": "providertoken",
        "title": "`ProviderToken`",
        "text": "**Import:** `import type { ProviderToken } from \"@rovixjs/core\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `Token` · `ClassConstructor` · `tokenName` · `Container`"
      },
      {
        "id": "requestscopecontainer",
        "title": "`RequestScopeContainer`",
        "text": "**Import:** `import type { RequestScopeContainer } from \"@rovixjs/core\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `ApplicationContainer` · `Container` · `CompiledProviderGraph`"
      },
      {
        "id": "resourcecleanuptimeouterror",
        "title": "`ResourceCleanupTimeoutError`",
        "text": "**Import:** `import { ResourceCleanupTimeoutError } from \"@rovixjs/core\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `RovixError` · `CleanupFailure` · `ResourceRegistrationError` · `DisposableResource`"
      },
      {
        "id": "resourceregistrationerror",
        "title": "`ResourceRegistrationError`",
        "text": "**Import:** `import { ResourceRegistrationError } from \"@rovixjs/core\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `RovixError` · `DisposableResource` · `ResourceCleanupTimeoutError` · `ApplicationInitializationContext`"
      },
      {
        "id": "rovixdiagnostic",
        "title": "`RovixDiagnostic`",
        "text": "**Import:** `import type { RovixDiagnostic } from \"@rovixjs/core\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `RovixError` · `RovixErrorCategory` · `DiagnosticContextValue` · `CoreLogEvent`"
      },
      {
        "id": "rovixerror",
        "title": "`RovixError`",
        "text": "**Import:** `import { RovixError } from \"@rovixjs/core\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `RovixDiagnostic` · `RovixErrorCategory` · `DiagnosticContextValue`"
      },
      {
        "id": "rovixerrorcategory",
        "title": "`RovixErrorCategory`",
        "text": "**Import:** `import type { RovixErrorCategory } from \"@rovixjs/core\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `RovixError` · `RovixDiagnostic`"
      },
      {
        "id": "token",
        "title": "`Token`",
        "text": "**Import:** `import type { Token } from \"@rovixjs/core\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createToken` · `isToken` · `ProviderToken`"
      },
      {
        "id": "tokenname",
        "title": "`tokenName`",
        "text": "**Import:** `import { tokenName } from \"@rovixjs/core\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `ProviderToken` · `Token` · `createToken` · `isToken`"
      },
      {
        "id": "valueprovider",
        "title": "`ValueProvider`",
        "text": "**Import:** `import type { ValueProvider } from \"@rovixjs/core\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `DefineValueProviderOptions` · `ProviderDefinition` · `defineProvider`"
      }
    ]
  },
  {
    "slug": "api-http-router",
    "title": "API Reference — HTTP, Router & Node",
    "section": "API Reference",
    "description": "Complete AST-verified symbol reference for @rovixjs-internal/http, @rovixjs-internal/router, and @rovixjs-internal/node (265 exports).",
    "keywords": [
      "api",
      "http",
      "router",
      "node",
      "createRouter",
      "createHttpErrorHandler",
      "defineController"
    ],
    "symbols": [
      "@rovixjs/http",
      "@rovixjs/router",
      "@rovixjs/node",
      "badrequesterror",
      "[badrequesterror](#badrequesterror)",
      "bodyparser",
      "[bodyparser](#bodyparser)",
      "bodyparseroptions",
      "[bodyparseroptions](#bodyparseroptions)",
      "bodyreaderoptions",
      "[bodyreaderoptions](#bodyreaderoptions)",
      "composedmiddleware",
      "[composedmiddleware](#composedmiddleware)",
      "composemiddleware",
      "[composemiddleware](#composemiddleware)",
      "conflicterror",
      "[conflicterror](#conflicterror)",
      "createbodyparsermiddleware",
      "createhttperrorhandler",
      "createhttperrorhandleroptions",
      "default_max_body_bytes",
      "[default_max_body_bytes](#defaultmaxbodybytes)",
      "default_max_fields",
      "[default_max_fields](#defaultmaxfields)",
      "default_max_fields_size",
      "[default_max_fields_size](#defaultmaxfieldssize)",
      "default_max_file_size",
      "[default_max_file_size](#defaultmaxfilesize)",
      "default_max_files",
      "[default_max_files](#defaultmaxfiles)",
      "default_max_multipart_bytes",
      "defaulthttpserverconfiguration",
      "empty",
      "[empty](#empty)",
      "emptyresponse",
      "[emptyresponse](#emptyresponse)",
      "errorlogevent",
      "[errorlogevent](#errorlogevent)",
      "forbiddenerror",
      "[forbiddenerror](#forbiddenerror)",
      "getcachedbody",
      "[getcachedbody](#getcachedbody)",
      "getstatustitle",
      "[getstatustitle](#getstatustitle)",
      "html",
      "[html](#html)",
      "htmlresponse",
      "[htmlresponse](#htmlresponse)",
      "httpadaptererror",
      "[httpadaptererror](#httpadaptererror)",
      "httperror",
      "[httperror](#httperror)",
      "httperrorhandler",
      "[httperrorhandler](#httperrorhandler)",
      "httperroroptions",
      "[httperroroptions](#httperroroptions)",
      "httphandler",
      "[httphandler](#httphandler)",
      "httpmiddleware",
      "[httpmiddleware](#httpmiddleware)",
      "httprequest",
      "[httprequest](#httprequest)",
      "httprequestheadervalue",
      "httpresponse",
      "[httpresponse](#httpresponse)",
      "httpresponseerror",
      "[httpresponseerror](#httpresponseerror)",
      "httpresponseheadervalue",
      "httpresponseinit",
      "[httpresponseinit](#httpresponseinit)",
      "httpserveradapter",
      "[httpserveradapter](#httpserveradapter)",
      "httpserveraddress",
      "[httpserveraddress](#httpserveraddress)",
      "httpserverconfiguration",
      "httpserverconfigurationerror",
      "httpserverconfigurationinput",
      "httpservershutdownerror",
      "httpserverstartuperror",
      "httpserverstate",
      "[httpserverstate](#httpserverstate)",
      "httpserverstateerror",
      "[httpserverstateerror](#httpserverstateerror)",
      "internalservererror",
      "[internalservererror](#internalservererror)",
      "isjsonmediatype",
      "[isjsonmediatype](#isjsonmediatype)",
      "ismultipartmediatype",
      "[ismultipartmediatype](#ismultipartmediatype)",
      "istextmediatype",
      "[istextmediatype](#istextmediatype)",
      "isurlencodedmediatype",
      "[isurlencodedmediatype](#isurlencodedmediatype)",
      "json",
      "[json](#json)",
      "jsonbodyoptions",
      "[jsonbodyoptions](#jsonbodyoptions)",
      "jsonresponse",
      "[jsonresponse](#jsonresponse)",
      "methodnotallowederror",
      "[methodnotallowederror](#methodnotallowederror)",
      "middlewarecontinuationerror",
      "middlewarecontinuationfailure",
      "middlewarenext",
      "[middlewarenext](#middlewarenext)",
      "multipartbodyoptions",
      "[multipartbodyoptions](#multipartbodyoptions)",
      "multipartdata",
      "[multipartdata](#multipartdata)",
      "multipartfile",
      "[multipartfile](#multipartfile)",
      "multipartoptions",
      "[multipartoptions](#multipartoptions)",
      "notfounderror",
      "[notfounderror](#notfounderror)",
      "parsebodyoptions",
      "[parsebodyoptions](#parsebodyoptions)",
      "parsedmediatype",
      "[parsedmediatype](#parsedmediatype)",
      "parsemediatype",
      "[parsemediatype](#parsemediatype)",
      "parsemultipartbuffer",
      "[parsemultipartbuffer](#parsemultipartbuffer)",
      "parsequerystring",
      "[parsequerystring](#parsequerystring)",
      "parserequestbody",
      "[parserequestbody](#parserequestbody)",
      "payloadtoolargeerror",
      "[payloadtoolargeerror](#payloadtoolargeerror)",
      "problemdetails",
      "[problemdetails](#problemdetails)",
      "readbodybuffer",
      "[readbodybuffer](#readbodybuffer)",
      "readjsonbody",
      "[readjsonbody](#readjsonbody)",
      "readmultipartbody",
      "[readmultipartbody](#readmultipartbody)",
      "readtextbody",
      "[readtextbody](#readtextbody)",
      "readurlencodedbody",
      "[readurlencodedbody](#readurlencodedbody)",
      "redirect",
      "[redirect](#redirect)",
      "redirectresponse",
      "[redirectresponse](#redirectresponse)",
      "requesttimeouterror",
      "[requesttimeouterror](#requesttimeouterror)",
      "resolvehttpserverconfiguration",
      "sanitizefilename",
      "[sanitizefilename](#sanitizefilename)",
      "serviceunavailableerror",
      "setcachedbody",
      "[setcachedbody](#setcachedbody)",
      "text",
      "[text](#text)",
      "textbodyoptions",
      "[textbodyoptions](#textbodyoptions)",
      "textresponse",
      "[textresponse](#textresponse)",
      "toomanyrequestserror",
      "[toomanyrequestserror](#toomanyrequestserror)",
      "unauthorizederror",
      "[unauthorizederror](#unauthorizederror)",
      "unprocessableentityerror",
      "unsupportedmediatypeerror",
      "urlencodedbodyoptions",
      "[urlencodedbodyoptions](#urlencodedbodyoptions)",
      "validatemultipartboundary",
      "import { badrequesterror } from \"@rovixjs/http\";",
      "class",
      "message",
      "options",
      "import { bodyparser } from \"@rovixjs/http\";",
      "const",
      "nodehttpapplicationoptions",
      "import type { bodyparseroptions } from \"@rovixjs/http\";",
      "interface",
      "limit",
      "import type { bodyreaderoptions } from \"@rovixjs/http\";",
      "maxbytes",
      "import type { composedmiddleware } from \"@rovixjs/http\";",
      "type",
      "import { composemiddleware } from \"@rovixjs/http\";",
      "function",
      "middleware",
      "terminal",
      "import { conflicterror } from \"@rovixjs/http\";",
      "import { createbodyparsermiddleware } from \"@rovixjs/http\";",
      "import { createhttperrorhandler } from \"@rovixjs/http\";",
      "correlationidheader",
      "defaulterrormessage",
      "defaultheaders",
      "environment",
      "logger",
      "import { default_max_body_bytes } from \"@rovixjs/http\";",
      "import { default_max_fields } from \"@rovixjs/http\";",
      "import { default_max_fields_size } from \"@rovixjs/http\";",
      "import { default_max_file_size } from \"@rovixjs/http\";",
      "import { default_max_files } from \"@rovixjs/http\";",
      "import { default_max_multipart_bytes } from \"@rovixjs/http\";",
      "import { defaulthttpserverconfiguration } from \"@rovixjs/http\";",
      "import { empty } from \"@rovixjs/http\";",
      "init",
      "import { emptyresponse } from \"@rovixjs/http\";",
      "import type { errorlogevent } from \"@rovixjs/http\";",
      "correlationid",
      "error",
      "level",
      "request",
      "import { forbiddenerror } from \"@rovixjs/http\";",
      "import { getcachedbody } from \"@rovixjs/http\";",
      "defaulthandlercontext",
      "import { getstatustitle } from \"@rovixjs/http\";",
      "statuscode",
      "import { html } from \"@rovixjs/http\";",
      "data",
      "import { htmlresponse } from \"@rovixjs/http\";",
      "import { httpadaptererror } from \"@rovixjs/http\";",
      "code",
      "cause",
      "import { httperror } from \"@rovixjs/http\";",
      "expose",
      "headers",
      "title",
      "withheaders",
      "import type { httperrorhandler } from \"@rovixjs/http\";",
      "nodehttperrorhandler",
      "import type { httperroroptions } from \"@rovixjs/http\";",
      "import type { httphandler } from \"@rovixjs/http\";",
      "import type { httpmiddleware } from \"@rovixjs/http\";",
      "import type { httprequest } from \"@rovixjs/http\";",
      "body",
      "method",
      "signal",
      "url",
      "nodehttprequest",
      "import type { httprequestheadervalue } from \"@rovixjs/http\";",
      "import { httpresponse } from \"@rovixjs/http\";",
      "import { httpresponseerror } from \"@rovixjs/http\";",
      "import type { httpresponseheadervalue } from \"@rovixjs/http\";",
      "import type { httpresponseinit } from \"@rovixjs/http\";",
      "import type { httpserveradapter } from \"@rovixjs/http\";",
      "address",
      "configuration",
      "state",
      "close",
      "listen",
      "nodehttpserveradapter",
      "import type { httpserveraddress } from \"@rovixjs/http\";",
      "family",
      "host",
      "port",
      "import type { httpserverconfiguration } from \"@rovixjs/http\";",
      "import { httpserverconfigurationerror } from \"@rovixjs/http\";",
      "option",
      "import { httpservershutdownerror } from \"@rovixjs/http\";",
      "createnodehttpserver",
      "import { httpserverstartuperror } from \"@rovixjs/http\";",
      "import type { httpserverstate } from \"@rovixjs/http\";",
      "import { httpserverstateerror } from \"@rovixjs/http\";",
      "operation",
      "import { internalservererror } from \"@rovixjs/http\";",
      "import { isjsonmediatype } from \"@rovixjs/http\";",
      "essence",
      "import { ismultipartmediatype } from \"@rovixjs/http\";",
      "import { istextmediatype } from \"@rovixjs/http\";",
      "import { isurlencodedmediatype } from \"@rovixjs/http\";",
      "import { json } from \"@rovixjs/http\";",
      "import type { jsonbodyoptions } from \"@rovixjs/http\";",
      "allowempty",
      "strictmediatype",
      "import { jsonresponse } from \"@rovixjs/http\";",
      "import { methodnotallowederror } from \"@rovixjs/http\";",
      "import { middlewarecontinuationerror } from \"@rovixjs/http\";",
      "failure",
      "import type { middlewarenext } from \"@rovixjs/http\";",
      "import type { multipartbodyoptions } from \"@rovixjs/http\";",
      "import type { multipartdata } from \"@rovixjs/http\";",
      "fields",
      "files",
      "import type { multipartfile } from \"@rovixjs/http\";",
      "contenttype",
      "filename",
      "name",
      "size",
      "import type { multipartoptions } from \"@rovixjs/http\";",
      "maxfields",
      "maxfieldssize",
      "maxfilesize",
      "maxfiles",
      "maxtotalbytes",
      "import { notfounderror } from \"@rovixjs/http\";",
      "import type { parsebodyoptions } from \"@rovixjs/http\";",
      "allowmissingcontenttype",
      "defaultencoding",
      "import type { parsedmediatype } from \"@rovixjs/http\";",
      "parameters",
      "import { parsemediatype } from \"@rovixjs/http\";",
      "headervalue",
      "import { parsemultipartbuffer } from \"@rovixjs/http\";",
      "buffer",
      "boundary",
      "import { parsequerystring } from \"@rovixjs/http\";",
      "querystring",
      "routecontext",
      "import { parserequestbody } from \"@rovixjs/http\";",
      "import { payloadtoolargeerror } from \"@rovixjs/http\";",
      "import type { problemdetails } from \"@rovixjs/http\";",
      "detail",
      "diagnostics",
      "instance",
      "invalidparams",
      "stack",
      "status",
      "[index]",
      "import { readbodybuffer } from \"@rovixjs/http\";",
      "import { readjsonbody } from \"@rovixjs/http\";",
      "import { readmultipartbody } from \"@rovixjs/http\";",
      "import { readtextbody } from \"@rovixjs/http\";",
      "import { readurlencodedbody } from \"@rovixjs/http\";",
      "import { redirect } from \"@rovixjs/http\";",
      "location",
      "import { redirectresponse } from \"@rovixjs/http\";",
      "import { requesttimeouterror } from \"@rovixjs/http\";",
      "import { resolvehttpserverconfiguration } from \"@rovixjs/http\";",
      "input",
      "import { sanitizefilename } from \"@rovixjs/http\";",
      "import { serviceunavailableerror } from \"@rovixjs/http\";",
      "import { setcachedbody } from \"@rovixjs/http\";",
      "import { text } from \"@rovixjs/http\";",
      "import type { textbodyoptions } from \"@rovixjs/http\";",
      "encoding",
      "import { textresponse } from \"@rovixjs/http\";",
      "import { toomanyrequestserror } from \"@rovixjs/http\";",
      "import { unauthorizederror } from \"@rovixjs/http\";",
      "import { unprocessableentityerror } from \"@rovixjs/http\";",
      "import { unsupportedmediatypeerror } from \"@rovixjs/http\";",
      "import type { urlencodedbodyoptions } from \"@rovixjs/http\";",
      "maxkeys",
      "import { validatemultipartboundary } from \"@rovixjs/http\";",
      "classconstructor",
      "[classconstructor](#classconstructor)",
      "controller_definition_brand",
      "controlleractiondefinition",
      "controlleractionmap",
      "[controlleractionmap](#controlleractionmap)",
      "controlleractionoptions",
      "controllerdefinition",
      "[controllerdefinition](#controllerdefinition)",
      "controlleroptions",
      "[controlleroptions](#controlleroptions)",
      "createrouter",
      "[createrouter](#createrouter)",
      "[defaulthandlercontext](#defaulthandlercontext)",
      "definecontroller",
      "[definecontroller](#definecontroller)",
      "extractparamnames",
      "[extractparamnames](#extractparamnames)",
      "extractrouteparams",
      "[extractrouteparams](#extractrouteparams)",
      "handlercontext",
      "[handlercontext](#handlercontext)",
      "httprouter",
      "[httprouter](#httprouter)",
      "registercontroller",
      "[registercontroller](#registercontroller)",
      "routeconflicterror",
      "[routeconflicterror](#routeconflicterror)",
      "[routecontext](#routecontext)",
      "routedefinitionerror",
      "[routedefinitionerror](#routedefinitionerror)",
      "routegroupoptions",
      "[routegroupoptions](#routegroupoptions)",
      "routehandler",
      "[routehandler](#routehandler)",
      "routeinfo",
      "[routeinfo](#routeinfo)",
      "routematch",
      "[routematch](#routematch)",
      "routemetadata",
      "[routemetadata](#routemetadata)",
      "routemethodnotallowedhandler",
      "routemiddleware",
      "[routemiddleware](#routemiddleware)",
      "routeparameters",
      "[routeparameters](#routeparameters)",
      "routeparametervalue",
      "[routeparametervalue](#routeparametervalue)",
      "routeregistrationoptions",
      "routeregistry",
      "[routeregistry](#routeregistry)",
      "routerequesttargeterror",
      "routererror",
      "[routererror](#routererror)",
      "routeroptions",
      "[routeroptions](#routeroptions)",
      "standard_http_methods",
      "[standard_http_methods](#standardhttpmethods)",
      "standardhttpmethod",
      "[standardhttpmethod](#standardhttpmethod)",
      "import type { classconstructor } from \"@rovixjs/router\";",
      "import { controller_definition_brand } from \"@rovixjs/router\";",
      "import type { controlleractionmap } from \"@rovixjs/router\";",
      "import type { controlleractionoptions } from \"@rovixjs/router\";",
      "action",
      "handler",
      "id",
      "metadata",
      "import type { controllerdefinition } from \"@rovixjs/router\";",
      "[controller_definition_brand]",
      "prefix",
      "register",
      "import type { controlleroptions } from \"@rovixjs/router\";",
      "container",
      "routes",
      "import { createrouter } from \"@rovixjs/router\";",
      "configure",
      "import { defaulthandlercontext } from \"@rovixjs/router\";",
      "pathname",
      "params",
      "route",
      "allowedmethods",
      "extra",
      "raw",
      "query",
      "trace",
      "span",
      "metrics",
      "getquery",
      "getqueryall",
      "getparam",
      "getheader",
      "readbody",
      "readtext",
      "readjson",
      "readurlencoded",
      "readmultipart",
      "parsebody",
      "import { definecontroller } from \"@rovixjs/router\";",
      "definition",
      "import type { extractparamnames } from \"@rovixjs/router\";",
      "import type { extractrouteparams } from \"@rovixjs/router\";",
      "import type { handlercontext } from \"@rovixjs/router\";",
      "import type { httprouter } from \"@rovixjs/router\";",
      "findallowedmethods",
      "handle",
      "match",
      "import { registercontroller } from \"@rovixjs/router\";",
      "controller",
      "import { routeconflicterror } from \"@rovixjs/router\";",
      "routeid",
      "conflictingrouteid",
      "import type { routecontext } from \"@rovixjs/router\";",
      "import { routedefinitionerror } from \"@rovixjs/router\";",
      "import type { routegroupoptions } from \"@rovixjs/router\";",
      "import type { routehandler } from \"@rovixjs/router\";",
      "import type { routeinfo } from \"@rovixjs/router\";",
      "methods",
      "path",
      "import type { routematch } from \"@rovixjs/router\";",
      "import type { routemetadata } from \"@rovixjs/router\";",
      "import type { routemiddleware } from \"@rovixjs/router\";",
      "import type { routeparameters } from \"@rovixjs/router\";",
      "import type { routeparametervalue } from \"@rovixjs/router\";",
      "import type { routeregistrationoptions } from \"@rovixjs/router\";",
      "import type { routeregistry } from \"@rovixjs/router\";",
      "all",
      "delete",
      "get",
      "group",
      "head",
      "on",
      "patch",
      "post",
      "put",
      "use",
      "import { routerequesttargeterror } from \"@rovixjs/router\";",
      "import { routererror } from \"@rovixjs/router\";",
      "import type { routeroptions } from \"@rovixjs/router\";",
      "autohead",
      "autooptions",
      "methodnotallowed",
      "notfound",
      "trailingslash",
      "import { standard_http_methods } from \"@rovixjs/router\";",
      "import type { standardhttpmethod } from \"@rovixjs/router\";",
      "createapplication",
      "[createapplication](#createapplication)",
      "createnodehttpapplication",
      "[createnodehttpserver](#createnodehttpserver)",
      "nodehttpapplication",
      "[nodehttpapplication](#nodehttpapplication)",
      "nodehttpapplicationhttpoptions",
      "[nodehttperrorhandler](#nodehttperrorhandler)",
      "nodehttphandler",
      "[nodehttphandler](#nodehttphandler)",
      "[nodehttprequest](#nodehttprequest)",
      "[nodehttpserveradapter](#nodehttpserveradapter)",
      "nodehttpserveroptions",
      "[nodehttpserveroptions](#nodehttpserveroptions)",
      "import { createapplication } from \"@rovixjs/node\";",
      "import { createnodehttpapplication } from \"@rovixjs/node\";",
      "import { createnodehttpserver } from \"@rovixjs/node\";",
      "import type { nodehttpapplication } from \"@rovixjs/node\";",
      "router",
      "server",
      "handlerequesterror",
      "onerror",
      "import type { nodehttpapplicationoptions } from \"@rovixjs/node\";",
      "features",
      "http",
      "initialize",
      "observability",
      "overrides",
      "providers",
      "rollbacktimeoutms",
      "shutdowntimeoutms",
      "import type { nodehttperrorhandler } from \"@rovixjs/node\";",
      "import type { nodehttphandler } from \"@rovixjs/node\";",
      "import type { nodehttprequest } from \"@rovixjs/node\";",
      "import type { nodehttpserveradapter } from \"@rovixjs/node\";",
      "nativeserver",
      "import type { nodehttpserveroptions } from \"@rovixjs/node\";"
    ],
    "sections": [
      {
        "id": "packages-covered",
        "title": "Packages Covered"
      },
      {
        "id": "@rovixjshttp",
        "title": "`@rovixjs/http`",
        "text": "HTTP request/response primitives, RFC 7807 Problem Details errors, middleware composer, and multipart/JSON/urlencoded parsers. Total AST-verified exports: **92** (**92** canonical, **0** re-exports)."
      },
      {
        "id": "badrequesterror",
        "title": "`BadRequestError`",
        "text": "**Import:** `import { BadRequestError } from \"@rovixjs/http\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `HttpError` · `HttpErrorOptions`"
      },
      {
        "id": "bodyparser",
        "title": "`bodyParser`",
        "text": "**Import:** `import { bodyParser } from \"@rovixjs/http\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `createBodyParserMiddleware` · `BodyParserOptions` · `NodeHttpApplicationOptions`"
      },
      {
        "id": "bodyparseroptions",
        "title": "`BodyParserOptions`",
        "text": "**Import:** `import type { BodyParserOptions } from \"@rovixjs/http\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createBodyParserMiddleware` · `bodyParser` · `ParseBodyOptions`"
      },
      {
        "id": "bodyreaderoptions",
        "title": "`BodyReaderOptions`",
        "text": "**Import:** `import type { BodyReaderOptions } from \"@rovixjs/http\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `readBodyBuffer` · `DEFAULT_MAX_BODY_BYTES`"
      },
      {
        "id": "composedmiddleware",
        "title": "`ComposedMiddleware`",
        "text": "**Import:** `import type { ComposedMiddleware } from \"@rovixjs/http\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `composeMiddleware` · `HttpMiddleware`"
      },
      {
        "id": "composemiddleware",
        "title": "`composeMiddleware`",
        "text": "**Import:** `import { composeMiddleware } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `HttpMiddleware` · `MiddlewareNext` · `ComposedMiddleware` · `MiddlewareContinuationError`"
      },
      {
        "id": "conflicterror",
        "title": "`ConflictError`",
        "text": "**Import:** `import { ConflictError } from \"@rovixjs/http\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `HttpError` · `HttpErrorOptions`"
      },
      {
        "id": "createbodyparsermiddleware",
        "title": "`createBodyParserMiddleware`",
        "text": "**Import:** `import { createBodyParserMiddleware } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `bodyParser` · `BodyParserOptions` · `parseRequestBody`"
      },
      {
        "id": "createhttperrorhandler",
        "title": "`createHttpErrorHandler`",
        "text": "**Import:** `import { createHttpErrorHandler } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `HttpErrorHandler` · `CreateHttpErrorHandlerOptions` · `ProblemDetails` · `HttpError`"
      },
      {
        "id": "createhttperrorhandleroptions",
        "title": "`CreateHttpErrorHandlerOptions`",
        "text": "**Import:** `import type { CreateHttpErrorHandlerOptions } from \"@rovixjs/http\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createHttpErrorHandler` · `ErrorLogEvent`"
      },
      {
        "id": "defaultmaxbodybytes",
        "title": "`DEFAULT_MAX_BODY_BYTES`",
        "text": "**Import:** `import { DEFAULT_MAX_BODY_BYTES } from \"@rovixjs/http\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `readBodyBuffer` · `DEFAULT_MAX_MULTIPART_BYTES`"
      },
      {
        "id": "defaultmaxfields",
        "title": "`DEFAULT_MAX_FIELDS`",
        "text": "**Import:** `import { DEFAULT_MAX_FIELDS } from \"@rovixjs/http\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `parseMultipartBuffer` · `MultipartOptions`"
      },
      {
        "id": "defaultmaxfieldssize",
        "title": "`DEFAULT_MAX_FIELDS_SIZE`",
        "text": "**Import:** `import { DEFAULT_MAX_FIELDS_SIZE } from \"@rovixjs/http\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `parseMultipartBuffer` · `MultipartOptions`"
      },
      {
        "id": "defaultmaxfilesize",
        "title": "`DEFAULT_MAX_FILE_SIZE`",
        "text": "**Import:** `import { DEFAULT_MAX_FILE_SIZE } from \"@rovixjs/http\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `parseMultipartBuffer` · `MultipartOptions`"
      },
      {
        "id": "defaultmaxfiles",
        "title": "`DEFAULT_MAX_FILES`",
        "text": "**Import:** `import { DEFAULT_MAX_FILES } from \"@rovixjs/http\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `parseMultipartBuffer` · `MultipartOptions`"
      },
      {
        "id": "defaultmaxmultipartbytes",
        "title": "`DEFAULT_MAX_MULTIPART_BYTES`",
        "text": "**Import:** `import { DEFAULT_MAX_MULTIPART_BYTES } from \"@rovixjs/http\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `readMultipartBody` · `DEFAULT_MAX_BODY_BYTES`"
      },
      {
        "id": "defaulthttpserverconfiguration",
        "title": "`defaultHttpServerConfiguration`",
        "text": "**Import:** `import { defaultHttpServerConfiguration } from \"@rovixjs/http\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `HttpServerConfiguration` · `resolveHttpServerConfiguration`"
      },
      {
        "id": "empty",
        "title": "`empty`",
        "text": "**Import:** `import { empty } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `emptyResponse` · `HttpResponse`"
      },
      {
        "id": "emptyresponse",
        "title": "`emptyResponse`",
        "text": "**Import:** `import { emptyResponse } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `HttpResponse` · `empty` · `HttpResponseError`"
      },
      {
        "id": "errorlogevent",
        "title": "`ErrorLogEvent`",
        "text": "**Import:** `import type { ErrorLogEvent } from \"@rovixjs/http\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `CreateHttpErrorHandlerOptions` · `createHttpErrorHandler`"
      },
      {
        "id": "forbiddenerror",
        "title": "`ForbiddenError`",
        "text": "**Import:** `import { ForbiddenError } from \"@rovixjs/http\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `HttpError` · `HttpErrorOptions`"
      },
      {
        "id": "getcachedbody",
        "title": "`getCachedBody`",
        "text": "**Import:** `import { getCachedBody } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `setCachedBody` · `parseRequestBody` · `DefaultHandlerContext`"
      },
      {
        "id": "getstatustitle",
        "title": "`getStatusTitle`",
        "text": "**Import:** `import { getStatusTitle } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `HttpError` · `createHttpErrorHandler`"
      },
      {
        "id": "html",
        "title": "`html`",
        "text": "**Import:** `import { html } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `htmlResponse` · `HttpResponse`"
      },
      {
        "id": "htmlresponse",
        "title": "`htmlResponse`",
        "text": "**Import:** `import { htmlResponse } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `HttpResponse` · `html` · `HttpResponseError`"
      },
      {
        "id": "httpadaptererror",
        "title": "`HttpAdapterError`",
        "text": "**Import:** `import { HttpAdapterError } from \"@rovixjs/http\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `HttpServerConfigurationError` · `HttpServerStateError` · `HttpServerStartupError` · `HttpServerShutdownError` · `HttpResponseError`"
      },
      {
        "id": "httperror",
        "title": "`HttpError`",
        "text": "**Import:** `import { HttpError } from \"@rovixjs/http\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `HttpErrorOptions` · `createHttpErrorHandler` · `getStatusTitle`"
      },
      {
        "id": "httperrorhandler",
        "title": "`HttpErrorHandler`",
        "text": "**Import:** `import type { HttpErrorHandler } from \"@rovixjs/http\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `createHttpErrorHandler` · `NodeHttpErrorHandler`"
      },
      {
        "id": "httperroroptions",
        "title": "`HttpErrorOptions`",
        "text": "**Import:** `import type { HttpErrorOptions } from \"@rovixjs/http\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `HttpError` · `createHttpErrorHandler`"
      },
      {
        "id": "httphandler",
        "title": "`HttpHandler`",
        "text": "**Import:** `import type { HttpHandler } from \"@rovixjs/http\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `HttpRequest` · `HttpResponse` · `HttpErrorHandler`"
      },
      {
        "id": "httpmiddleware",
        "title": "`HttpMiddleware`",
        "text": "**Import:** `import type { HttpMiddleware } from \"@rovixjs/http\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `composeMiddleware` · `MiddlewareNext` · `ComposedMiddleware`"
      },
      {
        "id": "httprequest",
        "title": "`HttpRequest`",
        "text": "**Import:** `import type { HttpRequest } from \"@rovixjs/http\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `HttpResponse` · `HttpHandler` · `NodeHttpRequest`"
      },
      {
        "id": "httprequestheadervalue",
        "title": "`HttpRequestHeaderValue`",
        "text": "**Import:** `import type { HttpRequestHeaderValue } from \"@rovixjs/http\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `HttpRequest` · `HttpResponseHeaderValue`"
      },
      {
        "id": "httpresponse",
        "title": "`HttpResponse`",
        "text": "**Import:** `import { HttpResponse } from \"@rovixjs/http\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `HttpResponseInit` · `jsonResponse` · `textResponse` · `htmlResponse` · `emptyResponse` · `redirectResponse`"
      },
      {
        "id": "httpresponseerror",
        "title": "`HttpResponseError`",
        "text": "**Import:** `import { HttpResponseError } from \"@rovixjs/http\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `HttpAdapterError` · `redirectResponse` · `jsonResponse`"
      },
      {
        "id": "httpresponseheadervalue",
        "title": "`HttpResponseHeaderValue`",
        "text": "**Import:** `import type { HttpResponseHeaderValue } from \"@rovixjs/http\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `HttpResponse` · `HttpResponseInit` · `HttpError`"
      },
      {
        "id": "httpresponseinit",
        "title": "`HttpResponseInit`",
        "text": "**Import:** `import type { HttpResponseInit } from \"@rovixjs/http\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `HttpResponse` · `HttpResponseHeaderValue`"
      },
      {
        "id": "httpserveradapter",
        "title": "`HttpServerAdapter`",
        "text": "**Import:** `import type { HttpServerAdapter } from \"@rovixjs/http\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `HttpServerState` · `HttpServerAddress` · `HttpServerConfiguration` · `NodeHttpServerAdapter`"
      },
      {
        "id": "httpserveraddress",
        "title": "`HttpServerAddress`",
        "text": "**Import:** `import type { HttpServerAddress } from \"@rovixjs/http\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `HttpServerAdapter` · `NodeHttpServerAdapter`"
      },
      {
        "id": "httpserverconfiguration",
        "title": "`HttpServerConfiguration`",
        "text": "**Import:** `import type { HttpServerConfiguration } from \"@rovixjs/http\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `HttpServerConfigurationInput` · `defaultHttpServerConfiguration` · `resolveHttpServerConfiguration`"
      },
      {
        "id": "httpserverconfigurationerror",
        "title": "`HttpServerConfigurationError`",
        "text": "**Import:** `import { HttpServerConfigurationError } from \"@rovixjs/http\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `HttpAdapterError` · `resolveHttpServerConfiguration`"
      },
      {
        "id": "httpserverconfigurationinput",
        "title": "`HttpServerConfigurationInput`",
        "text": "**Import:** `import type { HttpServerConfigurationInput } from \"@rovixjs/http\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `HttpServerConfiguration` · `resolveHttpServerConfiguration`"
      },
      {
        "id": "httpservershutdownerror",
        "title": "`HttpServerShutdownError`",
        "text": "**Import:** `import { HttpServerShutdownError } from \"@rovixjs/http\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `HttpAdapterError` · `createNodeHttpServer`"
      },
      {
        "id": "httpserverstartuperror",
        "title": "`HttpServerStartupError`",
        "text": "**Import:** `import { HttpServerStartupError } from \"@rovixjs/http\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `HttpAdapterError` · `createNodeHttpServer`"
      },
      {
        "id": "httpserverstate",
        "title": "`HttpServerState`",
        "text": "**Import:** `import type { HttpServerState } from \"@rovixjs/http\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `HttpServerAdapter` · `HttpServerStateError`"
      },
      {
        "id": "httpserverstateerror",
        "title": "`HttpServerStateError`",
        "text": "**Import:** `import { HttpServerStateError } from \"@rovixjs/http\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `HttpAdapterError` · `HttpServerState`"
      },
      {
        "id": "internalservererror",
        "title": "`InternalServerError`",
        "text": "**Import:** `import { InternalServerError } from \"@rovixjs/http\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `HttpError` · `createHttpErrorHandler`"
      },
      {
        "id": "isjsonmediatype",
        "title": "`isJsonMediaType`",
        "text": "**Import:** `import { isJsonMediaType } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `parseMediaType` · `readJsonBody` · `parseRequestBody`"
      },
      {
        "id": "ismultipartmediatype",
        "title": "`isMultipartMediaType`",
        "text": "**Import:** `import { isMultipartMediaType } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `parseMediaType` · `readMultipartBody` · `parseRequestBody`"
      },
      {
        "id": "istextmediatype",
        "title": "`isTextMediaType`",
        "text": "**Import:** `import { isTextMediaType } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `parseMediaType` · `readTextBody` · `parseRequestBody`"
      },
      {
        "id": "isurlencodedmediatype",
        "title": "`isUrlEncodedMediaType`",
        "text": "**Import:** `import { isUrlEncodedMediaType } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `parseMediaType` · `readUrlEncodedBody` · `parseRequestBody`"
      },
      {
        "id": "json",
        "title": "`json`",
        "text": "**Import:** `import { json } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `jsonResponse` · `HttpResponse`"
      },
      {
        "id": "jsonbodyoptions",
        "title": "`JsonBodyOptions`",
        "text": "**Import:** `import type { JsonBodyOptions } from \"@rovixjs/http\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `readJsonBody` · `BodyReaderOptions`"
      },
      {
        "id": "jsonresponse",
        "title": "`jsonResponse`",
        "text": "**Import:** `import { jsonResponse } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `HttpResponse` · `json` · `HttpResponseError`"
      },
      {
        "id": "methodnotallowederror",
        "title": "`MethodNotAllowedError`",
        "text": "**Import:** `import { MethodNotAllowedError } from \"@rovixjs/http\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `HttpError` · `HttpErrorOptions`"
      },
      {
        "id": "middlewarecontinuationerror",
        "title": "`MiddlewareContinuationError`",
        "text": "**Import:** `import { MiddlewareContinuationError } from \"@rovixjs/http\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `MiddlewareContinuationFailure` · `composeMiddleware` · `MiddlewareNext`"
      },
      {
        "id": "middlewarecontinuationfailure",
        "title": "`MiddlewareContinuationFailure`",
        "text": "**Import:** `import type { MiddlewareContinuationFailure } from \"@rovixjs/http\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `MiddlewareContinuationError` · `composeMiddleware`"
      },
      {
        "id": "middlewarenext",
        "title": "`MiddlewareNext`",
        "text": "**Import:** `import type { MiddlewareNext } from \"@rovixjs/http\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `HttpMiddleware` · `composeMiddleware` · `MiddlewareContinuationError`"
      },
      {
        "id": "multipartbodyoptions",
        "title": "`MultipartBodyOptions`",
        "text": "**Import:** `import type { MultipartBodyOptions } from \"@rovixjs/http\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `readMultipartBody` · `MultipartOptions` · `BodyReaderOptions`"
      },
      {
        "id": "multipartdata",
        "title": "`MultipartData`",
        "text": "**Import:** `import type { MultipartData } from \"@rovixjs/http\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `MultipartFile` · `parseMultipartBuffer` · `readMultipartBody`"
      },
      {
        "id": "multipartfile",
        "title": "`MultipartFile`",
        "text": "**Import:** `import type { MultipartFile } from \"@rovixjs/http\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `MultipartData` · `parseMultipartBuffer` · `sanitizeFilename`"
      },
      {
        "id": "multipartoptions",
        "title": "`MultipartOptions`",
        "text": "**Import:** `import type { MultipartOptions } from \"@rovixjs/http\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `MultipartBodyOptions` · `parseMultipartBuffer` · `readMultipartBody`"
      },
      {
        "id": "notfounderror",
        "title": "`NotFoundError`",
        "text": "**Import:** `import { NotFoundError } from \"@rovixjs/http\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `HttpError` · `HttpErrorOptions`"
      },
      {
        "id": "parsebodyoptions",
        "title": "`ParseBodyOptions`",
        "text": "**Import:** `import type { ParseBodyOptions } from \"@rovixjs/http\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `parseRequestBody` · `BodyParserOptions`"
      },
      {
        "id": "parsedmediatype",
        "title": "`ParsedMediaType`",
        "text": "**Import:** `import type { ParsedMediaType } from \"@rovixjs/http\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `parseMediaType`"
      },
      {
        "id": "parsemediatype",
        "title": "`parseMediaType`",
        "text": "**Import:** `import { parseMediaType } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `ParsedMediaType` · `isJsonMediaType` · `isUrlEncodedMediaType` · `isTextMediaType` · `isMultipartMediaType`"
      },
      {
        "id": "parsemultipartbuffer",
        "title": "`parseMultipartBuffer`",
        "text": "**Import:** `import { parseMultipartBuffer } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `readMultipartBody` · `validateMultipartBoundary` · `sanitizeFilename` · `MultipartData`"
      },
      {
        "id": "parsequerystring",
        "title": "`parseQueryString`",
        "text": "**Import:** `import { parseQueryString } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `DefaultHandlerContext` · `RouteContext`"
      },
      {
        "id": "parserequestbody",
        "title": "`parseRequestBody`",
        "text": "**Import:** `import { parseRequestBody } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `ParseBodyOptions` · `createBodyParserMiddleware` · `readJsonBody` · `readUrlEncodedBody` · `readTextBody` · `readMultipartBody`"
      },
      {
        "id": "payloadtoolargeerror",
        "title": "`PayloadTooLargeError`",
        "text": "**Import:** `import { PayloadTooLargeError } from \"@rovixjs/http\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `HttpError` · `readBodyBuffer` · `parseMultipartBuffer`"
      },
      {
        "id": "problemdetails",
        "title": "`ProblemDetails`",
        "text": "**Import:** `import type { ProblemDetails } from \"@rovixjs/http\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createHttpErrorHandler` · `CreateHttpErrorHandlerOptions`"
      },
      {
        "id": "readbodybuffer",
        "title": "`readBodyBuffer`",
        "text": "**Import:** `import { readBodyBuffer } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `DEFAULT_MAX_BODY_BYTES` · `readTextBody` · `PayloadTooLargeError` · `RequestTimeoutError`"
      },
      {
        "id": "readjsonbody",
        "title": "`readJsonBody`",
        "text": "**Import:** `import { readJsonBody } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `JsonBodyOptions` · `isJsonMediaType` · `readTextBody`"
      },
      {
        "id": "readmultipartbody",
        "title": "`readMultipartBody`",
        "text": "**Import:** `import { readMultipartBody } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `MultipartBodyOptions` · `parseMultipartBuffer` · `validateMultipartBoundary` · `DEFAULT_MAX_MULTIPART_BYTES`"
      },
      {
        "id": "readtextbody",
        "title": "`readTextBody`",
        "text": "**Import:** `import { readTextBody } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `readBodyBuffer` · `TextBodyOptions` · `parseMediaType`"
      },
      {
        "id": "readurlencodedbody",
        "title": "`readUrlEncodedBody`",
        "text": "**Import:** `import { readUrlEncodedBody } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `UrlEncodedBodyOptions` · `readTextBody` · `setCachedBody`"
      },
      {
        "id": "redirect",
        "title": "`redirect`",
        "text": "**Import:** `import { redirect } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `redirectResponse` · `HttpResponse`"
      },
      {
        "id": "redirectresponse",
        "title": "`redirectResponse`",
        "text": "**Import:** `import { redirectResponse } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `HttpResponse` · `redirect` · `HttpResponseError`"
      },
      {
        "id": "requesttimeouterror",
        "title": "`RequestTimeoutError`",
        "text": "**Import:** `import { RequestTimeoutError } from \"@rovixjs/http\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `HttpError` · `readBodyBuffer`"
      },
      {
        "id": "resolvehttpserverconfiguration",
        "title": "`resolveHttpServerConfiguration`",
        "text": "**Import:** `import { resolveHttpServerConfiguration } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `defaultHttpServerConfiguration` · `HttpServerConfiguration` · `HttpServerConfigurationError`"
      },
      {
        "id": "sanitizefilename",
        "title": "`sanitizeFilename`",
        "text": "**Import:** `import { sanitizeFilename } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `MultipartFile` · `parseMultipartBuffer`"
      },
      {
        "id": "serviceunavailableerror",
        "title": "`ServiceUnavailableError`",
        "text": "**Import:** `import { ServiceUnavailableError } from \"@rovixjs/http\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `HttpError` · `createHttpErrorHandler`"
      },
      {
        "id": "setcachedbody",
        "title": "`setCachedBody`",
        "text": "**Import:** `import { setCachedBody } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `getCachedBody` · `DefaultHandlerContext`"
      },
      {
        "id": "text",
        "title": "`text`",
        "text": "**Import:** `import { text } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `textResponse` · `HttpResponse`"
      },
      {
        "id": "textbodyoptions",
        "title": "`TextBodyOptions`",
        "text": "**Import:** `import type { TextBodyOptions } from \"@rovixjs/http\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `readTextBody` · `BodyReaderOptions`"
      },
      {
        "id": "textresponse",
        "title": "`textResponse`",
        "text": "**Import:** `import { textResponse } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `HttpResponse` · `text` · `HttpResponseError`"
      },
      {
        "id": "toomanyrequestserror",
        "title": "`TooManyRequestsError`",
        "text": "**Import:** `import { TooManyRequestsError } from \"@rovixjs/http\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `HttpError` · `HttpErrorOptions`"
      },
      {
        "id": "unauthorizederror",
        "title": "`UnauthorizedError`",
        "text": "**Import:** `import { UnauthorizedError } from \"@rovixjs/http\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `HttpError` · `HttpErrorOptions`"
      },
      {
        "id": "unprocessableentityerror",
        "title": "`UnprocessableEntityError`",
        "text": "**Import:** `import { UnprocessableEntityError } from \"@rovixjs/http\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `HttpError` · `HttpErrorOptions`"
      },
      {
        "id": "unsupportedmediatypeerror",
        "title": "`UnsupportedMediaTypeError`",
        "text": "**Import:** `import { UnsupportedMediaTypeError } from \"@rovixjs/http\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `HttpError` · `parseRequestBody` · `readJsonBody` · `readMultipartBody`"
      },
      {
        "id": "urlencodedbodyoptions",
        "title": "`UrlEncodedBodyOptions`",
        "text": "**Import:** `import type { UrlEncodedBodyOptions } from \"@rovixjs/http\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `readUrlEncodedBody` · `BodyReaderOptions`"
      },
      {
        "id": "validatemultipartboundary",
        "title": "`validateMultipartBoundary`",
        "text": "**Import:** `import { validateMultipartBoundary } from \"@rovixjs/http\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `readMultipartBody` · `parseMultipartBuffer`"
      },
      {
        "id": "@rovixjsrouter",
        "title": "`@rovixjs/router`",
        "text": "Radix-trie HTTP router, controller registration, route groups, parameters, and RouteContext helpers. Total AST-verified exports: **69** (**34** canonical, **35** re-exports)."
      },
      {
        "text": "**Re-exports from Upstream Packages (35):** `@rovixjs/router` convenience-exports these symbols directly from their canonical packages above so callers can import from a single entry point without duplicating API definit"
      },
      {
        "id": "classconstructor",
        "title": "`ClassConstructor`",
        "text": "**Import:** `import type { ClassConstructor } from \"@rovixjs/router\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `registerController` · `defineController` · `ControllerOptions`"
      },
      {
        "id": "controllerdefinitionbrand",
        "title": "`CONTROLLER_DEFINITION_BRAND`",
        "text": "**Import:** `import { CONTROLLER_DEFINITION_BRAND } from \"@rovixjs/router\";` • **Kind:** `const` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `ControllerDefinition` · `defineController` · `registerController`"
      },
      {
        "id": "controlleractiondefinition",
        "title": "`ControllerActionDefinition`",
        "text": "**Import:** `import type { ControllerActionDefinition } from \"@rovixjs/router\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `ControllerActionMap` · `ControllerActionOptions`"
      },
      {
        "id": "controlleractionmap",
        "title": "`ControllerActionMap`",
        "text": "**Import:** `import type { ControllerActionMap } from \"@rovixjs/router\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `ControllerActionDefinition` · `ControllerOptions` · `defineController`"
      },
      {
        "id": "controlleractionoptions",
        "title": "`ControllerActionOptions`",
        "text": "**Import:** `import type { ControllerActionOptions } from \"@rovixjs/router\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `ControllerActionDefinition` · `ControllerActionMap` · `registerController`"
      },
      {
        "id": "controllerdefinition",
        "title": "`ControllerDefinition`",
        "text": "**Import:** `import type { ControllerDefinition } from \"@rovixjs/router\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `CONTROLLER_DEFINITION_BRAND` · `defineController` · `registerController`"
      },
      {
        "id": "controlleroptions",
        "title": "`ControllerOptions`",
        "text": "**Import:** `import type { ControllerOptions } from \"@rovixjs/router\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `registerController` · `ControllerActionMap` · `RouteRegistry`"
      },
      {
        "id": "createrouter",
        "title": "`createRouter`",
        "text": "**Import:** `import { createRouter } from \"@rovixjs/router\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `HttpRouter` · `RouterOptions` · `RouteRegistry` · `DefaultHandlerContext` · `RouteConflictError`"
      },
      {
        "id": "defaulthandlercontext",
        "title": "`DefaultHandlerContext`",
        "text": "**Import:** `import { DefaultHandlerContext } from \"@rovixjs/router\";` • **Kind:** `class` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `RouteContext` · `HandlerContext` · `createRouter`"
      },
      {
        "id": "definecontroller",
        "title": "`defineController`",
        "text": "**Import:** `import { defineController } from \"@rovixjs/router\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `ControllerDefinition` · `CONTROLLER_DEFINITION_BRAND` · `registerController`"
      },
      {
        "id": "extractparamnames",
        "title": "`ExtractParamNames`",
        "text": "**Import:** `import type { ExtractParamNames } from \"@rovixjs/router\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `ExtractRouteParams`"
      },
      {
        "id": "extractrouteparams",
        "title": "`ExtractRouteParams`",
        "text": "**Import:** `import type { ExtractRouteParams } from \"@rovixjs/router\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `ExtractParamNames` · `RouteParameters` · `RouteRegistry`"
      },
      {
        "id": "handlercontext",
        "title": "`HandlerContext`",
        "text": "**Import:** `import type { HandlerContext } from \"@rovixjs/router\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `RouteContext` · `RouteHandler` · `RouteMiddleware`"
      },
      {
        "id": "httprouter",
        "title": "`HttpRouter`",
        "text": "**Import:** `import type { HttpRouter } from \"@rovixjs/router\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createRouter` · `RouteMatch` · `RouteInfo`"
      },
      {
        "id": "registercontroller",
        "title": "`registerController`",
        "text": "**Import:** `import { registerController } from \"@rovixjs/router\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `defineController` · `ControllerDefinition` · `ControllerOptions` · `RouteDefinitionError`"
      },
      {
        "id": "routeconflicterror",
        "title": "`RouteConflictError`",
        "text": "**Import:** `import { RouteConflictError } from \"@rovixjs/router\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `RouterError` · `createRouter`"
      },
      {
        "id": "routecontext",
        "title": "`RouteContext`",
        "text": "**Import:** `import type { RouteContext } from \"@rovixjs/router\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `HandlerContext` · `DefaultHandlerContext` · `RouteHandler` · `RouteMiddleware`"
      },
      {
        "id": "routedefinitionerror",
        "title": "`RouteDefinitionError`",
        "text": "**Import:** `import { RouteDefinitionError } from \"@rovixjs/router\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `RouterError` · `createRouter` · `registerController`"
      },
      {
        "id": "routegroupoptions",
        "title": "`RouteGroupOptions`",
        "text": "**Import:** `import type { RouteGroupOptions } from \"@rovixjs/router\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `RouteRegistry` · `RouteMiddleware`"
      },
      {
        "id": "routehandler",
        "title": "`RouteHandler`",
        "text": "**Import:** `import type { RouteHandler } from \"@rovixjs/router\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `HandlerContext` · `RouteMiddleware` · `RouteRegistry`"
      },
      {
        "id": "routeinfo",
        "title": "`RouteInfo`",
        "text": "**Import:** `import type { RouteInfo } from \"@rovixjs/router\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `RouteMetadata` · `RouteMatch` · `HttpRouter`"
      },
      {
        "id": "routematch",
        "title": "`RouteMatch`",
        "text": "**Import:** `import type { RouteMatch } from \"@rovixjs/router\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `HttpRouter` · `RouteInfo` · `RouteParameters`"
      },
      {
        "id": "routemetadata",
        "title": "`RouteMetadata`",
        "text": "**Import:** `import type { RouteMetadata } from \"@rovixjs/router\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `RouteInfo` · `RouteRegistrationOptions`"
      },
      {
        "id": "routemethodnotallowedhandler",
        "title": "`RouteMethodNotAllowedHandler`",
        "text": "**Import:** `import type { RouteMethodNotAllowedHandler } from \"@rovixjs/router\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `RouterOptions` · `createRouter`"
      },
      {
        "id": "routemiddleware",
        "title": "`RouteMiddleware`",
        "text": "**Import:** `import type { RouteMiddleware } from \"@rovixjs/router\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `HttpMiddleware` · `HandlerContext` · `RouteRegistry`"
      },
      {
        "id": "routeparameters",
        "title": "`RouteParameters`",
        "text": "**Import:** `import type { RouteParameters } from \"@rovixjs/router\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `RouteParameterValue` · `ExtractRouteParams` · `RouteMatch`"
      },
      {
        "id": "routeparametervalue",
        "title": "`RouteParameterValue`",
        "text": "**Import:** `import type { RouteParameterValue } from \"@rovixjs/router\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `RouteParameters` · `ExtractRouteParams`"
      },
      {
        "id": "routeregistrationoptions",
        "title": "`RouteRegistrationOptions`",
        "text": "**Import:** `import type { RouteRegistrationOptions } from \"@rovixjs/router\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `RouteRegistry` · `RouteMetadata` · `RouteMiddleware`"
      },
      {
        "id": "routeregistry",
        "title": "`RouteRegistry`",
        "text": "**Import:** `import type { RouteRegistry } from \"@rovixjs/router\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createRouter` · `RouteGroupOptions` · `RouteRegistrationOptions`"
      },
      {
        "id": "routerequesttargeterror",
        "title": "`RouteRequestTargetError`",
        "text": "**Import:** `import { RouteRequestTargetError } from \"@rovixjs/router\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `RouterError` · `createRouter`"
      },
      {
        "id": "routererror",
        "title": "`RouterError`",
        "text": "**Import:** `import { RouterError } from \"@rovixjs/router\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `RouteDefinitionError` · `RouteConflictError` · `RouteRequestTargetError`"
      },
      {
        "id": "routeroptions",
        "title": "`RouterOptions`",
        "text": "**Import:** `import type { RouterOptions } from \"@rovixjs/router\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createRouter` · `RouteMethodNotAllowedHandler`"
      },
      {
        "id": "standardhttpmethods",
        "title": "`STANDARD_HTTP_METHODS`",
        "text": "**Import:** `import { STANDARD_HTTP_METHODS } from \"@rovixjs/router\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `StandardHttpMethod` · `RouteRegistry`"
      },
      {
        "id": "standardhttpmethod",
        "title": "`StandardHttpMethod`",
        "text": "**Import:** `import type { StandardHttpMethod } from \"@rovixjs/router\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `STANDARD_HTTP_METHODS`"
      },
      {
        "id": "@rovixjsnode",
        "title": "`@rovixjs/node`",
        "text": "Native Node.js HTTP server adapter and unified createNodeHttpApplication runtime. Total AST-verified exports: **104** (**11** canonical, **93** re-exports)."
      },
      {
        "text": "**Re-exports from Upstream Packages (93):** `@rovixjs/node` convenience-exports these symbols directly from their canonical packages above so callers can import from a single entry point without duplicating API definitio"
      },
      {
        "id": "createapplication",
        "title": "`createApplication`",
        "text": "**Import:** `import { createApplication } from \"@rovixjs/node\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `createNodeHttpApplication` · `NodeHttpApplication` · `NodeHttpApplicationOptions`"
      },
      {
        "id": "createnodehttpapplication",
        "title": "`createNodeHttpApplication`",
        "text": "**Import:** `import { createNodeHttpApplication } from \"@rovixjs/node\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `createApplication` · `NodeHttpApplication` · `NodeHttpApplicationOptions` · `createNodeHttpServer` · `createRouter`"
      },
      {
        "id": "createnodehttpserver",
        "title": "`createNodeHttpServer`",
        "text": "**Import:** `import { createNodeHttpServer } from \"@rovixjs/node\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `NodeHttpServerAdapter` · `NodeHttpServerOptions` · `HttpResponseError` · `HttpServerStartupError` · `HttpServerShutdownError`"
      },
      {
        "id": "nodehttpapplication",
        "title": "`NodeHttpApplication`",
        "text": "**Import:** `import type { NodeHttpApplication } from \"@rovixjs/node\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createNodeHttpApplication` · `createApplication` · `NodeHttpServerAdapter`"
      },
      {
        "id": "nodehttpapplicationhttpoptions",
        "title": "`NodeHttpApplicationHttpOptions`",
        "text": "**Import:** `import type { NodeHttpApplicationHttpOptions } from \"@rovixjs/node\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `NodeHttpApplicationOptions` · `NodeHttpServerOptions`"
      },
      {
        "id": "nodehttpapplicationoptions",
        "title": "`NodeHttpApplicationOptions`",
        "text": "**Import:** `import type { NodeHttpApplicationOptions } from \"@rovixjs/node\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createNodeHttpApplication` · `createApplication` · `NodeHttpApplication`"
      },
      {
        "id": "nodehttperrorhandler",
        "title": "`NodeHttpErrorHandler`",
        "text": "**Import:** `import type { NodeHttpErrorHandler } from \"@rovixjs/node\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `HttpErrorHandler` · `NodeHttpRequest` · `createHttpErrorHandler`"
      },
      {
        "id": "nodehttphandler",
        "title": "`NodeHttpHandler`",
        "text": "**Import:** `import type { NodeHttpHandler } from \"@rovixjs/node\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `HttpHandler` · `NodeHttpRequest` · `NodeHttpServerOptions`"
      },
      {
        "id": "nodehttprequest",
        "title": "`NodeHttpRequest`",
        "text": "**Import:** `import type { NodeHttpRequest } from \"@rovixjs/node\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `HttpRequest` · `NodeHttpHandler` · `createNodeHttpServer`"
      },
      {
        "id": "nodehttpserveradapter",
        "title": "`NodeHttpServerAdapter`",
        "text": "**Import:** `import type { NodeHttpServerAdapter } from \"@rovixjs/node\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `HttpServerAdapter` · `createNodeHttpServer` · `NodeHttpApplication`"
      },
      {
        "id": "nodehttpserveroptions",
        "title": "`NodeHttpServerOptions`",
        "text": "**Import:** `import type { NodeHttpServerOptions } from \"@rovixjs/node\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createNodeHttpServer` · `NodeHttpHandler` · `NodeHttpErrorHandler`"
      }
    ]
  },
  {
    "slug": "api-validation-security",
    "title": "API Reference — Validation & Security",
    "section": "API Reference",
    "description": "Complete AST-verified symbol reference for @rovixjs-internal/validation and @rovixjs-internal/security (48 exports).",
    "keywords": [
      "api",
      "validation",
      "security",
      "createValidationMiddleware",
      "securityPreset",
      "rateLimit"
    ],
    "symbols": [
      "@rovixjs/validation",
      "@rovixjs/security",
      "compilevalidator",
      "[compilevalidator](#compilevalidator)",
      "createvalidationmiddleware",
      "getvalidateddata",
      "[getvalidateddata](#getvalidateddata)",
      "isstandardschema",
      "[isstandardschema](#isstandardschema)",
      "requestvalidationoptions",
      "schemavalidator",
      "[schemavalidator](#schemavalidator)",
      "standardschemav1",
      "[standardschemav1](#standardschemav1)",
      "standardschemav1issue",
      "[standardschemav1issue](#standardschemav1issue)",
      "standardschemav1result",
      "validatedcontext",
      "[validatedcontext](#validatedcontext)",
      "validatedrequestdata",
      "[validatedrequestdata](#validatedrequestdata)",
      "validaterequest",
      "[validaterequest](#validaterequest)",
      "validationerror",
      "[validationerror](#validationerror)",
      "validationissue",
      "[validationissue](#validationissue)",
      "validationresult",
      "[validationresult](#validationresult)",
      "validationschema",
      "[validationschema](#validationschema)",
      "validatorfunction",
      "[validatorfunction](#validatorfunction)",
      "import { compilevalidator } from \"@rovixjs/validation\";",
      "function",
      "validator",
      "options",
      "import { getvalidateddata } from \"@rovixjs/validation\";",
      "context",
      "import { isstandardschema } from \"@rovixjs/validation\";",
      "value",
      "interface",
      "body",
      "getbody",
      "headers",
      "params",
      "query",
      "import type { schemavalidator } from \"@rovixjs/validation\";",
      "type",
      "import type { standardschemav1 } from \"@rovixjs/validation\";",
      "\"~standard\"",
      "message",
      "path",
      "import type { validatedcontext } from \"@rovixjs/validation\";",
      "import type { validatedrequestdata } from \"@rovixjs/validation\";",
      "import { validaterequest } from \"@rovixjs/validation\";",
      "import { validationerror } from \"@rovixjs/validation\";",
      "class",
      "issues",
      "import type { validationissue } from \"@rovixjs/validation\";",
      "code",
      "import type { validationresult } from \"@rovixjs/validation\";",
      "import type { validationschema } from \"@rovixjs/validation\";",
      "validate",
      "import type { validatorfunction } from \"@rovixjs/validation\";",
      "compileproxytrust",
      "[compileproxytrust](#compileproxytrust)",
      "compilesecurityheaders",
      "contentsecuritypolicyoptions",
      "cors",
      "[cors](#cors)",
      "corsoptions",
      "[corsoptions](#corsoptions)",
      "corsorigin",
      "[corsorigin](#corsorigin)",
      "csrf",
      "[csrf](#csrf)",
      "csrfcookieoptions",
      "[csrfcookieoptions](#csrfcookieoptions)",
      "csrfoptions",
      "[csrfoptions](#csrfoptions)",
      "defaultmaxbodybytes",
      "[defaultmaxbodybytes](#defaultmaxbodybytes)",
      "defaultsecurityheaders",
      "generatecsrftoken",
      "[generatecsrftoken](#generatecsrftoken)",
      "memoryratelimitstore",
      "[memoryratelimitstore](#memoryratelimitstore)",
      "proxytrustconfig",
      "[proxytrustconfig](#proxytrustconfig)",
      "proxytrustoptions",
      "[proxytrustoptions](#proxytrustoptions)",
      "ratelimit",
      "[ratelimit](#ratelimit)",
      "ratelimitoptions",
      "[ratelimitoptions](#ratelimitoptions)",
      "ratelimitresult",
      "[ratelimitresult](#ratelimitresult)",
      "ratelimitstore",
      "[ratelimitstore](#ratelimitstore)",
      "readbody",
      "[readbody](#readbody)",
      "readbodyoptions",
      "[readbodyoptions](#readbodyoptions)",
      "readjsonbody",
      "[readjsonbody](#readjsonbody)",
      "readtextbody",
      "[readtextbody](#readtextbody)",
      "requesttimeout",
      "[requesttimeout](#requesttimeout)",
      "resolveclientip",
      "[resolveclientip](#resolveclientip)",
      "resolveclientprotocol",
      "[resolveclientprotocol](#resolveclientprotocol)",
      "securityheaders",
      "[securityheaders](#securityheaders)",
      "securityheadersoptions",
      "securitypreset",
      "[securitypreset](#securitypreset)",
      "securitypresetoptions",
      "[securitypresetoptions](#securitypresetoptions)",
      "stricttransportsecurityoptions",
      "import { compileproxytrust } from \"@rovixjs/security\";",
      "config",
      "import { compilesecurityheaders } from \"@rovixjs/security\";",
      "directives",
      "reportonly",
      "import { cors } from \"@rovixjs/security\";",
      "import type { corsoptions } from \"@rovixjs/security\";",
      "allowedheaders",
      "credentials",
      "exposedheaders",
      "maxage",
      "methods",
      "origin",
      "import type { corsorigin } from \"@rovixjs/security\";",
      "import { csrf } from \"@rovixjs/security\";",
      "import type { csrfcookieoptions } from \"@rovixjs/security\";",
      "domain",
      "httponly",
      "name",
      "samesite",
      "secure",
      "import type { csrfoptions } from \"@rovixjs/security\";",
      "cookie",
      "gettoken",
      "ignoredmethods",
      "import { defaultmaxbodybytes } from \"@rovixjs/security\";",
      "const",
      "import { defaultsecurityheaders } from \"@rovixjs/security\";",
      "import { generatecsrftoken } from \"@rovixjs/security\";",
      "import { memoryratelimitstore } from \"@rovixjs/security\";",
      "cleanupintervalms",
      "increment",
      "reset",
      "dispose",
      "import type { proxytrustconfig } from \"@rovixjs/security\";",
      "import type { proxytrustoptions } from \"@rovixjs/security\";",
      "trustproxy",
      "import { ratelimit } from \"@rovixjs/security\";",
      "import type { ratelimitoptions } from \"@rovixjs/security\";",
      "keygenerator",
      "maxrequests",
      "skip",
      "store",
      "windowms",
      "import type { ratelimitresult } from \"@rovixjs/security\";",
      "islimited",
      "limit",
      "remaining",
      "resetms",
      "import type { ratelimitstore } from \"@rovixjs/security\";",
      "import { readbody } from \"@rovixjs/security\";",
      "request",
      "import type { readbodyoptions } from \"@rovixjs/security\";",
      "maxbytes",
      "import { readjsonbody } from \"@rovixjs/security\";",
      "import { readtextbody } from \"@rovixjs/security\";",
      "import { requesttimeout } from \"@rovixjs/security\";",
      "timeoutms",
      "import { resolveclientip } from \"@rovixjs/security\";",
      "trustconfig",
      "import { resolveclientprotocol } from \"@rovixjs/security\";",
      "import { securityheaders } from \"@rovixjs/security\";",
      "import type { securityheadersoptions } from \"@rovixjs/security\";",
      "contentsecuritypolicy",
      "crossoriginembedderpolicy",
      "crossoriginopenerpolicy",
      "crossoriginresourcepolicy",
      "dnsprefetchcontrol",
      "downloadoptions",
      "frameoptions",
      "originagentcluster",
      "permittedcrossdomainpolicies",
      "referrerpolicy",
      "stricttransportsecurity",
      "xcontenttypeoptions",
      "import { securitypreset } from \"@rovixjs/security\";",
      "import type { securitypresetoptions } from \"@rovixjs/security\";",
      "includesubdomains",
      "preload"
    ],
    "sections": [
      {
        "id": "packages-covered",
        "title": "Packages Covered"
      },
      {
        "id": "@rovixjsvalidation",
        "title": "`@rovixjs/validation`",
        "text": "Standard Schema v1 compiler, validation middleware, getValidatedData, and ValidationError. Total AST-verified exports: **17** (**17** canonical, **0** re-exports)."
      },
      {
        "id": "compilevalidator",
        "title": "`compileValidator`",
        "text": "**Import:** `import { compileValidator } from \"@rovixjs/validation\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `SchemaValidator` · `ValidationResult` · `isStandardSchema` · `validateRequest` · `createValidationMiddleware`"
      },
      {
        "id": "createvalidationmiddleware",
        "title": "`createValidationMiddleware`",
        "text": "**Import:** `import { createValidationMiddleware } from \"@rovixjs/validation\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `RequestValidationOptions` · `ValidatedRequestData` · `ValidatedContext` · `getValidatedData` · `ValidationError`"
      },
      {
        "id": "getvalidateddata",
        "title": "`getValidatedData`",
        "text": "**Import:** `import { getValidatedData } from \"@rovixjs/validation\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `createValidationMiddleware` · `ValidatedRequestData` · `ValidatedContext`"
      },
      {
        "id": "isstandardschema",
        "title": "`isStandardSchema`",
        "text": "**Import:** `import { isStandardSchema } from \"@rovixjs/validation\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `StandardSchemaV1` · `compileValidator`"
      },
      {
        "id": "requestvalidationoptions",
        "title": "`RequestValidationOptions`",
        "text": "**Import:** `import type { RequestValidationOptions } from \"@rovixjs/validation\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createValidationMiddleware` · `SchemaValidator` · `ValidatedRequestData`"
      },
      {
        "id": "schemavalidator",
        "title": "`SchemaValidator`",
        "text": "**Import:** `import type { SchemaValidator } from \"@rovixjs/validation\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `compileValidator` · `StandardSchemaV1` · `ValidationSchema` · `ValidatorFunction`"
      },
      {
        "id": "standardschemav1",
        "title": "`StandardSchemaV1`",
        "text": "**Import:** `import type { StandardSchemaV1 } from \"@rovixjs/validation\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `isStandardSchema` · `StandardSchemaV1Result` · `StandardSchemaV1Issue` · `SchemaValidator`"
      },
      {
        "id": "standardschemav1issue",
        "title": "`StandardSchemaV1Issue`",
        "text": "**Import:** `import type { StandardSchemaV1Issue } from \"@rovixjs/validation\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `StandardSchemaV1Result` · `StandardSchemaV1` · `ValidationIssue`"
      },
      {
        "id": "standardschemav1result",
        "title": "`StandardSchemaV1Result`",
        "text": "**Import:** `import type { StandardSchemaV1Result } from \"@rovixjs/validation\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `StandardSchemaV1` · `StandardSchemaV1Issue` · `ValidationResult`"
      },
      {
        "id": "validatedcontext",
        "title": "`ValidatedContext`",
        "text": "**Import:** `import type { ValidatedContext } from \"@rovixjs/validation\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `createValidationMiddleware` · `getValidatedData` · `ValidatedRequestData`"
      },
      {
        "id": "validatedrequestdata",
        "title": "`ValidatedRequestData`",
        "text": "**Import:** `import type { ValidatedRequestData } from \"@rovixjs/validation\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createValidationMiddleware` · `getValidatedData` · `RequestValidationOptions`"
      },
      {
        "id": "validaterequest",
        "title": "`validateRequest`",
        "text": "**Import:** `import { validateRequest } from \"@rovixjs/validation\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `compileValidator` · `SchemaValidator` · `ValidationError`"
      },
      {
        "id": "validationerror",
        "title": "`ValidationError`",
        "text": "**Import:** `import { ValidationError } from \"@rovixjs/validation\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `ValidationIssue` · `createValidationMiddleware` · `validateRequest`"
      },
      {
        "id": "validationissue",
        "title": "`ValidationIssue`",
        "text": "**Import:** `import type { ValidationIssue } from \"@rovixjs/validation\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `ValidationResult` · `ValidationError` · `StandardSchemaV1Issue`"
      },
      {
        "id": "validationresult",
        "title": "`ValidationResult`",
        "text": "**Import:** `import type { ValidationResult } from \"@rovixjs/validation\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `ValidationIssue` · `ValidationSchema` · `compileValidator`"
      },
      {
        "id": "validationschema",
        "title": "`ValidationSchema`",
        "text": "**Import:** `import type { ValidationSchema } from \"@rovixjs/validation\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `SchemaValidator` · `ValidationResult` · `compileValidator`"
      },
      {
        "id": "validatorfunction",
        "title": "`ValidatorFunction`",
        "text": "**Import:** `import type { ValidatorFunction } from \"@rovixjs/validation\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `SchemaValidator` · `compileValidator`"
      },
      {
        "id": "@rovixjssecurity",
        "title": "`@rovixjs/security`",
        "text": "Defense-in-depth securityPreset, CSP/HSTS headers, CORS, CSRF, rate limiting, and proxy trust utilities. Total AST-verified exports: **31** (**31** canonical, **0** re-exports)."
      },
      {
        "id": "compileproxytrust",
        "title": "`compileProxyTrust`",
        "text": "**Import:** `import { compileProxyTrust } from \"@rovixjs/security\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `ProxyTrustConfig` · `ProxyTrustOptions` · `resolveClientIp` · `resolveClientProtocol`"
      },
      {
        "id": "compilesecurityheaders",
        "title": "`compileSecurityHeaders`",
        "text": "**Import:** `import { compileSecurityHeaders } from \"@rovixjs/security\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `SecurityHeadersOptions` · `defaultSecurityHeaders` · `securityHeaders`"
      },
      {
        "id": "contentsecuritypolicyoptions",
        "title": "`ContentSecurityPolicyOptions`",
        "text": "**Import:** `import type { ContentSecurityPolicyOptions } from \"@rovixjs/security\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `SecurityHeadersOptions` · `compileSecurityHeaders`"
      },
      {
        "id": "cors",
        "title": "`cors`",
        "text": "**Import:** `import { cors } from \"@rovixjs/security\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `CorsOptions` · `CorsOrigin` · `securityPreset`"
      },
      {
        "id": "corsoptions",
        "title": "`CorsOptions`",
        "text": "**Import:** `import type { CorsOptions } from \"@rovixjs/security\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `cors` · `CorsOrigin` · `SecurityPresetOptions`"
      },
      {
        "id": "corsorigin",
        "title": "`CorsOrigin`",
        "text": "**Import:** `import type { CorsOrigin } from \"@rovixjs/security\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `cors` · `CorsOptions`"
      },
      {
        "id": "csrf",
        "title": "`csrf`",
        "text": "**Import:** `import { csrf } from \"@rovixjs/security\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `CsrfOptions` · `CsrfCookieOptions` · `generateCsrfToken`"
      },
      {
        "id": "csrfcookieoptions",
        "title": "`CsrfCookieOptions`",
        "text": "**Import:** `import type { CsrfCookieOptions } from \"@rovixjs/security\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `CsrfOptions` · `csrf`"
      },
      {
        "id": "csrfoptions",
        "title": "`CsrfOptions`",
        "text": "**Import:** `import type { CsrfOptions } from \"@rovixjs/security\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `csrf` · `CsrfCookieOptions` · `generateCsrfToken`"
      },
      {
        "id": "defaultmaxbodybytes",
        "title": "`defaultMaxBodyBytes`",
        "text": "**Import:** `import { defaultMaxBodyBytes } from \"@rovixjs/security\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `ReadBodyOptions` · `readBody` · `readTextBody` · `readJsonBody`"
      },
      {
        "id": "defaultsecurityheaders",
        "title": "`defaultSecurityHeaders`",
        "text": "**Import:** `import { defaultSecurityHeaders } from \"@rovixjs/security\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `compileSecurityHeaders` · `securityHeaders` · `SecurityHeadersOptions`"
      },
      {
        "id": "generatecsrftoken",
        "title": "`generateCsrfToken`",
        "text": "**Import:** `import { generateCsrfToken } from \"@rovixjs/security\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `csrf` · `CsrfOptions`"
      },
      {
        "id": "memoryratelimitstore",
        "title": "`MemoryRateLimitStore`",
        "text": "**Import:** `import { MemoryRateLimitStore } from \"@rovixjs/security\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `RateLimitStore` · `RateLimitResult` · `rateLimit`"
      },
      {
        "id": "proxytrustconfig",
        "title": "`ProxyTrustConfig`",
        "text": "**Import:** `import type { ProxyTrustConfig } from \"@rovixjs/security\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `ProxyTrustOptions` · `compileProxyTrust` · `resolveClientIp` · `resolveClientProtocol`"
      },
      {
        "id": "proxytrustoptions",
        "title": "`ProxyTrustOptions`",
        "text": "**Import:** `import type { ProxyTrustOptions } from \"@rovixjs/security\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `ProxyTrustConfig` · `RateLimitOptions` · `resolveClientIp`"
      },
      {
        "id": "ratelimit",
        "title": "`rateLimit`",
        "text": "**Import:** `import { rateLimit } from \"@rovixjs/security\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `RateLimitOptions` · `RateLimitStore` · `RateLimitResult` · `MemoryRateLimitStore` · `resolveClientIp` · `securityPreset`"
      },
      {
        "id": "ratelimitoptions",
        "title": "`RateLimitOptions`",
        "text": "**Import:** `import type { RateLimitOptions } from \"@rovixjs/security\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `rateLimit` · `RateLimitStore` · `MemoryRateLimitStore` · `ProxyTrustConfig`"
      },
      {
        "id": "ratelimitresult",
        "title": "`RateLimitResult`",
        "text": "**Import:** `import type { RateLimitResult } from \"@rovixjs/security\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `RateLimitStore` · `MemoryRateLimitStore` · `rateLimit`"
      },
      {
        "id": "ratelimitstore",
        "title": "`RateLimitStore`",
        "text": "**Import:** `import type { RateLimitStore } from \"@rovixjs/security\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `MemoryRateLimitStore` · `rateLimit` · `RateLimitResult` · `RateLimitOptions`"
      },
      {
        "id": "readbody",
        "title": "`readBody`",
        "text": "**Import:** `import { readBody } from \"@rovixjs/security\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `ReadBodyOptions` · `defaultMaxBodyBytes` · `readTextBody` · `readJsonBody`"
      },
      {
        "id": "readbodyoptions",
        "title": "`ReadBodyOptions`",
        "text": "**Import:** `import type { ReadBodyOptions } from \"@rovixjs/security\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `defaultMaxBodyBytes` · `readBody` · `readTextBody` · `readJsonBody`"
      },
      {
        "id": "readjsonbody",
        "title": "`readJsonBody`",
        "text": "**Import:** `import { readJsonBody } from \"@rovixjs/security\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `ReadBodyOptions` · `readBody` · `readTextBody` · `defaultMaxBodyBytes`"
      },
      {
        "id": "readtextbody",
        "title": "`readTextBody`",
        "text": "**Import:** `import { readTextBody } from \"@rovixjs/security\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `ReadBodyOptions` · `readBody` · `readJsonBody` · `defaultMaxBodyBytes`"
      },
      {
        "id": "requesttimeout",
        "title": "`requestTimeout`",
        "text": "**Import:** `import { requestTimeout } from \"@rovixjs/security\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `readBody` · `securityPreset`"
      },
      {
        "id": "resolveclientip",
        "title": "`resolveClientIp`",
        "text": "**Import:** `import { resolveClientIp } from \"@rovixjs/security\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `ProxyTrustConfig` · `compileProxyTrust` · `resolveClientProtocol` · `rateLimit`"
      },
      {
        "id": "resolveclientprotocol",
        "title": "`resolveClientProtocol`",
        "text": "**Import:** `import { resolveClientProtocol } from \"@rovixjs/security\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `ProxyTrustConfig` · `resolveClientIp` · `compileProxyTrust`"
      },
      {
        "id": "securityheaders",
        "title": "`securityHeaders`",
        "text": "**Import:** `import { securityHeaders } from \"@rovixjs/security\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `compileSecurityHeaders` · `defaultSecurityHeaders` · `SecurityHeadersOptions` · `securityPreset`"
      },
      {
        "id": "securityheadersoptions",
        "title": "`SecurityHeadersOptions`",
        "text": "**Import:** `import type { SecurityHeadersOptions } from \"@rovixjs/security\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `compileSecurityHeaders` · `securityHeaders` · `ContentSecurityPolicyOptions` · `StrictTransportSecurityOptions`"
      },
      {
        "id": "securitypreset",
        "title": "`securityPreset`",
        "text": "**Import:** `import { securityPreset } from \"@rovixjs/security\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `SecurityPresetOptions` · `securityHeaders` · `cors` · `rateLimit`"
      },
      {
        "id": "securitypresetoptions",
        "title": "`SecurityPresetOptions`",
        "text": "**Import:** `import type { SecurityPresetOptions } from \"@rovixjs/security\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `securityPreset` · `CorsOptions` · `SecurityHeadersOptions` · `RateLimitOptions`"
      },
      {
        "id": "stricttransportsecurityoptions",
        "title": "`StrictTransportSecurityOptions`",
        "text": "**Import:** `import type { StrictTransportSecurityOptions } from \"@rovixjs/security\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `SecurityHeadersOptions` · `compileSecurityHeaders`"
      }
    ]
  },
  {
    "slug": "api-database",
    "title": "API Reference — Database & ORM Adapters",
    "section": "API Reference",
    "description": "Complete AST-verified symbol reference for database, db-drizzle, db-prisma, and db-mongoose (102 exports).",
    "keywords": [
      "api",
      "database",
      "db-drizzle",
      "db-prisma",
      "db-mongoose",
      "DatabaseRegistry"
    ],
    "symbols": [
      "@rovixjs/database",
      "@rovixjs/db-drizzle",
      "@rovixjs/db-prisma",
      "@rovixjs/db-mongoose",
      "aggregatedatabasehealth",
      "cleardatabasetokencache",
      "createdatabaseconnection",
      "createdatabaseconnectionoptions",
      "createdatabasefeature",
      "[createdatabasefeature](#createdatabasefeature)",
      "createdatabasehealthcheck",
      "createdatabasehealthchecker",
      "createdatabaseregistry",
      "createdatabasetoken",
      "[createdatabasetoken](#createdatabasetoken)",
      "createmockdatabaseadapter",
      "createunavailableconnection",
      "createunavailableconnectionoptions",
      "databaseadapter",
      "[databaseadapter](#databaseadapter)",
      "databaseconnection",
      "[databaseconnection](#databaseconnection)",
      "databaseconnectionerror",
      "databaseconnectionoptions",
      "databasedisposalerror",
      "[databasedisposalerror](#databasedisposalerror)",
      "databaseduplicateconnectionerror",
      "databaseerror",
      "[databaseerror](#databaseerror)",
      "databaseerroroptions",
      "[databaseerroroptions](#databaseerroroptions)",
      "databasefeatureoptions",
      "databasehealthcheck",
      "[databasehealthcheck](#databasehealthcheck)",
      "databasehealthchecker",
      "[databasehealthchecker](#databasehealthchecker)",
      "databasehealthstatus",
      "[databasehealthstatus](#databasehealthstatus)",
      "databasehealthstatustype",
      "databaseinitializationerror",
      "databasekind",
      "[databasekind](#databasekind)",
      "databaselifecyclestate",
      "databasenotfounderror",
      "[databasenotfounderror](#databasenotfounderror)",
      "databaseregistration",
      "[databaseregistration](#databaseregistration)",
      "databaseregistry",
      "[databaseregistry](#databaseregistry)",
      "databasetransactional",
      "[databasetransactional](#databasetransactional)",
      "databasetransactioncontext",
      "definedatabasefeature",
      "[definedatabasefeature](#definedatabasefeature)",
      "getdatabaseconnectiontoken",
      "getdatabasetoken",
      "[getdatabasetoken](#getdatabasetoken)",
      "isolationlevel",
      "[isolationlevel](#isolationlevel)",
      "mockdatabaseadapter",
      "[mockdatabaseadapter](#mockdatabaseadapter)",
      "mockdatabaseadapteroptions",
      "mockdatabaseclient",
      "[mockdatabaseclient](#mockdatabaseclient)",
      "normalizeconnectionname",
      "redactdatabaseerror",
      "[redactdatabaseerror](#redactdatabaseerror)",
      "redactdatabasesecrets",
      "[redactdatabasesecrets](#redactdatabasesecrets)",
      "redactdatabaseurl",
      "[redactdatabaseurl](#redactdatabaseurl)",
      "registerdatabaseconnection",
      "registerdatabaseconnectionoptions",
      "transactionoptions",
      "[transactionoptions](#transactionoptions)",
      "interface",
      "connections",
      "healthyconnections",
      "status",
      "timestamp",
      "totalconnections",
      "import { cleardatabasetokencache } from \"@rovixjs/database\";",
      "function",
      "import { createdatabaseconnection } from \"@rovixjs/database\";",
      "options",
      "client",
      "close",
      "initialstate",
      "kind",
      "name",
      "ping",
      "import { createdatabasefeature } from \"@rovixjs/database\";",
      "import { createdatabasehealthcheck } from \"@rovixjs/database\";",
      "connection",
      "import { createdatabasehealthchecker } from \"@rovixjs/database\";",
      "import { createdatabaseregistry } from \"@rovixjs/database\";",
      "import { createdatabasetoken } from \"@rovixjs/database\";",
      "import { createmockdatabaseadapter } from \"@rovixjs/database\";",
      "adapteroptions",
      "import { createunavailableconnection } from \"@rovixjs/database\";",
      "adaptername",
      "cause",
      "import type { databaseadapter } from \"@rovixjs/database\";",
      "connect",
      "import type { databaseconnection } from \"@rovixjs/database\";",
      "state",
      "import { databaseconnectionerror } from \"@rovixjs/database\";",
      "class",
      "message",
      "connecttimeoutms",
      "disconnecttimeoutms",
      "optional",
      "url",
      "import { databasedisposalerror } from \"@rovixjs/database\";",
      "database connection \"<connectionname>\" is already registered.",
      "connectionname",
      "import { databaseerror } from \"@rovixjs/database\";",
      "code",
      "diagnostic",
      "todiagnostic",
      "import type { databaseerroroptions } from \"@rovixjs/database\";",
      "import type { databasefeatureoptions } from \"@rovixjs/database\";",
      "adapter",
      "connectiontoken",
      "global",
      "token",
      "import type { databasehealthcheck } from \"@rovixjs/database\";",
      "check",
      "import type { databasehealthchecker } from \"@rovixjs/database\";",
      "checkall",
      "import type { databasehealthstatus } from \"@rovixjs/database\";",
      "details",
      "error",
      "latencyms",
      "type",
      "import { databaseinitializationerror } from \"@rovixjs/database\";",
      "import type { databasekind } from \"@rovixjs/database\";",
      "import type { databaselifecyclestate } from \"@rovixjs/database\";",
      "import { databasenotfounderror } from \"@rovixjs/database\";",
      "database connection \"<connectionname>\" was not found.",
      "import type { databaseregistration } from \"@rovixjs/database\";",
      "import { databaseregistry } from \"@rovixjs/database\";",
      "register",
      "has",
      "get",
      "getnames",
      "clear",
      "tofeature",
      "import type { databasetransactional } from \"@rovixjs/database\";",
      "transaction",
      "import { definedatabasefeature } from \"@rovixjs/database\";",
      "const",
      "import { getdatabaseconnectiontoken } from \"@rovixjs/database\";",
      "import { getdatabasetoken } from \"@rovixjs/database\";",
      "import type { isolationlevel } from \"@rovixjs/database\";",
      "import type { mockdatabaseadapter } from \"@rovixjs/database\";",
      "closecalls",
      "connectcalls",
      "lastconnectedoptions",
      "pingcalls",
      "closeerror",
      "connectdelayms",
      "connecterror",
      "pingdelayms",
      "pingerror",
      "shouldfailclose",
      "shouldfailconnect",
      "shouldfailping",
      "import type { mockdatabaseclient } from \"@rovixjs/database\";",
      "ismock",
      "queries",
      "query",
      "import { normalizeconnectionname } from \"@rovixjs/database\";",
      "import { redactdatabaseerror } from \"@rovixjs/database\";",
      "import { redactdatabasesecrets } from \"@rovixjs/database\";",
      "text",
      "import { redactdatabaseurl } from \"@rovixjs/database\";",
      "import { registerdatabaseconnection } from \"@rovixjs/database\";",
      "registerresource",
      "import type { transactionoptions } from \"@rovixjs/database\";",
      "maxwaitms",
      "readonly",
      "timeoutms",
      "createdrizzleadapter",
      "[createdrizzleadapter](#createdrizzleadapter)",
      "createdrizzlefeature",
      "[createdrizzlefeature](#createdrizzlefeature)",
      "createunavailabledrizzleclient",
      "definedrizzlefeature",
      "[definedrizzlefeature](#definedrizzlefeature)",
      "drizzleadapteroptions",
      "[drizzleadapteroptions](#drizzleadapteroptions)",
      "drizzleconnectionoptions",
      "drizzledatabasefactory",
      "drizzledatabaselike",
      "[drizzledatabaselike](#drizzledatabaselike)",
      "drizzlefeatureoptions",
      "[drizzlefeatureoptions](#drizzlefeatureoptions)",
      "drizzleinstancedescriptor",
      "drizzlesource",
      "[drizzlesource](#drizzlesource)",
      "getdrizzleclient",
      "[getdrizzleclient](#getdrizzleclient)",
      "getdrizzleconnectiontoken",
      "getdrizzletoken",
      "[getdrizzletoken](#getdrizzletoken)",
      "isdrizzleclientavailable",
      "import { createdrizzleadapter } from \"@rovixjs/db-drizzle\";",
      "select 1",
      "import { createdrizzlefeature } from \"@rovixjs/db-drizzle\";",
      "import { definedrizzlefeature } from \"@rovixjs/db-drizzle\";",
      "db",
      "datasourceurl",
      "schema",
      "import type { drizzledatabaselike } from \"@rovixjs/db-drizzle\";",
      "$client",
      "execute",
      "import type { drizzlesource } from \"@rovixjs/db-drizzle\";",
      "import { getdrizzleclient } from \"@rovixjs/db-drizzle\";",
      "container",
      "import { getdrizzleconnectiontoken } from \"@rovixjs/db-drizzle\";",
      "import { getdrizzletoken } from \"@rovixjs/db-drizzle\";",
      "import { isdrizzleclientavailable } from \"@rovixjs/db-drizzle\";",
      "createprismaadapter",
      "[createprismaadapter](#createprismaadapter)",
      "createprismafeature",
      "[createprismafeature](#createprismafeature)",
      "createunavailableprismaclient",
      "defineprismafeature",
      "[defineprismafeature](#defineprismafeature)",
      "getprismaclient",
      "[getprismaclient](#getprismaclient)",
      "getprismaconnectiontoken",
      "getprismatoken",
      "[getprismatoken](#getprismatoken)",
      "isprismaclientavailable",
      "prismaadapteroptions",
      "[prismaadapteroptions](#prismaadapteroptions)",
      "prismaclientconstructor",
      "prismaclientfactory",
      "[prismaclientfactory](#prismaclientfactory)",
      "prismaclientlike",
      "[prismaclientlike](#prismaclientlike)",
      "prismaclientsource",
      "[prismaclientsource](#prismaclientsource)",
      "prismaconnectionoptions",
      "prismafeatureoptions",
      "[prismafeatureoptions](#prismafeatureoptions)",
      "import { createprismaadapter } from \"@rovixjs/db-prisma\";",
      "import { createprismafeature } from \"@rovixjs/db-prisma\";",
      "import { defineprismafeature } from \"@rovixjs/db-prisma\";",
      "import { getprismaclient } from \"@rovixjs/db-prisma\";",
      "import { getprismaconnectiontoken } from \"@rovixjs/db-prisma\";",
      "import { getprismatoken } from \"@rovixjs/db-prisma\";",
      "import { isprismaclientavailable } from \"@rovixjs/db-prisma\";",
      "import type { prismaadapteroptions } from \"@rovixjs/db-prisma\";",
      "import type { prismaclientfactory } from \"@rovixjs/db-prisma\";",
      "import type { prismaclientlike } from \"@rovixjs/db-prisma\";",
      "$connect",
      "$disconnect",
      "$executerawunsafe",
      "$queryrawunsafe",
      "$runcommandraw",
      "$transaction",
      "import type { prismaclientsource } from \"@rovixjs/db-prisma\";",
      "log",
      "import type { prismafeatureoptions } from \"@rovixjs/db-prisma\";",
      "createmongooseadapter",
      "[createmongooseadapter](#createmongooseadapter)",
      "createmongoosefeature",
      "[createmongoosefeature](#createmongoosefeature)",
      "createunavailablemongooseclient",
      "createunavailablemongoosemodel",
      "definemongoosefeature",
      "[definemongoosefeature](#definemongoosefeature)",
      "getmongooseclient",
      "[getmongooseclient](#getmongooseclient)",
      "getmongooseconnectiontoken",
      "getmongoosemodel",
      "[getmongoosemodel](#getmongoosemodel)",
      "getmongoosemodeltoken",
      "[getmongoosemodeltoken](#getmongoosemodeltoken)",
      "getmongoosetoken",
      "[getmongoosetoken](#getmongoosetoken)",
      "ismongooseclientavailable",
      "ismongoosemodelavailable",
      "mongooseadapteroptions",
      "mongooseclientsessionlike",
      "mongooseconnectionfactory",
      "mongooseconnectionlike",
      "mongooseconnectionoptions",
      "mongoosefeatureoptions",
      "mongooseinstancedescriptor",
      "mongoosemodeldefinition",
      "mongoosemodellike",
      "[mongoosemodellike](#mongoosemodellike)",
      "mongooseschemalike",
      "[mongooseschemalike](#mongooseschemalike)",
      "mongoosesource",
      "[mongoosesource](#mongoosesource)",
      "registermongoosemodel",
      "[registermongoosemodel](#registermongoosemodel)",
      "registermongoosemodels",
      "import { createmongooseadapter } from \"@rovixjs/db-mongoose\";",
      "import { createmongoosefeature } from \"@rovixjs/db-mongoose\";",
      "modelname",
      "import { definemongoosefeature } from \"@rovixjs/db-mongoose\";",
      "import { getmongooseclient } from \"@rovixjs/db-mongoose\";",
      "import { getmongoosemodel } from \"@rovixjs/db-mongoose\";",
      "import { getmongoosemodeltoken } from \"@rovixjs/db-mongoose\";",
      "import { getmongoosetoken } from \"@rovixjs/db-mongoose\";",
      "import { ismongoosemodelavailable } from \"@rovixjs/db-mongoose\";",
      "model",
      "manageconnection",
      "models",
      "uri",
      "aborttransaction",
      "committransaction",
      "endsession",
      "starttransaction",
      "withtransaction",
      "aspromise",
      "destroy",
      "on",
      "once",
      "readystate",
      "startsession",
      "[index]",
      "authsource",
      "autoindex",
      "dbname",
      "maxpoolsize",
      "minpoolsize",
      "pass",
      "serverselectiontimeoutms",
      "sockettimeoutms",
      "user",
      "collection",
      "import type { mongoosemodellike } from \"@rovixjs/db-mongoose\";",
      "aggregate",
      "countdocuments",
      "create",
      "deletemany",
      "deleteone",
      "find",
      "findbyid",
      "findone",
      "updatemany",
      "updateone",
      "import type { mongooseschemalike } from \"@rovixjs/db-mongoose\";",
      "import type { mongoosesource } from \"@rovixjs/db-mongoose\";",
      "import { registermongoosemodel } from \"@rovixjs/db-mongoose\";",
      "definition.name in connection.models",
      "definition",
      "import { registermongoosemodels } from \"@rovixjs/db-mongoose\";",
      "definitions"
    ],
    "sections": [
      {
        "id": "packages-covered",
        "title": "Packages Covered"
      },
      {
        "id": "@rovixjsdatabase",
        "title": "`@rovixjs/database`",
        "text": "DatabaseRegistry, DatabaseAdapter contracts, health checks, mock adapter, and credential redaction. Total AST-verified exports: **47** (**47** canonical, **0** re-exports)."
      },
      {
        "id": "aggregatedatabasehealth",
        "title": "`AggregateDatabaseHealth`",
        "text": "**Import:** `import type { AggregateDatabaseHealth } from \"@rovixjs/database\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `DatabaseHealthChecker` · `createDatabaseHealthChecker` · `DatabaseHealthStatus`"
      },
      {
        "id": "cleardatabasetokencache",
        "title": "`clearDatabaseTokenCache`",
        "text": "**Import:** `import { clearDatabaseTokenCache } from \"@rovixjs/database\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `getDatabaseToken` · `getDatabaseConnectionToken` · `createDatabaseToken`"
      },
      {
        "id": "createdatabaseconnection",
        "title": "`createDatabaseConnection`",
        "text": "**Import:** `import { createDatabaseConnection } from \"@rovixjs/database\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `CreateDatabaseConnectionOptions` · `createUnavailableConnection` · `DatabaseDisposalError`"
      },
      {
        "id": "createdatabaseconnectionoptions",
        "title": "`CreateDatabaseConnectionOptions`",
        "text": "**Import:** `import type { CreateDatabaseConnectionOptions } from \"@rovixjs/database\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createDatabaseConnection` · `DatabaseConnection` · `DatabaseHealthStatus`"
      },
      {
        "id": "createdatabasefeature",
        "title": "`createDatabaseFeature`",
        "text": "**Import:** `import { createDatabaseFeature } from \"@rovixjs/database\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `defineDatabaseFeature` · `DatabaseFeatureOptions` · `DatabaseRegistry`"
      },
      {
        "id": "createdatabasehealthcheck",
        "title": "`createDatabaseHealthCheck`",
        "text": "**Import:** `import { createDatabaseHealthCheck } from \"@rovixjs/database\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `DatabaseHealthCheck` · `createDatabaseHealthChecker` · `DatabaseConnection`"
      },
      {
        "id": "createdatabasehealthchecker",
        "title": "`createDatabaseHealthChecker`",
        "text": "**Import:** `import { createDatabaseHealthChecker } from \"@rovixjs/database\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `DatabaseHealthChecker` · `AggregateDatabaseHealth` · `DatabaseNotFoundError`"
      },
      {
        "id": "createdatabaseregistry",
        "title": "`createDatabaseRegistry`",
        "text": "**Import:** `import { createDatabaseRegistry } from \"@rovixjs/database\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `DatabaseRegistry` · `DatabaseRegistration`"
      },
      {
        "id": "createdatabasetoken",
        "title": "`createDatabaseToken`",
        "text": "**Import:** `import { createDatabaseToken } from \"@rovixjs/database\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `getDatabaseToken` · `normalizeConnectionName` · `clearDatabaseTokenCache`"
      },
      {
        "id": "createmockdatabaseadapter",
        "title": "`createMockDatabaseAdapter`",
        "text": "**Import:** `import { createMockDatabaseAdapter } from \"@rovixjs/database\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `MockDatabaseAdapter` · `MockDatabaseAdapterOptions` · `MockDatabaseClient`"
      },
      {
        "id": "createunavailableconnection",
        "title": "`createUnavailableConnection`",
        "text": "**Import:** `import { createUnavailableConnection } from \"@rovixjs/database\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `CreateUnavailableConnectionOptions` · `createDatabaseConnection` · `createDatabaseFeature`"
      },
      {
        "id": "createunavailableconnectionoptions",
        "title": "`CreateUnavailableConnectionOptions`",
        "text": "**Import:** `import type { CreateUnavailableConnectionOptions } from \"@rovixjs/database\";` • **Kind:** `interface` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createUnavailableConnection` · `DatabaseKind`"
      },
      {
        "id": "databaseadapter",
        "title": "`DatabaseAdapter`",
        "text": "**Import:** `import type { DatabaseAdapter } from \"@rovixjs/database\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `DatabaseConnection` · `DatabaseConnectionOptions` · `createMockDatabaseAdapter`"
      },
      {
        "id": "databaseconnection",
        "title": "`DatabaseConnection`",
        "text": "**Import:** `import type { DatabaseConnection } from \"@rovixjs/database\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createDatabaseConnection` · `createUnavailableConnection` · `DatabaseLifecycleState`"
      },
      {
        "id": "databaseconnectionerror",
        "title": "`DatabaseConnectionError`",
        "text": "**Import:** `import { DatabaseConnectionError } from \"@rovixjs/database\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `DatabaseError` · `DatabaseInitializationError` · `createUnavailableConnection`"
      },
      {
        "id": "databaseconnectionoptions",
        "title": "`DatabaseConnectionOptions`",
        "text": "**Import:** `import type { DatabaseConnectionOptions } from \"@rovixjs/database\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `DatabaseAdapter` · `createDatabaseFeature` · `normalizeConnectionName`"
      },
      {
        "id": "databasedisposalerror",
        "title": "`DatabaseDisposalError`",
        "text": "**Import:** `import { DatabaseDisposalError } from \"@rovixjs/database\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `DatabaseError` · `createDatabaseConnection`"
      },
      {
        "id": "databaseduplicateconnectionerror",
        "title": "`DatabaseDuplicateConnectionError`",
        "text": "**Import:** `import { DatabaseDuplicateConnectionError } from \"@rovixjs/database\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `DatabaseError` · `DatabaseRegistry` · `DatabaseNotFoundError`"
      },
      {
        "id": "databaseerror",
        "title": "`DatabaseError`",
        "text": "**Import:** `import { DatabaseError } from \"@rovixjs/database\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `DatabaseErrorOptions` · `redactDatabaseSecrets` · `DatabaseConnectionError`"
      },
      {
        "id": "databaseerroroptions",
        "title": "`DatabaseErrorOptions`",
        "text": "**Import:** `import type { DatabaseErrorOptions } from \"@rovixjs/database\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `DatabaseError` · `DatabaseConnectionError` · `DatabaseInitializationError`"
      },
      {
        "id": "databasefeatureoptions",
        "title": "`DatabaseFeatureOptions`",
        "text": "**Import:** `import type { DatabaseFeatureOptions } from \"@rovixjs/database\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createDatabaseFeature` · `DatabaseAdapter` · `DatabaseConnectionOptions`"
      },
      {
        "id": "databasehealthcheck",
        "title": "`DatabaseHealthCheck`",
        "text": "**Import:** `import type { DatabaseHealthCheck } from \"@rovixjs/database\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createDatabaseHealthCheck` · `DatabaseHealthStatus` · `DatabaseHealthChecker`"
      },
      {
        "id": "databasehealthchecker",
        "title": "`DatabaseHealthChecker`",
        "text": "**Import:** `import type { DatabaseHealthChecker } from \"@rovixjs/database\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createDatabaseHealthChecker` · `AggregateDatabaseHealth` · `DatabaseHealthStatus`"
      },
      {
        "id": "databasehealthstatus",
        "title": "`DatabaseHealthStatus`",
        "text": "**Import:** `import type { DatabaseHealthStatus } from \"@rovixjs/database\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `DatabaseHealthStatusType` · `createDatabaseHealthCheck` · `createDatabaseHealthChecker`"
      },
      {
        "id": "databasehealthstatustype",
        "title": "`DatabaseHealthStatusType`",
        "text": "**Import:** `import type { DatabaseHealthStatusType } from \"@rovixjs/database\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `DatabaseHealthStatus` · `AggregateDatabaseHealth` · `createDatabaseHealthChecker`"
      },
      {
        "id": "databaseinitializationerror",
        "title": "`DatabaseInitializationError`",
        "text": "**Import:** `import { DatabaseInitializationError } from \"@rovixjs/database\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `DatabaseError` · `createDatabaseFeature` · `registerDatabaseConnection`"
      },
      {
        "id": "databasekind",
        "title": "`DatabaseKind`",
        "text": "**Import:** `import type { DatabaseKind } from \"@rovixjs/database\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `DatabaseAdapter` · `DatabaseConnection` · `CreateDatabaseConnectionOptions`"
      },
      {
        "id": "databaselifecyclestate",
        "title": "`DatabaseLifecycleState`",
        "text": "**Import:** `import type { DatabaseLifecycleState } from \"@rovixjs/database\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `DatabaseConnection` · `createDatabaseConnection` · `createUnavailableConnection`"
      },
      {
        "id": "databasenotfounderror",
        "title": "`DatabaseNotFoundError`",
        "text": "**Import:** `import { DatabaseNotFoundError } from \"@rovixjs/database\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Related APIs:** `DatabaseError` · `DatabaseRegistry` · `createDatabaseHealthChecker`"
      },
      {
        "id": "databaseregistration",
        "title": "`DatabaseRegistration`",
        "text": "**Import:** `import type { DatabaseRegistration } from \"@rovixjs/database\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `DatabaseRegistry` · `createDatabaseRegistry`"
      },
      {
        "id": "databaseregistry",
        "title": "`DatabaseRegistry`",
        "text": "**Import:** `import { DatabaseRegistry } from \"@rovixjs/database\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `createDatabaseRegistry` · `DatabaseRegistration` · `DatabaseDuplicateConnectionError`"
      },
      {
        "id": "databasetransactional",
        "title": "`DatabaseTransactional`",
        "text": "**Import:** `import type { DatabaseTransactional } from \"@rovixjs/database\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `TransactionOptions` · `IsolationLevel` · `DatabaseTransactionContext`"
      },
      {
        "id": "databasetransactioncontext",
        "title": "`DatabaseTransactionContext`",
        "text": "**Import:** `import type { DatabaseTransactionContext } from \"@rovixjs/database\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `DatabaseTransactional` · `TransactionOptions` · `IsolationLevel`"
      },
      {
        "id": "definedatabasefeature",
        "title": "`defineDatabaseFeature`",
        "text": "**Import:** `import { defineDatabaseFeature } from \"@rovixjs/database\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `createDatabaseFeature` · `DatabaseFeatureOptions`"
      },
      {
        "id": "getdatabaseconnectiontoken",
        "title": "`getDatabaseConnectionToken`",
        "text": "**Import:** `import { getDatabaseConnectionToken } from \"@rovixjs/database\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `getDatabaseToken` · `clearDatabaseTokenCache` · `DatabaseConnection`"
      },
      {
        "id": "getdatabasetoken",
        "title": "`getDatabaseToken`",
        "text": "**Import:** `import { getDatabaseToken } from \"@rovixjs/database\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `getDatabaseConnectionToken` · `createDatabaseToken` · `clearDatabaseTokenCache`"
      },
      {
        "id": "isolationlevel",
        "title": "`IsolationLevel`",
        "text": "**Import:** `import type { IsolationLevel } from \"@rovixjs/database\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `TransactionOptions` · `DatabaseTransactional`"
      },
      {
        "id": "mockdatabaseadapter",
        "title": "`MockDatabaseAdapter`",
        "text": "**Import:** `import type { MockDatabaseAdapter } from \"@rovixjs/database\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createMockDatabaseAdapter` · `MockDatabaseAdapterOptions` · `MockDatabaseClient`"
      },
      {
        "id": "mockdatabaseadapteroptions",
        "title": "`MockDatabaseAdapterOptions`",
        "text": "**Import:** `import type { MockDatabaseAdapterOptions } from \"@rovixjs/database\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createMockDatabaseAdapter` · `MockDatabaseAdapter`"
      },
      {
        "id": "mockdatabaseclient",
        "title": "`MockDatabaseClient`",
        "text": "**Import:** `import type { MockDatabaseClient } from \"@rovixjs/database\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createMockDatabaseAdapter` · `MockDatabaseAdapter`"
      },
      {
        "id": "normalizeconnectionname",
        "title": "`normalizeConnectionName`",
        "text": "**Import:** `import { normalizeConnectionName } from \"@rovixjs/database\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `getDatabaseToken` · `getDatabaseConnectionToken` · `DatabaseError`"
      },
      {
        "id": "redactdatabaseerror",
        "title": "`redactDatabaseError`",
        "text": "**Import:** `import { redactDatabaseError } from \"@rovixjs/database\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `redactDatabaseSecrets` · `redactDatabaseUrl` · `DatabaseError`"
      },
      {
        "id": "redactdatabasesecrets",
        "title": "`redactDatabaseSecrets`",
        "text": "**Import:** `import { redactDatabaseSecrets } from \"@rovixjs/database\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `redactDatabaseUrl` · `redactDatabaseError` · `DatabaseError`"
      },
      {
        "id": "redactdatabaseurl",
        "title": "`redactDatabaseUrl`",
        "text": "**Import:** `import { redactDatabaseUrl } from \"@rovixjs/database\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `redactDatabaseSecrets` · `DatabaseConnectionOptions`"
      },
      {
        "id": "registerdatabaseconnection",
        "title": "`registerDatabaseConnection`",
        "text": "**Import:** `import { registerDatabaseConnection } from \"@rovixjs/database\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `RegisterDatabaseConnectionOptions` · `createUnavailableConnection` · `DatabaseInitializationError`"
      },
      {
        "id": "registerdatabaseconnectionoptions",
        "title": "`RegisterDatabaseConnectionOptions`",
        "text": "**Import:** `import type { RegisterDatabaseConnectionOptions } from \"@rovixjs/database\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `registerDatabaseConnection` · `DatabaseAdapter`"
      },
      {
        "id": "transactionoptions",
        "title": "`TransactionOptions`",
        "text": "**Import:** `import type { TransactionOptions } from \"@rovixjs/database\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `IsolationLevel` · `DatabaseTransactional` · `DatabaseTransactionContext`"
      },
      {
        "id": "@rovixjsdb-drizzle",
        "title": "`@rovixjs/db-drizzle`",
        "text": "Drizzle ORM lifecycle adapter, connection pools, and transaction integration. Total AST-verified exports: **15** (**15** canonical, **0** re-exports)."
      },
      {
        "id": "createdrizzleadapter",
        "title": "`createDrizzleAdapter`",
        "text": "**Import:** `import { createDrizzleAdapter } from \"@rovixjs/db-drizzle\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `DrizzleAdapterOptions` · `createDrizzleFeature` · `createDatabaseConnection`"
      },
      {
        "id": "createdrizzlefeature",
        "title": "`createDrizzleFeature`",
        "text": "**Import:** `import { createDrizzleFeature } from \"@rovixjs/db-drizzle\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `defineDrizzleFeature` · `createDrizzleAdapter` · `createUnavailableDrizzleClient`"
      },
      {
        "id": "createunavailabledrizzleclient",
        "title": "`createUnavailableDrizzleClient`",
        "text": "**Import:** `import { createUnavailableDrizzleClient } from \"@rovixjs/db-drizzle\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `isDrizzleClientAvailable` · `getDrizzleClient` · `createDrizzleFeature`"
      },
      {
        "id": "definedrizzlefeature",
        "title": "`defineDrizzleFeature`",
        "text": "**Import:** `import { defineDrizzleFeature } from \"@rovixjs/db-drizzle\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `createDrizzleFeature` · `DrizzleFeatureOptions`"
      },
      {
        "id": "drizzleadapteroptions",
        "title": "`DrizzleAdapterOptions`",
        "text": "**Import:** `import type { DrizzleAdapterOptions } from \"@rovixjs/db-drizzle\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createDrizzleAdapter` · `DrizzleSource` · `DrizzleFeatureOptions`"
      },
      {
        "id": "drizzleconnectionoptions",
        "title": "`DrizzleConnectionOptions`",
        "text": "**Import:** `import type { DrizzleConnectionOptions } from \"@rovixjs/db-drizzle\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `DrizzleAdapterOptions` · `DrizzleDatabaseFactory` · `DrizzleFeatureOptions`"
      },
      {
        "id": "drizzledatabasefactory",
        "title": "`DrizzleDatabaseFactory`",
        "text": "**Import:** `import type { DrizzleDatabaseFactory } from \"@rovixjs/db-drizzle\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `DrizzleInstanceDescriptor` · `DrizzleSource` · `createDrizzleAdapter`"
      },
      {
        "id": "drizzledatabaselike",
        "title": "`DrizzleDatabaseLike`",
        "text": "**Import:** `import type { DrizzleDatabaseLike } from \"@rovixjs/db-drizzle\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `DrizzleSource` · `createDrizzleAdapter` · `getDrizzleClient`"
      },
      {
        "id": "drizzlefeatureoptions",
        "title": "`DrizzleFeatureOptions`",
        "text": "**Import:** `import type { DrizzleFeatureOptions } from \"@rovixjs/db-drizzle\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createDrizzleFeature` · `defineDrizzleFeature` · `DrizzleAdapterOptions`"
      },
      {
        "id": "drizzleinstancedescriptor",
        "title": "`DrizzleInstanceDescriptor`",
        "text": "**Import:** `import type { DrizzleInstanceDescriptor } from \"@rovixjs/db-drizzle\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `DrizzleDatabaseFactory` · `DrizzleSource` · `createDrizzleAdapter`"
      },
      {
        "id": "drizzlesource",
        "title": "`DrizzleSource`",
        "text": "**Import:** `import type { DrizzleSource } from \"@rovixjs/db-drizzle\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `DrizzleDatabaseLike` · `DrizzleInstanceDescriptor` · `DrizzleDatabaseFactory`"
      },
      {
        "id": "getdrizzleclient",
        "title": "`getDrizzleClient`",
        "text": "**Import:** `import { getDrizzleClient } from \"@rovixjs/db-drizzle\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `isDrizzleClientAvailable` · `getDrizzleToken` · `createUnavailableDrizzleClient`"
      },
      {
        "id": "getdrizzleconnectiontoken",
        "title": "`getDrizzleConnectionToken`",
        "text": "**Import:** `import { getDrizzleConnectionToken } from \"@rovixjs/db-drizzle\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `getDrizzleToken` · `getDatabaseConnectionToken`"
      },
      {
        "id": "getdrizzletoken",
        "title": "`getDrizzleToken`",
        "text": "**Import:** `import { getDrizzleToken } from \"@rovixjs/db-drizzle\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `getDrizzleConnectionToken` · `getDatabaseToken` · `getDrizzleClient`"
      },
      {
        "id": "isdrizzleclientavailable",
        "title": "`isDrizzleClientAvailable`",
        "text": "**Import:** `import { isDrizzleClientAvailable } from \"@rovixjs/db-drizzle\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `createUnavailableDrizzleClient` · `getDrizzleClient`"
      },
      {
        "id": "@rovixjsdb-prisma",
        "title": "`@rovixjs/db-prisma`",
        "text": "Prisma client lifecycle adapter, interactive transactions, and feature bindings. Total AST-verified exports: **15** (**15** canonical, **0** re-exports)."
      },
      {
        "id": "createprismaadapter",
        "title": "`createPrismaAdapter`",
        "text": "**Import:** `import { createPrismaAdapter } from \"@rovixjs/db-prisma\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `PrismaAdapterOptions` · `createPrismaFeature` · `createDatabaseConnection`"
      },
      {
        "id": "createprismafeature",
        "title": "`createPrismaFeature`",
        "text": "**Import:** `import { createPrismaFeature } from \"@rovixjs/db-prisma\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `definePrismaFeature` · `createPrismaAdapter` · `createUnavailablePrismaClient`"
      },
      {
        "id": "createunavailableprismaclient",
        "title": "`createUnavailablePrismaClient`",
        "text": "**Import:** `import { createUnavailablePrismaClient } from \"@rovixjs/db-prisma\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `isPrismaClientAvailable` · `getPrismaClient` · `createPrismaFeature`"
      },
      {
        "id": "defineprismafeature",
        "title": "`definePrismaFeature`",
        "text": "**Import:** `import { definePrismaFeature } from \"@rovixjs/db-prisma\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `createPrismaFeature` · `PrismaFeatureOptions`"
      },
      {
        "id": "getprismaclient",
        "title": "`getPrismaClient`",
        "text": "**Import:** `import { getPrismaClient } from \"@rovixjs/db-prisma\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `isPrismaClientAvailable` · `getPrismaToken` · `createUnavailablePrismaClient`"
      },
      {
        "id": "getprismaconnectiontoken",
        "title": "`getPrismaConnectionToken`",
        "text": "**Import:** `import { getPrismaConnectionToken } from \"@rovixjs/db-prisma\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `getPrismaToken` · `getDatabaseConnectionToken`"
      },
      {
        "id": "getprismatoken",
        "title": "`getPrismaToken`",
        "text": "**Import:** `import { getPrismaToken } from \"@rovixjs/db-prisma\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `getPrismaConnectionToken` · `getDatabaseToken` · `getPrismaClient`"
      },
      {
        "id": "isprismaclientavailable",
        "title": "`isPrismaClientAvailable`",
        "text": "**Import:** `import { isPrismaClientAvailable } from \"@rovixjs/db-prisma\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `createUnavailablePrismaClient` · `getPrismaClient`"
      },
      {
        "id": "prismaadapteroptions",
        "title": "`PrismaAdapterOptions`",
        "text": "**Import:** `import type { PrismaAdapterOptions } from \"@rovixjs/db-prisma\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createPrismaAdapter` · `PrismaClientSource` · `PrismaFeatureOptions`"
      },
      {
        "id": "prismaclientconstructor",
        "title": "`PrismaClientConstructor`",
        "text": "**Import:** `import type { PrismaClientConstructor } from \"@rovixjs/db-prisma\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `PrismaClientSource` · `PrismaClientFactory` · `createPrismaAdapter`"
      },
      {
        "id": "prismaclientfactory",
        "title": "`PrismaClientFactory`",
        "text": "**Import:** `import type { PrismaClientFactory } from \"@rovixjs/db-prisma\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `PrismaClientSource` · `PrismaClientConstructor` · `createPrismaAdapter`"
      },
      {
        "id": "prismaclientlike",
        "title": "`PrismaClientLike`",
        "text": "**Import:** `import type { PrismaClientLike } from \"@rovixjs/db-prisma\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `PrismaClientSource` · `createPrismaAdapter` · `getPrismaClient`"
      },
      {
        "id": "prismaclientsource",
        "title": "`PrismaClientSource`",
        "text": "**Import:** `import type { PrismaClientSource } from \"@rovixjs/db-prisma\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `PrismaClientLike` · `PrismaClientConstructor` · `PrismaClientFactory`"
      },
      {
        "id": "prismaconnectionoptions",
        "title": "`PrismaConnectionOptions`",
        "text": "**Import:** `import type { PrismaConnectionOptions } from \"@rovixjs/db-prisma\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `PrismaAdapterOptions` · `PrismaFeatureOptions` · `DatabaseConnectionOptions`"
      },
      {
        "id": "prismafeatureoptions",
        "title": "`PrismaFeatureOptions`",
        "text": "**Import:** `import type { PrismaFeatureOptions } from \"@rovixjs/db-prisma\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createPrismaFeature` · `definePrismaFeature` · `PrismaAdapterOptions`"
      },
      {
        "id": "@rovixjsdb-mongoose",
        "title": "`@rovixjs/db-mongoose`",
        "text": "Mongoose ODM connection registry, model features, and health diagnostics. Total AST-verified exports: **25** (**25** canonical, **0** re-exports)."
      },
      {
        "id": "createmongooseadapter",
        "title": "`createMongooseAdapter`",
        "text": "**Import:** `import { createMongooseAdapter } from \"@rovixjs/db-mongoose\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `MongooseAdapterOptions` · `createMongooseFeature` · `registerMongooseModels`"
      },
      {
        "id": "createmongoosefeature",
        "title": "`createMongooseFeature`",
        "text": "**Import:** `import { createMongooseFeature } from \"@rovixjs/db-mongoose\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `defineMongooseFeature` · `createMongooseAdapter` · `getMongooseModel`"
      },
      {
        "id": "createunavailablemongooseclient",
        "title": "`createUnavailableMongooseClient`",
        "text": "**Import:** `import { createUnavailableMongooseClient } from \"@rovixjs/db-mongoose\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `isMongooseClientAvailable` · `getMongooseClient` · `createUnavailableMongooseModel`"
      },
      {
        "id": "createunavailablemongoosemodel",
        "title": "`createUnavailableMongooseModel`",
        "text": "**Import:** `import { createUnavailableMongooseModel } from \"@rovixjs/db-mongoose\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `isMongooseModelAvailable` · `getMongooseModel` · `createUnavailableMongooseClient`"
      },
      {
        "id": "definemongoosefeature",
        "title": "`defineMongooseFeature`",
        "text": "**Import:** `import { defineMongooseFeature } from \"@rovixjs/db-mongoose\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `createMongooseFeature` · `MongooseFeatureOptions`"
      },
      {
        "id": "getmongooseclient",
        "title": "`getMongooseClient`",
        "text": "**Import:** `import { getMongooseClient } from \"@rovixjs/db-mongoose\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `isMongooseClientAvailable` · `getMongooseToken` · `getMongooseModel`"
      },
      {
        "id": "getmongooseconnectiontoken",
        "title": "`getMongooseConnectionToken`",
        "text": "**Import:** `import { getMongooseConnectionToken } from \"@rovixjs/db-mongoose\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `getMongooseToken` · `getDatabaseConnectionToken`"
      },
      {
        "id": "getmongoosemodel",
        "title": "`getMongooseModel`",
        "text": "**Import:** `import { getMongooseModel } from \"@rovixjs/db-mongoose\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `isMongooseModelAvailable` · `getMongooseModelToken` · `createUnavailableMongooseModel`"
      },
      {
        "id": "getmongoosemodeltoken",
        "title": "`getMongooseModelToken`",
        "text": "**Import:** `import { getMongooseModelToken } from \"@rovixjs/db-mongoose\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `getMongooseModel` · `createMongooseFeature` · `MongooseModelDefinition`"
      },
      {
        "id": "getmongoosetoken",
        "title": "`getMongooseToken`",
        "text": "**Import:** `import { getMongooseToken } from \"@rovixjs/db-mongoose\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `getMongooseConnectionToken` · `getDatabaseToken` · `getMongooseClient`"
      },
      {
        "id": "ismongooseclientavailable",
        "title": "`isMongooseClientAvailable`",
        "text": "**Import:** `import { isMongooseClientAvailable } from \"@rovixjs/db-mongoose\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `createUnavailableMongooseClient` · `getMongooseClient`"
      },
      {
        "id": "ismongoosemodelavailable",
        "title": "`isMongooseModelAvailable`",
        "text": "**Import:** `import { isMongooseModelAvailable } from \"@rovixjs/db-mongoose\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `createUnavailableMongooseModel` · `getMongooseModel`"
      },
      {
        "id": "mongooseadapteroptions",
        "title": "`MongooseAdapterOptions`",
        "text": "**Import:** `import type { MongooseAdapterOptions } from \"@rovixjs/db-mongoose\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createMongooseAdapter` · `MongooseSource` · `MongooseFeatureOptions`"
      },
      {
        "id": "mongooseclientsessionlike",
        "title": "`MongooseClientSessionLike`",
        "text": "**Import:** `import type { MongooseClientSessionLike } from \"@rovixjs/db-mongoose\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `MongooseConnectionLike`"
      },
      {
        "id": "mongooseconnectionfactory",
        "title": "`MongooseConnectionFactory`",
        "text": "**Import:** `import type { MongooseConnectionFactory } from \"@rovixjs/db-mongoose\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `MongooseSource` · `MongooseInstanceDescriptor` · `createMongooseAdapter`"
      },
      {
        "id": "mongooseconnectionlike",
        "title": "`MongooseConnectionLike`",
        "text": "**Import:** `import type { MongooseConnectionLike } from \"@rovixjs/db-mongoose\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `MongooseModelLike` · `createMongooseAdapter` · `registerMongooseModel`"
      },
      {
        "id": "mongooseconnectionoptions",
        "title": "`MongooseConnectionOptions`",
        "text": "**Import:** `import type { MongooseConnectionOptions } from \"@rovixjs/db-mongoose\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `MongooseAdapterOptions` · `DatabaseConnectionOptions`"
      },
      {
        "id": "mongoosefeatureoptions",
        "title": "`MongooseFeatureOptions`",
        "text": "**Import:** `import type { MongooseFeatureOptions } from \"@rovixjs/db-mongoose\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createMongooseFeature` · `defineMongooseFeature` · `MongooseAdapterOptions`"
      },
      {
        "id": "mongooseinstancedescriptor",
        "title": "`MongooseInstanceDescriptor`",
        "text": "**Import:** `import type { MongooseInstanceDescriptor } from \"@rovixjs/db-mongoose\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `MongooseConnectionFactory` · `MongooseSource` · `createMongooseAdapter`"
      },
      {
        "id": "mongoosemodeldefinition",
        "title": "`MongooseModelDefinition`",
        "text": "**Import:** `import type { MongooseModelDefinition } from \"@rovixjs/db-mongoose\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `registerMongooseModel` · `createMongooseFeature` · `getMongooseModelToken`"
      },
      {
        "id": "mongoosemodellike",
        "title": "`MongooseModelLike`",
        "text": "**Import:** `import type { MongooseModelLike } from \"@rovixjs/db-mongoose\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `MongooseModelDefinition` · `registerMongooseModel` · `getMongooseModel`"
      },
      {
        "id": "mongooseschemalike",
        "title": "`MongooseSchemaLike`",
        "text": "**Import:** `import type { MongooseSchemaLike } from \"@rovixjs/db-mongoose\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `MongooseModelDefinition` · `registerMongooseModel`"
      },
      {
        "id": "mongoosesource",
        "title": "`MongooseSource`",
        "text": "**Import:** `import type { MongooseSource } from \"@rovixjs/db-mongoose\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `MongooseConnectionLike` · `MongooseInstanceDescriptor` · `MongooseConnectionFactory`"
      },
      {
        "id": "registermongoosemodel",
        "title": "`registerMongooseModel`",
        "text": "**Import:** `import { registerMongooseModel } from \"@rovixjs/db-mongoose\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `registerMongooseModels` · `MongooseModelDefinition` · `getMongooseModel`"
      },
      {
        "id": "registermongoosemodels",
        "title": "`registerMongooseModels`",
        "text": "**Import:** `import { registerMongooseModels } from \"@rovixjs/db-mongoose\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `registerMongooseModel` · `createMongooseAdapter`"
      }
    ]
  },
  {
    "slug": "api-observability-logging",
    "title": "API Reference — Logging & Observability",
    "section": "API Reference",
    "description": "Complete AST-verified symbol reference for @rovixjs-internal/logger-pino and @rovixjs-internal/observability (119 exports).",
    "keywords": [
      "api",
      "logger-pino",
      "observability",
      "Tracer",
      "MetricsRegistry",
      "formatPrometheus"
    ],
    "symbols": [
      "@rovixjs/logger-pino",
      "@rovixjs/observability",
      "childloggeroptions",
      "[childloggeroptions](#childloggeroptions)",
      "createerrorserializer",
      "[createerrorserializer](#createerrorserializer)",
      "createlogger",
      "[createlogger](#createlogger)",
      "createloggingfeature",
      "[createloggingfeature](#createloggingfeature)",
      "default_censor",
      "[default_censor](#defaultcensor)",
      "default_redact_paths",
      "[default_redact_paths](#defaultredactpaths)",
      "frameworkerrorserializer",
      "getloggertoken",
      "[getloggertoken](#getloggertoken)",
      "getrequestlogger",
      "[getrequestlogger](#getrequestlogger)",
      "hasrequestlogger",
      "[hasrequestlogger](#hasrequestlogger)",
      "logbindings",
      "[logbindings](#logbindings)",
      "logfn",
      "[logfn](#logfn)",
      "logger",
      "[logger](#logger)",
      "logger_token",
      "[logger_token](#loggertoken)",
      "loggeroptions",
      "[loggeroptions](#loggeroptions)",
      "loggingfeatureoptions",
      "[loggingfeatureoptions](#loggingfeatureoptions)",
      "loglevel",
      "[loglevel](#loglevel)",
      "logserializer",
      "[logserializer](#logserializer)",
      "prettyoptions",
      "[prettyoptions](#prettyoptions)",
      "redactionoptions",
      "[redactionoptions](#redactionoptions)",
      "redactsecrets",
      "[redactsecrets](#redactsecrets)",
      "request_logger_token",
      "[request_logger_token](#requestloggertoken)",
      "requestlogger",
      "[requestlogger](#requestlogger)",
      "requestloggeroptions",
      "[requestloggeroptions](#requestloggeroptions)",
      "requestserializer",
      "[requestserializer](#requestserializer)",
      "resolvedredaction",
      "[resolvedredaction](#resolvedredaction)",
      "resolveredaction",
      "[resolveredaction](#resolveredaction)",
      "responseserializer",
      "[responseserializer](#responseserializer)",
      "setrequestlogger",
      "[setrequestlogger](#setrequestlogger)",
      "import type { childloggeroptions } from \"@rovixjs/logger-pino\";",
      "interface",
      "level",
      "redact",
      "serializers",
      "import { createerrorserializer } from \"@rovixjs/logger-pino\";",
      "function",
      "(err: unknown) => record<string, unknown>",
      "import { createlogger } from \"@rovixjs/logger-pino\";",
      "npm install pino",
      "options",
      "import { createloggingfeature } from \"@rovixjs/logger-pino\";",
      "import { default_censor } from \"@rovixjs/logger-pino\";",
      "const",
      "import { default_redact_paths } from \"@rovixjs/logger-pino\";",
      "import { frameworkerrorserializer } from \"@rovixjs/logger-pino\";",
      "createerrorserializer()",
      "import { getloggertoken } from \"@rovixjs/logger-pino\";",
      "name",
      "import { getrequestlogger } from \"@rovixjs/logger-pino\";",
      "context",
      "import { hasrequestlogger } from \"@rovixjs/logger-pino\";",
      "import type { logbindings } from \"@rovixjs/logger-pino\";",
      "type",
      "import type { logfn } from \"@rovixjs/logger-pino\";",
      "(call)",
      "import type { logger } from \"@rovixjs/logger-pino\";",
      "raw",
      "trace",
      "debug",
      "info",
      "warn",
      "error",
      "fatal",
      "child",
      "flush",
      "ascorelogger",
      "import { logger_token } from \"@rovixjs/logger-pino\";",
      "import type { loggeroptions } from \"@rovixjs/logger-pino\";",
      "base",
      "destination",
      "enabled",
      "formatters",
      "messagekey",
      "pinoinstance",
      "pretty",
      "timestamp",
      "global",
      "import type { loglevel } from \"@rovixjs/logger-pino\";",
      "import type { logserializer } from \"@rovixjs/logger-pino\";",
      "import type { prettyoptions } from \"@rovixjs/logger-pino\";",
      "colorize",
      "errorlikeobjectkeys",
      "hideobject",
      "ignore",
      "minimumlevel",
      "singleline",
      "sync",
      "translatetime",
      "import type { redactionoptions } from \"@rovixjs/logger-pino\";",
      "censor",
      "paths",
      "remove",
      "import { redactsecrets } from \"@rovixjs/logger-pino\";",
      "text",
      "import { request_logger_token } from \"@rovixjs/logger-pino\";",
      "import { requestlogger } from \"@rovixjs/logger-pino\";",
      "customerrormessage",
      "customloglevel",
      "customprops",
      "customsuccessmessage",
      "generaterequestid",
      "headername",
      "includeresponseheaders",
      "import { requestserializer } from \"@rovixjs/logger-pino\";",
      "req",
      "import type { resolvedredaction } from \"@rovixjs/logger-pino\";",
      "import { resolveredaction } from \"@rovixjs/logger-pino\";",
      "import { responseserializer } from \"@rovixjs/logger-pino\";",
      "res",
      "import { setrequestlogger } from \"@rovixjs/logger-pino\";",
      "always_off",
      "[always_off](#alwaysoff)",
      "always_on",
      "[always_on](#alwayson)",
      "alwaysoffsampler",
      "[alwaysoffsampler](#alwaysoffsampler)",
      "alwaysonsampler",
      "[alwaysonsampler](#alwaysonsampler)",
      "applicationwithuse",
      "[applicationwithuse](#applicationwithuse)",
      "attachobservability",
      "[attachobservability](#attachobservability)",
      "batchspanprocessor",
      "[batchspanprocessor](#batchspanprocessor)",
      "batchspanprocessoroptions",
      "consolemetricexporter",
      "[consolemetricexporter](#consolemetricexporter)",
      "consolespanexporter",
      "[consolespanexporter](#consolespanexporter)",
      "counter",
      "[counter](#counter)",
      "countervaluesnapshot",
      "[countervaluesnapshot](#countervaluesnapshot)",
      "createobservabilityfeature",
      "createobservabilitymanager",
      "createprometheusmetricshandler",
      "createroottracecontext",
      "default_redact_headers",
      "[default_redact_headers](#defaultredactheaders)",
      "default_redact_query_keys",
      "disableasynclocalstorage",
      "enableasynclocalstorage",
      "formatprometheus",
      "[formatprometheus](#formatprometheus)",
      "gauge",
      "[gauge](#gauge)",
      "generatespanid",
      "[generatespanid](#generatespanid)",
      "generatetraceid",
      "[generatetraceid](#generatetraceid)",
      "getactivespan",
      "[getactivespan](#getactivespan)",
      "getcurrentspan",
      "[getcurrentspan](#getcurrentspan)",
      "getcurrenttracecontext",
      "getmetricsregistry",
      "[getmetricsregistry](#getmetricsregistry)",
      "gettracecontext",
      "[gettracecontext](#gettracecontext)",
      "hasactivespan",
      "[hasactivespan](#hasactivespan)",
      "histogram",
      "[histogram](#histogram)",
      "histogrambucketsnapshot",
      "histogramoptions",
      "[histogramoptions](#histogramoptions)",
      "histogramvaluesnapshot",
      "inmemorymetricexporter",
      "inmemoryspanexporter",
      "[inmemoryspanexporter](#inmemoryspanexporter)",
      "isasynclocalstorageenabled",
      "isvalidspanid",
      "[isvalidspanid](#isvalidspanid)",
      "isvalidtraceid",
      "[isvalidtraceid](#isvalidtraceid)",
      "metricattributes",
      "[metricattributes](#metricattributes)",
      "metricattributevalue",
      "[metricattributevalue](#metricattributevalue)",
      "metricexporter",
      "[metricexporter](#metricexporter)",
      "metricoptions",
      "[metricoptions](#metricoptions)",
      "metrics_token",
      "[metrics_token](#metricstoken)",
      "metricsnapshot",
      "[metricsnapshot](#metricsnapshot)",
      "metricsregistry",
      "[metricsregistry](#metricsregistry)",
      "metricsregistryoptions",
      "metrictype",
      "[metrictype](#metrictype)",
      "observability",
      "[observability](#observability)",
      "observability_token",
      "[observability_token](#observabilitytoken)",
      "observabilityfeatureoptions",
      "observabilitymanager",
      "[observabilitymanager](#observabilitymanager)",
      "observabilityoptions",
      "[observabilityoptions](#observabilityoptions)",
      "parent_based",
      "[parent_based](#parentbased)",
      "parentbasedsampler",
      "[parentbasedsampler](#parentbasedsampler)",
      "parsetraceparent",
      "[parsetraceparent](#parsetraceparent)",
      "parsetracestate",
      "[parsetracestate](#parsetracestate)",
      "readablespan",
      "[readablespan](#readablespan)",
      "redactsecretsinstring",
      "[redactsecretsinstring](#redactsecretsinstring)",
      "runwithspan",
      "[runwithspan](#runwithspan)",
      "sampler",
      "[sampler](#sampler)",
      "samplingdecision",
      "[samplingdecision](#samplingdecision)",
      "samplingresult",
      "[samplingresult](#samplingresult)",
      "sanitizeheaders",
      "[sanitizeheaders](#sanitizeheaders)",
      "sanitizequerystring",
      "[sanitizequerystring](#sanitizequerystring)",
      "sanitizeurl",
      "[sanitizeurl](#sanitizeurl)",
      "serializetraceparent",
      "[serializetraceparent](#serializetraceparent)",
      "setactivespan",
      "[setactivespan](#setactivespan)",
      "setmetricsregistry",
      "[setmetricsregistry](#setmetricsregistry)",
      "settracecontext",
      "[settracecontext](#settracecontext)",
      "simplespanprocessor",
      "[simplespanprocessor](#simplespanprocessor)",
      "span",
      "[span](#span)",
      "spanattributes",
      "[spanattributes](#spanattributes)",
      "spanattributevalue",
      "[spanattributevalue](#spanattributevalue)",
      "spanevent",
      "[spanevent](#spanevent)",
      "spanexporter",
      "[spanexporter](#spanexporter)",
      "spanimpl",
      "[spanimpl](#spanimpl)",
      "spankind",
      "[spankind](#spankind)",
      "spanoptions",
      "[spanoptions](#spanoptions)",
      "spanprocessor",
      "[spanprocessor](#spanprocessor)",
      "spanstatus",
      "[spanstatus](#spanstatus)",
      "spanstatuscode",
      "[spanstatuscode](#spanstatuscode)",
      "trace_flags_none",
      "[trace_flags_none](#traceflagsnone)",
      "trace_flags_sampled",
      "[trace_flags_sampled](#traceflagssampled)",
      "tracecontext",
      "[tracecontext](#tracecontext)",
      "traceidratiobasedsampler",
      "tracer",
      "[tracer](#tracer)",
      "tracer_token",
      "[tracer_token](#tracertoken)",
      "traceroptions",
      "[traceroptions](#traceroptions)",
      "updowncounter",
      "[updowncounter](#updowncounter)",
      "import { always_off } from \"@rovixjs/observability\";",
      "import { always_on } from \"@rovixjs/observability\";",
      "import { alwaysoffsampler } from \"@rovixjs/observability\";",
      "class",
      "shouldsample",
      "import { alwaysonsampler } from \"@rovixjs/observability\";",
      "use",
      "import { attachobservability } from \"@rovixjs/observability\";",
      "app",
      "import { batchspanprocessor } from \"@rovixjs/observability\";",
      "exporter",
      "onstart",
      "onend",
      "forceflush",
      "shutdown",
      "maxqueuesize",
      "scheduleddelaymillis",
      "maxexportbatchsize",
      "import { consolemetricexporter } from \"@rovixjs/observability\";",
      "export",
      "import { consolespanexporter } from \"@rovixjs/observability\";",
      "import type { counter } from \"@rovixjs/observability\";",
      "description",
      "unit",
      "add",
      "attributes",
      "value",
      "registry",
      "import { createroottracecontext } from \"@rovixjs/observability\";",
      "sampled",
      "import { default_redact_headers } from \"@rovixjs/observability\";",
      "import { formatprometheus } from \"@rovixjs/observability\";",
      "registryorsnapshots",
      "import type { gauge } from \"@rovixjs/observability\";",
      "import { generatespanid } from \"@rovixjs/observability\";",
      "import { generatetraceid } from \"@rovixjs/observability\";",
      "import { getactivespan } from \"@rovixjs/observability\";",
      "target",
      "import { getcurrentspan } from \"@rovixjs/observability\";",
      "import { getcurrenttracecontext } from \"@rovixjs/observability\";",
      "import { getmetricsregistry } from \"@rovixjs/observability\";",
      "import { gettracecontext } from \"@rovixjs/observability\";",
      "import { hasactivespan } from \"@rovixjs/observability\";",
      "import type { histogram } from \"@rovixjs/observability\";",
      "boundaries",
      "record",
      "boundary",
      "count",
      "import type { histogramoptions } from \"@rovixjs/observability\";",
      "sum",
      "min",
      "max",
      "buckets",
      "import { inmemorymetricexporter } from \"@rovixjs/observability\";",
      "getexportedmetrics",
      "reset",
      "import { inmemoryspanexporter } from \"@rovixjs/observability\";",
      "getfinishedspans",
      "import { isvalidspanid } from \"@rovixjs/observability\";",
      "spanid",
      "import { isvalidtraceid } from \"@rovixjs/observability\";",
      "traceid",
      "import type { metricattributes } from \"@rovixjs/observability\";",
      "import type { metricexporter } from \"@rovixjs/observability\";",
      "import type { metricoptions } from \"@rovixjs/observability\";",
      "import { metrics_token } from \"@rovixjs/observability\";",
      "import type { metricsnapshot } from \"@rovixjs/observability\";",
      "values",
      "import { metricsregistry } from \"@rovixjs/observability\";",
      "createcounter",
      "creategauge",
      "createhistogram",
      "getmetrics",
      "maxcardinality",
      "exporters",
      "import type { metrictype } from \"@rovixjs/observability\";",
      "import { observability } from \"@rovixjs/observability\";",
      "import { observability_token } from \"@rovixjs/observability\";",
      "manager",
      "metrics",
      "servicename",
      "spanprocessors",
      "spanexporters",
      "metricexporters",
      "propagateresponseheaders",
      "redactheaders",
      "redactquerykeys",
      "recordrequestsize",
      "recordresponsesize",
      "maxmetriccardinality",
      "asynclocalstorage",
      "import { parent_based } from \"@rovixjs/observability\";",
      "import { parentbasedsampler } from \"@rovixjs/observability\";",
      "import { parsetraceparent } from \"@rovixjs/observability\";",
      "headervalue",
      "import { parsetracestate } from \"@rovixjs/observability\";",
      "import type { readablespan } from \"@rovixjs/observability\";",
      "kind",
      "spancontext",
      "parentspanid",
      "starttime",
      "endtime",
      "durationms",
      "status",
      "events",
      "ended",
      "import { redactsecretsinstring } from \"@rovixjs/observability\";",
      "import { runwithspan } from \"@rovixjs/observability\";",
      "fn",
      "import type { sampler } from \"@rovixjs/observability\";",
      "import { samplingdecision } from \"@rovixjs/observability\";",
      "import type { samplingresult } from \"@rovixjs/observability\";",
      "decision",
      "import { sanitizeheaders } from \"@rovixjs/observability\";",
      "headers",
      "redactheadernames",
      "import { sanitizequerystring } from \"@rovixjs/observability\";",
      "querystring",
      "redactkeys",
      "import { sanitizeurl } from \"@rovixjs/observability\";",
      "url",
      "import { serializetraceparent } from \"@rovixjs/observability\";",
      "import { setactivespan } from \"@rovixjs/observability\";",
      "import { setmetricsregistry } from \"@rovixjs/observability\";",
      "import { settracecontext } from \"@rovixjs/observability\";",
      "import { simplespanprocessor } from \"@rovixjs/observability\";",
      "import type { span } from \"@rovixjs/observability\";",
      "updatename",
      "setattribute",
      "setattributes",
      "setstatus",
      "recordexception",
      "addevent",
      "end",
      "isrecording",
      "import type { spanattributes } from \"@rovixjs/observability\";",
      "import type { spanevent } from \"@rovixjs/observability\";",
      "time",
      "import type { spanexporter } from \"@rovixjs/observability\";",
      "import { spanimpl } from \"@rovixjs/observability\";",
      "import { spankind } from \"@rovixjs/observability\";",
      "import type { spanoptions } from \"@rovixjs/observability\";",
      "parent",
      "import type { spanprocessor } from \"@rovixjs/observability\";",
      "import type { spanstatus } from \"@rovixjs/observability\";",
      "code",
      "message",
      "import { spanstatuscode } from \"@rovixjs/observability\";",
      "import { trace_flags_none } from \"@rovixjs/observability\";",
      "import { trace_flags_sampled } from \"@rovixjs/observability\";",
      "import type { tracecontext } from \"@rovixjs/observability\";",
      "traceflags",
      "tracestate",
      "isremote",
      "ratio",
      "import { tracer } from \"@rovixjs/observability\";",
      "version",
      "startspan",
      "startactivespan",
      "import { tracer_token } from \"@rovixjs/observability\";",
      "import type { traceroptions } from \"@rovixjs/observability\";",
      "processors",
      "import type { updowncounter } from \"@rovixjs/observability\";",
      "set"
    ],
    "sections": [
      {
        "id": "packages-covered",
        "title": "Packages Covered"
      },
      {
        "id": "@rovixjslogger-pino",
        "title": "`@rovixjs/logger-pino`",
        "text": "Structured Pino logger wrapper, secret key redaction, serializers, and requestLogger middleware. Total AST-verified exports: **29** (**29** canonical, **0** re-exports)."
      },
      {
        "id": "childloggeroptions",
        "title": "`ChildLoggerOptions`",
        "text": "**Import:** `import type { ChildLoggerOptions } from \"@rovixjs/logger-pino\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `Logger` · `RedactionOptions` · `LogSerializer`"
      },
      {
        "id": "createerrorserializer",
        "title": "`createErrorSerializer`",
        "text": "**Import:** `import { createErrorSerializer } from \"@rovixjs/logger-pino\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `frameworkErrorSerializer` · `redactSecrets` · `createLogger`"
      },
      {
        "id": "createlogger",
        "title": "`createLogger`",
        "text": "**Import:** `import { createLogger } from \"@rovixjs/logger-pino\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `Logger` · `LoggerOptions` · `createLoggingFeature`"
      },
      {
        "id": "createloggingfeature",
        "title": "`createLoggingFeature`",
        "text": "**Import:** `import { createLoggingFeature } from \"@rovixjs/logger-pino\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `LoggingFeatureOptions` · `createLogger` · `LOGGER_TOKEN`"
      },
      {
        "id": "defaultcensor",
        "title": "`DEFAULT_CENSOR`",
        "text": "**Import:** `import { DEFAULT_CENSOR } from \"@rovixjs/logger-pino\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `DEFAULT_REDACT_PATHS` · `resolveRedaction`"
      },
      {
        "id": "defaultredactpaths",
        "title": "`DEFAULT_REDACT_PATHS`",
        "text": "**Import:** `import { DEFAULT_REDACT_PATHS } from \"@rovixjs/logger-pino\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `resolveRedaction` · `DEFAULT_CENSOR` · `redactSecrets`"
      },
      {
        "id": "frameworkerrorserializer",
        "title": "`frameworkErrorSerializer`",
        "text": "**Import:** `import { frameworkErrorSerializer } from \"@rovixjs/logger-pino\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `createErrorSerializer` · `requestSerializer` · `responseSerializer`"
      },
      {
        "id": "getloggertoken",
        "title": "`getLoggerToken`",
        "text": "**Import:** `import { getLoggerToken } from \"@rovixjs/logger-pino\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `LOGGER_TOKEN` · `REQUEST_LOGGER_TOKEN` · `createLoggingFeature`"
      },
      {
        "id": "getrequestlogger",
        "title": "`getRequestLogger`",
        "text": "**Import:** `import { getRequestLogger } from \"@rovixjs/logger-pino\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `setRequestLogger` · `hasRequestLogger` · `requestLogger`"
      },
      {
        "id": "hasrequestlogger",
        "title": "`hasRequestLogger`",
        "text": "**Import:** `import { hasRequestLogger } from \"@rovixjs/logger-pino\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `getRequestLogger` · `setRequestLogger` · `requestLogger`"
      },
      {
        "id": "logbindings",
        "title": "`LogBindings`",
        "text": "**Import:** `import type { LogBindings } from \"@rovixjs/logger-pino\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `Logger` · `ChildLoggerOptions`"
      },
      {
        "id": "logfn",
        "title": "`LogFn`",
        "text": "**Import:** `import type { LogFn } from \"@rovixjs/logger-pino\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `Logger` · `LogLevel` · `createLogger`"
      },
      {
        "id": "logger",
        "title": "`Logger`",
        "text": "**Import:** `import type { Logger } from \"@rovixjs/logger-pino\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createLogger` · `ChildLoggerOptions` · `LogFn`"
      },
      {
        "id": "loggertoken",
        "title": "`LOGGER_TOKEN`",
        "text": "**Import:** `import { LOGGER_TOKEN } from \"@rovixjs/logger-pino\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `getLoggerToken` · `REQUEST_LOGGER_TOKEN` · `createLoggingFeature`"
      },
      {
        "id": "loggeroptions",
        "title": "`LoggerOptions`",
        "text": "**Import:** `import type { LoggerOptions } from \"@rovixjs/logger-pino\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createLogger` · `PrettyOptions` · `RedactionOptions`"
      },
      {
        "id": "loggingfeatureoptions",
        "title": "`LoggingFeatureOptions`",
        "text": "**Import:** `import type { LoggingFeatureOptions } from \"@rovixjs/logger-pino\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createLoggingFeature` · `LoggerOptions` · `LOGGER_TOKEN`"
      },
      {
        "id": "loglevel",
        "title": "`LogLevel`",
        "text": "**Import:** `import type { LogLevel } from \"@rovixjs/logger-pino\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `Logger` · `LoggerOptions` · `createLogger`"
      },
      {
        "id": "logserializer",
        "title": "`LogSerializer`",
        "text": "**Import:** `import type { LogSerializer } from \"@rovixjs/logger-pino\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `createErrorSerializer` · `requestSerializer` · `responseSerializer`"
      },
      {
        "id": "prettyoptions",
        "title": "`PrettyOptions`",
        "text": "**Import:** `import type { PrettyOptions } from \"@rovixjs/logger-pino\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `LoggerOptions` · `createLogger`"
      },
      {
        "id": "redactionoptions",
        "title": "`RedactionOptions`",
        "text": "**Import:** `import type { RedactionOptions } from \"@rovixjs/logger-pino\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `resolveRedaction` · `DEFAULT_REDACT_PATHS` · `DEFAULT_CENSOR`"
      },
      {
        "id": "redactsecrets",
        "title": "`redactSecrets`",
        "text": "**Import:** `import { redactSecrets } from \"@rovixjs/logger-pino\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `DEFAULT_REDACT_PATHS` · `createErrorSerializer` · `requestSerializer`"
      },
      {
        "id": "requestloggertoken",
        "title": "`REQUEST_LOGGER_TOKEN`",
        "text": "**Import:** `import { REQUEST_LOGGER_TOKEN } from \"@rovixjs/logger-pino\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `LOGGER_TOKEN` · `getLoggerToken` · `createLoggingFeature`"
      },
      {
        "id": "requestlogger",
        "title": "`requestLogger`",
        "text": "**Import:** `import { requestLogger } from \"@rovixjs/logger-pino\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `RequestLoggerOptions` · `setRequestLogger` · `getRequestLogger`"
      },
      {
        "id": "requestloggeroptions",
        "title": "`RequestLoggerOptions`",
        "text": "**Import:** `import type { RequestLoggerOptions } from \"@rovixjs/logger-pino\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `requestLogger` · `getRequestLogger` · `Logger`"
      },
      {
        "id": "requestserializer",
        "title": "`requestSerializer`",
        "text": "**Import:** `import { requestSerializer } from \"@rovixjs/logger-pino\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `responseSerializer` · `frameworkErrorSerializer` · `redactSecrets`"
      },
      {
        "id": "resolvedredaction",
        "title": "`ResolvedRedaction`",
        "text": "**Import:** `import type { ResolvedRedaction } from \"@rovixjs/logger-pino\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `resolveRedaction` · `RedactionOptions` · `DEFAULT_CENSOR`"
      },
      {
        "id": "resolveredaction",
        "title": "`resolveRedaction`",
        "text": "**Import:** `import { resolveRedaction } from \"@rovixjs/logger-pino\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `ResolvedRedaction` · `DEFAULT_REDACT_PATHS` · `DEFAULT_CENSOR`"
      },
      {
        "id": "responseserializer",
        "title": "`responseSerializer`",
        "text": "**Import:** `import { responseSerializer } from \"@rovixjs/logger-pino\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `requestSerializer` · `frameworkErrorSerializer`"
      },
      {
        "id": "setrequestlogger",
        "title": "`setRequestLogger`",
        "text": "**Import:** `import { setRequestLogger } from \"@rovixjs/logger-pino\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `getRequestLogger` · `hasRequestLogger` · `requestLogger`"
      },
      {
        "id": "@rovixjsobservability",
        "title": "`@rovixjs/observability`",
        "text": "Tracer, W3C propagation, samplers, MetricsRegistry, cardinality capping, and Prometheus handler. Total AST-verified exports: **90** (**90** canonical, **0** re-exports)."
      },
      {
        "id": "alwaysoff",
        "title": "`ALWAYS_OFF`",
        "text": "**Import:** `import { ALWAYS_OFF } from \"@rovixjs/observability\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `AlwaysOffSampler` · `ALWAYS_ON` · `PARENT_BASED`"
      },
      {
        "id": "alwayson",
        "title": "`ALWAYS_ON`",
        "text": "**Import:** `import { ALWAYS_ON } from \"@rovixjs/observability\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `AlwaysOnSampler` · `ALWAYS_OFF` · `PARENT_BASED` · `createObservabilityManager`"
      },
      {
        "id": "alwaysoffsampler",
        "title": "`AlwaysOffSampler`",
        "text": "**Import:** `import { AlwaysOffSampler } from \"@rovixjs/observability\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `ALWAYS_OFF` · `AlwaysOnSampler` · `Sampler` · `SamplingDecision`"
      },
      {
        "id": "alwaysonsampler",
        "title": "`AlwaysOnSampler`",
        "text": "**Import:** `import { AlwaysOnSampler } from \"@rovixjs/observability\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `ALWAYS_ON` · `AlwaysOffSampler` · `ParentBasedSampler` · `Sampler`"
      },
      {
        "id": "applicationwithuse",
        "title": "`ApplicationWithUse`",
        "text": "**Import:** `import type { ApplicationWithUse } from \"@rovixjs/observability\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `attachObservability` · `observability`"
      },
      {
        "id": "attachobservability",
        "title": "`attachObservability`",
        "text": "**Import:** `import { attachObservability } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `ApplicationWithUse` · `createObservabilityManager` · `observability`"
      },
      {
        "id": "batchspanprocessor",
        "title": "`BatchSpanProcessor`",
        "text": "**Import:** `import { BatchSpanProcessor } from \"@rovixjs/observability\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `BatchSpanProcessorOptions` · `SimpleSpanProcessor` · `SpanProcessor` · `SpanExporter`"
      },
      {
        "id": "batchspanprocessoroptions",
        "title": "`BatchSpanProcessorOptions`",
        "text": "**Import:** `import type { BatchSpanProcessorOptions } from \"@rovixjs/observability\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `BatchSpanProcessor` · `SpanProcessor`"
      },
      {
        "id": "consolemetricexporter",
        "title": "`ConsoleMetricExporter`",
        "text": "**Import:** `import { ConsoleMetricExporter } from \"@rovixjs/observability\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `MetricExporter` · `InMemoryMetricExporter` · `MetricsRegistry`"
      },
      {
        "id": "consolespanexporter",
        "title": "`ConsoleSpanExporter`",
        "text": "**Import:** `import { ConsoleSpanExporter } from \"@rovixjs/observability\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `SpanExporter` · `InMemorySpanExporter` · `SimpleSpanProcessor` · `BatchSpanProcessor`"
      },
      {
        "id": "counter",
        "title": "`Counter`",
        "text": "**Import:** `import type { Counter } from \"@rovixjs/observability\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `MetricsRegistry` · `UpDownCounter` · `CounterValueSnapshot` · `MetricOptions`"
      },
      {
        "id": "countervaluesnapshot",
        "title": "`CounterValueSnapshot`",
        "text": "**Import:** `import type { CounterValueSnapshot } from \"@rovixjs/observability\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `Counter` · `UpDownCounter` · `MetricSnapshot` · `MetricAttributes`"
      },
      {
        "id": "createobservabilityfeature",
        "title": "`createObservabilityFeature`",
        "text": "**Import:** `import { createObservabilityFeature } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `ObservabilityFeatureOptions` · `OBSERVABILITY_TOKEN` · `TRACER_TOKEN` · `METRICS_TOKEN` · `createObservabilityManager`"
      },
      {
        "id": "createobservabilitymanager",
        "title": "`createObservabilityManager`",
        "text": "**Import:** `import { createObservabilityManager } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `ObservabilityManager` · `ObservabilityOptions` · `observability` · `createObservabilityFeature`"
      },
      {
        "id": "createprometheusmetricshandler",
        "title": "`createPrometheusMetricsHandler`",
        "text": "**Import:** `import { createPrometheusMetricsHandler } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `formatPrometheus` · `MetricsRegistry`"
      },
      {
        "id": "createroottracecontext",
        "title": "`createRootTraceContext`",
        "text": "**Import:** `import { createRootTraceContext } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `TraceContext` · `generateTraceId` · `generateSpanId` · `serializeTraceParent`"
      },
      {
        "id": "defaultredactheaders",
        "title": "`DEFAULT_REDACT_HEADERS`",
        "text": "**Import:** `import { DEFAULT_REDACT_HEADERS } from \"@rovixjs/observability\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `sanitizeHeaders` · `DEFAULT_REDACT_QUERY_KEYS`"
      },
      {
        "id": "defaultredactquerykeys",
        "title": "`DEFAULT_REDACT_QUERY_KEYS`",
        "text": "**Import:** `import { DEFAULT_REDACT_QUERY_KEYS } from \"@rovixjs/observability\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `sanitizeQueryString` · `sanitizeUrl` · `DEFAULT_REDACT_HEADERS` · `observability`"
      },
      {
        "id": "disableasynclocalstorage",
        "title": "`disableAsyncLocalStorage`",
        "text": "**Import:** `import { disableAsyncLocalStorage } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `enableAsyncLocalStorage` · `isAsyncLocalStorageEnabled` · `runWithSpan`"
      },
      {
        "id": "enableasynclocalstorage",
        "title": "`enableAsyncLocalStorage`",
        "text": "**Import:** `import { enableAsyncLocalStorage } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `disableAsyncLocalStorage` · `isAsyncLocalStorageEnabled` · `runWithSpan` · `getCurrentSpan`"
      },
      {
        "id": "formatprometheus",
        "title": "`formatPrometheus`",
        "text": "**Import:** `import { formatPrometheus } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `createPrometheusMetricsHandler` · `MetricsRegistry` · `MetricSnapshot`"
      },
      {
        "id": "gauge",
        "title": "`Gauge`",
        "text": "**Import:** `import type { Gauge } from \"@rovixjs/observability\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `UpDownCounter` · `MetricsRegistry` · `MetricType`"
      },
      {
        "id": "generatespanid",
        "title": "`generateSpanId`",
        "text": "**Import:** `import { generateSpanId } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `generateTraceId` · `isValidSpanId` · `createRootTraceContext`"
      },
      {
        "id": "generatetraceid",
        "title": "`generateTraceId`",
        "text": "**Import:** `import { generateTraceId } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `generateSpanId` · `isValidTraceId` · `createRootTraceContext`"
      },
      {
        "id": "getactivespan",
        "title": "`getActiveSpan`",
        "text": "**Import:** `import { getActiveSpan } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `setActiveSpan` · `hasActiveSpan` · `getCurrentSpan` · `getTraceContext`"
      },
      {
        "id": "getcurrentspan",
        "title": "`getCurrentSpan`",
        "text": "**Import:** `import { getCurrentSpan } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `getCurrentTraceContext` · `runWithSpan` · `enableAsyncLocalStorage` · `getActiveSpan`"
      },
      {
        "id": "getcurrenttracecontext",
        "title": "`getCurrentTraceContext`",
        "text": "**Import:** `import { getCurrentTraceContext } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `getCurrentSpan` · `getTraceContext` · `runWithSpan` · `enableAsyncLocalStorage`"
      },
      {
        "id": "getmetricsregistry",
        "title": "`getMetricsRegistry`",
        "text": "**Import:** `import { getMetricsRegistry } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `setMetricsRegistry` · `MetricsRegistry` · `observability`"
      },
      {
        "id": "gettracecontext",
        "title": "`getTraceContext`",
        "text": "**Import:** `import { getTraceContext } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `setTraceContext` · `getCurrentTraceContext` · `getActiveSpan` · `TraceContext`"
      },
      {
        "id": "hasactivespan",
        "title": "`hasActiveSpan`",
        "text": "**Import:** `import { hasActiveSpan } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `getActiveSpan` · `setActiveSpan`"
      },
      {
        "id": "histogram",
        "title": "`Histogram`",
        "text": "**Import:** `import type { Histogram } from \"@rovixjs/observability\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `HistogramOptions` · `HistogramValueSnapshot` · `HistogramBucketSnapshot` · `MetricsRegistry`"
      },
      {
        "id": "histogrambucketsnapshot",
        "title": "`HistogramBucketSnapshot`",
        "text": "**Import:** `import type { HistogramBucketSnapshot } from \"@rovixjs/observability\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `HistogramValueSnapshot` · `Histogram` · `formatPrometheus`"
      },
      {
        "id": "histogramoptions",
        "title": "`HistogramOptions`",
        "text": "**Import:** `import type { HistogramOptions } from \"@rovixjs/observability\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `MetricOptions` · `Histogram` · `MetricsRegistry`"
      },
      {
        "id": "histogramvaluesnapshot",
        "title": "`HistogramValueSnapshot`",
        "text": "**Import:** `import type { HistogramValueSnapshot } from \"@rovixjs/observability\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `Histogram` · `HistogramBucketSnapshot` · `MetricSnapshot`"
      },
      {
        "id": "inmemorymetricexporter",
        "title": "`InMemoryMetricExporter`",
        "text": "**Import:** `import { InMemoryMetricExporter } from \"@rovixjs/observability\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `MetricExporter` · `ConsoleMetricExporter` · `MetricsRegistry`"
      },
      {
        "id": "inmemoryspanexporter",
        "title": "`InMemorySpanExporter`",
        "text": "**Import:** `import { InMemorySpanExporter } from \"@rovixjs/observability\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `SpanExporter` · `ConsoleSpanExporter` · `SimpleSpanProcessor` · `createObservabilityManager`"
      },
      {
        "id": "isasynclocalstorageenabled",
        "title": "`isAsyncLocalStorageEnabled`",
        "text": "**Import:** `import { isAsyncLocalStorageEnabled } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `enableAsyncLocalStorage` · `disableAsyncLocalStorage` · `runWithSpan`"
      },
      {
        "id": "isvalidspanid",
        "title": "`isValidSpanId`",
        "text": "**Import:** `import { isValidSpanId } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `generateSpanId` · `isValidTraceId` · `parseTraceParent`"
      },
      {
        "id": "isvalidtraceid",
        "title": "`isValidTraceId`",
        "text": "**Import:** `import { isValidTraceId } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `generateTraceId` · `isValidSpanId` · `parseTraceParent`"
      },
      {
        "id": "metricattributes",
        "title": "`MetricAttributes`",
        "text": "**Import:** `import type { MetricAttributes } from \"@rovixjs/observability\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `MetricAttributeValue` · `Counter` · `UpDownCounter` · `Histogram`"
      },
      {
        "id": "metricattributevalue",
        "title": "`MetricAttributeValue`",
        "text": "**Import:** `import type { MetricAttributeValue } from \"@rovixjs/observability\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `MetricAttributes` · `SpanAttributeValue`"
      },
      {
        "id": "metricexporter",
        "title": "`MetricExporter`",
        "text": "**Import:** `import type { MetricExporter } from \"@rovixjs/observability\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `InMemoryMetricExporter` · `ConsoleMetricExporter` · `MetricsRegistry` · `MetricSnapshot`"
      },
      {
        "id": "metricoptions",
        "title": "`MetricOptions`",
        "text": "**Import:** `import type { MetricOptions } from \"@rovixjs/observability\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `HistogramOptions` · `MetricsRegistry` · `Counter` · `UpDownCounter`"
      },
      {
        "id": "metricstoken",
        "title": "`METRICS_TOKEN`",
        "text": "**Import:** `import { METRICS_TOKEN } from \"@rovixjs/observability\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `createObservabilityFeature` · `OBSERVABILITY_TOKEN` · `TRACER_TOKEN` · `MetricsRegistry`"
      },
      {
        "id": "metricsnapshot",
        "title": "`MetricSnapshot`",
        "text": "**Import:** `import type { MetricSnapshot } from \"@rovixjs/observability\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `MetricType` · `CounterValueSnapshot` · `HistogramValueSnapshot` · `formatPrometheus`"
      },
      {
        "id": "metricsregistry",
        "title": "`MetricsRegistry`",
        "text": "**Import:** `import { MetricsRegistry } from \"@rovixjs/observability\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `MetricsRegistryOptions` · `Counter` · `Gauge` · `Histogram` · `formatPrometheus`"
      },
      {
        "id": "metricsregistryoptions",
        "title": "`MetricsRegistryOptions`",
        "text": "**Import:** `import type { MetricsRegistryOptions } from \"@rovixjs/observability\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `MetricsRegistry` · `MetricExporter`"
      },
      {
        "id": "metrictype",
        "title": "`MetricType`",
        "text": "**Import:** `import type { MetricType } from \"@rovixjs/observability\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `MetricSnapshot` · `formatPrometheus`"
      },
      {
        "id": "observability",
        "title": "`observability`",
        "text": "**Import:** `import { observability } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `createObservabilityManager` · `attachObservability` · `ObservabilityOptions` · `runWithSpan` · `parseTraceParent`"
      },
      {
        "id": "observabilitytoken",
        "title": "`OBSERVABILITY_TOKEN`",
        "text": "**Import:** `import { OBSERVABILITY_TOKEN } from \"@rovixjs/observability\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `createObservabilityFeature` · `TRACER_TOKEN` · `METRICS_TOKEN` · `ObservabilityManager`"
      },
      {
        "id": "observabilityfeatureoptions",
        "title": "`ObservabilityFeatureOptions`",
        "text": "**Import:** `import type { ObservabilityFeatureOptions } from \"@rovixjs/observability\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createObservabilityFeature` · `ObservabilityOptions` · `ObservabilityManager`"
      },
      {
        "id": "observabilitymanager",
        "title": "`ObservabilityManager`",
        "text": "**Import:** `import type { ObservabilityManager } from \"@rovixjs/observability\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createObservabilityManager` · `attachObservability` · `observability` · `createObservabilityFeature`"
      },
      {
        "id": "observabilityoptions",
        "title": "`ObservabilityOptions`",
        "text": "**Import:** `import type { ObservabilityOptions } from \"@rovixjs/observability\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createObservabilityManager` · `observability` · `attachObservability` · `ObservabilityFeatureOptions`"
      },
      {
        "id": "parentbased",
        "title": "`PARENT_BASED`",
        "text": "**Import:** `import { PARENT_BASED } from \"@rovixjs/observability\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `ParentBasedSampler` · `Tracer` · `ALWAYS_ON` · `ALWAYS_OFF`"
      },
      {
        "id": "parentbasedsampler",
        "title": "`ParentBasedSampler`",
        "text": "**Import:** `import { ParentBasedSampler } from \"@rovixjs/observability\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `PARENT_BASED` · `AlwaysOnSampler` · `TraceIdRatioBasedSampler` · `Sampler`"
      },
      {
        "id": "parsetraceparent",
        "title": "`parseTraceParent`",
        "text": "**Import:** `import { parseTraceParent } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `serializeTraceParent` · `parseTraceState` · `TraceContext` · `observability`"
      },
      {
        "id": "parsetracestate",
        "title": "`parseTraceState`",
        "text": "**Import:** `import { parseTraceState } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `parseTraceParent` · `TraceContext` · `observability`"
      },
      {
        "id": "readablespan",
        "title": "`ReadableSpan`",
        "text": "**Import:** `import type { ReadableSpan } from \"@rovixjs/observability\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `Span` · `SpanImpl` · `SpanProcessor` · `SpanExporter`"
      },
      {
        "id": "redactsecretsinstring",
        "title": "`redactSecretsInString`",
        "text": "**Import:** `import { redactSecretsInString } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `SpanImpl` · `sanitizeUrl` · `sanitizeHeaders`"
      },
      {
        "id": "runwithspan",
        "title": "`runWithSpan`",
        "text": "**Import:** `import { runWithSpan } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `enableAsyncLocalStorage` · `getCurrentSpan` · `observability`"
      },
      {
        "id": "sampler",
        "title": "`Sampler`",
        "text": "**Import:** `import type { Sampler } from \"@rovixjs/observability\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `SamplingResult` · `SamplingDecision` · `AlwaysOnSampler` · `AlwaysOffSampler` · `ParentBasedSampler` · `TraceIdRatioBasedSampler`"
      },
      {
        "id": "samplingdecision",
        "title": "`SamplingDecision`",
        "text": "**Import:** `import { SamplingDecision } from \"@rovixjs/observability\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `SamplingResult` · `Sampler` · `Tracer`"
      },
      {
        "id": "samplingresult",
        "title": "`SamplingResult`",
        "text": "**Import:** `import type { SamplingResult } from \"@rovixjs/observability\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `Sampler` · `SamplingDecision` · `Tracer`"
      },
      {
        "id": "sanitizeheaders",
        "title": "`sanitizeHeaders`",
        "text": "**Import:** `import { sanitizeHeaders } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `DEFAULT_REDACT_HEADERS` · `sanitizeUrl` · `sanitizeQueryString`"
      },
      {
        "id": "sanitizequerystring",
        "title": "`sanitizeQueryString`",
        "text": "**Import:** `import { sanitizeQueryString } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `DEFAULT_REDACT_QUERY_KEYS` · `sanitizeUrl` · `observability`"
      },
      {
        "id": "sanitizeurl",
        "title": "`sanitizeUrl`",
        "text": "**Import:** `import { sanitizeUrl } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `sanitizeQueryString` · `DEFAULT_REDACT_QUERY_KEYS` · `redactSecretsInString`"
      },
      {
        "id": "serializetraceparent",
        "title": "`serializeTraceParent`",
        "text": "**Import:** `import { serializeTraceParent } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `parseTraceParent` · `TraceContext` · `observability`"
      },
      {
        "id": "setactivespan",
        "title": "`setActiveSpan`",
        "text": "**Import:** `import { setActiveSpan } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `getActiveSpan` · `hasActiveSpan` · `setTraceContext`"
      },
      {
        "id": "setmetricsregistry",
        "title": "`setMetricsRegistry`",
        "text": "**Import:** `import { setMetricsRegistry } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `getMetricsRegistry` · `MetricsRegistry` · `observability`"
      },
      {
        "id": "settracecontext",
        "title": "`setTraceContext`",
        "text": "**Import:** `import { setTraceContext } from \"@rovixjs/observability\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `getTraceContext` · `setActiveSpan` · `TraceContext`"
      },
      {
        "id": "simplespanprocessor",
        "title": "`SimpleSpanProcessor`",
        "text": "**Import:** `import { SimpleSpanProcessor } from \"@rovixjs/observability\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `BatchSpanProcessor` · `SpanProcessor` · `SpanExporter` · `createObservabilityManager`"
      },
      {
        "id": "span",
        "title": "`Span`",
        "text": "**Import:** `import type { Span } from \"@rovixjs/observability\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `ReadableSpan` · `SpanImpl` · `Tracer` · `SpanOptions`"
      },
      {
        "id": "spanattributes",
        "title": "`SpanAttributes`",
        "text": "**Import:** `import type { SpanAttributes } from \"@rovixjs/observability\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `SpanAttributeValue` · `ReadableSpan` · `SpanOptions`"
      },
      {
        "id": "spanattributevalue",
        "title": "`SpanAttributeValue`",
        "text": "**Import:** `import type { SpanAttributeValue } from \"@rovixjs/observability\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `SpanAttributes` · `MetricAttributeValue`"
      },
      {
        "id": "spanevent",
        "title": "`SpanEvent`",
        "text": "**Import:** `import type { SpanEvent } from \"@rovixjs/observability\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `Span` · `ReadableSpan` · `SpanImpl`"
      },
      {
        "id": "spanexporter",
        "title": "`SpanExporter`",
        "text": "**Import:** `import type { SpanExporter } from \"@rovixjs/observability\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `InMemorySpanExporter` · `ConsoleSpanExporter` · `SimpleSpanProcessor` · `BatchSpanProcessor`"
      },
      {
        "id": "spanimpl",
        "title": "`SpanImpl`",
        "text": "**Import:** `import { SpanImpl } from \"@rovixjs/observability\";` • **Kind:** `class` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `Span` · `ReadableSpan` · `Tracer` · `redactSecretsInString`"
      },
      {
        "id": "spankind",
        "title": "`SpanKind`",
        "text": "**Import:** `import { SpanKind } from \"@rovixjs/observability\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `SpanOptions` · `ReadableSpan` · `Tracer` · `observability`"
      },
      {
        "id": "spanoptions",
        "title": "`SpanOptions`",
        "text": "**Import:** `import type { SpanOptions } from \"@rovixjs/observability\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `Tracer` · `SpanKind` · `TraceContext`"
      },
      {
        "id": "spanprocessor",
        "title": "`SpanProcessor`",
        "text": "**Import:** `import type { SpanProcessor } from \"@rovixjs/observability\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `SimpleSpanProcessor` · `BatchSpanProcessor` · `Tracer` · `SpanExporter`"
      },
      {
        "id": "spanstatus",
        "title": "`SpanStatus`",
        "text": "**Import:** `import type { SpanStatus } from \"@rovixjs/observability\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `SpanStatusCode` · `Span` · `SpanImpl`"
      },
      {
        "id": "spanstatuscode",
        "title": "`SpanStatusCode`",
        "text": "**Import:** `import { SpanStatusCode } from \"@rovixjs/observability\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `SpanStatus` · `SpanImpl` · `Tracer`"
      },
      {
        "id": "traceflagsnone",
        "title": "`TRACE_FLAGS_NONE`",
        "text": "**Import:** `import { TRACE_FLAGS_NONE } from \"@rovixjs/observability\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `TRACE_FLAGS_SAMPLED` · `TraceContext` · `createRootTraceContext`"
      },
      {
        "id": "traceflagssampled",
        "title": "`TRACE_FLAGS_SAMPLED`",
        "text": "**Import:** `import { TRACE_FLAGS_SAMPLED } from \"@rovixjs/observability\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `TRACE_FLAGS_NONE` · `TraceContext` · `ParentBasedSampler`"
      },
      {
        "id": "tracecontext",
        "title": "`TraceContext`",
        "text": "**Import:** `import type { TraceContext } from \"@rovixjs/observability\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `parseTraceParent` · `serializeTraceParent` · `createRootTraceContext` · `getTraceContext`"
      },
      {
        "id": "traceidratiobasedsampler",
        "title": "`TraceIdRatioBasedSampler`",
        "text": "**Import:** `import { TraceIdRatioBasedSampler } from \"@rovixjs/observability\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `ParentBasedSampler` · `Sampler` · `SamplingDecision`"
      },
      {
        "id": "tracer",
        "title": "`Tracer`",
        "text": "**Import:** `import { Tracer } from \"@rovixjs/observability\";` • **Kind:** `class` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Constructor Parameters:**"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `TracerOptions` · `SpanImpl` · `Span` · `SpanOptions` · `PARENT_BASED`"
      },
      {
        "id": "tracertoken",
        "title": "`TRACER_TOKEN`",
        "text": "**Import:** `import { TRACER_TOKEN } from \"@rovixjs/observability\";` • **Kind:** `const` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `createObservabilityFeature` · `OBSERVABILITY_TOKEN` · `METRICS_TOKEN` · `Tracer`"
      },
      {
        "id": "traceroptions",
        "title": "`TracerOptions`",
        "text": "**Import:** `import type { TracerOptions } from \"@rovixjs/observability\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `Tracer` · `Sampler` · `SpanProcessor`"
      },
      {
        "id": "updowncounter",
        "title": "`UpDownCounter`",
        "text": "**Import:** `import type { UpDownCounter } from \"@rovixjs/observability\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `Gauge` · `MetricsRegistry` · `Counter` · `CounterValueSnapshot`"
      }
    ]
  },
  {
    "slug": "api-cli",
    "title": "API Reference — CLI & Project Initializer",
    "section": "API Reference",
    "description": "Complete AST-verified symbol reference for @rovixjs-internal/cli and create-rovixjs (69 exports).",
    "keywords": [
      "api",
      "cli",
      "create-rovixjs",
      "compileProjectPlan",
      "parseCliArguments"
    ],
    "symbols": [
      "@rovixjs/cli",
      "create-rovixjs",
      "clicommand",
      "[clicommand](#clicommand)",
      "doctorcategory",
      "[doctorcategory](#doctorcategory)",
      "doctordiagnostic",
      "[doctordiagnostic](#doctordiagnostic)",
      "doctordiagnosticstatus",
      "doctorreport",
      "[doctorreport](#doctorreport)",
      "findprojectroot",
      "[findprojectroot](#findprojectroot)",
      "generatecontroller",
      "[generatecontroller](#generatecontroller)",
      "generatedfile",
      "[generatedfile](#generatedfile)",
      "generatefeature",
      "[generatefeature](#generatefeature)",
      "generateguard",
      "[generateguard](#generateguard)",
      "generatemiddleware",
      "[generatemiddleware](#generatemiddleware)",
      "generateoptions",
      "[generateoptions](#generateoptions)",
      "generaterepository",
      "[generaterepository](#generaterepository)",
      "generateresult",
      "[generateresult](#generateresult)",
      "generateroute",
      "[generateroute](#generateroute)",
      "generateservice",
      "[generateservice](#generateservice)",
      "generatevalidator",
      "[generatevalidator](#generatevalidator)",
      "generatormap",
      "[generatormap](#generatormap)",
      "generatortype",
      "[generatortype](#generatortype)",
      "getcliversion",
      "[getcliversion](#getcliversion)",
      "handledoctorcommand",
      "[handledoctorcommand](#handledoctorcommand)",
      "handlegeneratecommand",
      "[handlegeneratecommand](#handlegeneratecommand)",
      "printcliversion",
      "[printcliversion](#printcliversion)",
      "printdoctorhelp",
      "[printdoctorhelp](#printdoctorhelp)",
      "printgeneratehelp",
      "[printgeneratehelp](#printgeneratehelp)",
      "printmainhelp",
      "[printmainhelp](#printmainhelp)",
      "programmingstyle",
      "[programmingstyle](#programmingstyle)",
      "projectcontext",
      "[projectcontext](#projectcontext)",
      "resolveprojectcontext",
      "[resolveprojectcontext](#resolveprojectcontext)",
      "runcli",
      "[runcli](#runcli-@rovixjscli)",
      "rundoctor",
      "[rundoctor](#rundoctor)",
      "rungenerator",
      "[rungenerator](#rungenerator)",
      "import type { clicommand } from \"@rovixjs/cli\";",
      "type",
      "import type { doctorcategory } from \"@rovixjs/cli\";",
      "rovix doctor",
      "import type { doctordiagnostic } from \"@rovixjs/cli\";",
      "interface",
      "rovix doctor --json",
      "category",
      "file",
      "message",
      "remediation",
      "status",
      "title",
      "import type { doctordiagnosticstatus } from \"@rovixjs/cli\";",
      "import type { doctorreport } from \"@rovixjs/cli\";",
      "diagnostics",
      "errorcount",
      "infocount",
      "ishealthy",
      "passcount",
      "projectroot",
      "warncount",
      "import { findprojectroot } from \"@rovixjs/cli\";",
      "function",
      "startdir",
      "import { generatecontroller } from \"@rovixjs/cli\";",
      "options",
      "import type { generatedfile } from \"@rovixjs/cli\";",
      "content",
      "path",
      "import { generatefeature } from \"@rovixjs/cli\";",
      "import { generateguard } from \"@rovixjs/cli\";",
      "import { generatemiddleware } from \"@rovixjs/cli\";",
      "import type { generateoptions } from \"@rovixjs/cli\";",
      "directory",
      "dryrun",
      "name",
      "overwrite",
      "packagescope",
      "style",
      "import { generaterepository } from \"@rovixjs/cli\";",
      "import type { generateresult } from \"@rovixjs/cli\";",
      "error",
      "files",
      "skippedfiles",
      "success",
      "writtenfiles",
      "import { generateroute } from \"@rovixjs/cli\";",
      "import { generateservice } from \"@rovixjs/cli\";",
      "import { generatevalidator } from \"@rovixjs/cli\";",
      "import { generatormap } from \"@rovixjs/cli\";",
      "const",
      "import type { generatortype } from \"@rovixjs/cli\";",
      "import { getcliversion } from \"@rovixjs/cli\";",
      "import { handledoctorcommand } from \"@rovixjs/cli\";",
      "argv",
      "import { handlegeneratecommand } from \"@rovixjs/cli\";",
      "rovix generate",
      "import { printcliversion } from \"@rovixjs/cli\";",
      "rovix v<version>",
      "rovix v${version}",
      "import { printdoctorhelp } from \"@rovixjs/cli\";",
      "import { printgeneratehelp } from \"@rovixjs/cli\";",
      "import { printmainhelp } from \"@rovixjs/cli\";",
      "rovix",
      "import type { programmingstyle } from \"@rovixjs/cli\";",
      "import type { projectcontext } from \"@rovixjs/cli\";",
      "hastypescript",
      "packagejson",
      "packagejsonpath",
      "import { resolveprojectcontext } from \"@rovixjs/cli\";",
      "targetdir",
      "import { runcli } from \"@rovixjs/cli\";",
      "import { rundoctor } from \"@rovixjs/cli\";",
      "import { rungenerator } from \"@rovixjs/cli\";",
      "clioptions",
      "[clioptions](#clioptions)",
      "colors",
      "[colors](#colors)",
      "compileprojectplan",
      "[compileprojectplan](#compileprojectplan)",
      "composepackagejson",
      "[composepackagejson](#composepackagejson)",
      "composetemplatefiles",
      "[composetemplatefiles](#composetemplatefiles)",
      "createstagingsession",
      "[createstagingsession](#createstagingsession)",
      "databasetype",
      "[databasetype](#databasetype)",
      "detectpackagemanager",
      "[detectpackagemanager](#detectpackagemanager)",
      "directoryevaluation",
      "[directoryevaluation](#directoryevaluation)",
      "evaluatedestinationdirectory",
      "generateproject",
      "[generateproject](#generateproject)",
      "getpackagescope",
      "[getpackagescope](#getpackagescope)",
      "gitresult",
      "[gitresult](#gitresult)",
      "initializegitrepository",
      "installresult",
      "[installresult](#installresult)",
      "packagemanager",
      "[packagemanager](#packagemanager)",
      "parsecliarguments",
      "[parsecliarguments](#parsecliarguments)",
      "printhelp",
      "[printhelp](#printhelp)",
      "printplansummary",
      "[printplansummary](#printplansummary)",
      "printsuccesssummary",
      "[printsuccesssummary](#printsuccesssummary)",
      "printwelcomebanner",
      "[printwelcomebanner](#printwelcomebanner)",
      "projectplan",
      "[projectplan](#projectplan)",
      "projectscaffoldresult",
      "[projectscaffoldresult](#projectscaffoldresult)",
      "rendertemplatestodirectory",
      "resolveprojectpath",
      "[resolveprojectpath](#resolveprojectpath)",
      "[runcli](#runcli-create-rovixjs)",
      "runinteractivewizard",
      "[runinteractivewizard](#runinteractivewizard)",
      "runpackagemanagerinstall",
      "sqldialect",
      "[sqldialect](#sqldialect)",
      "stagingsession",
      "[stagingsession](#stagingsession)",
      "startertype",
      "[startertype](#startertype)",
      "templatefile",
      "[templatefile](#templatefile)",
      "templategenerator",
      "[templategenerator](#templategenerator)",
      "validateprojectname",
      "[validateprojectname](#validateprojectname)",
      "validatesymlinkboundary",
      "validationresult",
      "[validationresult](#validationresult)",
      "verifystagingintegrity",
      "import type { clioptions } from \"create-rovixjs\";",
      "projectname",
      "targetdirectory",
      "starter",
      "database",
      "dialect",
      "install",
      "git",
      "planpath",
      "yes",
      "help",
      "version",
      "import { colors } from \"create-rovixjs\";",
      "import { compileprojectplan } from \"create-rovixjs\";",
      "import { composepackagejson } from \"create-rovixjs\";",
      "plan",
      "import { composetemplatefiles } from \"create-rovixjs\";",
      "import { createstagingsession } from \"create-rovixjs\";",
      "destinationdirectory",
      "import type { databasetype } from \"create-rovixjs\";",
      "import { detectpackagemanager } from \"create-rovixjs\";",
      "pnpm --version",
      "yarn --version",
      "import type { directoryevaluation } from \"create-rovixjs\";",
      "allowed",
      "exists",
      "isempty",
      "reason",
      "import { evaluatedestinationdirectory } from \"create-rovixjs\";",
      "targetpath",
      "import { generateproject } from \"create-rovixjs\";",
      "import { getpackagescope } from \"create-rovixjs\";",
      "import type { gitresult } from \"create-rovixjs\";",
      "import { initializegitrepository } from \"create-rovixjs\";",
      "git init",
      "git add -a",
      "git commit -m \"chore: initial commit from rovixjs starter\"",
      "import type { installresult } from \"create-rovixjs\";",
      "import type { packagemanager } from \"create-rovixjs\";",
      "import { parsecliarguments } from \"create-rovixjs\";",
      "import { printhelp } from \"create-rovixjs\";",
      "import { printplansummary } from \"create-rovixjs\";",
      "import { printsuccesssummary } from \"create-rovixjs\";",
      "<pm> run dev",
      "result",
      "import { printwelcomebanner } from \"create-rovixjs\";",
      "import type { projectplan } from \"create-rovixjs\";",
      "installdependencies",
      "initializegit",
      "import type { projectscaffoldresult } from \"create-rovixjs\";",
      "filescreated",
      "installexecuted",
      "installsucceeded",
      "gitinitialized",
      "import { rendertemplatestodirectory } from \"create-rovixjs\";",
      "import { resolveprojectpath } from \"create-rovixjs\";",
      "cwd",
      "import { runcli } from \"create-rovixjs\";",
      "import { runinteractivewizard } from \"create-rovixjs\";",
      "import { runpackagemanagerinstall } from \"create-rovixjs\";",
      "<packagemanager> install",
      "import type { sqldialect } from \"create-rovixjs\";",
      "import type { stagingsession } from \"create-rovixjs\";",
      "stagingdirectory",
      "cleanup",
      "publish",
      "import type { startertype } from \"create-rovixjs\";",
      "import type { templatefile } from \"create-rovixjs\";",
      "import type { templategenerator } from \"create-rovixjs\";",
      "import { validateprojectname } from \"create-rovixjs\";",
      "import { validatesymlinkboundary } from \"create-rovixjs\";",
      "import type { validationresult } from \"create-rovixjs\";",
      "valid",
      "import { verifystagingintegrity } from \"create-rovixjs\";",
      "requiredrelativepaths"
    ],
    "sections": [
      {
        "id": "packages-covered",
        "title": "Packages Covered"
      },
      {
        "id": "@rovixjscli",
        "title": "`@rovixjs/cli`",
        "text": "Programmatic CLI runner, generator templates, and project doctor checkers. Total AST-verified exports: **32** (**32** canonical, **0** re-exports)."
      },
      {
        "id": "clicommand",
        "title": "`CliCommand`",
        "text": "**Import:** `import type { CliCommand } from \"@rovixjs/cli\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `runCli`"
      },
      {
        "id": "doctorcategory",
        "title": "`DoctorCategory`",
        "text": "**Import:** `import type { DoctorCategory } from \"@rovixjs/cli\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `DoctorDiagnostic` · `runDoctor`"
      },
      {
        "id": "doctordiagnostic",
        "title": "`DoctorDiagnostic`",
        "text": "**Import:** `import type { DoctorDiagnostic } from \"@rovixjs/cli\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `DoctorCategory` · `DoctorDiagnosticStatus` · `DoctorReport` · `runDoctor`"
      },
      {
        "id": "doctordiagnosticstatus",
        "title": "`DoctorDiagnosticStatus`",
        "text": "**Import:** `import type { DoctorDiagnosticStatus } from \"@rovixjs/cli\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `DoctorDiagnostic` · `DoctorReport` · `handleDoctorCommand`"
      },
      {
        "id": "doctorreport",
        "title": "`DoctorReport`",
        "text": "**Import:** `import type { DoctorReport } from \"@rovixjs/cli\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `DoctorDiagnostic` · `runDoctor` · `handleDoctorCommand`"
      },
      {
        "id": "findprojectroot",
        "title": "`findProjectRoot`",
        "text": "**Import:** `import { findProjectRoot } from \"@rovixjs/cli\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `resolveProjectContext` · `ProjectContext`"
      },
      {
        "id": "generatecontroller",
        "title": "`generateController`",
        "text": "**Import:** `import { generateController } from \"@rovixjs/cli\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `GenerateOptions` · `GenerateResult` · `generateRoute` · `runGenerator`"
      },
      {
        "id": "generatedfile",
        "title": "`GeneratedFile`",
        "text": "**Import:** `import type { GeneratedFile } from \"@rovixjs/cli\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `GenerateResult` · `runGenerator`"
      },
      {
        "id": "generatefeature",
        "title": "`generateFeature`",
        "text": "**Import:** `import { generateFeature } from \"@rovixjs/cli\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `GenerateOptions` · `GenerateResult` · `runGenerator`"
      },
      {
        "id": "generateguard",
        "title": "`generateGuard`",
        "text": "**Import:** `import { generateGuard } from \"@rovixjs/cli\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `generateMiddleware` · `GenerateOptions` · `GenerateResult` · `runGenerator`"
      },
      {
        "id": "generatemiddleware",
        "title": "`generateMiddleware`",
        "text": "**Import:** `import { generateMiddleware } from \"@rovixjs/cli\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `generateGuard` · `GenerateOptions` · `GenerateResult` · `runGenerator`"
      },
      {
        "id": "generateoptions",
        "title": "`GenerateOptions`",
        "text": "**Import:** `import type { GenerateOptions } from \"@rovixjs/cli\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `GeneratorType` · `ProgrammingStyle` · `GenerateResult` · `runGenerator`"
      },
      {
        "id": "generaterepository",
        "title": "`generateRepository`",
        "text": "**Import:** `import { generateRepository } from \"@rovixjs/cli\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `generateService` · `GenerateOptions` · `GenerateResult` · `runGenerator`"
      },
      {
        "id": "generateresult",
        "title": "`GenerateResult`",
        "text": "**Import:** `import type { GenerateResult } from \"@rovixjs/cli\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `GeneratedFile` · `GenerateOptions` · `runGenerator`"
      },
      {
        "id": "generateroute",
        "title": "`generateRoute`",
        "text": "**Import:** `import { generateRoute } from \"@rovixjs/cli\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `generateController` · `GenerateOptions` · `GenerateResult` · `runGenerator`"
      },
      {
        "id": "generateservice",
        "title": "`generateService`",
        "text": "**Import:** `import { generateService } from \"@rovixjs/cli\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `generateRepository` · `GenerateOptions` · `GenerateResult` · `runGenerator`"
      },
      {
        "id": "generatevalidator",
        "title": "`generateValidator`",
        "text": "**Import:** `import { generateValidator } from \"@rovixjs/cli\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `GenerateOptions` · `GenerateResult` · `runGenerator`"
      },
      {
        "id": "generatormap",
        "title": "`generatorMap`",
        "text": "**Import:** `import { generatorMap } from \"@rovixjs/cli\";` • **Kind:** `const` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `runGenerator` · `GeneratorType`"
      },
      {
        "id": "generatortype",
        "title": "`GeneratorType`",
        "text": "**Import:** `import type { GeneratorType } from \"@rovixjs/cli\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `generatorMap` · `GenerateOptions` · `ProgrammingStyle`"
      },
      {
        "id": "getcliversion",
        "title": "`getCliVersion`",
        "text": "**Import:** `import { getCliVersion } from \"@rovixjs/cli\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `printCliVersion` · `runCli`"
      },
      {
        "id": "handledoctorcommand",
        "title": "`handleDoctorCommand`",
        "text": "**Import:** `import { handleDoctorCommand } from \"@rovixjs/cli\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `runDoctor` · `printDoctorHelp` · `DoctorReport` · `runCli`"
      },
      {
        "id": "handlegeneratecommand",
        "title": "`handleGenerateCommand`",
        "text": "**Import:** `import { handleGenerateCommand } from \"@rovixjs/cli\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `printGenerateHelp` · `runGenerator` · `resolveProjectContext` · `GenerateOptions`"
      },
      {
        "id": "printcliversion",
        "title": "`printCliVersion`",
        "text": "**Import:** `import { printCliVersion } from \"@rovixjs/cli\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `getCliVersion` · `runCli`"
      },
      {
        "id": "printdoctorhelp",
        "title": "`printDoctorHelp`",
        "text": "**Import:** `import { printDoctorHelp } from \"@rovixjs/cli\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `handleDoctorCommand` · `runDoctor`"
      },
      {
        "id": "printgeneratehelp",
        "title": "`printGenerateHelp`",
        "text": "**Import:** `import { printGenerateHelp } from \"@rovixjs/cli\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `handleGenerateCommand` · `generatorMap`"
      },
      {
        "id": "printmainhelp",
        "title": "`printMainHelp`",
        "text": "**Import:** `import { printMainHelp } from \"@rovixjs/cli\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `runCli` · `printGenerateHelp` · `printDoctorHelp`"
      },
      {
        "id": "programmingstyle",
        "title": "`ProgrammingStyle`",
        "text": "**Import:** `import type { ProgrammingStyle } from \"@rovixjs/cli\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `GenerateOptions` · `GeneratorType`"
      },
      {
        "id": "projectcontext",
        "title": "`ProjectContext`",
        "text": "**Import:** `import type { ProjectContext } from \"@rovixjs/cli\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `resolveProjectContext` · `findProjectRoot`"
      },
      {
        "id": "resolveprojectcontext",
        "title": "`resolveProjectContext`",
        "text": "**Import:** `import { resolveProjectContext } from \"@rovixjs/cli\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `findProjectRoot` · `ProjectContext` · `runDoctor` · `handleGenerateCommand`"
      },
      {
        "id": "runcli-@rovixjscli",
        "title": "`runCli` (`@rovixjs/cli`)",
        "text": "**Import:** `import { runCli } from \"@rovixjs/cli\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `handleGenerateCommand` · `handleDoctorCommand` · `printMainHelp` · `printCliVersion`"
      },
      {
        "id": "rundoctor",
        "title": "`runDoctor`",
        "text": "**Import:** `import { runDoctor } from \"@rovixjs/cli\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `DoctorReport` · `DoctorDiagnostic` · `handleDoctorCommand` · `resolveProjectContext`"
      },
      {
        "id": "rungenerator",
        "title": "`runGenerator`",
        "text": "**Import:** `import { runGenerator } from \"@rovixjs/cli\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `generatorMap` · `GenerateOptions` · `GenerateResult` · `handleGenerateCommand`"
      },
      {
        "id": "create-rovixjs",
        "title": "`create-rovixjs`",
        "text": "Programmatic project initializer, CLI plan parser, wizard prompts, templates, and safe staging. Total AST-verified exports: **37** (**37** canonical, **0** re-exports)."
      },
      {
        "id": "clioptions",
        "title": "`CliOptions`",
        "text": "**Import:** `import type { CliOptions } from \"create-rovixjs\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `parseCliArguments` · `compileProjectPlan` · `runInteractiveWizard` · `ProjectPlan`"
      },
      {
        "id": "colors",
        "title": "`colors`",
        "text": "**Import:** `import { colors } from \"create-rovixjs\";` • **Kind:** `const` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `printWelcomeBanner` · `printPlanSummary` · `printSuccessSummary`"
      },
      {
        "id": "compileprojectplan",
        "title": "`compileProjectPlan`",
        "text": "**Import:** `import { compileProjectPlan } from \"create-rovixjs\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `CliOptions` · `ProjectPlan` · `parseCliArguments` · `validateProjectName`"
      },
      {
        "id": "composepackagejson",
        "title": "`composePackageJson`",
        "text": "**Import:** `import { composePackageJson } from \"create-rovixjs\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `getPackageScope` · `composeTemplateFiles` · `ProjectPlan`"
      },
      {
        "id": "composetemplatefiles",
        "title": "`composeTemplateFiles`",
        "text": "**Import:** `import { composeTemplateFiles } from \"create-rovixjs\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `TemplateFile` · `composePackageJson` · `renderTemplatesToDirectory` · `generateProject`"
      },
      {
        "id": "createstagingsession",
        "title": "`createStagingSession`",
        "text": "**Import:** `import { createStagingSession } from \"create-rovixjs\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `StagingSession` · `verifyStagingIntegrity` · `generateProject`"
      },
      {
        "id": "databasetype",
        "title": "`DatabaseType`",
        "text": "**Import:** `import type { DatabaseType } from \"create-rovixjs\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `StarterType` · `SqlDialect` · `ProjectPlan`"
      },
      {
        "id": "detectpackagemanager",
        "title": "`detectPackageManager`",
        "text": "**Import:** `import { detectPackageManager } from \"create-rovixjs\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `PackageManager` · `runPackageManagerInstall` · `compileProjectPlan`"
      },
      {
        "id": "directoryevaluation",
        "title": "`DirectoryEvaluation`",
        "text": "**Import:** `import type { DirectoryEvaluation } from \"create-rovixjs\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `evaluateDestinationDirectory`"
      },
      {
        "id": "evaluatedestinationdirectory",
        "title": "`evaluateDestinationDirectory`",
        "text": "**Import:** `import { evaluateDestinationDirectory } from \"create-rovixjs\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `DirectoryEvaluation` · `validateSymlinkBoundary` · `generateProject`"
      },
      {
        "id": "generateproject",
        "title": "`generateProject`",
        "text": "**Import:** `import { generateProject } from \"create-rovixjs\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `ProjectPlan` · `ProjectScaffoldResult` · `evaluateDestinationDirectory` · `createStagingSession` · `verifyStagingIntegrity`"
      },
      {
        "id": "getpackagescope",
        "title": "`getPackageScope`",
        "text": "**Import:** `import { getPackageScope } from \"create-rovixjs\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `composePackageJson` · `ProjectPlan` · `compileProjectPlan`"
      },
      {
        "id": "gitresult",
        "title": "`GitResult`",
        "text": "**Import:** `import type { GitResult } from \"create-rovixjs\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `initializeGitRepository` · `ProjectScaffoldResult`"
      },
      {
        "id": "initializegitrepository",
        "title": "`initializeGitRepository`",
        "text": "**Import:** `import { initializeGitRepository } from \"create-rovixjs\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `GitResult` · `generateProject`"
      },
      {
        "id": "installresult",
        "title": "`InstallResult`",
        "text": "**Import:** `import type { InstallResult } from \"create-rovixjs\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `runPackageManagerInstall` · `ProjectScaffoldResult`"
      },
      {
        "id": "packagemanager",
        "title": "`PackageManager`",
        "text": "**Import:** `import type { PackageManager } from \"create-rovixjs\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `detectPackageManager` · `runPackageManagerInstall` · `ProjectPlan`"
      },
      {
        "id": "parsecliarguments",
        "title": "`parseCliArguments`",
        "text": "**Import:** `import { parseCliArguments } from \"create-rovixjs\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Example:**"
      },
      {
        "text": "**Related APIs:** `CliOptions` · `compileProjectPlan` · `runCli` · `printHelp`"
      },
      {
        "id": "printhelp",
        "title": "`printHelp`",
        "text": "**Import:** `import { printHelp } from \"create-rovixjs\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `parseCliArguments` · `runCli`"
      },
      {
        "id": "printplansummary",
        "title": "`printPlanSummary`",
        "text": "**Import:** `import { printPlanSummary } from \"create-rovixjs\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `ProjectPlan` · `printSuccessSummary` · `runCli`"
      },
      {
        "id": "printsuccesssummary",
        "title": "`printSuccessSummary`",
        "text": "**Import:** `import { printSuccessSummary } from \"create-rovixjs\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `ProjectScaffoldResult` · `generateProject` · `printPlanSummary`"
      },
      {
        "id": "printwelcomebanner",
        "title": "`printWelcomeBanner`",
        "text": "**Import:** `import { printWelcomeBanner } from \"create-rovixjs\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `runCli` · `printPlanSummary` · `printSuccessSummary`"
      },
      {
        "id": "projectplan",
        "title": "`ProjectPlan`",
        "text": "**Import:** `import type { ProjectPlan } from \"create-rovixjs\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `CliOptions` · `compileProjectPlan` · `generateProject` · `ProjectScaffoldResult`"
      },
      {
        "id": "projectscaffoldresult",
        "title": "`ProjectScaffoldResult`",
        "text": "**Import:** `import type { ProjectScaffoldResult } from \"create-rovixjs\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `generateProject` · `printSuccessSummary` · `ProjectPlan`"
      },
      {
        "id": "rendertemplatestodirectory",
        "title": "`renderTemplatesToDirectory`",
        "text": "**Import:** `import { renderTemplatesToDirectory } from \"create-rovixjs\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `composeTemplateFiles` · `generateProject` · `verifyStagingIntegrity`"
      },
      {
        "id": "resolveprojectpath",
        "title": "`resolveProjectPath`",
        "text": "**Import:** `import { resolveProjectPath } from \"create-rovixjs\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `validateProjectName` · `validateSymlinkBoundary` · `compileProjectPlan`"
      },
      {
        "id": "runcli-create-rovixjs",
        "title": "`runCli` (`create-rovixjs`)",
        "text": "**Import:** `import { runCli } from \"create-rovixjs\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `parseCliArguments` · `compileProjectPlan` · `runInteractiveWizard` · `generateProject`"
      },
      {
        "id": "runinteractivewizard",
        "title": "`runInteractiveWizard`",
        "text": "**Import:** `import { runInteractiveWizard } from \"create-rovixjs\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `ProjectPlan` · `CliOptions` · `compileProjectPlan` · `runCli`"
      },
      {
        "id": "runpackagemanagerinstall",
        "title": "`runPackageManagerInstall`",
        "text": "**Import:** `import { runPackageManagerInstall } from \"create-rovixjs\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `InstallResult` · `detectPackageManager` · `generateProject`"
      },
      {
        "id": "sqldialect",
        "title": "`SqlDialect`",
        "text": "**Import:** `import type { SqlDialect } from \"create-rovixjs\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `DatabaseType` · `ProjectPlan` · `composePackageJson`"
      },
      {
        "id": "stagingsession",
        "title": "`StagingSession`",
        "text": "**Import:** `import type { StagingSession } from \"create-rovixjs\";` • **Kind:** `interface` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `createStagingSession` · `verifyStagingIntegrity`"
      },
      {
        "id": "startertype",
        "title": "`StarterType`",
        "text": "**Import:** `import type { StarterType } from \"create-rovixjs\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `ProjectPlan` · `DatabaseType` · `composeTemplateFiles`"
      },
      {
        "id": "templatefile",
        "title": "`TemplateFile`",
        "text": "**Import:** `import type { TemplateFile } from \"create-rovixjs\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `TemplateGenerator` · `composeTemplateFiles`"
      },
      {
        "id": "templategenerator",
        "title": "`TemplateGenerator`",
        "text": "**Import:** `import type { TemplateGenerator } from \"create-rovixjs\";` • **Kind:** `type` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Related APIs:** `TemplateFile` · `ProjectPlan` · `composeTemplateFiles`"
      },
      {
        "id": "validateprojectname",
        "title": "`validateProjectName`",
        "text": "**Import:** `import { validateProjectName } from \"create-rovixjs\";` • **Kind:** `function` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `ValidationResult` · `compileProjectPlan` · `runInteractiveWizard`"
      },
      {
        "id": "validatesymlinkboundary",
        "title": "`validateSymlinkBoundary`",
        "text": "**Import:** `import { validateSymlinkBoundary } from \"create-rovixjs\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `evaluateDestinationDirectory` · `resolveProjectPath`"
      },
      {
        "id": "validationresult",
        "title": "`ValidationResult`",
        "text": "**Import:** `import type { ValidationResult } from \"create-rovixjs\";` • **Kind:** `interface` · **Stability:** Public · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "text": "**Related APIs:** `validateProjectName`"
      },
      {
        "id": "verifystagingintegrity",
        "title": "`verifyStagingIntegrity`",
        "text": "**Import:** `import { verifyStagingIntegrity } from \"create-rovixjs\";` • **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "text": "**Related APIs:** `createStagingSession` · `generateProject`"
      }
    ]
  }
];

export type SearchCategory = "all" | "guides" | "styles" | "tutorials" | "api" | "cli" | "troubleshooting";

function matchesSearchCategory(doc: SearchDocEntry, category: SearchCategory): boolean {
  if (category === "all") return true;
  if (category === "styles") return doc.section === "Programming Styles";
  if (category === "tutorials") return doc.section === "Tutorials";
  if (category === "api") return doc.section === "API Reference";
  if (category === "cli") return doc.section === "CLI & Tooling";
  if (category === "troubleshooting") return doc.slug === "troubleshooting";
  return (
    doc.section !== "Programming Styles" &&
    doc.section !== "Tutorials" &&
    doc.section !== "API Reference" &&
    doc.section !== "CLI & Tooling"
  );
}

export function searchDocs(query: string, category: SearchCategory = "all"): SearchResult[] {
  if (!query || query.trim().length === 0) return [];
  const q = query.toLowerCase().trim();
  const terms = q.split(/\s+/).filter(Boolean);
  const scored: { result: SearchResult; score: number }[] = [];

  for (const doc of DOCS_SEARCH_INDEX) {
    if (!matchesSearchCategory(doc, category)) continue;
    const titleLow = doc.title.toLowerCase();
    const sectionLow = doc.section.toLowerCase();
    const descLow = doc.description.toLowerCase();
    const keywordsLow = doc.keywords.map((k) => k.toLowerCase());
    const symbolsLow = doc.symbols;

    const fullHaystack = [
      titleLow,
      sectionLow,
      descLow,
      ...keywordsLow,
      ...symbolsLow,
      ...doc.sections.map((s) => `${s.title || ""} ${s.text || ""}`.toLowerCase()),
    ].join(" ");

    if (!terms.every((t) => fullHaystack.includes(t))) {
      continue;
    }

    let score = 0;
    let matchContext = doc.description;

    if (titleLow === q) {
      score += 120;
      matchContext = `Title match: ${doc.title} — ${doc.description}`;
    } else if (titleLow.includes(q)) {
      score += 90;
      matchContext = `Title match: ${doc.title} — ${doc.description}`;
    }

    const kwExact = keywordsLow.some((k) => k === q);
    const kwMatch = keywordsLow.some((k) => k.includes(q));
    if (kwExact || kwMatch) {
      score += kwExact ? 80 : 60;
      if (score < 90) {
        matchContext = `Keyword match in ${doc.section} — ${doc.description}`;
      }
    }

    const symMatch = symbolsLow.find((sym) => sym.includes(q));
    if (symMatch) {
      score += symMatch === q ? 70 : 45;
      if (score < 80) {
        matchContext = `API / symbol match: ${symMatch} — ${doc.description}`;
      }
    }

    if (descLow.includes(q)) {
      score += 40;
    }

    let matchedAnchorId: string | undefined;
    for (const sec of doc.sections) {
      const secTitleLow = sec.title?.toLowerCase() || "";
      const secTextLow = sec.text?.toLowerCase() || "";
      if (terms.every((t) => secTitleLow.includes(t))) {
        score += 50;
        if (!matchedAnchorId && sec.id) {
          matchedAnchorId = sec.id;
        }
        if (score < 85) {
          matchContext = `Section: ${sec.title} — ${sec.text?.slice(0, 100) || ""}`;
        }
        break;
      }
      if (secTextLow.includes(q)) {
        score += 25;
        if (!matchedAnchorId && sec.id) {
          matchedAnchorId = sec.id;
        }
        if (score < 70) {
          const idx = secTextLow.indexOf(q);
          const start = Math.max(0, idx - 40);
          const end = Math.min(sec.text!.length, idx + 80);
          matchContext = `"...${sec.text!.slice(start, end)}..."`;
        }
        break;
      }
    }

    if (score === 0) {
      // Multi-term cross-field match
      score = 15;
    }

    scored.push({
      score,
      result: {
        slug: doc.slug,
        ...(matchedAnchorId ? { anchorId: matchedAnchorId } : {}),
        title: doc.title,
        section: doc.section,
        matchContext,
      },
    });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.map((item) => item.result);
}
