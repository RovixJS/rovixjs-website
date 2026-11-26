# API Reference

- **Section:** 15 — Complete Package & Symbol Reference
- **Source of Truth:** Extracted directly via TypeScript Compiler AST from installed `.d.ts` declarations across all **14 workspace packages** (**677 exported symbols**).

> [!NOTE]
> All runtime packages are currently scoped under `@rovixjs-internal/*` (`0.0.0`, `'private': true`). Every signature, option interface, class, error type, and helper documented in this section matches the exact compiled `.d.ts` output.

---

## Subsystem Reference Portals

| Portal Page | Packages Covered | AST Exports | Reference |
| --- | --- | ---: | --- |
| [Core Kernel & DI](./API_CORE.md) | `@rovixjs-internal/core` | 74 | [Open Reference](./API_CORE.md) |
| [HTTP, Router & Node Adapter](./API_HTTP_ROUTER.md) | `@rovixjs-internal/http`, `@rovixjs-internal/router`, `@rovixjs-internal/node` | 265 | [Open Reference](./API_HTTP_ROUTER.md) |
| [Validation & Security](./API_VALIDATION_SECURITY.md) | `@rovixjs-internal/validation`, `@rovixjs-internal/security` | 48 | [Open Reference](./API_VALIDATION_SECURITY.md) |
| [Database & ORM Adapters](./API_DATABASE.md) | `@rovixjs-internal/database`, `@rovixjs-internal/db-drizzle`, `@rovixjs-internal/db-prisma`, `@rovixjs-internal/db-mongoose` | 102 | [Open Reference](./API_DATABASE.md) |
| [Logging & Observability](./API_OBSERVABILITY_LOGGING.md) | `@rovixjs-internal/logger-pino`, `@rovixjs-internal/observability` | 119 | [Open Reference](./API_OBSERVABILITY_LOGGING.md) |
| [CLI & Project Initializer](./API_CLI.md) | `@rovixjs-internal/cli`, `create-rovixjs` | 69 | [Open Reference](./API_CLI.md) |

---

## Complete 14-Package Symbol Inventory

| # | Package | Kind Breakdown (fn / class / iface / type / const) | Total Exports | Reference Portal |
| ---: | --- | --- | ---: | --- |
| 1 | `@rovixjs-internal/core` | 9 / 22 / 26 / 17 / 0 | 74 | [View All 74 Symbols](./API_CORE.md) |
| 2 | `@rovixjs-internal/http` | 32 / 21 / 21 / 9 / 9 | 92 | [View All 92 Symbols](./API_HTTP_ROUTER.md) |
| 3 | `@rovixjs-internal/router` | 20 / 5 / 23 / 12 / 9 | 69 | [View All 69 Symbols](./API_HTTP_ROUTER.md) |
| 4 | `@rovixjs-internal/node` | 35 / 14 / 34 / 12 / 9 | 104 | [View All 104 Symbols](./API_HTTP_ROUTER.md) |
| 5 | `@rovixjs-internal/validation` | 5 / 1 / 6 / 5 / 0 | 17 | [View All 17 Symbols](./API_VALIDATION_SECURITY.md) |
| 6 | `@rovixjs-internal/security` | 14 / 1 / 12 / 2 / 2 | 31 | [View All 31 Symbols](./API_VALIDATION_SECURITY.md) |
| 7 | `@rovixjs-internal/database` | 16 / 7 / 19 / 4 / 1 | 47 | [View All 47 Symbols](./API_DATABASE.md) |
| 8 | `@rovixjs-internal/db-drizzle` | 7 / 0 / 5 / 2 / 1 | 15 | [View All 15 Symbols](./API_DATABASE.md) |
| 9 | `@rovixjs-internal/db-prisma` | 7 / 0 / 4 / 3 / 1 | 15 | [View All 15 Symbols](./API_DATABASE.md) |
| 10 | `@rovixjs-internal/db-mongoose` | 13 / 0 / 8 / 3 / 1 | 25 | [View All 25 Symbols](./API_DATABASE.md) |
| 11 | `@rovixjs-internal/logger-pino` | 12 / 0 / 9 / 3 / 5 | 29 | [View All 29 Symbols](./API_OBSERVABILITY_LOGGING.md) |
| 12 | `@rovixjs-internal/observability` | 31 / 13 / 27 / 6 / 13 | 90 | [View All 90 Symbols](./API_OBSERVABILITY_LOGGING.md) |
| 13 | `@rovixjs-internal/cli` | 20 / 0 / 6 / 5 / 1 | 32 | [View All 32 Symbols](./API_CLI.md) |
| 14 | `create-rovixjs` | 22 / 0 / 9 / 5 / 1 | 37 | [View All 37 Symbols](./API_CLI.md) |

---

## Unimplemented & Planned Symbols Notice

The following names do **not** exist in any `@rovixjs-internal/*` `.d.ts` declaration today and must not be imported:
- `@rovixjs/*` public scoped packages (`0.0.0` packages remain workspace-private under `@rovixjs-internal/*`)
- `@rovixjs/testing`, `@rovixjs/auth`, `@rovixjs/cache`, TypeORM / MikroORM adapters, decorator syntax (`@Controller`, `@Injectable`)

Check live package parity anytime by running `node scripts/generate-api-docs.mjs` followed by `node test/verify-docs-audit.mjs`.
