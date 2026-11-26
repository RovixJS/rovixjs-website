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
  symbols: string[];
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
    "symbols": [
      "esm",
      "nodenext",
      "@injectable()",
      "reflect-metadata",
      "rovixjs_master_spec.md",
      "agents.md",
      "(ctx) => ctx.json(...)",
      "static readonly inject = [token] as const",
      "defineprovider({ provide, useclass, inject })",
      "@rovixjs-internal/core",
      "@rovixjs-internal/http",
      "@rovixjs-internal/router",
      "@rovixjs-internal/node",
      "node:http",
      "payloadtoolargeerror",
      "object.create(null)",
      "\"version\": \"0.0.0\"",
      "\"private\": true",
      "@rovixjs-internal/*",
      "create-rovixjs",
      "@rovixjs/*",
      "run your first rovixjs http server in 5 minutes",
      "build validated, security-hardened json apis",
      "connect drizzle, prisma, or mongoose cleanly",
      "core",
      "http",
      "router",
      "node",
      "security",
      "validation",
      "database",
      "db-drizzle",
      "db-prisma",
      "db-mongoose",
      "logger-pino",
      "observability",
      "cli",
      "benchmarks/results/optimized.json",
      "lifecycle",
      "3,263.14 req/s",
      "6.09 ms",
      "8.41 ms",
      "/api/health",
      "4,141.24 req/s",
      "4.81 ms",
      "7.55 ms",
      "/api/users/:id?page=1",
      "3,935.93 req/s",
      "5.06 ms",
      "8.17 ms",
      "3,130.39 req/s",
      "6.36 ms",
      "9.92 ms",
      "457,966.18 ops/s",
      "2.0 µs",
      "0.002 ms",
      "222,266.16 ops/s",
      "4.3 µs",
      "0.0043 ms",
      "309,177.86 ops/s",
      "3.1 µs",
      "0.0031 ms",
      "3,365,169.97 ops/s",
      "0.1 µs",
      "0.0001 ms",
      "1,468,360.71 ops/s",
      "0.5 µs",
      "0.0005 ms",
      "express",
      "fastify",
      "hono",
      "nestjs",
      "applicationstate",
      "httpserverstate",
      "createconfigurationsnapshot",
      "defineprovider",
      "definefeature",
      "httperror",
      "routecontext",
      "definecontroller",
      "composemiddleware",
      "~standard",
      "weakmap",
      "adr-017",
      "databaseregistry",
      "@rovixjs-internal/logger-pino",
      "x-request-id",
      "traceparent",
      "asynclocalstorage",
      "rovix doctor"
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
        "text": "RovixJS is intentionally **not**:"
      },
      {
        "title": "Core Identity & Design Priorities",
        "text": "According to the canonical architecture specification (`ROVIXJS_MASTER_SPEC.md` and `AGENTS.md`), RovixJS prioritizes engineering trade-offs in strict order:"
      },
      {
        "text": "Every architectural choice reflects these priorities:"
      },
      {
        "title": "2. Publication Status Notice",
        "text": "**Workspace Package Naming & Preview Status**: All 14 workspace packages are currently `\"version\": \"0.0.0\"` with `\"private\": true` under the `@rovixjs-internal/*` scope (plus unscoped `create-rovixjs`). Runnable examples"
      },
      {
        "title": "3. Where Should I Start?"
      },
      {
        "title": "4. Verified Package Ecosystem (14 Implemented Packages)"
      },
      {
        "title": "5. Observed Benchmark Evidence (`benchmarks/results/optimized.json`)",
        "text": "The committed Phase 10 benchmark artifact (`benchmarks/results/optimized.json`, recorded on Node.js on Windows x64, 20 connections, 1,500 ms per HTTP test after 500 ms warmup) measures isolated microbenchmarks separately"
      },
      {
        "text": "No external framework (`Express`, `Fastify`, `Hono`, `NestJS`) raw benchmark dataset is committed or claimed here."
      },
      {
        "title": "6. Seven Structured Learning Paths"
      },
      {
        "title": "Path 1 — Getting Started",
        "text": "**Package Identity & Status** — Understand private workspace packages vs intended public npm scope. • **Installation & Setup** — Verify Node.js prerequisites and scaffold locally with `create-rovixjs`."
      },
      {
        "title": "Path 2 — Core Concepts",
        "text": "**Application Lifecycle** — 6-state Core `ApplicationState`, 6-state `HttpServerState`, startup rollback, and **Worker & Graceful Drain Service**. • **Configuration Management** — `createConfigurationSnapshot`, immutable"
      },
      {
        "title": "Path 3 — HTTP, Routing, Validation & Security",
        "text": "**HTTP Contracts & Error Handling** — Response builders, query parsing, `HttpError` hierarchy, RFC 7807 Problem Details, and **Account Problem-Details API**. • **HTTP & Routing** — Dual radix tries, `RouteContext`, `defi"
      },
      {
        "title": "Path 4 — Database Integration",
        "text": "**Database Integration** — `ADR-017` native-client architecture, `DatabaseRegistry`, health checks, mock adapter, and **Persistent Notes Feature**. • **ORM/ODM Guides**: Drizzle ORM, Prisma ORM, and Mongoose ODM."
      },
      {
        "title": "Path 5 — Observability & Logging",
        "text": "**Logging & Error Correlation** — `@rovixjs-internal/logger-pino`, secret redaction, request loggers, and `X-Request-Id`. • **Observability, Tracing & Metrics** — W3C `traceparent`, `AsyncLocalStorage` spans, Prometheus "
      },
      {
        "title": "Path 6 — CLI & Practical Tutorials",
        "text": "**CLI & Generators** — Complete options, 8 generators, `rovix doctor`, generated file trees, and 5 step-by-step CLI tutorials. • **Production Patterns & Tutorials**: Users CRUD Tutorial, CRUD Patterns, Authentication & G"
      },
      {
        "title": "Path 7 — Operations & API Reference",
        "text": "**Testing Guide**, **Production Deployment**, **Troubleshooting Guide**, **Contributing & Architecture**, and **API Reference**."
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
    "symbols": [
      "@rovixjs-internal/*",
      "create-rovixjs",
      "0.0.0",
      "\"private\": true",
      "@rovixjs/*",
      "npm install",
      ".packages/*.tgz",
      "packages/*",
      "packages/*/package.json",
      "\"version\": \"0.0.0\"",
      "@rovixjs-internal/core",
      "@rovixjs-internal/http",
      "@rovixjs-internal/router",
      "@rovixjs-internal/node",
      "@rovixjs-internal/security",
      "@rovixjs-internal/validation",
      "@rovixjs-internal/database",
      "@rovixjs-internal/db-drizzle",
      "@rovixjs-internal/db-prisma",
      "@rovixjs-internal/db-mongoose",
      "@rovixjs-internal/logger-pino",
      "@rovixjs-internal/observability",
      "@rovixjs-internal/cli",
      "packages/",
      "@rovixjs/testing",
      "test-004",
      "app.handle(...)",
      "port: 0",
      "@rovixjs/cache",
      "pkg-014",
      "defineprovider",
      "ratelimitstore",
      "@rovixjs/auth",
      "httpmiddleware",
      "@rovixjs/db-typeorm",
      "@rovixjs/db-mikroorm",
      "adr-031",
      "framework monorepo development",
      "local packed tarballs",
      "generated apps (current default)",
      "planned public npm release",
      "package.json",
      "\"unlicensed\"",
      "agents.md",
      "docs/architecture/decisions.md",
      "import { createapplication } from \"@rovixjs-internal/node\"",
      "--package-scope @rovixjs",
      "@rovixjs-internal/",
      "@rovixjs/"
    ],
    "sections": [
      {
        "title": "1. What Is This & Why Does It Matter?",
        "text": "RovixJS is organized as a 14-package TypeScript ESM monorepo. Before installing dependencies or copying import paths into an application, you need to understand the distinction between:"
      },
      {
        "text": "Understanding this up front prevents failing `npm install` assumptions and clarifies how local monorepo workspaces, packed tarballs (`.packages/*.tgz`), and `create-rovixjs` templates work today."
      },
      {
        "title": "2. Canonical Package Inventory (`packages/*`)",
        "text": "Every manifest in `packages/*/package.json` currently declares `\"version\": \"0.0.0\"` and `\"private\": true`:"
      },
      {
        "title": "3. Planned or Deferred Packages (Do Not Import Today)",
        "text": "Several roadmap and architectural concepts **do not exist in `packages/`** and are **not implemented** yet:"
      },
      {
        "title": "4. Distribution Models Explained"
      },
      {
        "text": "Licensing (`package.json` currently `\"UNLICENSED\"` / private repository), long-term minimum Node.js LTS policy, public semver stability guarantees, and npm publishing readiness remain maintainer release gates tracked in "
      },
      {
        "title": "5. How Documentation Imports Work Across Guides",
        "text": "Every runnable TypeScript snippet on this website uses `@rovixjs-internal/*` imports (for example `import { createApplication } from \"@rovixjs-internal/node\"`), matching the compiled framework tarballs and the default `c"
      },
      {
        "title": "6. Next Steps",
        "text": "Installation & Setup — Generate a starter project locally using the exact supported `create-rovixjs` flags. • Getting Started — Write your first HTTP server, run exercises, and build the Greeting and Health API."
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
      "0.0.0",
      "private: true",
      "npx create-rovixjs@latest",
      "registry.npmjs.org",
      "node",
      "--skip-install",
      "package.json",
      "tsconfig.json",
      "src/",
      ".tgz",
      "pnpm --filter \"./packages/*\" pack --pack-destination ./tarballs",
      "npm run typecheck",
      "npm test",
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
        "title": "1. Learn: Why `create-rovixjs` Exists",
        "text": "Instead of configuring TypeScript `NodeNext` ESM resolution, strict compiler flags, starter health probes, configuration redaction, database adapters, and Vitest test scripts by hand, `create-rovixjs` validates your choi"
      },
      {
        "text": "`create-rovixjs` requires **zero runtime npm dependencies** (`node:*` built-ins only), including Node's native `util.parseArgs` (`Node.js >= 18.3.0`)."
      },
      {
        "title": "2. Publication Status & Running Locally Today",
        "text": "RovixJS packages (`0.0.0`, `private: true`) are **not yet published on the public npm registry**. Running `npx create-rovixjs@latest` against `registry.npmjs.org` will not resolve until public release. See Package Identi"
      },
      {
        "title": "Option A: Run from a Local RovixJS Monorepo Checkout",
        "text": "Clone and build the framework monorepo, then execute the compiled CLI directly with `node`:"
      },
      {
        "text": "Passing `--skip-install` scaffolds `package.json`, `tsconfig.json`, and `src/` without querying npm for unpublished packages. You can then install packed workspace `.tgz` tarballs generated by `pnpm --filter \"./packages/"
      },
      {
        "title": "Option B: Intended Public Registry Invocation (After Release)",
        "text": "Once `create-rovixjs` and `@rovixjs/*` are published to npm:"
      },
      {
        "text": "**Passing Flags Through `npm create`**: When invoking via `npm create`, you must insert `--` before CLI flags (for example `npm create rovixjs@latest my-app -- --starter database --yes`), otherwise `npm` consumes `--star"
      },
      {
        "title": "3. Explore API: Exact Supported `create-rovixjs` Flags",
        "text": "All flags below are verified against `packages/create-rovixjs/src/args.ts` and `create-rovixjs --help`:"
      },
      {
        "text": "Legacy or shortened aliases such as `--template`, `--db`, and `--pm` are **not supported** by `create-rovixjs`. Unknown flags fail parsing immediately with exit code `1` instead of silently falling back."
      },
      {
        "title": "4. Verified CLI Command Recipes",
        "text": "All examples below match `packages/create-rovixjs/src/args.ts` and `packages/create-rovixjs/src/wizard.ts` (replace `create-rovixjs` with `node /path/to/rovixjs/packages/create-rovixjs/bin/create-rovixjs.js` inside a loc"
      },
      {
        "text": "Example `project-plan.json`:"
      },
      {
        "title": "5. Understand: Interactive Wizard & Safety Guarantees"
      },
      {
        "title": "Interactive Prompt Sequence",
        "text": "When invoked without `--yes` or `--plan` in a TTY terminal, `create-rovixjs` prompts step-by-step:"
      },
      {
        "title": "Transactional Staging & Existing Directory Policy",
        "text": "To protect existing workspaces and avoid half-written projects:"
      },
      {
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
      "@rovixjs-internal/*",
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
      "@rovixjs-internal/node",
      "src/quick-start.ts",
      "nodenext",
      "@rovixjs-internal/core",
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
      "@rovixjs-internal/observability",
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
      "get /ping"
    ],
    "sections": [
      {
        "title": "1. Learn: Introduction to RovixJS",
        "text": "**RovixJS** is a strict TypeScript backend framework designed directly for **Node.js**. Instead of hiding HTTP and lifecycle mechanics behind decorators (`@Controller`, `@Injectable`) or runtime reflection (`reflect-meta"
      },
      {
        "text": "Use this guide when you are:"
      },
      {
        "text": "**Workspace Package Imports**: Runnable examples on this documentation site use `@rovixjs-internal/*` imports (matching local workspace packages and the default `create-rovixjs` scope). See Package Identity & Status for "
      },
      {
        "title": "2. Understand: Core Mental Model & Request Flow",
        "text": "A RovixJS HTTP service connects three layers cleanly:"
      },
      {
        "text": "Key beginner takeaways:"
      },
      {
        "title": "Internal Initialization Order",
        "text": "**Before `listen()` or `initialize()`**: `createApplication(...)` constructs the Core application, route registry, and Node HTTP server adapter **without opening a socket**. `app.state` is `\"created\"`, and `app.server.st"
      },
      {
        "title": "3. Quick Start"
      },
      {
        "title": "Quick Start via CLI",
        "text": "The fastest way to bootstrap a full starter project (including configuration snapshots, health probes `/health/live` and `/health/ready`, `observability()`, and Vitest tests) is with `create-rovixjs`:"
      },
      {
        "text": "See Installation & Setup and CLI & Generators for full starter trees, database options, and tarball linking."
      },
      {
        "title": "Minimal HTTP Server in TypeScript",
        "text": "You can also create a standalone server in one TypeScript file using `createApplication` (an alias of `createNodeHttpApplication`) from `@rovixjs-internal/node`:"
      },
      {
        "text": "**File:** `src/quick-start.ts`"
      },
      {
        "title": "Run & Verify",
        "text": "Compile with TypeScript (`NodeNext` ESM) and execute with Node.js:"
      },
      {
        "text": "In a second terminal, query both routes:"
      },
      {
        "title": "Expected Output"
      },
      {
        "title": "4. Explore API: Choosing `createApplication` & Key Options",
        "text": "Two functions share the name `createApplication` in RovixJS — picking the right package entry point matters:"
      },
      {
        "text": "For HTTP web APIs and REST services, import `createApplication` from `@rovixjs-internal/node`."
      },
      {
        "title": "`createApplication` (`@rovixjs-internal/node`)",
        "text": "Creates a Node.js HTTP application combining Core lifecycle/DI ownership, precompiled routing, RFC 7807 error handling, and graceful socket drain."
      },
      {
        "text": "**Key Options (`NodeHttpApplicationOptions<T>`)**: • `bodyParser` (`boolean | BodyParserOptions`, default: `false`): Enables lazy caching body parsing middleware globally when set to `true` or an options object."
      },
      {
        "text": "If you pass a custom raw `options.handler` function to `createNodeHttpApplication`, incoming requests bypass the internal router completely — `options.observability`, `options.bodyParser`, `app.use(...)`, `app.get(...)`,"
      },
      {
        "title": "5. Practical Example: Params, Queries, Bodies & RFC 7807 Errors",
        "text": "This helper builds an echo application demonstrating single-argument `ctx` inspection, JSON parsing, plain-text vs JSON negotiation, and typed `BadRequestError` serialization:"
      },
      {
        "text": "**File:** `src/echo-app.ts`"
      },
      {
        "text": "Throwing `BadRequestError` is automatically caught by `@rovixjs-internal/node`'s default `createHttpErrorHandler` and formatted as RFC 7807 `application/problem+json` with status `400`."
      },
      {
        "title": "6. Practice: Progressive Exercises",
        "text": "Complete both exercises before opening the solutions below."
      },
      {
        "title": "Exercise 1 (Beginner): Status & Uptime Endpoint",
        "text": "**Objective**: Create an application exposing `GET /ping` and `GET /status`. • **Requirements**:"
      },
      {
        "text": "`GET /ping` returns plain text `\"pong\"` with HTTP `200` via `ctx.text(...)`. • `GET /status` returns JSON `{ service: \"starter-api\", status: \"healthy\" }` with header `x-service-mode: learning`."
      },
      {
        "text": "**Suggested File**: `src/exercises/ex1-status.ts` • **Verification**: Start on ephemeral port `0` (`await app.listen(0, \"127.0.0.1\")`), call `fetch`, assert status, body, and header, then call `await app.shutdown()`."
      },
      {
        "title": "Exercise 2 (Intermediate): In-Memory Note Lookup with 404 Errors",
        "text": "**Objective**: Build `GET /notes/:id` returning a note or throwing `NotFoundError`. • **Requirements**:"
      },
      {
        "text": "Store at least two hardcoded notes in a `Map<string, { id: string; title: string }>`. • Look up `ctx.getParam(\"id\")`."
      },
      {
        "text": "**Suggested File**: `src/exercises/ex2-notes.ts`"
      },
      {
        "text": "**File:** `src/exercises/ex1-status.ts`"
      },
      {
        "text": "**File:** `src/exercises/ex2-notes.ts`"
      },
      {
        "title": "7. Build: Greeting and Health API Mini-Project"
      },
      {
        "title": "Objective",
        "text": "Build a cohesive two-file HTTP API supporting:"
      },
      {
        "title": "Directory Structure"
      },
      {
        "title": "Complete Source Files",
        "text": "**File:** `src/greeting.routes.ts`"
      },
      {
        "text": "**File:** `src/main.ts`"
      },
      {
        "title": "Design Decisions & Verify",
        "text": "Extracting `registerGreetingRoutes(routes)` allows unit tests (`app.handle`) and live servers to share exact route definitions cleanly. • Passing port `0` during self-tests allocates a free OS ephemeral port automaticall"
      },
      {
        "text": "Expected responses:"
      },
      {
        "title": "8. Common Mistakes & Troubleshooting"
      },
      {
        "title": "9. Next Steps",
        "text": "Project Structure — Organize larger applications into config, features, controllers, and tests. • Application Lifecycle — Understand Core states vs Node HTTP server states and shutdown draining."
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
      "src/features/<feature>",
      "controllers/",
      "services/",
      "repositories/",
      "definefeature(...)",
      "create-rovixjs",
      "--starter",
      "--starter minimal",
      "--starter database",
      "src/database/",
      "src/features/",
      "erasablesyntaxonly: true",
      ".js",
      "src/config/app.config.ts",
      "src/features/users/users.feature.ts",
      "src/server.ts",
      "buildapp()",
      "src/app.ts",
      "app.listen()",
      "app.handle(...)",
      "configurationsnapshot",
      "rovix generate"
    ],
    "sections": [
      {
        "title": "1. Learn: Why Feature-Oriented Layout Exists",
        "text": "RovixJS organizes backends by **domain feature** (`src/features/<feature>`) rather than sprawling global type folders (`controllers/`, `services/`, `repositories/`). Co-locating a feature's schema, service, controller/ro"
      },
      {
        "title": "2. Understand: Minimal vs Database Starter Topology",
        "text": "`create-rovixjs` produces one of two clean starting structures depending on `--starter`:"
      },
      {
        "title": "Minimal Starter (`--starter minimal`)"
      },
      {
        "title": "Scaled Feature & Database Layout (`--starter database` + Domain Features)",
        "text": "As an application grows or uses `--starter database`, add `src/database/` and feature slices under `src/features/`:"
      },
      {
        "title": "3. Build & Verify: Multi-File Feature Wiring Example",
        "text": "Below is a minimal three-file vertical slice matching this structure. Notice every class declares explicit fields (avoiding TypeScript parameter properties so code complies with `erasableSyntaxOnly: true` and Node native"
      },
      {
        "text": "**File:** `src/config/app.config.ts`"
      },
      {
        "text": "**File:** `src/features/users/users.feature.ts`"
      },
      {
        "text": "**File:** `src/server.ts`"
      },
      {
        "text": "Separating `buildApp()` inside `src/app.ts` from process socket binding (`app.listen()`) and signal trapping inside `src/server.ts` makes your tests much cleaner: Vitest can import `buildApp()` and invoke `app.handle(..."
      },
      {
        "title": "4. Next Steps",
        "text": "Core Concepts (DI & Features) — Understand provider scopes, feature visibility, and test overrides. • Configuration — Deep dive into `ConfigurationSnapshot` and secret redaction."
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
    "symbols": [
      "di & modularity",
      "routing engine",
      "error format",
      "database layer",
      "lifecycle",
      "module format",
      "(req, res, next) => res.json(...)",
      "(err, req, res, next)",
      "(err, req, res, next) 4-arg error middleware",
      "@injectable()",
      "reflect-metadata",
      "@injectable() + reflect-metadata",
      "process.env.db_url",
      "process.env.db_url read ad-hoc anywhere",
      "experimentaldecorators",
      "emitdecoratormetadata",
      "static readonly inject = [token] as const",
      "defineprovider({ provide, useclass, inject })",
      "rovix_core_provider_cycle",
      "rovix_di_scope_violation",
      "rovix_di_metadata_missing",
      "rovix_feature_visibility_error",
      "app.initialize()",
      "ctx.container",
      "context(container)",
      "benchmarks/results/optimized.json",
      "benchmarks/results/latest.json",
      "pnpm benchmark"
    ],
    "sections": [
      {
        "title": "1. Architectural Philosophy vs Other Node.js Frameworks",
        "text": "RovixJS is an independent Node.js TypeScript backend framework designed to combine clear feature structure with low runtime overhead and zero decorator reflection. Rather than wrapping Express or copying NestJS decorator"
      },
      {
        "title": "2. Mental-Model Shifts When Migrating to RovixJS",
        "text": "If you are arriving from Express, Fastify, or NestJS, four small shifts unlock idiomatic RovixJS code immediately:"
      },
      {
        "title": "3. Why RovixJS Avoids Decorators and `reflect-metadata`",
        "text": "Decorator metadata (`experimentalDecorators` + `emitDecoratorMetadata` + `reflect-metadata`) tightly couples runtime dependency resolution to compiler emission order, erases TypeScript interfaces at runtime, and relies o"
      },
      {
        "text": "In RovixJS:"
      },
      {
        "title": "4. Benchmarks & Evidence Policy",
        "text": "RovixJS publishes reproducible in-repo benchmark results in `benchmarks/results/optimized.json` and `benchmarks/results/latest.json` (run via `pnpm benchmark`). Because cross-framework microbenchmarks depend heavily on p"
      },
      {
        "text": "See Documentation Overview for the exact recorded RovixJS HTTP and microbenchmark figures."
      },
      {
        "title": "5. Next Steps",
        "text": "Getting Started — Run your first endpoints in minutes. • Core Concepts (DI & Features) — Explore token-based constructor injection in depth."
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
      "@rovixjs-internal/core",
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
      "@rovixjs-internal/node",
      "@rovixjs-internal/router"
    ],
    "sections": [
      {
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
        "title": "2. Understand: Parity, Tokens, Scopes & Encapsulation"
      },
      {
        "title": "Functional & Class Parity",
        "text": "Both styles compile to the exact same internal graph and execute with equal runtime guarantees:"
      },
      {
        "title": "Branded Tokens & Class Tokens (`ProviderToken<T>`)",
        "text": "Every provider is keyed by a `ProviderToken<T>`:"
      },
      {
        "title": "Provider Scopes"
      },
      {
        "text": "If a `\"singleton\"` attempts to inject a `\"request\"`-scoped provider, RovixJS rejects startup with `ProviderScopeError` (`ROVIX_DI_SCOPE_VIOLATION`)."
      },
      {
        "title": "Feature Encapsulation Boundaries",
        "text": "Providers declared inside a `defineFeature(...)` module are **private to that feature** unless:"
      },
      {
        "title": "3. Quick Start: Complete Feature + Functional Route Slice",
        "text": "**File:** `src/di-quickstart.ts`"
      },
      {
        "title": "4. Explore API: Core DI & Feature Primitives"
      },
      {
        "title": "`createToken` (`@rovixjs-internal/core`)",
        "text": "Creates a unique, branded DI token carrying TypeScript type `T`. Two `createToken(\"Clock\")` calls produce distinct tokens."
      },
      {
        "text": "**Parameters**: `description` (`string`, must be non-empty; throws `TypeError` otherwise). • **Returns**: Frozen `Token<T>` object with unique `symbol` identity and readable description."
      },
      {
        "title": "`defineProvider` (`@rovixjs-internal/core`)",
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
        "title": "`defineFeature` (`@rovixjs-internal/core`)",
        "text": "Defines a cohesive domain module (`name` string — not `id`) with private providers, explicit dependencies, exported tokens, middleware, and routes."
      },
      {
        "text": "**Key Properties**: • `name` (`string`, required non-empty)"
      },
      {
        "text": "**Functional Feature Routes & Prototype-Wrapped `RouteContext`**: When a feature defines both `context` and functional `routes`, `compileFeatureRoutes` wraps incoming `RouteContext` via `Object.create(base)` to attach `c"
      },
      {
        "title": "`compileFeatureRoutes` (`@rovixjs-internal/core`)",
        "text": "Low-level compiler converting `FeatureDefinition[]` into `CompiledFeatureRoute[]` bound to a `Container`. Used internally by `@rovixjs-internal/node`; direct callers can inspect compiled routes in custom runners."
      },
      {
        "title": "5. Class and Container Contracts",
        "text": "**`Container`**: `.get<T>(token)` resolves a provider synchronously (throwing `ProviderMissingError` if unregistered or non-visible across feature boundaries) and `.has(token)` checks existence. • **`ApplicationContainer"
      },
      {
        "title": "Independent Class DI Example",
        "text": "**File:** `src/services/mailer.service.ts`"
      },
      {
        "text": "Passing `[defineProvider({ provide: MAIL_CONFIG_TOKEN, useValue: { fromAddress: \"noreply@rovixjs.dev\" } }), MailerService]` in `providers` allows `container.get(MailerService)` directly — no extra token required unless y"
      },
      {
        "title": "6. Practical Examples"
      },
      {
        "title": "Example 1: Cross-Feature Exports and Encapsulation",
        "text": "**File:** `src/features/shared-audit.ts`"
      },
      {
        "text": "Another feature lists `dependencies: [sharedAuditFeature]` and can resolve `AUDIT_LOG_TOKEN`, while unexported providers remain private (`FeatureVisibilityError` if referenced across boundaries)."
      },
      {
        "title": "Example 2: Replacing Providers with `overrides` in Tests",
        "text": "Tests can replace or disable features or individual providers using `overrides` on `createApplication` or `createNodeHttpApplication`, unless a provider sets `final: true` (`ProviderOverrideError`):"
      },
      {
        "text": "**File:** `src/features/overrides-demo.ts`"
      },
      {
        "title": "7. Practice: Progressive Exercises"
      },
      {
        "title": "Exercise 1 (Beginner): Per-Request Counter (`\"request\"` Scope)",
        "text": "**Objective**: Observe lifetime isolation between `\"singleton\"` and `\"request\"` scopes. • **Requirements**:"
      },
      {
        "text": "Define `REQUEST_ID = createToken<string>(\"RequestId\")` using a factory with `scope: \"request\"` generating a UUID (`randomUUID()`). • Resolve the token twice inside the **same** `RequestScopeContainer` (confirm identical "
      },
      {
        "text": "**Suggested File**: `src/exercises/ex1-request-scope.ts`"
      },
      {
        "title": "Exercise 2 (Intermediate): Feature Boundary Protection",
        "text": "**Objective**: Verify RovixJS blocks unexported provider access between features. • **Requirements**:"
      },
      {
        "text": "Create a `billingFeature` registering `INTERNAL_KEY` **with** `exports: [INTERNAL_KEY]`. • Create a `reportingFeature` with `dependencies: [billingFeature]` consuming `INTERNAL_KEY`."
      },
      {
        "text": "**Suggested File**: `src/exercises/ex2-visibility.ts`"
      },
      {
        "text": "**File:** `src/exercises/ex1-request-scope.ts`"
      },
      {
        "text": "**File:** `src/exercises/ex2-visibility.ts`"
      },
      {
        "title": "8. Build: Notification and Billing Feature Suite Mini-Project"
      },
      {
        "title": "Objective",
        "text": "Combine an exported `NotificationService` feature with a consuming `billingFeature` using class constructor DI (`static readonly inject`) and functional feature route context (`readJsonBody(ctx.request)`)."
      },
      {
        "title": "Directory Structure"
      },
      {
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
        "title": "9. Real Core DI & Feature Error Reference",
        "text": "Every error class below is exported directly from `@rovixjs-internal/core`:"
      },
      {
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
      "@rovixjs-internal/core",
      "node:http",
      "@rovixjs-internal/node",
      "@rovixjs-internal/http",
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
      "app.state",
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
      "signal.addeventlistener(\"abort\", ...)"
    ],
    "sections": [
      {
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
        "title": "2. Understand: State Machines & Transactional Rollback"
      },
      {
        "title": "Core `ApplicationState` Machine"
      },
      {
        "title": "Node `HttpServerState` Machine"
      },
      {
        "title": "How `createNodeHttpApplication` Bridges Both Lifecycles",
        "text": "**Construction (`\"created\"` / `\"idle\"`)**: Zero side effects; no TCP port opened (`app.address === undefined`). • **Initialization (`app.listen(port, host)` or `app.initialize()`)**:"
      },
      {
        "text": "Builds the Core container and instantiates singleton providers & features (e.g., database pools). • Compiles method-specific radix routes and binds DI controllers."
      },
      {
        "text": "**Graceful Shutdown (`app.shutdown()` or `app.close(signal)`)**:"
      },
      {
        "text": "Stops accepting new connections first, drains in-flight responses, and enforces `shutdownTimeoutMs` (`AbortSignal` calls `closeAllConnections()` on expiry). • Disposes database pools, telemetry, and loggers in reverse or"
      },
      {
        "title": "3. Quick Start: Headless Core Worker Lifecycle",
        "text": "**File:** `src/lifecycle-quickstart.ts`"
      },
      {
        "text": "Expected output:"
      },
      {
        "title": "4. Explore API: Lifecycle Functions & Application Contracts"
      },
      {
        "title": "`createApplication` (`@rovixjs-internal/core`)"
      },
      {
        "text": "**`configuration`** (`ConfigurationDefinition<T>`, **required**): Validated before providers start. • **`features`**, **`providers`**, **`overrides`**: Feature modules, top-level providers, and test replacements."
      },
      {
        "title": "`isLifecycleTransitionAllowed` (`@rovixjs-internal/core`)",
        "text": "**File:** `src/check-transitions.ts`"
      },
      {
        "title": "Properties & Methods on `CoreApplication<T>`",
        "text": "`app.state`: `\"created\" | \"initializing\" | \"ready\" | \"shuttingDown\" | \"stopped\" | \"failed\"`. • `app.configuration`: `ConfigurationSnapshot<T> | undefined`."
      },
      {
        "title": "5. Practical Examples"
      },
      {
        "title": "Example 1: Automatic Startup Rollback Proof",
        "text": "**File:** `src/rollback-demo.ts`"
      },
      {
        "title": "Example 2: Explicit Signal Shutdown & Readiness Probe",
        "text": "**File:** `src/signal-shutdown.ts`"
      },
      {
        "title": "6. Practice: Progressive Exercises"
      },
      {
        "title": "Exercise 1 (Beginner): Ordered Resource Cleanup",
        "text": "**Objective**: Verify reverse disposal order for multiple registered resources. • **Requirements**:"
      },
      {
        "text": "Register `\"first-resource\"` and `\"second-resource\"` in `initialize(context)`. • Push resource names into an array inside each `dispose()`."
      },
      {
        "text": "**Suggested File**: `src/exercises/ex1-reverse-cleanup.ts`"
      },
      {
        "title": "Exercise 2 (Intermediate): Cooperative `AbortSignal` Deadline",
        "text": "**Objective**: Observe timeout cancellation when a slow resource refuses to close. • **Requirements**:"
      },
      {
        "text": "Set `shutdownTimeoutMs: 50`. • Register a resource whose `dispose(signal)` resolves only when `signal.addEventListener(\"abort\", ...)` fires."
      },
      {
        "text": "**Suggested File**: `src/exercises/ex2-abort-timeout.ts`"
      },
      {
        "text": "**File:** `src/exercises/ex1-reverse-cleanup.ts`"
      },
      {
        "text": "**File:** `src/exercises/ex2-abort-timeout.ts`"
      },
      {
        "title": "7. Build: Worker and Graceful HTTP Drain Service Mini-Project"
      },
      {
        "title": "Objective",
        "text": "Manage an interval worker via `context.registerResource` inside a Node HTTP API so both startup and graceful shutdown leave zero leaked timers or open sockets."
      },
      {
        "title": "Directory Structure"
      },
      {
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
        "title": "8. Common Mistakes & Troubleshooting"
      },
      {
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
      "@rovixjs-internal/core",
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
        "title": "1. Learn: Why Configuration Snapshots Exist",
        "text": "Reading raw `process.env[\"PORT\"]` strings scattered across route handlers causes silent coercion bugs, late production crashes, and accidental credential leaks in crash diagnostics or JSON dumps."
      },
      {
        "text": "`@rovixjs-internal/core` handles configuration deterministically through `createConfigurationSnapshot` and `ConfigurationSnapshot<T>` (`ADR-024`): merging defaults safely, validating upfront before ports open, freezing n"
      },
      {
        "title": "2. Understand: Four Snapshot Safety Guarantees",
        "text": "**Startup-Time Validation**: Configuration passes through `definition.validate(mergedInput)` at initialization. Errors throw `ConfigurationValidationError` (`ROVIX_CORE_CONFIGURATION_INVALID`) before opening sockets or p"
      },
      {
        "title": "3. Quick Start",
        "text": "**File:** `src/config-quickstart.ts`"
      },
      {
        "text": "Expected output:"
      },
      {
        "title": "4. Explore API: Functions & `ConfigurationSnapshot<T>`"
      },
      {
        "title": "`createConfigurationSnapshot` (`@rovixjs-internal/core`)",
        "text": "Single-argument async factory merging optional `defaults` and `input`, running `validate`, and returning an immutable `ConfigurationSnapshot<T>`."
      },
      {
        "text": "**Parameters (`ConfigurationDefinition<T>`)**: • `defaults` (`unknown`, optional): Base configuration object merged recursively with `input` (`input` overrides `defaults`)."
      },
      {
        "title": "`ConfigurationSnapshot<T>` (`@rovixjs-internal/core`)"
      },
      {
        "text": "**`get()`**: Zero-argument accessor returning deeply frozen `DeepReadonly<T>`. Attempting mutation throws a runtime `TypeError`. • **`redacted()`**: Clones the validated value and replaces every path listed in `secretPat"
      },
      {
        "title": "5. Practical Example: Loading `process.env` into a Typed Schema",
        "text": "**File:** `src/config/load-config.ts`"
      },
      {
        "title": "6. Practice: Progressive Exercises"
      },
      {
        "title": "Exercise 1 (Beginner): Redact Nested Array Credentials",
        "text": "**Objective**: Redact sensitive entries inside nested arrays. • **Requirements**:"
      },
      {
        "text": "Construct a `ConfigurationSnapshot` with `{ service: \"billing\", webhooks: [{ secret: \"whsec_123\" }] }`. • Pass `secretPaths: [[\"webhooks\", 0, \"secret\"]]`."
      },
      {
        "text": "**Suggested File**: `src/exercises/ex1-redact-array.ts`"
      },
      {
        "title": "Exercise 2 (Intermediate): Handle `ConfigurationValidationError` at Startup",
        "text": "**Objective**: Confirm invalid configuration aborts `app.initialize()` before opening ports. • **Requirements**:"
      },
      {
        "text": "Pass invalid `port: -5` into `createApplication({ configuration: ... })`. • Catch `ApplicationInitializationError`, verify `.cause instanceof ConfigurationValidationError`, and confirm `app.state === \"failed\"`."
      },
      {
        "text": "**Suggested File**: `src/exercises/ex2-invalid-config.ts`"
      },
      {
        "text": "**File:** `src/exercises/ex1-redact-array.ts`"
      },
      {
        "text": "**File:** `src/exercises/ex2-invalid-config.ts`"
      },
      {
        "title": "7. Build: Secret-Safe Service Configuration Pipeline Mini-Project"
      },
      {
        "title": "Objective",
        "text": "Integrate `ConfigurationDefinition` into a Node HTTP application exposing `GET /debug/config` safely with `app.configuration?.redacted()` while reading unredacted values internally."
      },
      {
        "title": "Directory Structure"
      },
      {
        "text": "**File:** `src/server.ts`"
      },
      {
        "title": "Expected Result"
      },
      {
        "title": "8. Common Mistakes & Troubleshooting"
      },
      {
        "title": "9. Next Steps",
        "text": "Application Lifecycle — See when configuration initializes relative to providers and sockets. • Database Integration — Redact database connection strings safely with `redactDatabaseUrl`."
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
      "@rovixjs-internal/http",
      "@rovixjs-internal/node",
      "@rovixjs-internal/router",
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
      "methodnotallowederror"
    ],
    "sections": [
      {
        "title": "1. Learn: Transport-Neutral HTTP & RFC 7807 Errors",
        "text": "**RovixJS** separates transport-neutral HTTP semantics (`@rovixjs-internal/http`) from the Node.js socket server (`@rovixjs-internal/node`) and radix-trie router (`@rovixjs-internal/router`). Route handlers never mutate "
      },
      {
        "text": "When anything throws — whether a typed `BadRequestError`, malformed JSON `SyntaxError`, or an unexpected runtime exception — a centralized RFC 7807 error boundary (`createHttpErrorHandler`) serializes clean `application/"
      },
      {
        "title": "2. Understand: Frozen Responses & Error Exposure Boundaries"
      },
      {
        "title": "Frozen Responses & CRLF Defense",
        "text": "Every response builder (`jsonResponse`, `textResponse`, `htmlResponse`, `emptyResponse`, `redirectResponse`, or `HttpResponse.*`) creates a frozen `HttpResponse` object with lowercase, null-prototype headers. • Header va"
      },
      {
        "title": "Client vs. Server Error Exposure Boundary",
        "text": "**Client errors (`statusCode < 500`)**: Default to `expose: true`, surfacing `.message` inside the Problem Details `detail` field and preserving optional `.issues` as `invalidParams`. • **Server errors (`InternalServerEr"
      },
      {
        "title": "3. Quick Start",
        "text": "**File:** `src/http-errors-quickstart.ts`"
      },
      {
        "title": "4. Explore API: HTTP Contracts & Error Handlers"
      },
      {
        "title": "Response Builders (`@rovixjs-internal/http` / `@rovixjs-internal/node`)",
        "text": "All response builders accept either a numeric status code or `{ statusCode?, headers? }`:"
      },
      {
        "text": "Short aliases `json`, `text`, `html`, `empty`, `redirect` and namespace `HttpResponse.{json, text, html, empty, redirect}` are exported as well:"
      },
      {
        "title": "`parseQueryString` (`@rovixjs-internal/http` / `@rovixjs-internal/node`)",
        "text": "Parses a query string into a frozen null-prototype dictionary, stripping dangerous keys (`__proto__`, `constructor`, `prototype`):"
      },
      {
        "text": "**File:** `src/query-helper.ts`"
      },
      {
        "title": "`resolveHttpServerConfiguration` & `getStatusTitle`",
        "text": "`resolveHttpServerConfiguration(input?)`: Validates and freezes `{ host, port }` against defaults (`host: \"127.0.0.1\"`, `port: 3000`), throwing `HttpServerConfigurationError` on invalid ports or control characters in `ho"
      },
      {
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
        "title": "5. Class Reference: `HttpError` Hierarchy"
      },
      {
        "title": "`HttpError`",
        "text": "Base HTTP exception carrying RFC 7807 metadata and fluent header enrichment (`withHeaders`):"
      },
      {
        "title": "Built-In Subclasses (`@rovixjs-internal/http` & `@rovixjs-internal/node`)"
      },
      {
        "title": "Domain Subclass Example",
        "text": "**File:** `src/domain/payment-error.ts`"
      },
      {
        "text": "In production, `createHttpErrorHandler` preserves `status: 502` and `code: \"PAYMENT_UPSTREAM_FAILURE\"`, normalizes `title` to `\"Internal Server Error\"`, replaces `detail` with `\"An unexpected error occurred.\"`, and omits"
      },
      {
        "title": "6. Practice: Progressive Exercises"
      },
      {
        "title": "Exercise 1 (Beginner): Redirect & Empty Responses",
        "text": "**Objective**: Use `HttpResponse.redirect` and `HttpResponse.empty` safely. • **Requirements**:"
      },
      {
        "text": "Create a `301` redirect to `\"/v2/docs\"`. • Create a `204` empty response with `\"x-session-cleared\": \"true\"`."
      },
      {
        "text": "**Suggested File**: `src/exercises/ex1-responses.ts`"
      },
      {
        "title": "Exercise 2 (Intermediate): Production vs. Development Error Redaction",
        "text": "**Objective**: Compare RFC 7807 JSON emitted by `createHttpErrorHandler` across environments. • **Requirements**:"
      },
      {
        "text": "Construct handlers for `\"development\"` and `\"production\"`. • Invoke both with `new InternalServerError(\"postgres://user:pass@localhost/db\", { cause: new Error(\"socket closed\") })`."
      },
      {
        "text": "**Suggested File**: `src/exercises/ex2-error-redaction.ts`"
      },
      {
        "text": "**File:** `src/exercises/ex1-responses.ts`"
      },
      {
        "text": "**File:** `src/exercises/ex2-error-redaction.ts`"
      },
      {
        "title": "7. Build: Centralized Account Problem-Details API Mini-Project"
      },
      {
        "title": "Objective",
        "text": "Build account lookup (`GET /accounts/:id`) and withdrawal (`POST /accounts/:id/withdraw`) endpoints with custom domain errors (`AccountNotFoundError`, `InsufficientFundsError`), centralized correlation-ID logging via `ht"
      },
      {
        "title": "Directory Structure"
      },
      {
        "title": "Complete Source Files",
        "text": "**File:** `src/account.errors.ts`"
      },
      {
        "text": "**File:** `src/server.ts`"
      },
      {
        "title": "Verify Expected Output",
        "text": "`GET /accounts/acct-999` → `404` with `\"code\": \"ACCOUNT_NOT_FOUND\"` and correlation ID `\"req-missing-1\"`. • `POST /accounts/acct-2/withdraw` with `{ \"amount\": 500 }` → `409` with `\"code\": \"INSUFFICIENT_FUNDS\"` and `\"req-"
      },
      {
        "title": "8. Common Mistakes & Troubleshooting"
      },
      {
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
      "@rovixjs-internal/router",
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
      "@rovixjs-internal/node",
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
      "@rovixjs-internal/http",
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
      "signal"
    ],
    "sections": [
      {
        "title": "1. Learn: Precompiled Radix Routing & Guarded Middleware",
        "text": "**RovixJS** resolves incoming URLs using **method-specific precompiled radix tries** (`@rovixjs-internal/router`) and executes **guarded middleware pipelines** (`composeMiddleware`, `ADR-028`). All route paths, parameter"
      },
      {
        "text": "Use this guide to master route registration, URL parameters and catch-alls, route groups, DI class controllers (`defineController` / `registerController`), middleware ordering, and automatic `405 Method Not Allowed`, `HE"
      },
      {
        "title": "2. Understand: Radix Precedence & Middleware Order"
      },
      {
        "title": "Radix-Trie Precedence",
        "text": "When matching a request pathname for a given HTTP method, RovixJS evaluates segments in deterministic order:"
      },
      {
        "text": "Structural conflicts (for example registering both `GET /users/:id` and `GET /users/:userId`) fail eagerly at startup with `RouteConflictError` (`ROVIX_ROUTER_CONFLICT`)."
      },
      {
        "title": "Middleware Execution Order",
        "text": "Global middleware registered via `use(...)` wraps `group(...)` middleware, which wraps route-level `options.middleware`, which wraps the terminal handler:"
      },
      {
        "text": "Calling `next()` more than once or calling `next()` after the middleware function resolves throws `MiddlewareContinuationError`. Returning an `HttpResponse` without calling `next()` cleanly short-circuits downstream exec"
      },
      {
        "title": "3. Quick Start",
        "text": "**File:** `src/routing-quickstart.ts`"
      },
      {
        "title": "4. Explore API: Router, Controllers & Middleware Composition"
      },
      {
        "title": "`createRouter` (`@rovixjs-internal/router` / `@rovixjs-internal/node`)",
        "text": "Creates a standalone precompiled router without opening a network socket — ideal for custom adapters and ultra-fast unit tests."
      },
      {
        "text": "**Key Options (`RouterOptions<TRequest>`)**: • `trailingSlash` (`\"ignore\" | \"strict\"`, default: `\"ignore\"`): Whether `/users` and `/users/` normalize to the same trie node."
      },
      {
        "title": "`defineController` & `registerController` (`@rovixjs-internal/router` / `@rovixjs-internal/node`)",
        "text": "`defineController` binds a plain/DI class controller or route callback into `RouteRegistry`; `registerController` mounts a `ControllerDefinition`, controller class, instance, or callback onto a registry (resolving class "
      },
      {
        "text": "**TypeScript & DI Wiring Notes**: • `@rovixjs-internal/router` defines `ClassConstructor<T> = new (...args: readonly unknown[]) => T`, so classes whose constructors take typed DI parameters require `MyController as unkno"
      },
      {
        "title": "Independent Class Controller Example",
        "text": "**File:** `src/controllers/health.controller.ts`"
      },
      {
        "title": "`composeMiddleware` (`@rovixjs-internal/http`)",
        "text": "Composes an ordered array of `HttpMiddleware<TContext, TResult>` around a terminal handler with single-call `next()` enforcement (`MiddlewareContinuationError`):"
      },
      {
        "text": "**File:** `src/compose-demo.ts`"
      },
      {
        "text": "Calling `next()` more than once or after returning throws `MiddlewareContinuationError` (`reason: \"repeated\" | \"inactive\"`)."
      },
      {
        "title": "5. Class Reference: `RouteContext` & `HttpRouter`",
        "text": "Every route handler and middleware receives a frozen single-argument `RouteContext<TRequest, TParams>` backed by `DefaultHandlerContext`:"
      },
      {
        "title": "`HttpRouter` Methods (`createRouter` return value)",
        "text": "`match(method, url)`: Pure lookup returning `RouteMatch | undefined` (params, pathname, queryString, route info) without running middleware. • `findAllowedMethods(url)`: Returns sorted array of registered HTTP methods fo"
      },
      {
        "title": "6. Practical Examples"
      },
      {
        "title": "Example 1: Guarding a Route Group with Middleware Short-Circuiting",
        "text": "**File:** `src/middleware-guard.ts`"
      },
      {
        "title": "Example 2: Inspecting Route Precedence with `router.match()`",
        "text": "**File:** `src/routing-precedence.ts`"
      },
      {
        "title": "7. Practice: Progressive Exercises"
      },
      {
        "title": "Exercise 1 (Beginner): Query Multi-Value Filtering",
        "text": "**Objective**: Use `ctx.getQueryAll` and `ctx.getQuery`. • **Requirements**:"
      },
      {
        "text": "Register `GET /search` returning `{ q: ctx.getQuery(\"q\") ?? \"\", tags: ctx.getQueryAll(\"tag\") }`. • Call `router.handle(...)` with URL `\"/search?q=rovix&tag=node&tag=esm\"`."
      },
      {
        "text": "**Suggested File**: `src/exercises/ex1-query.ts`"
      },
      {
        "title": "Exercise 2 (Intermediate): Route Conflict & 405 Detection",
        "text": "**Objective**: Observe eager startup conflict detection and `405` negotiation. • **Requirements**:"
      },
      {
        "text": "Verify `createRouter` rejects `/users/:id` + `/users/:name` immediately with `RouteConflictError`. • Create a router with `methodNotAllowed: true` and `GET /ping`, dispatch `POST /ping`, and inspect `405` + `allow: \"GET\""
      },
      {
        "text": "**Suggested File**: `src/exercises/ex2-conflicts-405.ts`"
      },
      {
        "text": "**File:** `src/exercises/ex1-query.ts`"
      },
      {
        "text": "**File:** `src/exercises/ex2-conflicts-405.ts`"
      },
      {
        "title": "8. Build: Product Catalog REST API Mini-Project"
      },
      {
        "title": "Objective",
        "text": "Combine global middleware header enrichment, a DI-injected `ProductsController` bound via `defineController` and `app.controller(..., { prefix })`, query filtering, JSON creation, and `methodNotAllowed: true`."
      },
      {
        "title": "Directory Structure"
      },
      {
        "title": "Complete Source Files",
        "text": "**File:** `src/products.controller.ts`"
      },
      {
        "text": "**File:** `src/server.ts`"
      },
      {
        "title": "9. Common Mistakes & Troubleshooting"
      },
      {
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
      "@rovixjs-internal/http",
      "@rovixjs-internal/node",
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
        "title": "1. Learn: Why Bounded Streaming Body Parsing Exists",
        "text": "In HTTP, `POST`, `PUT`, `PATCH`, and `DELETE` requests carry payloads arriving over raw Node.js sockets as continuous chunks (`AsyncIterable<Uint8Array>`). Before business logic uses that input, the framework must bound "
      },
      {
        "text": "RovixJS handles all four primary content types (`application/json`, `text/*`, `application/x-www-form-urlencoded`, and `multipart/form-data`) using zero third-party runtime dependencies:"
      },
      {
        "title": "2. Understand: Supported Content Types & Accessing Parsed Data"
      },
      {
        "title": "Style 1: Direct Async Context Methods (Targeted Routes)",
        "text": "**File:** `src/direct-readers.ts`"
      },
      {
        "title": "Style 2: Automatic Negotiation (`ctx.parseBody()`)",
        "text": "Inspects `Content-Type` automatically and dispatches to JSON, URL-encoded, text, or multipart parsers:"
      },
      {
        "title": "Style 3: Pre-Parsing Middleware (`bodyParser`)",
        "text": "Enable `bodyParser: true` globally or per route to pre-populate `ctx.body`:"
      },
      {
        "text": "When writing functional `feature.routes` alongside `feature.context`, `compileFeatureRoutes` wraps `RouteContext` in `Object.create(base)` to attach `ctx.context`, which prevents private-field methods like `ctx.readJson("
      },
      {
        "title": "3. Understand: Size Limits & Multipart Uploads",
        "text": "**Default Limits**: • `DEFAULT_MAX_BODY_BYTES = 1_048_576` (1 MB) for JSON, Text, and URL-encoded payloads."
      },
      {
        "text": "**Fast-fail on `Content-Length`**: Oversized declared lengths reject immediately with `413 Payload Too Large` before consuming chunks. • **Chunk-level tracking**: Deceitful headers or `Transfer-Encoding: chunked` streams"
      },
      {
        "title": "Customizing Limits Per Route"
      },
      {
        "title": "Multipart Structures & Path-Traversal Defense (`sanitizeFilename`)"
      },
      {
        "text": "Uploaded file parts automatically run through `sanitizeFilename(rawName)`, stripping directory traversal (`../../etc/passwd` → `passwd`), Windows paths (`C:\\Windows\\calc.exe` → `calc.exe`), null bytes, and control charac"
      },
      {
        "title": "4. Explore API: Function Reference (`@rovixjs-internal/http` / `@rovixjs-internal/node`)"
      },
      {
        "title": "5. Validation Middleware Integration",
        "text": "When `createValidationMiddleware` receives a `body` validator and `ctx.body` has not yet been populated, it invokes `ctx.parseBody()` lazily under the hood:"
      },
      {
        "title": "6. Practice: Progressive Exercises"
      },
      {
        "title": "Exercise 1 (Beginner): Prototype-Pollution Defense Verification",
        "text": "**Objective**: Confirm `readJsonBody` neutralizes `__proto__` payloads automatically. • **Requirements**: Post `{\"name\":\"Ada\",\"__proto__\":{\"isAdmin\":true}}` and verify `Object.prototype` remains untouched."
      },
      {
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
        "title": "7. Build: Streaming Upload and Webhook Intake Mini-Project",
        "text": "**File:** `src/upload-intake.ts`"
      },
      {
        "text": "Expected result: `safeName` resolves to `\"invoice.txt\"` with `\"size\": 16` (`201 Created`)."
      },
      {
        "title": "8. Error Codes & Security Recommendations"
      },
      {
        "text": "Security checklist: set strict per-route `maxBytes` caps on auth/webhook endpoints, verify magic bytes for binary files rather than trusting `Content-Type` headers, always sanitize filenames with `sanitizeFilename`, and "
      },
      {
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
      "@rovixjs-internal/validation",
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
      "error: no validated data found for this context.",
      "assigning ctx.validated = ... crashes"
    ],
    "sections": [
      {
        "title": "1. Learn: Schema-Agnostic Request Validation",
        "text": "**RovixJS** (`@rovixjs-internal/validation`) provides zero-dependency request validation across bodies, query strings, route parameters, and headers. Rather than locking your codebase into a single schema library, RovixJ"
      },
      {
        "text": "Validation failures throw `ValidationError` (`400 Bad Request`), automatically converted into RFC 7807 `application/problem+json` with structured `invalidParams`."
      },
      {
        "title": "2. Understand: Validators, `WeakMap` Storage & Body Order"
      },
      {
        "title": "Three Interoperable Validator Forms",
        "text": "`SchemaValidator<TInput, TOutput>` accepts any of:"
      },
      {
        "title": "Non-Destructive `WeakMap` Storage",
        "text": "RovixJS freezes `RouteContext` objects per request. Mutating `ctx.validated = ...` directly would throw in strict mode, so `createValidationMiddleware` stores frozen `ValidatedRequestData` inside an internal `WeakMap` ke"
      },
      {
        "title": "Automatic Body Reading Order",
        "text": "When validating `body`, `createValidationMiddleware` resolves raw input in order:"
      },
      {
        "title": "3. Quick Start",
        "text": "**File:** `src/validation-quickstart.ts`"
      },
      {
        "title": "4. Explore API: Validation Functions & `ValidationError`"
      },
      {
        "title": "`createValidationMiddleware`"
      },
      {
        "text": "**Parameters (`RequestValidationOptions`)**: • `body`: `SchemaValidator<unknown, TBody>`"
      },
      {
        "title": "`getValidatedData`"
      },
      {
        "text": "Returns frozen `{ body, query, params, headers }`. Throws `Error(\"No validated data found for this context.\")` if invoked without running validation middleware first."
      },
      {
        "title": "`validateRequest`",
        "text": "Standalone async validator usable inside services, scripts, or custom guards:"
      },
      {
        "title": "`compileValidator` & `isStandardSchema`",
        "text": "`compileValidator<TOutput>(validator)`: Normalizes any `SchemaValidator` once at startup into `(value: unknown) => Promise<ValidationResult<TOutput>>`. • `isStandardSchema(value)`: Type guard verifying `\"~standard\"` with"
      },
      {
        "title": "`ValidationError`",
        "text": "Extends `BadRequestError` (`statusCode = 400`, `code = \"ROVIX_VALIDATION_ERROR\"`, `expose = true`). Exposes `readonly issues: readonly ValidationIssue[]`, automatically serialized as `invalidParams` in RFC 7807 Problem D"
      },
      {
        "title": "5. Practical Examples"
      },
      {
        "title": "Using Standard Schema v1 Libraries (such as Zod — Optional Peer)",
        "text": "**Optional Peer Prerequisite**: `zod` is not bundled inside `@rovixjs-internal/validation`. Install `zod` (`pnpm add zod`) in your application before importing it."
      },
      {
        "text": "**File:** `src/schemas/register-zod.example.ts`"
      },
      {
        "title": "Independent `ValidatorFunction` Example (Zero External Deps)",
        "text": "**File:** `src/validators/pagination.ts`"
      },
      {
        "title": "6. Practice: Progressive Exercises"
      },
      {
        "title": "Exercise 1 (Beginner): Validate Route Params + Query Together",
        "text": "**Objective**: Enforce both `params.id` (`/^ord-[0-9]+$/`) and `query.currency` (`\"USD\" | \"EUR\"`) in one `createValidationMiddleware` call. • **Suggested File**: `src/exercises/ex1-params-query.ts`"
      },
      {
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
        "title": "7. Build: Validated User Registration API Mini-Project"
      },
      {
        "title": "Objective",
        "text": "Implement `POST /users/register` and `GET /users/:userId` with multi-field schema validation, duplicate email conflict detection (`409`), and RFC 7807 `invalidParams`."
      },
      {
        "title": "Directory Structure"
      },
      {
        "title": "Complete Source Files",
        "text": "**File:** `src/user.schemas.ts`"
      },
      {
        "text": "**File:** `src/server.ts`"
      },
      {
        "title": "8. Common Mistakes & Troubleshooting"
      },
      {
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
      "@rovixjs-internal/security",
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
      "timeout"
    ],
    "sections": [
      {
        "title": "1. Learn: Explicit Application Trust Boundaries (`ADR-019`, `ADR-030`)",
        "text": "**RovixJS** (`@rovixjs-internal/security`) embeds zero-dependency defense-in-depth primitives directly at the application layer: security headers, strict CORS rules, timing-safe Double Submit Cookie CSRF protection, CIDR"
      },
      {
        "title": "Core Security Principles",
        "text": "**All external input is untrusted**: URLs, queries, `X-Forwarded-For`, cookies, JSON payloads, and upload filenames are treated safely before reaching business logic. • **Proxies are untrusted by default**: `trustProxy` "
      },
      {
        "title": "2. Quick Start",
        "text": "**File:** `src/security-quickstart.ts`"
      },
      {
        "title": "3. Explore API: Middleware & Security Primitives"
      },
      {
        "title": "`securityHeaders` & `compileSecurityHeaders`",
        "text": "Precompiles defensive headers once at startup and attaches them on normal responses and error unwinds:"
      },
      {
        "text": "**Default Headers (`defaultSecurityHeaders`)**: `x-content-type-options: nosniff`, `x-frame-options: DENY`, `referrer-policy: no-referrer`, `cross-origin-opener-policy: same-origin`, `cross-origin-resource-policy: same-o"
      },
      {
        "title": "`cors`",
        "text": "Configures strict Cross-Origin Resource Sharing with `204 No Content` preflight responses and `Vary: Origin` preservation:"
      },
      {
        "text": "**Defaults**: `origin: \"*\"`, `credentials: false`, `methods: [\"GET\", \"HEAD\", \"PUT\", \"PATCH\", \"POST\", \"DELETE\"]`. • **Safety Invariant**: Combining `credentials: true` with `origin: \"*\"` throws `TypeError` immediately at "
      },
      {
        "title": "`csrf` & `generateCsrfToken`",
        "text": "Double Submit Cookie CSRF protection using UTF-8 normalized `crypto.timingSafeEqual` (intended for browser cookie sessions rather than stateless bearer APIs):"
      },
      {
        "text": "**Defaults**: `cookie.name = \"rvx-csrf\"`, `cookie.path = \"/\"`, `cookie.sameSite = \"lax\"`, `cookie.secure = true`, `ignoredMethods = [\"GET\", \"HEAD\", \"OPTIONS\"]`. • **Behavior**: Safe methods issue the cookie if absent; mu"
      },
      {
        "title": "`compileProxyTrust`, `resolveClientIp` & `resolveClientProtocol`",
        "text": "Evaluates `X-Forwarded-For` right-to-left only when the socket peer matches your trust policy (`boolean | number | readonly string[] | ((ip: string) => boolean)`). Normalizes IPv4-mapped IPv6 addresses (`::ffff:10.0.0.1`"
      },
      {
        "text": "**File:** `src/proxy-check.ts`"
      },
      {
        "title": "`rateLimit` & `MemoryRateLimitStore`",
        "text": "Sliding-bucket rate limiter setting `ratelimit-limit`, `ratelimit-remaining`, and `ratelimit-reset`, throwing `TooManyRequestsError` (`429`, `ROVIX_RATE_LIMITED`, `retry-after >= 1`) when `maxRequests` is exceeded:"
      },
      {
        "text": "**Defaults**: `windowMs: 60_000`, `maxRequests: 100`, `trustProxy: false`, `message: \"Too many requests, please try again later.\"`. • **Scaling Note**: In clustered or multi-container deployments, implement `RateLimitSto"
      },
      {
        "title": "`requestTimeout`, Body Helpers & `securityPreset`",
        "text": "`requestTimeout(timeoutMs)`: Rejects with `RequestTimeoutError` (`408`) if downstream execution exceeds `timeoutMs` (throws `TypeError` for non-positive or non-finite values). • `readBody`, `readTextBody`, `readJsonBody`"
      },
      {
        "title": "4. Practice: Progressive Exercises"
      },
      {
        "title": "Exercise 1 (Beginner): Reject Unsafe CORS Credentials + Wildcard",
        "text": "**Objective**: Verify `cors()` fails fast on wildcard credentials and succeeds with an explicit origin allowlist. • **Suggested File**: `src/exercises/ex1-cors-guard.ts`"
      },
      {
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
        "title": "5. Build: Hardened Public Gateway API Mini-Project"
      },
      {
        "title": "Objective",
        "text": "Assemble `requestTimeout`, `securityPreset` (CSP, allowlist CORS, `MemoryRateLimitStore`), CSRF bootstrap (`GET /csrf-token`), and Double Submit Cookie `csrf` protection on `POST /account/profile`."
      },
      {
        "title": "Complete Source Code",
        "text": "**File:** `src/server.ts`"
      },
      {
        "title": "6. Common Mistakes & Troubleshooting"
      },
      {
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
      "@rovixjs-internal/database",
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
      "createdatabasehealthchecker"
    ],
    "sections": [
      {
        "title": "1. Learn: ORM Independence (`ADR-017`, `ADR-031`)",
        "text": "Many frameworks wrap database libraries in synthetic repository base classes or restrictive query builders. **RovixJS** intentionally avoids that (`ADR-017`). Instead, `@rovixjs-internal/database` manages **connection li"
      },
      {
        "text": "Currently implemented workspace database packages:"
      },
      {
        "text": "**Optional Peer Dependencies**: Production adapters require installing the corresponding ORM/driver (`drizzle-orm` + `pg`/`mysql2`/`better-sqlite3`, `@prisma/client`, or `mongoose`), whereas `@rovixjs-internal/database` "
      },
      {
        "title": "Native Client Ownership, Required vs. Optional Boot, Transactions & Migrations",
        "text": "**Two Singleton Providers Per Connection**: Calling `createDatabaseFeature(...)` binds both `getDatabaseConnectionToken(name)` (`DatabaseConnection<TClient>` with `.ping()`, `.close()`, `.state`) and `getDatabaseToken(na"
      },
      {
        "title": "2. Quick Start (Zero-Dependency Mock Adapter)",
        "text": "Because `@rovixjs-internal/database` ships `createMockDatabaseAdapter`, you can run and test full lifecycle startup, DI wiring, SQL logging, health probes, and reverse shutdown without provisioning PostgreSQL or MongoDB "
      },
      {
        "text": "**File:** `src/database-quickstart.ts`"
      },
      {
        "title": "3. Explore API: Database Contracts & Multi-Connection Registry"
      },
      {
        "title": "Core Exports (`@rovixjs-internal/database`)",
        "text": "**`getDatabaseToken<T>(name = \"default\")`** / **`getDatabaseConnectionToken<T>(name = \"default\")`** / **`createDatabaseToken<T>(name)`**: Return cached or distinct branded DI `Token` instances after normalizing `name` (`"
      },
      {
        "title": "Class: `DatabaseRegistry` (`createDatabaseRegistry`)",
        "text": "Centralizes multi-database registration (`primary` PostgreSQL + optional `analytics` store) into one coordinated feature:"
      },
      {
        "title": "Adapter Package Summary"
      },
      {
        "title": "4. Practice: Progressive Exercises"
      },
      {
        "title": "Exercise 1 (Beginner): Redact Connection Strings in Diagnostics",
        "text": "**Objective**: Confirm `redactDatabaseUrl` and `redactDatabaseSecrets` hide credentials. • **Suggested File**: `src/exercises/ex1-redact-db.ts`"
      },
      {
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
        "title": "5. Build: Persistent Notes API Mini-Project"
      },
      {
        "title": "Objective",
        "text": "Combine constructor-injected `NotesService`, `@rovixjs-internal/database`'s `DatabaseRegistry`, `createDatabaseHealthChecker`, `readJsonBody(ctx.request)` inside functional feature routes, and graceful shutdown."
      },
      {
        "title": "Complete Source Files",
        "text": "**File:** `src/notes.feature.ts`"
      },
      {
        "text": "**File:** `src/server.ts`"
      },
      {
        "title": "6. Common Mistakes & Troubleshooting"
      },
      {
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
      "@rovixjs-internal/db-drizzle",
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
      "isdrizzleclientavailable(getdrizzletoken)",
      "getdrizzleclient(container)",
      "databaseconnectionerror",
      "await db.transaction(async (tx) => { ... })",
      "drizzle.config.ts",
      "drizzle-kit generate",
      "drizzle-kit migrate",
      "await app.shutdown()",
      "{ db, close: () => pool.end() }",
      "drizzle(pool)",
      "23505",
      "23503",
      "400",
      "409"
    ],
    "sections": [
      {
        "title": "1. Learn: Why `@rovixjs-internal/db-drizzle` Exists",
        "text": "`@rovixjs-internal/db-drizzle` connects Drizzle ORM (`drizzle-orm/node-postgres`, `drizzle-orm/mysql2`, `drizzle-orm/better-sqlite3`) into RovixJS's DI container, health probes, secret redaction, and reverse-order shutdo"
      },
      {
        "text": "**Optional Peer Dependencies**: Production usage requires installing `drizzle-orm` and your SQL driver (`pg`, `mysql2`, or `better-sqlite3`) plus `drizzle-kit` for migrations. Structural mocks matching `DrizzleDatabaseLi"
      },
      {
        "title": "2. Explore API: Exported Contracts (`@rovixjs-internal/db-drizzle`)"
      },
      {
        "title": "3. Quick Start (With `drizzle-orm` + `pg` Peers)",
        "text": "Pass a factory returning `{ db, close }` so `app.shutdown()` drains and closes the underlying driver pool cleanly:"
      },
      {
        "text": "**File:** `src/drizzle-quickstart.example.ts`"
      },
      {
        "title": "4. Runnable Examples (Zero External DB Required)"
      },
      {
        "title": "Example 1: Feature Lifecycle & `close()` Teardown Verification",
        "text": "**File:** `src/drizzle-structural.ts`"
      },
      {
        "title": "Example 2: Injecting `getDrizzleToken()` into Class Services",
        "text": "**File:** `src/health-service-drizzle.ts`"
      },
      {
        "title": "5. Practice, Transactions & Troubleshooting",
        "text": "**Practice**: Update `createDrizzleFeature` to return an async factory that rejects and set `optional: true`; verify `isDrizzleClientAvailable(getDrizzleToken)` handles degraded mode while `getDrizzleClient(container)` t"
      },
      {
        "title": "6. Next Steps",
        "text": "Complete Users CRUD Tutorial — Build a complete feature with Drizzle & PostgreSQL. • Database Error Translation — Translate SQL constraint codes (`23505`, `23503`) into HTTP `400`/`409`."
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
      "@rovixjs-internal/db-prisma",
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
      "@rovixjs-internal/core",
      "configuration",
      "@rovixjs-internal/node",
      "databaseregistry",
      "--starter database --database prisma"
    ],
    "sections": [
      {
        "title": "1. Learn: Managed `PrismaClient` Lifecycle (`ADR-017`, `ADR-031`)",
        "text": "`@rovixjs-internal/db-prisma` manages `PrismaClient` connection (`$connect()`), graceful disconnection (`$disconnect()`) during Core shutdown, secret-redacted startup diagnostics, optional degraded startup, and health ch"
      },
      {
        "text": "**Optional Peer Dependency**: Production apps must install `@prisma/client` and run `prisma generate`. Structurally compatible mock clients implementing `PrismaClientLike` (`$connect`, `$disconnect`) compile and run clea"
      },
      {
        "title": "2. Explore API: Exported Contracts (`@rovixjs-internal/db-prisma`)"
      },
      {
        "title": "3. Quick Start (With `@prisma/client` Peer)",
        "text": "**File:** `src/prisma-quickstart.example.ts`"
      },
      {
        "title": "4. Runnable Structural Examples (Zero External DB Required)"
      },
      {
        "title": "Example 1: Availability Check & Clean `$disconnect()`",
        "text": "**File:** `src/prisma-structural.ts`"
      },
      {
        "title": "Example 2: Injecting Prisma into Class Services",
        "text": "**File:** `src/prisma-service-di.ts`"
      },
      {
        "title": "5. Practice, Transactions & Troubleshooting",
        "text": "**Practice**: Pass `optional: true` and a failing `$connect()` factory into `createPrismaFeature`, boot the application, and confirm `isPrismaClientAvailable(client)` evaluates to `false` without crashing startup. • **Tr"
      },
      {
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
      "@rovixjs-internal/db-mongoose",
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
        "title": "1. Learn: Isolated Mongoose Connections (`ADR-031`)",
        "text": "Standard Mongoose usage often calls the global `mongoose.connect()` singleton, leaking shared connection state across parallel test suites and preventing multi-database isolation."
      },
      {
        "text": "`@rovixjs-internal/db-mongoose` creates **isolated Mongoose `Connection` instances** (`mongoose.createConnection()`) and binds per-model DI tokens into Core's application container, closing connections automatically duri"
      },
      {
        "text": "**Optional Peer Dependency**: Production MongoDB persistence requires installing `mongoose` and running MongoDB. Structural doubles matching `MongooseConnectionLike` allow zero-database local testing."
      },
      {
        "title": "2. Explore API: Verified Contracts (`@rovixjs-internal/db-mongoose`)"
      },
      {
        "title": "3. Quick Start (With `mongoose` Peer)",
        "text": "**File:** `src/mongoose-quickstart.example.ts`"
      },
      {
        "title": "4. Runnable Structural Examples (Zero External MongoDB Required)"
      },
      {
        "title": "Example 1: Structural Model Resolution via `getMongooseModel()`",
        "text": "**File:** `src/mongoose-structural.ts`"
      },
      {
        "title": "Example 2: Injecting Model & Connection Tokens in Services",
        "text": "**File:** `src/mongoose-service-di.ts`"
      },
      {
        "title": "5. Transactions, Replica Sets & Troubleshooting",
        "text": "**Transactions**: Multi-document MongoDB transactions (`await session.withTransaction(...)` via `connection.startSession()`) require a **MongoDB Replica Set** (standalone single-node `mongod` instances reject transaction"
      },
      {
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
      "@rovixjs-internal/http",
      "application/problem+json",
      "@rovixjs-internal/logger-pino",
      "x-request-id",
      "x-correlation-id",
      "traceid",
      "spanid",
      "adr-035",
      "pino",
      "pino-pretty",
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
      "createlogger()",
      "applicationoptions.logger",
      "conflicterror"
    ],
    "sections": [
      {
        "title": "1. Learn: Coordinated Client Errors & Server Telemetry",
        "text": "Production backends need two coordinated signals whenever work succeeds or fails:"
      },
      {
        "text": "**`pino` Optional Peer Note**: `@rovixjs-internal/logger-pino` delegates formatting to `pino` (and optional `pino-pretty` in development) when installed, and ships strict redaction/serializer contracts cleanly in TypeScr"
      },
      {
        "title": "2. Quick Start: Per-Request Child Loggers & Redaction",
        "text": "**File:** `src/logger-quickstart.ts`"
      },
      {
        "title": "3. Explore API: `@rovixjs-internal/logger-pino` & Error Correlation"
      },
      {
        "title": "Logger Factory, Middleware & DI Feature",
        "text": "**`createLogger(options?)`**: Creates a Pino-backed `Logger` (`trace`, `debug`, `info`, `warn`, `error`, `fatal`, `child()`, `flush()`, `asCoreLogger()`). Deep path redaction is enabled automatically (`DEFAULT_REDACT_PAT"
      },
      {
        "title": "Correlating RFC 7807 Errors with Server Logs",
        "text": "**File:** `src/correlated-logging.ts`"
      },
      {
        "title": "4. Practice: Redaction & DI Feature Logging",
        "text": "**Beginner**: Verify `redactSecrets(\"postgres://user:my-pass@host/db authorization=Bearer tok\")` replaces secrets with `\"[REDACTED]\"`. • **Intermediate**: Wire `createLoggingFeature({ options: { level: \"debug\", name: \"wo"
      },
      {
        "text": "**File:** `src/exercises/ex-logging.ts`"
      },
      {
        "title": "5. Common Mistakes & Troubleshooting"
      },
      {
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
      "@rovixjs-internal/observability",
      "traceparent",
      "tracestate",
      "/metrics",
      "@rovixjs-internal/logger-pino",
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
        "title": "1. Learn: The Three Pillars of Telemetry (`ADR-035`)",
        "text": "`@rovixjs-internal/observability` delivers dependency-free (Node built-ins only), OpenTelemetry-aligned distributed tracing, W3C Trace Context propagation (`traceparent`, `tracestate`), cardinality-guarded HTTP metrics, "
      },
      {
        "title": "Critical Architectural Rules",
        "text": "**Middleware Ordering Matters**: Pass `observability()` in `createApplication({ observability })` (so it runs **before** global `app.use(requestLogger())`), guaranteeing `traceId` and `spanId` exist before the child logg"
      },
      {
        "title": "2. Quick Start: Tracing + Logging + `/metrics` Together",
        "text": "Under TypeScript `exactOptionalPropertyTypes: true`, type-parameterize `observability<{ readonly request: HttpRequest }>(manager)` when assigning to `createApplication({ observability })`."
      },
      {
        "text": "**File:** `src/observability-quickstart.ts`"
      },
      {
        "title": "3. Explore API: Exported Symbols & Built-In Metrics"
      },
      {
        "title": "`@rovixjs-internal/observability` Surface"
      },
      {
        "title": "Built-In HTTP Metrics Recorded Automatically"
      },
      {
        "title": "4. Practical Example: Propagating Spans Across Nested Async Services (ALS)",
        "text": "**File:** `src/tracing-als.ts`"
      },
      {
        "title": "5. Practice: Progressive Exercises"
      },
      {
        "title": "Exercise 1 (Beginner): Secret Redaction on URLs & Headers",
        "text": "**Objective**: Verify passwords, tokens, and authorization values mask cleanly before hitting spans or logs. • **Suggested File**: `src/exercises/ex1-redact.ts`"
      },
      {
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
        "title": "6. Build: Monitored Order Checkout API Mini-Project"
      },
      {
        "title": "Objective",
        "text": "Combine `observability`, `requestLogger`, custom business child spans (`SpanKind.INTERNAL`), custom counter metrics, structured in-memory log capture, and a Prometheus `/metrics` endpoint."
      },
      {
        "text": "**File:** `src/server.ts`"
      },
      {
        "title": "7. Common Mistakes & Troubleshooting"
      },
      {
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
      "@rovixjs-internal/cli",
      "rovix",
      "packages/cli",
      "devdependency",
      "\"generate\": \"rovix\"",
      "package.json",
      "rovix doctor",
      "dev",
      "build",
      "start",
      "test",
      "typecheck",
      "adr-031",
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
      "rovix generate <type> <name>",
      "rovix help",
      "rovix version",
      "rovix generate module",
      "rovix inspect:di",
      "rovix dev",
      "rovix migrate",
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
      "--cwd <path>",
      "--overwrite",
      "@rovixjs",
      "@rovixjs-internal",
      "--help, -h",
      "packages/cli/src/commands/doctor.ts",
      "--json",
      "--strict",
      "core",
      "node",
      "router",
      "@rovixjs/*",
      "@rovixjs-internal/*",
      "db-prisma",
      "db-drizzle",
      "db-mongoose",
      "observability"
    ],
    "sections": [
      {
        "title": "1. Two-Tier CLI Architecture (`ADR-032`, `ADR-036`)",
        "text": "RovixJS cleanly separates project scaffolding from in-project code generation and diagnostics across two packages built exclusively on `node:*` standard library modules (`Node.js >= 18.3.0`):"
      },
      {
        "text": "Neither CLI duplicates package-manager lifecycle commands (`dev`, `build`, `start`, `test`, `typecheck`) or wraps ORM migration binaries (`ADR-031`, `ADR-032`)."
      },
      {
        "title": "2. Project Initializer: `create-rovixjs`"
      },
      {
        "title": "Supported Options (`packages/create-rovixjs/src/args.ts`)"
      },
      {
        "text": "*(Legacy flags such as `--template`, `--db`, or `--pm` do not exist and are rejected immediately.)*"
      },
      {
        "title": "Declarative JSON Plan (`--plan`)"
      },
      {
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
        "title": "3. Developer CLI: `rovix` (`@rovixjs-internal/cli`)",
        "text": "Run via package manager exec (`pnpm exec rovix`, `npm exec -- rovix`, `yarn rovix`) or `npm run generate -- ...`:"
      },
      {
        "title": "Top-Level Commands"
      },
      {
        "text": "*(Commands like `rovix generate module`, `rovix inspect:di`, `rovix dev`, or `rovix migrate` do **not** exist.)*"
      },
      {
        "title": "Exact Supported Generator Types (`8` Types)"
      },
      {
        "title": "Generator Flags (`packages/cli/src/commands/generate.ts`)",
        "text": "`--style, -s <functional|class>`: Choose functional factory vs plain class style. • `--directory, -d <path>`: Override default destination directory."
      },
      {
        "title": "4. `rovix doctor` Diagnostics (`packages/cli/src/commands/doctor.ts`)",
        "text": "`rovix doctor` never modifies files or connects to remote registries. Supported flags are `--cwd <path>` and `--json` (there is no `--strict` flag). It verifies:"
      },
      {
        "title": "5. Practical CLI Workflows & End-to-End Tutorial"
      },
      {
        "title": "Workflow 1: Scaffold a Minimal Starter & Verify Health Probes"
      },
      {
        "text": "Verify `GET http://127.0.0.1:3000/health/live`, `GET http://127.0.0.1:3000/health/ready`, `GET http://127.0.0.1:3000/api/greeting`, and `POST http://127.0.0.1:3000/api/greeting`."
      },
      {
        "title": "Workflow 2: Scaffold a Database-Ready Starter (`--database drizzle`)"
      },
      {
        "title": "Workflow 3: Generate a Full `users` Feature with `rovix generate`",
        "text": "Run the generator commands inside your project to create validator, repository, service, guard, controller, and feature manifests with `--dry-run` safety first:"
      },
      {
        "text": "Wire the generated class controller with `static readonly inject` and explicit fields (`erasableSyntaxOnly` safe):"
      },
      {
        "text": "**File:** `src/validators/create-user.validator.ts`"
      },
      {
        "text": "**File:** `src/guards/auth.guard.ts`"
      },
      {
        "text": "**File:** `src/features/users/users.controller.ts`"
      },
      {
        "text": "**File:** `src/features/users/users.feature.ts`"
      },
      {
        "title": "6. Security Input Guards, Troubleshooting & FAQ",
        "text": "`rovix generate` validates names before touching disk, rejecting path traversal (`../escape`), Windows reserved device names (`CON`, `PRN`, `AUX`), and overwriting existing files unless `--overwrite` is supplied."
      },
      {
        "title": "7. Next Steps",
        "text": "Installation & Setup — Review local tarball linking and `npm create` flag forwarding. • Testing Guide — Test generated controllers and services cleanly with Vitest."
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
      "map",
      "src/features/users/users.service.ts",
      "(ctx)",
      "routecontext<nodehttprequest>",
      "ctx",
      "getvalidateddata(...)",
      "@rovixjs-internal/validation",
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
        "title": "1. Learn: What We Are Building",
        "text": "In this tutorial you will build a feature-oriented, production-structured Users CRUD API (`GET`, `POST`, `PUT`, `DELETE`) backed by RovixJS's dependency injection container, `createValidationMiddleware`, typed `HttpError"
      },
      {
        "text": "Every class uses explicit field declarations (`erasableSyntaxOnly` compatible) and pure ESM `.js` relative imports."
      },
      {
        "title": "2. Folder Topology (`src/features/users/`)"
      },
      {
        "title": "3. Step 1: Request Validation Schemas",
        "text": "`createValidationMiddleware` accepts Zod schemas (implementing Standard Schema v1 `~standard`), Valibot, ArkType, `ValidationSchema`, or validator functions. Here is a zero-dependency Standard Schema v1 implementation yo"
      },
      {
        "text": "**File:** `src/features/users/users.schema.ts`"
      },
      {
        "title": "4. Step 2: Domain Service",
        "text": "In a Drizzle- or Prisma-backed app, inject `getDrizzleToken()` or `getPrismaToken()` via `static readonly inject` (see Drizzle ORM Guide). For a standalone runnable walkthrough, use an encapsulated service storing record"
      },
      {
        "text": "**File:** `src/features/users/users.service.ts`"
      },
      {
        "title": "5. Step 3: Controller with Single-Argument `(ctx)` Handlers",
        "text": "Every action method accepts **one** `RouteContext<NodeHttpRequest>` parameter (`ctx`) and reads validated payloads using `getValidatedData(...)` from `@rovixjs-internal/validation`:"
      },
      {
        "text": "**File:** `src/features/users/users.controller.ts`"
      },
      {
        "title": "6. Step 4: Feature Definition",
        "text": "Wire providers with `defineProvider` and attach `createValidationMiddleware` cleanly per route:"
      },
      {
        "text": "**File:** `src/features/users/users.feature.ts`"
      },
      {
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
        "title": "8. Step 6: Verifying with `curl` & Vitest"
      },
      {
        "text": "In Vitest, bind an ephemeral port via `await app.listen(0, \"127.0.0.1\")` and clean up in `afterAll(() => app.shutdown())` (never `app.start()`):"
      },
      {
        "text": "**File:** `tests/users.test.ts`"
      },
      {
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
      "adr-029",
      "adr-033",
      "context",
      "functional feature (context + functions)",
      "class repository + service + controller",
      "feature.context",
      "feature.context(container)",
      "compilefeatureroutes",
      "\"request\"",
      "\"singleton\"",
      "\"transient\"",
      "routecontext",
      "object.create(base)",
      "ctx.readjson()",
      "ctx.getquery()",
      "ctx.state",
      "ctx.logger",
      "readjsonbody(ctx.request)",
      "\"get /\": \"list\"",
      "src/features/reports/reports.feature.ts",
      "repository -> service -> controller",
      "private readonly",
      "erasablesyntaxonly: true",
      "defineprovider(...)",
      "src/features/users/users.feature.ts",
      "\"post /execute\"",
      "reportsfeature",
      "readjsonbody<{ queryname?: string }>(ctx.request)",
      "billingfeature",
      "dependencies: [usersfeature]",
      "user_service_token"
    ],
    "sections": [
      {
        "title": "1. Learn: Functional Context Slices vs Class Constructor DI",
        "text": "RovixJS gives first-class parity to both architectural styles on the same precompiled DI container (`ADR-029`, `ADR-033`):"
      },
      {
        "text": "**Two Runtime Caveats with Functional `feature.context` Routes**: 1. `feature.context(container)` runs **once at startup** during `compileFeatureRoutes` — do not resolve `\"request\"`-scoped tokens there (resolve `\"singlet"
      },
      {
        "title": "2. Functional Pattern Example",
        "text": "**File:** `src/features/reports/reports.feature.ts`"
      },
      {
        "title": "3. Class Layered Pattern Example (`Repository -> Service -> Controller`)",
        "text": "Every class declares explicit `private readonly` fields (compatible with `erasableSyntaxOnly: true`) and wires cleanly through unified `defineProvider(...)`:"
      },
      {
        "text": "**File:** `src/features/users/users.feature.ts`"
      },
      {
        "title": "4. Practice & Next Steps",
        "text": "**Beginner Practice**: Add `\"POST /execute\"` to `reportsFeature` using `readJsonBody<{ queryName?: string }>(ctx.request)` safely without calling `ctx.readJson()`. • **Intermediate Practice**: Create a sibling `billingFe"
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
      "authguard",
      "requirerole",
      "createhttperrorhandler",
      "object.create(null)",
      "(req, ctx, next)",
      "csrf()",
      "@rovixjs-internal/security",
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
        "title": "1. Learn: Middleware Guards Without Package Overhead",
        "text": "RovixJS does not ship a proprietary authentication framework (`@rovixjs/auth` is **Planned / Deferred**). Instead, authentication and RBAC authorization run cleanly as typed `HttpMiddleware` functions (`(ctx, next) => .."
      },
      {
        "title": "2. Build: Stateless HMAC Bearer Auth & Role Guards",
        "text": "Notice every middleware takes **two** parameters `(ctx, next)`, and every route handler takes **one** parameter `(ctx)`:"
      },
      {
        "text": "**File:** `src/auth-app.ts`"
      },
      {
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
        "title": "4. Common Mistakes & Verify",
        "text": "**Writing `(req, ctx, next)` in middleware**: RovixJS middleware receives `(ctx, next)`. • **Applying `csrf()` to stateless Bearer APIs**: Double Submit Cookie CSRF (`@rovixjs-internal/security`) protects cookie-authenti"
      },
      {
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
        "title": "1. Learn: Bounding Collections & Preventing SQL Sort Injection",
        "text": "Unbounded list endpoints return entire tables at once, causing memory spikes and slow SQL queries. Production list APIs enforce:"
      },
      {
        "title": "2. Build: Validated Pagination Middleware & Endpoint",
        "text": "**File:** `src/pagination-app.ts`"
      },
      {
        "title": "3. Verify & Inspect RFC 7807 Invalid Query Output"
      },
      {
        "text": "An allowlist mismatch returns `ValidationError` (`400 Bad Request`, `application/problem+json`):"
      },
      {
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
        "title": "1. Learn: Protecting Internal Schema Details at Repository Boundaries",
        "text": "Database drivers throw raw engine errors exposing table names, SQL constraint names, and internal codes (such as PostgreSQL `23505` unique violation or `23503` foreign key violation). Because RovixJS injects native ORM c"
      },
      {
        "title": "2. Database Driver Error Mapping"
      },
      {
        "title": "3. Build: Error Translator & DI Repository Example",
        "text": "Notice `getDrizzleToken()` provides the Drizzle DI token cleanly and `createLoggingFeature({ options: { level, redact } })` places `level`/`redact` inside `options`:"
      },
      {
        "text": "**File:** `src/account-repository.ts`"
      },
      {
        "title": "4. Client Response vs Internal Log Separation & Verify",
        "text": "**HTTP Client**: Receives a sanitized RFC 7807 `409 Conflict` payload (`type: \"https://rovixjs.dev/errors/409\"`), leaking zero table/index names. • **Server Telemetry**: `createHttpErrorHandler`'s `logger(event)` callbac"
      },
      {
        "title": "5. Next Steps",
        "text": "Logging & Error Correlation • Drizzle ORM Guide"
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
        "title": "1. Learn: Isolation Tiers Without Decorator Hacks",
        "text": "Because RovixJS avoids mutable global singletons, multiple independent applications can execute concurrently inside the same Vitest or `node:test` worker without port collisions or leaking database pools."
      },
      {
        "text": "`@rovixjs/testing` (`TEST-004`) is **Planned / Deferred** and does not exist today. Instead, RovixJS supports four layered testing patterns out of the box using standard Vitest or Node `assert`."
      },
      {
        "title": "2. Quick Start: Ephemeral Port HTTP Test (`port: 0`)",
        "text": "Passing port `0` asks the operating system for a free ephemeral port so parallel tests never fail with `EADDRINUSE`:"
      },
      {
        "text": "**File:** `tests/health-endpoint.test.ts`"
      },
      {
        "title": "3. Understand & Explore Patterns"
      },
      {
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
        "title": "Pattern B: Swapping Providers with `overrides`",
        "text": "**File:** `src/orders.overrides.test.ts`"
      },
      {
        "text": "Disable unrelated background modules in tests with `{ action: \"disable\", feature: \"metrics-cron\" }`."
      },
      {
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
        "title": "4. Practice: Progressive Exercises"
      },
      {
        "title": "Exercise 1 (Beginner): Test Startup Rollback When Config Validation Fails",
        "text": "**Objective**: Confirm invalid configuration puts Core `app.state === \"failed\"` and rejects `initialize()` with `ApplicationInitializationError`. • **Suggested File**: `src/exercises/ex1-config-failure.test.ts`"
      },
      {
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
        "title": "5. Build: Tested Task API Suite Mini-Project"
      },
      {
        "title": "Objective",
        "text": "Build a `tasksFeature` with validation and RFC 7807 `404` handling alongside an integration test suite verifying unit service timestamps, deterministic `CLOCK_TOKEN` overrides, and live `POST` / `GET` / `400` / `404` res"
      },
      {
        "title": "Complete Source Files",
        "text": "**File:** `src/app.ts`"
      },
      {
        "text": "**File:** `tests/tasks.test.ts`"
      },
      {
        "title": "6. Framework Verification Benchmark & Common Mistakes",
        "text": "Inside the framework monorepo (`rovixjs`), suites verify **561 tests across 39 test files** (`pnpm test`) alongside ESM consumer verification (`pnpm validate:packages`)."
      },
      {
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
      "startserver(0, \"127.0.0.1\")",
      "\"detail\"",
      "\"an unexpected error occurred.\"",
      "await app.shutdown()",
      "app.state === \"stopped\"",
      "src/verify-prod.ts"
    ],
    "sections": [
      {
        "title": "1. Learn: Five Production Operational Guarantees",
        "text": "Deploying a **RovixJS** service to production centers on five architectural guarantees:"
      },
      {
        "title": "2. Production Configuration Checklist"
      },
      {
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
        "title": "4. Reverse Proxy (`nginx`) & Kubernetes Probes",
        "text": "Configure Nginx to terminate TLS and forward protocol and client IP headers (`trustProxy` matches the reverse proxy IP/CIDR):"
      },
      {
        "text": "Kubernetes probes (`terminationGracePeriodSeconds` should exceed RovixJS `shutdownTimeoutMs`):"
      },
      {
        "title": "5. Build, Diagnostics & Horizontal Scaling Caveats"
      },
      {
        "title": "Compilation & Health Check Before Shipping"
      },
      {
        "title": "Horizontal Scaling Operational Notes",
        "text": "**`MemoryRateLimitStore` is single-process**: Replace with a shared external `RateLimitStore` (such as Redis or Valkey) when scaling multiple replicas. • **Metrics Scraping**: `createPrometheusMetricsHandler` emits per-p"
      },
      {
        "title": "6. Practice & Verification Solution",
        "text": "**Beginner**: Boot `startServer(0, \"127.0.0.1\")` with `NODE_ENV=production`, trigger an unexpected 500 error, and confirm `\"detail\"` returns `\"An unexpected error occurred.\"` with no stack trace. • **Intermediate**: Quer"
      },
      {
        "text": "**File:** `src/verify-prod.ts`"
      },
      {
        "title": "7. Next Steps",
        "text": "Troubleshooting Guide • Observability, Tracing & Metrics"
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
      "@rovixjs-internal/core",
      "providercycleerror",
      "rovix_core_provider_cycle",
      "app.initialize()",
      "tokena -> tokenb -> tokena",
      "providermetadataerror",
      "rovix_di_metadata_missing",
      "static readonly inject",
      "inject: [...]",
      "defineprovider",
      "static readonly inject = [dep_token] as const;",
      "inject: [dep_token]",
      "providerscopeerror",
      "rovix_di_scope_violation",
      "\"singleton\"",
      "\"request\"",
      "feature.context(container)",
      "feature.context",
      "compilefeatureroutes",
      "scope: \"request\"",
      "requestscopecontainer",
      "featurevisibilityerror",
      "rovix_feature_visibility_error",
      "exports: [...]",
      "dependencies: [...]",
      "global: true",
      "provideroverrideerror",
      "rovix_di_override_forbidden",
      "final: true",
      "@rovixjs-internal/node",
      "lifecyclestateerror",
      "rovix_core_invalid_lifecycle_state",
      "app.get()",
      "app.post()",
      "app.use()",
      "app.listen()",
      "\"stopped\"",
      "createapplication(...)",
      "httpserverstartuperror",
      "eaddrinuse",
      "await app.listen(port)",
      "port",
      "port: 0",
      "app.start()",
      "\"running\"",
      "await app.listen(port, host)",
      "await app.initialize()",
      "app.state === \"ready\" && app.server.state === \"listening\"",
      "options.handler",
      "options.bodyparser",
      "options.observability",
      "features[].routes",
      "createnodehttpapplication",
      "compileapprouter()",
      "typeerror",
      "ctx.readjson()",
      "ctx.getquery()",
      "ctx.state",
      "ctx.logger",
      "ctx.container",
      "definefeature({ context, routes })",
      "routecontext",
      "object.create(base)",
      "ctx.context",
      "#body",
      "#query",
      "#state",
      "#extra",
      "readjsonbody(ctx.request)",
      "@rovixjs-internal/http",
      "app.post(...)",
      "undefined",
      "app.group()",
      "this.service === undefined",
      "app.group(\"/api\", (g) => g.controller(...))",
      "providers",
      "app.controller(controllerdef, { prefix: \"/api\" })",
      "definefeature({ routes: { controller, ... } })",
      "group.controller()",
      "application.container",
      "feature.routes",
      "routes: (r) => { r.get(...) }",
      "definefeature(...)",
      "featureroutesmap",
      "{ prefix?, controller?, routes: { \"method /path\": ... } }",
      "createapplication({ routes })",
      "app.controller(...)",
      "routedefinitionerror",
      "/static/*",
      "/static/*filepath"
    ],
    "sections": [
      {
        "title": "1. Dependency Injection & Feature Graph Errors (`@rovixjs-internal/core`)"
      },
      {
        "title": "`ProviderCycleError` (`ROVIX_CORE_PROVIDER_CYCLE`)",
        "text": "**Symptom**: Startup aborts inside `app.initialize()` listing a dependency loop (`TokenA -> TokenB -> TokenA`). • **Fix**: Break circular constructor dependencies by extracting shared collaboration logic into a third ser"
      },
      {
        "title": "`ProviderMetadataError` (`ROVIX_DI_METADATA_MISSING`)",
        "text": "**Symptom**: Class takes constructor arguments without `static readonly inject` or explicit `inject: [...]` in `defineProvider`. • **Fix**: Add `static readonly inject = [DEP_TOKEN] as const;` to the class or pass `injec"
      },
      {
        "title": "`ProviderScopeError` (`ROVIX_DI_SCOPE_VIOLATION`)",
        "text": "**Symptom**: Either a `\"singleton\"` provider depends on a `\"request\"`-scoped provider, **or** `feature.context(container)` resolves a `\"request\"`-scoped token (because `feature.context` runs once at startup inside `compi"
      },
      {
        "title": "`FeatureVisibilityError` (`ROVIX_FEATURE_VISIBILITY_ERROR`)",
        "text": "**Symptom**: One feature consumes a token owned by another feature without exporting/importing it. • **Fix**: Add the token to the owning feature's `exports: [...]` array AND list the owning feature inside the consumer's"
      },
      {
        "title": "`ProviderOverrideError` (`ROVIX_DI_OVERRIDE_FORBIDDEN`)",
        "text": "**Symptom**: Attempted to override a provider marked `final: true`. • **Fix**: Remove `final: true` from replaceable test bindings."
      },
      {
        "title": "2. Lifecycle & HTTP Server Errors (`@rovixjs-internal/core`, `@rovixjs-internal/node`)"
      },
      {
        "title": "`LifecycleStateError` (`ROVIX_CORE_INVALID_LIFECYCLE_STATE`)",
        "text": "**Cause 1**: Calling `app.get()`, `app.post()`, or `app.use()` after `app.initialize()` / `app.listen()`. • **Cause 2**: Calling `app.initialize()` or `app.listen()` again after `\"stopped\"`."
      },
      {
        "title": "`HttpServerStartupError` / `EADDRINUSE`",
        "text": "**Symptom**: `await app.listen(port)` fails because another process holds the port. • **Fix**: Stop the conflicting process, adjust `PORT`, or pass `port: 0` in test suites so the OS picks a free ephemeral port."
      },
      {
        "title": "Why `app.start()` and `\"running\"` State Do Not Exist",
        "text": "RovixJS Core has **no** `app.start()` method and **no** `\"running\"` state. Call `await app.listen(port, host)` (or `await app.initialize()`) and verify `app.state === \"ready\" && app.server.state === \"listening\"`."
      },
      {
        "title": "Routes Ignored When Passing `options.handler`",
        "text": "**Symptom**: `app.get()`, `app.use()`, `options.bodyParser`, `options.observability`, or `features[].routes` never run. • **Fix**: Omit `options.handler` on `createNodeHttpApplication` whenever you want the built-in rout"
      },
      {
        "title": "3. Feature Contexts, Controllers & Routing Quirks"
      },
      {
        "title": "`TypeError` Calling `ctx.readJson()` Inside Functional `feature.context` Routes",
        "text": "**Symptom**: Calling `ctx.readJson()`, `ctx.getQuery()`, `ctx.state`, `ctx.logger`, or `ctx.container` throws a `TypeError` inside a functional handler under `defineFeature({ context, routes })`. • **Cause**: `compileFea"
      },
      {
        "title": "Controller Dependencies `undefined` When Mounted Under `app.group()`",
        "text": "**Symptom**: Controller action runs with missing injected service (`this.service === undefined`) when registered inside `app.group(\"/api\", (g) => g.controller(...))`. • **Fix**: Register DI controllers in `providers` and"
      },
      {
        "title": "Callback `feature.routes` Functions Not Registered",
        "text": "**Symptom**: Passing `routes: (r) => { r.get(...) }` inside `defineFeature(...)` mounts zero routes. • **Fix**: `compileFeatureRoutes` compiles declarative `FeatureRoutesMap` objects (`{ prefix?, controller?, routes: { \""
      },
      {
        "title": "`RouteDefinitionError`: Catch-All Parameter Missing Name",
        "text": "**Symptom**: Registering `/static/*` fails startup. • **Fix**: Name catch-all wildcards explicitly, e.g., `/static/*filepath`."
      },
      {
        "title": "4. Strict TypeScript Diagnostics & Fixes"
      },
      {
        "title": "5. CLI & Local Package Installation",
        "text": "**`create-rovixjs` rejects `--template`, `--db`, `--pm`**: Use `--starter`, `--database`, `--dialect`, and `--package-manager`. See Installation & Setup. • **`npm install @rovixjs/core` returns 404**: Packages are curren"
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
      "@rovixjs-internal/core",
      "@rovixjs-internal/http",
      "core",
      "@rovixjs-internal/router",
      "http",
      "router -> http",
      "@rovixjs-internal/node",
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
        "title": "2. Package Dependency Direction Rules",
        "text": "Package boundaries are enforced strictly across the monorepo (`ROVIXJS_MASTER_SPEC.md`):"
      },
      {
        "title": "3. Git & Collaboration Rules",
        "text": "**Work on `dev`**, never directly on `main`. • **Never force-push** or merge into `main` without explicit owner approval."
      },
      {
        "title": "4. Verification Commands Before Committing"
      },
      {
        "title": "Framework Monorepo (`rovixjs` — verified baseline `c56f0f7`)"
      },
      {
        "text": "*(Note: In `rovixjs`, all active code and edited documentation pass formatting; three historical status/progress files retain pre-existing Prettier formatting differences tracked without altering project history.)*"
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
    "symbols": [
      "@rovixjs-internal/core",
      "applicationstate",
      "coreapplication<t>",
      "createtoken<t>(description: string): token<t>",
      "istoken(value)",
      "tokenname(token)",
      "defineprovider(options)",
      "), value (",
      "), factory (",
      "), and alias (",
      "). *(note: ",
      ", ",
      ", and ",
      " do not exist. pass ",
      " or cast ",
      " in heterogeneous provider arrays under ",
      "providerscope",
      "\"singleton\" | \"request\" | \"transient\"",
      "container",
      "applicationcontainer",
      "createrequestscope()",
      "requestscopecontainer",
      "dispose()",
      " (uses ",
      ", optional ",
      " *(compiles declarative ",
      " objects; skips callback-form functions; ",
      "featureoverride",
      "provideroverride",
      "applicationoverride",
      "providergraphbuilder",
      "compiledprovidergraph",
      "configurationsnapshot<t>",
      ".get(): deepreadonly<t>",
      ".redacted(): unknown",
      ".tojson(): unknown",
      "toredactedjson",
      "rovixerror",
      "lifecyclestateerror",
      "applicationinitializationerror",
      "applicationshutdownerror",
      "configurationvalidationerror",
      "configurationvalueerror",
      "resourceregistrationerror",
      "resourcecleanuptimeouterror",
      "providermissingerror",
      "providercycleerror",
      "providerduplicateerror",
      "providerscopeerror",
      "providermetadataerror",
      "provideroverrideerror",
      "featurevisibilityerror",
      "featurecycleerror",
      "featureduplicateerror",
      "featureactionerror",
      "featureoverrideerror",
      "@rovixjs-internal/http",
      "composemiddleware(middleware, terminal): composedmiddleware",
      "httpserverstate",
      "resolvehttpserverconfiguration(input?)",
      "defaulthttpserverconfiguration",
      "parsequerystring(querystring)",
      "httpresponse",
      "httpresponse.json",
      ".text",
      ".html",
      ".empty",
      ".redirect",
      "jsonresponse",
      "json",
      "textresponse",
      "text",
      "htmlresponse",
      "html",
      "emptyresponse",
      "empty",
      "redirectresponse",
      "redirect",
      "httperror",
      " (",
      "badrequesterror",
      "400",
      "unauthorizederror",
      "401",
      "forbiddenerror",
      "403",
      "notfounderror",
      "404",
      "methodnotallowederror",
      "405"
    ],
    "sections": [
      {
        "title": "1. Core Engine (`@rovixjs-internal/core`) — 74 Exports",
        "text": "**Application & Lifecycle**: • `createApplication<T>(options: ApplicationOptions<T>): CoreApplication<T>`"
      },
      {
        "title": "2. Transport-Neutral HTTP (`@rovixjs-internal/http`) — 92 Exports",
        "text": "**Middleware & Server Config**: • `composeMiddleware(middleware, terminal): ComposedMiddleware`"
      },
      {
        "title": "3. Radix Routing & Controllers (`@rovixjs-internal/router`) — 69 Exports",
        "text": "**Router**: `createRouter(configure, options?: RouterOptions)`, `HttpRouter` (`handle`, `match`, `findAllowedMethods`, `routes`), `RouteRegistry` (`get`, `post`, `put`, `patch`, `delete`, `head`, `options`, `all`, `on`, "
      },
      {
        "title": "4. Node.js HTTP Adapter (`@rovixjs-internal/node`) — 104 Exports",
        "text": "`createNodeHttpServer(options: NodeHttpServerOptions): NodeHttpServerAdapter` • `createNodeHttpApplication<T>(options?: NodeHttpApplicationOptions<T>): NodeHttpApplication<T>` (alias `createApplication`)"
      },
      {
        "title": "5. Validation (`@rovixjs-internal/validation`) — 17 Exports",
        "text": "`createValidationMiddleware(options: RequestValidationOptions)` (`{ body?, query?, params?, headers?, getBody? }`) • `getValidatedData<T = ValidatedRequestData>(context)`"
      },
      {
        "title": "6. Security (`@rovixjs-internal/security`) — 31 Exports",
        "text": "**Preset & Middleware**: `securityPreset`, `securityHeaders`, `compileSecurityHeaders`, `defaultSecurityHeaders`, `cors`, `csrf`, `generateCsrfToken`, `rateLimit`, `MemoryRateLimitStore`, `requestTimeout` *(no `securityP"
      },
      {
        "title": "7. Database Contracts & Adapters (`database`, `db-drizzle`, `db-prisma`, `db-mongoose`)"
      },
      {
        "title": "`@rovixjs-internal/database` — 47 Exports",
        "text": "`createDatabaseRegistry`, `DatabaseRegistry`, `createDatabaseFeature`, `defineDatabaseFeature`, `registerDatabaseConnection`, `createDatabaseConnection`, `createUnavailableConnection` • `createDatabaseHealthCheck`, `crea"
      },
      {
        "title": "`@rovixjs-internal/db-drizzle` — 15 Exports",
        "text": "`createDrizzleAdapter`, `createDrizzleFeature`, `defineDrizzleFeature`, `createUnavailableDrizzleClient`, `getDrizzleClient`, `isDrizzleClientAvailable`, `getDrizzleToken`, `getDrizzleConnectionToken` (+ 7 TypeScript opt"
      },
      {
        "title": "`@rovixjs-internal/db-prisma` — 15 Exports",
        "text": "`createPrismaAdapter`, `createPrismaFeature`, `definePrismaFeature`, `createUnavailablePrismaClient`, `getPrismaClient`, `isPrismaClientAvailable`, `getPrismaToken`, `getPrismaConnectionToken` (+ 7 TypeScript option/inte"
      },
      {
        "title": "`@rovixjs-internal/db-mongoose` — 25 Exports",
        "text": "`createMongooseAdapter`, `registerMongooseModel`, `registerMongooseModels`, `createMongooseFeature`, `defineMongooseFeature`, `createUnavailableMongooseClient`, `createUnavailableMongooseModel`, `getMongooseClient`, `get"
      },
      {
        "title": "8. Logging & Observability (`logger-pino`, `observability`)"
      },
      {
        "title": "`@rovixjs-internal/logger-pino` — 29 Exports",
        "text": "`createLogger`, `createLoggingFeature`, `requestLogger`, `getRequestLogger`, `hasRequestLogger`, `setRequestLogger`, `getLoggerToken`, `LOGGER_TOKEN`, `REQUEST_LOGGER_TOKEN` • Redaction & serializers: `DEFAULT_CENSOR`, `"
      },
      {
        "title": "`@rovixjs-internal/observability` — 90 Exports",
        "text": "Middleware & Feature: `observability`, `attachObservability`, `createObservabilityManager`, `createObservabilityFeature`, `OBSERVABILITY_TOKEN`, `TRACER_TOKEN`, `METRICS_TOKEN` *(under `exactOptionalPropertyTypes: true`,"
      },
      {
        "title": "9. CLI & Project Scaffolding (`cli`, `create-rovixjs`)"
      },
      {
        "title": "`@rovixjs-internal/cli` — 32 Exports",
        "text": "`runCli`, `handleDoctorCommand`, `handleGenerateCommand`, `printMainHelp`, `printGenerateHelp`, `printDoctorHelp`, `getCliVersion`, `printCliVersion`, `runDoctor`, `runGenerator`, `generatorMap`, `generateController`, `g"
      },
      {
        "title": "`create-rovixjs` — 37 Exports",
        "text": "`runCli`, `parseCliArguments`, `compileProjectPlan`, `printHelp`, `runInteractiveWizard`, `generateProject`, `getPackageScope`, `composePackageJson`, `composeTemplateFiles`, `renderTemplatesToDirectory`, `validateProject"
      }
    ]
  }
];

export function searchDocs(query: string): SearchResult[] {
  if (!query || query.trim().length === 0) return [];
  const q = query.toLowerCase().trim();
  const terms = q.split(/\s+/).filter(Boolean);
  const scored: { result: SearchResult; score: number }[] = [];

  for (const doc of DOCS_SEARCH_INDEX) {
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

    for (const sec of doc.sections) {
      const secTitleLow = sec.title?.toLowerCase() || "";
      const secTextLow = sec.text?.toLowerCase() || "";
      if (terms.every((t) => secTitleLow.includes(t))) {
        score += 50;
        if (score < 85) {
          matchContext = `Section: ${sec.title} — ${sec.text?.slice(0, 100) || ""}`;
        }
        break;
      }
      if (secTextLow.includes(q)) {
        score += 25;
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
        title: doc.title,
        section: doc.section,
        matchContext,
      },
    });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.map((item) => item.result);
}
