# RovixJS Documentation Information Architecture

**Updated:** 2026-11-26
**Scope:** Complete 16-Section Learning Architecture mapped across 47 documentation pages, `DOCS_MANIFEST`, `DocsSidebar.tsx`, and interactive website hubs.

---

## Design Principles

1. **Progressive Disclosure**: A beginner moves linearly from **Introduction -> Getting Started -> Project Structure -> Core Concepts -> Programming Styles**, while experienced backend engineers jump straight to **HTTP/Validation/Security/Database/API Reference**.
2. **First-Class Parity for Programming Styles**: Functional and Class-Based architectures receive independent, full-depth tracks (**Track A** and **Track B**) plus a balanced architectural comparison (**Track C**), never treating one style as a footnote.
3. **Source-Code Authority**: Every API signature, CLI flag, generator template, and configuration rule traces directly to `C:\Users\TONMOY\Documents\rovixjs` (`@rovixjs-internal/*` v0.0.0) and is continuously compile- and test-checked.
4. **Zero Broken Legacy Slugs**: All 31 existing `/docs/*` routes remain live and indexed.

---

## Complete Section & Page Taxonomy (12 Website Groups / 16 Logical Curriculum Sections)

| # | Website Section (`SECTION_ORDER`) | Slug (`/docs/<slug>`) | Markdown File | Curriculum Coverage & Purpose |
| --- | --- | --- | --- | --- |
| 1 | **Introduction** | `overview` | `docs/getting-started/OVERVIEW.md` | **Docs Landing Hub** + What is RovixJS, philosophy, design principles, performance/security posture, when to use / not use, maturity |
| 2 | Introduction | `architecture-internals` | `docs/getting-started/ARCHITECTURE_INTERNALS.md` | How RovixJS works internally: boot lifecycle, DI container graph, radix trie compilation, request execution pipeline |
| 3 | Introduction | `framework-comparison` | `docs/getting-started/FRAMEWORK_COMPARISON.md` | Technical comparison vs Express, Fastify, NestJS; trade-offs & verified benchmark methodology |
| 4 | Introduction | `package-identity` | `docs/getting-started/PACKAGE_IDENTITY.md` | Private `@rovixjs-internal/*` 0.0.0 status, 14 packages, license & pending architectural gates (`OPEN-001..010`) |
| 5 | **Getting Started** | `installation` | `docs/getting-started/INSTALLATION.md` | Node 20.19+/22+, TS strictness, workspace setup, `create-rovixjs`, `npm create --` forwarding, JS vs TS |
| 6 | Getting Started | `getting-started` | `docs/getting-started/QUICKSTART.md` | First app walkthrough, generated files explained, dev/build loop, curl tests, common beginner mistakes |
| 7 | Getting Started | `project-structure` | `docs/getting-started/PROJECT_STRUCTURE.md` | Accurate `minimal` (15-file) & database starter trees, feature boundaries, controllers/services/repositories/guards/validators |
| 8 | **Core Concepts** | `core-concepts` | `docs/core-concepts/DEPENDENCY_INJECTION.md` | DI container, tokens, `defineProvider`, scopes, features, encapsulation, visibility, overrides, cycles |
| 9 | Core Concepts | `application-lifecycle` | `docs/core-concepts/APPLICATION_LIFECYCLE.md` | Boot sequence, feature/provider hooks, rollback on partial startup failure, graceful `SIGINT`/`SIGTERM` shutdown |
| 10 | Core Concepts | `configuration` | `docs/core-concepts/CONFIGURATION.md` | Typed env config, `createConfigurationSnapshot`, validation, `secretPaths`, `.redacted()`, `.env` safety |
| 11 | **Programming Styles** | `functional-development` | `docs/programming-styles/FUNCTIONAL_DEVELOPMENT.md` | **Track A**: Functional features, handlers, `feature.context` caveats, services, middleware/guards/validators, DB, tests, full Users CRUD |
| 12 | Programming Styles | `class-based-development` | `docs/programming-styles/CLASS_BASED_DEVELOPMENT.md` | **Track B**: Controllers, services, repositories, constructor DI, `static readonly inject`, scopes, class patterns, DB, tests, full Users CRUD |
| 13 | Programming Styles | `choosing-styles` | `docs/programming-styles/CHOOSING_STYLES.md` | **Track C**: Functional vs Class comparison, complexity/testing/DI differences, small vs large teams, hybrid architecture, exact Users API diff |
| 14 | **HTTP & Routing** | `http-and-routing` | `docs/http-routing/HTTP_AND_ROUTING.md` | Request lifecycle, radix methods, params/query/groups/prefixes, controllers, middleware order, `RouteContext` |
| 15 | HTTP & Routing | `http-and-error-handling` | `docs/http-routing/HTTP_AND_ERROR_HANDLING.md` | `HttpError` hierarchy, `createHttpErrorHandler`, RFC 7807 Problem Details, correlation IDs, redaction |
| 16 | HTTP & Routing | `request-body-parsing` | `docs/http-routing/REQUEST_BODY_PARSING.md` | JSON, URL-encoded, text, multipart file uploads, size limits, prototype-pollution sanitization, `bodyParser` middleware |
| 17 | **Validation & Security** | `validation` | `docs/validation/VALIDATION.md` | Standard Schema v1 (`Zod`, `Valibot`, `ArkType`), custom functions, body/query/params/headers, `getValidatedData`, `ValidationError` |
| 18 | Validation & Security | `security` | `docs/security/SECURITY.md` | `securityPreset`, headers/CSP/HSTS, CORS, CSRF, rate limiting, `proxyTrust`, timeouts, Auth/RBAC patterns, prod checklist |
| 19 | **Database** | `database-integration` | `docs/database/DATABASE_INTEGRATION.md` | `DatabaseRegistry`, adapters, connection lifecycle, transactions, health checks, shutdown ordering, mock connections |
| 20 | Database | `drizzle-orm` | `docs/database/DRIZZLE_ORM.md` | PostgreSQL (`pg`), MySQL (`mysql2`), SQLite (`better-sqlite3`), schemas, `drizzle-kit` migrations, pooling & transactions |
| 21 | Database | `prisma-orm` | `docs/database/PRISMA_ORM.md` | Prisma adapter, generated client lifecycle, `$transaction`, health checks, Prisma error translation |
| 22 | Database | `mongoose-odm` | `docs/database/MONGOOSE_ODM.md` | Mongoose connection/schema registry, `createModelFeature`, replica-set ACID transactions, duplicate key handling |
| 23 | **Observability** | `logging-and-error-handling` | `docs/observability/LOGGING_AND_ERRORS.md` | Pino structured logger, `createLoggerFeature`, request serializers, correlation IDs, key/path redaction |
| 24 | Observability | `observability` | `docs/observability/OBSERVABILITY_METRICS.md` | OpenTelemetry-compatible tracing, W3C `traceparent`, sampling, counters/gauges/histograms, cardinality bounds, Prometheus `/metrics` |
| 25 | **CLI & Tooling** | `cli` | `docs/cli/CLI_AND_GENERATORS.md` | `create-rovixjs` all 14 CLI flags, interactive wizard, npm/pnpm/yarn usage, staging/symlink safety, CLI hub |
| 26 | CLI & Tooling | `cli-generators` | `docs/cli/CLI_GENERATORS.md` | `rovix generate` for all 8 artifact types (`feature`, `controller`, `route`, `service`, `repository`, `middleware`, `guard`, `validator`) in Functional + Class styles + 6 CLI tutorials |
| 27 | CLI & Tooling | `cli-doctor` | `docs/cli/CLI_DOCTOR.md` | `rovix doctor` 4 check categories, `--json` & `--verbose` output, exit codes, CI usage |
| 28 | **Tutorials** | `tutorial-hub` | `docs/tutorials/TUTORIAL_HUB.md` | Structured Beginner -> Intermediate -> Advanced curriculum index, prerequisites, objectives, progress tracking |
| 29 | Tutorials | `beginner-projects` | `docs/tutorials/BEGINNER_PROJECTS.md` | Progressive Beginner Track: Hello World -> Routing/Middleware -> Validated Service -> Task Management API |
| 30 | Tutorials | `crud-tutorial` | `docs/tutorials/CRUD_TUTORIAL.md` | Complete Database-Backed Users REST API (validation, persistence, testing, curl checks) |
| 31 | Tutorials | `crud-patterns` | `docs/tutorials/CRUD_PATTERNS.md` | Compact CRUD architecture quick-reference bridging Functional and Class repository patterns |
| 32 | Tutorials | `authentication-guide` | `docs/tutorials/AUTHENTICATION_GUIDE.md` | Token verification, protected route guards, role-based access control (RBAC) with verified middleware |
| 33 | Tutorials | `pagination-guide` | `docs/tutorials/PAGINATION_GUIDE.md` | Offset & keyset cursor pagination, sorting, filtering with Standard Schema query validation |
| 34 | Tutorials | `database-error-translation-guide` | `docs/tutorials/DATABASE_ERROR_TRANSLATION_GUIDE.md` | Mapping Postgres/Prisma/Mongoose constraint errors into typed RFC 7807 `ConflictError` / `NotFoundError` |
| 35 | Tutorials | `ecommerce-api-tutorial` | `docs/tutorials/ECOMMERCE_API_TUTORIAL.md` | Intermediate multi-feature Catalog + Orders API using transactional repositories and strict validation |
| 36 | Tutorials | `production-api-tutorial` | `docs/tutorials/PRODUCTION_API_TUTORIAL.md` | Advanced production REST API with structured logging, metrics, rate limits, health probes, graceful shutdown & Vitest E2E |
| 37 | **Operations** | `testing` | `docs/operations/TESTING.md` | Unit tests (functional & class), DI overrides, `app.handle(req)` in-memory tests, live server tests, DB mocks |
| 38 | Operations | `deployment` | `docs/operations/DEPLOYMENT.md` | Build artifacts, production env checklist, Docker/Nginx/Caddy/systemd/K8s probes & graceful drain |
| 39 | Operations | `troubleshooting` | `docs/operations/TROUBLESHOOTING.md` | Structured 20-category Error -> Cause -> Diagnosis -> Solution -> Verification guide |
| 40 | Operations | `contributing` | `docs/operations/CONTRIBUTING.md` | Framework & docs monorepo workflow, verification suite, AST audit rules |
| 41 | **API Reference** | `api-reference` | `docs/api-reference/API_REFERENCE.md` | AST-verified 14-package Portal & Status index (677 exports) |
| 42 | API Reference | `api-core` | `docs/api-reference/API_CORE.md` | Full AST reference for `@rovixjs-internal/core` (74 exports) |
| 43 | API Reference | `api-http-router` | `docs/api-reference/API_HTTP_ROUTER.md` | Full AST reference for `@rovixjs-internal/http`, `router`, and `node` (239 exports) |
| 44 | API Reference | `api-validation-security` | `docs/api-reference/API_VALIDATION_SECURITY.md` | Full AST reference for `@rovixjs-internal/validation` and `security` (49 exports) |
| 45 | API Reference | `api-database` | `docs/api-reference/API_DATABASE.md` | Full AST reference for `@rovixjs-internal/database`, `db-drizzle`, `db-prisma`, `db-mongoose` (113 exports) |
| 46 | API Reference | `api-observability-logging` | `docs/api-reference/API_OBSERVABILITY_LOGGING.md` | Full AST reference for `@rovixjs-internal/logger-pino` and `observability` (146 exports) |
| 47 | API Reference | `api-cli` | `docs/api-reference/API_CLI.md` | Full AST reference for `@rovixjs-internal/cli` and `create-rovixjs` (56 exports) |

---

## Learning Paths

1. **Beginner Track**: `overview` -> `installation` -> `getting-started` -> `project-structure` -> `tutorial-hub` -> `beginner-projects` -> `functional-development`
2. **Backend Production Track (Class-Based)**: `architecture-internals` -> `core-concepts` -> `application-lifecycle` -> `class-based-development` -> `validation` -> `security` -> `drizzle-orm` -> `observability` -> `production-api-tutorial` -> `deployment`
3. **Architecture & Migration Evaluators**: `overview` -> `framework-comparison` -> `package-identity` -> `choosing-styles` -> `api-reference`
