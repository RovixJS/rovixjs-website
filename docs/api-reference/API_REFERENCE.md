# API Reference

- **Section:** 15 — Complete Package & Symbol Reference
- **Source of Truth:** Extracted directly via TypeScript Compiler AST from installed `.d.ts` declarations across all **14 workspace packages** (**677 exported symbols**; **549 canonical definitions** + **128 convenience re-exports**).
- **Documentation Coverage:** **549/549** canonical symbols documented (100.0%), **113** with code examples.

> [!NOTE]
> All runtime packages are currently scoped under `@rovixjs-internal/*` (`0.0.0`, `'private': true`). Every signature, class member table, interface method parameter list, and return type is generated reproducibly from compiled `.d.ts` declarations (`scripts/generate-api-docs.mjs`).

---

## Subsystem Reference Portals

| Portal Page | Packages Covered | Canonical | Total AST | Reference |
| --- | --- | ---: | ---: | --- |
| [Core Kernel & DI](./API_CORE.md) | `@rovixjs-internal/core` | 74 | 74 | [Open Reference](./API_CORE.md) |
| [HTTP, Router & Node Adapter](./API_HTTP_ROUTER.md) | `@rovixjs-internal/http`, `@rovixjs-internal/router`, `@rovixjs-internal/node` | 137 | 265 | [Open Reference](./API_HTTP_ROUTER.md) |
| [Validation & Security](./API_VALIDATION_SECURITY.md) | `@rovixjs-internal/validation`, `@rovixjs-internal/security` | 48 | 48 | [Open Reference](./API_VALIDATION_SECURITY.md) |
| [Database & ORM Adapters](./API_DATABASE.md) | `@rovixjs-internal/database`, `@rovixjs-internal/db-drizzle`, `@rovixjs-internal/db-prisma`, `@rovixjs-internal/db-mongoose` | 102 | 102 | [Open Reference](./API_DATABASE.md) |
| [Logging & Observability](./API_OBSERVABILITY_LOGGING.md) | `@rovixjs-internal/logger-pino`, `@rovixjs-internal/observability` | 119 | 119 | [Open Reference](./API_OBSERVABILITY_LOGGING.md) |
| [CLI & Project Initializer](./API_CLI.md) | `@rovixjs-internal/cli`, `create-rovixjs` | 69 | 69 | [Open Reference](./API_CLI.md) |

---

## Complete 14-Package Symbol Inventory

| # | Package | Kind Breakdown (fn / class / iface / type / const) | Canonical / Total | Documented | Reference Portal |
| ---: | --- | --- | ---: | ---: | --- |
| 1 | `@rovixjs-internal/core` | 9 / 22 / 26 / 17 / 0 | 74 / 74 | 74/74 | [View 74 Symbols](./API_CORE.md) |
| 2 | `@rovixjs-internal/http` | 32 / 21 / 21 / 9 / 9 | 92 / 92 | 92/92 | [View 92 Symbols](./API_HTTP_ROUTER.md) |
| 3 | `@rovixjs-internal/router` | 20 / 5 / 23 / 12 / 9 | 34 / 69 | 34/34 | [View 69 Symbols](./API_HTTP_ROUTER.md) |
| 4 | `@rovixjs-internal/node` | 35 / 14 / 34 / 12 / 9 | 11 / 104 | 11/11 | [View 104 Symbols](./API_HTTP_ROUTER.md) |
| 5 | `@rovixjs-internal/validation` | 5 / 1 / 6 / 5 / 0 | 17 / 17 | 17/17 | [View 17 Symbols](./API_VALIDATION_SECURITY.md) |
| 6 | `@rovixjs-internal/security` | 14 / 1 / 12 / 2 / 2 | 31 / 31 | 31/31 | [View 31 Symbols](./API_VALIDATION_SECURITY.md) |
| 7 | `@rovixjs-internal/database` | 16 / 7 / 19 / 4 / 1 | 47 / 47 | 47/47 | [View 47 Symbols](./API_DATABASE.md) |
| 8 | `@rovixjs-internal/db-drizzle` | 7 / 0 / 5 / 2 / 1 | 15 / 15 | 15/15 | [View 15 Symbols](./API_DATABASE.md) |
| 9 | `@rovixjs-internal/db-prisma` | 7 / 0 / 4 / 3 / 1 | 15 / 15 | 15/15 | [View 15 Symbols](./API_DATABASE.md) |
| 10 | `@rovixjs-internal/db-mongoose` | 13 / 0 / 8 / 3 / 1 | 25 / 25 | 25/25 | [View 25 Symbols](./API_DATABASE.md) |
| 11 | `@rovixjs-internal/logger-pino` | 12 / 0 / 9 / 3 / 5 | 29 / 29 | 29/29 | [View 29 Symbols](./API_OBSERVABILITY_LOGGING.md) |
| 12 | `@rovixjs-internal/observability` | 31 / 13 / 27 / 6 / 13 | 90 / 90 | 90/90 | [View 90 Symbols](./API_OBSERVABILITY_LOGGING.md) |
| 13 | `@rovixjs-internal/cli` | 20 / 0 / 6 / 5 / 1 | 32 / 32 | 32/32 | [View 32 Symbols](./API_CLI.md) |
| 14 | `create-rovixjs` | 22 / 0 / 9 / 5 / 1 | 37 / 37 | 37/37 | [View 37 Symbols](./API_CLI.md) |

---

## Unimplemented & Planned Symbols Notice

The following names do **not** exist in any `@rovixjs-internal/*` `.d.ts` declaration today and must not be imported:
- `@rovixjs/*` public scoped packages (`0.0.0` packages remain workspace-private under `@rovixjs-internal/*`)
- `@rovixjs/testing`, `@rovixjs/auth`, `@rovixjs/cache`, TypeORM / MikroORM adapters, decorator syntax (`@Controller`, `@Injectable`)

Regenerate reproducibly anytime with `node scripts/generate-api-docs.mjs` and validate with `npm run verify:docs`.
