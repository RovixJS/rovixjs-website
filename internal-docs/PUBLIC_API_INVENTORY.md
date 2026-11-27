# RovixJS Public API Inventory

**Verification Source:** TypeScript AST export extraction (`test/verify-docs-audit.mjs` Gate 3 -> [`./api-exports-inventory.json`](./api-exports-inventory.json)) against packed workspace `.tgz` declarations (`../rovixjs` branch `dev`)  
**Total Packages Audited:** **14** (`@rovixjs-internal/*` private `0.0.0` workspace packages + `create-rovixjs` `0.0.0`)  
**Total Public Entry Exports:** **677** (**380** runtime value exports + **297** TypeScript type/interface exports)

> [!NOTE]
> All 14 framework packages are currently marked `"private": true` at version `0.0.0` under `@rovixjs-internal/*` (and `create-rovixjs`). Public npm publication under `@rovixjs/*` is **Planned** (not yet published to npm). See [Package Identity & Status](./getting-started/PACKAGE_IDENTITY.md).

---

## 1. Per-Package Export Summary (AST-Verified)

| Package | Version | Private | Total Exports | Values | Types | Primary Guide |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `@rovixjs-internal/core` | `0.0.0` | `true` | `74` | `31` | `43` | [Dependency Injection](./core-concepts/DEPENDENCY_INJECTION.md) |
| `@rovixjs-internal/http` | `0.0.0` | `true` | `92` | `62` | `30` | [HTTP & Routing](./http-routing/HTTP_AND_ROUTING.md) |
| `@rovixjs-internal/router` | `0.0.0` | `true` | `69` | `34` | `35` | [HTTP & Routing](./http-routing/HTTP_AND_ROUTING.md) |
| `@rovixjs-internal/node` | `0.0.0` | `true` | `104` | `58` | `46` | [Application Lifecycle](./core-concepts/APPLICATION_LIFECYCLE.md) |
| `@rovixjs-internal/validation` | `0.0.0` | `true` | `17` | `6` | `11` | [Validation](./validation/VALIDATION.md) |
| `@rovixjs-internal/security` | `0.0.0` | `true` | `31` | `17` | `14` | [Security Suite](./security/SECURITY.md) |
| `@rovixjs-internal/database` | `0.0.0` | `true` | `47` | `24` | `23` | [Database Integration](./database/DATABASE_INTEGRATION.md) |
| `@rovixjs-internal/db-drizzle` | `0.0.0` | `true` | `15` | `8` | `7` | [Drizzle ORM](./database/DRIZZLE_ORM.md) |
| `@rovixjs-internal/db-prisma` | `0.0.0` | `true` | `15` | `8` | `7` | [Prisma ORM](./database/PRISMA_ORM.md) |
| `@rovixjs-internal/db-mongoose` | `0.0.0` | `true` | `25` | `14` | `11` | [Mongoose ODM](./database/MONGOOSE_ODM.md) |
| `@rovixjs-internal/logger-pino` | `0.0.0` | `true` | `29` | `17` | `12` | [Logging & Errors](./observability/LOGGING_AND_ERRORS.md) |
| `@rovixjs-internal/observability` | `0.0.0` | `true` | `90` | `57` | `33` | [Observability & Metrics](./observability/OBSERVABILITY_METRICS.md) |
| `@rovixjs-internal/cli` | `0.0.0` | `true` | `32` | `21` | `11` | [CLI & Generators](./cli/CLI_AND_GENERATORS.md) |
| `create-rovixjs` | `0.0.0` | `true` | `37` | `23` | `14` | [Installation & Setup](./getting-started/INSTALLATION.md) |
| **Total (14 Packages)** | **`0.0.0`** | **Yes** | **`677`** | **`380`** | **`297`** | [API Reference](./api-reference/API_REFERENCE.md) |

---

## 2. Core Contracts & Entry Exports by Subsystem

### `@rovixjs-internal/core` (74 exports)
- **Application & Lifecycle**: `createApplication`, `isLifecycleTransitionAllowed`, `ApplicationState` (`"created" | "initializing" | "ready" | "shuttingDown" | "stopped" | "failed"`), `CoreApplication`, `ApplicationOptions`, `ApplicationInitializationContext`.
- **Configuration**: `ConfigurationSnapshot`, `createConfigurationSnapshot` (single `ConfigurationDefinition<T>` argument; methods `.get()`, `.redacted()`, `.toJSON()`), `ConfigurationDefinition`, `ConfigurationPath`, `DeepReadonly`.
- **DI & Features**: `createToken`, `isToken`, `tokenName`, `defineProvider`, `defineFeature`, `compileFeatureRoutes`, `ProviderGraphBuilder`, `CompiledProviderGraph`.
- **Errors**: `RovixError`, `ApplicationInitializationError`, `ApplicationShutdownError`, `ConfigurationValidationError`, `ConfigurationValueError`, `FeatureActionError`, `FeatureCycleError`, `FeatureDuplicateError`, `FeatureOverrideError`, `FeatureVisibilityError`, `LifecycleStateError`, `ProviderCycleError`, `ProviderDuplicateError`, `ProviderMetadataError`, `ProviderMissingError`, `ProviderOverrideError`, `ProviderScopeError`, `ResourceCleanupTimeoutError`, `ResourceRegistrationError`.

### `@rovixjs-internal/http` (92 exports), `@rovixjs-internal/router` (69 exports), `@rovixjs-internal/node` (104 exports)
- **Node Bootstrap**: `createNodeHttpApplication`, `createApplication` (alias of `createNodeHttpApplication`), `createNodeHttpServer`, `NodeHttpApplication`, `NodeHttpServerAdapter`. Notice `createNodeHttpApplication` exposes `app.state` (`ApplicationState`) and `app.server.state` (`HttpServerState`: `"idle" | "starting" | "listening" | "closing" | "closed" | "failed"`), started via `app.listen(port?, host?)` and stopped via `app.shutdown()` or `app.close(signal?)`.
- **Routing & Context**: `createRouter`, `defineController`, `registerController`, `DefaultHandlerContext`, `RouteRegistry`, single-argument `HandlerContext` / `RouteContext`. `@rovixjs-internal/node` also re-exports `@rovixjs-internal/http` and `@rovixjs-internal/router` helpers (`BadRequestError`..`ServiceUnavailableError`, `createHttpErrorHandler`, `bodyParser`, `createBodyParserMiddleware`, `json`, `text`, `html`, `empty`, `redirect`, `readJsonBody`, `readMultipartBody`, `DEFAULT_MAX_BODY_BYTES`, etc.).

### `@rovixjs-internal/validation` (17 exports)
- `compileValidator`, `createValidationMiddleware`, `getValidatedData`, `isStandardSchema`, `validateRequest`, `ValidationError` (`code: "ROVIX_VALIDATION_ERROR"`), `StandardSchemaV1`, `RequestValidationOptions`, `ValidatedRequestData`, `ValidatedContext`.

### `@rovixjs-internal/security` (31 exports)
- `securityPreset`, `securityHeaders`, `compileSecurityHeaders`, `defaultSecurityHeaders`, `cors`, `csrf`, `generateCsrfToken`, `rateLimit`, `MemoryRateLimitStore`, `compileProxyTrust`, `resolveClientIp`, `resolveClientProtocol`, `requestTimeout`, `readBody`, `readJsonBody`, `readTextBody`, `defaultMaxBodyBytes`.

### Database (`@rovixjs-internal/database` 47, `db-drizzle` 15, `db-prisma` 15, `db-mongoose` 25)
- `database`: `createDatabaseRegistry`, `createDatabaseFeature`, `defineDatabaseFeature`, `createDatabaseConnection`, `createDatabaseHealthCheck`, `createDatabaseHealthChecker`, `createMockDatabaseAdapter`, `createUnavailableConnection`, `getDatabaseToken`, `getDatabaseConnectionToken`, `redactDatabaseUrl`, `redactDatabaseSecrets`, `redactDatabaseError`, plus typed error hierarchy.
- `db-drizzle`: `createDrizzleFeature`, `defineDrizzleFeature`, `createDrizzleAdapter`, `getDrizzleToken`, `getDrizzleConnectionToken`, `getDrizzleClient`, `isDrizzleClientAvailable`, `createUnavailableDrizzleClient`.
- `db-prisma`: `createPrismaFeature`, `definePrismaFeature`, `createPrismaAdapter`, `getPrismaToken`, `getPrismaConnectionToken`, `getPrismaClient`, `isPrismaClientAvailable`, `createUnavailablePrismaClient`.
- `db-mongoose`: `createMongooseFeature`, `defineMongooseFeature`, `createMongooseAdapter`, `getMongooseToken`, `getMongooseConnectionToken`, `getMongooseModelToken`, `getMongooseClient`, `getMongooseModel`, `isMongooseClientAvailable`, `isMongooseModelAvailable`, `registerMongooseModel`, `registerMongooseModels`, `createUnavailableMongooseClient`, `createUnavailableMongooseModel`.

### `@rovixjs-internal/logger-pino` (29 exports) & `@rovixjs-internal/observability` (90 exports)
- `logger-pino`: `createLogger` (requires user-installed `pino` peer dependency), `createLoggingFeature`, `requestLogger`, `getRequestLogger`, `hasRequestLogger`, `setRequestLogger`, `redactSecrets`, `resolveRedaction`, `requestSerializer`, `responseSerializer`, `createErrorSerializer`, `frameworkErrorSerializer`, `LOGGER_TOKEN`, `REQUEST_LOGGER_TOKEN`, `getLoggerToken`, `DEFAULT_CENSOR`, `DEFAULT_REDACT_PATHS`.
- `observability`: `createObservabilityManager`, `observability`, `attachObservability`, `createObservabilityFeature`, `createPrometheusMetricsHandler`, `formatPrometheus`, `Tracer`, `MetricsRegistry`, `BatchSpanProcessor`, `SimpleSpanProcessor`, `ConsoleSpanExporter`, `ConsoleMetricExporter`, `InMemorySpanExporter`, `InMemoryMetricExporter`, `AlwaysOnSampler`, `AlwaysOffSampler`, `ParentBasedSampler`, `TraceIdRatioBasedSampler`, `enableAsyncLocalStorage`, `disableAsyncLocalStorage`, `getTraceContext`, `OBSERVABILITY_TOKEN`, `TRACER_TOKEN`, `METRICS_TOKEN`.

### CLIs (`@rovixjs-internal/cli` 32, `create-rovixjs` 37)
- `@rovixjs-internal/cli`: `runCli`, `runGenerator`, `runDoctor`, `generatorMap`, `generateController`, `generateFeature`, `generateGuard`, `generateMiddleware`, `generateRepository`, `generateRoute`, `generateService`, `generateValidator`, `findProjectRoot`, `resolveProjectContext`, `handleGenerateCommand`, `handleDoctorCommand`.
- `create-rovixjs`: `runCli`, `parseCliArguments`, `compileProjectPlan`, `generateProject`, `composePackageJson`, `composeTemplateFiles`, `runInteractiveWizard`, `evaluateDestinationDirectory`, `validateProjectName`, `validateSymlinkBoundary`, `createStagingSession`, `verifyStagingIntegrity`.

---

## 3. Unsupported / Non-Existent Legacy Symbols (Must Never Appear as Positive APIs)

| Legacy / Invented Symbol | Classification | Verified Replacement |
| :--- | :--- | :--- |
| `app.start()` | **Unsupported** (does not exist) | `app.listen(port?, host?)` or `app.initialize()` |
| `app.state === "running"` / `"uninitialized"` / `"stopping"` / `"terminated"` | **Unsupported** (do not exist) | `app.state` (`created` \| `initializing` \| `ready` \| `shuttingDown` \| `stopped` \| `failed`) and `app.server.state` (`idle` \| `starting` \| `listening` \| `closing` \| `closed` \| `failed`) |
| `defineClassProvider()` | **Unsupported** (does not exist) | `defineProvider({ provide, useClass, ... })` |
| `validateBody()` | **Unsupported** (does not exist) | `createValidationMiddleware({ body })` + `getValidatedData(ctx)` |
| `CircularDependencyError` | **Unsupported** (does not exist) | `ProviderCycleError` / `FeatureCycleError` |
| `snapshot.toRedactedJSON()` | **Unsupported** (does not exist) | `snapshot.redacted()` or `snapshot.toJSON()` |
| `DRIZZLE_TOKEN` / `PRISMA_TOKEN` / `MONGOOSE_TOKEN` | **Unsupported** (do not exist) | `getDrizzleToken()` / `getPrismaToken()` / `getMongooseToken()` |
| `ConnectionError` / `DatabaseError` (wrong signatures) | **Unsupported** (wrong name/args) | `DatabaseConnectionError`, `DatabaseError` (`@rovixjs-internal/database`) |
| `--template`, `--db`, `--pm` | **Unsupported** (`create-rovixjs` flags) | `--starter`, `--database`, `--dialect`, `--package-manager` |
