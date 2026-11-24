# RovixJS Complete API Reference

**Framework Version:** `0.0.0` Monorepo Baseline  
**Scope:** Public exports across all official framework packages  
**Import Mapping:** Internal monorepo `@rovixjs-internal/<pkg>` maps to consumer `@rovixjs/<pkg>`  

---

## Table of Contents
1. [`@rovixjs/core`](#1-rovixjscore)
2. [`@rovixjs/http`](#2-rovixjshttp)
3. [`@rovixjs/router`](#3-rovixjsrouter)
4. [`@rovixjs/node`](#4-rovixjsnode)
5. [`@rovixjs/validation`](#5-rovixjsvalidation)
6. [`@rovixjs/security`](#6-rovixjssecurity)
7. [`@rovixjs/database`](#7-rovixjsdatabase)
8. [`@rovixjs/db-drizzle`](#8-rovixjsdb-drizzle)
9. [`@rovixjs/db-prisma`](#9-rovixjsdb-prisma)
10. [`@rovixjs/db-mongoose`](#10-rovixjsdb-mongoose)
11. [`@rovixjs/observability`](#11-rovixjsobservability)
12. [`@rovixjs/logger-pino`](#12-rovixjslogger-pino)

---

## 1. `@rovixjs/core`

The foundational application runtime managing lifecycle states, dependency injection graphs, immutable configuration, and feature encapsulation.

### 1.1. `createApplication<T>(options)`
Instantiates a core application managing lifecycle, container, and features.

- **Parameters:**
  - `options` (`ApplicationOptions<T>`):
    - `configuration` (`ConfigurationSnapshot<T>`): Validated frozen configuration snapshot.
    - `features?` (`readonly FeatureDefinition[]`): Array of domain feature modules.
    - `providers?` (`readonly ProviderDefinition[]`): Root application providers.
    - `overrides?` (`readonly ApplicationOverride[]`): Optional provider or feature overrides for testing.
- **Returns:** `CoreApplication<T>`
- **Errors:**
  - `ConfigurationValidationError`: If configuration is invalid.
  - `CircularDependencyError`: If provider graph contains circular references.
  - `ScopeViolationError`: If singleton injects request-scoped provider.
- **Example:**
```typescript
import { createApplication } from "@rovixjs/core";
import { configSnapshot } from "./config.js";
import { usersFeature } from "./users/feature.js";

const app = createApplication({
  configuration: configSnapshot,
  features: [usersFeature],
});
```

### 1.2. `createToken<T>(description)`
Creates a unique, branded symbol for compile-time and runtime type-safe dependency injection.

- **Parameters:**
  - `description` (`string`): Human-readable token identifier (used in error messages).
- **Returns:** `Token<T>`: Branded symbol carrying phantom type `T`.
- **Example:**
```typescript
import { createToken } from "@rovixjs/core";

export interface IAuditService {
  log(msg: string): void;
}
export const AUDIT_TOKEN = createToken<IAuditService>("AUDIT_SERVICE");
```

### 1.3. `defineClassProvider<T>(token, constructor, options?)`
Registers a class provider resolved via constructor dependency injection.

- **Parameters:**
  - `token` (`Token<T>`): Target branded token.
  - `constructor` (`ClassConstructor<T>`): TypeScript class constructor.
  - `options?` (`DefineClassProviderOptions<T>`):
    - `scope?` (`"singleton" | "transient" | "request"`): Lifecycle scope. Default: `"singleton"`.
    - `inject?` (`readonly Token[]`): Explicit constructor tokens (if not using `static readonly inject`).
    - `final?` (`boolean`): If true, prevents test overriding.
    - `initialize?` (`(instance: T) => Promise<void> | void`): Startup hook.
    - `dispose?` (`(instance: T) => Promise<void> | void`): Shutdown cleanup hook.
- **Returns:** `ClassProvider<T>`
- **Example:**
```typescript
export class UserService {
  static readonly inject = [USER_REPO_TOKEN] as const;
  constructor(private repo: UserRepository) {}
}

export const userServiceProvider = defineClassProvider(
  USER_SERVICE_TOKEN,
  UserService,
  { scope: "singleton" }
);
```

### 1.4. `defineValueProvider<T>(token, value, options?)`
Registers a static value, constant, or pre-constructed client instance.

- **Parameters:**
  - `token` (`Token<T>`): Target branded token.
  - `value` (`T`): The static value to provide.
  - `options?` (`DefineValueProviderOptions<T>`): Optional `final` and `dispose` hook.
- **Returns:** `ValueProvider<T>`

### 1.5. `defineFactoryProvider<T>(token, factory, options?)`
Registers a dynamic or asynchronous factory function.

- **Parameters:**
  - `token` (`Token<T>`): Target branded token.
  - `factory` (`(...args: any[]) => T | Promise<T>`): Factory function.
  - `options` (`DefineFactoryProviderOptions<T>`): Must specify `inject: [...]`.
- **Returns:** `FactoryProvider<T>`

### 1.6. `defineFeature<TContext>(definition)`
Defines an encapsulated domain feature module.

- **Parameters:**
  - `definition` (`FeatureDefinition<TContext>`):
    - `id` (`string`): Unique feature name.
    - `providers?` (`readonly ProviderDefinition[]`): Private feature providers.
    - `exports?` (`readonly Token[]`): Tokens accessible to external features.
    - `dependencies?` (`readonly FeatureDefinition[]`): Other features required.
    - `routes?` (`(r: any) => void`): Feature routing definitions.
    - `global?` (`boolean`): If true, exports are visible globally.
- **Returns:** `FeatureDefinition<TContext>`

### 1.7. `createConfigurationSnapshot<T>(definition, raw)`
Validates raw environment variables and freezes the configuration into an immutable snapshot.

- **Parameters:**
  - `definition` (`ConfigurationDefinition<T>`): Schema function and `secretPaths`.
  - `raw` (`unknown`): Raw environment dictionary (e.g., `process.env`).
- **Returns:** `Promise<ConfigurationSnapshot<T>>`
- **Methods on `ConfigurationSnapshot<T>`:**
  - `get<TVal>(path: readonly (string | number)[]): TVal`: Retrieves nested value.
  - `toRedactedJSON(): Record<string, unknown>`: Returns config with secrets masked as `"[REDACTED]"`.
  - `clone(): T`: Returns a deep copy of the raw configuration data.

---

## 2. `@rovixjs/http`

Transport-neutral HTTP primitives, streaming request body parsers, response helpers, and RFC 7807 Problem Details errors.

### 2.1. Response Builders
- `jsonResponse(data: unknown, init?: HttpResponseInit | number): HttpResponse`
- `textResponse(data: string, init?: HttpResponseInit | number): HttpResponse`
- `htmlResponse(data: string, init?: HttpResponseInit | number): HttpResponse`
- `emptyResponse(init?: HttpResponseInit | number): HttpResponse` (Default status: 204)
- `redirectResponse(location: string, init?: HttpResponseInit | number): HttpResponse` (Default status: 302)

### 2.2. Request Body Parsers
- `parseJsonBody<T>(req: HttpRequest, options?: BodyLimitOptions): Promise<T>`
  - Streaming JSON parser with WeakMap single-consumption promise caching and prototype pollution defense. Default limit: 1 MB.
- `parseTextBody(req: HttpRequest, options?: BodyLimitOptions): Promise<string>`
  - Charset-aware text parser (`utf-8`, `latin1`, `utf-16le`). Default limit: 1 MB.
- `parseUrlEncodedBody<T>(req: HttpRequest, options?: BodyLimitOptions): Promise<T>`
  - Decodes URL-encoded forms with space handling (`+` and `%20`) and array keys. Default limit: 1 MB.
- `parseMultipartBody(req: HttpRequest, options?: MultipartOptions): Promise<MultipartPayload>`
  - RFC 2046 multipart parser extracting text fields and file buffers with path traversal sanitization. Default limit: 10 MB.

### 2.3. Pipeline Middleware Composer
- `composeMiddleware<TContext, TResult>(middlewares: readonly HttpMiddleware[]): ComposedMiddleware`
  - Assembles array of onion-style middlewares. Throws `MiddlewareContinuationError` on duplicate `next()` invocations.

### 2.4. Standard RFC 7807 Error Classes
All errors inherit from `HttpError` and serialize automatically into `application/problem+json`:
- `BadRequestError(detail?: string)` -> Status 400 (`ROVIX_BAD_REQUEST`)
- `UnauthorizedError(detail?: string)` -> Status 401 (`ROVIX_UNAUTHORIZED`)
- `ForbiddenError(detail?: string)` -> Status 403 (`ROVIX_FORBIDDEN`)
- `NotFoundError(detail?: string)` -> Status 404 (`ROVIX_NOT_FOUND`)
- `MethodNotAllowedError(detail?: string)` -> Status 405 (`ROVIX_METHOD_NOT_ALLOWED`)
- `ConflictError(detail?: string)` -> Status 409 (`ROVIX_CONFLICT`)
- `PayloadTooLargeError(detail?: string)` -> Status 413 (`ROVIX_BODY_TOO_LARGE`)
- `UnsupportedMediaTypeError(detail?: string)` -> Status 415 (`ROVIX_UNSUPPORTED_MEDIA_TYPE`)
- `TooManyRequestsError(detail?: string)` -> Status 429 (`ROVIX_TOO_MANY_REQUESTS`)
- `InternalServerError(detail?: string)` -> Status 500 (`ROVIX_INTERNAL_ERROR`)

---

## 3. `@rovixjs/router`

Dual radix-tree routing engine providing sub-microsecond route dispatch, route grouping, and controller action mapping.

### 3.1. `createRouter<TRequest>(configure?, options?)`
Creates a new radix router instance.

- **Parameters:**
  - `configure?` (`(r: RouteRegistry<TRequest>) => void`): Optional registration callback.
  - `options?` (`RouterOptions<TRequest>`): Custom `onNotFound` or `onMethodNotAllowed` handlers.
- **Returns:** `HttpRouter<TRequest>`
- **Registry Methods (`r`):**
  - `r.get(path, handler, options?)`
  - `r.post(path, handler, options?)`
  - `r.put(path, handler, options?)`
  - `r.delete(path, handler, options?)`
  - `r.patch(path, handler, options?)`
  - `r.options(path, handler, options?)`
  - `r.head(path, handler, options?)`
  - `r.group(options, callback)`: Creates route prefix and scoped middleware boundary.
  - `r.registerController(controllerDef)`: Registers declarative controller actions.

### 3.2. `defineController<TRequest>(options)`
Declaratively defines a controller class and its action route mapping.

- **Parameters:**
  - `options` (`ControllerOptions<TRequest>`):
    - `prefix` (`string`): Base path prefix (e.g. `"/api/users"`).
    - `actions` (`ControllerActionMap`): Map of action names to `{ method, path, handler }`.
- **Returns:** `ControllerDefinition<TRequest>`

---

## 4. `@rovixjs/node`

Node.js server adapter binding native `node:http` servers to the RovixJS pipeline.

### 4.1. `createApplication<T>(options)` (Alias: `createNodeHttpApplication`)
The primary application factory combining Core DI, Radix Router, and Node HTTP server.

- **Parameters:**
  - `options` (`NodeHttpApplicationOptions<T>`):
    - `server?` (`NodeHttpServerOptions`): Port, host, backlog, timeouts.
    - `router?` (`HttpRouter`): Radix router instance.
    - `features?` (`readonly FeatureDefinition[]`): Domain features.
    - `configuration?` (`ConfigurationSnapshot<T>`): Frozen configuration.
- **Returns:** `NodeHttpApplication<T>`:
  - `initialize(): Promise<void>`
  - `start(): Promise<HttpServerAddress>`: Returns `{ host, port, family }`.
  - `shutdown(): Promise<void>`: Gracefully drains connections and shuts down.
  - `state`: Current `ApplicationState`.
  - `container`: DI container instance.

---

## 5. `@rovixjs/validation`

Vendor-neutral validation middleware implementing the Standard Schema v1 specification.

### 5.1. Functions
- `validateStandardSchema<T>(schema: StandardSchemaV1<T>, input: unknown): Promise<T>`
  - Directly validates any Standard Schema v1 compliant object (Zod, Valibot, ArkType).
- `validateBody<T>(schema: StandardSchemaV1<T>): RouteMiddleware`
  - Middleware that parses and validates request body; attaches result to `ctx.validatedBody`.
- `validateQuery<T>(schema: StandardSchemaV1<T>): RouteMiddleware`
  - Validates search params; attaches result to `ctx.validatedQuery`.
- `validateParams<T>(schema: StandardSchemaV1<T>): RouteMiddleware`
  - Validates path params (`:id`); attaches result to `ctx.validatedParams`.
- `ValidationError`: Error class throwing HTTP 400 Problem Details with formatted `issues: [{ path, message }]`.

---

## 6. `@rovixjs/security`

Defense-in-depth protection against web and network vulnerabilities.

### 6.1. Functions
- `securityPreset(options?: SecurityPresetOptions): RouteMiddleware`
  - All-in-one middleware combining security headers, CSP nonces, CORS, CSRF, and rate limiting.
- `securityHeaders(options?: SecurityHeadersOptions): RouteMiddleware`
  - Sets HSTS, X-Content-Type-Options: nosniff, X-Frame-Options: DENY, Referrer-Policy.
- `cors(options?: CorsOptions): RouteMiddleware`
  - Manages Access-Control-* headers and handles `OPTIONS` preflight requests.
- `csrf(options?: CsrfOptions): RouteMiddleware`
  - Double-submit cookie CSRF defense using `crypto.timingSafeEqual`.
- `rateLimit(options: RateLimitOptions): RouteMiddleware`
  - High-precision sliding window rate limiter emitting `RateLimit-*` headers and HTTP 429.
- `createCidrMatcher(cidrs: readonly string[]): (ip: string) => boolean`
  - Pre-compiles IPv4/IPv6 CIDR subnets into high-speed IP validator for reverse proxy trust.

---

## 7. `@rovixjs/database`

Database connection registry, health check protocol, and credential redaction.

### 7.1. Functions
- `createDatabaseRegistry(): DatabaseRegistry`
  - Creates central registry tracking named database connections and multi-pool shutdowns.
- `createDatabaseHealthCheck(adapter: DatabaseConnectionAdapter): DatabaseHealthCheck`
  - Executes ping queries returning status (`healthy`, `degraded`, `unhealthy`) and latency (ms).
- `redactDatabaseUrl(url: string): string`
  - Masks passwords in database connection strings (`postgresql://user:[REDACTED]@host/db`).
- `redactDatabaseError(error: Error): Error`
  - Sanitizes SQL credentials and sensitive query text from error messages.

---

## 8. `@rovixjs/db-drizzle`

Official Drizzle ORM adapter supporting PostgreSQL, MySQL, and SQLite.

### 8.1. APIs
- `createDrizzleAdapter(options: DrizzleAdapterOptions): DatabaseConnectionAdapter`
- `createDrizzleFeature(options: DrizzleFeatureOptions): FeatureDefinition`
- `getDrizzleToken(name?: string): Token<any>`: Returns DI token for constructor injection of typed database client.

---

## 9. `@rovixjs/db-prisma`

Official Prisma ORM adapter.

### 8.2. APIs
- `createPrismaAdapter(options: PrismaAdapterOptions): DatabaseConnectionAdapter`
- `createPrismaFeature(options: PrismaFeatureOptions): FeatureDefinition`
- `getPrismaToken(name?: string): Token<PrismaClient>`: Returns DI token for constructor injection of `PrismaClient`.

---

## 10. `@rovixjs/db-mongoose`

Official Mongoose ODM MongoDB adapter.

### 8.3. APIs
- `createMongooseAdapter(options: MongooseAdapterOptions): DatabaseConnectionAdapter`
- `createMongooseFeature(options: MongooseFeatureOptions): FeatureDefinition`
- `registerMongooseModel(modelDef: MongooseModelDefinition): void`: Registers Mongoose model with overwrite prevention.
- `getMongooseToken(name?: string): Token<mongoose.Connection>`: Returns DI token for Mongoose connection.

---

## 11. `@rovixjs/observability`

Distributed tracing (W3C Trace Context, OpenTelemetry-compatible spans) and Prometheus metrics exposition.

### 11.1. Core Observability Features & Middleware
- `createObservabilityFeature(options?: ObservabilityFeatureOptions): FeatureDefinition`  
  Configures global observability, registering `TRACER_TOKEN`, `METRICS_TOKEN`, and `OBSERVABILITY_TOKEN` in the dependency injection container with graceful teardown.
- `createObservabilityManager(options?: ObservabilityOptions): ObservabilityManager`  
  Initializes an isolated telemetry manager encapsulating a `Tracer` and `MetricsRegistry`.
- `observability(options?: ObservabilityOptions): HttpMiddleware`  
  Global HTTP middleware that extracts incoming W3C `traceparent` headers, creates request-scoped spans, records throughput and latency metrics, and sanitizes sensitive headers and query parameters.
- `attachObservability(app: ApplicationWithUse, options?: ObservabilityOptions): ObservabilityManager`  
  Attaches telemetry middleware and lifecycle hooks to an application instance.

### 11.2. Metrics Registry & Metric Types
- `MetricsRegistry`: High-performance in-memory metrics registry.
  - `constructor(options?: MetricsRegistryOptions)`: Accepts `maxCardinality` (default: 1000) and `exporters`.
  - `createCounter(name: string, options?: MetricOptions): Counter`: Creates or retrieves a monotonically increasing counter. `options` accepts `description` and `unit`.
  - `createGauge(name: string, options?: MetricOptions): Gauge`: Creates or retrieves an up/down gauge.
  - `createHistogram(name: string, options?: HistogramOptions): Histogram`: Creates or retrieves a duration/size histogram. `options` accepts `boundaries` array.
  - `getMetrics(): readonly MetricSnapshot[]`: Returns deep frozen snapshots of all registered metrics.
  - `flush(): Promise<void>`: Dispatches current snapshots to registered exporters.
  - `reset(): void`: Resets all internal metric values.
  - `shutdown(): Promise<void>`: Flushes pending snapshots and closes exporters.
- `Counter`:
  - `add(value: number, attributes?: MetricAttributes): void`: Increments counter (throws if `value < 0`).
- `Gauge` (`UpDownCounter`):
  - `set(value: number, attributes?: MetricAttributes): void`: Sets gauge to an absolute value.
  - `add(value: number, attributes?: MetricAttributes): void`: Adds or subtracts from the current value.
- `Histogram`:
  - `record(value: number, attributes?: MetricAttributes): void`: Records an observation into statistical boundary buckets.
- `createPrometheusMetricsHandler(registry: MetricsRegistry): () => HttpResponse`: HTTP route handler serving Prometheus Text Exposition (v0.0.4) format on `/metrics`.
- `formatPrometheus(registryOrSnapshots: MetricsRegistry | readonly MetricSnapshot[]): string`: Serializes metrics to Prometheus text representation.

### 11.3. Distributed Tracing & Spans
- `Tracer`:
  - `constructor(name: string, version?: string, options?: TracerOptions)`: Creates a named instrumentation tracer.
  - `startSpan(name: string, options?: SpanOptions, parentContext?: TraceContext): Span`: Starts an active tracing span.
- `Span`:
  - `updateName(name: string): this`: Renames active span.
  - `setAttribute(key: string, value: SpanAttributeValue): this`: Sets a typed span attribute.
  - `setAttributes(attributes: Record<string, SpanAttributeValue>): this`: Batch sets span attributes.
  - `setStatus(status: SpanStatus): this`: Sets span outcome using `SpanStatusCode`.
  - `recordException(exception: unknown, time?: number): this`: Records error details on span.
  - `addEvent(name: string, attributes?: Record<string, unknown>, time?: number): this`: Appends a timed span milestone.
  - `end(endTime?: number): void`: Finalizes span duration and flushes to registered processors.
  - `isRecording(): boolean`: Returns whether the span is actively recording data.

### 11.4. Constants, Enums & DI Tokens
- `SpanStatusCode`: Object constant representing span completion status.
  - `SpanStatusCode.UNSET` = `0`
  - `SpanStatusCode.OK` = `1`
  - `SpanStatusCode.ERROR` = `2`
- `SpanKind`: Object constant indicating span transport perspective.
  - `SpanKind.INTERNAL` = `0`
  - `SpanKind.SERVER` = `1`
  - `SpanKind.CLIENT` = `2`
  - `SpanKind.PRODUCER` = `3`
  - `SpanKind.CONSUMER` = `4`
- `SamplingDecision`:
  - `SamplingDecision.NOT_RECORD` = `0`
  - `SamplingDecision.RECORD_ONLY` = `1`
  - `SamplingDecision.RECORD_AND_SAMPLE` = `2`
- `TRACER_TOKEN`: `Token<Tracer>` — DI injection token for service constructor tracing.
- `METRICS_TOKEN`: `Token<MetricsRegistry>` — DI injection token for metrics registry.
- `OBSERVABILITY_TOKEN`: `Token<ObservabilityManager>` — DI injection token for observability manager.

### 11.5. W3C Trace Context Utilities
- `parseTraceParent(header: string): TraceContext | undefined`: Parses standard `traceparent` string into a structured `TraceContext`.
- `serializeTraceParent(context: TraceContext): string`: Serializes a `TraceContext` into a standard 4-part W3C header value.
- `parseTraceState(header: string): string | undefined`: Validates and sanitizes W3C `tracestate`.
- `createRootTraceContext(): TraceContext`: Generates a fresh root trace context with random 16-byte `traceId` and 8-byte `spanId`.

---

## 12. `@rovixjs/logger-pino`

Structured JSON logging with request correlation IDs.

### 12.1. APIs
- `createLoggingFeature(options?: PinoLoggerOptions): FeatureDefinition`
- `createLogger(options?: PinoLoggerOptions): PinoLogger`
- `LOGGER_TOKEN`: DI token for global structured logger.
- `REQUEST_LOGGER_TOKEN`: DI token for request-scoped child logger tagged with `requestId`.
