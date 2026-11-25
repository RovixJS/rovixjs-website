# RovixJS Framework Feature Inventory

**Source of Truth:** Verified TypeScript source in `../rovixjs/packages/*` (branch `dev`, commit `21c1712`), architecture specs (`ARCHITECTURE.md`, `ROVIXJS_MASTER_SPEC.md`, `DECISIONS.md`), ADRs `001`–`036`, and 14 packed tarballs in `.packages/*.tgz`.

## Status Labels Used Consistently Across Documentation

- **Implemented**: Built, exported, typechecked, and covered by unit/integration tests in `../rovixjs`.
- **Partially implemented**: Working runtime foundation exists, with explicit scope boundaries or unresolved owner gates.
- **Planned**: Scheduled in `ROADMAP.md` / `DECISIONS.md` (`OPEN-*` gates), not yet shipped.
- **Proposed**: Discussed in architecture notes without formal ADR approval.
- **Deferred**: Explicitly postponed beyond current preview scope.
- **Unsupported**: Intentionally excluded or non-existent in RovixJS.

---

## 1. Core Application, Lifecycle & Configuration (`@rovixjs-internal/core`)

| Feature ID | Capability | Status | Exact Verified Behavior |
| :--- | :--- | :--- | :--- |
| `CORE-001` | Core `ApplicationState` machine | **Implemented** | Exact 6 states: `"created"`, `"initializing"`, `"ready"`, `"shuttingDown"`, `"stopped"`, `"failed"`. Transitions enforced via `LifecycleMachine` & `isLifecycleTransitionAllowed()`. |
| `CORE-002` | Async initialization & rollback | **Implemented** | `initialize()` transitions `created -> initializing -> ready`, initializes features/singletons, and rolls back initialized resources in reverse order within `rollbackTimeoutMs` (`"failed"` on error). |
| `CORE-003` | Graceful shutdown & LIFO disposal | **Implemented** | `shutdown()` transitions `ready -> shuttingDown -> stopped` (`"failed"` on error), disposes resources and providers in LIFO order within `shutdownTimeoutMs`. Signal trapping is user-owned (`ADR-027`). |
| `CONF-001` | Typed async configuration snapshot | **Implemented** | Single-arg `createConfigurationSnapshot({ defaults?, input?, secretPaths?, validate })`. Deep-freezes value (`snapshot.get()`), rejects functions/symbols/cycles (`ConfigurationValueError`). |
| `CONF-002` | Secret redaction | **Implemented** | `snapshot.redacted()` and `snapshot.toJSON()` mask `secretPaths` as `"[REDACTED]"`. No `.toRedactedJSON()` exists. |
| `DI-001` | Zero-decorator constructor DI | **Implemented** | Constructor parameter dependencies declared via `static readonly inject = [...] as const` or `defineProvider({ inject: [...] })`. No `reflect-metadata` or TypeScript decorators. |
| `DI-002` | Branded tokens & unified `defineProvider` | **Implemented** | `createToken<T>(desc)`, plus `defineProvider` supporting `useClass`, `useValue`, `factory`, and `useExisting` across `singleton`, `request`, and `transient` scopes. Note: `Providers` arrays use `ProviderDefinition<unknown>` (`defineProvider<unknown>` under strict TS). |
| `FEAT-001` | Encapsulated features & overrides | **Implemented** | `defineFeature({ name, dependencies?, providers?, exports?, global?, routes?, initialize?, dispose?, context?, middleware? })` with explicit import boundary checks (`FeatureVisibilityError`) and `ApplicationOverride` for tests. |

---

## 2. HTTP, Routing & Node Server (`@rovixjs-internal/http`, `router`, `node`)

| Feature ID | Capability | Status | Exact Verified Behavior |
| :--- | :--- | :--- | :--- |
| `HTTP-001` | Independent Node `HttpServerState` | **Implemented** | Separate server adapter states in `@rovixjs-internal/http`: `"idle"`, `"starting"`, `"listening"`, `"closing"`, `"closed"`, `"failed"`. Started via `app.listen(port?, host?)`. |
| `HTTP-002` | RFC 7807 Error Handling & 13 `HttpError` classes | **Implemented** | `BadRequestError` (400) through `ServiceUnavailableError` (503). `createHttpErrorHandler({ environment, logger? })` emits `application/problem+json` with `https://rovixjs.dev/errors/<status>` and strips 5xx internal details/stacks in production. |
| `HTTP-003` | Zero-dependency body readers & limits | **Implemented** | `readJsonBody`, `readTextBody`, `readUrlEncodedBody`, `readMultipartBody`, `parseRequestBody`, `bodyParser` (`DEFAULT_MAX_BODY_BYTES = 1_048_576`, WeakMap single-read caching, prototype pollution key filtering). |
| `ROUTE-001` | Dual method-indexed radix router | **Implemented** | O(path segments) lookup; precedence static > parametric (`:id`) > wildcard (`*path`). Groups, nested prefixes, named parameters, controller actions, and middleware composition. |
| `ROUTE-002` | `autoHead` / `autoOptions` & 405 `Allow` negotiation | **Implemented** | Enabled via `RouterOptions`; computes allowed methods and sends RFC 9110 `Allow` header automatically. |
| `ROUTE-010` | Unresolved async error-boundary edge cases | **Partially implemented** | Tracked under Owner Decision Gate `ROUTE-010`; standard route exceptions propagate to `NodeHttpServer` error handler cleanly. |
| `HTTP-HTTP2` | Native HTTP/2 & HTTP/3 adapters | **Deferred** | Deferred beyond current preview baseline (`ADR-034`); deploy behind TLS reverse proxy (`Nginx` / `Caddy` / ALB) termination. |

---

## 3. Validation & Security (`@rovixjs-internal/validation`, `security`)

| Feature ID | Capability | Status | Exact Verified Behavior |
| :--- | :--- | :--- | :--- |
| `VAL-001` | Standard Schema v1 (`Zod`, `Valibot`, `ArkType`) & functions | **Implemented** | `compileValidator`, `createValidationMiddleware({ body?, query?, params?, headers?, getBody? })`, `getValidatedData(ctx)`, `validateRequest`. Errors throw `ValidationError` (`ROVIX_VALIDATION_ERROR`), formatted with `invalidParams` in Problem Details. |
| `SEC-001` | Preset & Security Headers | **Implemented** | `securityPreset` composes `securityHeaders` (CSP nonces/directives, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, HSTS, etc.) + `cors` + `csrf` + `rateLimit` + `bodyLimit`. |
| `SEC-002` | Strict CORS, Double-Submit CSRF, CIDR Proxy Trust & Rate Limit | **Implemented** | `cors` rejects `{ origin: "*", credentials: true }` with `TypeError`; `csrf` uses double-submit cookie (`"rvx-csrf"`, timing-safe comparison); `compileProxyTrust` checks IPv4/IPv6 CIDR trust before honoring `X-Forwarded-*`; `rateLimit` supports custom `RateLimitStore` (`MemoryRateLimitStore` default is single-process). |
| `SEC-JWT` | Opinionated JWT / Session Auth Package | **Unsupported** | Intentional (`ADR-030`): use middleware guards + standard `jose` / OAuth libraries cleanly. |

---

## 4. Database & ORMs (`@rovixjs-internal/database`, `db-drizzle`, `db-prisma`, `db-mongoose`)

| Feature ID | Capability | Status | Exact Verified Behavior |
| :--- | :--- | :--- | :--- |
| `DB-001` | Connection Registry, Aggregate Health & URL Redaction | **Implemented** | `createDatabaseRegistry()`, `createDatabaseHealthChecker()`, `redactDatabaseUrl()`, `redactDatabaseSecrets()`, `optional: true` degraded proxies. |
| `ORM-001` | Drizzle ORM Adapter | **Implemented** | `createDrizzleFeature`, `getDrizzleToken`, PostgreSQL/MySQL/SQLite structural `DrizzleDatabaseLike`. Native `drizzle-kit` migrations/transactions. |
| `ORM-002` | Prisma ORM Adapter | **Implemented** | `createPrismaFeature`, `getPrismaToken`, accepts client instance, constructor, or factory; `$connect()` / `$disconnect()` lifecycle hooks. |
| `ORM-003` | Mongoose ODM Adapter | **Implemented** | `createMongooseFeature`, `getMongooseToken`, `getMongooseModelToken`, `registerMongooseModels` (`models` array registration; `MongooseFeatureOptions` uses `uri` / `connection`). |

---

## 5. Logging, Observability & CLIs (`logger-pino`, `observability`, `cli`, `create-rovixjs`)

| Feature ID | Capability | Status | Exact Verified Behavior |
| :--- | :--- | :--- | :--- |
| `LOG-001` | Structured Pino Logger & Secret Redaction | **Implemented** | `createLoggingFeature({ options })`, `createLogger` (**requires user-installed `pino` peer dependency**), `requestLogger`, `redactSecrets`, `resolveRedaction`. |
| `OBS-001` | W3C Trace Context, Spans & Prometheus Metrics | **Implemented** | `createObservabilityManager`, `observability`, `createObservabilityFeature`, `createPrometheusMetricsHandler`, `BatchSpanProcessor`, cardinality caps (`maxMetricCardinality`), opt-in AsyncLocalStorage (`enableAsyncLocalStorage()`). |
| `CLI-001` | Project Initializer (`create-rovixjs`) | **Implemented** | Non-interactive flags (`--starter minimal|database`, `--database prisma|drizzle|mongoose`, `--dialect postgresql|mysql|sqlite`, `--package-manager`, `--plan`, `--yes`, `--dry-run`, `--git`/`--skip-git`, `--install`/`--skip-install`, internal `--package-scope`) + interactive wizard + atomic temp staging. |
| `CLI-002` | Developer Tooling CLI (`rovix`) | **Implemented** | `rovix generate <8 types>` (`controller`, `route`, `service`, `repository`, `middleware`, `guard`, `validator` [writes to `src/validators/`], `feature`) and `rovix doctor [--json] [--cwd]`. |

---

## 6. Governance & Packaging Gates

| Gate ID | Topic | Status | Authority |
| :--- | :--- | :--- | :--- |
| `OPEN-001` | Minimum Supported Node.js Baseline (`>=20` vs `>=22`) | **Planned** (Owner decision open) | `DECISIONS.md` |
| `OPEN-002` | `0.x` vs `1.0` Public API Stability Policy | **Planned** (Owner decision open) | `DECISIONS.md` |
| `OPEN-004` / `ROUTE-010` | Final router error boundary behavior | **Planned** (Owner decision open) | `DECISIONS.md` |
| `OPEN-006` | Repository Software License (`LICENSE` file) | **Planned** (Undecided — no license claimed) | `DECISIONS.md` |
| `PKG-NPM` | Public npm Release (`@rovixjs/*`) | **Planned** (Currently private `0.0.0` `@rovixjs-internal/*`) | `packages/*/package.json` |
