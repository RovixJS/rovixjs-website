# RovixJS Documentation Overview

- **Section:** 01 — Introduction
- **Current Workspace Status:** `@rovixjs-internal/*` `0.0.0` (Private pre-release monorepo — see [Package Identity & Status](./PACKAGE_IDENTITY.md))

Welcome to the official **RovixJS** developer documentation. Whether you are shipping your first TypeScript API or architecting modular production services in Node.js, this hub connects every concept, CLI tool, architecture guide, tutorial, and API symbol back to the actual framework source code.

---

## What Is RovixJS?

**RovixJS** is a modular, strict-TypeScript backend framework for Node.js (`>=20.19.0`, tested with `>=22.0.0`). It combines an explicit dependency-injection runtime (`@rovixjs-internal/core`), a radix-trie router and RFC 7807 error boundary (`@rovixjs-internal/http`, `@rovixjs-internal/router`, `@rovixjs-internal/node`), Standard Schema validation, security middleware, database adapters, and OpenTelemetry-compatible observability into a cohesive system with zero hidden decorators or implicit globals.

---

## Why RovixJS? Framework Philosophy

Traditional Node.js frameworks often force a painful binary choice:

- **Minimal routers** start fast in a 30-line script, then fragment into ad-hoc globals, inconsistent error shapes, and fragile startup/shutdown glue once a service adds databases, security headers, validation, and metrics.
- **Decorator-heavy enterprise frameworks** enforce classes, metadata reflection (`emitDecoratorMetadata`), and heavy boilerplate even for straightforward microservices.

RovixJS is engineered around five explicit principles:

1. **Both Functional & Class-Based Architectures Are Equal Citizens** — Write pure functional features, closures, and route groups, OR class-based controllers, services, and repositories using plain static arrays (`static readonly inject`) — zero TypeScript decorators or `reflect-metadata` required. Both styles share the exact same underlying radix router, DI container, middleware composition, and RFC 7807 error boundary.
2. **Explicitness Over Magic** — Configuration values, secret redaction paths (`secretPaths`), feature encapsulation (`exports`), dependency tokens (`createToken`), and request/response boundaries use plain TypeScript values you can inspect with Go-to-Definition.
3. **Production Correctness on Day One** — Startup failures roll back partially initialized resources in reverse order, graceful shutdown drains sockets before closing database pools, body parsers sanitize `__proto__` / `constructor` / `prototype` keys, and error handlers emit deterministic RFC 7807 `application/problem+json` payloads.
4. **TypeScript `erasableSyntaxOnly` & Native ESM Alignment** — All framework packages compile under strict TypeScript settings (`strict: true`, `exactOptionalPropertyTypes: true`, `erasableSyntaxOnly: true`) and native ESM (`NodeNext`) so code remains compatible with native TypeScript stripping and modern bundlers.
5. **Transport-Agnostic Core, Swappable Adapters** — `@rovixjs-internal/core`, `@rovixjs-internal/http`, and `@rovixjs-internal/router` depend only on standard Web/Node abstractions (`Uint8Array`, `AbortSignal`, `Readable`). Database adapters (`Drizzle`, `Prisma`, `Mongoose`), loggers (`Pino`), and HTTP transport (`node`) plug in via explicit contracts.

---

## Performance & Security Philosophy

- **Performance Without Microbenchmark Theater**: Static routes resolve from a flat exact-match table before parametric/wildcard radix traversal, routes compile once at startup instead of dynamically per request, and middleware arrays compose upfront. Verified Phase 10 optimized benchmarks in the framework repository measure `/api/health` at **4,141.24 req/s** (`4.8073 ms` mean latency) vs native `node:http` (`3,263.14 req/s`), with isolated static router dispatch at **2.0 µs (`0.002 ms`)**. We publish raw local methodology and do not claim synthetic edge numbers.
- **Security by Safe Defaults & Fail-Closed Boundaries**: `@rovixjs-internal/security` pairs HSTS, CSP, `X-Frame-Options`, CORS origin validation, CSRF cookie/header checks, sliding/bucket rate limiting, and proxy IP trust resolution (`resolveClientIp`) with `@rovixjs-internal/http` byte limits and body sanitization.

---

## High-Level Architecture at a Glance

| Layer | Packages | Responsibility |
| --- | --- | --- |
| **Core Kernel & DI** | `@rovixjs-internal/core` | Application container, typed tokens, singletons/transient/request scopes, feature encapsulation, validated snapshots, rollback/shutdown lifecycle |
| **HTTP, Routing & Runtime** | `http`, `router`, `node` | RFC 7807 `HttpError` hierarchy, JSON/urlencoded/text/multipart parsing, radix router, controllers, Node HTTP server adapter |
| **Validation & Security** | `validation`, `security` | Standard Schema v1 (`Zod`, `Valibot`, `ArkType`), custom validators, `securityPreset`, CORS, CSRF, rate limiting, trusted proxy resolution |
| **Database Layer** | `database`, `db-drizzle`, `db-prisma`, `db-mongoose` | Connection registry, health checks, transaction contracts, adapters for Drizzle ORM, Prisma ORM, and Mongoose ODM |
| **Telemetry & Logging** | `logger-pino`, `observability` | Redacting Pino structured logger, W3C `traceparent` distributed tracing, cardinality-capped metrics, Prometheus `/metrics` |
| **Tooling & Scaffolding** | `create-rovixjs`, `@rovixjs-internal/cli` | Non-interactive & wizard project scaffolding (4 starters), `rovix generate` (8 artifact types in functional or class style), `rovix doctor` |

Dive deeper in [How RovixJS Works Internally](./ARCHITECTURE_INTERNALS.md).

---

## When to Use RovixJS (and When Not To)

### Choose RovixJS when you want:
- Type-safe Node.js REST APIs or modular monoliths without decorator/reflection magic.
- Flexibility to combine functional modules for lightweight endpoints with class controllers/repositories for complex domain services.
- Built-in lifecycle rollback, graceful shutdown, RFC 7807 errors, Standard Schema validation, and ORM adapters (`Drizzle`, `Prisma`, `Mongoose`) working cleanly out of the box.
- Strict TypeScript hygiene (`strict`, `exactOptionalPropertyTypes`, ESM-first architecture).

### Do NOT choose RovixJS today if you need:
- **Public npm Registry Consumption Right Now**: Framework packages are currently private (`@rovixjs-internal/*`, `0.0.0`) inside the development workspace until public package publishing gates close.
- **Built-in Auth, Caching, or GraphQL/gRPC/WebSocket Suites**: Packages like `@rovixjs/auth`, `@rovixjs/cache`, TypeORM, MikroORM, or WebSocket adapters are not part of the implemented framework surface today.
- **Angular/Nest Decorator Syntax (`@Controller`, `@Injectable`)**: RovixJS intentionally rejects experimental decorators in favor of plain functions and static property arrays (`static readonly inject`).

---

## Recommended Starting Paths

1. **New to RovixJS?** Follow [Installation & Workspace Setup](./INSTALLATION.md) -> [Quickstart](./QUICKSTART.md) -> [Project Structure](./PROJECT_STRUCTURE.md).
2. **Choosing Your Style?** Read [Functional Development](../programming-styles/FUNCTIONAL_DEVELOPMENT.md), [Class-Based Development](../programming-styles/CLASS_BASED_DEVELOPMENT.md), and [Choosing Between Styles](../programming-styles/CHOOSING_STYLES.md).
3. **Hands-On Learner?** Browse the [Practical Tutorial Hub](../tutorials/TUTORIAL_HUB.md) from beginner routes to full production APIs.
4. **Looking Up Exact Types?** Open the [AST-Verified API Reference](../api-reference/API_REFERENCE.md).
