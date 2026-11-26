# API Reference

**Applies To:** All 14 RovixJS packages (`0.0.0`, `private: true`, local workspace `@rovixjs-internal/*` & `create-rovixjs`)  
**Audience:** Backend Developers, Architects  
**Related Guides:** [Package Identity & Status](../getting-started/PACKAGE_IDENTITY.md), [Documentation Overview](../getting-started/OVERVIEW.md), [HTTP Contracts & Error Handling](../http-routing/HTTP_AND_ERROR_HANDLING.md)

> [!NOTE]
> All package summaries below reflect actual exported TypeScript declarations verified by TypeScript AST extraction (`677` exports across `14` packages). Packages are currently `0.0.0` (`private: true`) under `@rovixjs-internal/*`; see [Package Identity & Status](../getting-started/PACKAGE_IDENTITY.md).

---

## 1. Core Engine (`@rovixjs-internal/core`) — 74 Exports

- **Application & Lifecycle**:
  - `createApplication<T>(options: ApplicationOptions<T>): CoreApplication<T>`
  - `ApplicationState`: `"created" | "initializing" | "ready" | "shuttingDown" | "stopped" | "failed"`
  - `isLifecycleTransitionAllowed(from: ApplicationState, to: ApplicationState): boolean`
  - `CoreApplication<T>`: `{ configuration, container, failure, routes, state, initialize(), shutdown() }`
- **Tokens & Providers**:
  - `createToken<T>(description: string): Token<T>`, `isToken(value)`, `tokenName(token)`
  - `defineProvider(options)`: unified factory for Class (`{ provide, useClass, inject?, scope?, final?, initialize?, dispose? }`), Value (`{ provide, useValue, scope?, final?, initialize?, dispose? }`), Factory (`{ provide, factory, inject?, scope?, final?, initialize?, dispose? }`), and Alias (`{ provide, useExisting, scope?, final? }`). *(Note: `defineClassProvider`, `defineValueProvider`, `defineFactoryProvider`, and `defineAliasProvider` do not exist. Pass `defineProvider<unknown>(...)` or cast `as ProviderDefinition` in heterogeneous provider arrays under `strictFunctionTypes`.)*
  - `ProviderScope`: `"singleton" | "request" | "transient"`
  - `Container`, `ApplicationContainer` (`createRequestScope()`), `RequestScopeContainer` (`dispose()`)
- **Features & Overrides**:
  - `defineFeature<TContext>(definition: FeatureDefinition<TContext>): FeatureDefinition<TContext>` (uses `name: string`, optional `providers`, `exports`, `dependencies`, `global`, `routes`, `middleware`, `context`, `initialize`, `dispose`)
  - `compileFeatureRoutes(features, container): readonly CompiledFeatureRoute[]` *(compiles declarative `FeatureRoutesMap` objects; skips callback-form functions; `context(container)` runs once at startup)*
  - `FeatureOverride`, `ProviderOverride`, `ApplicationOverride`, `ProviderGraphBuilder`, `CompiledProviderGraph`
- **Configuration Snapshots**:
  - `createConfigurationSnapshot<T>(definition: ConfigurationDefinition<T>): Promise<ConfigurationSnapshot<T>>` (single argument)
  - `ConfigurationSnapshot<T>`: `.get(): DeepReadonly<T>`, `.redacted(): unknown`, `.toJSON(): unknown` *(there is no `toRedactedJSON`)*
- **Error Hierarchy (`RovixError`)**:
  - `LifecycleStateError`, `ApplicationInitializationError`, `ApplicationShutdownError`, `ConfigurationValidationError`, `ConfigurationValueError`, `ResourceRegistrationError`, `ResourceCleanupTimeoutError`, `ProviderMissingError`, `ProviderCycleError`, `ProviderDuplicateError`, `ProviderScopeError`, `ProviderMetadataError`, `ProviderOverrideError`, `FeatureVisibilityError`, `FeatureCycleError`, `FeatureDuplicateError`, `FeatureActionError`, `FeatureOverrideError`

---

## 2. Transport-Neutral HTTP (`@rovixjs-internal/http`) — 92 Exports

- **Middleware & Server Config**:
  - `composeMiddleware(middleware, terminal): ComposedMiddleware`
  - `HttpServerState`: `"idle" | "starting" | "listening" | "closing" | "closed" | "failed"`
  - `resolveHttpServerConfiguration(input?)`, `defaultHttpServerConfiguration`, `parseQueryString(queryString)`
- **Response Class & Builders**:
  - `HttpResponse` (`HttpResponse.json`, `.text`, `.html`, `.empty`, `.redirect`)
  - `jsonResponse` / `json`, `textResponse` / `text`, `htmlResponse` / `html`, `emptyResponse` / `empty`, `redirectResponse` / `redirect`
- **Errors & Problem Details (RFC 7807)**:
  - `HttpError`, `createHttpErrorHandler({ environment, defaultErrorMessage?, correlationIdHeader?, defaultHeaders?, logger? })`, `getStatusTitle(statusCode)`, `ProblemDetails` (`type: "https://rovixjs.dev/errors/<status>"`)
  - `BadRequestError` (`400`), `UnauthorizedError` (`401`), `ForbiddenError` (`403`), `NotFoundError` (`404`), `MethodNotAllowedError` (`405`), `RequestTimeoutError` (`408`), `ConflictError` (`409`), `PayloadTooLargeError` (`413`), `UnsupportedMediaTypeError` (`415`), `UnprocessableEntityError` (`422`), `TooManyRequestsError` (`429`), `InternalServerError` (`500`), `ServiceUnavailableError` (`503`)
  - Adapter errors: `HttpAdapterError`, `HttpServerConfigurationError`, `HttpServerStateError`, `HttpServerStartupError`, `HttpServerShutdownError`, `HttpResponseError`, `MiddlewareContinuationError`
- **Streaming Body Parsing**:
  - `bodyParser` (`createBodyParserMiddleware`), `parseRequestBody`, `readBodyBuffer`, `readJsonBody`, `readTextBody`, `readUrlEncodedBody`, `readMultipartBody`, `parseMultipartBuffer`, `sanitizeFilename`, `validateMultipartBoundary`, `parseMediaType`, `isJsonMediaType`, `isMultipartMediaType`, `isTextMediaType`, `isUrlEncodedMediaType`, `getCachedBody`, `setCachedBody`
  - Constants: `DEFAULT_MAX_BODY_BYTES` (`1_048_576`), `DEFAULT_MAX_MULTIPART_BYTES` (`10_485_760`), `DEFAULT_MAX_FILE_SIZE`, `DEFAULT_MAX_FILES`, `DEFAULT_MAX_FIELDS`, `DEFAULT_MAX_FIELDS_SIZE`

---

## 3. Radix Routing & Controllers (`@rovixjs-internal/router`) — 69 Exports

- **Router**: `createRouter(configure, options?: RouterOptions)`, `HttpRouter` (`handle`, `match`, `findAllowedMethods`, `routes`), `RouteRegistry` (`get`, `post`, `put`, `patch`, `delete`, `head`, `options`, `all`, `on`, `group`, `use`), `STANDARD_HTTP_METHODS`
- **Controllers**: `defineController`, `registerController`, `CONTROLLER_DEFINITION_BRAND` *(narrow typed constructors with `as unknown as ClassConstructor` under strict `functionTypes`)*
- **Context & Errors**: `DefaultHandlerContext`, `HandlerContext`, `RouteContext`, `ExtractRouteParams<TPath>`, `ExtractParamNames<TPath>`, `RouterError`, `RouteDefinitionError`, `RouteConflictError`, `RouteRequestTargetError` *(import `HttpRequest` from `@rovixjs-internal/http` or `NodeHttpRequest` from `@rovixjs-internal/node`)*
- Also re-exports body parser utilities and constants from `@rovixjs-internal/http`.

---

## 4. Node.js HTTP Adapter (`@rovixjs-internal/node`) — 104 Exports

- `createNodeHttpServer(options: NodeHttpServerOptions): NodeHttpServerAdapter`
- `createNodeHttpApplication<T>(options?: NodeHttpApplicationOptions<T>): NodeHttpApplication<T>` (alias `createApplication`)
- `NodeHttpApplication<T>`: extends `CoreApplication<T>` with `address`, `router`, `server`, `listen(port?, host?)`, `close(signal?)`, `handle(request)`, `use(...)`, `get/post/put/patch/delete/head/options/all/on/group/controller/registerController`
- Re-exports routing (`createRouter`, `defineController`, `registerController`), HTTP response builders, `HttpError` classes (`createHttpErrorHandler`, etc.), and body parser helpers (`bodyParser`, `readJsonBody`, etc.).

---

## 5. Validation (`@rovixjs-internal/validation`) — 17 Exports

- `createValidationMiddleware(options: RequestValidationOptions)` (`{ body?, query?, params?, headers?, getBody? }`)
- `getValidatedData<T = ValidatedRequestData>(context)`
- `validateRequest<TOutput>(value, validator)`
- `compileValidator<TOutput>(validator)`
- `isStandardSchema(value)`
- `ValidationError` (extends `BadRequestError`, code `"ROVIX_VALIDATION_ERROR"`)
- Types: `StandardSchemaV1`, `StandardSchemaV1Issue`, `StandardSchemaV1Result`, `ValidationSchema`, `ValidatorFunction`, `SchemaValidator`, `ValidationResult`, `ValidationIssue`, `RequestValidationOptions`, `ValidatedRequestData`, `ValidatedContext`

---

## 6. Security (`@rovixjs-internal/security`) — 31 Exports

- **Preset & Middleware**: `securityPreset`, `securityHeaders`, `compileSecurityHeaders`, `defaultSecurityHeaders`, `cors`, `csrf`, `generateCsrfToken`, `rateLimit`, `MemoryRateLimitStore`, `requestTimeout` *(no `securityPreset({ timeout })` option; compose `requestTimeout()` separately)*
- **Proxy Trust**: `compileProxyTrust`, `resolveClientIp`, `resolveClientProtocol` *(note: raw CIDR helpers remain internal; use `compileProxyTrust`)*
- **Body Helpers**: `defaultMaxBodyBytes`, `readBody`, `readJsonBody`, `readTextBody`
- Types: `SecurityPresetOptions`, `SecurityHeadersOptions`, `ContentSecurityPolicyOptions`, `StrictTransportSecurityOptions`, `CorsOptions`, `CorsOrigin`, `CsrfOptions`, `CsrfCookieOptions`, `RateLimitOptions`, `RateLimitResult`, `RateLimitStore`, `ProxyTrustConfig`, `ProxyTrustOptions`, `ReadBodyOptions`

---

## 7. Database Contracts & Adapters (`database`, `db-drizzle`, `db-prisma`, `db-mongoose`)

### `@rovixjs-internal/database` — 47 Exports

- `createDatabaseRegistry`, `DatabaseRegistry`, `createDatabaseFeature`, `defineDatabaseFeature`, `registerDatabaseConnection`, `createDatabaseConnection`, `createUnavailableConnection`
- `createDatabaseHealthCheck`, `createDatabaseHealthChecker`, `getDatabaseToken`, `getDatabaseConnectionToken`, `createDatabaseToken`, `normalizeConnectionName`, `clearDatabaseTokenCache`
- `redactDatabaseUrl`, `redactDatabaseSecrets`, `redactDatabaseError`, `createMockDatabaseAdapter`, `MockDatabaseAdapter`, `MockDatabaseClient`
- Errors: `DatabaseError`, `DatabaseConnectionError`, `DatabaseInitializationError`, `DatabaseDisposalError`, `DatabaseDuplicateConnectionError`, `DatabaseNotFoundError`

### `@rovixjs-internal/db-drizzle` — 15 Exports

- `createDrizzleAdapter`, `createDrizzleFeature`, `defineDrizzleFeature`, `createUnavailableDrizzleClient`, `getDrizzleClient`, `isDrizzleClientAvailable`, `getDrizzleToken`, `getDrizzleConnectionToken` (+ 7 TypeScript option/interface types)

### `@rovixjs-internal/db-prisma` — 15 Exports

- `createPrismaAdapter`, `createPrismaFeature`, `definePrismaFeature`, `createUnavailablePrismaClient`, `getPrismaClient`, `isPrismaClientAvailable`, `getPrismaToken`, `getPrismaConnectionToken` (+ 7 TypeScript option/interface types)

### `@rovixjs-internal/db-mongoose` — 25 Exports

- `createMongooseAdapter`, `registerMongooseModel`, `registerMongooseModels`, `createMongooseFeature`, `defineMongooseFeature`, `createUnavailableMongooseClient`, `createUnavailableMongooseModel`, `getMongooseClient`, `getMongooseModel`, `isMongooseClientAvailable`, `isMongooseModelAvailable`, `getMongooseToken`, `getMongooseConnectionToken`, `getMongooseModelToken` (+ 11 types)

---

## 8. Logging & Observability (`logger-pino`, `observability`)

### `@rovixjs-internal/logger-pino` — 29 Exports

- `createLogger`, `createLoggingFeature`, `requestLogger`, `getRequestLogger`, `hasRequestLogger`, `setRequestLogger`, `getLoggerToken`, `LOGGER_TOKEN`, `REQUEST_LOGGER_TOKEN`
- Redaction & serializers: `DEFAULT_CENSOR`, `DEFAULT_REDACT_PATHS`, `redactSecrets`, `resolveRedaction`, `createErrorSerializer`, `frameworkErrorSerializer`, `requestSerializer`, `responseSerializer` (+ 12 TypeScript interfaces)

### `@rovixjs-internal/observability` — 90 Exports

- Middleware & Feature: `observability`, `attachObservability`, `createObservabilityManager`, `createObservabilityFeature`, `OBSERVABILITY_TOKEN`, `TRACER_TOKEN`, `METRICS_TOKEN` *(under `exactOptionalPropertyTypes: true`, pass `observability<{ readonly request: HttpRequest }>(manager)`)*
- Tracing & Metrics: `Tracer`, `SpanImpl`, `MetricsRegistry`, `formatPrometheus`, `createPrometheusMetricsHandler`, `AlwaysOnSampler`, `AlwaysOffSampler`, `ParentBasedSampler`, `TraceIdRatioBasedSampler`, `ALWAYS_ON`, `ALWAYS_OFF`, `PARENT_BASED`, `SimpleSpanProcessor`, `BatchSpanProcessor`, `ConsoleSpanExporter`, `InMemorySpanExporter`, `ConsoleMetricExporter`, `InMemoryMetricExporter`
- Context & W3C & Redaction: `parseTraceParent`, `parseTraceState`, `serializeTraceParent`, `createRootTraceContext`, `generateTraceId`, `generateSpanId`, `isValidTraceId`, `isValidSpanId`, `SpanKind`, `SpanStatusCode`, `SamplingDecision`, `TRACE_FLAGS_NONE`, `TRACE_FLAGS_SAMPLED`, `enableAsyncLocalStorage`, `disableAsyncLocalStorage`, `isAsyncLocalStorageEnabled`, `runWithSpan`, `getActiveSpan`, `setActiveSpan`, `hasActiveSpan`, `getTraceContext`, `setTraceContext`, `getMetricsRegistry`, `setMetricsRegistry`, `getCurrentSpan`, `getCurrentTraceContext`, `sanitizeHeaders`, `sanitizeQueryString`, `sanitizeUrl`, `redactSecretsInString`, `DEFAULT_REDACT_HEADERS`, `DEFAULT_REDACT_QUERY_KEYS` (+ TypeScript interfaces)

---

## 9. CLI & Project Scaffolding (`cli`, `create-rovixjs`)

### `@rovixjs-internal/cli` — 32 Exports

- `runCli`, `handleDoctorCommand`, `handleGenerateCommand`, `printMainHelp`, `printGenerateHelp`, `printDoctorHelp`, `getCliVersion`, `printCliVersion`, `runDoctor`, `runGenerator`, `generatorMap`, `generateController`, `generateFeature`, `generateGuard`, `generateMiddleware`, `generateRepository`, `generateRoute`, `generateService`, `generateValidator`, `findProjectRoot`, `resolveProjectContext` (+ TypeScript types)

### `create-rovixjs` — 37 Exports

- `runCli`, `parseCliArguments`, `compileProjectPlan`, `printHelp`, `runInteractiveWizard`, `generateProject`, `getPackageScope`, `composePackageJson`, `composeTemplateFiles`, `renderTemplatesToDirectory`, `validateProjectName`, `resolveProjectPath`, `validateSymlinkBoundary`, `evaluateDestinationDirectory`, `createStagingSession`, `verifyStagingIntegrity`, `detectPackageManager`, `runPackageManagerInstall`, `initializeGitRepository`, `printWelcomeBanner`, `printPlanSummary`, `printSuccessSummary`, `colors` (+ 14 TypeScript types)
