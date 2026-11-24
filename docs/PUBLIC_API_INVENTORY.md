# RovixJS Public API Inventory

**Framework Version:** `0.0.0` Monorepo Baseline  
**Scope:** All 14 Monorepo Packages  
**Status:** 100% Verified against `src/index.ts` public export manifests.  

---

## 1. Package Namespace & Import Convention

In consumer applications scaffolded by `create-rovixjs`, framework packages map to the `@rovixjs/` scope:

| Internal Monorepo Package | Public Consumer Import Path | Purpose |
|---|---|---|
| `@rovixjs-internal/core` | `@rovixjs/core` | Application lifecycle, DI container, configuration, features |
| `@rovixjs-internal/http` | `@rovixjs/http` | HTTP contracts, streaming body parser, RFC 7807 problem details |
| `@rovixjs-internal/router` | `@rovixjs/router` | Radix router, route groups, controller registration |
| `@rovixjs-internal/node` | `@rovixjs/node` | Node.js HTTP server adapter, server lifecycle |
| `@rovixjs-internal/validation` | `@rovixjs/validation` | Standard Schema v1 validation middleware |
| `@rovixjs-internal/security` | `@rovixjs/security` | CSP nonces, CORS, CSRF, CIDR proxy trust, rate limiting |
| `@rovixjs-internal/database` | `@rovixjs/database` | Database registry, health check protocol, secret redaction |
| `@rovixjs-internal/db-drizzle` | `@rovixjs/db-drizzle` | Official Drizzle ORM adapter (PostgreSQL, MySQL, SQLite) |
| `@rovixjs-internal/db-prisma` | `@rovixjs/db-prisma` | Official Prisma ORM adapter |
| `@rovixjs-internal/db-mongoose` | `@rovixjs/db-mongoose` | Official Mongoose ODM MongoDB adapter |
| `@rovixjs-internal/observability` | `@rovixjs/observability` | W3C trace context, OpenTelemetry tracer/span, Prometheus |
| `@rovixjs-internal/logger-pino` | `@rovixjs/logger-pino` | Structured Pino logging feature, request logger middleware |
| `@rovixjs-internal/cli` | `@rovixjs/cli` | Developer CLI (`rovix generate`, `rovix doctor`) |
| `create-rovixjs` | `create-rovixjs` | Interactive project initializer binary |

---

## 2. Comprehensive Public API Catalog by Package

### 2.1. `@rovixjs/core`

#### Core Application & Lifecycle APIs

| Symbol Name | Symbol Kind | Signature / Return Type | Description & Parameters | Exceptions Thrown |
|---|---|---|---|---|
| `createApplication<T>` | Function | `(options: ApplicationOptions<T>) => CoreApplication<T>` | Creates a core application instance managing lifecycle, configuration, and feature bindings. | `ConfigurationValidationError`, `LifecycleStateError` |
| `createApplicationWithProviders<T>` | Function | `(options: { configuration: ConfigurationSnapshot<T>; providers?: readonly ProviderDefinition[]; features?: readonly FeatureDefinition[] }) => CoreApplication<T>` | Factory variant initializing an application with explicit providers and features. | `CircularDependencyError`, `ScopeViolationError` |
| `isLifecycleTransitionAllowed` | Function | `(from: ApplicationState, to: ApplicationState) => boolean` | Pure state-transition check function validating legal lifecycle jumps. | *None* |
| `CoreApplication<T>` | Interface | `{ state: ApplicationState; config: ConfigurationSnapshot<T>; container: ApplicationContainer; initialize(): Promise<void>; shutdown(): Promise<void>; }` | Primary application contract managing the execution graph. | *N/A* |
| `ApplicationState` | Type Alias | `"uninitialized" \| "initializing" \| "ready" \| "running" \| "stopping" \| "terminated"` | Valid operational lifecycle states. | *N/A* |

#### Configuration APIs

| Symbol Name | Symbol Kind | Signature / Return Type | Description & Parameters | Exceptions Thrown |
|---|---|---|---|---|
| `createConfigurationSnapshot<T>` | Function | `(definition: ConfigurationDefinition<T>, raw: unknown) => Promise<ConfigurationSnapshot<T>>` | Validates raw configuration against schema and deeply freezes the resulting snapshot. | `ConfigurationValidationError` |
| `ConfigurationSnapshot<T>` | Class | `class ConfigurationSnapshot<T>` | Deeply frozen configuration wrapper providing path-safe navigation (`get(path)`), secret redaction (`toRedactedJSON()`), and cloning (`clone()`). | `TypeError` on attempted mutation |
| `ConfigurationDefinition<T>` | Interface | `{ schema?: (raw: unknown) => Promise<T> \| T; secretPaths?: readonly (readonly (string \| number)[])[]; }` | Configuration schema and secret masking declaration. | *N/A* |

#### Dependency Injection (DI) & Tokens APIs

| Symbol Name | Symbol Kind | Signature / Return Type | Description & Parameters | Exceptions Thrown |
|---|---|---|---|---|
| `createToken<T>` | Function | `(description: string) => Token<T>` | Creates a unique, branded symbol for type-safe dependency injection without string collisions. | *None* |
| `defineValueProvider<T>` | Function | `(token: Token<T>, value: T, options?: DefineValueProviderOptions<T>) => ValueProvider<T>` | Registers a static constant or pre-built instance in the DI container. | *None* |
| `defineFactoryProvider<T>` | Function | `(token: Token<T>, factory: (...args: any[]) => T \| Promise<T>, options: DefineFactoryProviderOptions<T>) => FactoryProvider<T>` | Registers a dynamic factory function resolving dependencies via constructor-style injection. | `ScopeViolationError` |
| `defineClassProvider<T>` | Function | `(token: Token<T>, constructor: ClassConstructor<T>, options: DefineClassProviderOptions<T>) => ClassProvider<T>` | Registers a TypeScript class resolved via `static readonly inject` tokens. | `ScopeViolationError` |
| `defineAliasProvider<T>` | Function | `(aliasToken: Token<T>, targetToken: Token<T>) => AliasProvider<T>` | Aliases one token to another, redirecting resolution to the target provider. | *None* |
| `Token<T>` | Interface | `{ readonly [tokenBrand]: true; readonly description: string; }` | Branded injection token contract. | *N/A* |
| `ProviderScope` | Type Alias | `"singleton" \| "transient" \| "request"` | Supported DI provider lifecycle scopes. | *N/A* |

#### Feature Architecture APIs

| Symbol Name | Symbol Kind | Signature / Return Type | Description & Parameters | Exceptions Thrown |
|---|---|---|---|---|
| `defineFeature<TContext>` | Function | `(options: FeatureDefinition<TContext>) => FeatureDefinition<TContext>` | Defines an encapsulated domain feature declaring providers, exported tokens, dependencies, and routes. | *None* |
| `compileFeatureRoutes` | Function | `(features: readonly FeatureDefinition[]) => readonly CompiledFeatureRoute[]` | Flattens feature routes into an executable route table, binding controller instances. | `RouteConflictError` |
| `FeatureDefinition<TContext>` | Interface | `{ id: string; providers?: readonly ProviderDefinition[]; exports?: readonly Token[]; dependencies?: readonly FeatureDefinition[]; routes?: FeatureRoutesDefinition; global?: boolean; }` | Encapsulated feature specification contract. | *N/A* |

---

### 2.2. `@rovixjs/http`

#### Response Helpers & Builders

| Symbol Name | Symbol Kind | Signature / Return Type | Description |
|---|---|---|---|
| `jsonResponse` | Function | `(data: unknown, init?: HttpResponseInit \| number) => HttpResponse` | Serializes JavaScript object into JSON with `Content-Type: application/json; charset=utf-8`. |
| `textResponse` | Function | `(data: string, init?: HttpResponseInit \| number) => HttpResponse` | Returns plain text with `Content-Type: text/plain; charset=utf-8`. |
| `htmlResponse` | Function | `(data: string, init?: HttpResponseInit \| number) => HttpResponse` | Returns HTML markup with `Content-Type: text/html; charset=utf-8`. |
| `emptyResponse` | Function | `(init?: HttpResponseInit \| number) => HttpResponse` | Returns 204 No Content (or custom status) with zero-byte body. |
| `redirectResponse` | Function | `(location: string, init?: HttpResponseInit \| number) => HttpResponse` | Emits 302 Found (or specified 301/307/308) with `Location` header. |

#### Request Body Parsing APIs

| Symbol Name | Symbol Kind | Signature / Return Type | Description & Limits | Exceptions Thrown |
|---|---|---|---|---|
| `parseJsonBody<T>` | Function | `(req: HttpRequest, options?: BodyLimitOptions) => Promise<T>` | WeakMap-coalesced streaming JSON parser with prototype pollution protection. Default limit: 1 MB. | `PayloadTooLargeError`, `BadRequestError` |
| `parseTextBody` | Function | `(req: HttpRequest, options?: BodyLimitOptions) => Promise<string>` | Streaming UTF-8/charset-negotiated text body parser. Default limit: 1 MB. | `PayloadTooLargeError` |
| `parseUrlEncodedBody<T>` | Function | `(req: HttpRequest, options?: BodyLimitOptions) => Promise<T>` | Streaming parser for `application/x-www-form-urlencoded`. Default limit: 1 MB. | `PayloadTooLargeError`, `BadRequestError` |
| `parseMultipartBody` | Function | `(req: HttpRequest, options?: MultipartOptions) => Promise<MultipartPayload>` | RFC 2046 boundary-compliant streaming multipart parser. Default limit: 10 MB. | `PayloadTooLargeError`, `BadRequestError` |

#### Middleware & Pipeline APIs

| Symbol Name | Symbol Kind | Signature / Return Type | Description | Exceptions Thrown |
|---|---|---|---|---|
| `composeMiddleware<TContext, TResult>` | Function | `(middlewares: readonly HttpMiddleware<TContext, TResult>[]) => ComposedMiddleware<TContext, TResult>` | Composes middleware array into single onion-style pipeline. | `MiddlewareContinuationError` on repeated `next()` |
| `HttpMiddleware<TContext, TResult>` | Type Alias | `(context: TContext, next: MiddlewareNext<TResult>) => Promise<TResult>` | Standard async middleware contract. | *N/A* |

#### Error Classes (`RFC 7807`)

| Class Name | HTTP Status | RFC 7807 Title | Default Code |
|---|---|---|---|
| `BadRequestError` | 400 | Bad Request | `ROVIX_BAD_REQUEST` |
| `UnauthorizedError` | 401 | Unauthorized | `ROVIX_UNAUTHORIZED` |
| `ForbiddenError` | 403 | Forbidden | `ROVIX_FORBIDDEN` |
| `NotFoundError` | 404 | Not Found | `ROVIX_NOT_FOUND` |
| `MethodNotAllowedError` | 405 | Method Not Allowed | `ROVIX_METHOD_NOT_ALLOWED` |
| `ConflictError` | 409 | Conflict | `ROVIX_CONFLICT` |
| `PayloadTooLargeError` | 413 | Payload Too Large | `ROVIX_BODY_TOO_LARGE` |
| `UnsupportedMediaTypeError` | 415 | Unsupported Media Type | `ROVIX_UNSUPPORTED_MEDIA_TYPE` |
| `UnprocessableEntityError` | 422 | Unprocessable Entity | `ROVIX_UNPROCESSABLE_ENTITY` |
| `TooManyRequestsError` | 429 | Too Many Requests | `ROVIX_TOO_MANY_REQUESTS` |
| `InternalServerError` | 500 | Internal Server Error | `ROVIX_INTERNAL_ERROR` |

---

### 2.3. `@rovixjs/router`

| Symbol Name | Symbol Kind | Signature / Return Type | Description | Exceptions Thrown |
|---|---|---|---|---|
| `createRouter<TRequest>` | Function | `(configure?: (r: RouteRegistry<TRequest>) => void, options?: RouterOptions<TRequest>) => HttpRouter<TRequest>` | Instantiates dual radix-tree routing engine with static hash map and parametric radix tree. | `RouteConflictError` |
| `defineController<TRequest>` | Function | `(options: ControllerOptions<TRequest>) => ControllerDefinition<TRequest>` | Declaratively maps a controller class and its action methods to HTTP verbs and paths. | `RouteDefinitionError` |
| `registerController<TRequest>` | Function | `(router: RouteRegistry<TRequest>, controllerDef: ControllerDefinition<TRequest>) => void` | Binds a defined controller and its action routes into a router registry. | `RouteConflictError` |
| `RouteRegistry<TRequest>` | Interface | `{ get, post, put, delete, patch, options, head, group }` | Fluent registration interface for HTTP routes. | *N/A* |
| `HttpRouter<TRequest>` | Interface | `{ dispatch(req: TRequest): Promise<HttpResponse>; match(method: string, path: string): RouteMatch \| null; }` | Dispatched router instance. | *N/A* |

---

### 2.4. `@rovixjs/node`

| Symbol Name | Symbol Kind | Signature / Return Type | Description | Exceptions Thrown |
|---|---|---|---|---|
| `createNodeHttpServer` | Function | `(options: NodeHttpServerOptions) => NodeHttpServerAdapter` | Creates a raw Node.js HTTP server adapter with socket abort tracking and graceful close. | `HttpServerStartupError` |
| `createNodeHttpApplication<T>` | Function | `(options: NodeHttpApplicationOptions<T>) => NodeHttpApplication<T>` | Primary application factory binding Core application, DI container, radix router, and Node HTTP adapter. | `ApplicationInitializationError` |
| `createApplication<T>` | Constant | *Alias for `createNodeHttpApplication`* | Canonical application entrypoint factory. | *Same* |
| `NodeHttpRequest` | Interface | `HttpRequest & { raw: http.IncomingMessage; abortSignal: AbortSignal; }` | Node-specific request envelope exposing native socket stream and abort signal. | *N/A* |

---

### 2.5. `@rovixjs/validation`

| Symbol Name | Symbol Kind | Signature / Return Type | Description | Exceptions Thrown |
|---|---|---|---|---|
| `validateStandardSchema<T>` | Function | `(schema: StandardSchemaV1<T>, input: unknown) => Promise<T>` | Validates arbitrary data against any Standard Schema v1 compliant validator (Zod, Valibot, ArkType). | `ValidationError` (400) |
| `validateBody<T>` | Function | `(schema: StandardSchemaV1<T>) => RouteMiddleware` | Middleware validating parsed request body; populates `ctx.validatedBody` or throws `ValidationError`. | `ValidationError` (400) |
| `validateQuery<T>` | Function | `(schema: StandardSchemaV1<T>) => RouteMiddleware` | Middleware validating query parameters. | `ValidationError` (400) |
| `validateParams<T>` | Function | `(schema: StandardSchemaV1<T>) => RouteMiddleware` | Middleware validating URL path parameters. | `ValidationError` (400) |
| `ValidationError` | Class | `class ValidationError extends HttpError` | RFC 7807 400 Problem Details error carrying `issues: [{ path, message }]`. | *N/A* |

---

### 2.6. `@rovixjs/security`

| Symbol Name | Symbol Kind | Signature / Return Type | Description |
|---|---|---|---|
| `securityPreset` | Function | `(options?: SecurityPresetOptions) => RouteMiddleware` | Unified security middleware applying headers, CSP, CORS, CSRF, and rate limiting in single step. |
| `securityHeaders` | Function | `(options?: SecurityHeadersOptions) => RouteMiddleware` | Injects HSTS, X-Content-Type-Options: nosniff, X-Frame-Options: DENY, Referrer-Policy. |
| `cors` | Function | `(options?: CorsOptions) => RouteMiddleware` | Configurable Cross-Origin Resource Sharing middleware with preflight handling. |
| `csrf` | Function | `(options?: CsrfOptions) => RouteMiddleware` | Double-submit cookie CSRF defense using `crypto.timingSafeEqual`. |
| `rateLimit` | Function | `(options: RateLimitOptions) => RouteMiddleware` | Sliding-window rate limiter emitting `RateLimit-Limit`, `RateLimit-Remaining`, `RateLimit-Reset`. |
| `createCidrMatcher` | Function | `(cidrs: readonly string[]) => (ip: string) => boolean` | Compiles IPv4/IPv6 CIDR subnets into high-speed IP validator for proxy trust. |

---

### 2.7. `@rovixjs/database` & Adapters

#### `@rovixjs/database`

| Symbol Name | Symbol Kind | Signature / Return Type | Description |
|---|---|---|---|
| `createDatabaseRegistry` | Function | `() => DatabaseRegistry` | Creates central database registry managing named connections, health queries, and shutdowns. |
| `createDatabaseHealthCheck` | Function | `(adapter: DatabaseConnectionAdapter) => DatabaseHealthCheck` | Standardized database ping health check returning status, latency, and sanitized errors. |
| `redactDatabaseUrl` | Function | `(url: string) => string` | Sanitizes credentials in database connection strings (`postgresql://user:[REDACTED]@host/db`). |
| `redactDatabaseError` | Function | `(error: Error) => Error` | Scrubs passwords, credentials, and SQL sensitive strings from database error messages. |

#### `@rovixjs/db-drizzle`

| Symbol Name | Symbol Kind | Signature / Return Type | Description |
|---|---|---|---|
| `createDrizzleAdapter` | Function | `(options: DrizzleAdapterOptions) => DatabaseConnectionAdapter` | Official adapter for Drizzle ORM supporting PostgreSQL, MySQL, and SQLite. |
| `createDrizzleFeature` | Function | `(options: DrizzleFeatureOptions) => FeatureDefinition` | Core feature package providing `DRIZZLE_TOKEN` and automated connection shutdown. |
| `getDrizzleToken` | Function | `(name?: string) => Token<any>` | Returns DI injection token for typed Drizzle database client. |

#### `@rovixjs/db-prisma`

| Symbol Name | Symbol Kind | Signature / Return Type | Description |
|---|---|---|---|
| `createPrismaAdapter` | Function | `(options: PrismaAdapterOptions) => DatabaseConnectionAdapter` | Official adapter wrapping `PrismaClient` with ping health checks and graceful `$disconnect`. |
| `createPrismaFeature` | Function | `(options: PrismaFeatureOptions) => FeatureDefinition` | Core feature package exposing `getPrismaToken()`. |
| `getPrismaToken` | Function | `(name?: string) => Token<PrismaClient>` | Returns DI injection token for `PrismaClient`. |

#### `@rovixjs/db-mongoose`

| Symbol Name | Symbol Kind | Signature / Return Type | Description |
|---|---|---|---|
| `createMongooseAdapter` | Function | `(options: MongooseAdapterOptions) => DatabaseConnectionAdapter` | Official MongoDB adapter wrapping isolated Mongoose `Connection` instances. |
| `createMongooseFeature` | Function | `(options: MongooseFeatureOptions) => FeatureDefinition` | Core feature package exposing Mongoose connection and registered models. |
| `registerMongooseModel` | Function | `(modelDef: MongooseModelDefinition) => void` | Registers Mongoose schema preventing model overwrite errors during hot reloading. |
| `getMongooseToken` | Function | `(name?: string) => Token<mongoose.Connection>` | Returns DI injection token for Mongoose connection. |

---

### 2.8. `@rovixjs/observability` & `@rovixjs/logger-pino`

#### `@rovixjs/observability`

| Symbol Name | Symbol Kind | Signature / Return Type | Description |
|---|---|---|---|
| `createObservabilityFeature` | Function | `(options?: ObservabilityFeatureOptions) => FeatureDefinition` | Core feature configuring W3C tracing, OpenTelemetry tracer, and Prometheus metrics. |
| `createObservabilityManager` | Function | `(options?: ObservabilityOptions) => ObservabilityManager` | Telemetry manager factory encapsulating Tracer and MetricsRegistry. |
| `observability` | Function | `(options?: ObservabilityOptions) => HttpMiddleware` | Automated W3C trace context extraction, span creation, and latency metrics middleware. |
| `attachObservability` | Function | `(app: ApplicationWithUse, options?: ObservabilityOptions) => ObservabilityManager` | Binds observability middleware and lifecycle disposal to application instance. |
| `createPrometheusMetricsHandler` | Function | `(registry: MetricsRegistry) => () => HttpResponse` | Route handler exposing standard Prometheus `/metrics` endpoint with label formatting. |
| `formatPrometheus` | Function | `(registryOrSnapshots: MetricsRegistry \| readonly MetricSnapshot[]) => string` | Serializes metric snapshots to Prometheus Text Exposition format v0.0.4. |
| `MetricsRegistry` | Class | `class MetricsRegistry` | High-performance in-memory metrics registry supporting Counter, Gauge, and Histogram with cardinality defense. |
| `Tracer` | Class | `class Tracer` | OpenTelemetry-compatible tracing client generating W3C-compliant spans (`startSpan`). |
| `SpanImpl` | Class | `class SpanImpl implements Span` | Concrete span implementation tracking attributes, events, exceptions, status, and duration. |
| `SpanStatusCode` | Constant | `{ readonly UNSET: 0; readonly OK: 1; readonly ERROR: 2 }` | Strongly-typed numeric completion status enum. |
| `SpanKind` | Constant | `{ readonly INTERNAL: 0; readonly SERVER: 1; readonly CLIENT: 2; readonly PRODUCER: 3; readonly CONSUMER: 4 }` | OpenTelemetry span transport kind enum. |
| `SamplingDecision` | Constant | `{ readonly NOT_RECORD: 0; readonly RECORD_ONLY: 1; readonly RECORD_AND_SAMPLE: 2 }` | Sampler decision constants. |
| `TRACER_TOKEN` | Constant | `Token<Tracer>` | DI token for constructor-injected tracer. |
| `METRICS_TOKEN` | Constant | `Token<MetricsRegistry>` | DI token for constructor-injected metrics registry. |
| `OBSERVABILITY_TOKEN` | Constant | `Token<ObservabilityManager>` | DI token for root observability manager. |
| `parseTraceParent` | Function | `(header: string) => TraceContext \| undefined` | Parses standard W3C 4-part `traceparent` header into structured context. |
| `serializeTraceParent` | Function | `(context: TraceContext) => string` | Serializes structured `TraceContext` into compliant W3C `traceparent` string. |
| `parseTraceState` | Function | `(header: string) => string \| undefined` | Validates and parses W3C `tracestate` header. |
| `createRootTraceContext` | Function | `() => TraceContext` | Factory generating a fresh root W3C trace context with random 16-byte traceId and 8-byte spanId. |
| `SimpleSpanProcessor` | Class | `class SimpleSpanProcessor implements SpanProcessor` | Synchronous span processor exporting finished spans immediately. |
| `BatchSpanProcessor` | Class | `class BatchSpanProcessor implements SpanProcessor` | Asynchronous batching span processor for high-throughput buffering. |
| `ConsoleSpanExporter` | Class | `class ConsoleSpanExporter implements SpanExporter` | Span exporter printing completed spans to standard output. |
| `InMemorySpanExporter` | Class | `class InMemorySpanExporter implements SpanExporter` | In-memory span collector for automated testing and diagnostics. |
| `ConsoleMetricExporter` | Class | `class ConsoleMetricExporter implements MetricExporter` | Formats and outputs metric snapshots to console. |
| `InMemoryMetricExporter` | Class | `class InMemoryMetricExporter implements MetricExporter` | Buffers metric snapshots in memory for testing and assertion. |
| `AlwaysOnSampler` | Class | `class AlwaysOnSampler implements Sampler` | Unconditionally records and samples every span. |
| `AlwaysOffSampler` | Class | `class AlwaysOffSampler implements Sampler` | Drops all spans to eliminate tracing overhead. |
| `ParentBasedSampler` | Class | `class ParentBasedSampler implements Sampler` | Inherits sampling decisions from upstream parent spans. |
| `TraceIdRatioBasedSampler` | Class | `class TraceIdRatioBasedSampler implements Sampler` | Probabilistic sampler sampling a deterministic fraction of traces based on traceId hash. |

#### `@rovixjs/logger-pino`

| Symbol Name | Symbol Kind | Signature / Return Type | Description |
|---|---|---|---|
| `createLoggingFeature` | Function | `(options?: PinoLoggerOptions) => FeatureDefinition` | Configures Pino structured logger with level filtering and secret redaction. |
| `createLogger` | Function | `(options?: PinoLoggerOptions) => PinoLogger` | Factory creating standalone structured Pino logger instance. |
| `LOGGER_TOKEN` | Constant | `Token<PinoLogger>` | DI token for global singleton structured logger. |
| `REQUEST_LOGGER_TOKEN` | Constant | `Token<PinoLogger>` | DI token for request-scoped child logger tagged with `requestId`. |

---

### 2.9. `@rovixjs/cli` & `create-rovixjs`

| Tool / Binary | Exported Function / CLI Command | Arguments & Options | Purpose |
|---|---|---|---|
| `create-rovixjs` | `npm create rovixjs@latest [target-dir]` | `--template <minimal\|drizzle\|prisma\|mongoose>`, `--db <postgresql\|mysql\|sqlite>`, `--pm <npm\|pnpm\|yarn>`, `--git` | Scaffolds new production-ready RovixJS project using transactional staging. |
| `rovix generate` | `rovix generate <generator> <name>` | `generator`: `controller`, `service`, `repository`, `middleware`, `guard`, `validator`, `feature`; `--style <class\|functional>`, `--cwd <dir>` | Generates domain files with constructor injection and type safety. |
| `rovix doctor` | `rovix doctor` | `--cwd <dir>` | Audits environment, package dependencies, structure, and configuration with 100% secret redaction. |

---

## 3. API Inventory Sign-Off

Every public symbol listed above has been verified directly against the TypeScript source files and export manifests in `packages/*/src/index.ts`. No internal private methods, unstable test doubles, or undocumented APIs have been exposed as public contracts.
