// AUTO-GENERATED from docs/**/*.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocNavSummary } from "./types.js";

export interface SearchResult {
  slug: string;
  title: string;
  section: string;
  matchContext: string;
}

export const ALL_DOCS_SUMMARY: DocNavSummary[] = [
  {
    "slug": "overview",
    "title": "Documentation Overview",
    "section": "Getting Started",
    "description": "Architecture overview, value priorities, 14-package inventory, verified benchmark metrics, and learning path for RovixJS.",
    "status": "stable"
  },
  {
    "slug": "package-identity",
    "title": "Package Identity & Status",
    "section": "Getting Started",
    "description": "Canonical reference of all 14 RovixJS workspace packages (@rovixjs-internal/* and create-rovixjs), private 0.0.0 status, and planned public @rovixjs/* release model.",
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
    "slug": "framework-comparison",
    "title": "Framework Comparison",
    "section": "Getting Started",
    "description": "Factual architectural comparison across Express, Fastify, NestJS, and RovixJS without unverified external benchmarks.",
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
  }
];

interface SearchDocEntry {
  slug: string;
  title: string;
  section: string;
  description: string;
  keywords: string[];
  sections: { title?: string; text?: string }[];
}

const DOCS_SEARCH_INDEX: SearchDocEntry[] = [
  {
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
    "sections": [
      {
        "title": "1. What Is RovixJS?",
        "text": "RovixJS is an independent, performance-oriented Node.js backend framework written in strict TypeScript with pure ECMAScript Modules (`ESM`, `NodeNext`)."
      },
      {
        "text": "RovixJS is intentionally **not**:"
      },
      {
        "title": "Core Identity & Design Priorities",
        "text": "According to the canonical architecture specification (`ROVIXJS_MASTER_SPEC.md` and `AGENTS.md`), RovixJS prioritizes engineering trade-offs in strict order:"
      },
      {
        "text": "Every feature reflects these priorities:"
      },
      {
        "title": "2. Publication Status Notice"
      },
      {
        "title": "3. Verified Package Ecosystem (14 Implemented Packages)"
      },
      {
        "title": "4. Observed Benchmark Evidence (`benchmarks/results/optimized.json`)",
        "text": "The committed Phase 10 benchmark artifact (`benchmarks/results/optimized.json`, recorded on Node.js on Windows x64, 20 connections, 1,500 ms per HTTP test after 500 ms warmup) measures isolated microbenchmarks separately from live local TCP"
      },
      {
        "text": "No external framework (`Express`, `Fastify`, `Hono`, `NestJS`) raw benchmark dataset is committed or claimed here."
      },
      {
        "title": "5. Learning Path"
      }
    ]
  },
  {
    "slug": "package-identity",
    "title": "Package Identity & Status",
    "section": "Getting Started",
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
    "sections": [
      {
        "title": "1. What Is This & Why Does It Matter?",
        "text": "RovixJS is organized as a 14-package TypeScript ESM monorepo. Before installing dependencies or copying import paths into an application, you need to know the exact difference between:"
      },
      {
        "text": "This distinction prevents broken `npm install` assumptions and clarifies how local monorepo development, tarball consumption, and generated starter projects work today."
      },
      {
        "title": "2. Canonical Package Inventory (`packages/*`)",
        "text": "Every manifest in `packages/*/package.json` currently declares `\"version\": \"0.0.0\"` and `\"private\": true`:"
      },
      {
        "title": "3. Planned or Deferred Packages (Do Not Import Today)",
        "text": "The architecture specification and roadmap reference additional package concepts that **do not exist in `packages/`** and are **not implemented**:"
      },
      {
        "title": "4. Distribution Models Explained"
      },
      {
        "title": "5. How Should Documentation Imports Be Read?",
        "text": "Code examples in guides show `@rovixjs/*` imports (matching `--package-scope @rovixjs`) or `@rovixjs-internal/*` when explicitly illustrating monorepo/tarball usage:"
      },
      {
        "title": "6. Next Steps"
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
    "sections": [
      {
        "title": "1. What Is This & Why Does It Exist?",
        "text": "`create-rovixjs` is the official project initializer for RovixJS. Instead of assembling `tsconfig.json`, ESM module resolution, Vitest setup, health endpoints, database wiring, and lifecycle shutdown boilerplate by hand, `create-rovixjs` va"
      },
      {
        "title": "2. Publication Status & How to Run Today"
      },
      {
        "title": "Option A: Run from the Local RovixJS Monorepo",
        "text": "Clone and build the framework monorepo, then invoke `create-rovixjs` directly via Node.js:"
      },
      {
        "text": "Because packages are currently unpublished, passing `--skip-install` lets you link or install packed tarballs (`.packages/*.tgz`) from the local workspace before running `npm run typecheck` and `npm test`."
      },
      {
        "title": "Option B: Intended Public CLI Invocation (After Publication)",
        "text": "Once `create-rovixjs` and `@rovixjs/*` are published to npm:"
      },
      {
        "title": "3. Exact Supported CLI Flags & Options (`create-rovixjs`)",
        "text": "All flags below are verified against `packages/create-rovixjs/src/args.ts` and `create-rovixjs --help`:"
      },
      {
        "title": "4. Verified CLI Examples",
        "text": "All 12 examples below match `packages/create-rovixjs/src/args.ts` and `packages/create-rovixjs/src/wizard.ts` (replace `create-rovixjs` with `node packages/create-rovixjs/bin/create-rovixjs.js` when running directly inside a local monorepo "
      },
      {
        "text": "Example `project-plan.json`:"
      },
      {
        "title": "5. Interactive Wizard Prompts",
        "text": "When invoked without `--yes` or `--plan`, the interactive wizard prompts in sequence (`packages/create-rovixjs/src/wizard.ts`):"
      },
      {
        "title": "6. Transactional Staging & Existing Directory Policy",
        "text": "To protect existing work and prevent partial scaffolds:"
      },
      {
        "title": "7. Next Steps"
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
    "sections": [
      {
        "title": "1. Quick Start via CLI",
        "text": "Scaffold a minimal project from a local RovixJS monorepo checkout (using `--skip-install` while packages are private at `0.0.0`, then linking local tarballs or workspace deps):"
      },
      {
        "text": "A minimal starter generates a clean feature-oriented application with configuration validation, `createNodeHttpApplication`, health probes (`/health/live`, `/health/ready`), `bodyParser: true`, and `observability: observability()`."
      },
      {
        "title": "2. Minimal Server Example (Verified Contracts)",
        "text": "Every handler in RovixJS takes a **single** `context` argument (`HandlerContext` / `RouteContext`) and returns an `HttpResponse` (either via `ctx.json(...)` or `jsonResponse(...)` from `@rovixjs/http`)."
      },
      {
        "title": "3. How It Works Internally"
      },
      {
        "title": "4. Verifying With `curl`"
      },
      {
        "title": "5. Common Mistakes to Avoid"
      },
      {
        "title": "6. Next Steps"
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
    "sections": [
      {
        "title": "1. What Is This & Why Does It Exist?",
        "text": "RovixJS organizes backends by **domain feature** (`src/features/<feature>`) rather than global type-grouped folders (`controllers/`, `services/`). Co-locating a feature's routes, handlers/controllers, services, schemas, and `defineFeature(."
      },
      {
        "title": "2. Canonical Feature-Oriented Layout",
        "text": "Projects scaffolded with `create-rovixjs --starter database` follow this topology:"
      },
      {
        "title": "3. Verified Bootstrap & Feature Examples"
      },
      {
        "title": "Configuration (`src/config/app.config.ts`)",
        "text": "`createConfigurationSnapshot(definition)` takes **one** configuration definition object and returns `Promise<ConfigurationSnapshot<T>>`. Values are read via `config.get()` (zero arguments):"
      },
      {
        "title": "Feature Providers & Routes (`src/features/users/`)",
        "text": "Providers are registered with `defineProvider({ provide, useClass | useValue | factory | useExisting, inject? })`, and handlers accept a **single** `(ctx)` parameter:"
      },
      {
        "title": "Entry Point (`src/server.ts`)",
        "text": "Use `app.listen(port, host)` and `app.shutdown()` (never `app.start()`):"
      },
      {
        "text": "*(Note: When writing TypeScript with `\"moduleResolution\": \"NodeNext\"`, relative imports use `.js` extensions even for `.ts` source files.)*"
      },
      {
        "title": "4. Next Steps"
      }
    ]
  },
  {
    "slug": "framework-comparison",
    "title": "Framework Comparison",
    "section": "Getting Started",
    "description": "Factual architectural comparison across Express, Fastify, NestJS, and RovixJS without unverified external benchmarks.",
    "keywords": [
      "comparison",
      "nestjs",
      "fastify",
      "express",
      "zero-decorator",
      "architecture"
    ],
    "sections": [
      {
        "title": "1. Architectural Philosophy vs Other Node.js Frameworks",
        "text": "RovixJS is an independent Node.js TypeScript backend framework designed to combine clear feature structure with low runtime overhead and zero decorator reflection. Rather than copying another framework wholesale, it makes distinct trade-off"
      },
      {
        "title": "2. Why RovixJS Avoids Decorators and `reflect-metadata`",
        "text": "Decorator metadata (`experimentalDecorators` + `emitDecoratorMetadata` + `reflect-metadata`) tightly couples runtime dependency resolution to compiler emission order, interfaces erased at runtime, and global reflection registries."
      },
      {
        "text": "In RovixJS:"
      },
      {
        "title": "3. Benchmarks & Evidence Policy",
        "text": "RovixJS publishes reproducible in-repo benchmark results in `benchmarks/results/optimized.json` and `benchmarks/results/latest.json` (run via `pnpm benchmark`). Because cross-framework microbenchmarks depend heavily on payload, middleware c"
      },
      {
        "text": "See [Documentation Overview](/docs/overview) for the exact recorded RovixJS HTTP and microbenchmark figures."
      },
      {
        "title": "4. Next Steps"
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
    "sections": [
      {
        "title": "1. What Is This & Why Does It Exist?",
        "text": "RovixJS provides a built-in dependency injection (DI) container and modular `defineFeature()` boundary system **without NestJS-style decorators or `reflect-metadata`**."
      },
      {
        "text": "Why?"
      },
      {
        "title": "2. Tokens (`createToken` & Class Constructors)",
        "text": "Every provider is keyed by a `ProviderToken<T>`:"
      },
      {
        "title": "3. Registering Providers with `defineProvider`",
        "text": "`@rovixjs/core` exports **one** unified factory function, `defineProvider(options)` (never `defineClassProvider`, `defineValueProvider`, `defineFactoryProvider`, or `defineAliasProvider`):"
      },
      {
        "title": "Class Constructor Metadata (`static readonly inject`)",
        "text": "Classes with zero constructor parameters need no metadata. Classes with constructor parameters either:"
      },
      {
        "text": "Missing dependency metadata on a class taking constructor arguments throws `ProviderMetadataError` (`ROVIX_DI_METADATA_MISSING`) at startup."
      },
      {
        "title": "4. Provider Scopes (`singleton`, `request`, `transient`)"
      },
      {
        "title": "Scope Safety Invariant (`ProviderScopeError`)",
        "text": "A `\"singleton\"` provider **cannot** depend on a `\"request\"`-scoped provider (that would leak request state across unrelated users). Core detects this during graph compilation and throws `ProviderScopeError` (`ROVIX_DI_SCOPE_VIOLATION`)."
      },
      {
        "title": "5. Modular Boundaries with `defineFeature`",
        "text": "Group cohesive providers and routes into features using `defineFeature(...)`. Features use **`name: string`** (not `id`)."
      },
      {
        "title": "6. Testability & `overrides`",
        "text": "Tests can replace or disable features or individual providers using `overrides` on `createApplication` / `createNodeHttpApplication`, unless a provider is marked `final: true` (attempting to override a final provider throws `ProviderOverrid"
      },
      {
        "title": "7. Real Core DI & Feature Error Reference",
        "text": "Every error class below is exported directly from `@rovixjs/core`:"
      },
      {
        "title": "8. Next Steps"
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
    "sections": [
      {
        "title": "1. What Is This & Why Does RovixJS Separate Core and HTTP Lifecycles?",
        "text": "RovixJS intentionally **decouples Core application orchestration from HTTP transport**. As defined in `ADR-027`:"
      },
      {
        "title": "2. Core Application State Machine (`ApplicationState`)",
        "text": "Defined in `packages/core/src/lifecycle.ts`:"
      },
      {
        "title": "Exact Core Transitions (`isLifecycleTransitionAllowed`)"
      },
      {
        "title": "3. Node HTTP Server State Machine (`HttpServerState`)",
        "text": "Defined in `packages/http/src/index.ts` and implemented on `NodeHttpServerAdapter` (`packages/node/src/index.ts`):"
      },
      {
        "title": "How `createNodeHttpApplication` Bridges Both Lifecycles",
        "text": "When you use `createNodeHttpApplication()` (aliased as `createApplication()`):"
      },
      {
        "title": "4. Rollback, Timeouts, and Invalid Transitions"
      },
      {
        "title": "5. Complete Runnable Example (Readiness Probe + Signal Shutdown)"
      },
      {
        "title": "6. Common Mistakes to Avoid"
      },
      {
        "title": "7. Next Steps"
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
    "sections": [
      {
        "title": "1. What Is This & Why Does It Exist?",
        "text": "Reading raw `process.env[\"PORT\"]` strings scattered across route handlers causes silent type bugs, missing-variable crashes late in production, and accidental secret leaks in error logs."
      },
      {
        "text": "`@rovixjs/core` validates application configuration **once during initialization** and freezes the result inside an immutable `ConfigurationSnapshot<T>` with built-in secret path redaction."
      },
      {
        "title": "2. Actual API Contract (`packages/core/src/configuration.ts`)"
      },
      {
        "title": "3. Complete Configuration Example"
      },
      {
        "title": "4. Error Diagnostics & Validation Guarantees"
      },
      {
        "title": "5. Next Steps"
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
    "sections": [
      {
        "title": "1. What Is This & Why Does It Exist?",
        "text": "HTTP transport, request routing, and middleware pipelines form the request hot path of every backend service. RovixJS splits them across three focused packages:"
      },
      {
        "title": "2. How Routing Works Internally",
        "text": "When `createRouter(configure, options)` or `createNodeHttpApplication()` initializes, routes are compiled into **method-specific tries** (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS`) with strict deterministic precedence (inde"
      },
      {
        "title": "Measured Router Benchmark Evidence (`benchmarks/results/optimized.json`)",
        "text": "In isolated in-memory microbenchmarks (excluding TCP/socket I/O, recorded on Node.js Windows x64), compiled trie lookup measured:"
      },
      {
        "title": "3. Handler Signatures & `HandlerContext` (`RouteContext`)",
        "text": "Every route handler in RovixJS takes a **single** `context` argument (`ctx`) and returns an `HttpResponse` (or `Promise<HttpResponse>`). Middleware takes **two** arguments `(ctx, next)`:"
      },
      {
        "title": "Important Path & Router Options (`RouterOptions`)"
      },
      {
        "title": "4. Context & Response Reference"
      },
      {
        "title": "Context Properties & Helpers (`DefaultHandlerContext`)"
      },
      {
        "title": "5. Class Controllers (`defineController` & `registerController`)"
      },
      {
        "title": "6. Common Mistakes to Avoid"
      },
      {
        "title": "7. Next Steps"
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
    "sections": [
      {
        "title": "1. What Is This & Why Does It Exist?",
        "text": "Incoming Node.js HTTP request streams (`ctx.request.body: AsyncIterable<Uint8Array>`) can only be consumed once, and buffering unbounded request bodies exposes servers to out-of-memory denial-of-service attacks."
      },
      {
        "text": "RovixJS implements a **zero-dependency streaming body engine** inside `@rovixjs/http`:"
      },
      {
        "title": "2. Enabling Automatic Body Parsing vs On-Demand Parsing"
      },
      {
        "title": "Option A: Application-Wide Middleware (`bodyParser`)",
        "text": "Enable automatic parsing for requests carrying `content-type`, `content-length`, or `transfer-encoding` (excluding `GET`, `HEAD`, `OPTIONS`):"
      },
      {
        "text": "Or mount `createBodyParserMiddleware(options)` / `bodyParser(options)` selectively on a route group:"
      },
      {
        "title": "Option B: Lazy On-Demand Helpers on `HandlerContext` (`ctx`)",
        "text": "Inside any handler, call format-specific helpers directly (`packages/router/src/index.ts`):"
      },
      {
        "title": "3. Standalone Functions & Default Constants (`@rovixjs/http`)",
        "text": "*(Note: `@rovixjs/security` also re-exports convenience wrappers `readBody`, `readJsonBody`, `readTextBody`, `defaultMaxBodyBytes`, and `requestTimeout(ms)`.)*"
      },
      {
        "title": "4. Common Mistakes to Avoid"
      },
      {
        "title": "5. Next Steps"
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
    "sections": [
      {
        "title": "1. What Is This & Why Does It Exist?",
        "text": "Validating untrusted input (`body`, `query`, `params`, `headers`) in every handler manually creates inconsistent error responses and brittle runtime type casts. `@rovixjs/validation` provides a dependency-free validation layer supporting:"
      },
      {
        "text": "When validation fails, `@rovixjs/validation` throws a typed `ValidationError` (HTTP `400 Bad Request`, error code `ROVIX_VALIDATION_ERROR`) formatted cleanly into RFC 7807 Problem Details with structured `invalidParams` paths (`packages/htt"
      },
      {
        "title": "2. Actual Exported API (`@rovixjs/validation`)"
      },
      {
        "title": "3. Route Validation Middleware Example",
        "text": "`createValidationMiddleware` automatically calls `ctx.parseBody()` if `options.body` is configured and `ctx.body` has not been parsed yet (`packages/validation/src/validate.ts` lines 111-129):"
      },
      {
        "title": "4. RFC 7807 Problem Details Error Response",
        "text": "When `createValidationMiddleware` rejects invalid input, `createHttpErrorHandler` (configured automatically in `createNodeHttpApplication`) returns HTTP `400` (`Content-Type: application/problem+json; charset=utf-8`):"
      },
      {
        "text": "Notice that `createValidationMiddleware` prefixes each issue's path with its request segment (`\"body\"`, `\"query\"`, `\"params\"`, or `\"headers\"`)."
      },
      {
        "title": "5. Direct Imperative Validation (`validateRequest`)",
        "text": "Outside HTTP middleware (such as background workers or CLI inputs), use `validateRequest(input, schema)`:"
      },
      {
        "text": "*(If a `ValidatorFunction` throws a standard `Error`, `compileValidator` converts it into a `ValidationResult` failure issue, and `validateRequest` throws `ValidationError`.)*"
      },
      {
        "title": "6. Next Steps"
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
    "sections": [
      {
        "title": "1. What Is This & Where Are the Security Boundaries? (`ADR-019`, `ADR-030`)",
        "text": "`@rovixjs/security` provides dependency-free, application-layer HTTP defenses:"
      },
      {
        "title": "2. Composing Security Middleware (`securityPreset`)"
      },
      {
        "title": "3. Feature Details & Security Invariants"
      },
      {
        "title": "Security Headers (`securityHeaders`)",
        "text": "By default (`defaultSecurityHeaders`), `securityHeaders()` sets:"
      },
      {
        "text": "`strict-transport-security` and `content-security-policy` (or `content-security-policy-report-only` when `reportOnly: true`) are added whenever their configuration objects are supplied (`packages/security/src/headers.ts`)."
      },
      {
        "title": "CORS (`cors`)"
      },
      {
        "title": "CSRF (`csrf`)",
        "text": "Intended for **ambient cookie-authenticated browser requests** (not needed for stateless `Authorization: Bearer` APIs):"
      },
      {
        "title": "Proxy Trust (`compileProxyTrust`, `resolveClientIp`, `resolveClientProtocol`)",
        "text": "By default, `trustProxy` is `false` so spoofable `x-forwarded-for` / `x-forwarded-proto` headers are **ignored**. When behind trusted load balancers:"
      },
      {
        "title": "Rate Limiting (`rateLimit` & `MemoryRateLimitStore`)"
      },
      {
        "title": "4. Common Mistakes to Avoid"
      },
      {
        "title": "5. Next Steps"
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
    "sections": [
      {
        "title": "1. What Is This & Why Does It Exist (`ADR-017`, `ADR-031`)?",
        "text": "Database pools and ODM connections hold sockets, file descriptors, and background heartbeats that must open reliably during startup, fail cleanly when misconfigured, never leak credentials in logs, and drain before exit."
      },
      {
        "text": "Following **ADR-017 (ORM Independence)**, `@rovixjs/database` does **not** wrap your ORM in a proprietary query facade or lowest-common-denominator repository class. Instead, it manages **connection lifecycle, DI tokens, secret redaction, a"
      },
      {
        "title": "2. Support Matrix & Architectural Boundaries"
      },
      {
        "title": "Transactions & Schema Migrations"
      },
      {
        "title": "3. Core Database Primitives (`@rovixjs/database`)"
      },
      {
        "title": "4. Multi-Connection Registry & Readiness Health Probe Example"
      },
      {
        "title": "5. Common Mistakes to Avoid"
      },
      {
        "title": "6. Next Steps"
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
    "sections": [
      {
        "title": "1. What Is This & Why Does It Exist?",
        "text": "`@rovixjs/db-drizzle` integrates Drizzle ORM (`drizzle-orm/node-postgres`, `drizzle-orm/mysql2`, `drizzle-orm/better-sqlite3`, etc.) cleanly into RovixJS's DI container and reverse-order lifecycle cleanup (`ADR-017`, `ADR-031`) while leavin"
      },
      {
        "title": "2. Exported API (`@rovixjs/db-drizzle`)"
      },
      {
        "title": "3. Complete Drizzle Feature & DI Service Example"
      },
      {
        "title": "4. Transactions & Migrations (Native Drizzle)"
      },
      {
        "title": "5. Next Steps"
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
    "sections": [
      {
        "title": "1. What Is This & Why Does It Exist?",
        "text": "`@rovixjs/db-prisma` manages `PrismaClient` connection (`$connect()`), graceful disconnection (`$disconnect()`) during Core shutdown, secret-redacted startup diagnostics, and health checks without wrapping Prisma's generated type-safe clien"
      },
      {
        "title": "2. Exported API (`@rovixjs/db-prisma`)"
      },
      {
        "title": "3. Complete Prisma Feature & DI Example",
        "text": "`options.client` in `createPrismaFeature` accepts an instantiated `PrismaClient`, a constructor `PrismaClient`, or a factory `(opts) => PrismaClient`:"
      },
      {
        "title": "4. Transactions & Migrations (Native Prisma)"
      },
      {
        "title": "5. Next Steps"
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
    "sections": [
      {
        "title": "1. What Is This & Why Does It Exist?",
        "text": "Standard Mongoose usage often relies on the global `mongoose.connect()` singleton, which leaks connections across parallel test suites and prevents connecting cleanly to two distinct MongoDB databases in one process."
      },
      {
        "text": "`@rovixjs/db-mongoose` binds **isolated Mongoose `Connection` instances** (`mongoose.createConnection()`) and per-model DI tokens into Core's application container (`ADR-031`), disposing connections automatically during `app.shutdown()`."
      },
      {
        "title": "2. Exact Verified Contracts (`@rovixjs/db-mongoose`)"
      },
      {
        "title": "3. Complete Mongoose Feature & Model Injection Example",
        "text": "`models` **must be an array** of `MongooseModelDefinition` objects `{ name, schema, collection?, token? }`:"
      },
      {
        "title": "4. Transactions & Replica Sets",
        "text": "Multi-document MongoDB transactions (`await session.withTransaction(...)` via `connection.startSession()`) require a **MongoDB Replica Set** (single standalone `mongod` instances do not support transactions). Check connection readiness and "
      },
      {
        "title": "5. Next Steps"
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
    "sections": [
      {
        "title": "1. What Is This & Why Does It Exist?",
        "text": "Production backends require two coordinated capabilities when failures happen:"
      },
      {
        "title": "2. Typed HTTP Errors (`@rovixjs/http`) & RFC 7807 Format",
        "text": "All 13 HTTP exception classes extend `HttpError`:"
      },
      {
        "title": "Actual Problem Details Payload Shape (`packages/http/src/errors.ts`)",
        "text": "`createHttpErrorHandler({ environment, logger? })` formats thrown errors with `type` anchored at `https://rovixjs.dev/errors/${statusCode}`:"
      },
      {
        "text": "In `\"production\"` (`environment: \"production\"`), any `5xx` or unhandled non-`HttpError` returns `\"Internal Server Error\"` (`status: 500`, generic message) with **zero** internal stack trace or root cause leakage to HTTP clients, while deliv"
      },
      {
        "title": "3. Structured Pino Logging (`@rovixjs/logger-pino`)"
      },
      {
        "title": "4. Next Steps"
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
    "sections": [
      {
        "title": "1. What Is This & Why Does It Exist (`ADR-035`)?",
        "text": "`@rovixjs/observability` provides dependency-free (Node built-ins only) distributed tracing, W3C Trace Context propagation (`traceparent`, `tracestate`), OpenTelemetry-aligned HTTP metrics, Prometheus text exposition (`/metrics`), and autom"
      },
      {
        "title": "2. Key Exported API (`@rovixjs/observability`)"
      },
      {
        "title": "3. Complete Observability Wiring & `/metrics` Endpoint Example"
      },
      {
        "title": "Standard HTTP Metrics Recorded Automatically (`middleware.ts`)",
        "text": "Route labels always normalize to `ctx.route.path` (e.g. `/api/orders/:id`) or `\"UNMATCHED\"` — **never** raw URLs with arbitrary IDs, preventing cardinality DoS (`ADR-035`). Query strings sanitize sensitive keys matching `DEFAULT_REDACT_QUER"
      },
      {
        "title": "4. Common Mistakes to Avoid"
      },
      {
        "title": "5. Next Steps"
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
    "sections": [
      {
        "title": "1. Two-Tier CLI Architecture (`ADR-032`, `ADR-036`)",
        "text": "RovixJS splits scaffolding and in-project developer tooling cleanly into two packages:"
      },
      {
        "text": "Neither CLI duplicates package-manager lifecycle commands — generated apps run `dev`, `build`, `start`, `typecheck`, `test`, and ORM commands (`db:generate`, `db:migrate`, etc.) via normal scripts."
      },
      {
        "title": "2. Project Initializer: `create-rovixjs`"
      },
      {
        "title": "Supported Options (`packages/create-rovixjs/src/args.ts`)"
      },
      {
        "title": "Database Starter File Layouts (`packages/create-rovixjs/src/templates/*`)",
        "text": "*(Unsupported flags such as `--template`, `--db`, or `--pm` do not exist and are rejected by the argument parser.)*"
      },
      {
        "title": "3. Developer CLI: `rovix` (`@rovixjs-internal/cli`)",
        "text": "Run via package manager exec (`pnpm exec rovix`, `npm exec -- rovix`, `yarn rovix`) or `npm run generate -- ...`:"
      },
      {
        "title": "Top-Level Commands",
        "text": "*(Commands like `rovix generate module`, `rovix inspect:di`, `rovix dev`, or `rovix migrate` do **not** exist.)*"
      },
      {
        "title": "Exact Supported Generator Types (`8` Types)",
        "text": "*(Verify exact `validators` path in generated output using `--dry-run` before writing.)*"
      },
      {
        "title": "Generator Flags (`packages/cli/src/commands/generate.ts`)"
      },
      {
        "title": "Examples"
      },
      {
        "title": "4. `rovix doctor` Diagnostics (`packages/cli/src/commands/doctor.ts`)",
        "text": "`rovix doctor` never edits files or hits the network. It validates:"
      },
      {
        "title": "5. Next Steps"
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
    "sections": [
      {
        "title": "1. What We Are Building",
        "text": "In this tutorial you will build a feature-oriented, production-structured Users CRUD API (`GET`, `POST`, `PUT`, `DELETE`) backed by RovixJS's dependency injection container, `createValidationMiddleware`, typed `HttpError` responses, and aut"
      },
      {
        "title": "2. Folder Topology (`src/features/users/`)"
      },
      {
        "title": "3. Step 1: Request Validation Schemas (`src/features/users/users.schema.ts`)",
        "text": "`createValidationMiddleware` accepts Zod schemas (Zod v3.24+ implements Standard Schema v1 `~standard`), Valibot, ArkType, native `ValidationSchema` objects, or validator functions. Here is a zero-external-dependency Standard Schema v1 impl"
      },
      {
        "title": "4. Step 2: Domain Service with Constructor DI (`src/features/users/users.service.ts`)",
        "text": "In a Drizzle-backed app, inject `getDrizzleToken()` directly using `static readonly inject` (see [Drizzle ORM Guide](/docs/drizzle-orm)). For a standalone runnable walkthrough, here is the repository/service contract:"
      },
      {
        "title": "5. Step 3: Controller with Single-Argument `(ctx)` Handlers (`src/features/users/users.controller.ts`)",
        "text": "Every action method accepts **one** `RouteContext<NodeHttpRequest>` parameter (`ctx`) and reads validated payloads using `getValidatedData(...)` from `@rovixjs/validation`:"
      },
      {
        "title": "6. Step 4: Feature Definition (`src/features/users/users.feature.ts`)",
        "text": "Wire providers with `defineProvider` and attach `createValidationMiddleware` cleanly per route:"
      },
      {
        "title": "7. Step 5: Application Bootstrap & Server Startup (`src/app.ts`, `src/server.ts`)"
      },
      {
        "title": "8. Step 6: Verifying with `curl` & Vitest",
        "text": "In Vitest (`tests/users.test.ts`), bind an ephemeral port via `await app.listen(0, \"127.0.0.1\")` and clean up in `afterAll(() => app.shutdown())` (never `app.start()`):"
      },
      {
        "title": "9. Next Steps"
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
    "sections": [
      {
        "title": "1. Functional Context Slices vs Class Constructor DI",
        "text": "RovixJS gives first-class support to both architectural styles on the same DI container (`ADR-029`, `ADR-033`):"
      },
      {
        "title": "2. Functional Pattern Example"
      },
      {
        "title": "3. Class Layered Pattern Example (`Repository -> Service -> Controller`)",
        "text": "Use `getDrizzleToken()` and unified `defineProvider(...)` (`@rovixjs/core`):"
      },
      {
        "title": "4. Next Steps"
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
    "sections": [
      {
        "title": "1. What Is This & Why Does It Exist?",
        "text": "RovixJS does not ship an opaque authentication package (`@rovixjs/auth` is **Planned / Deferred**). Instead, authentication and RBAC authorization are implemented cleanly as typed `HttpMiddleware` functions (`(ctx, next) => ...`) that verif"
      },
      {
        "title": "2. Implementing Stateless Bearer Auth & Role Guards",
        "text": "Notice every middleware takes **two** parameters `(ctx, next)`, and every route handler takes **one** parameter `(ctx)`:"
      },
      {
        "title": "3. RFC 7807 Responses for Auth Failures",
        "text": "When `authGuard` or `requireRole` throws `UnauthorizedError` or `ForbiddenError`, `createHttpErrorHandler` returns:"
      },
      {
        "text": "*(Notice `ctx.state` is a fresh `Object.create(null)` dictionary per request, preventing cross-request contamination and prototype pollution.)*"
      },
      {
        "title": "4. Common Mistakes to Avoid"
      },
      {
        "title": "5. Next Steps"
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
    "sections": [
      {
        "title": "1. What Is This & Why Does It Exist?",
        "text": "Unbounded list endpoints return entire tables at once, causing high memory usage and slow SQL queries. Production list APIs need:"
      },
      {
        "title": "2. Complete Validated Pagination Implementation",
        "text": "Use `createValidationMiddleware({ query: ... })` and `getValidatedData<{ query: PaginationQuery }>(ctx)` alongside single-argument `(ctx)` handlers (`createNodeHttpApplication`):"
      },
      {
        "title": "3. Verification & Invalid Query Error Format",
        "text": "An invalid `sort` key triggers `ValidationError` (`400 Bad Request`, `application/problem+json`):"
      },
      {
        "title": "4. Common Mistakes to Avoid"
      },
      {
        "title": "5. Next Steps"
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
    "sections": [
      {
        "title": "1. What Is This & Why Does It Exist?",
        "text": "Database drivers throw low-level exceptions containing internal table names, constraint names, and engine codes (such as PostgreSQL `23505` unique violation or `23503` foreign key violation). Because RovixJS exposes native ORM clients witho"
      },
      {
        "title": "2. Database Driver Error Mapping"
      },
      {
        "title": "3. Error Translator Implementation & DI Service Wiring",
        "text": "Notice how `getDrizzleToken()` provides the Drizzle DI token and `createLoggingFeature({ options: { level, redact } })` places `level`/`redact` inside `options`:"
      },
      {
        "title": "4. Client Response vs Internal Log Separation",
        "text": "Client receives a sanitized RFC 7807 `409 Conflict` payload (`type: \"https://rovixjs.dev/errors/409\"`), while `createHttpErrorHandler`'s `onError(event)` delivers `event.error` (including `.cause`) and `event.correlationId` to Pino for inte"
      },
      {
        "title": "5. Next Steps"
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
    "sections": [
      {
        "title": "1. What Is This & Why Does It Exist?",
        "text": "Because RovixJS avoids mutable global singletons, multiple independent applications can execute concurrently inside the same Vitest worker without port collisions or leaking database pools."
      },
      {
        "title": "2. Two Recommended Testing Strategies"
      },
      {
        "title": "Pattern A: Fast In-Memory Handler Tests (`app.handle`)",
        "text": "Test routes, middleware, validation, and Problem Details error responses **without opening a TCP port** by initializing the app and calling `app.handle(...)` (notice `createHttpErrorHandler` catches route/middleware errors at the Node serve"
      },
      {
        "title": "Pattern B: Ephemeral TCP Socket Integration Tests (`port: 0`)",
        "text": "Test full HTTP headers, streaming body parsing, RFC 7807 error handler serialization, `securityHeaders`, `rateLimit`, and graceful shutdown over real sockets using **`await app.listen(0, \"127.0.0.1\")`** and **`await app.shutdown()`** (never"
      },
      {
        "title": "3. Database Mocking & Credential Safety",
        "text": "Use `createMockDatabaseAdapter` from `@rovixjs/database` (or factory mocks with `createDrizzleFeature` / `createPrismaFeature`) when running offline integration suites without external PostgreSQL/MongoDB instances."
      },
      {
        "title": "4. Framework Monorepo Verification Commands",
        "text": "Inside the RovixJS framework repository (`C:/Users/TONMOY/Documents/rovixjs`), tests currently run **561 passing unit/integration tests across 39 test files** (`pnpm test`), plus package ESM consumer verification (`pnpm validate:packages`)."
      },
      {
        "title": "5. Next Steps"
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
    "sections": [
      {
        "title": "1. Deployment Checklist & Infrastructure Boundaries (`ADR-019`)",
        "text": "RovixJS handles application lifecycle, RFC 7807 error sanitization (`NODE_ENV=production`), security headers, single-process rate limiting, and graceful HTTP/DB draining."
      },
      {
        "text": "In production, always deploy RovixJS behind an edge reverse proxy / load balancer (Nginx, Caddy, Cloudflare, AWS ALB) responsible for:"
      },
      {
        "title": "2. Production Entry Point (`src/server.ts`)"
      },
      {
        "title": "3. Reverse Proxy (`nginx`) & Kubernetes Health Probes",
        "text": "Configure Nginx to forward protocol and client IP cleanly (`trustProxy` matches the Nginx proxy IP/CIDR):"
      },
      {
        "text": "Kubernetes probes (`terminationGracePeriodSeconds` should exceed RovixJS `shutdownTimeoutMs`):"
      },
      {
        "title": "4. Production Build & Execution Checklist"
      },
      {
        "title": "5. Next Steps"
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
    "sections": [
      {
        "title": "1. Dependency Injection & Feature Graph Errors (`@rovixjs/core`)"
      },
      {
        "title": "`ProviderCycleError` (`ROVIX_CORE_PROVIDER_CYCLE`)"
      },
      {
        "title": "`ProviderMetadataError` (`ROVIX_DI_METADATA_MISSING`)"
      },
      {
        "title": "`ProviderScopeError` (`ROVIX_DI_SCOPE_VIOLATION`)"
      },
      {
        "title": "`FeatureVisibilityError` (`ROVIX_FEATURE_VISIBILITY_ERROR`)"
      },
      {
        "title": "`ProviderOverrideError` (`ROVIX_DI_OVERRIDE_FORBIDDEN`)"
      },
      {
        "title": "2. Lifecycle & HTTP Server Errors (`@rovixjs/core`, `@rovixjs/node`)"
      },
      {
        "title": "`LifecycleStateError` (`ROVIX_CORE_INVALID_LIFECYCLE_STATE`)"
      },
      {
        "title": "`HttpServerStartupError` / `EADDRINUSE`"
      },
      {
        "title": "Confused About Missing `app.start()` or `\"running\"` State"
      },
      {
        "title": "3. Routing, Body Parsing & Validation Errors"
      },
      {
        "title": "`RouteDefinitionError`: Catch-All Parameter Error"
      },
      {
        "title": "Handler `(req, ctx)` Parameter Type Error"
      },
      {
        "title": "`PayloadTooLargeError` (`413`) or `ValidationError` (`400`)"
      },
      {
        "title": "4. CLI & Local Package Installation"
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
    "sections": [
      {
        "title": "1. Repository Architecture & Source-of-Truth Hierarchy",
        "text": "Contributors must respect the authoritative hierarchy defined in `AGENTS.md`:"
      },
      {
        "title": "2. Package Dependency Direction Rules",
        "text": "Package boundaries are enforced strictly across the monorepo (`ROVIXJS_MASTER_SPEC.md`):"
      },
      {
        "title": "3. Git & Collaboration Rules"
      },
      {
        "title": "4. Verification Commands Before Committing"
      },
      {
        "title": "Framework Monorepo (`rovixjs`)"
      },
      {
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
    "sections": [
      {
        "title": "1. Core Engine (`@rovixjs-internal/core`) — 74 Exports"
      },
      {
        "title": "2. Transport-Neutral HTTP (`@rovixjs-internal/http`) — 92 Exports"
      },
      {
        "title": "3. Radix Routing & Controllers (`@rovixjs-internal/router`) — 69 Exports"
      },
      {
        "title": "4. Node.js HTTP Adapter (`@rovixjs-internal/node`) — 104 Exports"
      },
      {
        "title": "5. Validation (`@rovixjs-internal/validation`) — 17 Exports"
      },
      {
        "title": "6. Security (`@rovixjs-internal/security`) — 31 Exports"
      },
      {
        "title": "7. Database Contracts & Adapters (`database`, `db-drizzle`, `db-prisma`, `db-mongoose`)"
      },
      {
        "title": "`@rovixjs-internal/database` — 47 Exports"
      },
      {
        "title": "`@rovixjs-internal/db-drizzle` — 15 Exports"
      },
      {
        "title": "`@rovixjs-internal/db-prisma` — 15 Exports"
      },
      {
        "title": "`@rovixjs-internal/db-mongoose` — 25 Exports"
      },
      {
        "title": "8. Logging & Observability (`logger-pino`, `observability`)"
      },
      {
        "title": "`@rovixjs-internal/logger-pino` — 29 Exports"
      },
      {
        "title": "`@rovixjs-internal/observability` — 90 Exports"
      },
      {
        "title": "9. CLI & Project Scaffolding (`cli`, `create-rovixjs`)"
      },
      {
        "title": "`@rovixjs-internal/cli` — 32 Exports"
      },
      {
        "title": "`create-rovixjs` — 37 Exports"
      }
    ]
  }
];

export function searchDocs(query: string): SearchResult[] {
  if (!query || query.trim().length === 0) return [];
  const q = query.toLowerCase().trim();
  const results: SearchResult[] = [];

  for (const doc of DOCS_SEARCH_INDEX) {
    let matched = false;
    let matchContext = doc.description;

    if (doc.title.toLowerCase().includes(q)) {
      matched = true;
      matchContext = `Title match: ${doc.title} — ${doc.description}`;
    } else if (doc.keywords.some((k) => k.toLowerCase().includes(q))) {
      matched = true;
      matchContext = `Keyword match in ${doc.section} — ${doc.description}`;
    } else if (doc.description.toLowerCase().includes(q)) {
      matched = true;
      matchContext = doc.description;
    } else {
      for (const sec of doc.sections) {
        if (sec.title?.toLowerCase().includes(q)) {
          matched = true;
          matchContext = `Section: ${sec.title} — ${sec.text?.slice(0, 100) || ""}`;
          break;
        }
        if (sec.text?.toLowerCase().includes(q)) {
          matched = true;
          const idx = sec.text.toLowerCase().indexOf(q);
          const start = Math.max(0, idx - 40);
          const end = Math.min(sec.text.length, idx + 80);
          matchContext = `"...${sec.text.slice(start, end)}..."`;
          break;
        }
      }
    }

    if (matched) {
      results.push({
        slug: doc.slug,
        title: doc.title,
        section: doc.section,
        matchContext,
      });
    }
  }

  return results;
}
