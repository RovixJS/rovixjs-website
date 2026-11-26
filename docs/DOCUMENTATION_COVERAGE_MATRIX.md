# RovixJS Documentation Coverage Matrix

**Last Reconciled:** Synchronized with `../rovixjs` (`dev` @ `c56f0f7`) & [`./verification-metrics.json`](./verification-metrics.json)  
**Scope:** 14 monorepo packages (**677** AST-extracted exports) mapped to **31** published documentation pages across **10** sidebar sections.

---

## 1. Subsystem & Package Coverage

| Subsystem / Package | AST Exports | Canonical Markdown Guide | Website Route | Verification Coverage |
| :--- | :--- | :--- | :--- | :--- |
| Package Scope & Status (`@rovixjs-internal/*` & `@rovixjs/*`) | All 14 | [`PACKAGE_IDENTITY.md`](./getting-started/PACKAGE_IDENTITY.md) | `/docs/package-identity` | Gate 3 (`677` exports) + Browser |
| Monorepo Overview & Learning Paths | All 14 | [`OVERVIEW.md`](./getting-started/OVERVIEW.md) | `/docs/overview` | Gate 1, Gate 2, Gate 5 |
| Project Initializer (`create-rovixjs`) | `37` | [`INSTALLATION.md`](./getting-started/INSTALLATION.md) | `/docs/installation` | Gate 4 live `--help` + CLI E2E smoke test |
| Bootstrap & First Routes (`@rovixjs-internal/node`) | `104` | [`QUICKSTART.md`](./getting-started/QUICKSTART.md) | `/docs/getting-started` | TS Compile (`6` files) + Fixture 1 (`13/13`) |
| Feature Directory Architecture | `74` | [`PROJECT_STRUCTURE.md`](./getting-started/PROJECT_STRUCTURE.md) | `/docs/project-structure` | TS Multi-File Compile (`3` files) |
| Framework Positioning & Migration Guide | — | [`FRAMEWORK_COMPARISON.md`](./getting-started/FRAMEWORK_COMPARISON.md) | `/docs/framework-comparison` | Gate 1, Gate 2 |
| DI Container, Tokens, Providers & Features (`@rovixjs-internal/core`) | `74` | [`DEPENDENCY_INJECTION.md`](./core-concepts/DEPENDENCY_INJECTION.md) | `/docs/core-concepts` | TS Compile (`9` files) + Fixture 2 (`6/6`) |
| Core & Node HTTP Server Lifecycles (`core` + `node`) | `74` + `104` | [`APPLICATION_LIFECYCLE.md`](./core-concepts/APPLICATION_LIFECYCLE.md) | `/docs/application-lifecycle` | TS Compile (`8` files) + Fixture 10 (`18/18`) |
| Async Config Snapshot & Redaction (`@rovixjs-internal/core`) | `74` | [`CONFIGURATION.md`](./core-concepts/CONFIGURATION.md) | `/docs/configuration` | TS Compile (`5` files) + Fixture 10 |
| HTTP Contracts, Responses & RFC 7807 Errors (`@rovixjs-internal/http`) | `92` | [`HTTP_AND_ERROR_HANDLING.md`](./http-routing/HTTP_AND_ERROR_HANDLING.md) | `/docs/http-and-error-handling` | TS Compile (`8` files) + Fixture 6 (`9/9`) |
| HTTP Server, Radix Router & Controllers (`router`, `node`) | `69` + `104` | [`HTTP_AND_ROUTING.md`](./http-routing/HTTP_AND_ROUTING.md) | `/docs/http-and-routing` | TS Compile (`9` files) + Fixture 3 (`11/11`) |
| Streaming Body Parsing & Multipart (`http`) | `92` | [`REQUEST_BODY_PARSING.md`](./http-routing/REQUEST_BODY_PARSING.md) | `/docs/request-body-parsing` | TS Compile (`8` blocks) + Fixture 4 |
| Standard Schema Validation (`@rovixjs-internal/validation`) | `17` | [`VALIDATION.md`](./validation/VALIDATION.md) | `/docs/validation` | TS Compile (`6` files) + Fixtures 4 & 10 |
| Security Preset, Headers, CORS, CSRF, Rate Limit (`@rovixjs-internal/security`) | `31` | [`SECURITY.md`](./security/SECURITY.md) | `/docs/security` | TS Compile (`5` files) + Fixture 5 (`9/9`) |
| Database Registry & Health Checker (`@rovixjs-internal/database`) | `47` | [`DATABASE_INTEGRATION.md`](./database/DATABASE_INTEGRATION.md) | `/docs/database-integration` | TS Compile (`5` files) + Fixture 7 (`5/5`) |
| Drizzle ORM Integration (`@rovixjs-internal/db-drizzle`) | `15` | [`DRIZZLE_ORM.md`](./database/DRIZZLE_ORM.md) | `/docs/drizzle-orm` | TS Compile (`2` files) + Fixture 7 |
| Prisma ORM Integration (`@rovixjs-internal/db-prisma`) | `15` | [`PRISMA_ORM.md`](./database/PRISMA_ORM.md) | `/docs/prisma-orm` | TS Compile (`2` files) |
| Mongoose ODM Integration (`@rovixjs-internal/db-mongoose`) | `25` | [`MONGOOSE_ODM.md`](./database/MONGOOSE_ODM.md) | `/docs/mongoose-odm` | TS Compile (`2` files) |
| Problem Details & Pino Logger (`http` + `@rovixjs-internal/logger-pino`) | `29` | [`LOGGING_AND_ERRORS.md`](./observability/LOGGING_AND_ERRORS.md) | `/docs/logging-and-error-handling` | TS Compile (`3` files) + Fixtures 6 & 11 |
| OpenTelemetry Tracing, W3C & Prometheus (`@rovixjs-internal/observability`) | `90` | [`OBSERVABILITY_METRICS.md`](./observability/OBSERVABILITY_METRICS.md) | `/docs/observability` | TS Compile (`5` files) + Fixture 11 (`9/9`) |
| Project Initializer & Dev CLI (`create-rovixjs` + `@rovixjs-internal/cli`) | `37` + `32` | [`CLI_AND_GENERATORS.md`](./cli/CLI_AND_GENERATORS.md) | `/docs/cli` | TS Compile (`4` files) + Gate 4 + Fixtures 8 & 12 |
| Complete Users CRUD Tutorial | Cross-package | [`CRUD_TUTORIAL.md`](./tutorials/CRUD_TUTORIAL.md) | `/docs/crud-tutorial` | TS Multi-File Compile (`7` files) + Fixture 9 (`20/20`) |
| Functional vs Class Feature Patterns | `core` + `db-drizzle` | [`CRUD_PATTERNS.md`](./tutorials/CRUD_PATTERNS.md) | `/docs/crud-patterns` | TS Compile (`2` files) |
| Authentication & RBAC Middleware | `http` + `router` | [`AUTHENTICATION_GUIDE.md`](./tutorials/AUTHENTICATION_GUIDE.md) | `/docs/authentication-guide` | TS Compile (`1` file) |
| Pagination, Sorting & Filtering | `validation` + `http` | [`PAGINATION_GUIDE.md`](./tutorials/PAGINATION_GUIDE.md) | `/docs/pagination-guide` | TS Compile (`1` file) |
| Database Error Translation | `http` + `database` | [`DATABASE_ERROR_TRANSLATION_GUIDE.md`](./tutorials/DATABASE_ERROR_TRANSLATION_GUIDE.md) | `/docs/database-error-translation-guide` | TS Compile (`1` file) |
| Unit, `app.handle()`, Socket & DI Override Testing | Cross-package | [`TESTING.md`](./operations/TESTING.md) | `/docs/testing` | TS Compile (`10` files) |
| Production Deployment, Probes & Signals | `node` + `security` + `observability` | [`DEPLOYMENT.md`](./operations/DEPLOYMENT.md) | `/docs/deployment` | TS Compile (`3` files) + Fixture 10 |
| Troubleshooting Real Errors & Type Caveats | Cross-package | [`TROUBLESHOOTING.md`](./operations/TROUBLESHOOTING.md) | `/docs/troubleshooting` | Gate 1, Gate 2, Gate 5 |
| Contributor Governance & Open Gates | Workspace | [`CONTRIBUTING.md`](./operations/CONTRIBUTING.md) | `/docs/contributing` | Gate 1, Gate 2 |
| Complete AST-Synchronized Symbol Index | All **677** exports | [`API_REFERENCE.md`](./api-reference/API_REFERENCE.md) | `/docs/api-reference` | Gate 3 + Gate 5 |

---

## 2. Coverage Gate Verification Metrics

- **Published Guide Coverage:** `31 / 31` pages (`100%` synced into `src/shared/docs-pages/*.ts`, `docs-index.ts`, `docs-loaders.ts`, `docs-data.ts`).
- **Package Coverage:** `14 / 14` packages (`100%` documented and AST-exported).
- **TypeScript Code Example Compilation Coverage:** `115` compile-verified TypeScript blocks (including `<details>` exercises and multi-file mini-projects) compiled cleanly across `29` strict compilation units under TypeScript `strict: true` + `NodeNext`.
- **Runtime Behavioral Fixtures:** `12 / 12` suites passing (`118 / 118` assertions).
- **Non-Executable & CLI Code Catalog:** `9` CLI blocks + `60` non-executable JSON/Bash/YAML/Nginx/Env/text/peer-optional blocks (`184` total blocks across `31` guide pages).
