# Package Identity & Publication Status

**Applies To:** All 14 RovixJS workspace packages (`0.0.0`, `private: true`)  
**Audience:** All Developers, Evaluators, Contributors  
**Level:** Beginner  
**Related Guides:** [Documentation Overview](./OVERVIEW.md), [Installation & Setup](./INSTALLATION.md), [API Reference](../api-reference/API_REFERENCE.md)

---

## 1. What Is This & Why Does It Matter?

RovixJS is organized as a 14-package TypeScript ESM monorepo. Before installing dependencies or copying import paths into an application, you need to understand the distinction between:

- **Current private workspace packages** (`@rovixjs-internal/*` and `create-rovixjs` at version `0.0.0`, marked `"private": true`).
- **Intended public npm package names** (`@rovixjs/*` and `create-rovixjs`), which are **not yet published** on the public npm registry.

Understanding this up front prevents failing `npm install` assumptions and clarifies how local monorepo workspaces, packed tarballs (`.packages/*.tgz`), and `create-rovixjs` templates work today.

---

## 2. Canonical Package Inventory (`packages/*`)

Every manifest in `packages/*/package.json` currently declares `"version": "0.0.0"` and `"private": true`:

| Workspace Package Name | Directory | Primary Responsibility | Workspace Deps | Intended Public Name | Public npm Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `@rovixjs-internal/core` | `packages/core` | Application lifecycle state machine, DI container, provider graph, features, config snapshots, resource cleanup | None | `@rovixjs/core` | **Not Published** (`private: true`) |
| `@rovixjs-internal/http` | `packages/http` | Transport-neutral HTTP contracts, middleware pipeline, response builders, body parsers, RFC 7807 `HttpError` handler | `@rovixjs-internal/core` | `@rovixjs/http` | **Not Published** (`private: true`) |
| `@rovixjs-internal/router` | `packages/router` | Precompiled method-specific radix trie router, groups, `defineController`/`registerController`, `HandlerContext` | `@rovixjs-internal/http` | `@rovixjs/router` | **Not Published** (`private: true`) |
| `@rovixjs-internal/node` | `packages/node` | Native `node:http` server adapter (`HttpServerState`), `createNodeHttpApplication` / `createApplication` | `core`, `http`, `router` | `@rovixjs/node` | **Not Published** (`private: true`) |
| `@rovixjs-internal/security` | `packages/security` | `securityHeaders`, `cors`, `csrf`, `rateLimit`, `compileProxyTrust`, `securityPreset`, `requestTimeout`, body helpers | `@rovixjs-internal/http` | `@rovixjs/security` | **Not Published** (`private: true`) |
| `@rovixjs-internal/validation` | `packages/validation` | Standard Schema v1 (`~standard`), custom validators, `createValidationMiddleware`, `validateRequest`, `getValidatedData` | `@rovixjs-internal/http` | `@rovixjs/validation` | **Not Published** (`private: true`) |
| `@rovixjs-internal/database` | `packages/database` | `DatabaseAdapter`, `DatabaseConnection`, `DatabaseRegistry`, health checks, credential redaction, tokens | `@rovixjs-internal/core` | `@rovixjs/database` | **Not Published** (`private: true`) |
| `@rovixjs-internal/db-drizzle` | `packages/db-drizzle` | Drizzle ORM adapter, feature wiring, tokens, unavailable client proxy | `core`, `database` | `@rovixjs/db-drizzle` | **Not Published** (`private: true`) |
| `@rovixjs-internal/db-prisma` | `packages/db-prisma` | Prisma Client adapter, feature wiring, tokens, unavailable client proxy | `core`, `database` | `@rovixjs/db-prisma` | **Not Published** (`private: true`) |
| `@rovixjs-internal/db-mongoose` | `packages/db-mongoose` | Mongoose connection & model adapter, feature wiring, per-model DI tokens | `core`, `database` | `@rovixjs/db-mongoose` | **Not Published** (`private: true`) |
| `@rovixjs-internal/logger-pino` | `packages/logger-pino` | Pino logger wrapper (optional peer `pino`), redaction, serializers, `requestLogger` middleware, feature | `core`, `http` | `@rovixjs/logger-pino` | **Not Published** (`private: true`) |
| `@rovixjs-internal/observability` | `packages/observability` | W3C `traceparent`/`tracestate`, `Tracer`, `MetricsRegistry`, Prometheus exposition, `observability` middleware | `core`, `http` | `@rovixjs/observability` | **Not Published** (`private: true`) |
| `@rovixjs-internal/cli` | `packages/cli` | Project-local `rovix` CLI (`generate`, `doctor`, `help`, `version`) | None (`node:*` built-ins) | `@rovixjs/cli` | **Not Published** (`private: true`) |
| `create-rovixjs` | `packages/create-rovixjs` | Project initializer (`create-rovixjs` CLI, wizard, transactional staging, minimal/prisma/drizzle/mongoose starters) | None (`node:*` built-ins) | `create-rovixjs` | **Not Published** (`private: true`) |

---

## 3. Planned or Deferred Packages (Do Not Import Today)

Several roadmap and architectural concepts **do not exist in `packages/`** and are **not implemented** yet:

- `@rovixjs/testing` — Planned/deferred (`TEST-004`). Use Vitest with `app.handle(...)` or ephemeral `port: 0` servers today ([Testing Guide](../operations/TESTING.md)).
- `@rovixjs/cache` — Planned/deferred (`PKG-014`). Implement in-memory or custom caching via `defineProvider` and `RateLimitStore` contracts today.
- `@rovixjs/auth` — Planned/deferred. Implement authentication guards as `HttpMiddleware` functions today ([Authentication Guide](../tutorials/AUTHENTICATION_GUIDE.md)).
- `@rovixjs/db-typeorm`, `@rovixjs/db-mikroorm` — Planned/deferred (`ADR-031`). Only Drizzle, Prisma, and Mongoose adapters exist today.

---

## 4. Distribution Models Explained

| Context | Package Scope Used | Version / Source | Notes |
| :--- | :--- | :--- | :--- |
| **Framework Monorepo Development** | `@rovixjs-internal/*` | `workspace:*` (`0.0.0`) | Used inside the `rovixjs` pnpm workspace. |
| **Local Packed Tarballs** | `@rovixjs-internal/*` | `file:./.packages/*.tgz` (`0.0.0`) | Created via `pnpm pack`; consumed offline or by companion repos such as this website. |
| **Generated Apps (Current Default)** | `@rovixjs-internal/*` | Generated `0.0.0` manifests | Default when running local `create-rovixjs`; pass `--package-scope @rovixjs` or set `ROVIXJS_PUBLIC_PACKAGES=true` to preview public imports. |
| **Planned Public npm Release** | `@rovixjs/*` & `create-rovixjs` | Pending public release | Commands such as `npx create-rovixjs@latest` and `npm install @rovixjs/core` require future npm registry publication. |

> [!IMPORTANT]
> Licensing (`package.json` currently `"UNLICENSED"` / private repository), long-term minimum Node.js LTS policy, public semver stability guarantees, and npm publishing readiness remain maintainer release gates tracked in `AGENTS.md` and `docs/architecture/DECISIONS.md`.

---

## 5. How Documentation Imports Work Across Guides

- Every runnable TypeScript snippet on this website uses `@rovixjs-internal/*` imports (for example `import { createApplication } from "@rovixjs-internal/node"`), matching the compiled framework tarballs and the default `create-rovixjs` scaffold output so examples compile and run without rewriting imports.
- When public npm packages release under `@rovixjs/*` (or when you scaffold with `--package-scope @rovixjs`), replace the scope prefix `@rovixjs-internal/` with `@rovixjs/` while keeping every symbol name and module contract identical.

---

## 6. Next Steps

- [Installation & Setup](./INSTALLATION.md) — Generate a starter project locally using the exact supported `create-rovixjs` flags.
- [Getting Started](./QUICKSTART.md) — Write your first HTTP server, run exercises, and build the Greeting and Health API.
- [API Reference](../api-reference/API_REFERENCE.md) — Browse verified exports across all 14 packages.
