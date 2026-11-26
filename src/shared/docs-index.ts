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
    "section": "Introduction",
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
  },
  {
    "slug": "architecture-internals",
    "title": "How RovixJS Works Internally",
    "section": "Introduction",
    "description": "Boot phases, DI graph compilation, radix trie construction, onion middleware composition, feature.context rules, and reverse disposal.",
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
  sections: { title?: string; text?: string }[];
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
      "@rovixjs-internal/core",
      "@rovixjs-internal/http",
      "@rovixjs-internal/router",
      "@rovixjs-internal/node",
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
      "@rovixjs-internal/security",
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
      "@rovixjs-internal/*",
      "0.0.0",
      "@rovixjs/auth",
      "@rovixjs/cache",
      "@controller",
      "@injectable"
    ],
    "sections": [
      {
        "title": "What Is RovixJS?",
        "text": "**RovixJS** is a modular, strict-TypeScript backend framework for Node.js (`>=20.19.0`, tested with `>=22.0.0`). It combines an explicit dependency-injection runtime (`@rovixjs-internal/core`), a radix-trie router and RF"
      },
      {
        "title": "Why RovixJS? Framework Philosophy",
        "text": "Traditional Node.js frameworks often force a painful binary choice:"
      },
      {
        "text": "RovixJS is engineered around five explicit principles:"
      },
      {
        "title": "Performance & Security Philosophy",
        "text": "**Performance Without Microbenchmark Theater**: Static routes resolve from a flat exact-match table before parametric/wildcard radix traversal, routes compile once at startup instead of dynamically per request, and middl"
      },
      {
        "title": "High-Level Architecture at a Glance"
      },
      {
        "text": "Dive deeper in How RovixJS Works Internally."
      },
      {
        "title": "When to Use RovixJS (and When Not To)"
      },
      {
        "title": "Choose RovixJS when you want:",
        "text": "Type-safe Node.js REST APIs or modular monoliths without decorator/reflection magic. • Flexibility to combine functional modules for lightweight endpoints with class controllers/repositories for complex domain services."
      },
      {
        "title": "Do NOT choose RovixJS today if you need:",
        "text": "**Public npm Registry Consumption Right Now**: Framework packages are currently private (`@rovixjs-internal/*`, `0.0.0`) inside the development workspace until public package publishing gates close. • **Built-in Auth, Ca"
      },
      {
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
      },
      {
        "title": "Understanding Generated Files, Scripts, and Common Beginner Mistakes"
      },
      {
        "title": "What `create-rovixjs` Generates in the Minimal Starter"
      },
      {
        "title": "Using `--` When Forwarding Flags Through `npm create`",
        "text": "With `npm`, flags meant for `create-rovixjs` require an explicit `--` separator; `pnpm` and `yarn` accept flags directly:"
      },
      {
        "title": "TypeScript vs. JavaScript Usage",
        "text": "RovixJS targets TypeScript with strict settings (`strict: true`, `exactOptionalPropertyTypes: true`, `erasableSyntaxOnly: true`). While plain Node.js ESM JavaScript can import built `.js` entry points from `@rovixjs-inte"
      },
      {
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
        "title": "Minimal Starter (`--starter minimal`)",
        "text": "Generated by `create-rovixjs <name> --starter minimal`:"
      },
      {
        "text": "Total files generated: **15 files** (`base` template + `minimal` template + `package.json`)."
      },
      {
        "title": "Database Starter (`--starter database`)",
        "text": "When you pass `--starter database` with `--database drizzle`, `prisma`, or `mongoose`, `create-rovixjs` replaces the sample `greeting` feature with database wiring and a working `users` persistence feature:"
      },
      {
        "title": "Drizzle ORM Variant (`--database drizzle`)"
      },
      {
        "title": "Prisma ORM Variant (`--database prisma`)",
        "text": "Replaces Drizzle files with `prisma/schema.prisma`, `src/database/prisma.ts`, and Prisma-backed `src/features/users/users.service.ts`."
      },
      {
        "title": "Mongoose ODM Variant (`--database mongoose`)",
        "text": "Replaces SQL schema files with `src/database/models/user.model.ts` and `src/database/connection.ts` using `createMongooseFeature` and `createModelFeature`."
      },
      {
        "title": "Scaling Into Layered Feature Modules",
        "text": "As your backend grows (either **Functional** or **Class-Based**), expand each folder under `src/features/<name>/` and reserve `src/shared/` strictly for truly cross-cutting helpers:"
      },
      {
        "title": "Role of Every Directory and Layer"
      },
      {
        "title": "Feature Boundaries & Encapsulation",
        "text": "In RovixJS, a feature created with `defineFeature(...)` acts as an explicit DI encapsulation boundary:"
      },
      {
        "title": "Next Steps",
        "text": "Learn the two first-class coding styles in Functional Development and Class-Based Development. • Scaffold additional modules quickly with `rovix generate`."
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
      "@rovixjs-internal/router"
    ],
    "sections": [
      {
        "title": "High-Level Feature Matrix"
      },
      {
        "title": "RovixJS vs Express",
        "text": "Express remains ubiquitous for small scripts and legacy maintenance, but it leaves nearly every production concern to third-party glue:"
      },
      {
        "title": "RovixJS vs Fastify",
        "text": "Fastify and RovixJS both value explicit modular boundaries and upfront compilation:"
      },
      {
        "title": "RovixJS vs NestJS",
        "text": "NestJS introduced structured enterprise architecture to Node.js, primarily via TypeScript decorators and reflection metadata:"
      },
      {
        "title": "Benchmark Transparency",
        "text": "RovixJS does **not** publish cherry-picked microbenchmarks claiming artificial speeds. All published repository numbers come directly from `benchmarks/results/optimized.json` under the local workspace harness (`autocanno"
      },
      {
        "text": "Always benchmark **your actual database queries, serialization payloads, and security middleware stack** on your target deployment hardware rather than relying on synthetic empty-handler numbers."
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
      "schema[\"~standard\"].version === 1",
      "zod@^3.24",
      "zod/v4",
      "zod (zod@^3.24 or zod/v4)",
      "valibot@^1.0",
      "valibot (valibot@^1.0)",
      "arktype@^2.0",
      "arktype (arktype@^2.0)",
      "legacy joi / yup / custom classes"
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
        "title": "7B. Third-Party Standard Schema Libraries (Zod, Valibot, ArkType)",
        "text": "Because `@rovixjs-internal/validation` inspects the open **Standard Schema v1** (`schema[\"~standard\"].version === 1`) contract at runtime, any schema library exporting `~standard` works identically with `validateRequest`"
      },
      {
        "title": "Verifying Any Schema at Startup with `isStandardSchema`"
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
        "title": "6B. Authentication, Authorization & Production Security Checklist",
        "text": "RovixJS handles transport headers, CORS, CSRF, rate limiting, trusted proxy resolution, request size limits, and timeouts out of the box—while delegating session/JWT signing and user stores to your application guards:"
      },
      {
        "text": "Replace `origin: \"*\"` with an explicit origin allowlist when `credentials: true`. • Keep `cookie.secure: true` on `csrf(...)` behind HTTPS termination (`resolveClientProtocol(ctx.request, trustProxy) === \"https\"`)."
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
      ", rovixjs generates matching driver imports, schema tables, and ",
      "node-postgres",
      "mysql2/promise",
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
        "title": "5B. Dialect Configurations & Migration Workflow (PostgreSQL, MySQL, SQLite)",
        "text": "When scaffolding with `create-rovixjs --starter database --database drizzle --dialect <postgresql|mysql|sqlite>`, RovixJS generates matching driver imports, schema tables, and `drizzle.config.ts`:"
      },
      {
        "title": "PostgreSQL (`node-postgres` + `pg`)"
      },
      {
        "title": "MySQL (`mysql2/promise`)"
      },
      {
        "title": "SQLite (`better-sqlite3`)"
      },
      {
        "title": "Step-by-Step Drizzle Kit Migrations"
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
        "text": "CLI Code Generators (`rovix generate`) — Compare all 8 functional vs. class code templates and work through 6 hands-on CLI tutorials. • CLI Doctor Diagnostics (`rovix doctor`) — Inspect all 4 check categories, `--json` o"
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
      "app.group",
      "definecontroller",
      "app.controller(def)",
      "feature.routes",
      "app.group(...)",
      "@rovixjs-internal/validation",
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
        "title": "Functional vs. Class CRUD Wiring Summary"
      },
      {
        "title": "1. Functional Repository + Factory Route Group (`app.group`)"
      },
      {
        "title": "2. Class-Based Controller + `defineController`"
      },
      {
        "title": "Key Rules to Remember Across Both Patterns",
        "text": "**Always handle DI controller mounting cleanly**: Register controllers using `app.controller(def)` or `feature.routes` rather than inside `app.group(...)`. • **Never trust unvalidated payloads**: Pair JSON reading with `"
      },
      {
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
      "src/verify-prod.ts",
      "listening port & host",
      "health probes",
      "graceful shutdown",
      "forwarded client ip",
      "node:22-alpine",
      "ratelimit(...)",
      "[\"127.0.0.1\", \"10.0.0.0/8\"]"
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
        "text": "Troubleshooting Guide"
      },
      {
        "title": "Verified Runtime Behavior vs. Recommended Infrastructure Templates"
      },
      {
        "title": "Recommended Production Dockerfile (`node:22-alpine`)"
      },
      {
        "title": "Recommended Nginx / Caddy Upstream Snippet"
      },
      {
        "text": "Ensure `trustProxy` in `rateLimit(...)` lists only your reverse proxy's internal IP/CIDR (`[\"127.0.0.1\", \"10.0.0.0/8\"]`)."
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
      "@rovixjs-internal/*",
      "@rovixjs/*",
      "package.json",
      "node_modules/@rovixjs-internal",
      "create-rovixjs",
      "--package-scope @rovixjs-internal",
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
      "node dist/server.js",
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
      "@rovixjs-internal/router",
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
      "overrides"
    ],
    "sections": [
      {
        "title": "1. Installation & Workspace Resolution"
      },
      {
        "title": "`ERR_MODULE_NOT_FOUND` or `Cannot find package '@rovixjs/core'`",
        "text": "**Cause:** RovixJS workspace packages are currently `\"private\": true` at version `0.0.0` under `@rovixjs-internal/*` (not published to public npm under `@rovixjs/*`). • **Diagnosis:** Inspect `package.json` dependencies "
      },
      {
        "title": "`npm create rovixjs@latest` ignores flags (`--starter`, `--yes`)",
        "text": "**Cause:** Without `--`, `npm create` interprets flags for `npm` instead of passing them to `create-rovixjs`. • **Diagnosis:** Check whether prompts still appear interactively."
      },
      {
        "text": "**Verification:** Add `--dry-run` first to print the planned files cleanly."
      },
      {
        "title": "2. Node.js Runtime & ESM Module Resolution"
      },
      {
        "title": "`ERR_MODULE_NOT_FOUND` importing `./app` in TypeScript",
        "text": "**Cause:** Framework `tsconfig` uses `\"module\": \"NodeNext\"` and `\"moduleResolution\": \"NodeNext\"`, requiring explicit `.js` extensions on relative ESM imports. • **Diagnosis:** Search for extensionless relative imports (`"
      },
      {
        "title": "Unsupported Node.js Version (`SyntaxError` or `util.parseArgs` gaps)",
        "text": "**Cause:** Running on Node `< 20.19.0`. • **Diagnosis:** Run `node -v`."
      },
      {
        "title": "3. TypeScript Strictness & Compiler Errors"
      },
      {
        "title": "`TS1294: This syntax is not allowed when 'erasableSyntaxOnly' is enabled`",
        "text": "**Cause:** Used TypeScript constructor parameter properties (`constructor(private readonly service: UsersService)`), enums with values, or parameter decorators disallowed by `erasableSyntaxOnly: true`. • **Diagnosis:** I"
      },
      {
        "text": "**Verification:** Re-run `tsc --noEmit`."
      },
      {
        "title": "`TS2322: Property 'inject' / ProviderDefinition contravariance on 'dispose'`",
        "text": "**Cause:** Passing a concretely typed `defineProvider<MyType>({ ..., dispose(inst) { ... } })` into a heterologous `ProviderDefinition[]` array fails contravariant check against `ProviderDefinition<unknown>`. • **Diagnos"
      },
      {
        "title": "`defineController` constructor parameter mismatch (`ClassConstructor`)",
        "text": "**Cause:** `UsersController` expects typed arguments (`constructor(service: UsersService)`), whereas `@rovixjs-internal/router`'s `ClassConstructor` expects `new (...args: readonly unknown[]) => unknown`. • **Diagnosis:*"
      },
      {
        "title": "4. Dependency Injection & Feature Visibility"
      },
      {
        "title": "`ProviderMetadataError` (`ROVIX_DI_METADATA_MISSING`)",
        "text": "**Cause:** Registered a class taking constructor arguments without declaring `static readonly inject = [...] as const` (or `inject: [...]` on `defineProvider`). • **Diagnosis:** Container initialization fails citing miss"
      },
      {
        "title": "`FeatureVisibilityError` (`ROVIX_FEATURE_VISIBILITY_ERROR`)",
        "text": "**Cause:** Feature `A` injects a token provided by Feature `B` without `B` listing it in `exports` or `A` declaring `dependencies: [featureB]`. • **Diagnosis:** Inspect error message showing requesting feature and unexpo"
      },
      {
        "title": "`ProviderCycleError` (`ROVIX_CORE_PROVIDER_CYCLE`) / `FeatureCycleError`",
        "text": "**Cause:** Feature or provider dependency cycle (`A -> B -> A`). • **Solution:** Extract shared logic into a third foundational feature/provider consumed by both."
      },
      {
        "title": "`ProviderScopeError` (`ROVIX_DI_SCOPE_VIOLATION`)",
        "text": "**Cause:** A `\"singleton\"` provider (or `feature.context(container)` at startup) tried to inject a `\"request\"`-scoped token. • **Solution:** Move request-specific resolution inside handlers via `requestContainer.get(TOKE"
      },
      {
        "title": "`ProviderOverrideError` (`ROVIX_DI_OVERRIDE_FORBIDDEN`)",
        "text": "**Cause:** Attempted to replace a provider marked `final: true` via `overrides`. • **Solution:** Remove `final: true` on providers intended to be swappable in tests."
      },
      {
        "title": "5. Application Lifecycle & State Transitions"
      },
      {
        "title": "`LifecycleStateError` (`Cannot initialize ... stopped`) or confusion with `\"running\"`",
        "text": "**Cause:** RovixJS `ApplicationState` uses `\"created\" | \"initializing\" | \"ready\" | \"shuttingDown\" | \"stopped\" | \"failed\"` (there is **no** `\"running\"` state and **no** `app.start()` method). Stopped applications cannot b"
      },
      {
        "title": "6. Routing, Controllers & Middleware Execution"
      },
      {
        "title": "`TypeError: Cannot read private member #body/#query/#state` in `feature.context` route",
        "text": "**Cause:** When a feature defines `context(container)` AND object-form `feature.routes`, the router wraps `DefaultHandlerContext` using `Object.create(baseContext)`, breaking private `#field` accessors (`ctx.readJson()`,"
      },
      {
        "title": "Controller Dependencies Undefined When Mounted Inside `app.group(...)`",
        "text": "**Cause:** Nested sub-group registries inside `app.group(prefix, g => g.controller(...))` do not propagate `application.container`. • **Solution:** Mount DI controllers via `app.controller(def, { prefix })` or inside `de"
      },
      {
        "title": "`app.use(...)` / `app.get(...)` / `options.observability` Ignored!",
        "text": "**Cause:** Passed custom `options.handler` to `createNodeHttpApplication({ handler })`, which bypasses internal `compileAppRouter()`. • **Solution:** Omit `options.handler` when using `app.*` routes, `bodyParser`, and `o"
      },
      {
        "title": "`RouteConflictError` at Startup",
        "text": "**Cause:** Registering conflicting dynamic segment names at the same depth (e.g., `/users/:id` and `/users/:userId`). • **Solution:** Standardize parameter names at each trie segment (`/users/:id`)."
      },
      {
        "title": "7. Body Parsing, Size Limits & Validation"
      },
      {
        "title": "`413 PayloadTooLargeError` (`ROVIX_BODY_TOO_LARGE`)",
        "text": "**Cause:** Body exceeded default `1_048_576` bytes (`1 MB`) or `10_485_760` bytes (`10 MB` multipart) / custom `maxBytes`. • **Solution:** Increase `maxBytes` / `maxTotalBytes` per upload route (`ctx.readMultipart({ maxF"
      },
      {
        "title": "`415 UnsupportedMediaTypeError` (`ROVIX_MISSING_CONTENT_TYPE`)",
        "text": "**Cause:** Request carries body without `Content-Type` header when `allowMissingContentType` is unset. • **Solution:** Send `Content-Type: application/json` (or explicitly opt in where legacy webhooks require it)."
      },
      {
        "title": "`400 ValidationError` (`ROVIX_VALIDATION_ERROR`) / missing `ctx.validated`",
        "text": "**Cause:** Payload failed Standard Schema (`Zod`/`Valibot`/`ArkType`) or custom validation, OR forgot to include `createValidationMiddleware` before reading `getValidatedData(ctx)`. • **Solution:** Inspect RFC 7807 `inva"
      },
      {
        "title": "8. Security Suite (CORS, CSRF, Rate Limit, Proxies)"
      },
      {
        "title": "`TypeError: CORS misconfiguration: Wildcard origin ('*') cannot be used when credentials are true`",
        "text": "**Solution:** Provide explicit allowed origin string, array, `RegExp`, or async validator callback alongside `credentials: true`."
      },
      {
        "title": "`403 ROVIX_CSRF_INVALID` / `ROVIX_CSRF_MISSING` in Local HTTP Tests",
        "text": "**Cause:** Default CSRF cookie sets `Secure` (`secure: true`), which plain `http://localhost` rejects, or client omitted cookie / `x-csrf-token` header. • **Solution:** Configure `csrf({ cookie: { secure: process.env.NOD"
      },
      {
        "title": "`resolveClientIp` / Rate Limiter Groups All Users Behind Proxy",
        "text": "**Cause:** Default `trustProxy` is `false` so Node ignores spoofable `X-Forwarded-For` headers. • **Solution:** Configure trusted proxy IPs/CIDRs (`trustProxy: [\"10.0.0.0/8\", \"127.0.0.1\"]`) or exact hop count behind your"
      },
      {
        "title": "9. Database, ORMs (Drizzle / Prisma / Mongoose) & Transactions"
      },
      {
        "title": "`DatabaseInitializationError` Redacted Message vs Real Cause",
        "text": "**Cause:** RovixJS redacts credentials/URIs via `redactDatabaseError` before throwing `DatabaseInitializationError`. • **Diagnosis:** Inspect underlying `err.cause` safely in structured server logs (never return raw erro"
      },
      {
        "title": "Drizzle SQL Dialect Driver Errors",
        "text": "**Cause:** Mixing Postgres (`pg`) connection string or driver options with `mysql2` or `better-sqlite3` config. • **Solution:** Align `dialect` in `drizzle.config.ts` (`postgresql` | `mysql` | `sqlite`), installed driver"
      },
      {
        "title": "Prisma `P2002` Unique Constraint or `P2025` Not Found Bubbles as HTTP `500`",
        "text": "**Solution:** Map database constraint codes explicitly using Database Error Translation into `ConflictError` (409) or `NotFoundError` (404)."
      },
      {
        "title": "Mongoose `session.withTransaction` Fails on Local MongoDB",
        "text": "**Cause:** MongoDB ACID multi-document transactions require a **replica set** or sharded cluster (`rs.initiate()`), not standalone single-node `mongod`. • **Solution:** Initialize a single-node replica set in local Docke"
      },
      {
        "title": "10. Logging, Observability, CLI, Build, Testing & Deployment"
      },
      {
        "title": "Structured Secrets Leaked in Custom Logs",
        "text": "**Cause:** Logged raw config snapshots (`app.configuration.get()`) or request headers instead of redacted forms. • **Solution:** Always log `config.redacted()`, configure `secretPaths` in `createConfigurationSnapshot`, a"
      },
      {
        "title": "`observability()` TypeScript Error (`exactOptionalPropertyTypes`)",
        "text": "**Cause:** Missing explicit request generic when combining `createNodeHttpApplication` and `observability(manager)`. • **Solution:** Pass `observability<{ readonly request: HttpRequest }>(manager)`."
      },
      {
        "title": "`getActiveSpan(ctx)` Returns `undefined`",
        "text": "**Solution:** Pass `observability(...)` in `createNodeHttpApplication` options (without overriding with bare `options.handler`) so telemetry middleware wraps requests before route dispatch."
      },
      {
        "title": "High Memory Usage from Prometheus `/metrics`",
        "text": "**Cause:** Using unbounded high-cardinality attributes (`userId`, full URL path with IDs, UUIDs) on `Counter` / `Histogram`. • **Solution:** Restrict attributes to bounded enums (`method`, `route` pattern, `status_code`)"
      },
      {
        "title": "`rovix generate guard --style class` Fails `erasableSyntaxOnly` Check",
        "text": "**Cause:** The built-in class template emitted by `packages/cli/src/generators/guard.ts` currently writes `constructor(private readonly options: ...)`. • **Diagnosis:** Running `tsc --noEmit` flags TS1294 on the newly ge"
      },
      {
        "title": "Port Already In Use (`EADDRINUSE`) During Vitest Suites",
        "text": "**Cause:** Tests hardcoded `port: 3000` instead of ephemeral port binding or failed to close apps cleanly in `afterEach`. • **Solution:** Always pass `port: 0` in tests (`app.listen(0, \"127.0.0.1\")`) or test routes purel"
      },
      {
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
      "[core kernel & di](/docs/api-core)",
      "[database & orm adapters](/docs/api-database)",
      "[cli & project initializer](/docs/api-cli)",
      "10",
      "11",
      "12",
      "13",
      "14",
      "@rovixjs-internal/*",
      ".d.ts",
      "@rovixjs/*",
      "0.0.0",
      "@rovixjs/testing",
      "@rovixjs/auth",
      "@rovixjs/cache",
      "@controller",
      "@injectable",
      "node scripts/generate-api-docs.mjs",
      "node test/verify-docs-audit.mjs"
    ],
    "sections": [
      {
        "title": "Subsystem Reference Portals"
      },
      {
        "title": "Complete 14-Package Symbol Inventory"
      },
      {
        "title": "Unimplemented & Planned Symbols Notice",
        "text": "The following names do **not** exist in any `@rovixjs-internal/*` `.d.ts` declaration today and must not be imported:"
      },
      {
        "text": "Check live package parity anytime by running `node scripts/generate-api-docs.mjs` followed by `node test/verify-docs-audit.mjs`."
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
      "@rovixjs-internal/core",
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
      "@rovixjs-internal/http",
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
      "observability"
    ],
    "sections": [
      {
        "title": "Architecture Overview",
        "text": "RovixJS is intentionally split into focused layers where **core** knows nothing about Node.js sockets and **router/http** know nothing about your database or DI tokens unless wired together by `createNodeHttpApplication`"
      },
      {
        "title": "Phase 1: Application Boot & Feature Initialization",
        "text": "When `await app.initialize()` is called on `createNodeHttpApplication(...)`:"
      },
      {
        "text": "Validates feature dependencies and ensures exported tokens obey explicit `exports` visibility (unless `global: true`). • Registers all providers and detects duplicate tokens or unresolvable cycles deterministically."
      },
      {
        "text": "**Singleton Eager Initialization & Hook Ordering**:"
      },
      {
        "text": "Resolves singletons in topological dependency order and runs provider `initialize` hooks followed by feature `initialize` hooks. • **Rollback Guarantee**: If any provider or feature `initialize` hook throws during startu"
      },
      {
        "text": "**Router Compilation (`node` + `router`)**:"
      },
      {
        "text": "Unless a custom `options.handler` is provided, `compileAppRouter(container)` collects routes registered via `app.get/post/...`, `app.controller(...)`, `app.group(...)`, and object-form `feature.routes`. • Builds an immut"
      },
      {
        "text": "**Listening Transition (`node`)**:"
      },
      {
        "text": "When started via `app.listen(port, host)`, binds the underlying `node:http` server after core readiness succeeds (or waits/initializes first) and sets `app.server.state = \"listening\"`."
      },
      {
        "text": "**Critical Bypass Behavior (`options.handler`)** Passing a custom `handler` function to `createNodeHttpApplication({ handler })` **replaces** internal `compileAppRouter()`. When you pass custom `handler`, `options.observ"
      },
      {
        "title": "Phase 2: Route Compilation & Feature Context Rules",
        "text": "Understanding two internal subtleties saves hours of debugging:"
      },
      {
        "title": "1. Functional `feature.routes` vs Callback Form",
        "text": "In `@rovixjs-internal/core` (`features.ts`), `compileFeatureRoutes` processes object-form route definitions:"
      },
      {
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
        "title": "Phase 3: Request Execution Pipeline",
        "text": "For every HTTP request hitting a listening RovixJS server:"
      },
      {
        "text": "If the path matches another HTTP method and `autoHead` is enabled, `HEAD` automatically maps to `GET` with response body stripped. • Otherwise, triggers `405 Method Not Allowed` (with `Allow` header when enabled) or `404"
      },
      {
        "text": "**Onion Middleware Composition (`composeMiddleware`)**:"
      },
      {
        "text": "Middleware runs sequentially from outermost (`observability`, `bodyParser`, `app.use(...)`) -> feature middleware -> controller middleware -> route middleware -> handler -> back out in reverse order. • Throwing an `HttpE"
      },
      {
        "text": "**RFC 7807 Problem Details Boundary (`http`)**:"
      },
      {
        "text": "Serializes errors into `application/problem+json; charset=utf-8` with correlation IDs, status codes, and environment-aware message/stack redaction."
      },
      {
        "title": "Phase 4: Graceful Shutdown & Reverse Disposal",
        "text": "When `app.shutdown()` or `app.close(signal)` runs:"
      },
      {
        "title": "Next Steps",
        "text": "Compare RovixJS architectural trade-offs against Express, Fastify, and NestJS in Framework Comparison. • Explore both Functional Development and Class-Based Development to see how these internals surface in your daily co"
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
      "@rovixjs-internal/http",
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
      "error",
      "validationerror",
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
        "title": "1. Functional Philosophy in RovixJS",
        "text": "Functional RovixJS applications avoid class hierarchies, mutable `this` state, and reflection metadata in favor of:"
      },
      {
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
        "title": "4. Functional Middleware, Guards, and Validators",
        "text": "In RovixJS, **middleware** (`HttpMiddleware<RouteContext>`), **guards**, and **validators** are all composable functions:"
      },
      {
        "title": "Functional Middleware"
      },
      {
        "title": "Functional Guard"
      },
      {
        "title": "Functional Validator",
        "text": "Functions taking `(value: unknown) => Output` (or objects implementing `ValidationSchema` or Standard Schema v1) plug directly into `validateRequest` or `createValidationMiddleware`:"
      },
      {
        "text": "Wait—when calling `validateRequest(raw, parseCreateTaskInput)` inside a handler or `createValidationMiddleware({ body: parseCreateTaskInput })`, `compileValidator` wraps thrown `Error` / `ValidationError` cleanly into va"
      },
      {
        "title": "5. Functional Database Integration & Repository Functions",
        "text": "Instead of stateful classes, pass your Drizzle/Prisma/Mongoose client (or `DatabaseConnection`) into a factory returning pure data functions:"
      },
      {
        "text": "**File:** `src/functional/user-repository-pattern.ts`"
      },
      {
        "title": "6. Complete Runnable Example: Functional Users API",
        "text": "Below is the complete **Users CRUD API** built in pure Functional style—covering:"
      },
      {
        "text": "**File:** `src/functional/users-api.ts`"
      },
      {
        "title": "7. Testing Functional Components & Scaling Large Apps"
      },
      {
        "title": "Unit Testing Pure Factories",
        "text": "Because `createUsersService(mockRepo)` has no framework wrapper or container dependency, you can test domain logic directly in milliseconds:"
      },
      {
        "text": "**File:** `src/functional/users-api.test.ts`"
      },
      {
        "title": "Organizing Large Functional Applications",
        "text": "Keep each feature folder (`src/features/users/`) split into `users.repository.ts`, `users.service.ts`, `users.validator.ts`, `users.routes.ts`, and `users.feature.ts`. • Export only public **service tokens** via `exports"
      },
      {
        "title": "8. Best Practices & Limitations of Functional Style"
      },
      {
        "title": "Strengths",
        "text": "Minimal syntactic noise (`Object.freeze` objects, zero `this` binding bugs, zero `erasableSyntaxOnly` constructor pitfalls). • Trivial unit testing without instantiating DI containers."
      },
      {
        "title": "Limitations to Watch",
        "text": "**Explicit Container Handoff for Dynamic Route Groups**: Functional route groups inside `app.group(...)` should capture a container getter (`() => app.container!.get(...)`) resolved when handlers run (after `app.initiali"
      },
      {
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
      "\"erasablesyntaxonly\": true",
      "readonly #repo: ...;",
      "private readonly repo: ...;",
      "constructor(private readonly repo: ...)",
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
      "@rovixjs-internal/router",
      "app.group(\"/api\", (routes) => routes.controller(...))",
      "application.container",
      "app.controller(def, { prefix })",
      "feature.routes",
      "), where ",
      "src/class-based/audit-controller.ts",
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
      "overrides",
      "src/class-based/users-override.test.ts",
      "new userscontroller(...)",
      "new userscontroller(stubservice)",
      "controller -> service -> repository",
      "feature.routes.controller",
      "user_repo_token",
      "providermetadataerror",
      "constructor(private readonly x: t)",
      "mycontroller as unknown as classconstructor",
      "...args: readonly unknown[]"
    ],
    "sections": [
      {
        "title": "1. Class-Based Philosophy in RovixJS",
        "text": "Class-based modules appeal to developers who prefer cohesive object encapsulation, explicit method groups (`list`, `getById`, `create`, `update`, `remove`), and automatic constructor dependency wiring:"
      },
      {
        "title": "2. Constructor Dependency Injection & `static readonly inject`",
        "text": "Every injectable class lists its constructor dependencies in `static readonly inject`:"
      },
      {
        "text": "**File:** `src/class-based/di-basics.ts`"
      },
      {
        "text": "**Avoid TypeScript Parameter Properties** RovixJS compiles packages with `\"erasableSyntaxOnly\": true` so code works cleanly with native Node.js TypeScript execution and type stripping. Always declare properties (`readonl"
      },
      {
        "title": "3. Tokens, `defineProvider`, Scopes & Feature Encapsulation",
        "text": "When you want interface-driven loose coupling (e.g., swapping a Drizzle repository for an in-memory double in tests):"
      },
      {
        "title": "4. Class Controllers, Middleware & Mounting Rules",
        "text": "Use `defineController` from `@rovixjs-internal/router` to pair a controller class with a path prefix, middleware, and route action map."
      },
      {
        "text": "**Controller Mounting & DI Container Visibility** `app.group(\"/api\", (routes) => routes.controller(...))` registers nested paths inside a sub-group registry that does **not** forward `application.container`. Always mount"
      },
      {
        "text": "**File:** `src/class-based/audit-controller.ts`"
      },
      {
        "title": "Class-Based Middleware, Guards & Validators",
        "text": "Classes encapsulate reusable stateful or configurable policies without decorators:"
      },
      {
        "text": "Wait—notice how `NonEmptyEmailValidator` implements `{ validate(value) => ValidationResult }` cleanly, plugging straight into `validateRequest(payload, new NonEmptyEmailValidator())` or `createValidationMiddleware({ body"
      },
      {
        "title": "5. Complete Runnable Example: Class-Based Users API",
        "text": "Compare this directly line-for-line against the Functional Development (Track A) Users API:"
      },
      {
        "text": "**File:** `src/class-based/users-api.ts`"
      },
      {
        "title": "6. Testing Class-Based Components & DI Overrides",
        "text": "Because every dependency enters through `constructor(...)`, you can swap persistence layers globally using `overrides` without touching production code:"
      },
      {
        "text": "**File:** `src/class-based/users-override.test.ts`"
      },
      {
        "text": "Notice `new UsersController(...)` itself also stays directly unit-testable if you pass a stub `UsersService` directly to `new UsersController(stubService)`!"
      },
      {
        "title": "7. Best Practices & Limitations of Class-Based Style"
      },
      {
        "title": "Strengths",
        "text": "Familiar MVC / service-repository hierarchy (`Controller -> Service -> Repository`) for medium-to-large backend teams. • Container automatically instantiates controllers registered via `app.controller(...)` or `feature.r"
      },
      {
        "title": "Limitations to Watch",
        "text": "**`static readonly inject` Discipline**: Omitting `static readonly inject` on a class with constructor parameters causes `ProviderMetadataError` at container startup. • **strict `erasableSyntaxOnly` Rules**: Avoid `const"
      },
      {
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
      "@rovixjs-internal/router",
      "@rovixjs-internal/node",
      "factory: (...) => createusersservice(...)",
      "useclass: usersservice",
      "scope: \"singleton\"",
      "app.initialize()",
      "composemiddleware",
      "defaulthandlercontext",
      "feature.context",
      "routecontext",
      "object.create",
      "user_repo_token",
      "users_service_token",
      "definefeature({ name, providers, exports })",
      "notfounderror",
      "conflicterror",
      "validationerror",
      "createhttperrorhandler",
      "application/problem+json",
      "validaterequest(payload, validator)",
      "@rovixjs-internal/validation",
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
      "createloggerfeature",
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
        "title": "1. Side-by-Side Comparison"
      },
      {
        "title": "2. Performance & Runtime Parity",
        "text": "Measurable throughput and routing performance are governed by the compiled radix trie (`@rovixjs-internal/router`) and Node transport (`@rovixjs-internal/node`), not by whether business logic lives inside a closure or a "
      },
      {
        "title": "3. Side-by-Side Diff: Identical Users API",
        "text": "Look closely at what **changed** and what **stayed identical** between the Functional Users API (Track A) and Class-Based Users API (Track B):"
      },
      {
        "title": "What Remained Identical",
        "text": "**Feature Boundary & DI Tokens**: Both export `USER_REPO_TOKEN` and `USERS_SERVICE_TOKEN` via `defineFeature({ name, providers, exports })`. • **Error Handling**: Both throw `NotFoundError` (404), `ConflictError` (409), "
      },
      {
        "title": "What Changed"
      },
      {
        "title": "4. When to Choose Each Style"
      },
      {
        "title": "Prefer Functional Style When:",
        "text": "Building **small-to-medium microservices**, webhooks, or edge-adjacent HTTP APIs where brevity shines. • Your team prefers **immutable factories**, closure state, and minimal syntactic ceremony."
      },
      {
        "title": "Prefer Class-Based Style When:",
        "text": "Migrating teams familiar with NestJS / Spring / Clean Architecture controller-service-repository layering. • Managing **large multi-feature domains** where grouping 6–12 related endpoints on a single `OrdersController` k"
      },
      {
        "title": "5. Hybrid Architecture (Mixing Both Cleanly)",
        "text": "Because DI visibility operates purely through typed `Token<T>` values, you **can mix styles without friction**:"
      },
      {
        "title": "Rules for Clean Hybrid Codebases",
        "text": "**Pick a default convention per feature** (`orders/` uses controllers OR functional route groups—avoid mixing both routing styles inside the same feature folder). • **Always bind dependencies via Tokens** (`createToken<O"
      },
      {
        "title": "Next Steps",
        "text": "Inspect how `rovix generate <type> --style <functional|class>` scaffolds both tracks in CLI Code Generators. • Deepen HTTP lifecycle mastery in HTTP & Routing."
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
      "@rovixjs-internal/cli",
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
      "guard --style class",
      "erasablesyntaxonly",
      "constructor(private readonly options: ...)",
      "\"erasablesyntaxonly\": true",
      "readonly #options",
      "orders",
      "invoices",
      "rovix doctor --json",
      ", ",
      "create-rovixjs",
      "--plan"
    ],
    "sections": [
      {
        "title": "Supported Generator Types & Default Destinations"
      },
      {
        "title": "Generator CLI Flags"
      },
      {
        "title": "Verified Functional vs. Class Generated Templates",
        "text": "Every template below reflects live output emitted by `@rovixjs-internal/cli`:"
      },
      {
        "title": "1. Feature (`rovix g feature orders`)"
      },
      {
        "title": "2. Controller (`--style functional` vs `--style class`)"
      },
      {
        "title": "3. Service & Repository (`--style functional` vs `--style class`)",
        "text": "`service --style functional` emits `createOrdersService(): OrdersService` (`findAll`, `findById`, `create`). • `service --style class` emits `export class OrdersService` with identical async method signatures."
      },
      {
        "title": "4. Middleware, Guard & Validator",
        "text": "`middleware --style functional` returns `createOrdersMiddleware()`; `--style class` emits `OrdersMiddleware` with `readonly handle`. • `validator --style functional` emits `validateOrders(value)` throwing `ValidationErro"
      },
      {
        "text": "**Known `guard --style class` `erasableSyntaxOnly` Caveat** The current built-in class guard template emits `constructor(private readonly options: ...)` (a TypeScript parameter property). If your project enables `\"erasab"
      },
      {
        "title": "Six Practical CLI Tutorials"
      },
      {
        "title": "Tutorial 1: Minimal API Creation (Non-Interactive)"
      },
      {
        "title": "Tutorial 2: Database App Creation with Drizzle PostgreSQL"
      },
      {
        "title": "Tutorial 3: Preview Any Scaffolding Plan Safely with `--dry-run`"
      },
      {
        "text": "Inspects target directory validation and outputs exact file plan without creating files on disk."
      },
      {
        "title": "Tutorial 4: Generate Functional Feature Stack (`orders`)"
      },
      {
        "title": "Tutorial 5: Generate Class-Based Stack (`invoices`)"
      },
      {
        "title": "Tutorial 6: Machine-Readable Workspace Audit (`rovix doctor --json`)"
      },
      {
        "text": "Verify exit code `0`, `isHealthy: true`, matching package scopes, strict TypeScript config, and runtime floor in CI before running tests."
      },
      {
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
      "rovix doctor --json",
      "tsconfig.json",
      "--cwd",
      "package.json",
      "\"file\""
    ],
    "sections": [
      {
        "title": "Command Usage & Options"
      },
      {
        "title": "Diagnostic Categories"
      },
      {
        "title": "Live Sample `--json` Report",
        "text": "Running `rovix doctor --cwd ./my-app --json` on a freshly scaffolded `create-rovixjs` project outputs:"
      },
      {
        "title": "CI Usage & Common Caveats",
        "text": "**Zero Side Effects**: Safe to run in CI pipelines (`rovix doctor --json`) to catch accidental scope mixing or relaxed `tsconfig.json` flags before build steps run. • **Project Root Walk-Up Behavior**: If `--cwd` points "
      },
      {
        "title": "Next Steps",
        "text": "Learn every code generator template in CLI Code Generators. • Review full CLI initialization options in Scaffolding with `create-rovixjs`."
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
      "4. database-backed users crud api",
      "5. authentication & rbac guards",
      "6. pagination, filtering & sorting",
      "7. database error translation",
      "8. multi-feature e-commerce orders api",
      "9. production-ready modular api",
      "10. cli codegen & diagnostics flow",
      "@rovixjs-internal/*",
      "src/",
      "npm run typecheck",
      "npm run test",
      "node --import tsx src/server.ts",
      "test/test-docs-examples.mjs"
    ],
    "sections": [
      {
        "title": "Learning Roadmap"
      },
      {
        "title": "Level 1 — Beginner Track",
        "text": "Build foundational confidence with HTTP handlers, middleware execution order, configuration, and in-memory CRUD:"
      },
      {
        "title": "Level 2 — Intermediate Track",
        "text": "Connect real databases, implement access control, paginate cleanly, and handle domain transactions:"
      },
      {
        "title": "Level 3 — Advanced & Production Track",
        "text": "Harden services for Kubernetes, CI verification, metrics scraping, and zero-downtime deploys:"
      },
      {
        "title": "How to Run Every Tutorial Locally",
        "text": "Because workspace packages currently use `@rovixjs-internal/*` (see Package Identity), scaffold a clean sandbox project first:"
      },
      {
        "text": "Then place each tutorial's files inside `src/` and run `npm run typecheck` + `npm run test` (or `node --import tsx src/server.ts`). Every code block in these tutorials that imports `@rovixjs-internal/*` directly is conti"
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
      "@rovixjs-internal/validation",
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
        "title": "Project 1: Hello World & Route Parameters (10 min)"
      },
      {
        "title": "Learning Objectives",
        "text": "Create a `createNodeHttpApplication` server bound to an ephemeral port (`0`). • Read path parameters (`ctx.getParam`) and query parameters (`ctx.getQuery`)."
      },
      {
        "title": "Complete Runnable File (`src/hello-api.ts`)"
      },
      {
        "title": "Expected Console & API Response",
        "text": "`GET /hello/rovix?excited=true` -> `200 OK` `{ \"greeting\": \"HELLO, ROVIX!\" }`"
      },
      {
        "title": "Project 2: Middleware & Validated Tasks API (25 min)"
      },
      {
        "title": "Learning Objectives",
        "text": "Build an end-to-end **Task Management API** supporting create, list, toggle completion, and delete. • Enforce request validation using `@rovixjs-internal/validation` (`validateRequest`)."
      },
      {
        "title": "Project Directory Layout"
      },
      {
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
        "title": "Common Beginner Mistakes to Avoid",
        "text": "Calling `ctx.readJson()` inside `POST` routes without error handling? When `http: { handleRequestError }` is wired, invalid JSON throws `BadRequestError` automatically (`400`, `ROVIX_INVALID_JSON`). • Mutating frozen `re"
      },
      {
        "title": "Next Steps",
        "text": "Compare how the same CRUD resource scales with Dependency Injection in Functional Development and Class-Based Development. • Continue to Level 2: Database-Backed Users CRUD."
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
        "title": "Directory Layout"
      },
      {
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
        "title": "Swapping In-Memory Storage for Real SQL Transactions",
        "text": "To persist orders with PostgreSQL/Drizzle or Prisma, replace `InMemoryCatalogService.reserveStock` with an atomic conditional `UPDATE ... WHERE stock >= $qty` inside `db.transaction(async (tx) => ...)` (Drizzle) or `pris"
      },
      {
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
        "title": "Complete Runnable Application (`src/production-server.ts`)"
      },
      {
        "title": "Production Hardening Checklist",
        "text": "Replace mock database adapter with `createDrizzleFeature`, `createPrismaFeature`, or `createMongooseFeature`. • Trap `SIGINT` / `SIGTERM` in `src/server.ts` with `await app.close(signal)`."
      },
      {
        "title": "Next Steps",
        "text": "Deploy cleanly with Docker, Nginx, and Kubernetes probes in Production Deployment. • Explore every exported symbol across all 14 packages in the API Reference."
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
      "@rovixjs-internal/core",
      "aliasprovider",
      "applicationcontainer",
      "applicationinitializationcontext",
      "applicationinitializationerror",
      "applicationoptions",
      "applicationoverride",
      "applicationshutdownerror",
      "applicationstate",
      "classconstructor",
      "classprovider",
      "cleanupfailure",
      "compiledfeatureroute",
      "compiledprovidergraph",
      "compilefeatureroutes",
      "configurationdefinition",
      "configurationpath",
      "configurationpathsegment",
      "configurationsnapshot",
      "configurationvalidationerror",
      "configurationvalueerror",
      "container",
      "coreapplication",
      "corelogevent",
      "corelogger",
      "createapplication",
      "createconfigurationsnapshot",
      "createtoken",
      "deepreadonly",
      "definealiasprovideroptions",
      "defineclassprovideroptions",
      "definefactoryprovideroptions",
      "definefeature",
      "defineprovider",
      "defineprovideroptions",
      "definevalueprovideroptions",
      "diagnosticcontextvalue",
      "disposableresource",
      "factoryprovider",
      "featureactionerror",
      "featurecycleerror",
      "featuredefinition",
      "featureduplicateerror",
      "featurehandlercontext",
      "featureoverride",
      "featureoverrideerror",
      "featureroutesdefinition",
      "featureroutesmap",
      "featurevisibilityerror",
      "graphbuilderoptions",
      "islifecycletransitionallowed",
      "istoken",
      "lifecyclestateerror",
      "providerbase",
      "providercycleerror",
      "providerdefinition",
      "providerduplicateerror",
      "providergraphbuilder",
      "providerlifecycle",
      "providermetadataerror",
      "providermissingerror",
      "provideroverride",
      "provideroverrideerror",
      "providerscope",
      "providerscopeerror",
      "providertoken",
      "requestscopecontainer",
      "resourcecleanuptimeouterror",
      "resourceregistrationerror",
      "rovixdiagnostic",
      "rovixerror",
      "rovixerrorcategory",
      "token",
      "tokenname",
      "valueprovider",
      "interface",
      "final",
      "kind",
      "useexisting",
      "createrequestscope",
      "configuration",
      "registerresource",
      "routes",
      "class",
      "features",
      "initialize",
      "logger",
      "overrides",
      "providers",
      "rollbacktimeoutms"
    ],
    "sections": [
      {
        "title": "Packages Covered"
      },
      {
        "title": "`@rovixjs-internal/core`",
        "text": "Application container, feature boundaries, configuration snapshots, provider lifecycle, and typed runtime errors. Total AST-verified exports: **74**."
      },
      {
        "title": "`AliasProvider`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`ApplicationContainer`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`ApplicationInitializationContext`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`ApplicationInitializationError`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`ApplicationOptions`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`ApplicationOverride`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`ApplicationShutdownError`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`ApplicationState`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`ClassConstructor`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`ClassProvider`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`CleanupFailure`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`CompiledFeatureRoute`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`CompiledProviderGraph`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`compileFeatureRoutes`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`ConfigurationDefinition`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`ConfigurationPath`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`ConfigurationPathSegment`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`ConfigurationSnapshot`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`ConfigurationValidationError`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`ConfigurationValueError`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`Container`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`CoreApplication`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`CoreLogEvent`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`CoreLogger`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented • **Description:** Minimal structured boundary implemented by Pino or another logger adapter. It intentionally does not define a ful"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`createApplication`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `function` · **Status:** Implemented • **Description:** Create an isolated RovixJS application with feature and provider support."
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`createConfigurationSnapshot`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`createToken`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`DeepReadonly`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`DefineAliasProviderOptions`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`DefineClassProviderOptions`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`DefineFactoryProviderOptions`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`defineFeature`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`defineProvider`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`DefineProviderOptions`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`DefineValueProviderOptions`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`DiagnosticContextValue`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`DisposableResource`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`FactoryProvider`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`FeatureActionError`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`FeatureCycleError`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`FeatureDefinition`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`FeatureDuplicateError`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`FeatureHandlerContext`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`FeatureOverride`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`FeatureOverrideError`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`FeatureRoutesDefinition`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`FeatureRoutesMap`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`FeatureVisibilityError`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`GraphBuilderOptions`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`isLifecycleTransitionAllowed`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`isToken`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`LifecycleStateError`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`ProviderBase`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`ProviderCycleError`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`ProviderDefinition`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`ProviderDuplicateError`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`ProviderGraphBuilder`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`ProviderLifecycle`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`ProviderMetadataError`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`ProviderMissingError`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`ProviderOverride`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`ProviderOverrideError`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`ProviderScope`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`ProviderScopeError`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`ProviderToken`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`RequestScopeContainer`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`ResourceCleanupTimeoutError`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`ResourceRegistrationError`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`RovixDiagnostic`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`RovixError`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented • **Description:** The small common base for core failures. Error messages and diagnostic context must contain metadata only, never conf"
      },
      {
        "title": "`RovixErrorCategory`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`Token`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`tokenName`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`ValueProvider`",
        "text": "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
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
      "@rovixjs-internal/http",
      "@rovixjs-internal/router",
      "@rovixjs-internal/node",
      "badrequesterror",
      "bodyparser",
      "bodyparseroptions",
      "bodyreaderoptions",
      "composedmiddleware",
      "composemiddleware",
      "conflicterror",
      "createbodyparsermiddleware",
      "createhttperrorhandler",
      "createhttperrorhandleroptions",
      "default_max_body_bytes",
      "default_max_fields",
      "default_max_fields_size",
      "default_max_file_size",
      "default_max_files",
      "default_max_multipart_bytes",
      "defaulthttpserverconfiguration",
      "empty",
      "emptyresponse",
      "errorlogevent",
      "forbiddenerror",
      "getcachedbody",
      "getstatustitle",
      "html",
      "htmlresponse",
      "httpadaptererror",
      "httperror",
      "httperrorhandler",
      "httperroroptions",
      "httphandler",
      "httpmiddleware",
      "httprequest",
      "httprequestheadervalue",
      "httpresponse",
      "httpresponseerror",
      "httpresponseheadervalue",
      "httpresponseinit",
      "httpserveradapter",
      "httpserveraddress",
      "httpserverconfiguration",
      "httpserverconfigurationerror",
      "httpserverconfigurationinput",
      "httpservershutdownerror",
      "httpserverstartuperror",
      "httpserverstate",
      "httpserverstateerror",
      "internalservererror",
      "isjsonmediatype",
      "ismultipartmediatype",
      "istextmediatype",
      "isurlencodedmediatype",
      "json",
      "jsonbodyoptions",
      "jsonresponse",
      "methodnotallowederror",
      "middlewarecontinuationerror",
      "middlewarecontinuationfailure",
      "middlewarenext",
      "multipartbodyoptions",
      "multipartdata",
      "multipartfile",
      "multipartoptions",
      "notfounderror",
      "parsebodyoptions",
      "parsedmediatype",
      "parsemediatype",
      "parsemultipartbuffer",
      "parsequerystring",
      "parserequestbody",
      "payloadtoolargeerror",
      "problemdetails",
      "readbodybuffer",
      "readjsonbody",
      "readmultipartbody",
      "readtextbody",
      "readurlencodedbody",
      "redirect",
      "redirectresponse",
      "requesttimeouterror",
      "resolvehttpserverconfiguration",
      "sanitizefilename",
      "serviceunavailableerror",
      "setcachedbody",
      "text",
      "textbodyoptions",
      "textresponse",
      "toomanyrequestserror"
    ],
    "sections": [
      {
        "title": "Packages Covered"
      },
      {
        "title": "`@rovixjs-internal/http`",
        "text": "HTTP request/response primitives, RFC 7807 Problem Details errors, middleware composer, and multipart/JSON/urlencoded parsers. Total AST-verified exports: **92**."
      },
      {
        "title": "`BadRequestError`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`bodyParser`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`BodyParserOptions`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`BodyReaderOptions`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`ComposedMiddleware`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`composeMiddleware`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`ConflictError`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`createBodyParserMiddleware`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`createHttpErrorHandler`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`CreateHttpErrorHandlerOptions`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`DEFAULT_MAX_BODY_BYTES`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`DEFAULT_MAX_FIELDS`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`DEFAULT_MAX_FIELDS_SIZE`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`DEFAULT_MAX_FILE_SIZE`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`DEFAULT_MAX_FILES`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`DEFAULT_MAX_MULTIPART_BYTES`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`defaultHttpServerConfiguration`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`empty`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`emptyResponse`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`ErrorLogEvent`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`ForbiddenError`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`getCachedBody`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`getStatusTitle`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`html`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`htmlResponse`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`HttpAdapterError`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`HttpError`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`HttpErrorHandler`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`HttpErrorOptions`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`HttpHandler`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`HttpMiddleware`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`HttpRequest`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`HttpRequestHeaderValue`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`HttpResponse`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`HttpResponseError`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`HttpResponseHeaderValue`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`HttpResponseInit`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`HttpServerAdapter`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`HttpServerAddress`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`HttpServerConfiguration`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`HttpServerConfigurationError`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`HttpServerConfigurationInput`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`HttpServerShutdownError`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`HttpServerStartupError`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`HttpServerState`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`HttpServerStateError`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`InternalServerError`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`isJsonMediaType`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`isMultipartMediaType`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`isTextMediaType`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`isUrlEncodedMediaType`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`json`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`JsonBodyOptions`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`jsonResponse`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`MethodNotAllowedError`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`MiddlewareContinuationError`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`MiddlewareContinuationFailure`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`MiddlewareNext`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`MultipartBodyOptions`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "title": "`MultipartData`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`MultipartFile`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`MultipartOptions`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`NotFoundError`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`ParseBodyOptions`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`ParsedMediaType`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`parseMediaType`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`parseMultipartBuffer`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`parseQueryString`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`parseRequestBody`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`PayloadTooLargeError`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`ProblemDetails`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`readBodyBuffer`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`readJsonBody`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`readMultipartBody`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`readTextBody`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`readUrlEncodedBody`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`redirect`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`redirectResponse`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`RequestTimeoutError`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`resolveHttpServerConfiguration`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`sanitizeFilename`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`ServiceUnavailableError`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`setCachedBody`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`text`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`TextBodyOptions`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`textResponse`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`TooManyRequestsError`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`UnauthorizedError`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`UnprocessableEntityError`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`UnsupportedMediaTypeError`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`UrlEncodedBodyOptions`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`validateMultipartBoundary`",
        "text": "**Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`@rovixjs-internal/router`",
        "text": "Radix-trie HTTP router, controller registration, route groups, parameters, and RouteContext helpers. Total AST-verified exports: **69**."
      },
      {
        "title": "`bodyParser`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`BodyParserOptions`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`BodyReaderOptions`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`ClassConstructor`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`CONTROLLER_DEFINITION_BRAND`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`ControllerActionDefinition`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`ControllerActionMap`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`ControllerActionOptions`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`ControllerDefinition`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`ControllerOptions`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`createBodyParserMiddleware`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`createRouter`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`DEFAULT_MAX_BODY_BYTES`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`DEFAULT_MAX_FIELDS`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`DEFAULT_MAX_FIELDS_SIZE`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`DEFAULT_MAX_FILE_SIZE`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`DEFAULT_MAX_FILES`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`DEFAULT_MAX_MULTIPART_BYTES`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`DefaultHandlerContext`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`defineController`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`ExtractParamNames`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`ExtractRouteParams`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`getCachedBody`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`HandlerContext`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`HttpRouter`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`isJsonMediaType`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`isMultipartMediaType`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`isTextMediaType`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`isUrlEncodedMediaType`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`JsonBodyOptions`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`MultipartBodyOptions`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "title": "`MultipartData`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`MultipartFile`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`MultipartOptions`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`ParseBodyOptions`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`ParsedMediaType`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`parseMediaType`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`parseMultipartBuffer`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`parseRequestBody`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`readBodyBuffer`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`readJsonBody`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`readMultipartBody`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`readTextBody`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`readUrlEncodedBody`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`registerController`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`RouteConflictError`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`RouteContext`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "title": "`RouteDefinitionError`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`RouteGroupOptions`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`RouteHandler`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`RouteInfo`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`RouteMatch`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`RouteMetadata`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "title": "`RouteMethodNotAllowedHandler`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`RouteMiddleware`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`RouteParameters`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`RouteParameterValue`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`RouteRegistrationOptions`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`RouteRegistry`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "title": "`RouteRequestTargetError`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`RouterError`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`RouterOptions`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`sanitizeFilename`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`setCachedBody`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`STANDARD_HTTP_METHODS`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`StandardHttpMethod`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`TextBodyOptions`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`UrlEncodedBodyOptions`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`validateMultipartBoundary`",
        "text": "**Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`@rovixjs-internal/node`",
        "text": "Native Node.js HTTP server adapter and unified createNodeHttpApplication runtime. Total AST-verified exports: **104**."
      },
      {
        "title": "`BadRequestError`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`bodyParser`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`BodyParserOptions`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`BodyReaderOptions`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`ClassConstructor`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`ConflictError`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`ControllerActionDefinition`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`ControllerActionMap`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`ControllerActionOptions`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`ControllerDefinition`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`ControllerOptions`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`createApplication`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`createBodyParserMiddleware`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`createHttpErrorHandler`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`CreateHttpErrorHandlerOptions`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`createNodeHttpApplication`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`createNodeHttpServer`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`createRouter`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`DEFAULT_MAX_BODY_BYTES`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`DEFAULT_MAX_FIELDS`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`DEFAULT_MAX_FIELDS_SIZE`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`DEFAULT_MAX_FILE_SIZE`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`DEFAULT_MAX_FILES`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`DEFAULT_MAX_MULTIPART_BYTES`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`defineController`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`empty`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`emptyResponse`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`ErrorLogEvent`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`ExtractParamNames`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`ExtractRouteParams`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`ForbiddenError`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`getCachedBody`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`getStatusTitle`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`HandlerContext`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`html`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`htmlResponse`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`HttpError`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`HttpErrorOptions`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`HttpResponse`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`HttpResponseInit`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`HttpRouter`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`InternalServerError`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`isJsonMediaType`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`isMultipartMediaType`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`isTextMediaType`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`isUrlEncodedMediaType`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`json`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`JsonBodyOptions`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`jsonResponse`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`MethodNotAllowedError`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`MultipartBodyOptions`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "title": "`MultipartData`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`MultipartFile`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`MultipartOptions`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`NodeHttpApplication`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "title": "`NodeHttpApplicationHttpOptions`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`NodeHttpApplicationOptions`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`NodeHttpErrorHandler`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`NodeHttpHandler`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`NodeHttpRequest`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`NodeHttpServerAdapter`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`NodeHttpServerOptions`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`NotFoundError`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`ParseBodyOptions`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`ParsedMediaType`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`parseMediaType`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`parseMultipartBuffer`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`parseQueryString`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`parseRequestBody`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`PayloadTooLargeError`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`ProblemDetails`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`readBodyBuffer`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`readJsonBody`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`readMultipartBody`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`readTextBody`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`readUrlEncodedBody`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`redirect`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`redirectResponse`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`registerController`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`RequestTimeoutError`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`RouteContext`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "title": "`RouteGroupOptions`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`RouteHandler`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`RouteInfo`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`RouteMatch`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`RouteMetadata`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "title": "`RouteMiddleware`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`RouteParameters`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`RouteParameterValue`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`RouteRegistrationOptions`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`RouteRegistry`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "title": "`RouterOptions`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`sanitizeFilename`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`ServiceUnavailableError`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`setCachedBody`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`text`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`TextBodyOptions`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`textResponse`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`TooManyRequestsError`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`UnauthorizedError`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`UnprocessableEntityError`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`UnsupportedMediaTypeError`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`UrlEncodedBodyOptions`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`validateMultipartBoundary`",
        "text": "**Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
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
      "@rovixjs-internal/validation",
      "@rovixjs-internal/security",
      "compilevalidator",
      "createvalidationmiddleware",
      "getvalidateddata",
      "isstandardschema",
      "requestvalidationoptions",
      "schemavalidator",
      "standardschemav1",
      "standardschemav1issue",
      "standardschemav1result",
      "validatedcontext",
      "validatedrequestdata",
      "validaterequest",
      "validationerror",
      "validationissue",
      "validationresult",
      "validationschema",
      "validatorfunction",
      "function",
      "validator",
      "options",
      "context",
      "value",
      "interface",
      "body",
      "getbody",
      "headers",
      "params",
      "query",
      "type",
      "\"~standard\"",
      "message",
      "path",
      "class",
      "code",
      "validate",
      "compileproxytrust",
      "compilesecurityheaders",
      "contentsecuritypolicyoptions",
      "cors",
      "corsoptions",
      "corsorigin",
      "csrf",
      "csrfcookieoptions",
      "csrfoptions",
      "defaultmaxbodybytes",
      "defaultsecurityheaders",
      "generatecsrftoken",
      "memoryratelimitstore",
      "proxytrustconfig",
      "proxytrustoptions",
      "ratelimit",
      "ratelimitoptions",
      "ratelimitresult",
      "ratelimitstore",
      "readbody",
      "readbodyoptions",
      "readjsonbody",
      "readtextbody",
      "requesttimeout",
      "resolveclientip",
      "resolveclientprotocol",
      "securityheaders",
      "securityheadersoptions",
      "securitypreset",
      "securitypresetoptions",
      "stricttransportsecurityoptions",
      "config",
      "directives",
      "reportonly",
      "allowedheaders",
      "credentials",
      "exposedheaders",
      "maxage",
      "methods",
      "origin",
      "domain",
      "httponly",
      "name",
      "samesite",
      "secure",
      "cookie",
      "gettoken",
      "ignoredmethods",
      "const",
      "trustproxy",
      "keygenerator",
      "maxrequests",
      "skip"
    ],
    "sections": [
      {
        "title": "Packages Covered"
      },
      {
        "title": "`@rovixjs-internal/validation`",
        "text": "Standard Schema v1 compiler, validation middleware, getValidatedData, and ValidationError. Total AST-verified exports: **17**."
      },
      {
        "title": "`compileValidator`",
        "text": "**Package:** `@rovixjs-internal/validation` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`createValidationMiddleware`",
        "text": "**Package:** `@rovixjs-internal/validation` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`getValidatedData`",
        "text": "**Package:** `@rovixjs-internal/validation` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`isStandardSchema`",
        "text": "**Package:** `@rovixjs-internal/validation` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`RequestValidationOptions`",
        "text": "**Package:** `@rovixjs-internal/validation` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`SchemaValidator`",
        "text": "**Package:** `@rovixjs-internal/validation` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`StandardSchemaV1`",
        "text": "**Package:** `@rovixjs-internal/validation` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`StandardSchemaV1Issue`",
        "text": "**Package:** `@rovixjs-internal/validation` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`StandardSchemaV1Result`",
        "text": "**Package:** `@rovixjs-internal/validation` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`ValidatedContext`",
        "text": "**Package:** `@rovixjs-internal/validation` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`ValidatedRequestData`",
        "text": "**Package:** `@rovixjs-internal/validation` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`validateRequest`",
        "text": "**Package:** `@rovixjs-internal/validation` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`ValidationError`",
        "text": "**Package:** `@rovixjs-internal/validation` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`ValidationIssue`",
        "text": "**Package:** `@rovixjs-internal/validation` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`ValidationResult`",
        "text": "**Package:** `@rovixjs-internal/validation` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`ValidationSchema`",
        "text": "**Package:** `@rovixjs-internal/validation` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`ValidatorFunction`",
        "text": "**Package:** `@rovixjs-internal/validation` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`@rovixjs-internal/security`",
        "text": "Defense-in-depth securityPreset, CSP/HSTS headers, CORS, CSRF, rate limiting, and proxy trust utilities. Total AST-verified exports: **31**."
      },
      {
        "title": "`compileProxyTrust`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`compileSecurityHeaders`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`ContentSecurityPolicyOptions`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`cors`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`CorsOptions`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`CorsOrigin`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`csrf`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`CsrfCookieOptions`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`CsrfOptions`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`defaultMaxBodyBytes`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`defaultSecurityHeaders`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`generateCsrfToken`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "title": "`MemoryRateLimitStore`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`ProxyTrustConfig`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`ProxyTrustOptions`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`rateLimit`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`RateLimitOptions`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`RateLimitResult`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`RateLimitStore`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`readBody`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`ReadBodyOptions`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`readJsonBody`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`readTextBody`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`requestTimeout`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`resolveClientIp`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`resolveClientProtocol`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`securityHeaders`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`SecurityHeadersOptions`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`securityPreset`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`SecurityPresetOptions`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`StrictTransportSecurityOptions`",
        "text": "**Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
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
      "@rovixjs-internal/database",
      "@rovixjs-internal/db-drizzle",
      "@rovixjs-internal/db-prisma",
      "@rovixjs-internal/db-mongoose",
      "aggregatedatabasehealth",
      "cleardatabasetokencache",
      "createdatabaseconnection",
      "createdatabaseconnectionoptions",
      "createdatabasefeature",
      "createdatabasehealthcheck",
      "createdatabasehealthchecker",
      "createdatabaseregistry",
      "createdatabasetoken",
      "createmockdatabaseadapter",
      "createunavailableconnection",
      "createunavailableconnectionoptions",
      "databaseadapter",
      "databaseconnection",
      "databaseconnectionerror",
      "databaseconnectionoptions",
      "databasedisposalerror",
      "databaseduplicateconnectionerror",
      "databaseerror",
      "databaseerroroptions",
      "databasefeatureoptions",
      "databasehealthcheck",
      "databasehealthchecker",
      "databasehealthstatus",
      "databasehealthstatustype",
      "databaseinitializationerror",
      "databasekind",
      "databaselifecyclestate",
      "databasenotfounderror",
      "databaseregistration",
      "databaseregistry",
      "databasetransactional",
      "databasetransactioncontext",
      "definedatabasefeature",
      "getdatabaseconnectiontoken",
      "getdatabasetoken",
      "isolationlevel",
      "mockdatabaseadapter",
      "mockdatabaseadapteroptions",
      "mockdatabaseclient",
      "normalizeconnectionname",
      "redactdatabaseerror",
      "redactdatabasesecrets",
      "redactdatabaseurl",
      "registerdatabaseconnection",
      "registerdatabaseconnectionoptions",
      "transactionoptions",
      "interface",
      "connections",
      "healthyconnections",
      "status",
      "timestamp",
      "totalconnections",
      "function",
      "options",
      "client",
      "close",
      "initialstate",
      "kind",
      "name",
      "ping",
      "connection",
      "adapteroptions",
      "adaptername",
      "cause",
      "connect",
      "state",
      "class",
      "connecttimeoutms",
      "disconnecttimeoutms",
      "optional",
      "url",
      "code",
      "connectionname",
      "diagnostic",
      "adapter",
      "connectiontoken",
      "global",
      "token",
      "check",
      "checkall",
      "details",
      "error",
      "latencyms",
      "message",
      "type"
    ],
    "sections": [
      {
        "title": "Packages Covered"
      },
      {
        "title": "`@rovixjs-internal/database`",
        "text": "DatabaseRegistry, DatabaseAdapter contracts, health checks, mock adapter, and credential redaction. Total AST-verified exports: **47**."
      },
      {
        "title": "`AggregateDatabaseHealth`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`clearDatabaseTokenCache`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "title": "`createDatabaseConnection`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`CreateDatabaseConnectionOptions`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`createDatabaseFeature`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`createDatabaseHealthCheck`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`createDatabaseHealthChecker`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`createDatabaseRegistry`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "title": "`createDatabaseToken`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`createMockDatabaseAdapter`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`createUnavailableConnection`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`CreateUnavailableConnectionOptions`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`DatabaseAdapter`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`DatabaseConnection`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`DatabaseConnectionError`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`DatabaseConnectionOptions`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`DatabaseDisposalError`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`DatabaseDuplicateConnectionError`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`DatabaseError`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`DatabaseErrorOptions`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`DatabaseFeatureOptions`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`DatabaseHealthCheck`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`DatabaseHealthChecker`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`DatabaseHealthStatus`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`DatabaseHealthStatusType`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`DatabaseInitializationError`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`DatabaseKind`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`DatabaseLifecycleState`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`DatabaseNotFoundError`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`DatabaseRegistration`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`DatabaseRegistry`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`DatabaseTransactional`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`DatabaseTransactionContext`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`defineDatabaseFeature`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`getDatabaseConnectionToken`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`getDatabaseToken`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`IsolationLevel`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`MockDatabaseAdapter`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`MockDatabaseAdapterOptions`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`MockDatabaseClient`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`normalizeConnectionName`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`redactDatabaseError`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`redactDatabaseSecrets`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`redactDatabaseUrl`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`registerDatabaseConnection`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`RegisterDatabaseConnectionOptions`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`TransactionOptions`",
        "text": "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`@rovixjs-internal/db-drizzle`",
        "text": "Drizzle ORM lifecycle adapter, connection pools, and transaction integration. Total AST-verified exports: **15**."
      },
      {
        "title": "`createDrizzleAdapter`",
        "text": "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`createDrizzleFeature`",
        "text": "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`createUnavailableDrizzleClient`",
        "text": "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`defineDrizzleFeature`",
        "text": "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`DrizzleAdapterOptions`",
        "text": "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`DrizzleConnectionOptions`",
        "text": "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`DrizzleDatabaseFactory`",
        "text": "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`DrizzleDatabaseLike`",
        "text": "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`DrizzleFeatureOptions`",
        "text": "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`DrizzleInstanceDescriptor`",
        "text": "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`DrizzleSource`",
        "text": "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`getDrizzleClient`",
        "text": "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`getDrizzleConnectionToken`",
        "text": "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`getDrizzleToken`",
        "text": "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`isDrizzleClientAvailable`",
        "text": "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`@rovixjs-internal/db-prisma`",
        "text": "Prisma client lifecycle adapter, interactive transactions, and feature bindings. Total AST-verified exports: **15**."
      },
      {
        "title": "`createPrismaAdapter`",
        "text": "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`createPrismaFeature`",
        "text": "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`createUnavailablePrismaClient`",
        "text": "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`definePrismaFeature`",
        "text": "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`getPrismaClient`",
        "text": "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`getPrismaConnectionToken`",
        "text": "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`getPrismaToken`",
        "text": "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`isPrismaClientAvailable`",
        "text": "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`PrismaAdapterOptions`",
        "text": "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`PrismaClientConstructor`",
        "text": "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`PrismaClientFactory`",
        "text": "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`PrismaClientLike`",
        "text": "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`PrismaClientSource`",
        "text": "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`PrismaConnectionOptions`",
        "text": "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`PrismaFeatureOptions`",
        "text": "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`@rovixjs-internal/db-mongoose`",
        "text": "Mongoose ODM connection registry, model features, and health diagnostics. Total AST-verified exports: **25**."
      },
      {
        "title": "`createMongooseAdapter`",
        "text": "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`createMongooseFeature`",
        "text": "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`createUnavailableMongooseClient`",
        "text": "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`createUnavailableMongooseModel`",
        "text": "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`defineMongooseFeature`",
        "text": "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`getMongooseClient`",
        "text": "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`getMongooseConnectionToken`",
        "text": "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`getMongooseModel`",
        "text": "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`getMongooseModelToken`",
        "text": "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`getMongooseToken`",
        "text": "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`isMongooseClientAvailable`",
        "text": "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`isMongooseModelAvailable`",
        "text": "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`MongooseAdapterOptions`",
        "text": "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`MongooseClientSessionLike`",
        "text": "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`MongooseConnectionFactory`",
        "text": "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`MongooseConnectionLike`",
        "text": "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`MongooseConnectionOptions`",
        "text": "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`MongooseFeatureOptions`",
        "text": "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`MongooseInstanceDescriptor`",
        "text": "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`MongooseModelDefinition`",
        "text": "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`MongooseModelLike`",
        "text": "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`MongooseSchemaLike`",
        "text": "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`MongooseSource`",
        "text": "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`registerMongooseModel`",
        "text": "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`registerMongooseModels`",
        "text": "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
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
      "@rovixjs-internal/logger-pino",
      "@rovixjs-internal/observability",
      "childloggeroptions",
      "createerrorserializer",
      "createlogger",
      "createloggingfeature",
      "default_censor",
      "default_redact_paths",
      "frameworkerrorserializer",
      "getloggertoken",
      "getrequestlogger",
      "hasrequestlogger",
      "logbindings",
      "logfn",
      "logger",
      "logger_token",
      "loggeroptions",
      "loggingfeatureoptions",
      "loglevel",
      "logserializer",
      "prettyoptions",
      "redactionoptions",
      "redactsecrets",
      "request_logger_token",
      "requestlogger",
      "requestloggeroptions",
      "requestserializer",
      "resolvedredaction",
      "resolveredaction",
      "responseserializer",
      "setrequestlogger",
      "interface",
      "level",
      "redact",
      "serializers",
      "function",
      "options",
      "const",
      "name",
      "context",
      "type",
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
      "base",
      "destination",
      "enabled",
      "formatters",
      "messagekey",
      "pinoinstance",
      "pretty",
      "timestamp",
      "global",
      "colorize",
      "errorlikeobjectkeys",
      "hideobject",
      "ignore",
      "minimumlevel",
      "singleline",
      "sync",
      "translatetime",
      "censor",
      "paths",
      "remove",
      "text",
      "customerrormessage",
      "customloglevel",
      "customprops",
      "customsuccessmessage",
      "generaterequestid",
      "headername",
      "includeresponseheaders",
      "req",
      "res",
      "always_off",
      "always_on",
      "alwaysoffsampler",
      "alwaysonsampler",
      "applicationwithuse",
      "attachobservability",
      "batchspanprocessor",
      "batchspanprocessoroptions",
      "consolemetricexporter"
    ],
    "sections": [
      {
        "title": "Packages Covered"
      },
      {
        "title": "`@rovixjs-internal/logger-pino`",
        "text": "Structured Pino logger wrapper, secret key redaction, serializers, and requestLogger middleware. Total AST-verified exports: **29**."
      },
      {
        "title": "`ChildLoggerOptions`",
        "text": "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`createErrorSerializer`",
        "text": "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "title": "`createLogger`",
        "text": "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`createLoggingFeature`",
        "text": "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`DEFAULT_CENSOR`",
        "text": "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`DEFAULT_REDACT_PATHS`",
        "text": "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`frameworkErrorSerializer`",
        "text": "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`getLoggerToken`",
        "text": "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`getRequestLogger`",
        "text": "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`hasRequestLogger`",
        "text": "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`LogBindings`",
        "text": "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`LogFn`",
        "text": "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "title": "`Logger`",
        "text": "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`LOGGER_TOKEN`",
        "text": "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`LoggerOptions`",
        "text": "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`LoggingFeatureOptions`",
        "text": "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`LogLevel`",
        "text": "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`LogSerializer`",
        "text": "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`PrettyOptions`",
        "text": "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`RedactionOptions`",
        "text": "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`redactSecrets`",
        "text": "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`REQUEST_LOGGER_TOKEN`",
        "text": "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`requestLogger`",
        "text": "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`RequestLoggerOptions`",
        "text": "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`requestSerializer`",
        "text": "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`ResolvedRedaction`",
        "text": "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`resolveRedaction`",
        "text": "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`responseSerializer`",
        "text": "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`setRequestLogger`",
        "text": "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`@rovixjs-internal/observability`",
        "text": "Tracer, W3C propagation, samplers, MetricsRegistry, cardinality capping, and Prometheus handler. Total AST-verified exports: **90**."
      },
      {
        "title": "`ALWAYS_OFF`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`ALWAYS_ON`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`AlwaysOffSampler`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented • **Description:** Sampler that never samples any trace or span."
      },
      {
        "title": "`AlwaysOnSampler`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented • **Description:** Sampler that always samples every trace and span."
      },
      {
        "title": "`ApplicationWithUse`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`attachObservability`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented • **Description:** Attaches observability to an application via its .use() method."
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`BatchSpanProcessor`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented • **Description:** Batch span processor that buffers completed spans and flushes them in batches."
      },
      {
        "title": "`BatchSpanProcessorOptions`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`ConsoleMetricExporter`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented • **Description:** Console metric exporter for local development."
      },
      {
        "title": "`ConsoleSpanExporter`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented • **Description:** Console span exporter for local development."
      },
      {
        "title": "`Counter`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`CounterValueSnapshot`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`createObservabilityFeature`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`createObservabilityManager`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`createPrometheusMetricsHandler`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented • **Description:** Creates an HTTP route handler that exposes metrics in Prometheus text format."
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`createRootTraceContext`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented • **Description:** Creates a fresh root TraceContext."
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`DEFAULT_REDACT_HEADERS`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`DEFAULT_REDACT_QUERY_KEYS`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`disableAsyncLocalStorage`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "title": "`enableAsyncLocalStorage`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented • **Description:** Opt-in AsyncLocalStorage configuration."
      },
      {
        "title": "`formatPrometheus`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented • **Description:** Formats metrics in the standard Prometheus text exposition format (version 0.0.4)."
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`Gauge`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`generateSpanId`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented • **Description:** Generates a valid 8-byte (16 hex characters) span ID."
      },
      {
        "title": "`generateTraceId`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented • **Description:** Generates a valid 16-byte (32 hex characters) trace ID."
      },
      {
        "title": "`getActiveSpan`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`getCurrentSpan`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "title": "`getCurrentTraceContext`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "title": "`getMetricsRegistry`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`getTraceContext`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`hasActiveSpan`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`Histogram`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`HistogramBucketSnapshot`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`HistogramOptions`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`HistogramValueSnapshot`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`InMemoryMetricExporter`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented • **Description:** In-memory metric exporter for testing."
      },
      {
        "title": "`InMemorySpanExporter`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented • **Description:** In-memory span exporter for testing and diagnostics."
      },
      {
        "title": "`isAsyncLocalStorageEnabled`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "title": "`isValidSpanId`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented • **Description:** Validates a span ID."
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`isValidTraceId`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented • **Description:** Validates a trace ID."
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`MetricAttributes`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`MetricAttributeValue`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`MetricExporter`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`MetricOptions`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`METRICS_TOKEN`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`MetricSnapshot`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`MetricsRegistry`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`MetricsRegistryOptions`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`MetricType`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`observability`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented • **Description:** Observability middleware for RovixJS HTTP request lifecycle."
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`OBSERVABILITY_TOKEN`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`ObservabilityFeatureOptions`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`ObservabilityManager`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`ObservabilityOptions`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`PARENT_BASED`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`ParentBasedSampler`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented • **Description:** Sampler that honors the parent's sampling decision if present, otherwise falls back to a root sampler (defau"
      },
      {
        "title": "`parseTraceParent`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented • **Description:** Parses a W3C traceparent header value. Format: {version}-{traceId}-{parentSpanId}-{traceFlags} Returns un"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`parseTraceState`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented • **Description:** Parses and sanitizes a W3C tracestate header value."
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`ReadableSpan`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`redactSecretsInString`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented • **Description:** Redacts database URLs and bearer tokens in strings (e.g. error messages)."
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`runWithSpan`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`Sampler`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`SamplingDecision`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`SamplingResult`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`sanitizeHeaders`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented • **Description:** Redacts sensitive headers from a header record."
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`sanitizeQueryString`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented • **Description:** Sanitizes and redacts sensitive query parameters from a URL query string."
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`sanitizeUrl`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented • **Description:** Sanitizes a URL path and query, redacting basic auth and sensitive query parameters."
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`serializeTraceParent`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented • **Description:** Serializes a TraceContext to a W3C traceparent header string."
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`setActiveSpan`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`setMetricsRegistry`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`setTraceContext`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`SimpleSpanProcessor`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented • **Description:** Simple span processor that synchronously forwards completed spans to an exporter."
      },
      {
        "title": "`Span`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`SpanAttributes`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`SpanAttributeValue`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`SpanEvent`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`SpanExporter`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`SpanImpl`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`SpanKind`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`SpanOptions`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`SpanProcessor`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`SpanStatus`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`SpanStatusCode`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`TRACE_FLAGS_NONE`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`TRACE_FLAGS_SAMPLED`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented • **Description:** OpenTelemetry and W3C Trace Context compatible contracts and types."
      },
      {
        "title": "`TraceContext`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`TraceIdRatioBasedSampler`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented • **Description:** Sampler that deterministically samples a fraction of traces based on traceId."
      },
      {
        "title": "`Tracer`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented"
      },
      {
        "title": "`TRACER_TOKEN`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`TracerOptions`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`UpDownCounter`",
        "text": "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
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
      "@rovixjs-internal/cli",
      "create-rovixjs",
      "clicommand",
      "doctorcategory",
      "doctordiagnostic",
      "doctordiagnosticstatus",
      "doctorreport",
      "findprojectroot",
      "generatecontroller",
      "generatedfile",
      "generatefeature",
      "generateguard",
      "generatemiddleware",
      "generateoptions",
      "generaterepository",
      "generateresult",
      "generateroute",
      "generateservice",
      "generatevalidator",
      "generatormap",
      "generatortype",
      "getcliversion",
      "handledoctorcommand",
      "handlegeneratecommand",
      "printcliversion",
      "printdoctorhelp",
      "printgeneratehelp",
      "printmainhelp",
      "programmingstyle",
      "projectcontext",
      "resolveprojectcontext",
      "runcli",
      "rundoctor",
      "rungenerator",
      "type",
      "interface",
      "category",
      "file",
      "message",
      "remediation",
      "status",
      "title",
      "diagnostics",
      "errorcount",
      "infocount",
      "ishealthy",
      "passcount",
      "projectroot",
      "warncount",
      "function",
      "startdir",
      "options",
      "content",
      "path",
      "directory",
      "dryrun",
      "name",
      "overwrite",
      "packagescope",
      "style",
      "error",
      "files",
      "skippedfiles",
      "success",
      "writtenfiles",
      "const",
      "argv",
      "hastypescript",
      "packagejson",
      "packagejsonpath",
      "targetdir",
      "clioptions",
      "colors",
      "compileprojectplan",
      "composepackagejson",
      "composetemplatefiles",
      "createstagingsession",
      "databasetype",
      "detectpackagemanager",
      "directoryevaluation",
      "evaluatedestinationdirectory",
      "generateproject",
      "getpackagescope",
      "gitresult",
      "initializegitrepository",
      "installresult",
      "packagemanager",
      "parsecliarguments",
      "printhelp",
      "printplansummary"
    ],
    "sections": [
      {
        "title": "Packages Covered"
      },
      {
        "title": "`@rovixjs-internal/cli`",
        "text": "Programmatic CLI runner, generator templates, and project doctor checkers. Total AST-verified exports: **32**."
      },
      {
        "title": "`CliCommand`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`DoctorCategory`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`DoctorDiagnostic`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`DoctorDiagnosticStatus`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`DoctorReport`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`findProjectRoot`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`generateController`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`GeneratedFile`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`generateFeature`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`generateGuard`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`generateMiddleware`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`GenerateOptions`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`generateRepository`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`GenerateResult`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`generateRoute`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`generateService`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`generateValidator`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`generatorMap`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`GeneratorType`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`getCliVersion`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "title": "`handleDoctorCommand`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`handleGenerateCommand`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`printCliVersion`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "title": "`printDoctorHelp`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "title": "`printGenerateHelp`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "title": "`printMainHelp`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "title": "`ProgrammingStyle`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`ProjectContext`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`resolveProjectContext`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`runCli`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`runDoctor`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`runGenerator`",
        "text": "**Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`create-rovixjs`",
        "text": "Programmatic project initializer, CLI plan parser, wizard prompts, templates, and safe staging. Total AST-verified exports: **37**."
      },
      {
        "title": "`CliOptions`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`colors`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `const` · **Status:** Implemented"
      },
      {
        "title": "`compileProjectPlan`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`composePackageJson`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`composeTemplateFiles`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`createStagingSession`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`DatabaseType`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`detectPackageManager`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "title": "`DirectoryEvaluation`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`evaluateDestinationDirectory`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`generateProject`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`getPackageScope`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`GitResult`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`initializeGitRepository`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`InstallResult`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`PackageManager`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`parseCliArguments`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`printHelp`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "title": "`printPlanSummary`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`printSuccessSummary`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`printWelcomeBanner`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "title": "`ProjectPlan`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`ProjectScaffoldResult`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`renderTemplatesToDirectory`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`resolveProjectPath`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`runCli`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`runInteractiveWizard`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`runPackageManagerInstall`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`SqlDialect`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`StagingSession`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`StarterType`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`TemplateFile`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`TemplateGenerator`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `type` · **Status:** Implemented"
      },
      {
        "title": "`validateProjectName`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`validateSymlinkBoundary`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
      },
      {
        "title": "`ValidationResult`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `interface` · **Status:** Implemented"
      },
      {
        "text": "**Members:**"
      },
      {
        "title": "`verifyStagingIntegrity`",
        "text": "**Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented"
      },
      {
        "text": "**Parameters:**"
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
