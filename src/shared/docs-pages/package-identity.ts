// AUTO-GENERATED from docs/getting-started/PACKAGE_IDENTITY.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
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
  "status": "stable",
  "headings": [
    {
      "id": "1-what-is-this-&-why-does-it-matter",
      "text": "1. What Is This & Why Does It Matter?",
      "level": 2
    },
    {
      "id": "2-canonical-package-inventory-packages",
      "text": "2. Canonical Package Inventory (`packages/*`)",
      "level": 2
    },
    {
      "id": "3-planned-or-deferred-packages-do-not-import-today",
      "text": "3. Planned or Deferred Packages (Do Not Import Today)",
      "level": 2
    },
    {
      "id": "4-distribution-models-explained",
      "text": "4. Distribution Models Explained",
      "level": 2
    },
    {
      "id": "5-how-documentation-imports-work-across-guides",
      "text": "5. How Documentation Imports Work Across Guides",
      "level": 2
    },
    {
      "id": "6-next-steps",
      "text": "6. Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. What Is This & Why Does It Matter?",
      "text": "RovixJS is organized as a 15-package TypeScript ESM monorepo published to the public npm registry under the `@rovixjs/*` scope (plus `create-rovixjs`):",
      "list": [
        "**Public npm packages** (`@rovixjs/*` and `create-rovixjs` at version `0.1.0`, MIT licensed).",
        "**Monorepo workspace development** (using `workspace:*` inside the `rovixjs` repository)."
      ]
    },
    {
      "title": "2. Canonical Package Inventory (`packages/*`)",
      "text": "Every published manifest in `packages/*/package.json` declares `\"version\": \"0.1.0\"` and `\"license\": \"MIT\"`:",
      "table": {
        "headers": [
          "Public Package Name",
          "Directory",
          "Primary Responsibility",
          "Package Deps",
          "Public npm Status"
        ],
        "rows": [
          [
            "`@rovixjs/core`",
            "`packages/core`",
            "Application lifecycle state machine, DI container, provider graph, features, config snapshots, resource cleanup",
            "None",
            "**Published** (`0.1.0`)"
          ],
          [
            "`@rovixjs/http`",
            "`packages/http`",
            "Transport-neutral HTTP contracts, middleware pipeline, response builders, body parsers, RFC 7807 `HttpError` handler",
            "None",
            "**Published** (`0.1.0`)"
          ],
          [
            "`@rovixjs/router`",
            "`packages/router`",
            "Precompiled method-specific radix trie router, groups, `defineController`/`registerController`, `HandlerContext`",
            "`@rovixjs/http`",
            "**Published** (`0.1.0`)"
          ],
          [
            "`@rovixjs/node`",
            "`packages/node`",
            "Native `node:http` server adapter (`HttpServerState`), `createNodeHttpApplication` / `createApplication`",
            "`core`, `http`, `router`",
            "**Published** (`0.1.0`)"
          ],
          [
            "`@rovixjs/security`",
            "`packages/security`",
            "`securityHeaders`, `cors`, `csrf`, `rateLimit`, `compileProxyTrust`, `securityPreset`, `requestTimeout`, body helpers",
            "`@rovixjs/http`",
            "**Published** (`0.1.0`)"
          ],
          [
            "`@rovixjs/validation`",
            "`packages/validation`",
            "Standard Schema v1 (`~standard`), custom validators, `createValidationMiddleware`, `validateRequest`, `getValidatedData`",
            "`@rovixjs/http`",
            "**Published** (`0.1.0`)"
          ],
          [
            "`@rovixjs/database`",
            "`packages/database`",
            "`DatabaseAdapter`, `DatabaseConnection`, `DatabaseRegistry`, health checks, credential redaction, tokens",
            "`@rovixjs/core`",
            "**Published** (`0.1.0`)"
          ],
          [
            "`@rovixjs/db-drizzle`",
            "`packages/db-drizzle`",
            "Drizzle ORM adapter, feature wiring, tokens, unavailable client proxy",
            "`core`, `database`",
            "**Published** (`0.1.0`)"
          ],
          [
            "`@rovixjs/db-prisma`",
            "`packages/db-prisma`",
            "Prisma Client adapter, feature wiring, tokens, unavailable client proxy",
            "`core`, `database`",
            "**Published** (`0.1.0`)"
          ],
          [
            "`@rovixjs/db-mongoose`",
            "`packages/db-mongoose`",
            "Mongoose connection & model adapter, feature wiring, per-model DI tokens",
            "`core`, `database`",
            "**Published** (`0.1.0`)"
          ],
          [
            "`@rovixjs/logger-pino`",
            "`packages/logger-pino`",
            "Pino logger wrapper (optional peer `pino`), redaction, serializers, `requestLogger` middleware, feature",
            "`core`, `http`",
            "**Published** (`0.1.0`)"
          ],
          [
            "`@rovixjs/observability`",
            "`packages/observability`",
            "W3C `traceparent`/`tracestate`, `Tracer`, `MetricsRegistry`, Prometheus exposition, `observability` middleware",
            "`core`, `http`",
            "**Published** (`0.1.0`)"
          ],
          [
            "`@rovixjs/testing`",
            "`packages/testing`",
            "Runner-agnostic test harness (`createTestApplication`, `withTestApplication`, `withTestServer`, `injectRequest`, fakes)",
            "`core`, `database`, `http`, `node`, `router`",
            "**Published** (`0.1.0`)"
          ],
          [
            "`@rovixjs/cli`",
            "`packages/cli`",
            "Project-local `rovix` CLI (`start`, `build`, `generate`, `doctor`, `inspect`, `protocol`, `help`, `version`)",
            "None (`node:*` built-ins)",
            "**Published** (`0.1.0`)"
          ],
          [
            "`create-rovixjs`",
            "`packages/create-rovixjs`",
            "Project initializer (`create-rovixjs` CLI, wizard, transactional staging, minimal/prisma/drizzle/mongoose starters)",
            "None (`node:*` built-ins)",
            "**Published** (`0.1.0`)"
          ]
        ]
      }
    },
    {
      "title": "3. Planned or Deferred Packages (Do Not Import Today)",
      "text": "Several roadmap and architectural concepts **do not exist in `packages/`** and are **not implemented** yet:",
      "list": [
        "`@rovixjs/cache` — Planned/deferred (`PKG-014`). Implement in-memory or custom caching via `defineProvider` and `RateLimitStore` contracts today.",
        "`@rovixjs/auth` — Planned/deferred. Implement authentication guards as `HttpMiddleware` functions today ([Authentication Guide](/docs/authentication-guide)).",
        "`@rovixjs/db-typeorm`, `@rovixjs/db-mikroorm` — Planned/deferred (`ADR-031`). Only Drizzle, Prisma, and Mongoose adapters exist today."
      ]
    },
    {
      "title": "4. Distribution Models Explained",
      "table": {
        "headers": [
          "Context",
          "Package Scope Used",
          "Version / Source",
          "Notes"
        ],
        "rows": [
          [
            "**Public npm Release**",
            "`@rovixjs/*` & `create-rovixjs`",
            "`0.1.0` (`registry.npmjs.org`)",
            "Install directly with `npm`, `pnpm`, or `yarn`, or scaffold via `npx create-rovixjs@latest`."
          ],
          [
            "**Generated Apps (Default)**",
            "`@rovixjs/*`",
            "`^0.1.0`",
            "Default when running `npx create-rovixjs@latest` (`--package-scope @rovixjs`)."
          ],
          [
            "**Framework Monorepo Development**",
            "`@rovixjs/*`",
            "`workspace:*` (`0.1.0`)",
            "Used inside the `rovixjs` pnpm workspace."
          ]
        ]
      }
    },
    {
      "title": "5. How Documentation Imports Work Across Guides",
      "list": [
        "Every TypeScript snippet on this website uses the published `@rovixjs/*` imports (for example `import { createApplication } from \"@rovixjs/node\"`), matching the public npm packages and `create-rovixjs` scaffold output."
      ]
    },
    {
      "title": "6. Next Steps",
      "list": [
        "[Installation & Setup](/docs/installation) — Generate a starter project using `npx create-rovixjs@latest`.",
        "[Getting Started](/docs/getting-started) — Write your first HTTP server, run exercises, and build the Greeting and Health API.",
        "[API Reference](/docs/api-reference) — Browse verified exports across all packages."
      ]
    }
  ]
};

export default doc;
