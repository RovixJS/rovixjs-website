# RovixJS Documentation Coverage Matrix

**Updated:** 2026-11-26
**Traceability Chain:** Framework Feature -> Source Implementation -> Documentation Page -> Verification Test -> Status

---

## Package & Export Coverage Summary (14 Workspace Packages / 677 AST Exports)

| Package | AST Exports | Primary Source | Target API & Guide Docs | Verification Mechanism | Status |
| --- | --- | --- | --- | --- | --- |
| `@rovixjs-internal/core` | 74 | `rovixjs/packages/core/src/*` | `core-concepts`, `application-lifecycle`, `configuration`, `api-core` | AST audit Gate 3 + `test-docs-examples.mjs` + runtime fixtures | Implemented |
| `@rovixjs-internal/http` | 66 | `rovixjs/packages/http/src/*` | `http-and-error-handling`, `request-body-parsing`, `api-http-router` | AST audit + RFC 7807 & body-reader TS compile + fixtures | Implemented |
| `@rovixjs-internal/router` | 69 | `rovixjs/packages/router/src/*` | `http-and-routing`, `functional-development`, `class-based-development`, `api-http-router` | AST audit + radix routing, controller DI & group compile/runtime checks | Implemented |
| `@rovixjs-internal/node` | 104 | `rovixjs/packages/node/src/*` | `getting-started`, `application-lifecycle`, `architecture-internals`, `api-http-router` | AST audit + live HTTP integration suite + doc server compile units | Implemented |
| `@rovixjs-internal/validation` | 20 | `rovixjs/packages/validation/src/*` | `validation`, `api-validation-security` | AST audit + Zod/custom/Standard Schema compile & runtime fixtures | Implemented |
| `@rovixjs-internal/security` | 29 | `rovixjs/packages/security/src/*` | `security`, `deployment`, `api-validation-security` | AST audit + securityPreset, CORS, CSRF, rateLimit, proxyTrust examples | Implemented |
| `@rovixjs-internal/database` | 53 | `rovixjs/packages/database/src/*` | `database-integration`, `testing`, `api-database` | AST audit + registry, mock connection, health checker compile checks | Implemented |
| `@rovixjs-internal/db-drizzle` | 20 | `rovixjs/packages/db-drizzle/src/*` | `drizzle-orm`, `crud-tutorial`, `api-database` | AST audit + TS typecheck on adapter/feature contracts | Implemented |
| `@rovixjs-internal/db-prisma` | 20 | `rovixjs/packages/db-prisma/src/*` | `prisma-orm`, `api-database` | AST audit + TS typecheck on adapter/feature contracts | Implemented |
| `@rovixjs-internal/db-mongoose` | 20 | `rovixjs/packages/db-mongoose/src/*` | `mongoose-odm`, `api-database` | AST audit + TS typecheck on model/feature contracts | Implemented |
| `@rovixjs-internal/logger-pino` | 30 | `rovixjs/packages/logger-pino/src/*` | `logging-and-error-handling`, `api-observability-logging` | AST audit + redaction & middleware TS examples | Implemented |
| `@rovixjs-internal/observability` | 116 | `rovixjs/packages/observability/src/*` | `observability`, `production-api-tutorial`, `api-observability-logging` | AST audit + metrics/tracer/Prometheus examples | Implemented |
| `@rovixjs-internal/cli` | 26 | `rovixjs/packages/cli/src/*` | `cli-generators`, `cli-doctor`, `api-cli` | AST audit + CLI command & generator parity verification | Implemented |
| `create-rovixjs` | 30 | `rovixjs/packages/create-rovixjs/src/*` | `installation`, `getting-started`, `project-structure`, `cli`, `api-cli` | AST audit + `--help` / starter template parity check | Implemented |

---

## Feature-Level Traceability Matrix

| Capability Domain | Specific Framework Feature | Source File(s) | Documentation Page(s) | Verification Coverage | Status |
| --- | --- | --- | --- | --- | --- |
| App & DI | `createApplication`, `ApplicationContainer` | `core/src/{application,container}.ts` | `core-concepts`, `architecture-internals`, `api-core` | Compile unit + live DI fixture | Implemented |
| App & DI | `createToken`, `defineProvider`, scopes, `final`, `dispose` | `core/src/{tokens,providers,graph}.ts` | `core-concepts`, `class-based-development`, `api-core` | Compile unit + cycle/scope checks | Implemented |
| App & DI | `defineFeature`, dependencies, `exports`, `global`, `context` | `core/src/features.ts` | `core-concepts`, `functional-development`, `api-core` | Compile unit + `Object.create` warning tested | Implemented |
| App & DI | `createConfigurationSnapshot`, `secretPaths`, `.redacted()` | `core/src/configuration.ts` | `configuration`, `api-core` | Compile unit + redaction fixture | Implemented |
| Lifecycle | Startup rollback, `SIGINT`/`SIGTERM`, `shutdownTimeoutMs` | `core/src/lifecycle.ts`, `node/src/index.ts` | `application-lifecycle`, `deployment` | Shutdown ordering fixtures | Implemented |
| HTTP Core | `HttpError` subclasses, RFC 7807 `createHttpErrorHandler` | `http/src/errors.ts` | `http-and-error-handling`, `api-http-router` | Compile unit + RFC 7807 fixture + UI explorer | Implemented |
| Body Parsing | JSON, URL-encoded, text, multipart (`sanitizeFilename`) | `http/src/{body,multipart,media-type}.ts` | `request-body-parsing`, `api-http-router` | Compile units + size/type checks | Implemented |
| Routing | Radix trie, `createRouter`, `group`, `route`, `RouteContext` | `router/src/index.ts` | `http-and-routing`, `functional-development`, `api-http-router` | Compile units + group/DI warning | Implemented |
| Controllers | `defineController`, `registerController`, `static readonly inject` | `router/src/index.ts`, `node/src/index.ts` | `class-based-development`, `choosing-styles`, `http-and-routing` | Class Users API compile & fixtures | Implemented |
| Node Runtime | `createNodeHttpApplication`, `listen`, `close`, `handle` | `node/src/index.ts` | `getting-started`, `testing`, `api-http-router` | Ephemeral port server + in-memory `handle()` | Implemented |
| Validation | Standard Schema v1 (`Zod`/`Valibot`/`ArkType`), `ValidationError` | `validation/src/{contracts,validate,errors}.ts` | `validation`, `api-validation-security` | Zod/Valibot/custom function compile tests | Implemented |
| Security | `securityPreset`, `securityHeaders` (CSP/HSTS), `cors`, `csrf` | `security/src/{preset,headers,cors,csrf}.ts` | `security`, `api-validation-security` | Compile units + security fixture | Implemented |
| Security | `rateLimit`, `MemoryRateLimitStore`, `resolveClientIp`, timeouts | `security/src/{rate-limit,proxy,limits}.ts` | `security`, `deployment`, `api-validation-security` | Compile units + live integration rate/abort checks | Implemented |
| Database Core | `DatabaseRegistry`, `createDatabaseHealthChecker`, transactions | `database/src/{registry,health,contracts}.ts` | `database-integration`, `api-database` | Compile unit + mock DB tests | Implemented |
| ORMs & ODM | Drizzle (`pg`/`mysql2`/`better-sqlite3`), Prisma, Mongoose | `db-{drizzle,prisma,mongoose}/src/*` | `drizzle-orm`, `prisma-orm`, `mongoose-odm`, `api-database` | Template/feature contract docs + error translator guide | Implemented |
| Observability | Pino logger, OTel-compatible `Tracer`, `MetricsRegistry`, Prometheus | `{logger-pino,observability}/src/*` | `logging-and-error-handling`, `observability`, `api-observability-logging` | Compile units + cardinality/Prometheus assertions | Implemented |
| Scaffolding CLI | `create-rovixjs` 14 flags, wizard, atomic staging, symlinks | `create-rovixjs/src/*` | `installation`, `project-structure`, `cli`, `api-cli` | CLI verification (`--help`, plan preview, template parity) | Implemented |
| Codegen & Health | `rovix generate` (8 types, functional + class), `rovix doctor` | `cli/src/{commands,doctor,generators}/*` | `cli-generators`, `cli-doctor`, `api-cli` | Generator output verification + `doctor` flag checks | Implemented |
| Future Items | `@rovixjs/*` npm publish, `OPEN-001..010`, Redis RL store | `ROADMAP.md`, `DECISIONS.md` | `package-identity`, `framework-comparison`, `security` | Explicit ban rules (`verify-docs-audit.mjs`) | Planned / Deferred |
| Non-existent Packages | `@rovixjs/testing`, `auth`, `cache`, TypeORM, MikroORM, decorators | Absent from source | `framework-comparison`, `package-identity`, `troubleshooting` | Automated ban list (`verify-docs-audit.mjs` Gate 5) | Unsupported |
