# API Reference — Logging & Observability

- **Section:** 15 — API Reference
- **Verified Scope:** `@rovixjs-internal/*` `0.0.0` (Private pre-release) · **AST Exports:** 119
- **Companion Guide:** [Observability & Logging](../observability/OBSERVABILITY_METRICS.md) · [All Packages Portal](./API_REFERENCE.md)

Complete AST-verified API reference for @rovixjs-internal/logger-pino and @rovixjs-internal/observability: redacting Pino structured logging, OpenTelemetry-compatible tracing, W3C traceparent, metrics, and Prometheus exposition.

---

## Packages Covered

| Package | AST Exports | Status | Role |
| --- | ---: | --- | --- |
| `@rovixjs-internal/logger-pino` | 29 | Implemented | Structured Pino logger wrapper, secret key redaction, serializers, and requestLogger middleware. |
| `@rovixjs-internal/observability` | 90 | Implemented | Tracer, W3C propagation, samplers, MetricsRegistry, cardinality capping, and Prometheus handler. |

---

## `@rovixjs-internal/logger-pino`

Structured Pino logger wrapper, secret key redaction, serializers, and requestLogger middleware. Total AST-verified exports: **29**.

| Symbol | Kind | Summary |
| --- | --- | --- |
| `ChildLoggerOptions` | `interface` | Exported interface from `@rovixjs-internal/logger-pino`. |
| `createErrorSerializer` | `function` | Exported function from `@rovixjs-internal/logger-pino`. |
| `createLogger` | `function` | Exported function from `@rovixjs-internal/logger-pino`. |
| `createLoggingFeature` | `function` | Exported function from `@rovixjs-internal/logger-pino`. |
| `DEFAULT_CENSOR` | `const` | Exported const from `@rovixjs-internal/logger-pino`. |
| `DEFAULT_REDACT_PATHS` | `const` | Exported const from `@rovixjs-internal/logger-pino`. |
| `frameworkErrorSerializer` | `const` | Exported const from `@rovixjs-internal/logger-pino`. |
| `getLoggerToken` | `function` | Exported function from `@rovixjs-internal/logger-pino`. |
| `getRequestLogger` | `function` | Exported function from `@rovixjs-internal/logger-pino`. |
| `hasRequestLogger` | `function` | Exported function from `@rovixjs-internal/logger-pino`. |
| `LogBindings` | `type` | Exported type from `@rovixjs-internal/logger-pino`. |
| `LogFn` | `interface` | Exported interface from `@rovixjs-internal/logger-pino`. |
| `Logger` | `interface` | Exported interface from `@rovixjs-internal/logger-pino`. |
| `LOGGER_TOKEN` | `const` | Exported const from `@rovixjs-internal/logger-pino`. |
| `LoggerOptions` | `interface` | Exported interface from `@rovixjs-internal/logger-pino`. |
| `LoggingFeatureOptions` | `interface` | Exported interface from `@rovixjs-internal/logger-pino`. |
| `LogLevel` | `type` | Exported type from `@rovixjs-internal/logger-pino`. |
| `LogSerializer` | `type` | Exported type from `@rovixjs-internal/logger-pino`. |
| `PrettyOptions` | `interface` | Exported interface from `@rovixjs-internal/logger-pino`. |
| `RedactionOptions` | `interface` | Exported interface from `@rovixjs-internal/logger-pino`. |
| `redactSecrets` | `function` | Exported function from `@rovixjs-internal/logger-pino`. |
| `REQUEST_LOGGER_TOKEN` | `const` | Exported const from `@rovixjs-internal/logger-pino`. |
| `requestLogger` | `function` | Exported function from `@rovixjs-internal/logger-pino`. |
| `RequestLoggerOptions` | `interface` | Exported interface from `@rovixjs-internal/logger-pino`. |
| `requestSerializer` | `function` | Exported function from `@rovixjs-internal/logger-pino`. |
| `ResolvedRedaction` | `interface` | Exported interface from `@rovixjs-internal/logger-pino`. |
| `resolveRedaction` | `function` | Exported function from `@rovixjs-internal/logger-pino`. |
| `responseSerializer` | `function` | Exported function from `@rovixjs-internal/logger-pino`. |
| `setRequestLogger` | `function` | Exported function from `@rovixjs-internal/logger-pino`. |

### `ChildLoggerOptions`

- **Package:** `@rovixjs-internal/logger-pino` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface ChildLoggerOptions {
    readonly level?: LogLevel | undefined;
    readonly redact?: readonly string[] | RedactionOptions | undefined;
    readonly serializers?: Readonly<Record<string, LogSerializer>> | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `level` | Optional | `LogLevel \| undefined` |
| `redact` | Optional | `readonly string[] \| RedactionOptions \| undefined` |
| `serializers` | Optional | `Readonly<Record<string, LogSerializer>> \| undefined` |

### `createErrorSerializer`

- **Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createErrorSerializer(): (err: unknown) => Record<string, unknown>;
```

### `createLogger`

- **Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createLogger(options?: LoggerOptions): Logger;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Optional | `LoggerOptions` |

### `createLoggingFeature`

- **Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createLoggingFeature(options?: LoggingFeatureOptions): FeatureDefinition;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Optional | `LoggingFeatureOptions` |

### `DEFAULT_CENSOR`

- **Package:** `@rovixjs-internal/logger-pino` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const DEFAULT_CENSOR = "[REDACTED]";
```

### `DEFAULT_REDACT_PATHS`

- **Package:** `@rovixjs-internal/logger-pino` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const DEFAULT_REDACT_PATHS: readonly string[];
```

### `frameworkErrorSerializer`

- **Package:** `@rovixjs-internal/logger-pino` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const frameworkErrorSerializer: (err: unknown) => Record<string, unknown>;
```

### `getLoggerToken`

- **Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function getLoggerToken(name?: string): Token<Logger>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `name` | Optional | `string` |

### `getRequestLogger`

- **Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function getRequestLogger(context: object): Logger;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `context` | Required | `object` |

### `hasRequestLogger`

- **Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function hasRequestLogger(context: object): boolean;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `context` | Required | `object` |

### `LogBindings`

- **Package:** `@rovixjs-internal/logger-pino` · **Kind:** `type` · **Status:** Implemented

```ts
export type LogBindings = Readonly<Record<string, unknown>>;
```

### `LogFn`

- **Package:** `@rovixjs-internal/logger-pino` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface LogFn {
    (message: string, ...args: readonly unknown[]): void;
    (object: Record<string, unknown> | object, message?: string, ...args: readonly unknown[]): void;
}
```

### `Logger`

- **Package:** `@rovixjs-internal/logger-pino` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface Logger {
    readonly level: LogLevel;
    readonly raw: unknown;
    trace: LogFn;
    debug: LogFn;
    info: LogFn;
    warn: LogFn;
    error: LogFn;
    fatal: LogFn;
    child(bindings: LogBindings, options?: ChildLoggerOptions): Logger;
    flush(): Promise<void>;
    asCoreLogger(): CoreLogger;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `level` | Required | `LogLevel` |
| `raw` | Required | `unknown` |
| `trace` | Required | `LogFn` |
| `debug` | Required | `LogFn` |
| `info` | Required | `LogFn` |
| `warn` | Required | `LogFn` |
| `error` | Required | `LogFn` |
| `fatal` | Required | `LogFn` |
| `child` | Required | `Logger` |
| `flush` | Required | `Promise<void>` |
| `asCoreLogger` | Required | `CoreLogger` |

### `LOGGER_TOKEN`

- **Package:** `@rovixjs-internal/logger-pino` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const LOGGER_TOKEN: Token<Logger>;
```

### `LoggerOptions`

- **Package:** `@rovixjs-internal/logger-pino` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface LoggerOptions {
    readonly base?: LogBindings | null | undefined;
    readonly destination?: unknown;
    readonly enabled?: boolean | undefined;
    readonly formatters?: Readonly<Record<string, unknown>> | undefined;
    readonly level?: LogLevel | undefined;
    readonly messageKey?: string | undefined;
    readonly name?: string | undefined;
    readonly pinoInstance?: unknown;
    readonly pretty?: boolean | PrettyOptions | undefined;
    readonly redact?: readonly string[] | RedactionOptions | undefined;
    readonly serializers?: Readonly<Record<string, LogSerializer>> | undefined;
    readonly timestamp?: boolean | (() => string) | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `base` | Optional | `LogBindings \| null \| undefined` |
| `destination` | Optional | `unknown` |
| `enabled` | Optional | `boolean \| undefined` |
| `formatters` | Optional | `Readonly<Record<string, unknown>> \| undefined` |
| `level` | Optional | `LogLevel \| undefined` |
| `messageKey` | Optional | `string \| undefined` |
| `name` | Optional | `string \| undefined` |
| `pinoInstance` | Optional | `unknown` |
| `pretty` | Optional | `boolean \| PrettyOptions \| undefined` |
| `redact` | Optional | `readonly string[] \| RedactionOptions \| undefined` |
| `serializers` | Optional | `Readonly<Record<string, LogSerializer>> \| undefined` |
| `timestamp` | Optional | `boolean \| (() => string) \| undefined` |

### `LoggingFeatureOptions`

- **Package:** `@rovixjs-internal/logger-pino` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface LoggingFeatureOptions {
    readonly global?: boolean | undefined;
    readonly logger?: Logger | undefined;
    readonly name?: string | undefined;
    readonly options?: LoggerOptions | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `global` | Optional | `boolean \| undefined` |
| `logger` | Optional | `Logger \| undefined` |
| `name` | Optional | `string \| undefined` |
| `options` | Optional | `LoggerOptions \| undefined` |

### `LogLevel`

- **Package:** `@rovixjs-internal/logger-pino` · **Kind:** `type` · **Status:** Implemented

```ts
export type LogLevel = "trace" | "debug" | "info" | "warn" | "error" | "fatal" | "silent";
```

### `LogSerializer`

- **Package:** `@rovixjs-internal/logger-pino` · **Kind:** `type` · **Status:** Implemented

```ts
export type LogSerializer = (value: unknown) => unknown;
```

### `PrettyOptions`

- **Package:** `@rovixjs-internal/logger-pino` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface PrettyOptions {
    readonly colorize?: boolean | undefined;
    readonly errorLikeObjectKeys?: readonly string[] | undefined;
    readonly hideObject?: boolean | undefined;
    readonly ignore?: string | undefined;
    readonly minimumLevel?: LogLevel | undefined;
    readonly singleLine?: boolean | undefined;
    readonly sync?: boolean | undefined;
    readonly translateTime?: boolean | string | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `colorize` | Optional | `boolean \| undefined` |
| `errorLikeObjectKeys` | Optional | `readonly string[] \| undefined` |
| `hideObject` | Optional | `boolean \| undefined` |
| `ignore` | Optional | `string \| undefined` |
| `minimumLevel` | Optional | `LogLevel \| undefined` |
| `singleLine` | Optional | `boolean \| undefined` |
| `sync` | Optional | `boolean \| undefined` |
| `translateTime` | Optional | `boolean \| string \| undefined` |

### `RedactionOptions`

- **Package:** `@rovixjs-internal/logger-pino` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface RedactionOptions {
    readonly censor?: string | ((value: unknown, path: readonly string[]) => unknown) | undefined;
    readonly paths?: readonly string[] | undefined;
    readonly remove?: boolean | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `censor` | Optional | `string \| ((value: unknown, path: readonly string[]) => unknown) \| undefined` |
| `paths` | Optional | `readonly string[] \| undefined` |
| `remove` | Optional | `boolean \| undefined` |

### `redactSecrets`

- **Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function redactSecrets(text: string): string;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `text` | Required | `string` |

### `REQUEST_LOGGER_TOKEN`

- **Package:** `@rovixjs-internal/logger-pino` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const REQUEST_LOGGER_TOKEN: Token<Logger>;
```

### `requestLogger`

- **Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function requestLogger<TContext extends {
    readonly request: HttpRequest;
} = {
    readonly request: HttpRequest;
}>(options?: RequestLoggerOptions): HttpMiddleware<TContext>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Optional | `RequestLoggerOptions` |

### `RequestLoggerOptions`

- **Package:** `@rovixjs-internal/logger-pino` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface RequestLoggerOptions {
    readonly customErrorMessage?: ((context: unknown, error: unknown, durationMs: number) => string) | undefined;
    readonly customLogLevel?: ((context: unknown, durationMs: number, error?: unknown) => LogLevel) | undefined;
    readonly customProps?: ((context: unknown, error?: unknown) => Record<string, unknown>) | undefined;
    readonly customSuccessMessage?: ((context: unknown, durationMs: number) => string) | undefined;
    readonly generateRequestId?: ((request: HttpRequest) => string) | undefined;
    readonly headerName?: string | undefined;
    readonly includeResponseHeaders?: boolean | undefined;
    readonly logger?: Logger | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `customErrorMessage` | Optional | `((context: unknown, error: unknown, durationMs: number) => string) \| undefined` |
| `customLogLevel` | Optional | `((context: unknown, durationMs: number, error?: unknown) => LogLevel) \| undefined` |
| `customProps` | Optional | `((context: unknown, error?: unknown) => Record<string, unknown>) \| undefined` |
| `customSuccessMessage` | Optional | `((context: unknown, durationMs: number) => string) \| undefined` |
| `generateRequestId` | Optional | `((request: HttpRequest) => string) \| undefined` |
| `headerName` | Optional | `string \| undefined` |
| `includeResponseHeaders` | Optional | `boolean \| undefined` |
| `logger` | Optional | `Logger \| undefined` |

### `requestSerializer`

- **Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function requestSerializer(req: unknown): Record<string, unknown>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `req` | Required | `unknown` |

### `ResolvedRedaction`

- **Package:** `@rovixjs-internal/logger-pino` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface ResolvedRedaction {
    readonly censor: string | ((value: unknown, path: readonly string[]) => unknown);
    readonly paths: readonly string[];
    readonly remove: boolean;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `censor` | Required | `string \| ((value: unknown, path: readonly string[]) => unknown)` |
| `paths` | Required | `readonly string[]` |
| `remove` | Required | `boolean` |

### `resolveRedaction`

- **Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function resolveRedaction(redact?: readonly string[] | RedactionOptions): ResolvedRedaction;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `redact` | Optional | `readonly string[] \| RedactionOptions` |

### `responseSerializer`

- **Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function responseSerializer(res: unknown): Record<string, unknown>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `res` | Required | `unknown` |

### `setRequestLogger`

- **Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function setRequestLogger(context: object, logger: Logger): void;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `context` | Required | `object` |
| `logger` | Required | `Logger` |

---

## `@rovixjs-internal/observability`

Tracer, W3C propagation, samplers, MetricsRegistry, cardinality capping, and Prometheus handler. Total AST-verified exports: **90**.

| Symbol | Kind | Summary |
| --- | --- | --- |
| `ALWAYS_OFF` | `const` | Exported const from `@rovixjs-internal/observability`. |
| `ALWAYS_ON` | `const` | Exported const from `@rovixjs-internal/observability`. |
| `AlwaysOffSampler` | `class` | Sampler that never samples any trace or span. |
| `AlwaysOnSampler` | `class` | Sampler that always samples every trace and span. |
| `ApplicationWithUse` | `interface` | Exported interface from `@rovixjs-internal/observability`. |
| `attachObservability` | `function` | Attaches observability to an application via its .use() method. |
| `BatchSpanProcessor` | `class` | Batch span processor that buffers completed spans and flushes them in batches. |
| `BatchSpanProcessorOptions` | `interface` | Exported interface from `@rovixjs-internal/observability`. |
| `ConsoleMetricExporter` | `class` | Console metric exporter for local development. |
| `ConsoleSpanExporter` | `class` | Console span exporter for local development. |
| `Counter` | `interface` | Exported interface from `@rovixjs-internal/observability`. |
| `CounterValueSnapshot` | `interface` | Exported interface from `@rovixjs-internal/observability`. |
| `createObservabilityFeature` | `function` | Exported function from `@rovixjs-internal/observability`. |
| `createObservabilityManager` | `function` | Exported function from `@rovixjs-internal/observability`. |
| `createPrometheusMetricsHandler` | `function` | Creates an HTTP route handler that exposes metrics in Prometheus text format. |
| `createRootTraceContext` | `function` | Creates a fresh root TraceContext. |
| `DEFAULT_REDACT_HEADERS` | `const` | Exported const from `@rovixjs-internal/observability`. |
| `DEFAULT_REDACT_QUERY_KEYS` | `const` | Exported const from `@rovixjs-internal/observability`. |
| `disableAsyncLocalStorage` | `function` | Exported function from `@rovixjs-internal/observability`. |
| `enableAsyncLocalStorage` | `function` | Opt-in AsyncLocalStorage configuration. |
| `formatPrometheus` | `function` | Formats metrics in the standard Prometheus text exposition format (version 0.0.4). |
| `Gauge` | `type` | Exported type from `@rovixjs-internal/observability`. |
| `generateSpanId` | `function` | Generates a valid 8-byte (16 hex characters) span ID. |
| `generateTraceId` | `function` | Generates a valid 16-byte (32 hex characters) trace ID. |
| `getActiveSpan` | `function` | Exported function from `@rovixjs-internal/observability`. |
| `getCurrentSpan` | `function` | Exported function from `@rovixjs-internal/observability`. |
| `getCurrentTraceContext` | `function` | Exported function from `@rovixjs-internal/observability`. |
| `getMetricsRegistry` | `function` | Exported function from `@rovixjs-internal/observability`. |
| `getTraceContext` | `function` | Exported function from `@rovixjs-internal/observability`. |
| `hasActiveSpan` | `function` | Exported function from `@rovixjs-internal/observability`. |
| `Histogram` | `interface` | Exported interface from `@rovixjs-internal/observability`. |
| `HistogramBucketSnapshot` | `interface` | Exported interface from `@rovixjs-internal/observability`. |
| `HistogramOptions` | `interface` | Exported interface from `@rovixjs-internal/observability`. |
| `HistogramValueSnapshot` | `interface` | Exported interface from `@rovixjs-internal/observability`. |
| `InMemoryMetricExporter` | `class` | In-memory metric exporter for testing. |
| `InMemorySpanExporter` | `class` | In-memory span exporter for testing and diagnostics. |
| `isAsyncLocalStorageEnabled` | `function` | Exported function from `@rovixjs-internal/observability`. |
| `isValidSpanId` | `function` | Validates a span ID. |
| `isValidTraceId` | `function` | Validates a trace ID. |
| `MetricAttributes` | `type` | Exported type from `@rovixjs-internal/observability`. |
| `MetricAttributeValue` | `type` | Exported type from `@rovixjs-internal/observability`. |
| `MetricExporter` | `interface` | Exported interface from `@rovixjs-internal/observability`. |
| `MetricOptions` | `interface` | Exported interface from `@rovixjs-internal/observability`. |
| `METRICS_TOKEN` | `const` | Exported const from `@rovixjs-internal/observability`. |
| `MetricSnapshot` | `interface` | Exported interface from `@rovixjs-internal/observability`. |
| `MetricsRegistry` | `class` | Exported class from `@rovixjs-internal/observability`. |
| `MetricsRegistryOptions` | `interface` | Exported interface from `@rovixjs-internal/observability`. |
| `MetricType` | `type` | Exported type from `@rovixjs-internal/observability`. |
| `observability` | `function` | Observability middleware for RovixJS HTTP request lifecycle. |
| `OBSERVABILITY_TOKEN` | `const` | Exported const from `@rovixjs-internal/observability`. |
| `ObservabilityFeatureOptions` | `interface` | Exported interface from `@rovixjs-internal/observability`. |
| `ObservabilityManager` | `interface` | Exported interface from `@rovixjs-internal/observability`. |
| `ObservabilityOptions` | `interface` | Exported interface from `@rovixjs-internal/observability`. |
| `PARENT_BASED` | `const` | Exported const from `@rovixjs-internal/observability`. |
| `ParentBasedSampler` | `class` | Sampler that honors the parent's sampling decision if present, otherwise falls back to a root sampler (default: AlwaysOn). |
| `parseTraceParent` | `function` | Parses a W3C traceparent header value. Format: {version}-{traceId}-{parentSpanId}-{traceFlags} Returns undefined if invalid. |
| `parseTraceState` | `function` | Parses and sanitizes a W3C tracestate header value. |
| `ReadableSpan` | `interface` | Exported interface from `@rovixjs-internal/observability`. |
| `redactSecretsInString` | `function` | Redacts database URLs and bearer tokens in strings (e.g. error messages). |
| `runWithSpan` | `function` | Exported function from `@rovixjs-internal/observability`. |
| `Sampler` | `interface` | Exported interface from `@rovixjs-internal/observability`. |
| `SamplingDecision` | `const` | Exported const from `@rovixjs-internal/observability`. |
| `SamplingResult` | `interface` | Exported interface from `@rovixjs-internal/observability`. |
| `sanitizeHeaders` | `function` | Redacts sensitive headers from a header record. |
| `sanitizeQueryString` | `function` | Sanitizes and redacts sensitive query parameters from a URL query string. |
| `sanitizeUrl` | `function` | Sanitizes a URL path and query, redacting basic auth and sensitive query parameters. |
| `serializeTraceParent` | `function` | Serializes a TraceContext to a W3C traceparent header string. |
| `setActiveSpan` | `function` | Exported function from `@rovixjs-internal/observability`. |
| `setMetricsRegistry` | `function` | Exported function from `@rovixjs-internal/observability`. |
| `setTraceContext` | `function` | Exported function from `@rovixjs-internal/observability`. |
| `SimpleSpanProcessor` | `class` | Simple span processor that synchronously forwards completed spans to an exporter. |
| `Span` | `interface` | Exported interface from `@rovixjs-internal/observability`. |
| `SpanAttributes` | `type` | Exported type from `@rovixjs-internal/observability`. |
| `SpanAttributeValue` | `type` | Exported type from `@rovixjs-internal/observability`. |
| `SpanEvent` | `interface` | Exported interface from `@rovixjs-internal/observability`. |
| `SpanExporter` | `interface` | Exported interface from `@rovixjs-internal/observability`. |
| `SpanImpl` | `class` | Exported class from `@rovixjs-internal/observability`. |
| `SpanKind` | `const` | Exported const from `@rovixjs-internal/observability`. |
| `SpanOptions` | `interface` | Exported interface from `@rovixjs-internal/observability`. |
| `SpanProcessor` | `interface` | Exported interface from `@rovixjs-internal/observability`. |
| `SpanStatus` | `interface` | Exported interface from `@rovixjs-internal/observability`. |
| `SpanStatusCode` | `const` | Exported const from `@rovixjs-internal/observability`. |
| `TRACE_FLAGS_NONE` | `const` | Exported const from `@rovixjs-internal/observability`. |
| `TRACE_FLAGS_SAMPLED` | `const` | OpenTelemetry and W3C Trace Context compatible contracts and types. |
| `TraceContext` | `interface` | Exported interface from `@rovixjs-internal/observability`. |
| `TraceIdRatioBasedSampler` | `class` | Sampler that deterministically samples a fraction of traces based on traceId. |
| `Tracer` | `class` | Exported class from `@rovixjs-internal/observability`. |
| `TRACER_TOKEN` | `const` | Exported const from `@rovixjs-internal/observability`. |
| `TracerOptions` | `interface` | Exported interface from `@rovixjs-internal/observability`. |
| `UpDownCounter` | `interface` | Exported interface from `@rovixjs-internal/observability`. |

### `ALWAYS_OFF`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const ALWAYS_OFF: Readonly<AlwaysOffSampler>;
```

### `ALWAYS_ON`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const ALWAYS_ON: Readonly<AlwaysOnSampler>;
```

### `AlwaysOffSampler`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented
- **Description:** Sampler that never samples any trace or span.

```ts
export declare class AlwaysOffSampler implements Sampler {
    shouldSample(): SamplingResult;
}
```

### `AlwaysOnSampler`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented
- **Description:** Sampler that always samples every trace and span.

```ts
export declare class AlwaysOnSampler implements Sampler {
    shouldSample(): SamplingResult;
}
```

### `ApplicationWithUse`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface ApplicationWithUse<TContext = unknown> {
    use(...middleware: readonly HttpMiddleware<TContext>[]): unknown;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `use` | Required | `unknown` |

### `attachObservability`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented
- **Description:** Attaches observability to an application via its .use() method.

```ts
export declare function attachObservability<TContext extends {
    readonly request: HttpRequest;
} = {
    readonly request: HttpRequest;
}>(app: ApplicationWithUse<TContext>, options?: ObservabilityOptions): ObservabilityManager;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `app` | Required | `ApplicationWithUse<TContext>` |
| `options` | Optional | `ObservabilityOptions` |

### `BatchSpanProcessor`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented
- **Description:** Batch span processor that buffers completed spans and flushes them in batches.

```ts
export declare class BatchSpanProcessor implements SpanProcessor {
    #private;
    constructor(exporter: SpanExporter, options?: BatchSpanProcessorOptions);
    onStart(): void;
    onEnd(span: ReadableSpan): void;
    forceFlush(): Promise<void>;
    shutdown(): Promise<void>;
}
```

### `BatchSpanProcessorOptions`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface BatchSpanProcessorOptions {
    readonly maxQueueSize?: number | undefined;
    readonly scheduledDelayMillis?: number | undefined;
    readonly maxExportBatchSize?: number | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `maxQueueSize` | Optional | `number \| undefined` |
| `scheduledDelayMillis` | Optional | `number \| undefined` |
| `maxExportBatchSize` | Optional | `number \| undefined` |

### `ConsoleMetricExporter`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented
- **Description:** Console metric exporter for local development.

```ts
export declare class ConsoleMetricExporter implements MetricExporter {
    #private;
    export(metrics: readonly MetricSnapshot[]): void;
    shutdown(): void;
    forceFlush(): void;
}
```

### `ConsoleSpanExporter`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented
- **Description:** Console span exporter for local development.

```ts
export declare class ConsoleSpanExporter implements SpanExporter {
    #private;
    export(spans: readonly ReadableSpan[]): void;
    shutdown(): void;
    forceFlush(): void;
}
```

### `Counter`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface Counter {
    readonly name: string;
    readonly description?: string | undefined;
    readonly unit?: string | undefined;
    add(value: number, attributes?: MetricAttributes): void;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `name` | Required | `string` |
| `description` | Optional | `string \| undefined` |
| `unit` | Optional | `string \| undefined` |
| `add` | Required | `void` |

### `CounterValueSnapshot`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface CounterValueSnapshot {
    readonly attributes: MetricAttributes;
    readonly value: number;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `attributes` | Required | `MetricAttributes` |
| `value` | Required | `number` |

### `createObservabilityFeature`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createObservabilityFeature(options?: ObservabilityFeatureOptions): FeatureDefinition;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Optional | `ObservabilityFeatureOptions` |

### `createObservabilityManager`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createObservabilityManager(options?: ObservabilityOptions): ObservabilityManager;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Optional | `ObservabilityOptions` |

### `createPrometheusMetricsHandler`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented
- **Description:** Creates an HTTP route handler that exposes metrics in Prometheus text format.

```ts
export declare function createPrometheusMetricsHandler(registry: MetricsRegistry): () => HttpResponse;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `registry` | Required | `MetricsRegistry` |

### `createRootTraceContext`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented
- **Description:** Creates a fresh root TraceContext.

```ts
export declare function createRootTraceContext(sampled?: boolean): TraceContext;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `sampled` | Optional | `boolean` |

### `DEFAULT_REDACT_HEADERS`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const DEFAULT_REDACT_HEADERS: readonly string[];
```

### `DEFAULT_REDACT_QUERY_KEYS`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const DEFAULT_REDACT_QUERY_KEYS: readonly string[];
```

### `disableAsyncLocalStorage`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function disableAsyncLocalStorage(): void;
```

### `enableAsyncLocalStorage`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented
- **Description:** Opt-in AsyncLocalStorage configuration.

```ts
export declare function enableAsyncLocalStorage(): void;
```

### `formatPrometheus`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented
- **Description:** Formats metrics in the standard Prometheus text exposition format (version 0.0.4).

```ts
export declare function formatPrometheus(registryOrSnapshots: MetricsRegistry | readonly MetricSnapshot[]): string;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `registryOrSnapshots` | Required | `MetricsRegistry \| readonly MetricSnapshot[]` |

### `Gauge`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `type` · **Status:** Implemented

```ts
export type Gauge = UpDownCounter;
```

### `generateSpanId`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented
- **Description:** Generates a valid 8-byte (16 hex characters) span ID.

```ts
export declare function generateSpanId(): string;
```

### `generateTraceId`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented
- **Description:** Generates a valid 16-byte (32 hex characters) trace ID.

```ts
export declare function generateTraceId(): string;
```

### `getActiveSpan`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function getActiveSpan(target: object): Span | undefined;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `target` | Required | `object` |

### `getCurrentSpan`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function getCurrentSpan(): Span | undefined;
```

### `getCurrentTraceContext`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function getCurrentTraceContext(): TraceContext | undefined;
```

### `getMetricsRegistry`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function getMetricsRegistry(target: object): MetricsRegistry | undefined;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `target` | Required | `object` |

### `getTraceContext`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function getTraceContext(target: object): TraceContext | undefined;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `target` | Required | `object` |

### `hasActiveSpan`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function hasActiveSpan(target: object): boolean;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `target` | Required | `object` |

### `Histogram`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface Histogram {
    readonly name: string;
    readonly description?: string | undefined;
    readonly unit?: string | undefined;
    readonly boundaries: readonly number[];
    record(value: number, attributes?: MetricAttributes): void;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `name` | Required | `string` |
| `description` | Optional | `string \| undefined` |
| `unit` | Optional | `string \| undefined` |
| `boundaries` | Required | `readonly number[]` |
| `record` | Required | `void` |

### `HistogramBucketSnapshot`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface HistogramBucketSnapshot {
    readonly boundary: number;
    readonly count: number;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `boundary` | Required | `number` |
| `count` | Required | `number` |

### `HistogramOptions`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface HistogramOptions extends MetricOptions {
    readonly boundaries?: readonly number[] | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `boundaries` | Optional | `readonly number[] \| undefined` |

### `HistogramValueSnapshot`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface HistogramValueSnapshot {
    readonly attributes: MetricAttributes;
    readonly count: number;
    readonly sum: number;
    readonly min: number;
    readonly max: number;
    readonly buckets: readonly HistogramBucketSnapshot[];
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `attributes` | Required | `MetricAttributes` |
| `count` | Required | `number` |
| `sum` | Required | `number` |
| `min` | Required | `number` |
| `max` | Required | `number` |
| `buckets` | Required | `readonly HistogramBucketSnapshot[]` |

### `InMemoryMetricExporter`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented
- **Description:** In-memory metric exporter for testing.

```ts
export declare class InMemoryMetricExporter implements MetricExporter {
    #private;
    getExportedMetrics(): readonly MetricSnapshot[];
    export(metrics: readonly MetricSnapshot[]): void;
    reset(): void;
    shutdown(): void;
    forceFlush(): void;
}
```

### `InMemorySpanExporter`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented
- **Description:** In-memory span exporter for testing and diagnostics.

```ts
export declare class InMemorySpanExporter implements SpanExporter {
    #private;
    getFinishedSpans(): readonly ReadableSpan[];
    export(spans: readonly ReadableSpan[]): void;
    reset(): void;
    shutdown(): void;
    forceFlush(): void;
}
```

### `isAsyncLocalStorageEnabled`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function isAsyncLocalStorageEnabled(): boolean;
```

### `isValidSpanId`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented
- **Description:** Validates a span ID.

```ts
export declare function isValidSpanId(spanId: string): boolean;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `spanId` | Required | `string` |

### `isValidTraceId`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented
- **Description:** Validates a trace ID.

```ts
export declare function isValidTraceId(traceId: string): boolean;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `traceId` | Required | `string` |

### `MetricAttributes`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `type` · **Status:** Implemented

```ts
export type MetricAttributes = Readonly<Record<string, MetricAttributeValue>>;
```

### `MetricAttributeValue`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `type` · **Status:** Implemented

```ts
export type MetricAttributeValue = string | number | boolean;
```

### `MetricExporter`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface MetricExporter {
    export(metrics: readonly MetricSnapshot[]): Promise<void> | void;
    shutdown(): Promise<void> | void;
    forceFlush(): Promise<void> | void;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `export` | Required | `Promise<void> \| void` |
| `shutdown` | Required | `Promise<void> \| void` |
| `forceFlush` | Required | `Promise<void> \| void` |

### `MetricOptions`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface MetricOptions {
    readonly description?: string | undefined;
    readonly unit?: string | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `description` | Optional | `string \| undefined` |
| `unit` | Optional | `string \| undefined` |

### `METRICS_TOKEN`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const METRICS_TOKEN: Token<MetricsRegistry>;
```

### `MetricSnapshot`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface MetricSnapshot {
    readonly name: string;
    readonly type: MetricType;
    readonly description?: string | undefined;
    readonly unit?: string | undefined;
    readonly values: readonly (CounterValueSnapshot | HistogramValueSnapshot)[];
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `name` | Required | `string` |
| `type` | Required | `MetricType` |
| `description` | Optional | `string \| undefined` |
| `unit` | Optional | `string \| undefined` |
| `values` | Required | `readonly (CounterValueSnapshot \| HistogramValueSnapshot)[]` |

### `MetricsRegistry`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class MetricsRegistry {
    #private;
    constructor(options?: MetricsRegistryOptions);
    createCounter(name: string, options?: MetricOptions): Counter;
    createGauge(name: string, options?: MetricOptions): Gauge;
    createHistogram(name: string, options?: HistogramOptions): Histogram;
    getMetrics(): readonly MetricSnapshot[];
    flush(): Promise<void>;
    reset(): void;
    shutdown(): Promise<void>;
}
```

### `MetricsRegistryOptions`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface MetricsRegistryOptions {
    readonly maxCardinality?: number | undefined;
    readonly exporters?: readonly MetricExporter[] | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `maxCardinality` | Optional | `number \| undefined` |
| `exporters` | Optional | `readonly MetricExporter[] \| undefined` |

### `MetricType`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `type` · **Status:** Implemented

```ts
export type MetricType = "counter" | "gauge" | "histogram";
```

### `observability`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented
- **Description:** Observability middleware for RovixJS HTTP request lifecycle.

```ts
export declare function observability<TContext extends {
    readonly request: HttpRequest;
    route?: {
        path?: string;
    };
} = {
    readonly request: HttpRequest;
    route?: {
        path?: string;
    };
}>(options?: ObservabilityOptions | ObservabilityManager): HttpMiddleware<TContext>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Optional | `ObservabilityOptions \| ObservabilityManager` |

### `OBSERVABILITY_TOKEN`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const OBSERVABILITY_TOKEN: Token<ObservabilityManager>;
```

### `ObservabilityFeatureOptions`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface ObservabilityFeatureOptions extends ObservabilityOptions {
    readonly name?: string | undefined;
    readonly global?: boolean | undefined;
    readonly manager?: ObservabilityManager | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `name` | Optional | `string \| undefined` |
| `global` | Optional | `boolean \| undefined` |
| `manager` | Optional | `ObservabilityManager \| undefined` |

### `ObservabilityManager`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface ObservabilityManager {
    readonly tracer: Tracer;
    readonly metrics: MetricsRegistry;
    shutdown(): Promise<void>;
    forceFlush(): Promise<void>;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `tracer` | Required | `Tracer` |
| `metrics` | Required | `MetricsRegistry` |
| `shutdown` | Required | `Promise<void>` |
| `forceFlush` | Required | `Promise<void>` |

### `ObservabilityOptions`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface ObservabilityOptions {
    readonly serviceName?: string | undefined;
    readonly sampler?: Sampler | undefined;
    readonly spanProcessors?: readonly SpanProcessor[] | undefined;
    readonly spanExporters?: readonly SpanExporter[] | undefined;
    readonly metricExporters?: readonly MetricExporter[] | undefined;
    readonly propagateResponseHeaders?: boolean | undefined;
    readonly redactHeaders?: readonly string[] | undefined;
    readonly redactQueryKeys?: readonly string[] | undefined;
    readonly recordRequestSize?: boolean | undefined;
    readonly recordResponseSize?: boolean | undefined;
    readonly maxMetricCardinality?: number | undefined;
    readonly asyncLocalStorage?: boolean | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `serviceName` | Optional | `string \| undefined` |
| `sampler` | Optional | `Sampler \| undefined` |
| `spanProcessors` | Optional | `readonly SpanProcessor[] \| undefined` |
| `spanExporters` | Optional | `readonly SpanExporter[] \| undefined` |
| `metricExporters` | Optional | `readonly MetricExporter[] \| undefined` |
| `propagateResponseHeaders` | Optional | `boolean \| undefined` |
| `redactHeaders` | Optional | `readonly string[] \| undefined` |
| `redactQueryKeys` | Optional | `readonly string[] \| undefined` |
| `recordRequestSize` | Optional | `boolean \| undefined` |
| `recordResponseSize` | Optional | `boolean \| undefined` |
| `maxMetricCardinality` | Optional | `number \| undefined` |
| `asyncLocalStorage` | Optional | `boolean \| undefined` |

### `PARENT_BASED`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const PARENT_BASED: Readonly<ParentBasedSampler>;
```

### `ParentBasedSampler`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented
- **Description:** Sampler that honors the parent's sampling decision if present, otherwise falls back to a root sampler (default: AlwaysOn).

```ts
export declare class ParentBasedSampler implements Sampler {
    #private;
    constructor(options?: {
        root?: Sampler;
    });
    shouldSample(parentContext: TraceContext | undefined, traceId: string, spanName: string, spanKind: SpanKind, attributes?: Readonly<Record<string, SpanAttributeValue>>): SamplingResult;
}
```

### `parseTraceParent`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented
- **Description:** Parses a W3C traceparent header value. Format: {version}-{traceId}-{parentSpanId}-{traceFlags} Returns undefined if invalid.

```ts
export declare function parseTraceParent(headerValue?: string | readonly string[]): TraceContext | undefined;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `headerValue` | Optional | `string \| readonly string[]` |

### `parseTraceState`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented
- **Description:** Parses and sanitizes a W3C tracestate header value.

```ts
export declare function parseTraceState(headerValue?: string | readonly string[]): string | undefined;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `headerValue` | Optional | `string \| readonly string[]` |

### `ReadableSpan`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface ReadableSpan {
    readonly name: string;
    readonly kind: SpanKind;
    readonly spanContext: TraceContext;
    readonly parentSpanId?: string | undefined;
    readonly startTime: number;
    readonly endTime?: number | undefined;
    readonly durationMs?: number | undefined;
    readonly status: SpanStatus;
    readonly attributes: SpanAttributes;
    readonly events: readonly SpanEvent[];
    readonly ended: boolean;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `name` | Required | `string` |
| `kind` | Required | `SpanKind` |
| `spanContext` | Required | `TraceContext` |
| `parentSpanId` | Optional | `string \| undefined` |
| `startTime` | Required | `number` |
| `endTime` | Optional | `number \| undefined` |
| `durationMs` | Optional | `number \| undefined` |
| `status` | Required | `SpanStatus` |
| `attributes` | Required | `SpanAttributes` |
| `events` | Required | `readonly SpanEvent[]` |
| `ended` | Required | `boolean` |

### `redactSecretsInString`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented
- **Description:** Redacts database URLs and bearer tokens in strings (e.g. error messages).

```ts
export declare function redactSecretsInString(text: string): string;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `text` | Required | `string` |

### `runWithSpan`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function runWithSpan<T>(span: Span, fn: () => T | Promise<T>): T | Promise<T>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `span` | Required | `Span` |
| `fn` | Required | `() => T \| Promise<T>` |

### `Sampler`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface Sampler {
    shouldSample(parentContext: TraceContext | undefined, traceId: string, spanName: string, spanKind: SpanKind, attributes?: Readonly<Record<string, SpanAttributeValue>>): SamplingResult;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `shouldSample` | Required | `SamplingResult` |

### `SamplingDecision`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const SamplingDecision: {
    readonly NOT_RECORD: 0;
    readonly RECORD_ONLY: 1;
    readonly RECORD_AND_SAMPLE: 2;
};
export type SamplingDecision = (typeof SamplingDecision)[keyof typeof SamplingDecision];
```

### `SamplingResult`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface SamplingResult {
    readonly decision: SamplingDecision;
    readonly attributes?: Readonly<Record<string, SpanAttributeValue>> | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `decision` | Required | `SamplingDecision` |
| `attributes` | Optional | `Readonly<Record<string, SpanAttributeValue>> \| undefined` |

### `sanitizeHeaders`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented
- **Description:** Redacts sensitive headers from a header record.

```ts
export declare function sanitizeHeaders(headers: Readonly<Record<string, unknown>>, redactHeaderNames?: readonly string[]): Record<string, string>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `headers` | Required | `Readonly<Record<string, unknown>>` |
| `redactHeaderNames` | Optional | `readonly string[]` |

### `sanitizeQueryString`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented
- **Description:** Sanitizes and redacts sensitive query parameters from a URL query string.

```ts
export declare function sanitizeQueryString(queryString: string, redactKeys?: readonly string[]): string;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `queryString` | Required | `string` |
| `redactKeys` | Optional | `readonly string[]` |

### `sanitizeUrl`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented
- **Description:** Sanitizes a URL path and query, redacting basic auth and sensitive query parameters.

```ts
export declare function sanitizeUrl(url: string, redactKeys?: readonly string[]): string;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `url` | Required | `string` |
| `redactKeys` | Optional | `readonly string[]` |

### `serializeTraceParent`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented
- **Description:** Serializes a TraceContext to a W3C traceparent header string.

```ts
export declare function serializeTraceParent(context: TraceContext): string;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `context` | Required | `TraceContext` |

### `setActiveSpan`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function setActiveSpan(target: object, span: Span): void;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `target` | Required | `object` |
| `span` | Required | `Span` |

### `setMetricsRegistry`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function setMetricsRegistry(target: object, registry: MetricsRegistry): void;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `target` | Required | `object` |
| `registry` | Required | `MetricsRegistry` |

### `setTraceContext`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function setTraceContext(target: object, context: TraceContext): void;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `target` | Required | `object` |
| `context` | Required | `TraceContext` |

### `SimpleSpanProcessor`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented
- **Description:** Simple span processor that synchronously forwards completed spans to an exporter.

```ts
export declare class SimpleSpanProcessor implements SpanProcessor {
    #private;
    constructor(exporter: SpanExporter);
    onStart(): void;
    onEnd(span: ReadableSpan): void;
    shutdown(): Promise<void>;
    forceFlush(): Promise<void>;
}
```

### `Span`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface Span extends ReadableSpan {
    updateName(name: string): this;
    setAttribute(key: string, value: SpanAttributeValue): this;
    setAttributes(attributes: Record<string, SpanAttributeValue>): this;
    setStatus(status: SpanStatus): this;
    recordException(exception: unknown, time?: number): this;
    addEvent(name: string, attributes?: Record<string, unknown>, time?: number): this;
    end(endTime?: number): void;
    isRecording(): boolean;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `updateName` | Required | `this` |
| `setAttribute` | Required | `this` |
| `setAttributes` | Required | `this` |
| `setStatus` | Required | `this` |
| `recordException` | Required | `this` |
| `addEvent` | Required | `this` |
| `end` | Required | `void` |
| `isRecording` | Required | `boolean` |

### `SpanAttributes`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `type` · **Status:** Implemented

```ts
export type SpanAttributes = Readonly<Record<string, SpanAttributeValue>>;
```

### `SpanAttributeValue`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `type` · **Status:** Implemented

```ts
export type SpanAttributeValue = string | number | boolean | readonly string[] | readonly number[] | readonly boolean[];
```

### `SpanEvent`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface SpanEvent {
    readonly name: string;
    readonly time: number;
    readonly attributes?: Readonly<Record<string, unknown>> | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `name` | Required | `string` |
| `time` | Required | `number` |
| `attributes` | Optional | `Readonly<Record<string, unknown>> \| undefined` |

### `SpanExporter`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface SpanExporter {
    export(spans: readonly ReadableSpan[]): Promise<void> | void;
    shutdown(): Promise<void> | void;
    forceFlush(): Promise<void> | void;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `export` | Required | `Promise<void> \| void` |
| `shutdown` | Required | `Promise<void> \| void` |
| `forceFlush` | Required | `Promise<void> \| void` |

### `SpanImpl`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class SpanImpl implements Span {
    #private;
    constructor(name: string, spanContext: TraceContext, options: {
        parentSpanId?: string | undefined;
        kind?: SpanKind | undefined;
        startTime?: number | undefined;
        recording?: boolean | undefined;
        attributes?: Record<string, SpanAttributeValue> | undefined;
        onEnd: (span: ReadableSpan) => void;
    });
    get name(): string;
    updateName(value: string): this;
    get kind(): SpanKind;
    get spanContext(): TraceContext;
    get parentSpanId(): string | undefined;
    get startTime(): number;
    get endTime(): number | undefined;
    get durationMs(): number | undefined;
    get status(): SpanStatus;
    get attributes(): SpanAttributes;
    get events(): readonly SpanEvent[];
    get ended(): boolean;
    isRecording(): boolean;
    setAttribute(key: string, value: SpanAttributeValue): this;
    setAttributes(attributes: Record<string, SpanAttributeValue>): this;
    setStatus(status: SpanStatus): this;
    recordException(exception: unknown, time?: number): this;
    addEvent(name: string, attributes?: Record<string, unknown>, time?: number): this;
    end(endTime?: number): void;
}
```

### `SpanKind`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const SpanKind: {
    readonly INTERNAL: 0;
    readonly SERVER: 1;
    readonly CLIENT: 2;
    readonly PRODUCER: 3;
    readonly CONSUMER: 4;
};
export type SpanKind = (typeof SpanKind)[keyof typeof SpanKind];
```

### `SpanOptions`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface SpanOptions {
    readonly kind?: SpanKind | undefined;
    readonly attributes?: Record<string, SpanAttributeValue> | undefined;
    readonly startTime?: number | undefined;
    readonly parent?: TraceContext | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `kind` | Optional | `SpanKind \| undefined` |
| `attributes` | Optional | `Record<string, SpanAttributeValue> \| undefined` |
| `startTime` | Optional | `number \| undefined` |
| `parent` | Optional | `TraceContext \| undefined` |

### `SpanProcessor`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface SpanProcessor {
    onStart(span: Span, parentContext?: TraceContext): void;
    onEnd(span: ReadableSpan): void;
    shutdown(): Promise<void>;
    forceFlush(): Promise<void>;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `onStart` | Required | `void` |
| `onEnd` | Required | `void` |
| `shutdown` | Required | `Promise<void>` |
| `forceFlush` | Required | `Promise<void>` |

### `SpanStatus`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface SpanStatus {
    readonly code: SpanStatusCode;
    readonly message?: string | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `code` | Required | `SpanStatusCode` |
| `message` | Optional | `string \| undefined` |

### `SpanStatusCode`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const SpanStatusCode: {
    readonly UNSET: 0;
    readonly OK: 1;
    readonly ERROR: 2;
};
export type SpanStatusCode = (typeof SpanStatusCode)[keyof typeof SpanStatusCode];
```

### `TRACE_FLAGS_NONE`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const TRACE_FLAGS_NONE = 0;
```

### `TRACE_FLAGS_SAMPLED`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented
- **Description:** OpenTelemetry and W3C Trace Context compatible contracts and types.

```ts
export declare const TRACE_FLAGS_SAMPLED = 1;
```

### `TraceContext`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface TraceContext {
    readonly traceId: string;
    readonly spanId: string;
    readonly traceFlags: number;
    readonly traceState?: string | undefined;
    readonly isRemote?: boolean | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `traceId` | Required | `string` |
| `spanId` | Required | `string` |
| `traceFlags` | Required | `number` |
| `traceState` | Optional | `string \| undefined` |
| `isRemote` | Optional | `boolean \| undefined` |

### `TraceIdRatioBasedSampler`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented
- **Description:** Sampler that deterministically samples a fraction of traces based on traceId.

```ts
export declare class TraceIdRatioBasedSampler implements Sampler {
    #private;
    constructor(ratio: number);
    get ratio(): number;
    shouldSample(_parentContext: TraceContext | undefined, traceId: string): SamplingResult;
}
```

### `Tracer`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class Tracer {
    #private;
    constructor(name: string, version?: string, options?: TracerOptions);
    get name(): string;
    get version(): string | undefined;
    startSpan(name: string, options?: SpanOptions, parentContext?: TraceContext): Span;
    startActiveSpan<T>(name: string, fn: (span: Span) => Promise<T> | T, options?: SpanOptions, parentContext?: TraceContext): Promise<T>;
}
```

### `TRACER_TOKEN`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const TRACER_TOKEN: Token<Tracer>;
```

### `TracerOptions`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface TracerOptions {
    readonly sampler?: Sampler | undefined;
    readonly processors?: readonly SpanProcessor[] | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `sampler` | Optional | `Sampler \| undefined` |
| `processors` | Optional | `readonly SpanProcessor[] \| undefined` |

### `UpDownCounter`

- **Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface UpDownCounter {
    readonly name: string;
    readonly description?: string | undefined;
    readonly unit?: string | undefined;
    add(value: number, attributes?: MetricAttributes): void;
    set(value: number, attributes?: MetricAttributes): void;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `name` | Required | `string` |
| `description` | Optional | `string \| undefined` |
| `unit` | Optional | `string \| undefined` |
| `add` | Required | `void` |
| `set` | Required | `void` |
