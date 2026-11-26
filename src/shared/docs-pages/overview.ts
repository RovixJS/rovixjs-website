// AUTO-GENERATED from docs/getting-started/OVERVIEW.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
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
  "status": "stable",
  "headings": [
    {
      "id": "what-is-rovixjs",
      "text": "What Is RovixJS?",
      "level": 2
    },
    {
      "id": "why-rovixjs-framework-philosophy",
      "text": "Why RovixJS? Framework Philosophy",
      "level": 2
    },
    {
      "id": "performance-&-security-philosophy",
      "text": "Performance & Security Philosophy",
      "level": 2
    },
    {
      "id": "high-level-architecture-at-a-glance",
      "text": "High-Level Architecture at a Glance",
      "level": 2
    },
    {
      "id": "when-to-use-rovixjs-and-when-not-to",
      "text": "When to Use RovixJS (and When Not To)",
      "level": 2
    },
    {
      "id": "choose-rovixjs-when-you-want",
      "text": "Choose RovixJS when you want:",
      "level": 3
    },
    {
      "id": "do-not-choose-rovixjs-today-if-you-need",
      "text": "Do NOT choose RovixJS today if you need:",
      "level": 3
    },
    {
      "id": "recommended-starting-paths",
      "text": "Recommended Starting Paths",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "What Is RovixJS?",
      "text": "**RovixJS** is a modular, strict-TypeScript backend framework for Node.js (`>=20.19.0`, tested with `>=22.0.0`). It combines an explicit dependency-injection runtime (`@rovixjs-internal/core`), a radix-trie router and RFC 7807 error boundary (`@rovixjs-internal/http`, `@rovixjs-internal/router`, `@rovixjs-internal/node`), Standard Schema validation, security middleware, database adapters, and OpenTelemetry-compatible observability into a cohesive system with zero hidden decorators or implicit globals."
    },
    {
      "title": "Why RovixJS? Framework Philosophy",
      "text": "Traditional Node.js frameworks often force a painful binary choice:",
      "list": [
        "**Minimal routers** start fast in a 30-line script, then fragment into ad-hoc globals, inconsistent error shapes, and fragile startup/shutdown glue once a service adds databases, security headers, validation, and metrics.",
        "**Decorator-heavy enterprise frameworks** enforce classes, metadata reflection (`emitDecoratorMetadata`), and heavy boilerplate even for straightforward microservices."
      ]
    },
    {
      "text": "RovixJS is engineered around five explicit principles:",
      "list": [
        "**Both Functional & Class-Based Architectures Are Equal Citizens** — Write pure functional features, closures, and route groups, OR class-based controllers, services, and repositories using plain static arrays (`static readonly inject`) — zero TypeScript decorators or `reflect-metadata` required. Both styles share the exact same underlying radix router, DI container, middleware composition, and RFC 7807 error boundary.",
        "**Explicitness Over Magic** — Configuration values, secret redaction paths (`secretPaths`), feature encapsulation (`exports`), dependency tokens (`createToken`), and request/response boundaries use plain TypeScript values you can inspect with Go-to-Definition.",
        "**Production Correctness on Day One** — Startup failures roll back partially initialized resources in reverse order, graceful shutdown drains sockets before closing database pools, body parsers sanitize `__proto__` / `constructor` / `prototype` keys, and error handlers emit deterministic RFC 7807 `application/problem+json` payloads.",
        "**TypeScript `erasableSyntaxOnly` & Native ESM Alignment** — All framework packages compile under strict TypeScript settings (`strict: true`, `exactOptionalPropertyTypes: true`, `erasableSyntaxOnly: true`) and native ESM (`NodeNext`) so code remains compatible with native TypeScript stripping and modern bundlers.",
        "**Transport-Agnostic Core, Swappable Adapters** — `@rovixjs-internal/core`, `@rovixjs-internal/http`, and `@rovixjs-internal/router` depend only on standard Web/Node abstractions (`Uint8Array`, `AbortSignal`, `Readable`). Database adapters (`Drizzle`, `Prisma`, `Mongoose`), loggers (`Pino`), and HTTP transport (`node`) plug in via explicit contracts."
      ],
      "listOrdered": true
    },
    {
      "title": "Performance & Security Philosophy",
      "list": [
        "**Performance Without Microbenchmark Theater**: Static routes resolve from a flat exact-match table before parametric/wildcard radix traversal, routes compile once at startup instead of dynamically per request, and middleware arrays compose upfront. Verified Phase 10 optimized benchmarks in the framework repository measure `/api/health` at **4,141.24 req/s** (`4.8073 ms` mean latency) vs native `node:http` (`3,263.14 req/s`), with isolated static router dispatch at **2.0 µs (`0.002 ms`)**. We publish raw local methodology and do not claim synthetic edge numbers.",
        "**Security by Safe Defaults & Fail-Closed Boundaries**: `@rovixjs-internal/security` pairs HSTS, CSP, `X-Frame-Options`, CORS origin validation, CSRF cookie/header checks, sliding/bucket rate limiting, and proxy IP trust resolution (`resolveClientIp`) with `@rovixjs-internal/http` byte limits and body sanitization."
      ]
    },
    {
      "title": "High-Level Architecture at a Glance",
      "table": {
        "headers": [
          "Layer",
          "Packages",
          "Responsibility"
        ],
        "rows": [
          [
            "**Core Kernel & DI**",
            "`@rovixjs-internal/core`",
            "Application container, typed tokens, singletons/transient/request scopes, feature encapsulation, validated snapshots, rollback/shutdown lifecycle"
          ],
          [
            "**HTTP, Routing & Runtime**",
            "`http`, `router`, `node`",
            "RFC 7807 `HttpError` hierarchy, JSON/urlencoded/text/multipart parsing, radix router, controllers, Node HTTP server adapter"
          ],
          [
            "**Validation & Security**",
            "`validation`, `security`",
            "Standard Schema v1 (`Zod`, `Valibot`, `ArkType`), custom validators, `securityPreset`, CORS, CSRF, rate limiting, trusted proxy resolution"
          ],
          [
            "**Database Layer**",
            "`database`, `db-drizzle`, `db-prisma`, `db-mongoose`",
            "Connection registry, health checks, transaction contracts, adapters for Drizzle ORM, Prisma ORM, and Mongoose ODM"
          ],
          [
            "**Telemetry & Logging**",
            "`logger-pino`, `observability`",
            "Redacting Pino structured logger, W3C `traceparent` distributed tracing, cardinality-capped metrics, Prometheus `/metrics`"
          ],
          [
            "**Tooling & Scaffolding**",
            "`create-rovixjs`, `@rovixjs-internal/cli`",
            "Non-interactive & wizard project scaffolding (4 starters), `rovix generate` (8 artifact types in functional or class style), `rovix doctor`"
          ]
        ]
      }
    },
    {
      "text": "Dive deeper in [How RovixJS Works Internally](/docs/architecture-internals)."
    },
    {
      "title": "When to Use RovixJS (and When Not To)"
    },
    {
      "title": "Choose RovixJS when you want:",
      "headingLevel": 3,
      "list": [
        "Type-safe Node.js REST APIs or modular monoliths without decorator/reflection magic.",
        "Flexibility to combine functional modules for lightweight endpoints with class controllers/repositories for complex domain services.",
        "Built-in lifecycle rollback, graceful shutdown, RFC 7807 errors, Standard Schema validation, and ORM adapters (`Drizzle`, `Prisma`, `Mongoose`) working cleanly out of the box.",
        "Strict TypeScript hygiene (`strict`, `exactOptionalPropertyTypes`, ESM-first architecture)."
      ]
    },
    {
      "title": "Do NOT choose RovixJS today if you need:",
      "headingLevel": 3,
      "list": [
        "**Public npm Registry Consumption Right Now**: Framework packages are currently private (`@rovixjs-internal/*`, `0.0.0`) inside the development workspace until public package publishing gates close.",
        "**Built-in Auth, Caching, or GraphQL/gRPC/WebSocket Suites**: Packages like `@rovixjs/auth`, `@rovixjs/cache`, TypeORM, MikroORM, or WebSocket adapters are not part of the implemented framework surface today.",
        "**Angular/Nest Decorator Syntax (`@Controller`, `@Injectable`)**: RovixJS intentionally rejects experimental decorators in favor of plain functions and static property arrays (`static readonly inject`)."
      ]
    },
    {
      "title": "Recommended Starting Paths",
      "list": [
        "**New to RovixJS?** Follow [Installation & Workspace Setup](/docs/installation) -> [Quickstart](/docs/getting-started) -> [Project Structure](/docs/project-structure).",
        "**Choosing Your Style?** Read [Functional Development](/docs/functional-development), [Class-Based Development](/docs/class-based-development), and [Choosing Between Styles](/docs/choosing-styles).",
        "**Hands-On Learner?** Browse the [Practical Tutorial Hub](/docs/tutorial-hub) from beginner routes to full production APIs.",
        "**Looking Up Exact Types?** Open the [AST-Verified API Reference](/docs/api-reference)."
      ],
      "listOrdered": true
    }
  ]
};

export default doc;
