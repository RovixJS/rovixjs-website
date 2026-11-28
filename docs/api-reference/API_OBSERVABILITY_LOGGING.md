# API Reference — Logging & Observability

- **Section:** 15 — API Reference
- **Verified Scope:** `@rovixjs-internal/*` `0.0.0` (Private pre-release) · **AST Exports:** 119 (119 canonical, 0 re-exports) · **Documented:** 119/119
- **Companion Guide:** [Observability & Logging](../observability/OBSERVABILITY_METRICS.md) · [All Packages Portal](./API_REFERENCE.md)

Complete AST-verified API reference for @rovixjs-internal/logger-pino and @rovixjs-internal/observability: redacting Pino structured logging, OpenTelemetry-compatible tracing, W3C traceparent, metrics, and Prometheus exposition.

---

## Packages Covered

| Package | Canonical | Re-exports | Total AST | Status | Role |
| --- | ---: | ---: | ---: | --- | --- |
| `@rovixjs-internal/logger-pino` | 29 | 0 | 29 | Implemented | Structured Pino logger wrapper, secret key redaction, serializers, and requestLogger middleware. |
| `@rovixjs-internal/observability` | 90 | 0 | 90 | Implemented | Tracer, W3C propagation, samplers, MetricsRegistry, cardinality capping, and Prometheus handler. |

---

## `@rovixjs-internal/logger-pino`

Structured Pino logger wrapper, secret key redaction, serializers, and requestLogger middleware. Total AST-verified exports: **29** (**29** canonical, **0** re-exports).

| Symbol | Kind | Stability | Summary |
| --- | --- | --- | --- |
| [`ChildLoggerOptions`](#childloggeroptions) | `interface` | Public | Configuration options accepted by Logger.child() to customize a child logger. |
| [`createErrorSerializer`](#createerrorserializer) | `function` | Public | Factory creating a recursive Error serializer that extracts framework diagnostics and redacts sensitive text. |
| [`createLogger`](#createlogger) | `function` | Public | Creates a Pino-backed Logger with default secret redaction, framework serializers, and optional pino-pretty transport. |
| [`createLoggingFeature`](#createloggingfeature) | `function` | Public | Builds a Core FeatureDefinition providing singleton, default-alias, and request-scoped logger tokens with graceful flush on shutdown. |
| [`DEFAULT_CENSOR`](#defaultcensor) | `const` | Public | Default replacement string ('[REDACTED]') used by Pino path redaction. |
| [`DEFAULT_REDACT_PATHS`](#defaultredactpaths) | `const` | Public | Frozen baseline list of 54 Pino redaction paths covering auth headers, passwords, tokens, and database URLs. |
| [`frameworkErrorSerializer`](#frameworkerrorserializer) | `const` | Public | Default prebuilt Error serializer instance bound to 'err' in createLogger(). |
| [`getLoggerToken`](#getloggertoken) | `function` | Public | Returns a memoized DI Token for a named Logger instance. |
| [`getRequestLogger`](#getrequestlogger) | `function` | Public | Retrieves the request-scoped child Logger associated with an HTTP context or request object. |
| [`hasRequestLogger`](#hasrequestlogger) | `function` | Public | Checks whether a request-scoped Logger is attached to the given context or its nested request. |
| [`LogBindings`](#logbindings) | `type` | Public | Readonly key-value bindings map attached to child logger entries. |
| [`LogFn`](#logfn) | `interface` | Public | Overloaded log method signature supporting string-first or structured object-first logging. |
| [`Logger`](#logger) | `interface` | Public | Framework structured logger interface wrapping Pino with child loggers, flushing, and CoreLogger interop. |
| [`LOGGER_TOKEN`](#loggertoken) | `const` | Public | Default singleton DI Token for the primary Logger ('default'). |
| [`LoggerOptions`](#loggeroptions) | `interface` | Public | Configuration interface for createLogger(). |
| [`LoggingFeatureOptions`](#loggingfeatureoptions) | `interface` | Public | Configuration options for createLoggingFeature(). |
| [`LogLevel`](#loglevel) | `type` | Public | Union of supported Pino log severity levels including 'silent'. |
| [`LogSerializer`](#logserializer) | `type` | Public | Transform function applied by Pino serializers to sanitize or shape logged field values. |
| [`PrettyOptions`](#prettyoptions) | `interface` | Public | Transport formatting options forwarded to pino-pretty when pretty logging is enabled. |
| [`RedactionOptions`](#redactionoptions) | `interface` | Public | Structured Pino redaction configuration merged with DEFAULT_REDACT_PATHS by resolveRedaction(). |
| [`redactSecrets`](#redactsecrets) | `function` | Public | Scrubs inline URI passwords, query secrets, key=value/key:value secrets, bearer/basic/token headers, and cookie strings from text. |
| [`REQUEST_LOGGER_TOKEN`](#requestloggertoken) | `const` | Public | Dedicated DI Token representing the request-scoped logger provider registered by createLoggingFeature(). |
| [`requestLogger`](#requestlogger) | `function` | Public | HTTP middleware that binds a correlated child logger per request, emits completion/failure logs, and echoes the request ID header. |
| [`RequestLoggerOptions`](#requestloggeroptions) | `interface` | Public | Configuration options for the requestLogger() HTTP middleware. |
| [`requestSerializer`](#requestserializer) | `function` | Public | Serializes HTTP request objects into safe log records with redacted URLs and masked auth/cookie headers. |
| [`ResolvedRedaction`](#resolvedredaction) | `interface` | Public | Normalized frozen redaction configuration produced by resolveRedaction(). |
| [`resolveRedaction`](#resolveredaction) | `function` | Public | Merges custom redaction paths or RedactionOptions with DEFAULT_REDACT_PATHS and DEFAULT_CENSOR. |
| [`responseSerializer`](#responseserializer) | `function` | Public | Serializes HTTP response objects into safe log records while masking set-cookie headers. |
| [`setRequestLogger`](#setrequestlogger) | `function` | Internal / Plumbing | Associates a request-scoped Logger with a context object in an internal WeakMap and optionally defines a 'logger' property. |

### `ChildLoggerOptions`

- **Import:** `import type { ChildLoggerOptions } from "@rovixjs-internal/logger-pino";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Configuration options accepted by Logger.child() to customize a child logger.
- **Behavior & Lifecycle:** Supports overriding level, serializers, and redact rules (merged with defaults via resolveRedaction when provided).
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface ChildLoggerOptions {
    readonly level?: LogLevel | undefined;
    readonly redact?: readonly string[] | RedactionOptions | undefined;
    readonly serializers?: Readonly<Record<string, LogSerializer>> | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `level` | Optional | `LogLevel \| undefined` | Optional log level override scoped only to this child logger. |
| `redact` | Optional | `readonly string[] \| RedactionOptions \| undefined` | Additional secret key paths or RedactionOptions applied to child logs. |
| `serializers` | Optional | `Readonly<Record<string, LogSerializer>> \| undefined` | Custom field serializers merged onto this child logger. |

**Related APIs:** [`Logger`](#logger) · [`RedactionOptions`](#redactionoptions) · [`LogSerializer`](#logserializer)

### `createErrorSerializer`

- **Import:** `import { createErrorSerializer } from "@rovixjs-internal/logger-pino";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Factory creating a recursive Error serializer that extracts framework diagnostics and redacts sensitive text.
- **Behavior & Lifecycle:** For non-Errors, returns { message: redactSecrets(err) | String(err), type: 'Error' }. For Error instances, extracts redacted message and stack, type (err.name || 'Error'), string code/title/category/connectionName, numeric statusCode, array issues, sanitized toDiagnostic() output (swallowing throws), sanitized context record, and recursively serialized cause when non-nullish.
- **Returns:** Serializer function `(err: unknown) => Record<string, unknown>`.
- **Errors & Edge Cases:** Does not throw during toDiagnostic() invocation; catches and omits failing diagnostic calls.

```ts
export declare function createErrorSerializer(): (err: unknown) => Record<string, unknown>;
```

**Related APIs:** [`frameworkErrorSerializer`](#frameworkerrorserializer) · [`redactSecrets`](#redactsecrets) · [`createLogger`](#createlogger)

### `createLogger`

- **Import:** `import { createLogger } from "@rovixjs-internal/logger-pino";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Creates a Pino-backed Logger with default secret redaction, framework serializers, and optional pino-pretty transport.
- **Behavior & Lifecycle:** If options.pinoInstance is provided, wraps it directly without loading pino. Otherwise lazily loads 'pino' via createRequire(import.meta.url) (cached in module-level cachedPino, checking .default ?? .pino ?? module). Resolves level from options.level, LOG_LEVEL env, or 'info' (production) / 'debug'. Checks 'pino-pretty' availability via req.resolve('pino-pretty'); if absent, silently omits pretty transport. Redacts string log messages and Error messages via redactSecrets() in RovixLogger, merges default err/req/res serializers, and promisifies flush().
- **Returns:** Logger instance (also satisfying CoreLogger via asCoreLogger()).
- **Errors & Edge Cases:** Throws RangeError if options.level (or child level / level setter) is invalid; throws Error instructing `npm install pino` if pino cannot be required.

```ts
export declare function createLogger(options?: LoggerOptions): Logger;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `options` | Optional | `LoggerOptions` | Optional LoggerOptions (defaults to {}). |

**Example:**

```ts
import { createLogger } from "@rovixjs-internal/logger-pino";

const chunks: string[] = [];
const logger = createLogger({
  name: "api",
  level: "info",
  destination: { write: (s: string) => { chunks.push(s); } },
});
logger.info({ password: "secret" }, "Started");
```

**Related APIs:** [`Logger`](#logger) · [`LoggerOptions`](#loggeroptions) · [`createLoggingFeature`](#createloggingfeature)

### `createLoggingFeature`

- **Import:** `import { createLoggingFeature } from "@rovixjs-internal/logger-pino";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Builds a Core FeatureDefinition providing singleton, default-alias, and request-scoped logger tokens with graceful flush on shutdown.
- **Behavior & Lifecycle:** Resolves loggerToken via getLoggerToken(featureName === 'logging' ? 'default' : featureName). Registers singleton loggerToken value provider, aliases LOGGER_TOKEN via useExisting when featureName !== 'logging', registers request-scoped REQUEST_LOGGER_TOKEN factory returning loggerInstance, and attaches dispose hook awaiting loggerInstance.flush() inside a swallowing try/catch.
- **Returns:** FeatureDefinition exporting loggerToken, LOGGER_TOKEN, and REQUEST_LOGGER_TOKEN.
- **Errors & Edge Cases:** Propagates createLogger() errors (e.g. missing pino or invalid log level) if no prebuilt options.logger is passed; dispose never throws.

```ts
export declare function createLoggingFeature(options?: LoggingFeatureOptions): FeatureDefinition;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `options` | Optional | `LoggingFeatureOptions` | Optional LoggingFeatureOptions (defaults to {}) specifying name ('logging'), global (true), logger instance, or LoggerOptions. |

**Example:**

```ts
import { createApplication } from "@rovixjs-internal/core";
import { createLoggingFeature, LOGGER_TOKEN } from "@rovixjs-internal/logger-pino";

const app = createApplication({
  configuration: { input: {}, validate: (v) => v },
  features: [createLoggingFeature({ options: { name: "worker", level: "info" } })],
});
await app.initialize();
app.container!.get(LOGGER_TOKEN).info("Ready");
await app.shutdown();
```

**Related APIs:** [`LoggingFeatureOptions`](#loggingfeatureoptions) · [`createLogger`](#createlogger) · [`LOGGER_TOKEN`](#loggertoken)

### `DEFAULT_CENSOR`

- **Import:** `import { DEFAULT_CENSOR } from "@rovixjs-internal/logger-pino";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Default replacement string ('[REDACTED]') used by Pino path redaction.
- **Behavior & Lifecycle:** Frozen constant string '[REDACTED]'.
- **Errors & Edge Cases:** None.

```ts
export declare const DEFAULT_CENSOR = "[REDACTED]";
```

**Related APIs:** [`DEFAULT_REDACT_PATHS`](#defaultredactpaths) · [`resolveRedaction`](#resolveredaction)

### `DEFAULT_REDACT_PATHS`

- **Import:** `import { DEFAULT_REDACT_PATHS } from "@rovixjs-internal/logger-pino";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Frozen baseline list of 54 Pino redaction paths covering auth headers, passwords, tokens, and database URLs.
- **Behavior & Lifecycle:** Covers req.headers/headers/top-level authorization, cookie, set-cookie, and 0-to-2 nested keys for password, passwd, secret, client_secret, token, accessToken/access_token, refreshToken/refresh_token, apiKey/api_key, credential/credentials, databaseUrl/database_url, datasourceUrl, and connectionString/connection_string.
- **Errors & Edge Cases:** None.

```ts
export declare const DEFAULT_REDACT_PATHS: readonly string[];
```

**Related APIs:** [`resolveRedaction`](#resolveredaction) · [`DEFAULT_CENSOR`](#defaultcensor) · [`redactSecrets`](#redactsecrets)

### `frameworkErrorSerializer`

- **Import:** `import { frameworkErrorSerializer } from "@rovixjs-internal/logger-pino";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Default prebuilt Error serializer instance bound to 'err' in createLogger().
- **Behavior & Lifecycle:** Initialized once as `createErrorSerializer()`.
- **Returns:** Normalized, secret-redacted Record<string, unknown> error payload.
- **Errors & Edge Cases:** Catches and skips failing toDiagnostic() calls.

```ts
export declare const frameworkErrorSerializer: (err: unknown) => Record<string, unknown>;
```

**Related APIs:** [`createErrorSerializer`](#createerrorserializer) · [`requestSerializer`](#requestserializer) · [`responseSerializer`](#responseserializer)

### `getLoggerToken`

- **Import:** `import { getLoggerToken } from "@rovixjs-internal/logger-pino";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Returns a memoized DI Token for a named Logger instance.
- **Behavior & Lifecycle:** Trims name when non-empty string, falling back silently to 'default' otherwise, and caches Tokens in module-level tokenCache Map.
- **Returns:** Cached Token<Logger> keyed by 'logger.pino.<normalized>'.
- **Errors & Edge Cases:** Never throws.

```ts
export declare function getLoggerToken(name?: string): Token<Logger>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Optional | `string` | Logger name (defaults to 'default'). |

**Example:**

```ts
import { getLoggerToken } from "@rovixjs-internal/logger-pino";

const AUDIT_LOGGER = getLoggerToken("audit");
```

**Related APIs:** [`LOGGER_TOKEN`](#loggertoken) · [`REQUEST_LOGGER_TOKEN`](#requestloggertoken) · [`createLoggingFeature`](#createloggingfeature)

### `getRequestLogger`

- **Import:** `import { getRequestLogger } from "@rovixjs-internal/logger-pino";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Retrieves the request-scoped child Logger associated with an HTTP context or request object.
- **Behavior & Lifecycle:** Checks internal WeakMap for context first, then context.logger (if non-null object), then internal WeakMap for context.request.
- **Returns:** Bound request-scoped Logger.
- **Errors & Edge Cases:** Throws Error('No request-scoped logger found on the provided context.') if no logger is attached.

```ts
export declare function getRequestLogger(context: object): Logger;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `context` | Required | `object` | Request handler context or request object. |

**Related APIs:** [`setRequestLogger`](#setrequestlogger) · [`hasRequestLogger`](#hasrequestlogger) · [`requestLogger`](#requestlogger)

### `hasRequestLogger`

- **Import:** `import { hasRequestLogger } from "@rovixjs-internal/logger-pino";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Checks whether a request-scoped Logger is attached to the given context or its nested request.
- **Behavior & Lifecycle:** Performs non-throwing presence check mirroring getRequestLogger lookup order.
- **Returns:** true if present in WeakMap for context, as context.logger !== undefined, or in WeakMap for context.request; else false.
- **Errors & Edge Cases:** Never throws for valid object arguments.

```ts
export declare function hasRequestLogger(context: object): boolean;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `context` | Required | `object` | Request handler context or request object. |

**Related APIs:** [`getRequestLogger`](#getrequestlogger) · [`setRequestLogger`](#setrequestlogger) · [`requestLogger`](#requestlogger)

### `LogBindings`

- **Import:** `import type { LogBindings } from "@rovixjs-internal/logger-pino";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Readonly key-value bindings map attached to child logger entries.
- **Behavior & Lifecycle:** Type alias for Readonly<Record<string, unknown>>.
- **Errors & Edge Cases:** None (compile-time type).

```ts
export type LogBindings = Readonly<Record<string, unknown>>;
```

**Related APIs:** [`Logger`](#logger) · [`ChildLoggerOptions`](#childloggeroptions)

### `LogFn`

- **Import:** `import type { LogFn } from "@rovixjs-internal/logger-pino";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Overloaded log method signature supporting string-first or structured object-first logging.
- **Behavior & Lifecycle:** Implemented in RovixLogger to redact string messages via redactSecrets() and normalize leading Error arguments to { err }.
- **Returns:** void
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface LogFn {
    (message: string, ...args: readonly unknown[]): void;
    (object: Record<string, unknown> | object, message?: string, ...args: readonly unknown[]): void;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `(call)` | Required | `(message: string, ...args: readonly unknown[]) => void` | Structured log call accepting either (message, ...args) or (mergingObject, message?, ...args). |
| `(call)` | Required | `(object: Record<string, unknown> \| object, message?: string, ...args: readonly unknown[]) => void` | Structured log call accepting either (message, ...args) or (mergingObject, message?, ...args). |

**Related APIs:** [`Logger`](#logger) · [`LogLevel`](#loglevel) · [`createLogger`](#createlogger)

### `Logger`

- **Import:** `import type { Logger } from "@rovixjs-internal/logger-pino";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Framework structured logger interface wrapping Pino with child loggers, flushing, and CoreLogger interop.
- **Behavior & Lifecycle:** Exposes level, raw underlying Pino instance, trace/debug/info/warn/error/fatal LogFn methods, child(), flush(), and asCoreLogger().
- **Errors & Edge Cases:** Setting an invalid level or creating a child with an invalid level throws RangeError in RovixLogger.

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

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `level` | Required | `LogLevel` | Current active log threshold level (trace \| debug \| info \| warn \| error \| fatal \| silent). |
| `raw` | Required | `unknown` | Underlying Pino instance (or internal fallback logger object when pino is absent). |
| `trace` | Required | `LogFn` | Emits trace-level structured log entries. |
| `debug` | Required | `LogFn` | Emits debug-level structured log entries. |
| `info` | Required | `LogFn` | Emits info-level structured log entries. |
| `warn` | Required | `LogFn` | Emits warn-level structured log entries. |
| `error` | Required | `LogFn` | Emits error-level structured log entries. |
| `fatal` | Required | `LogFn` | Emits fatal-level structured log entries. |
| `child` | Required | `(bindings: LogBindings, options?: ChildLoggerOptions) => Logger` | Creates a child Logger binding static fields (such as requestId) to every subsequent log. |
| `flush` | Required | `() => Promise<void>` | Flushes buffered log destinations asynchronously during graceful shutdown. |
| `asCoreLogger` | Required | `() => CoreLogger` | Adapts this Logger into a CoreLogger compatible with createApplication({ logger }). |

**Related APIs:** [`createLogger`](#createlogger) · [`ChildLoggerOptions`](#childloggeroptions) · [`LogFn`](#logfn)

### `LOGGER_TOKEN`

- **Import:** `import { LOGGER_TOKEN } from "@rovixjs-internal/logger-pino";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Default singleton DI Token for the primary Logger ('default').
- **Behavior & Lifecycle:** Pre-initialized constant equal to getLoggerToken('default').
- **Errors & Edge Cases:** None.

```ts
export declare const LOGGER_TOKEN: Token<Logger>;
```

**Related APIs:** [`getLoggerToken`](#getloggertoken) · [`REQUEST_LOGGER_TOKEN`](#requestloggertoken) · [`createLoggingFeature`](#createloggingfeature)

### `LoggerOptions`

- **Import:** `import type { LoggerOptions } from "@rovixjs-internal/logger-pino";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Configuration interface for createLogger().
- **Behavior & Lifecycle:** Supports base, destination, enabled, formatters, level, messageKey, name, pinoInstance bypass, pretty (boolean or PrettyOptions), redact, serializers, and timestamp.
- **Errors & Edge Cases:** None (compile-time interface).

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

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `base` | Optional | `LogBindings \| null \| undefined` | Static base bindings included on every log line (pass null to omit pid/hostname). |
| `destination` | Optional | `unknown` | Custom Pino destination stream or file descriptor. |
| `enabled` | Optional | `boolean \| undefined` | Toggles log output emission globally (default true). |
| `formatters` | Optional | `Readonly<Record<string, unknown>> \| undefined` | Custom Pino level/bindings/log formatter hooks. |
| `level` | Optional | `LogLevel \| undefined` | Minimum log severity emitted (default "info" or NODE_ENV-aware). |
| `messageKey` | Optional | `string \| undefined` | JSON key used for log message strings (default "msg"). |
| `name` | Optional | `string \| undefined` | Service or logger name recorded in log entries. |
| `pinoInstance` | Optional | `unknown` | Existing pre-configured Pino logger instance to wrap cleanly. |
| `pretty` | Optional | `boolean \| PrettyOptions \| undefined` | Enables development pretty formatting when true or PrettyOptions object. |
| `redact` | Optional | `readonly string[] \| RedactionOptions \| undefined` | Array of dot/bracket paths or RedactionOptions layered onto DEFAULT_REDACT_PATHS. |
| `serializers` | Optional | `Readonly<Record<string, LogSerializer>> \| undefined` | Custom field serializer functions (defaults include req, res, err). |
| `timestamp` | Optional | `boolean \| (() => string) \| undefined` | Boolean or custom timestamp string producer included on each record. |

**Related APIs:** [`createLogger`](#createlogger) · [`PrettyOptions`](#prettyoptions) · [`RedactionOptions`](#redactionoptions)

### `LoggingFeatureOptions`

- **Import:** `import type { LoggingFeatureOptions } from "@rovixjs-internal/logger-pino";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Configuration options for createLoggingFeature().
- **Behavior & Lifecycle:** Allows global (defaults true), prebuilt logger instance, feature name (defaults 'logging'), and options (LoggerOptions).
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface LoggingFeatureOptions {
    readonly global?: boolean | undefined;
    readonly logger?: Logger | undefined;
    readonly name?: string | undefined;
    readonly options?: LoggerOptions | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `global` | Optional | `boolean \| undefined` | Exposes LOGGER_TOKEN globally across features when true. |
| `logger` | Optional | `Logger \| undefined` | Optional pre-constructed Logger instance reusing existing config. |
| `name` | Optional | `string \| undefined` | Feature identifier or named logger token key (default "default"). |
| `options` | Optional | `LoggerOptions \| undefined` | LoggerOptions used when constructing a new Logger inside the feature. |

**Related APIs:** [`createLoggingFeature`](#createloggingfeature) · [`LoggerOptions`](#loggeroptions) · [`LOGGER_TOKEN`](#loggertoken)

### `LogLevel`

- **Import:** `import type { LogLevel } from "@rovixjs-internal/logger-pino";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Union of supported Pino log severity levels including 'silent'.
- **Behavior & Lifecycle:** Permits 'trace', 'debug', 'info', 'warn', 'error', 'fatal', and 'silent'.
- **Errors & Edge Cases:** Runtime validation in createLogger/RovixLogger throws RangeError for unsupported values.

```ts
export type LogLevel = "trace" | "debug" | "info" | "warn" | "error" | "fatal" | "silent";
```

**Related APIs:** [`Logger`](#logger) · [`LoggerOptions`](#loggeroptions) · [`createLogger`](#createlogger)

### `LogSerializer`

- **Import:** `import type { LogSerializer } from "@rovixjs-internal/logger-pino";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Transform function applied by Pino serializers to sanitize or shape logged field values.
- **Behavior & Lifecycle:** Used for default err/req/res serializers and user-supplied serializers in LoggerOptions/ChildLoggerOptions.
- **Returns:** Serialized representation to emit in the log record.
- **Errors & Edge Cases:** None (compile-time type).

```ts
export type LogSerializer = (value: unknown) => unknown;
```

**Related APIs:** [`createErrorSerializer`](#createerrorserializer) · [`requestSerializer`](#requestserializer) · [`responseSerializer`](#responseserializer)

### `PrettyOptions`

- **Import:** `import type { PrettyOptions } from "@rovixjs-internal/logger-pino";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Transport formatting options forwarded to pino-pretty when pretty logging is enabled.
- **Behavior & Lifecycle:** Configures colorize (defaults true in buildPrettyTransport), errorLikeObjectKeys, hideObject, ignore, minimumLevel, singleLine, sync, and translateTime.
- **Errors & Edge Cases:** None (compile-time interface).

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

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `colorize` | Optional | `boolean \| undefined` | Colorize terminal output with ANSI escape codes when TTY is active. |
| `errorLikeObjectKeys` | Optional | `readonly string[] \| undefined` | Object keys formatted like Error instances (e.g. ["err", "error"]). |
| `hideObject` | Optional | `boolean \| undefined` | Omits structured payload JSON fields leaving only formatted timestamp, level, and msg. |
| `ignore` | Optional | `string \| undefined` | Comma-separated keys excluded from pretty-printed lines (for example "pid,hostname"). |
| `minimumLevel` | Optional | `LogLevel \| undefined` | Minimum LogLevel printed in pretty mode. |
| `singleLine` | Optional | `boolean \| undefined` | Renders each structured log payload on one compact line. |
| `sync` | Optional | `boolean \| undefined` | Writes synchronously (useful in local CLI tools or crash handlers). |
| `translateTime` | Optional | `boolean \| string \| undefined` | Boolean or date format string used for human-readable timestamps. |

**Related APIs:** [`LoggerOptions`](#loggeroptions) · [`createLogger`](#createlogger)

### `RedactionOptions`

- **Import:** `import type { RedactionOptions } from "@rovixjs-internal/logger-pino";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Structured Pino redaction configuration merged with DEFAULT_REDACT_PATHS by resolveRedaction().
- **Behavior & Lifecycle:** Supports censor string or callback, additional paths array, and remove boolean.
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface RedactionOptions {
    readonly censor?: string | ((value: unknown, path: readonly string[]) => unknown) | undefined;
    readonly paths?: readonly string[] | undefined;
    readonly remove?: boolean | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `censor` | Optional | `string \| ((value: unknown, path: readonly string[]) => unknown) \| undefined` | Replacement string (default "[REDACTED]") or custom masker function. |
| `paths` | Optional | `readonly string[] \| undefined` | Key path patterns redacted recursively in emitted logs. |
| `remove` | Optional | `boolean \| undefined` | When true, deletes matched sensitive keys completely instead of replacing them. |

**Related APIs:** [`resolveRedaction`](#resolveredaction) · [`DEFAULT_REDACT_PATHS`](#defaultredactpaths) · [`DEFAULT_CENSOR`](#defaultcensor)

### `redactSecrets`

- **Import:** `import { redactSecrets } from "@rovixjs-internal/logger-pino";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Scrubs inline URI passwords, query secrets, key=value/key:value secrets, bearer/basic/token headers, and cookie strings from text.
- **Behavior & Lifecycle:** Applies 5 regexes: URI credentials ($1:***@$3), query secrets ($1***), key[:=]value pairs ($1***), Bearer/Basic/Token credentials ($1***), and cookie/set-cookie headers ($1***).
- **Returns:** Redacted string, or '' if input is non-string or empty.
- **Errors & Edge Cases:** Never throws; returns '' on non-string input.

```ts
export declare function redactSecrets(text: string): string;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `text` | Required | `string` | Raw string (log message, error message, stack, or URL) to sanitize. |

**Example:**

```ts
import { redactSecrets } from "@rovixjs-internal/logger-pino";

console.log(redactSecrets("Authorization: Bearer secret-jwt-token"));
```

**Related APIs:** [`DEFAULT_REDACT_PATHS`](#defaultredactpaths) · [`createErrorSerializer`](#createerrorserializer) · [`requestSerializer`](#requestserializer)

### `REQUEST_LOGGER_TOKEN`

- **Import:** `import { REQUEST_LOGGER_TOKEN } from "@rovixjs-internal/logger-pino";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Dedicated DI Token representing the request-scoped logger provider registered by createLoggingFeature().
- **Behavior & Lifecycle:** Created via createToken<Logger>('logger.pino.request') outside tokenCache.
- **Errors & Edge Cases:** None.

```ts
export declare const REQUEST_LOGGER_TOKEN: Token<Logger>;
```

**Related APIs:** [`LOGGER_TOKEN`](#loggertoken) · [`getLoggerToken`](#getloggertoken) · [`createLoggingFeature`](#createloggingfeature)

### `requestLogger`

- **Import:** `import { requestLogger } from "@rovixjs-internal/logger-pino";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** HTTP middleware that binds a correlated child logger per request, emits completion/failure logs, and echoes the request ID header.
- **Behavior & Lifecycle:** Uses WeakSet (loggedRequests) to prevent duplicate logging if invoked more than once on the same HttpRequest. Resolves requestId via custom generator (falling back silently on error), headerName (default 'x-request-id'), 'x-request-id', 'x-correlation-id', or randomUUID(). Extracts traceId/spanId from context.trace, request.trace, or W3C traceparent ('00-<32>-<16>-...'). Binds child logger on both context and request via setRequestLogger. Logs durationMs, req, res/err, and customProps unless resolved level is 'silent', rethrows errors, and returns frozen response with headerName when includeResponseHeaders !== false and header is unset.
- **Returns:** HttpMiddleware<TContext> executing around next().
- **Errors & Edge Cases:** Propagates errors thrown by next() after logging; createLogger() inside setup throws if pino is unavailable.

```ts
export declare function requestLogger<TContext extends {
    readonly request: HttpRequest;
} = {
    readonly request: HttpRequest;
}>(options?: RequestLoggerOptions): HttpMiddleware<TContext>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `options` | Optional | `RequestLoggerOptions` | Optional RequestLoggerOptions (defaults to {}) configuring logger, headerName, ID generator, hooks, and response header emission. |

**Example:**

```ts
import { createNodeHttpApplication } from "@rovixjs-internal/node";
import { createLogger, getRequestLogger, requestLogger } from "@rovixjs-internal/logger-pino";

const logger = createLogger({ name: "orders" });
const app = createNodeHttpApplication({ http: { port: 0 } });
app.use(requestLogger({ logger }));
app.get("/ping", (ctx) => {
  getRequestLogger(ctx).info("ping handled");
  return ctx.json({ ok: true });
});
```

**Related APIs:** [`RequestLoggerOptions`](#requestloggeroptions) · [`setRequestLogger`](#setrequestlogger) · [`getRequestLogger`](#getrequestlogger)

### `RequestLoggerOptions`

- **Import:** `import type { RequestLoggerOptions } from "@rovixjs-internal/logger-pino";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Configuration options for the requestLogger() HTTP middleware.
- **Behavior & Lifecycle:** Supports custom logger, headerName (defaults 'x-request-id'), generateRequestId, includeResponseHeaders (defaults true), and customLogLevel/customSuccessMessage/customErrorMessage/customProps hooks.
- **Errors & Edge Cases:** None (compile-time interface).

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

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `customErrorMessage` | Optional | `((context: unknown, error: unknown, durationMs: number) => string) \| undefined` | Callback producing custom log messages on request errors. |
| `customLogLevel` | Optional | `((context: unknown, durationMs: number, error?: unknown) => LogLevel) \| undefined` | Callback dynamically choosing LogLevel from status, duration, or error. |
| `customProps` | Optional | `((context: unknown, error?: unknown) => Record<string, unknown>) \| undefined` | Callback attaching extra request-scoped fields onto HTTP access logs. |
| `customSuccessMessage` | Optional | `((context: unknown, durationMs: number) => string) \| undefined` | Callback producing custom log messages on completed responses. |
| `generateRequestId` | Optional | `((request: HttpRequest) => string) \| undefined` | Custom correlation ID generator replacing default incoming header/UUID fallback. |
| `headerName` | Optional | `string \| undefined` | HTTP header propagated for request correlation IDs (default "x-request-id"). |
| `includeResponseHeaders` | Optional | `boolean \| undefined` | Includes serialized response headers on completion logs when true. |
| `logger` | Optional | `Logger \| undefined` | Explicit Logger instance used instead of resolving LOGGER_TOKEN from container. |

**Related APIs:** [`requestLogger`](#requestlogger) · [`getRequestLogger`](#getrequestlogger) · [`Logger`](#logger)

### `requestSerializer`

- **Import:** `import { requestSerializer } from "@rovixjs-internal/logger-pino";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Serializes HTTP request objects into safe log records with redacted URLs and masked auth/cookie headers.
- **Behavior & Lifecycle:** Extracts method, redactSecrets(url), id (checking id, requestId, reqId, x-request-id, x-correlation-id), traceId/spanId (direct or nested trace), frozen headers replacing authorization/cookie/set-cookie/proxy-authorization (case-insensitive) with '[REDACTED]', and raw.socket remoteAddress/remotePort.
- **Returns:** Plain Record<string, unknown>; returns { raw: String(req) } if req is not a non-array object.
- **Errors & Edge Cases:** Never throws on malformed non-object inputs.

```ts
export declare function requestSerializer(req: unknown): Record<string, unknown>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `req` | Required | `unknown` | Unknown request object (typically HttpRequest or Pino req binding). |

**Related APIs:** [`responseSerializer`](#responseserializer) · [`frameworkErrorSerializer`](#frameworkerrorserializer) · [`redactSecrets`](#redactsecrets)

### `ResolvedRedaction`

- **Import:** `import type { ResolvedRedaction } from "@rovixjs-internal/logger-pino";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Normalized frozen redaction configuration produced by resolveRedaction().
- **Behavior & Lifecycle:** Contains censor, frozen paths array, and remove boolean.
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface ResolvedRedaction {
    readonly censor: string | ((value: unknown, path: readonly string[]) => unknown);
    readonly paths: readonly string[];
    readonly remove: boolean;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `censor` | Required | `string \| ((value: unknown, path: readonly string[]) => unknown)` | Normalized censor value or callback applied to matched fields. |
| `paths` | Required | `readonly string[]` | Merged deduplicated list of DEFAULT_REDACT_PATHS and user-supplied secret paths. |
| `remove` | Required | `boolean` | Whether matched keys are removed outright instead of censored. |

**Related APIs:** [`resolveRedaction`](#resolveredaction) · [`RedactionOptions`](#redactionoptions) · [`DEFAULT_CENSOR`](#defaultcensor)

### `resolveRedaction`

- **Import:** `import { resolveRedaction } from "@rovixjs-internal/logger-pino";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Merges custom redaction paths or RedactionOptions with DEFAULT_REDACT_PATHS and DEFAULT_CENSOR.
- **Behavior & Lifecycle:** Always starts from a Set seeded with DEFAULT_REDACT_PATHS so user paths extend rather than erase default protections; trims and ignores empty path strings; defaults censor to DEFAULT_CENSOR and remove to false.
- **Returns:** Frozen ResolvedRedaction object containing censor, frozen merged paths array, and remove boolean.
- **Errors & Edge Cases:** Never throws.

```ts
export declare function resolveRedaction(redact?: readonly string[] | RedactionOptions): ResolvedRedaction;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `redact` | Optional | `readonly string[] \| RedactionOptions` | Optional array of extra path strings or RedactionOptions object. |

**Example:**

```ts
import { resolveRedaction } from "@rovixjs-internal/logger-pino";

const cfg = resolveRedaction(["req.headers.x-api-key", "body.ssn"]);
```

**Related APIs:** [`ResolvedRedaction`](#resolvedredaction) · [`DEFAULT_REDACT_PATHS`](#defaultredactpaths) · [`DEFAULT_CENSOR`](#defaultcensor)

### `responseSerializer`

- **Import:** `import { responseSerializer } from "@rovixjs-internal/logger-pino";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Serializes HTTP response objects into safe log records while masking set-cookie headers.
- **Behavior & Lifecycle:** Extracts numeric statusCode and frozen headers object replacing 'set-cookie' (case-insensitive) with '[REDACTED]'.
- **Returns:** Plain Record<string, unknown>; returns { raw: String(res) } if res is not a non-array object.
- **Errors & Edge Cases:** Never throws on malformed non-object inputs.

```ts
export declare function responseSerializer(res: unknown): Record<string, unknown>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `res` | Required | `unknown` | Unknown response object. |

**Related APIs:** [`requestSerializer`](#requestserializer) · [`frameworkErrorSerializer`](#frameworkerrorserializer)

### `setRequestLogger`

- **Import:** `import { setRequestLogger } from "@rovixjs-internal/logger-pino";`
- **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented
- **Purpose:** Associates a request-scoped Logger with a context object in an internal WeakMap and optionally defines a 'logger' property.
- **Behavior & Lifecycle:** Always records (context, logger) in the internal WeakMap; if Object.isExtensible(context) and !Object.hasOwn(context, 'logger'), also defines configurable, enumerable, writable 'logger' property (ignoring errors on restricted objects).
- **Returns:** void
- **Errors & Edge Cases:** Does not throw on frozen or non-extensible objects.

```ts
export declare function setRequestLogger(context: object, logger: Logger): void;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `context` | Required | `object` | Target context or request object. |
| `logger` | Required | `Logger` | Logger instance to bind. |

**Related APIs:** [`getRequestLogger`](#getrequestlogger) · [`hasRequestLogger`](#hasrequestlogger) · [`requestLogger`](#requestlogger)

---

## `@rovixjs-internal/observability`

Tracer, W3C propagation, samplers, MetricsRegistry, cardinality capping, and Prometheus handler. Total AST-verified exports: **90** (**90** canonical, **0** re-exports).

| Symbol | Kind | Stability | Summary |
| --- | --- | --- | --- |
| [`ALWAYS_OFF`](#alwaysoff) | `const` | Public | Frozen singleton instance of AlwaysOffSampler that drops all spans. |
| [`ALWAYS_ON`](#alwayson) | `const` | Public | Frozen singleton instance of AlwaysOnSampler that samples every span. |
| [`AlwaysOffSampler`](#alwaysoffsampler) | `class` | Public | Sampler implementation that never records or samples any span. |
| [`AlwaysOnSampler`](#alwaysonsampler) | `class` | Public | Sampler implementation that always records and samples every span. |
| [`ApplicationWithUse`](#applicationwithuse) | `interface` | Public | Minimal structural interface representing an application or router with a .use() middleware registration method. |
| [`attachObservability`](#attachobservability) | `function` | Public | Creates an ObservabilityManager and mounts observability() middleware onto an application exposing .use(). |
| [`BatchSpanProcessor`](#batchspanprocessor) | `class` | Public | Buffered SpanProcessor that queues ended spans and flushes them in bounded batches on a timer or batch threshold. |
| [`BatchSpanProcessorOptions`](#batchspanprocessoroptions) | `interface` | Public | Configuration options controlling queue capacity, flush interval, and batch size for BatchSpanProcessor. |
| [`ConsoleMetricExporter`](#consolemetricexporter) | `class` | Public | MetricExporter that writes formatted metric snapshot lines to process.stdout for local development. |
| [`ConsoleSpanExporter`](#consolespanexporter) | `class` | Public | SpanExporter that writes JSON-serialized finished span summaries to process.stdout for local development. |
| [`Counter`](#counter) | `interface` | Public | Monotonically increasing numeric metric instrument contract for cumulative event or request counts. |
| [`CounterValueSnapshot`](#countervaluesnapshot) | `interface` | Public | Immutable point-in-time snapshot of a single Counter or Gauge label series and its numeric value. |
| [`createObservabilityFeature`](#createobservabilityfeature) | `function` | Public | Creates a RovixJS Core FeatureDefinition that registers and exports OBSERVABILITY_TOKEN, TRACER_TOKEN, and METRICS_TOKEN. |
| [`createObservabilityManager`](#createobservabilitymanager) | `function` | Public | Constructs a frozen ObservabilityManager bundling a configured Tracer, MetricsRegistry, and flush/shutdown controls. |
| [`createPrometheusMetricsHandler`](#createprometheusmetricshandler) | `function` | Public | Creates a zero-argument HTTP route handler returning Prometheus text exposition format (version 0.0.4) responses. |
| [`createRootTraceContext`](#createroottracecontext) | `function` | Public | Creates a fresh frozen local root TraceContext with newly generated trace and span IDs. |
| [`DEFAULT_REDACT_HEADERS`](#defaultredactheaders) | `const` | Public | Frozen default list of lowercase HTTP header names masked by sanitizeHeaders(). |
| [`DEFAULT_REDACT_QUERY_KEYS`](#defaultredactquerykeys) | `const` | Public | Frozen default list of sensitive URL query parameter names masked by sanitizeQueryString() and sanitizeUrl(). |
| [`disableAsyncLocalStorage`](#disableasynclocalstorage) | `function` | Internal / Plumbing | Disables global AsyncLocalStorage span propagation by clearing the singleton AsyncLocalStorage instance. |
| [`enableAsyncLocalStorage`](#enableasynclocalstorage) | `function` | Internal / Plumbing | Opts in to global Node.js AsyncLocalStorage tracking for active spans across async call chains. |
| [`formatPrometheus`](#formatprometheus) | `function` | Public | Serializes a MetricsRegistry or snapshot array into the Prometheus 0.0.4 text exposition format. |
| [`Gauge`](#gauge) | `type` | Public | Type alias for UpDownCounter representing a gauge metric whose value can increase, decrease, or be explicitly set. |
| [`generateSpanId`](#generatespanid) | `function` | Internal / Plumbing | Generates a cryptographically random non-zero 8-byte (16 lowercase hex character) W3C span ID. |
| [`generateTraceId`](#generatetraceid) | `function` | Internal / Plumbing | Generates a cryptographically random non-zero 16-byte (32 lowercase hex character) W3C trace ID. |
| [`getActiveSpan`](#getactivespan) | `function` | Public | Retrieves the active Span associated with a request/context object or falls back to AsyncLocalStorage when enabled. |
| [`getCurrentSpan`](#getcurrentspan) | `function` | Public | Returns the current Span stored in AsyncLocalStorage for the active asynchronous execution context. |
| [`getCurrentTraceContext`](#getcurrenttracecontext) | `function` | Public | Returns the TraceContext of the current AsyncLocalStorage Span if one is active. |
| [`getMetricsRegistry`](#getmetricsregistry) | `function` | Public | Retrieves the MetricsRegistry attached to a context or request object. |
| [`getTraceContext`](#gettracecontext) | `function` | Public | Retrieves the TraceContext associated with a request/context object or falls back to AsyncLocalStorage when enabled. |
| [`hasActiveSpan`](#hasactivespan) | `function` | Public | Checks whether an active Span can be resolved for the given target object or active AsyncLocalStorage scope. |
| [`Histogram`](#histogram) | `interface` | Public | Numeric distribution metric instrument that records observations into sorted cumulative upper-bound buckets. |
| [`HistogramBucketSnapshot`](#histogrambucketsnapshot) | `interface` | Public | Snapshot entry representing a single upper-bound threshold and cumulative observation count in a histogram. |
| [`HistogramOptions`](#histogramoptions) | `interface` | Public | Configuration options extending MetricOptions with optional explicit histogram bucket boundaries. |
| [`HistogramValueSnapshot`](#histogramvaluesnapshot) | `interface` | Public | Snapshot of a single histogram label series including count, sum, min, max, and cumulative bucket counts. |
| [`InMemoryMetricExporter`](#inmemorymetricexporter) | `class` | Public | In-memory MetricExporter that stores exported MetricSnapshot records for tests and diagnostics. |
| [`InMemorySpanExporter`](#inmemoryspanexporter) | `class` | Public | In-memory SpanExporter that buffers finished ReadableSpan instances for tests and local inspection. |
| [`isAsyncLocalStorageEnabled`](#isasynclocalstorageenabled) | `function` | Internal / Plumbing | Reports whether global AsyncLocalStorage span propagation is currently enabled. |
| [`isValidSpanId`](#isvalidspanid) | `function` | Public | Validates that a string is a 16-character hexadecimal W3C span ID and not all zeros. |
| [`isValidTraceId`](#isvalidtraceid) | `function` | Public | Validates that a string is a 32-character hexadecimal W3C trace ID and not all zeros. |
| [`MetricAttributes`](#metricattributes) | `type` | Public | Readonly key-value map of primitive label dimensions attached to metric observations. |
| [`MetricAttributeValue`](#metricattributevalue) | `type` | Public | Allowed primitive value types (string, number, or boolean) for metric attribute labels. |
| [`MetricExporter`](#metricexporter) | `interface` | Public | Contract for exporting collected MetricSnapshot batches with flush and shutdown lifecycle hooks. |
| [`MetricOptions`](#metricoptions) | `interface` | Public | Metadata options specifying an optional human description and measurement unit for a metric instrument. |
| [`METRICS_TOKEN`](#metricstoken) | `const` | Public | DI injection token binding the singleton MetricsRegistry provided by createObservabilityFeature(). |
| [`MetricSnapshot`](#metricsnapshot) | `interface` | Public | Immutable snapshot of a single named metric instrument containing its type, metadata, and all recorded label series. |
| [`MetricsRegistry`](#metricsregistry) | `class` | Public | Registry creating and caching Counter, Gauge (UpDownCounter), and Histogram instruments with cardinality protection and exporter flushing. |
| [`MetricsRegistryOptions`](#metricsregistryoptions) | `interface` | Public | Configuration options for MetricsRegistry controlling per-instrument label cardinality limits and MetricExporter targets. |
| [`MetricType`](#metrictype) | `type` | Public | Union of supported metric instrument types: "counter", "gauge", or "histogram". |
| [`observability`](#observability) | `function` | Public | Creates RovixJS HTTP middleware that manages W3C trace propagation, server spans, request metrics, logger correlation, and abort tracking. |
| [`OBSERVABILITY_TOKEN`](#observabilitytoken) | `const` | Public | DI injection token binding the singleton ObservabilityManager provided by createObservabilityFeature(). |
| [`ObservabilityFeatureOptions`](#observabilityfeatureoptions) | `interface` | Public | Options extending ObservabilityOptions for customizing the DI feature created by createObservabilityFeature(). |
| [`ObservabilityManager`](#observabilitymanager) | `interface` | Public | Coordinator interface exposing a Tracer, MetricsRegistry, and asynchronous forceFlush() and shutdown() methods. |
| [`ObservabilityOptions`](#observabilityoptions) | `interface` | Public | Configuration object accepted by createObservabilityManager(), observability(), attachObservability(), and createObservabilityFeature(). |
| [`PARENT_BASED`](#parentbased) | `const` | Public | Frozen singleton ParentBasedSampler defaulting root traces to AlwaysOnSampler. |
| [`ParentBasedSampler`](#parentbasedsampler) | `class` | Public | Sampler that propagates a parent TraceContext's sampled bit when present, or delegates root spans to a fallback sampler. |
| [`parseTraceParent`](#parsetraceparent) | `function` | Public | Parses and validates a W3C traceparent HTTP header value into an immutable remote TraceContext. |
| [`parseTraceState`](#parsetracestate) | `function` | Public | Parses and sanitizes a W3C tracestate HTTP header into a bounded comma-separated list of key=value members. |
| [`ReadableSpan`](#readablespan) | `interface` | Public | Read-only view of a span exposed to processors and exporters when a span completes. |
| [`redactSecretsInString`](#redactsecretsinstring) | `function` | Public | Masks Bearer tokens and userinfo credentials inside URL connection strings within arbitrary text such as error messages or stack traces. |
| [`runWithSpan`](#runwithspan) | `function` | Public | Executes a callback with the given Span bound into AsyncLocalStorage when AsyncLocalStorage is enabled. |
| [`Sampler`](#sampler) | `interface` | Public | Contract for deciding whether a new span should be dropped, recorded only, or recorded and sampled. |
| [`SamplingDecision`](#samplingdecision) | `const` | Public | Frozen enum-like constant mapping NOT_RECORD (0), RECORD_ONLY (1), and RECORD_AND_SAMPLE (2). |
| [`SamplingResult`](#samplingresult) | `interface` | Public | Output returned by Sampler.shouldSample() specifying the SamplingDecision and optional extra span attributes. |
| [`sanitizeHeaders`](#sanitizeheaders) | `function` | Public | Normalizes HTTP header keys to lowercase and replaces sensitive header values with "[REDACTED]". |
| [`sanitizeQueryString`](#sanitizequerystring) | `function` | Public | Redacts sensitive query parameter values in a URL query string with "[REDACTED]". |
| [`sanitizeUrl`](#sanitizeurl) | `function` | Public | Strips basic-auth credentials and redacts sensitive query parameters from a full URL or relative request path. |
| [`serializeTraceParent`](#serializetraceparent) | `function` | Public | Serializes a TraceContext into a W3C traceparent version 00 header string. |
| [`setActiveSpan`](#setactivespan) | `function` | Internal / Plumbing | Attaches an active Span and its TraceContext to a target object via WeakMap and an enumerable "span" property. |
| [`setMetricsRegistry`](#setmetricsregistry) | `function` | Internal / Plumbing | Attaches a MetricsRegistry to a target object via WeakMap and an enumerable "metrics" property. |
| [`setTraceContext`](#settracecontext) | `function` | Internal / Plumbing | Attaches a TraceContext to a target object via WeakMap and an enumerable "trace" property. |
| [`SimpleSpanProcessor`](#simplespanprocessor) | `class` | Public | SpanProcessor that immediately forwards each completed span to its configured SpanExporter on span end. |
| [`Span`](#span) | `interface` | Public | Mutable span interface extending ReadableSpan with methods to annotate attributes, events, exceptions, status, and end timing. |
| [`SpanAttributes`](#spanattributes) | `type` | Public | Readonly record mapping span attribute names to valid SpanAttributeValue values. |
| [`SpanAttributeValue`](#spanattributevalue) | `type` | Public | Supported scalar or homogeneous readonly array primitive types for span attributes. |
| [`SpanEvent`](#spanevent) | `interface` | Public | Timestamped named event entry attached to a span with optional event attributes. |
| [`SpanExporter`](#spanexporter) | `interface` | Public | Contract for exporting batches of completed ReadableSpan records to a destination sink. |
| [`SpanImpl`](#spanimpl) | `class` | Internal / Plumbing | Concrete Span implementation tracking timing, attributes, events, status, recording flag, and completion callback. |
| [`SpanKind`](#spankind) | `const` | Public | Frozen enum-like constant defining span roles: INTERNAL (0), SERVER (1), CLIENT (2), PRODUCER (3), and CONSUMER (4). |
| [`SpanOptions`](#spanoptions) | `interface` | Public | Optional settings for starting a new span including SpanKind, initial attributes, explicit startTime, and parent TraceContext. |
| [`SpanProcessor`](#spanprocessor) | `interface` | Public | Lifecycle hook contract receiving span start and end notifications and coordinating flushing and shutdown. |
| [`SpanStatus`](#spanstatus) | `interface` | Public | Status object containing a SpanStatusCode and optional diagnostic message. |
| [`SpanStatusCode`](#spanstatuscode) | `const` | Public | Frozen enum-like constant defining span status codes: UNSET (0), OK (1), and ERROR (2). |
| [`TRACE_FLAGS_NONE`](#traceflagsnone) | `const` | Public | W3C trace flags byte constant (0x00) indicating an unsampled trace. |
| [`TRACE_FLAGS_SAMPLED`](#traceflagssampled) | `const` | Public | W3C trace flags bitmask constant (0x01) indicating a sampled trace. |
| [`TraceContext`](#tracecontext) | `interface` | Public | Immutable W3C trace context carrier holding traceId, spanId, traceFlags, optional traceState, and optional isRemote flag. |
| [`TraceIdRatioBasedSampler`](#traceidratiobasedsampler) | `class` | Public | Deterministic sampler that samples a configured fraction of traces based on the first 64 bits of traceId. |
| [`Tracer`](#tracer) | `class` | Public | Creates and manages Span lifecycles using a configured Sampler and list of SpanProcessor instances. |
| [`TRACER_TOKEN`](#tracertoken) | `const` | Public | DI injection token binding the singleton Tracer provided by createObservabilityFeature(). |
| [`TracerOptions`](#traceroptions) | `interface` | Public | Configuration options for Tracer specifying a Sampler and readonly array of SpanProcessor instances. |
| [`UpDownCounter`](#updowncounter) | `interface` | Public | Numeric metric instrument supporting both additive deltas (positive or negative) and direct value assignment. |

### `ALWAYS_OFF`

- **Import:** `import { ALWAYS_OFF } from "@rovixjs-internal/observability";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Frozen singleton instance of AlwaysOffSampler that drops all spans.
- **Behavior & Lifecycle:** Always returns { decision: SamplingDecision.NOT_RECORD }.
- **Errors & Edge Cases:** Frozen instance; property assignment throws TypeError in strict mode.

```ts
export declare const ALWAYS_OFF: Readonly<AlwaysOffSampler>;
```

**Related APIs:** [`AlwaysOffSampler`](#alwaysoffsampler) · [`ALWAYS_ON`](#alwayson) · [`PARENT_BASED`](#parentbased)

### `ALWAYS_ON`

- **Import:** `import { ALWAYS_ON } from "@rovixjs-internal/observability";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Frozen singleton instance of AlwaysOnSampler that samples every span.
- **Behavior & Lifecycle:** Default sampler in createObservabilityManager() when serviceName is omitted; always returns { decision: SamplingDecision.RECORD_AND_SAMPLE }.
- **Errors & Edge Cases:** Frozen instance; property assignment throws TypeError in strict mode.

```ts
export declare const ALWAYS_ON: Readonly<AlwaysOnSampler>;
```

**Related APIs:** [`AlwaysOnSampler`](#alwaysonsampler) · [`ALWAYS_OFF`](#alwaysoff) · [`PARENT_BASED`](#parentbased) · [`createObservabilityManager`](#createobservabilitymanager)

### `AlwaysOffSampler`

- **Import:** `import { AlwaysOffSampler } from "@rovixjs-internal/observability";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Sampler implementation that never records or samples any span.
- **Behavior & Lifecycle:** shouldSample() ignores all arguments and returns a frozen SamplingResult with SamplingDecision.NOT_RECORD.
- **Errors & Edge Cases:** Throws no runtime errors.

```ts
export declare class AlwaysOffSampler implements Sampler {
    shouldSample(): SamplingResult;
}
```

**Members:**

| Member | Kind | Type / Signature | Description |
| --- | --- | --- | --- |
| `shouldSample` | method | `shouldSample(): SamplingResult` | Always returns SamplingDecision.DROP. |

**Related APIs:** [`ALWAYS_OFF`](#alwaysoff) · [`AlwaysOnSampler`](#alwaysonsampler) · [`Sampler`](#sampler) · [`SamplingDecision`](#samplingdecision)

### `AlwaysOnSampler`

- **Import:** `import { AlwaysOnSampler } from "@rovixjs-internal/observability";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Sampler implementation that always records and samples every span.
- **Behavior & Lifecycle:** shouldSample() ignores all arguments and returns a frozen SamplingResult with SamplingDecision.RECORD_AND_SAMPLE.
- **Errors & Edge Cases:** Throws no runtime errors.

```ts
export declare class AlwaysOnSampler implements Sampler {
    shouldSample(): SamplingResult;
}
```

**Members:**

| Member | Kind | Type / Signature | Description |
| --- | --- | --- | --- |
| `shouldSample` | method | `shouldSample(): SamplingResult` | Always returns SamplingDecision.RECORD_AND_SAMPLE. |

**Related APIs:** [`ALWAYS_ON`](#alwayson) · [`AlwaysOffSampler`](#alwaysoffsampler) · [`ParentBasedSampler`](#parentbasedsampler) · [`Sampler`](#sampler)

### `ApplicationWithUse`

- **Import:** `import type { ApplicationWithUse } from "@rovixjs-internal/observability";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Minimal structural interface representing an application or router with a .use() middleware registration method.
- **Behavior & Lifecycle:** Accepted as the first parameter to attachObservability().
- **Errors & Edge Cases:** Type-only interface; throws no runtime errors.

```ts
export interface ApplicationWithUse<TContext = unknown> {
    use(...middleware: readonly HttpMiddleware<TContext>[]): unknown;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `use` | Required | `(...middleware: readonly HttpMiddleware<TContext>[]) => unknown` | Minimal middleware-mounting structural contract implemented by NodeHttpApplication and HttpRouter. |

**Related APIs:** [`attachObservability`](#attachobservability) · [`observability`](#observability)

### `attachObservability`

- **Import:** `import { attachObservability } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Creates an ObservabilityManager and mounts observability() middleware onto an application exposing .use().
- **Behavior & Lifecycle:** Calls createObservabilityManager(options) and registers observability(manager) via app.use().
- **Returns:** The created ObservabilityManager instance for metric scraping, flushing, and shutdown.
- **Errors & Edge Cases:** Propagates errors thrown by app.use().

```ts
export declare function attachObservability<TContext extends {
    readonly request: HttpRequest;
} = {
    readonly request: HttpRequest;
}>(app: ApplicationWithUse<TContext>, options?: ObservabilityOptions): ObservabilityManager;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `app` | Required | `ApplicationWithUse<TContext>` | Application instance implementing ApplicationWithUse<TContext>. |
| `options` | Optional | `ObservabilityOptions` | Optional ObservabilityOptions forwarded to createObservabilityManager(). |

**Related APIs:** [`ApplicationWithUse`](#applicationwithuse) · [`createObservabilityManager`](#createobservabilitymanager) · [`observability`](#observability)

### `BatchSpanProcessor`

- **Import:** `import { BatchSpanProcessor } from "@rovixjs-internal/observability";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Buffered SpanProcessor that queues ended spans and flushes them in bounded batches on a timer or batch threshold.
- **Behavior & Lifecycle:** Starts an unref()ed setInterval timer; onEnd() silently drops new spans when queue.length >= maxQueueSize or shut down, and triggers async batch flush when queue reaches maxExportBatchSize; forceFlush() drains the queue sequentially; shutdown() stops the timer, flushes, and shuts down the exporter.
- **Errors & Edge Cases:** Swallows all errors thrown/rejected by exporter.export(), forceFlush(), and shutdown() so telemetry never disrupts requests.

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

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `exporter` | Required | `SpanExporter` | SpanExporter receiving flushed batches of completed spans. |
| `options` | Optional | `BatchSpanProcessorOptions` | Batch queue capacity, batch size, and flush schedule options. |

**Members:**

| Member | Kind | Type / Signature | Description |
| --- | --- | --- | --- |
| `onStart` | method | `onStart(): void` | Invoked when a span starts. |
| `onEnd` | method | `onEnd(span: ReadableSpan): void` | Queues finished spans into the internal batch buffer and flushes when full. |
| `forceFlush` | method | `forceFlush(): Promise<void>` | Immediately exports all queued spans via the configured SpanExporter. |
| `shutdown` | method | `shutdown(): Promise<void>` | Stops timers, flushes remaining spans, and shuts down the exporter. |

**Example:**

```ts
import { BatchSpanProcessor, InMemorySpanExporter } from "@rovixjs-internal/observability";

const processor = new BatchSpanProcessor(new InMemorySpanExporter(), { maxExportBatchSize: 64 });
```

**Related APIs:** [`BatchSpanProcessorOptions`](#batchspanprocessoroptions) · [`SimpleSpanProcessor`](#simplespanprocessor) · [`SpanProcessor`](#spanprocessor) · [`SpanExporter`](#spanexporter)

### `BatchSpanProcessorOptions`

- **Import:** `import type { BatchSpanProcessorOptions } from "@rovixjs-internal/observability";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Configuration options controlling queue capacity, flush interval, and batch size for BatchSpanProcessor.
- **Behavior & Lifecycle:** Passed as the optional second constructor parameter to BatchSpanProcessor.
- **Errors & Edge Cases:** Type-only interface; throws no runtime errors.

```ts
export interface BatchSpanProcessorOptions {
    readonly maxQueueSize?: number | undefined;
    readonly scheduledDelayMillis?: number | undefined;
    readonly maxExportBatchSize?: number | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `maxQueueSize` | Optional | `number \| undefined` | Maximum spans buffered in memory before dropping oldest items. |
| `scheduledDelayMillis` | Optional | `number \| undefined` | Interval in milliseconds between automatic background batch flushes. |
| `maxExportBatchSize` | Optional | `number \| undefined` | Maximum number of spans exported in a single batch call. |

**Related APIs:** [`BatchSpanProcessor`](#batchspanprocessor) · [`SpanProcessor`](#spanprocessor)

### `ConsoleMetricExporter`

- **Import:** `import { ConsoleMetricExporter } from "@rovixjs-internal/observability";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** MetricExporter that writes formatted metric snapshot lines to process.stdout for local development.
- **Behavior & Lifecycle:** export() prints "[METRIC] <name> (<type>): <JSON values>\n" for each MetricSnapshot; becomes a no-op after shutdown(); forceFlush() is a no-op.
- **Errors & Edge Cases:** Throws if JSON.stringify fails on non-serializable values; ignores exports after shutdown.

```ts
export declare class ConsoleMetricExporter implements MetricExporter {
    #private;
    export(metrics: readonly MetricSnapshot[]): void;
    shutdown(): void;
    forceFlush(): void;
}
```

**Members:**

| Member | Kind | Type / Signature | Description |
| --- | --- | --- | --- |
| `export` | method | `export(metrics: readonly MetricSnapshot[]): void` | Writes serialized metric snapshots to stdout. |
| `shutdown` | method | `shutdown(): void` | No-op shutdown hook satisfying MetricExporter. |
| `forceFlush` | method | `forceFlush(): void` | No-op flush hook satisfying MetricExporter. |

**Related APIs:** [`MetricExporter`](#metricexporter) · [`InMemoryMetricExporter`](#inmemorymetricexporter) · [`MetricsRegistry`](#metricsregistry)

### `ConsoleSpanExporter`

- **Import:** `import { ConsoleSpanExporter } from "@rovixjs-internal/observability";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** SpanExporter that writes JSON-serialized finished span summaries to process.stdout for local development.
- **Behavior & Lifecycle:** export() prints "[TRACE] <JSON>\n" containing attributes, durationMs, events, name, spanId, status, and traceId; becomes a no-op after shutdown(); forceFlush() is a no-op.
- **Errors & Edge Cases:** Throws if JSON.stringify fails on span data (e.g. BigInt in event attributes); ignores exports after shutdown.

```ts
export declare class ConsoleSpanExporter implements SpanExporter {
    #private;
    export(spans: readonly ReadableSpan[]): void;
    shutdown(): void;
    forceFlush(): void;
}
```

**Members:**

| Member | Kind | Type / Signature | Description |
| --- | --- | --- | --- |
| `export` | method | `export(spans: readonly ReadableSpan[]): void` | Prints finished ReadableSpan summaries to stdout for local trace debugging. |
| `shutdown` | method | `shutdown(): void` | No-op shutdown hook satisfying SpanExporter. |
| `forceFlush` | method | `forceFlush(): void` | No-op flush hook satisfying SpanExporter. |

**Related APIs:** [`SpanExporter`](#spanexporter) · [`InMemorySpanExporter`](#inmemoryspanexporter) · [`SimpleSpanProcessor`](#simplespanprocessor) · [`BatchSpanProcessor`](#batchspanprocessor)

### `Counter`

- **Import:** `import type { Counter } from "@rovixjs-internal/observability";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Monotonically increasing numeric metric instrument contract for cumulative event or request counts.
- **Behavior & Lifecycle:** Created via MetricsRegistry.createCounter(); tracks distinct attribute-set time series up to maxCardinality and collapses excess label combinations into { overflow: "true" }.
- **Errors & Edge Cases:** Implementations (CounterImpl.add) throw an Error if a negative value is passed to add().

```ts
export interface Counter {
    readonly name: string;
    readonly description?: string | undefined;
    readonly unit?: string | undefined;
    add(value: number, attributes?: MetricAttributes): void;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Required | `string` | Metric instrument identifier string. |
| `description` | Optional | `string \| undefined` | Human-readable description included in Prometheus HELP lines. |
| `unit` | Optional | `string \| undefined` | Optional measurement unit label (for example "requests" or "bytes"). |
| `add` | Required | `(value: number, attributes?: MetricAttributes) => void` | Adds a non-negative increment to the counter for the specified attribute set. |

**Related APIs:** [`MetricsRegistry`](#metricsregistry) · [`UpDownCounter`](#updowncounter) · [`CounterValueSnapshot`](#countervaluesnapshot) · [`MetricOptions`](#metricoptions)

### `CounterValueSnapshot`

- **Import:** `import type { CounterValueSnapshot } from "@rovixjs-internal/observability";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Immutable point-in-time snapshot of a single Counter or Gauge label series and its numeric value.
- **Behavior & Lifecycle:** Produced inside MetricSnapshot.values by CounterImpl.getSnapshot() and UpDownCounterImpl.getSnapshot().
- **Errors & Edge Cases:** Type-only contract; throws no runtime errors.

```ts
export interface CounterValueSnapshot {
    readonly attributes: MetricAttributes;
    readonly value: number;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `attributes` | Required | `MetricAttributes` | Normalized metric dimension label key-value pairs. |
| `value` | Required | `number` | Accumulated numeric value for this label series. |

**Related APIs:** [`Counter`](#counter) · [`UpDownCounter`](#updowncounter) · [`MetricSnapshot`](#metricsnapshot) · [`MetricAttributes`](#metricattributes)

### `createObservabilityFeature`

- **Import:** `import { createObservabilityFeature } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Creates a RovixJS Core FeatureDefinition that registers and exports OBSERVABILITY_TOKEN, TRACER_TOKEN, and METRICS_TOKEN.
- **Behavior & Lifecycle:** Reuses options.manager or creates one via createObservabilityManager(options); on feature disposal, calls manager.shutdown().
- **Returns:** A FeatureDefinition providing singleton OBSERVABILITY_TOKEN, TRACER_TOKEN, and METRICS_TOKEN bindings with shutdown disposal.
- **Errors & Edge Cases:** Suppresses any errors thrown by manager.shutdown() during feature disposal.

```ts
export declare function createObservabilityFeature(options?: ObservabilityFeatureOptions): FeatureDefinition;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `options` | Optional | `ObservabilityFeatureOptions` | Optional ObservabilityFeatureOptions setting feature name (default "observability"), global visibility (default true), an existing manager, or ObservabilityOptions. |

**Example:**

```ts
import { createObservabilityFeature, createObservabilityManager } from "@rovixjs-internal/observability";

const manager = createObservabilityManager({ serviceName: "orders-api" });
const obsFeature = createObservabilityFeature({ global: true, manager });
```

**Related APIs:** [`ObservabilityFeatureOptions`](#observabilityfeatureoptions) · [`OBSERVABILITY_TOKEN`](#observabilitytoken) · [`TRACER_TOKEN`](#tracertoken) · [`METRICS_TOKEN`](#metricstoken) · [`createObservabilityManager`](#createobservabilitymanager)

### `createObservabilityManager`

- **Import:** `import { createObservabilityManager } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Constructs a frozen ObservabilityManager bundling a configured Tracer, MetricsRegistry, and flush/shutdown controls.
- **Behavior & Lifecycle:** Wraps each spanExporter in SimpleSpanProcessor, defaults to SimpleSpanProcessor(new InMemorySpanExporter()) when no processors/exporters are provided, defaults tracer name to options.serviceName ?? "rovix-http-server" ("0.0.0"), and defaults sampler to ParentBasedSampler when serviceName is truthy or ALWAYS_ON otherwise.
- **Returns:** A frozen ObservabilityManager exposing tracer, metrics, forceFlush(), and shutdown().
- **Errors & Edge Cases:** Does not throw during creation; forceFlush() and shutdown() forward to processors and metrics registry.

```ts
export declare function createObservabilityManager(options?: ObservabilityOptions): ObservabilityManager;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `options` | Optional | `ObservabilityOptions` | Optional ObservabilityOptions configuring serviceName, sampler, spanProcessors, spanExporters, metricExporters, and maxMetricCardinality. |

**Example:**

```ts
import { createObservabilityManager, InMemorySpanExporter } from "@rovixjs-internal/observability";

const exporter = new InMemorySpanExporter();
const obs = createObservabilityManager({ serviceName: "billing", spanExporters: [exporter] });
await obs.tracer.startActiveSpan("compute", () => 42);
console.log(exporter.getFinishedSpans().length);
await obs.shutdown();
```

**Related APIs:** [`ObservabilityManager`](#observabilitymanager) · [`ObservabilityOptions`](#observabilityoptions) · [`observability`](#observability) · [`createObservabilityFeature`](#createobservabilityfeature)

### `createPrometheusMetricsHandler`

- **Import:** `import { createPrometheusMetricsHandler } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Creates a zero-argument HTTP route handler returning Prometheus text exposition format (version 0.0.4) responses.
- **Behavior & Lifecycle:** Invokes formatPrometheus(registry) dynamically on every request.
- **Returns:** A () => HttpResponse handler returning a frozen statusCode 200 response with content-type "text/plain; version=0.0.4; charset=utf-8" and formatted metrics body.
- **Errors & Edge Cases:** Throws no explicit errors; propagates only unexpected errors from formatPrometheus.

```ts
export declare function createPrometheusMetricsHandler(registry: MetricsRegistry): () => HttpResponse;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `registry` | Required | `MetricsRegistry` | MetricsRegistry instance read on each scrape request. |

**Example:**

```ts
import { createNodeHttpApplication } from "@rovixjs-internal/node";
import { createObservabilityManager, createPrometheusMetricsHandler } from "@rovixjs-internal/observability";

const obs = createObservabilityManager({ serviceName: "metrics-demo" });
const app = createNodeHttpApplication({ http: { port: 0 } });
app.get("/metrics", createPrometheusMetricsHandler(obs.metrics));
```

**Related APIs:** [`formatPrometheus`](#formatprometheus) · [`MetricsRegistry`](#metricsregistry)

### `createRootTraceContext`

- **Import:** `import { createRootTraceContext } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Creates a fresh frozen local root TraceContext with newly generated trace and span IDs.
- **Behavior & Lifecycle:** Calls generateTraceId() and generateSpanId() and freezes the returned object.
- **Returns:** A frozen TraceContext with isRemote: false, generated 32-hex traceId, generated 16-hex spanId, and traceFlags 0x01 or 0x00.
- **Errors & Edge Cases:** May throw only if Node.js crypto.randomBytes fails.

```ts
export declare function createRootTraceContext(sampled?: boolean): TraceContext;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `sampled` | Optional | `boolean` | Whether the sampled flag bit (0x01) should be set; defaults to true. |

**Example:**

```ts
import { createRootTraceContext } from "@rovixjs-internal/observability";

const traceCtx = createRootTraceContext(true);
```

**Related APIs:** [`TraceContext`](#tracecontext) · [`generateTraceId`](#generatetraceid) · [`generateSpanId`](#generatespanid) · [`serializeTraceParent`](#serializetraceparent)

### `DEFAULT_REDACT_HEADERS`

- **Import:** `import { DEFAULT_REDACT_HEADERS } from "@rovixjs-internal/observability";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Frozen default list of lowercase HTTP header names masked by sanitizeHeaders().
- **Behavior & Lifecycle:** Contains authorization, cookie, set-cookie, proxy-authorization, x-api-key, api-key, session-token, and x-auth-token.
- **Errors & Edge Cases:** Frozen array; mutations throw TypeError in strict mode.

```ts
export declare const DEFAULT_REDACT_HEADERS: readonly string[];
```

**Related APIs:** [`sanitizeHeaders`](#sanitizeheaders) · [`DEFAULT_REDACT_QUERY_KEYS`](#defaultredactquerykeys)

### `DEFAULT_REDACT_QUERY_KEYS`

- **Import:** `import { DEFAULT_REDACT_QUERY_KEYS } from "@rovixjs-internal/observability";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Frozen default list of sensitive URL query parameter names masked by sanitizeQueryString() and sanitizeUrl().
- **Behavior & Lifecycle:** Contains 17 keys including password, pass, pwd, token, access_token, refresh_token, secret, key, apikey, api_key, auth, authorization, credit_card, cvv, session, sessionid, and sid.
- **Errors & Edge Cases:** Frozen array; mutations throw TypeError in strict mode.

```ts
export declare const DEFAULT_REDACT_QUERY_KEYS: readonly string[];
```

**Related APIs:** [`sanitizeQueryString`](#sanitizequerystring) · [`sanitizeUrl`](#sanitizeurl) · [`DEFAULT_REDACT_HEADERS`](#defaultredactheaders) · [`observability`](#observability)

### `disableAsyncLocalStorage`

- **Import:** `import { disableAsyncLocalStorage } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented
- **Purpose:** Disables global AsyncLocalStorage span propagation by clearing the singleton AsyncLocalStorage instance.
- **Behavior & Lifecycle:** Sets the module-level AsyncLocalStorage instance to undefined so runWithSpan() executes directly and getCurrentSpan()/getCurrentTraceContext() return undefined.
- **Returns:** void.
- **Errors & Edge Cases:** Throws no runtime errors.

```ts
export declare function disableAsyncLocalStorage(): void;
```

**Related APIs:** [`enableAsyncLocalStorage`](#enableasynclocalstorage) · [`isAsyncLocalStorageEnabled`](#isasynclocalstorageenabled) · [`runWithSpan`](#runwithspan)

### `enableAsyncLocalStorage`

- **Import:** `import { enableAsyncLocalStorage } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented
- **Purpose:** Opts in to global Node.js AsyncLocalStorage tracking for active spans across async call chains.
- **Behavior & Lifecycle:** Lazily allocates a singleton AsyncLocalStorage<Span> if not already enabled; disabled by default to avoid overhead unless explicitly called.
- **Returns:** void.
- **Errors & Edge Cases:** Throws no runtime errors.

```ts
export declare function enableAsyncLocalStorage(): void;
```

**Related APIs:** [`disableAsyncLocalStorage`](#disableasynclocalstorage) · [`isAsyncLocalStorageEnabled`](#isasynclocalstorageenabled) · [`runWithSpan`](#runwithspan) · [`getCurrentSpan`](#getcurrentspan)

### `formatPrometheus`

- **Import:** `import { formatPrometheus } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Serializes a MetricsRegistry or snapshot array into the Prometheus 0.0.4 text exposition format.
- **Behavior & Lifecycle:** Sanitizes metric names ([^a-zA-Z0-9_:] -> _), sanitizes label names ([^a-zA-Z0-9_] -> _, leading digit prefixed with _), escapes \, ", and \n in label values, emits # HELP/# TYPE, renders counter/gauge values, and renders cumulative histogram _bucket (plus le="+Inf"), _sum, and _count lines.
- **Returns:** Prometheus text exposition string ending with "\n", or "" when there are no metrics.
- **Errors & Edge Cases:** Does not throw for empty inputs or non-standard metric/label characters.

```ts
export declare function formatPrometheus(registryOrSnapshots: MetricsRegistry | readonly MetricSnapshot[]): string;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `registryOrSnapshots` | Required | `MetricsRegistry \| readonly MetricSnapshot[]` | MetricsRegistry instance or readonly MetricSnapshot[] array to serialize. |

**Example:**

```ts
import { formatPrometheus, MetricsRegistry } from "@rovixjs-internal/observability";

const metrics = new MetricsRegistry();
metrics.createCounter("jobs_total").add(1);
const exposition = formatPrometheus(metrics);
```

**Related APIs:** [`createPrometheusMetricsHandler`](#createprometheusmetricshandler) · [`MetricsRegistry`](#metricsregistry) · [`MetricSnapshot`](#metricsnapshot)

### `Gauge`

- **Import:** `import type { Gauge } from "@rovixjs-internal/observability";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Type alias for UpDownCounter representing a gauge metric whose value can increase, decrease, or be explicitly set.
- **Behavior & Lifecycle:** Returned by MetricsRegistry.createGauge() and exported in snapshots with MetricSnapshot.type set to "gauge".
- **Errors & Edge Cases:** Type-only alias; throws no runtime errors.

```ts
export type Gauge = UpDownCounter;
```

**Related APIs:** [`UpDownCounter`](#updowncounter) · [`MetricsRegistry`](#metricsregistry) · [`MetricType`](#metrictype)

### `generateSpanId`

- **Import:** `import { generateSpanId } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented
- **Purpose:** Generates a cryptographically random non-zero 8-byte (16 lowercase hex character) W3C span ID.
- **Behavior & Lifecycle:** Loops with crypto.randomBytes(8).toString("hex") until the result is not "0000000000000000".
- **Returns:** A 16-character lowercase hexadecimal string guaranteed not to be all zeros.
- **Errors & Edge Cases:** Propagates crypto.randomBytes errors if entropy generation fails.

```ts
export declare function generateSpanId(): string;
```

**Related APIs:** [`generateTraceId`](#generatetraceid) · [`isValidSpanId`](#isvalidspanid) · [`createRootTraceContext`](#createroottracecontext)

### `generateTraceId`

- **Import:** `import { generateTraceId } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented
- **Purpose:** Generates a cryptographically random non-zero 16-byte (32 lowercase hex character) W3C trace ID.
- **Behavior & Lifecycle:** Loops with crypto.randomBytes(16).toString("hex") until the result is not 32 zeros.
- **Returns:** A 32-character lowercase hexadecimal string guaranteed not to be all zeros.
- **Errors & Edge Cases:** Propagates crypto.randomBytes errors if entropy generation fails.

```ts
export declare function generateTraceId(): string;
```

**Related APIs:** [`generateSpanId`](#generatespanid) · [`isValidTraceId`](#isvalidtraceid) · [`createRootTraceContext`](#createroottracecontext)

### `getActiveSpan`

- **Import:** `import { getActiveSpan } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Retrieves the active Span associated with a request/context object or falls back to AsyncLocalStorage when enabled.
- **Behavior & Lifecycle:** Checks WeakMap direct lookup, then target.span property, then WeakMap lookup on target.request, then getCurrentSpan() when AsyncLocalStorage is enabled.
- **Returns:** The associated Span if found, or undefined.
- **Errors & Edge Cases:** Does not throw.

```ts
export declare function getActiveSpan(target: object): Span | undefined;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `target` | Required | `object` | Context, request, or arbitrary object used to look up the active span. |

**Example:**

```ts
import { getActiveSpan } from "@rovixjs-internal/observability";

function readSpan(ctx: object) {
  return getActiveSpan(ctx);
}
```

**Related APIs:** [`setActiveSpan`](#setactivespan) · [`hasActiveSpan`](#hasactivespan) · [`getCurrentSpan`](#getcurrentspan) · [`getTraceContext`](#gettracecontext)

### `getCurrentSpan`

- **Import:** `import { getCurrentSpan } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Returns the current Span stored in AsyncLocalStorage for the active asynchronous execution context.
- **Behavior & Lifecycle:** Reads asyncLocalStorageInstance?.getStore() without mutating state.
- **Returns:** The active Span inside runWithSpan(), or undefined when AsyncLocalStorage is disabled or outside a runWithSpan() scope.
- **Errors & Edge Cases:** Does not throw.

```ts
export declare function getCurrentSpan(): Span | undefined;
```

**Related APIs:** [`getCurrentTraceContext`](#getcurrenttracecontext) · [`runWithSpan`](#runwithspan) · [`enableAsyncLocalStorage`](#enableasynclocalstorage) · [`getActiveSpan`](#getactivespan)

### `getCurrentTraceContext`

- **Import:** `import { getCurrentTraceContext } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Returns the TraceContext of the current AsyncLocalStorage Span if one is active.
- **Behavior & Lifecycle:** Delegates to getCurrentSpan() and reads its spanContext.
- **Returns:** getCurrentSpan()?.spanContext, or undefined when AsyncLocalStorage is disabled or no span is active.
- **Errors & Edge Cases:** Does not throw.

```ts
export declare function getCurrentTraceContext(): TraceContext | undefined;
```

**Related APIs:** [`getCurrentSpan`](#getcurrentspan) · [`getTraceContext`](#gettracecontext) · [`runWithSpan`](#runwithspan) · [`enableAsyncLocalStorage`](#enableasynclocalstorage)

### `getMetricsRegistry`

- **Import:** `import { getMetricsRegistry } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Retrieves the MetricsRegistry attached to a context or request object.
- **Behavior & Lifecycle:** Checks WeakMap direct lookup, then target.metrics property, then WeakMap lookup on target.request (does not fall back to AsyncLocalStorage).
- **Returns:** The attached MetricsRegistry, or undefined if not found.
- **Errors & Edge Cases:** Does not throw.

```ts
export declare function getMetricsRegistry(target: object): MetricsRegistry | undefined;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `target` | Required | `object` | Context, request, or object whose MetricsRegistry was attached via setMetricsRegistry(). |

**Related APIs:** [`setMetricsRegistry`](#setmetricsregistry) · [`MetricsRegistry`](#metricsregistry) · [`observability`](#observability)

### `getTraceContext`

- **Import:** `import { getTraceContext } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Retrieves the TraceContext associated with a request/context object or falls back to AsyncLocalStorage when enabled.
- **Behavior & Lifecycle:** Checks WeakMap direct lookup, then target.trace property, then WeakMap lookup on target.request, then getCurrentSpan()?.spanContext if AsyncLocalStorage is enabled.
- **Returns:** The associated TraceContext, or undefined.
- **Errors & Edge Cases:** Does not throw.

```ts
export declare function getTraceContext(target: object): TraceContext | undefined;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `target` | Required | `object` | Context, request, or object from which to resolve TraceContext. |

**Related APIs:** [`setTraceContext`](#settracecontext) · [`getCurrentTraceContext`](#getcurrenttracecontext) · [`getActiveSpan`](#getactivespan) · [`TraceContext`](#tracecontext)

### `hasActiveSpan`

- **Import:** `import { hasActiveSpan } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Checks whether an active Span can be resolved for the given target object or active AsyncLocalStorage scope.
- **Behavior & Lifecycle:** Convenience predicate wrapping getActiveSpan(target) !== undefined.
- **Returns:** true if getActiveSpan(target) returns a Span; otherwise false.
- **Errors & Edge Cases:** Does not throw.

```ts
export declare function hasActiveSpan(target: object): boolean;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `target` | Required | `object` | Context or request object passed to getActiveSpan(). |

**Related APIs:** [`getActiveSpan`](#getactivespan) · [`setActiveSpan`](#setactivespan)

### `Histogram`

- **Import:** `import type { Histogram } from "@rovixjs-internal/observability";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Numeric distribution metric instrument that records observations into sorted cumulative upper-bound buckets.
- **Behavior & Lifecycle:** Created via MetricsRegistry.createHistogram(); tracks count, sum, min, max, and cumulative bucket counts across sorted boundaries (defaulting to [0.005..10]) with overflow-bucket cardinality protection.
- **Errors & Edge Cases:** No explicit validation error thrown on record(); NaN values will not match value <= boundary and corrupt sum.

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

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Required | `string` | Metric instrument identifier string. |
| `description` | Optional | `string \| undefined` | Human-readable description included in Prometheus HELP output. |
| `unit` | Optional | `string \| undefined` | Optional unit (such as "ms" or "bytes"). |
| `boundaries` | Required | `readonly number[]` | Sorted numeric upper-bound bucket thresholds. |
| `record` | Required | `(value: number, attributes?: MetricAttributes) => void` | Records an observed measurement value into matching buckets. |

**Related APIs:** [`HistogramOptions`](#histogramoptions) · [`HistogramValueSnapshot`](#histogramvaluesnapshot) · [`HistogramBucketSnapshot`](#histogrambucketsnapshot) · [`MetricsRegistry`](#metricsregistry)

### `HistogramBucketSnapshot`

- **Import:** `import type { HistogramBucketSnapshot } from "@rovixjs-internal/observability";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Snapshot entry representing a single upper-bound threshold and cumulative observation count in a histogram.
- **Behavior & Lifecycle:** Populated in HistogramValueSnapshot.buckets in ascending boundary order; counts include all values <= boundary.
- **Errors & Edge Cases:** Type-only interface; throws no runtime errors.

```ts
export interface HistogramBucketSnapshot {
    readonly boundary: number;
    readonly count: number;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `boundary` | Required | `number` | Bucket upper threshold boundary. |
| `count` | Required | `number` | Cumulative count of observations <= boundary. |

**Related APIs:** [`HistogramValueSnapshot`](#histogramvaluesnapshot) · [`Histogram`](#histogram) · [`formatPrometheus`](#formatprometheus)

### `HistogramOptions`

- **Import:** `import type { HistogramOptions } from "@rovixjs-internal/observability";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Configuration options extending MetricOptions with optional explicit histogram bucket boundaries.
- **Behavior & Lifecycle:** Passed to MetricsRegistry.createHistogram(); boundaries are copied and sorted ascending, defaulting to [0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1, 2.5, 5, 10].
- **Errors & Edge Cases:** Type-only interface; throws no runtime errors.

```ts
export interface HistogramOptions extends MetricOptions {
    readonly boundaries?: readonly number[] | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `boundaries` | Optional | `readonly number[] \| undefined` | Custom sorted numeric histogram bucket edges overriding default latency buckets. |

**Related APIs:** [`MetricOptions`](#metricoptions) · [`Histogram`](#histogram) · [`MetricsRegistry`](#metricsregistry)

### `HistogramValueSnapshot`

- **Import:** `import type { HistogramValueSnapshot } from "@rovixjs-internal/observability";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Snapshot of a single histogram label series including count, sum, min, max, and cumulative bucket counts.
- **Behavior & Lifecycle:** Emitted in MetricSnapshot.values for histogram instruments; min and max normalize to 0 when count is 0.
- **Errors & Edge Cases:** Type-only interface; throws no runtime errors.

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

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `attributes` | Required | `MetricAttributes` | Normalized label dimensions associated with this distribution. |
| `count` | Required | `number` | Total observation count recorded. |
| `sum` | Required | `number` | Sum of all recorded numeric observations. |
| `min` | Required | `number` | Smallest observed sample value. |
| `max` | Required | `number` | Largest observed sample value. |
| `buckets` | Required | `readonly HistogramBucketSnapshot[]` | Bucket boundary counts along the configured thresholds. |

**Related APIs:** [`Histogram`](#histogram) · [`HistogramBucketSnapshot`](#histogrambucketsnapshot) · [`MetricSnapshot`](#metricsnapshot)

### `InMemoryMetricExporter`

- **Import:** `import { InMemoryMetricExporter } from "@rovixjs-internal/observability";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** In-memory MetricExporter that stores exported MetricSnapshot records for tests and diagnostics.
- **Behavior & Lifecycle:** Appends exported snapshots while active; getExportedMetrics() returns a frozen shallow copy; reset() clears stored snapshots; shutdown() marks shut down and calls reset().
- **Errors & Edge Cases:** Throws no runtime errors; silently ignores export() calls after shutdown().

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

**Members:**

| Member | Kind | Type / Signature | Description |
| --- | --- | --- | --- |
| `getExportedMetrics` | method | `getExportedMetrics(): readonly MetricSnapshot[]` | Returns all MetricSnapshot batches captured since construction or last reset(). |
| `export` | method | `export(metrics: readonly MetricSnapshot[]): void` | Appends metric snapshots into memory for assertion in tests. |
| `reset` | method | `reset(): void` | Clears all captured metric snapshots. |
| `shutdown` | method | `shutdown(): void` | Clears internal export state cleanly. |
| `forceFlush` | method | `forceFlush(): void` | No-op flush satisfying MetricExporter. |

**Related APIs:** [`MetricExporter`](#metricexporter) · [`ConsoleMetricExporter`](#consolemetricexporter) · [`MetricsRegistry`](#metricsregistry)

### `InMemorySpanExporter`

- **Import:** `import { InMemorySpanExporter } from "@rovixjs-internal/observability";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** In-memory SpanExporter that buffers finished ReadableSpan instances for tests and local inspection.
- **Behavior & Lifecycle:** Default exporter instantiated by createObservabilityManager() when no spanProcessors or spanExporters are configured; getFinishedSpans() returns a frozen copy; reset() clears stored spans; shutdown() disables export and resets.
- **Errors & Edge Cases:** Throws no runtime errors; silently ignores export() calls after shutdown().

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

**Members:**

| Member | Kind | Type / Signature | Description |
| --- | --- | --- | --- |
| `getFinishedSpans` | method | `getFinishedSpans(): readonly ReadableSpan[]` | Returns all finished ReadableSpan records captured in memory. |
| `export` | method | `export(spans: readonly ReadableSpan[]): void` | Stores completed spans in memory for automated test verification. |
| `reset` | method | `reset(): void` | Clears all stored finished spans. |
| `shutdown` | method | `shutdown(): void` | Resets buffered spans cleanly. |
| `forceFlush` | method | `forceFlush(): void` | No-op flush satisfying SpanExporter. |

**Example:**

```ts
import { InMemorySpanExporter, SimpleSpanProcessor, Tracer } from "@rovixjs-internal/observability";

const exporter = new InMemorySpanExporter();
const tracer = new Tracer("orders-api", undefined, { processors: [new SimpleSpanProcessor(exporter)] });
```

**Related APIs:** [`SpanExporter`](#spanexporter) · [`ConsoleSpanExporter`](#consolespanexporter) · [`SimpleSpanProcessor`](#simplespanprocessor) · [`createObservabilityManager`](#createobservabilitymanager)

### `isAsyncLocalStorageEnabled`

- **Import:** `import { isAsyncLocalStorageEnabled } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented
- **Purpose:** Reports whether global AsyncLocalStorage span propagation is currently enabled.
- **Behavior & Lifecycle:** Checks whether the internal AsyncLocalStorage singleton is defined.
- **Returns:** true if enableAsyncLocalStorage() is active; false if disabled or not yet enabled.
- **Errors & Edge Cases:** Does not throw.

```ts
export declare function isAsyncLocalStorageEnabled(): boolean;
```

**Related APIs:** [`enableAsyncLocalStorage`](#enableasynclocalstorage) · [`disableAsyncLocalStorage`](#disableasynclocalstorage) · [`runWithSpan`](#runwithspan)

### `isValidSpanId`

- **Import:** `import { isValidSpanId } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Validates that a string is a 16-character hexadecimal W3C span ID and not all zeros.
- **Behavior & Lifecycle:** Accepts both lowercase and uppercase hex digits; returns false for non-16-char or all-zero IDs.
- **Returns:** true if spanId matches /^[0-9a-f]{16}$/i and is not "0000000000000000"; otherwise false.
- **Errors & Edge Cases:** Does not throw for malformed strings.

```ts
export declare function isValidSpanId(spanId: string): boolean;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `spanId` | Required | `string` | Candidate span ID string to validate. |

**Related APIs:** [`generateSpanId`](#generatespanid) · [`isValidTraceId`](#isvalidtraceid) · [`parseTraceParent`](#parsetraceparent)

### `isValidTraceId`

- **Import:** `import { isValidTraceId } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Validates that a string is a 32-character hexadecimal W3C trace ID and not all zeros.
- **Behavior & Lifecycle:** Accepts both lowercase and uppercase hex digits; rejects all-zero 32-char strings.
- **Returns:** true if traceId matches /^[0-9a-f]{32}$/i and is not all zeros; otherwise false.
- **Errors & Edge Cases:** Does not throw for malformed strings.

```ts
export declare function isValidTraceId(traceId: string): boolean;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `traceId` | Required | `string` | Candidate trace ID string to validate. |

**Related APIs:** [`generateTraceId`](#generatetraceid) · [`isValidSpanId`](#isvalidspanid) · [`parseTraceParent`](#parsetraceparent)

### `MetricAttributes`

- **Import:** `import type { MetricAttributes } from "@rovixjs-internal/observability";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Readonly key-value map of primitive label dimensions attached to metric observations.
- **Behavior & Lifecycle:** Serialized by sorted keys (k=val,...) inside metric instruments to uniquely key time series.
- **Errors & Edge Cases:** Type-only alias; throws no runtime errors.

```ts
export type MetricAttributes = Readonly<Record<string, MetricAttributeValue>>;
```

**Related APIs:** [`MetricAttributeValue`](#metricattributevalue) · [`Counter`](#counter) · [`UpDownCounter`](#updowncounter) · [`Histogram`](#histogram)

### `MetricAttributeValue`

- **Import:** `import type { MetricAttributeValue } from "@rovixjs-internal/observability";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Allowed primitive value types (string, number, or boolean) for metric attribute labels.
- **Behavior & Lifecycle:** Converted via String(value) for series keying and escaped during Prometheus text serialization.
- **Errors & Edge Cases:** Type-only union; throws no runtime errors.

```ts
export type MetricAttributeValue = string | number | boolean;
```

**Related APIs:** [`MetricAttributes`](#metricattributes) · [`SpanAttributeValue`](#spanattributevalue)

### `MetricExporter`

- **Import:** `import type { MetricExporter } from "@rovixjs-internal/observability";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Contract for exporting collected MetricSnapshot batches with flush and shutdown lifecycle hooks.
- **Behavior & Lifecycle:** Invoked by MetricsRegistry.flush() and shutdown(); export/forceFlush/shutdown may return void or Promise<void>.
- **Errors & Edge Cases:** MetricsRegistry catches and suppresses exporter errors during flush() and shutdown().

```ts
export interface MetricExporter {
    export(metrics: readonly MetricSnapshot[]): Promise<void> | void;
    shutdown(): Promise<void> | void;
    forceFlush(): Promise<void> | void;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `export` | Required | `(metrics: readonly MetricSnapshot[]) => Promise<void> \| void` | Persists or transmits a batch of MetricSnapshot records. |
| `shutdown` | Required | `() => Promise<void> \| void` | Releases exporter connections or timers gracefully. |
| `forceFlush` | Required | `() => Promise<void> \| void` | Flushes pending metric exports synchronously or asynchronously. |

**Related APIs:** [`InMemoryMetricExporter`](#inmemorymetricexporter) · [`ConsoleMetricExporter`](#consolemetricexporter) · [`MetricsRegistry`](#metricsregistry) · [`MetricSnapshot`](#metricsnapshot)

### `MetricOptions`

- **Import:** `import type { MetricOptions } from "@rovixjs-internal/observability";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Metadata options specifying an optional human description and measurement unit for a metric instrument.
- **Behavior & Lifecycle:** Used when creating counters and gauges; description is emitted as # HELP in formatPrometheus() when non-empty.
- **Errors & Edge Cases:** Type-only interface; throws no runtime errors.

```ts
export interface MetricOptions {
    readonly description?: string | undefined;
    readonly unit?: string | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `description` | Optional | `string \| undefined` | Optional human-readable metric summary string. |
| `unit` | Optional | `string \| undefined` | Optional measurement unit label. |

**Related APIs:** [`HistogramOptions`](#histogramoptions) · [`MetricsRegistry`](#metricsregistry) · [`Counter`](#counter) · [`UpDownCounter`](#updowncounter)

### `METRICS_TOKEN`

- **Import:** `import { METRICS_TOKEN } from "@rovixjs-internal/observability";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** DI injection token binding the singleton MetricsRegistry provided by createObservabilityFeature().
- **Behavior & Lifecycle:** Created via createToken<MetricsRegistry>("observability.metrics") from @rovixjs-internal/core.
- **Errors & Edge Cases:** Throws no runtime errors.

```ts
export declare const METRICS_TOKEN: Token<MetricsRegistry>;
```

**Related APIs:** [`createObservabilityFeature`](#createobservabilityfeature) · [`OBSERVABILITY_TOKEN`](#observabilitytoken) · [`TRACER_TOKEN`](#tracertoken) · [`MetricsRegistry`](#metricsregistry)

### `MetricSnapshot`

- **Import:** `import type { MetricSnapshot } from "@rovixjs-internal/observability";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Immutable snapshot of a single named metric instrument containing its type, metadata, and all recorded label series.
- **Behavior & Lifecycle:** Returned by MetricsRegistry.getMetrics() and consumed by MetricExporter.export() and formatPrometheus().
- **Errors & Edge Cases:** Type-only interface; throws no runtime errors.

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

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Required | `string` | Metric series name. |
| `type` | Required | `MetricType` | Instrument kind (counter \| up_down_counter \| gauge \| histogram). |
| `description` | Optional | `string \| undefined` | Optional instrument description. |
| `unit` | Optional | `string \| undefined` | Optional measurement unit. |
| `values` | Required | `readonly (CounterValueSnapshot \| HistogramValueSnapshot)[]` | Point-in-time CounterValueSnapshot or HistogramValueSnapshot entries. |

**Related APIs:** [`MetricType`](#metrictype) · [`CounterValueSnapshot`](#countervaluesnapshot) · [`HistogramValueSnapshot`](#histogramvaluesnapshot) · [`formatPrometheus`](#formatprometheus)

### `MetricsRegistry`

- **Import:** `import { MetricsRegistry } from "@rovixjs-internal/observability";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Registry creating and caching Counter, Gauge (UpDownCounter), and Histogram instruments with cardinality protection and exporter flushing.
- **Behavior & Lifecycle:** Caches instruments per type by name (returning existing instances on repeat create* calls without updating options), enforces maxCardinality per instrument using an overflow bucket ({ overflow: "true" }), exposes frozen MetricSnapshot lists via getMetrics(), resets series via reset(), and exports via flush()/shutdown().
- **Errors & Edge Cases:** CounterImpl.add() throws an Error if value < 0; flush() and shutdown() catch and suppress exporter errors.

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

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `options` | Optional | `MetricsRegistryOptions` | Optional MetricsRegistryOptions specifying maxCardinality (default 1000) and exporters (default []). |

**Members:**

| Member | Kind | Type / Signature | Description |
| --- | --- | --- | --- |
| `createCounter` | method | `createCounter(name: string, options?: MetricOptions): Counter` | Creates or returns a monotonic Counter instrument. |
| `createGauge` | method | `createGauge(name: string, options?: MetricOptions): Gauge` | Creates or returns an UpDownCounter / gauge tracking reversible values. |
| `createHistogram` | method | `createHistogram(name: string, options?: HistogramOptions): Histogram` | Creates or returns a bucketed Histogram distribution instrument. |
| `getMetrics` | method | `getMetrics(): readonly MetricSnapshot[]` | Captures a frozen array of MetricSnapshot records across all instruments. |
| `flush` | method | `flush(): Promise<void>` | Exports current metric snapshots through configured MetricExporter targets. |
| `reset` | method | `reset(): void` | Clears recorded series values across registered metrics. |
| `shutdown` | method | `shutdown(): Promise<void>` | Flushes final metrics and shuts down all attached exporters. |

**Example:**

```ts
import { formatPrometheus, MetricsRegistry } from "@rovixjs-internal/observability";

const registry = new MetricsRegistry({ maxCardinality: 200 });
const counter = registry.createCounter("jobs_processed_total");
counter.add(1, { queue: "emails" });
console.log(formatPrometheus(registry));
```

**Related APIs:** [`MetricsRegistryOptions`](#metricsregistryoptions) · [`Counter`](#counter) · [`Gauge`](#gauge) · [`Histogram`](#histogram) · [`formatPrometheus`](#formatprometheus)

### `MetricsRegistryOptions`

- **Import:** `import type { MetricsRegistryOptions } from "@rovixjs-internal/observability";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Configuration options for MetricsRegistry controlling per-instrument label cardinality limits and MetricExporter targets.
- **Behavior & Lifecycle:** Passed to new MetricsRegistry(); defaults maxCardinality to 1000 and exporters to [].
- **Errors & Edge Cases:** Type-only interface; throws no runtime errors.

```ts
export interface MetricsRegistryOptions {
    readonly maxCardinality?: number | undefined;
    readonly exporters?: readonly MetricExporter[] | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `maxCardinality` | Optional | `number \| undefined` | Unique label series limit per metric before collapsing overflow attributes. |
| `exporters` | Optional | `readonly MetricExporter[] \| undefined` | MetricExporter targets invoked on flush() / shutdown(). |

**Related APIs:** [`MetricsRegistry`](#metricsregistry) · [`MetricExporter`](#metricexporter)

### `MetricType`

- **Import:** `import type { MetricType } from "@rovixjs-internal/observability";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Union of supported metric instrument types: "counter", "gauge", or "histogram".
- **Behavior & Lifecycle:** Discriminator on MetricSnapshot determining value snapshot layout and Prometheus # TYPE exposition.
- **Errors & Edge Cases:** Type-only union; throws no runtime errors.

```ts
export type MetricType = "counter" | "gauge" | "histogram";
```

**Related APIs:** [`MetricSnapshot`](#metricsnapshot) · [`formatPrometheus`](#formatprometheus)

### `observability`

- **Import:** `import { observability } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Creates RovixJS HTTP middleware that manages W3C trace propagation, server spans, request metrics, logger correlation, and abort tracking.
- **Behavior & Lifecycle:** Extracts traceparent/tracestate, starts SpanKind.SERVER span (sanitizing query strings with redactQueryKeys), attaches span/trace/metrics to context & request, correlates child logger { spanId, traceId }, tracks http.server.request.count, duration, active_requests, and errors.count, listens for request.signal abort, runs next() inside runWithSpan(), updates span name to "<METHOD> <route.path|UNMATCHED>", and injects lowercase traceparent/tracestate headers unless propagateResponseHeaders is false.
- **Returns:** An HttpMiddleware<TContext> tracing each request and optionally propagating response trace headers.
- **Errors & Edge Cases:** Catches and rethrows errors from next() after recording the exception, setting HTTP 500 attributes/metrics, and ending the span; note asyncLocalStorage/redactHeaders/recordRequestSize/recordResponseSize on ObservabilityOptions are not applied by this middleware.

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

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `options` | Optional | `ObservabilityOptions \| ObservabilityManager` | Optional ObservabilityOptions or pre-built ObservabilityManager (defaults to {}). |

**Example:**

```ts
import type { HttpRequest } from "@rovixjs-internal/http";
import { createNodeHttpApplication } from "@rovixjs-internal/node";
import { observability } from "@rovixjs-internal/observability";

const app = createNodeHttpApplication({
  http: { port: 0 },
  observability: observability<{ readonly request: HttpRequest }>({ serviceName: "svc" }),
});
void app;
```

**Related APIs:** [`createObservabilityManager`](#createobservabilitymanager) · [`attachObservability`](#attachobservability) · [`ObservabilityOptions`](#observabilityoptions) · [`runWithSpan`](#runwithspan) · [`parseTraceParent`](#parsetraceparent)

### `OBSERVABILITY_TOKEN`

- **Import:** `import { OBSERVABILITY_TOKEN } from "@rovixjs-internal/observability";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** DI injection token binding the singleton ObservabilityManager provided by createObservabilityFeature().
- **Behavior & Lifecycle:** Created via createToken<ObservabilityManager>("observability.manager") from @rovixjs-internal/core.
- **Errors & Edge Cases:** Throws no runtime errors.

```ts
export declare const OBSERVABILITY_TOKEN: Token<ObservabilityManager>;
```

**Related APIs:** [`createObservabilityFeature`](#createobservabilityfeature) · [`TRACER_TOKEN`](#tracertoken) · [`METRICS_TOKEN`](#metricstoken) · [`ObservabilityManager`](#observabilitymanager)

### `ObservabilityFeatureOptions`

- **Import:** `import type { ObservabilityFeatureOptions } from "@rovixjs-internal/observability";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Options extending ObservabilityOptions for customizing the DI feature created by createObservabilityFeature().
- **Behavior & Lifecycle:** Adds optional name, global, and pre-constructed manager fields to ObservabilityOptions.
- **Errors & Edge Cases:** Type-only interface; throws no runtime errors.

```ts
export interface ObservabilityFeatureOptions extends ObservabilityOptions {
    readonly name?: string | undefined;
    readonly global?: boolean | undefined;
    readonly manager?: ObservabilityManager | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Optional | `string \| undefined` | Optional feature identifier overriding default "observability". |
| `global` | Optional | `boolean \| undefined` | Exposes OBSERVABILITY_TOKEN, TRACER_TOKEN, and METRICS_TOKEN globally when true. |
| `manager` | Optional | `ObservabilityManager \| undefined` | Existing ObservabilityManager instance bound into Core DI lifecycle. |

**Related APIs:** [`createObservabilityFeature`](#createobservabilityfeature) · [`ObservabilityOptions`](#observabilityoptions) · [`ObservabilityManager`](#observabilitymanager)

### `ObservabilityManager`

- **Import:** `import type { ObservabilityManager } from "@rovixjs-internal/observability";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Coordinator interface exposing a Tracer, MetricsRegistry, and asynchronous forceFlush() and shutdown() methods.
- **Behavior & Lifecycle:** Returned by createObservabilityManager() and attachObservability(), and accepted directly by observability() and createObservabilityFeature().
- **Errors & Edge Cases:** Type-only interface; throws no runtime errors.

```ts
export interface ObservabilityManager {
    readonly tracer: Tracer;
    readonly metrics: MetricsRegistry;
    shutdown(): Promise<void>;
    forceFlush(): Promise<void>;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `tracer` | Required | `Tracer` | Configured Tracer instance starting request and custom spans. |
| `metrics` | Required | `MetricsRegistry` | Configured MetricsRegistry collecting request and domain metrics. |
| `shutdown` | Required | `() => Promise<void>` | Flushes and shuts down tracer processors and metrics exporters in order. |
| `forceFlush` | Required | `() => Promise<void>` | Forces immediate export across active span processors and metrics exporters. |

**Related APIs:** [`createObservabilityManager`](#createobservabilitymanager) · [`attachObservability`](#attachobservability) · [`observability`](#observability) · [`createObservabilityFeature`](#createobservabilityfeature)

### `ObservabilityOptions`

- **Import:** `import type { ObservabilityOptions } from "@rovixjs-internal/observability";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Configuration object accepted by createObservabilityManager(), observability(), attachObservability(), and createObservabilityFeature().
- **Behavior & Lifecycle:** Configures serviceName, sampler, spanProcessors, spanExporters, metricExporters, propagateResponseHeaders, redactQueryKeys, and maxMetricCardinality. Note: redactHeaders, recordRequestSize, recordResponseSize, and asyncLocalStorage are declared on this interface in contracts.ts but are not read by middleware.ts.
- **Errors & Edge Cases:** Type-only interface; throws no runtime errors.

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

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `serviceName` | Optional | `string \| undefined` | Service name attribute attached to emitted spans and metrics. |
| `sampler` | Optional | `Sampler \| undefined` | Trace sampling strategy (defaults to ParentBasedSampler). |
| `spanProcessors` | Optional | `readonly SpanProcessor[] \| undefined` | Explicit SpanProcessor instances receiving span lifecycle events. |
| `spanExporters` | Optional | `readonly SpanExporter[] \| undefined` | SpanExporter targets automatically wrapped in Simple/Batch processors. |
| `metricExporters` | Optional | `readonly MetricExporter[] \| undefined` | MetricExporter targets attached to MetricsRegistry. |
| `propagateResponseHeaders` | Optional | `boolean \| undefined` | Writes W3C traceparent/tracestate headers onto HTTP responses when true. |
| `redactHeaders` | Optional | `readonly string[] \| undefined` | Sensitive request headers omitted from captured span attributes. |
| `redactQueryKeys` | Optional | `readonly string[] \| undefined` | Query parameter keys redacted in span URL attributes. |
| `recordRequestSize` | Optional | `boolean \| undefined` | Records request size metric bytes when Content-Length is available. |
| `recordResponseSize` | Optional | `boolean \| undefined` | Records response size metric bytes for emitted bodies. |
| `maxMetricCardinality` | Optional | `number \| undefined` | Cardinality cap forwarded to MetricsRegistryOptions. |
| `asyncLocalStorage` | Optional | `boolean \| undefined` | Enables AsyncLocalStorage active span tracking during requests. |

**Related APIs:** [`createObservabilityManager`](#createobservabilitymanager) · [`observability`](#observability) · [`attachObservability`](#attachobservability) · [`ObservabilityFeatureOptions`](#observabilityfeatureoptions)

### `PARENT_BASED`

- **Import:** `import { PARENT_BASED } from "@rovixjs-internal/observability";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Frozen singleton ParentBasedSampler defaulting root traces to AlwaysOnSampler.
- **Behavior & Lifecycle:** Default sampler used by new Tracer() when no sampler option is supplied.
- **Errors & Edge Cases:** Frozen instance; property assignment throws TypeError in strict mode.

```ts
export declare const PARENT_BASED: Readonly<ParentBasedSampler>;
```

**Related APIs:** [`ParentBasedSampler`](#parentbasedsampler) · [`Tracer`](#tracer) · [`ALWAYS_ON`](#alwayson) · [`ALWAYS_OFF`](#alwaysoff)

### `ParentBasedSampler`

- **Import:** `import { ParentBasedSampler } from "@rovixjs-internal/observability";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Sampler that propagates a parent TraceContext's sampled bit when present, or delegates root spans to a fallback sampler.
- **Behavior & Lifecycle:** When parentContext is defined, samples if (parentContext.traceFlags & 0x01) === 0x01 and drops otherwise without distinguishing remote vs local parents; when undefined, calls root.shouldSample().
- **Errors & Edge Cases:** Propagates errors only if a custom root sampler throws.

```ts
export declare class ParentBasedSampler implements Sampler {
    #private;
    constructor(options?: {
        root?: Sampler;
    });
    shouldSample(parentContext: TraceContext | undefined, traceId: string, spanName: string, spanKind: SpanKind, attributes?: Readonly<Record<string, SpanAttributeValue>>): SamplingResult;
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `options` | Optional | `{ root?: Sampler; }` | Optional configuration object containing root?: Sampler (defaults to new AlwaysOnSampler()). |

**Members:**

| Member | Kind | Type / Signature | Description |
| --- | --- | --- | --- |
| `shouldSample` | method | `shouldSample(parentContext: TraceContext \| undefined, traceId: string, spanName: string, spanKind: SpanKind, attributes?: Readonly<Record<string, SpanAttributeValue>>): SamplingResult` | Respects incoming sampled parent TraceContext, falling back to rootSampler otherwise. |

**Related APIs:** [`PARENT_BASED`](#parentbased) · [`AlwaysOnSampler`](#alwaysonsampler) · [`TraceIdRatioBasedSampler`](#traceidratiobasedsampler) · [`Sampler`](#sampler)

### `parseTraceParent`

- **Import:** `import { parseTraceParent } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Parses and validates a W3C traceparent HTTP header value into an immutable remote TraceContext.
- **Behavior & Lifecycle:** Trims input, requires length >= 55, rejects version "ff", enforces exact 55-char length for version "00" (allowing trailing -... fields on other non-ff versions), rejects all-zero traceId or parentSpanId, and parses 2-hex traceFlags.
- **Returns:** A frozen TraceContext with isRemote: true and lowercased traceId/spanId, or undefined if missing or invalid.
- **Errors & Edge Cases:** Never throws; returns undefined for undefined, non-string, malformed, version "ff", all-zero, or non-55-char v00 headers.

```ts
export declare function parseTraceParent(headerValue?: string | readonly string[]): TraceContext | undefined;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `headerValue` | Optional | `string \| readonly string[]` | Optional raw header string or array of header strings (only the first element is inspected when an array). |

**Related APIs:** [`serializeTraceParent`](#serializetraceparent) · [`parseTraceState`](#parsetracestate) · [`TraceContext`](#tracecontext) · [`observability`](#observability)

### `parseTraceState`

- **Import:** `import { parseTraceState } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Parses and sanitizes a W3C tracestate HTTP header into a bounded comma-separated list of key=value members.
- **Behavior & Lifecycle:** Joins array headers with ",", trims whitespace, rejects total trimmed length === 0 or > 512, splits on ",", retains trimmed entries containing "=", and slices to at most 32 members.
- **Returns:** A normalized comma-separated tracestate string (at most 32 members), or undefined if empty, >512 chars, or without valid key=value pairs.
- **Errors & Edge Cases:** Never throws; returns undefined on invalid or oversized (>512 chars) inputs without validating strict key/value character sets.

```ts
export declare function parseTraceState(headerValue?: string | readonly string[]): string | undefined;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `headerValue` | Optional | `string \| readonly string[]` | Optional raw tracestate string or array of header strings (joined with commas when an array). |

**Related APIs:** [`parseTraceParent`](#parsetraceparent) · [`TraceContext`](#tracecontext) · [`observability`](#observability)

### `ReadableSpan`

- **Import:** `import type { ReadableSpan } from "@rovixjs-internal/observability";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Read-only view of a span exposed to processors and exporters when a span completes.
- **Behavior & Lifecycle:** Passed to SpanProcessor.onEnd() and SpanExporter.export() containing timing, status, attributes, events, and spanContext.
- **Errors & Edge Cases:** Type-only interface; throws no runtime errors.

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

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Required | `string` | Span operation name. |
| `kind` | Required | `SpanKind` | SpanKind role (INTERNAL \| SERVER \| CLIENT \| PRODUCER \| CONSUMER). |
| `spanContext` | Required | `TraceContext` | W3C TraceContext holding traceId, spanId, and flags. |
| `parentSpanId` | Optional | `string \| undefined` | Parent span ID string when created inside an active parent trace. |
| `startTime` | Required | `number` | High-resolution start timestamp in milliseconds. |
| `endTime` | Optional | `number \| undefined` | End timestamp in milliseconds once end() is called. |
| `durationMs` | Optional | `number \| undefined` | Computed span execution duration in milliseconds once ended. |
| `status` | Required | `SpanStatus` | Final SpanStatus code and optional error message. |
| `attributes` | Required | `SpanAttributes` | Frozen key-value SpanAttributes map attached to the span. |
| `events` | Required | `readonly SpanEvent[]` | Chronological SpanEvent annotations recorded during span lifetime. |
| `ended` | Required | `boolean` | True once end() has finalized this span. |

**Related APIs:** [`Span`](#span) · [`SpanImpl`](#spanimpl) · [`SpanProcessor`](#spanprocessor) · [`SpanExporter`](#spanexporter)

### `redactSecretsInString`

- **Import:** `import { redactSecretsInString } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Masks Bearer tokens and userinfo credentials inside URL connection strings within arbitrary text such as error messages or stack traces.
- **Behavior & Lifecycle:** Applies case-insensitive Bearer token regex and scheme://user:pass@ credential regex sequentially; used automatically by SpanImpl.recordException().
- **Returns:** A string with Bearer tokens replaced by "Bearer [REDACTED]" and scheme://user:pass@ credentials replaced by "scheme://[REDACTED]:[REDACTED]@"; returns empty string if text is empty.
- **Errors & Edge Cases:** Throws TypeError if text is not a string (e.g. undefined at runtime).

```ts
export declare function redactSecretsInString(text: string): string;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `text` | Required | `string` | Input string to scan and redact. |

**Related APIs:** [`SpanImpl`](#spanimpl) · [`sanitizeUrl`](#sanitizeurl) · [`sanitizeHeaders`](#sanitizeheaders)

### `runWithSpan`

- **Import:** `import { runWithSpan } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Executes a callback with the given Span bound into AsyncLocalStorage when AsyncLocalStorage is enabled.
- **Behavior & Lifecycle:** Runs asyncLocalStorageInstance.run(span, fn) when ALS is enabled; otherwise invokes fn() directly without AsyncLocalStorage overhead.
- **Returns:** The return value or Promise returned by fn.
- **Errors & Edge Cases:** Propagates any error thrown or rejected by fn.

```ts
export declare function runWithSpan<T>(span: Span, fn: () => T | Promise<T>): T | Promise<T>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `span` | Required | `Span` | Span instance to bind as the current store for the duration of fn. |
| `fn` | Required | `() => T \| Promise<T>` | Synchronous or asynchronous callback to execute. |

**Example:**

```ts
import { runWithSpan, Tracer } from "@rovixjs-internal/observability";

const tracer = new Tracer("orders-api");
const span = tracer.startSpan("work");
await runWithSpan(span, () => "done");
span.end();
```

**Related APIs:** [`enableAsyncLocalStorage`](#enableasynclocalstorage) · [`getCurrentSpan`](#getcurrentspan) · [`observability`](#observability)

### `Sampler`

- **Import:** `import type { Sampler } from "@rovixjs-internal/observability";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Contract for deciding whether a new span should be dropped, recorded only, or recorded and sampled.
- **Behavior & Lifecycle:** Called by Tracer.startSpan() via shouldSample(parentContext, traceId, spanName, spanKind, attributes) returning a SamplingResult.
- **Errors & Edge Cases:** Type-only interface; exceptions from custom samplers propagate out of Tracer.startSpan().

```ts
export interface Sampler {
    shouldSample(parentContext: TraceContext | undefined, traceId: string, spanName: string, spanKind: SpanKind, attributes?: Readonly<Record<string, SpanAttributeValue>>): SamplingResult;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `shouldSample` | Required | `(parentContext: TraceContext \| undefined, traceId: string, spanName: string, spanKind: SpanKind, attributes?: Readonly<Record<string, SpanAttributeValue>>) => SamplingResult` | Decides whether a span should be dropped or recorded based on parent context and attributes. |

**Related APIs:** [`SamplingResult`](#samplingresult) · [`SamplingDecision`](#samplingdecision) · [`AlwaysOnSampler`](#alwaysonsampler) · [`AlwaysOffSampler`](#alwaysoffsampler) · [`ParentBasedSampler`](#parentbasedsampler) · [`TraceIdRatioBasedSampler`](#traceidratiobasedsampler)

### `SamplingDecision`

- **Import:** `import { SamplingDecision } from "@rovixjs-internal/observability";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Frozen enum-like constant mapping NOT_RECORD (0), RECORD_ONLY (1), and RECORD_AND_SAMPLE (2).
- **Behavior & Lifecycle:** Tracer maps RECORD_AND_SAMPLE to traceFlags 0x01 and sets SpanImpl recording=true unless decision is NOT_RECORD.
- **Errors & Edge Cases:** Frozen object; property mutation throws TypeError in strict mode.

```ts
export declare const SamplingDecision: {
    readonly NOT_RECORD: 0;
    readonly RECORD_ONLY: 1;
    readonly RECORD_AND_SAMPLE: 2;
};
export type SamplingDecision = (typeof SamplingDecision)[keyof typeof SamplingDecision];
```

**Related APIs:** [`SamplingResult`](#samplingresult) · [`Sampler`](#sampler) · [`Tracer`](#tracer)

### `SamplingResult`

- **Import:** `import type { SamplingResult } from "@rovixjs-internal/observability";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Output returned by Sampler.shouldSample() specifying the SamplingDecision and optional extra span attributes.
- **Behavior & Lifecycle:** Tracer merges SamplingResult.attributes over SpanOptions.attributes when creating SpanImpl.
- **Errors & Edge Cases:** Type-only interface; throws no runtime errors.

```ts
export interface SamplingResult {
    readonly decision: SamplingDecision;
    readonly attributes?: Readonly<Record<string, SpanAttributeValue>> | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `decision` | Required | `SamplingDecision` | SamplingDecision enum outcome (DROP \| RECORD_ONLY \| RECORD_AND_SAMPLE). |
| `attributes` | Optional | `Readonly<Record<string, SpanAttributeValue>> \| undefined` | Optional static attributes appended automatically onto sampled spans. |

**Related APIs:** [`Sampler`](#sampler) · [`SamplingDecision`](#samplingdecision) · [`Tracer`](#tracer)

### `sanitizeHeaders`

- **Import:** `import { sanitizeHeaders } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Normalizes HTTP header keys to lowercase and replaces sensitive header values with "[REDACTED]".
- **Behavior & Lifecycle:** Joins array values with ", ", converts numbers/booleans via String(), and serializes other objects via JSON.stringify().
- **Returns:** A null-prototype Record<string, string> with undefined entries omitted and sensitive headers set to "[REDACTED]".
- **Errors & Edge Cases:** JSON.stringify() throws TypeError on non-redacted object header values containing circular references or BigInt.

```ts
export declare function sanitizeHeaders(headers: Readonly<Record<string, unknown>>, redactHeaderNames?: readonly string[]): Record<string, string>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `headers` | Required | `Readonly<Record<string, unknown>>` | Header record whose own enumerable properties are copied and normalized. |
| `redactHeaderNames` | Optional | `readonly string[]` | Optional header names to mask case-insensitively; defaults to DEFAULT_REDACT_HEADERS. |

**Related APIs:** [`DEFAULT_REDACT_HEADERS`](#defaultredactheaders) · [`sanitizeUrl`](#sanitizeurl) · [`sanitizeQueryString`](#sanitizequerystring)

### `sanitizeQueryString`

- **Import:** `import { sanitizeQueryString } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Redacts sensitive query parameter values in a URL query string with "[REDACTED]".
- **Behavior & Lifecycle:** Parses clean query via URLSearchParams and sets matching keys to "[REDACTED]", which URLSearchParams percent-encodes on serialization when modified.
- **Returns:** Empty string if empty or "?", the original query string (without leading "?") if no keys match, or URLSearchParams.toString() with matched values set to "[REDACTED]".
- **Errors & Edge Cases:** Throws TypeError if queryString is not a string or redactKeys is not iterable.

```ts
export declare function sanitizeQueryString(queryString: string, redactKeys?: readonly string[]): string;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `queryString` | Required | `string` | Raw query string with or without a leading "?". |
| `redactKeys` | Optional | `readonly string[]` | Optional query parameter names to redact case-insensitively; defaults to DEFAULT_REDACT_QUERY_KEYS. |

**Related APIs:** [`DEFAULT_REDACT_QUERY_KEYS`](#defaultredactquerykeys) · [`sanitizeUrl`](#sanitizeurl) · [`observability`](#observability)

### `sanitizeUrl`

- **Import:** `import { sanitizeUrl } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Strips basic-auth credentials and redacts sensitive query parameters from a full URL or relative request path.
- **Behavior & Lifecycle:** Fast-paths returning url unchanged if neither "?" nor "@" appears; otherwise parses via new URL(url, "http://localhost"), clears username/password, and sanitizes search via sanitizeQueryString().
- **Returns:** Sanitized full URL (when starting with http:// or https://) or sanitized pathname+search for relative URLs.
- **Errors & Edge Cases:** Catches URL parse errors and falls back to splitting at the first "?" and calling sanitizeQueryString() (basic-auth credentials without a valid URL are not stripped in that fallback).

```ts
export declare function sanitizeUrl(url: string, redactKeys?: readonly string[]): string;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `url` | Required | `string` | Full http/https URL or relative path+query string to sanitize. |
| `redactKeys` | Optional | `readonly string[]` | Optional query parameter names to redact; defaults to DEFAULT_REDACT_QUERY_KEYS. |

**Related APIs:** [`sanitizeQueryString`](#sanitizequerystring) · [`DEFAULT_REDACT_QUERY_KEYS`](#defaultredactquerykeys) · [`redactSecretsInString`](#redactsecretsinstring)

### `serializeTraceParent`

- **Import:** `import { serializeTraceParent } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Serializes a TraceContext into a W3C traceparent version 00 header string.
- **Behavior & Lifecycle:** Masks traceFlags with 0xff and zero-pads to 2 lowercase hex digits; always writes version "00".
- **Returns:** A traceparent header formatted as "00-<traceId>-<spanId>-<2-hex-flags>".
- **Errors & Edge Cases:** Does not validate context.traceId or context.spanId format; invalid IDs are interpolated verbatim.

```ts
export declare function serializeTraceParent(context: TraceContext): string;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `context` | Required | `TraceContext` | TraceContext whose traceId, spanId, and traceFlags are formatted. |

**Related APIs:** [`parseTraceParent`](#parsetraceparent) · [`TraceContext`](#tracecontext) · [`observability`](#observability)

### `setActiveSpan`

- **Import:** `import { setActiveSpan } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented
- **Purpose:** Attaches an active Span and its TraceContext to a target object via WeakMap and an enumerable "span" property.
- **Behavior & Lifecycle:** Stores span in activeSpanStore WeakMap, calls setTraceContext(target, span.spanContext), and defines target.span when target is extensible and lacks own "span".
- **Returns:** void.
- **Errors & Edge Cases:** Catches property definition errors (e.g. non-extensible objects) and falls back to WeakMap storage; WeakMap.set throws TypeError if target is not an object.

```ts
export declare function setActiveSpan(target: object, span: Span): void;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `target` | Required | `object` | Target context or request object. |
| `span` | Required | `Span` | Active Span to associate with target. |

**Related APIs:** [`getActiveSpan`](#getactivespan) · [`hasActiveSpan`](#hasactivespan) · [`setTraceContext`](#settracecontext)

### `setMetricsRegistry`

- **Import:** `import { setMetricsRegistry } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented
- **Purpose:** Attaches a MetricsRegistry to a target object via WeakMap and an enumerable "metrics" property.
- **Behavior & Lifecycle:** Stores registry in metricsRegistryStore WeakMap and defines target.metrics when target is extensible and lacks own "metrics".
- **Returns:** void.
- **Errors & Edge Cases:** Catches property definition errors and retains WeakMap entry; WeakMap.set throws TypeError if target is not an object.

```ts
export declare function setMetricsRegistry(target: object, registry: MetricsRegistry): void;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `target` | Required | `object` | Target context or request object. |
| `registry` | Required | `MetricsRegistry` | MetricsRegistry instance to associate with target. |

**Related APIs:** [`getMetricsRegistry`](#getmetricsregistry) · [`MetricsRegistry`](#metricsregistry) · [`observability`](#observability)

### `setTraceContext`

- **Import:** `import { setTraceContext } from "@rovixjs-internal/observability";`
- **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented
- **Purpose:** Attaches a TraceContext to a target object via WeakMap and an enumerable "trace" property.
- **Behavior & Lifecycle:** Stores context in traceContextStore WeakMap and defines target.trace when target is extensible and lacks own "trace".
- **Returns:** void.
- **Errors & Edge Cases:** Catches property definition errors and retains WeakMap entry; WeakMap.set throws TypeError if target is not an object.

```ts
export declare function setTraceContext(target: object, context: TraceContext): void;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `target` | Required | `object` | Target context or request object. |
| `context` | Required | `TraceContext` | TraceContext to associate with target. |

**Related APIs:** [`getTraceContext`](#gettracecontext) · [`setActiveSpan`](#setactivespan) · [`TraceContext`](#tracecontext)

### `SimpleSpanProcessor`

- **Import:** `import { SimpleSpanProcessor } from "@rovixjs-internal/observability";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** SpanProcessor that immediately forwards each completed span to its configured SpanExporter on span end.
- **Behavior & Lifecycle:** Default processor wrapper used by createObservabilityManager() for spanExporters; onStart() is a no-op, onEnd() invokes exporter.export([span]) without awaiting, and shutdown()/forceFlush() forward to the exporter idempotently.
- **Errors & Edge Cases:** Catches and suppresses synchronous errors in onEnd() and async errors in forceFlush()/shutdown().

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

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `exporter` | Required | `SpanExporter` | SpanExporter receiving single-element [span] arrays upon span end. |

**Members:**

| Member | Kind | Type / Signature | Description |
| --- | --- | --- | --- |
| `onStart` | method | `onStart(): void` | No-op onStart lifecycle callback. |
| `onEnd` | method | `onEnd(span: ReadableSpan): void` | Exports each completed span immediately on end(). |
| `shutdown` | method | `shutdown(): Promise<void>` | Shuts down the underlying SpanExporter cleanly. |
| `forceFlush` | method | `forceFlush(): Promise<void>` | Forces flush on the underlying SpanExporter. |

**Related APIs:** [`BatchSpanProcessor`](#batchspanprocessor) · [`SpanProcessor`](#spanprocessor) · [`SpanExporter`](#spanexporter) · [`createObservabilityManager`](#createobservabilitymanager)

### `Span`

- **Import:** `import type { Span } from "@rovixjs-internal/observability";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Mutable span interface extending ReadableSpan with methods to annotate attributes, events, exceptions, status, and end timing.
- **Behavior & Lifecycle:** Returned by Tracer.startSpan() and passed to startActiveSpan() callbacks; mutators return this for chaining.
- **Errors & Edge Cases:** Type-only interface; implemented by SpanImpl.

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

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `updateName` | Required | `(name: string) => this` | Updates the span name dynamically while still recording. |
| `setAttribute` | Required | `(key: string, value: SpanAttributeValue) => this` | Sets a single typed attribute key-value pair on the span. |
| `setAttributes` | Required | `(attributes: Record<string, SpanAttributeValue>) => this` | Merges multiple typed attributes onto the span. |
| `setStatus` | Required | `(status: SpanStatus) => this` | Sets final SpanStatus code (OK/ERROR) and optional message. |
| `recordException` | Required | `(exception: unknown, time?: number) => this` | Captures exception details and stack event without halting execution. |
| `addEvent` | Required | `(name: string, attributes?: Record<string, unknown>, time?: number) => this` | Appends a named point-in-time event annotation onto the span. |
| `end` | Required | `(endTime?: number) => void` | Marks the span complete, computes duration, and triggers processors. |
| `isRecording` | Required | `() => boolean` | Returns true if this span is sampled and has not ended. |

**Related APIs:** [`ReadableSpan`](#readablespan) · [`SpanImpl`](#spanimpl) · [`Tracer`](#tracer) · [`SpanOptions`](#spanoptions)

### `SpanAttributes`

- **Import:** `import type { SpanAttributes } from "@rovixjs-internal/observability";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Readonly record mapping span attribute names to valid SpanAttributeValue values.
- **Behavior & Lifecycle:** Returned as a frozen shallow copy by SpanImpl.attributes.
- **Errors & Edge Cases:** Type-only alias; throws no runtime errors.

```ts
export type SpanAttributes = Readonly<Record<string, SpanAttributeValue>>;
```

**Related APIs:** [`SpanAttributeValue`](#spanattributevalue) · [`ReadableSpan`](#readablespan) · [`SpanOptions`](#spanoptions)

### `SpanAttributeValue`

- **Import:** `import type { SpanAttributeValue } from "@rovixjs-internal/observability";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Supported scalar or homogeneous readonly array primitive types for span attributes.
- **Behavior & Lifecycle:** Permits string, number, boolean, readonly string[], readonly number[], or readonly boolean[].
- **Errors & Edge Cases:** Type-only union; throws no runtime errors.

```ts
export type SpanAttributeValue = string | number | boolean | readonly string[] | readonly number[] | readonly boolean[];
```

**Related APIs:** [`SpanAttributes`](#spanattributes) · [`MetricAttributeValue`](#metricattributevalue)

### `SpanEvent`

- **Import:** `import type { SpanEvent } from "@rovixjs-internal/observability";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Timestamped named event entry attached to a span with optional event attributes.
- **Behavior & Lifecycle:** Created via Span.addEvent() and Span.recordException() (using event name "exception") with performance.now() default timestamps.
- **Errors & Edge Cases:** Type-only interface; throws no runtime errors.

```ts
export interface SpanEvent {
    readonly name: string;
    readonly time: number;
    readonly attributes?: Readonly<Record<string, unknown>> | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Required | `string` | Event name (for example "exception" or "cache.miss"). |
| `time` | Required | `number` | Event timestamp in milliseconds. |
| `attributes` | Optional | `Readonly<Record<string, unknown>> \| undefined` | Optional structured attributes describing the event. |

**Related APIs:** [`Span`](#span) · [`ReadableSpan`](#readablespan) · [`SpanImpl`](#spanimpl)

### `SpanExporter`

- **Import:** `import type { SpanExporter } from "@rovixjs-internal/observability";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Contract for exporting batches of completed ReadableSpan records to a destination sink.
- **Behavior & Lifecycle:** Driven by SimpleSpanProcessor or BatchSpanProcessor through export(), forceFlush(), and shutdown().
- **Errors & Edge Cases:** Built-in SimpleSpanProcessor and BatchSpanProcessor catch and ignore exporter errors.

```ts
export interface SpanExporter {
    export(spans: readonly ReadableSpan[]): Promise<void> | void;
    shutdown(): Promise<void> | void;
    forceFlush(): Promise<void> | void;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `export` | Required | `(spans: readonly ReadableSpan[]) => Promise<void> \| void` | Delivers finished ReadableSpan batches to console, memory, or telemetry backends. |
| `shutdown` | Required | `() => Promise<void> \| void` | Closes exporter resources gracefully. |
| `forceFlush` | Required | `() => Promise<void> \| void` | Exports any buffered spans immediately. |

**Related APIs:** [`InMemorySpanExporter`](#inmemoryspanexporter) · [`ConsoleSpanExporter`](#consolespanexporter) · [`SimpleSpanProcessor`](#simplespanprocessor) · [`BatchSpanProcessor`](#batchspanprocessor)

### `SpanImpl`

- **Import:** `import { SpanImpl } from "@rovixjs-internal/observability";`
- **Kind:** `class` · **Stability:** Internal / Plumbing · **Status:** Implemented
- **Purpose:** Concrete Span implementation tracking timing, attributes, events, status, recording flag, and completion callback.
- **Behavior & Lifecycle:** Mutators (except updateName, which only checks !ended) no-op when ended or not recording; setStatus refuses to overwrite ERROR with non-ERROR; recordException redacts secrets in message/stacktrace, adds an "exception" event, and sets ERROR; end() is idempotent, rounds durationMs to 2 decimals, and invokes onEnd(this).
- **Errors & Edge Cases:** Does not throw during normal span operations; JSON.stringify failure on circular exception objects falls back to Object.prototype.toString.call().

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

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Required | `string` | Initial span name. |
| `spanContext` | Required | `TraceContext` | Immutable TraceContext assigned to this span. |
| `options` | Required | `{ parentSpanId?: string \| undefined; kind?: SpanKind \| undefined; startTime?: number \| undefined; recording?: boolean \| undefined; attributes?: Record<string, SpanAttributeValue> \| undefined; onEnd: (span: ReadableSpan) => void; }` | Span construction options including optional parentSpanId, kind (default INTERNAL), startTime (default performance.now()), recording (default true), attributes, and required onEnd callback. |

**Members:**

| Member | Kind | Type / Signature | Description |
| --- | --- | --- | --- |
| `name` | getter | `string` | Initial span name. |
| `updateName` | method | `updateName(value: string): this` | Updates the span name while recording. |
| `kind` | getter | `SpanKind` | SpanKind role assigned to this span. |
| `spanContext` | getter | `TraceContext` | Immutable TraceContext assigned to this span. |
| `parentSpanId` | getter | `string \| undefined` | Parent span ID if created under a parent trace. |
| `startTime` | getter | `number` | Span start timestamp in milliseconds. |
| `endTime` | getter | `number \| undefined` | Span completion timestamp once ended. |
| `durationMs` | getter | `number \| undefined` | Elapsed span duration in milliseconds. |
| `status` | getter | `SpanStatus` | Current SpanStatus record. |
| `attributes` | getter | `SpanAttributes` | Captured attributes map. |
| `events` | getter | `readonly SpanEvent[]` | Captured chronological events array. |
| `ended` | getter | `boolean` | True once end() has been called. |
| `isRecording` | method | `isRecording(): boolean` | True if sampled and open for mutation. |
| `setAttribute` | method | `setAttribute(key: string, value: SpanAttributeValue): this` | Sets a single span attribute. |
| `setAttributes` | method | `setAttributes(attributes: Record<string, SpanAttributeValue>): this` | Sets multiple span attributes. |
| `setStatus` | method | `setStatus(status: SpanStatus): this` | Sets the span status. |
| `recordException` | method | `recordException(exception: unknown, time?: number): this` | Records an exception event onto the span. |
| `addEvent` | method | `addEvent(name: string, attributes?: Record<string, unknown>, time?: number): this` | Appends a named timestamped event. |
| `end` | method | `end(endTime?: number): void` | Ends the span and invokes registered processors. |

**Related APIs:** [`Span`](#span) · [`ReadableSpan`](#readablespan) · [`Tracer`](#tracer) · [`redactSecretsInString`](#redactsecretsinstring)

### `SpanKind`

- **Import:** `import { SpanKind } from "@rovixjs-internal/observability";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Frozen enum-like constant defining span roles: INTERNAL (0), SERVER (1), CLIENT (2), PRODUCER (3), and CONSUMER (4).
- **Behavior & Lifecycle:** Used in SpanOptions.kind (defaults to INTERNAL); observability() middleware sets SpanKind.SERVER.
- **Errors & Edge Cases:** Frozen object; property mutation throws TypeError in strict mode.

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

**Related APIs:** [`SpanOptions`](#spanoptions) · [`ReadableSpan`](#readablespan) · [`Tracer`](#tracer) · [`observability`](#observability)

### `SpanOptions`

- **Import:** `import type { SpanOptions } from "@rovixjs-internal/observability";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Optional settings for starting a new span including SpanKind, initial attributes, explicit startTime, and parent TraceContext.
- **Behavior & Lifecycle:** Passed to Tracer.startSpan() and Tracer.startActiveSpan(); options.parent takes precedence over the explicit parentContext argument.
- **Errors & Edge Cases:** Type-only interface; throws no runtime errors.

```ts
export interface SpanOptions {
    readonly kind?: SpanKind | undefined;
    readonly attributes?: Record<string, SpanAttributeValue> | undefined;
    readonly startTime?: number | undefined;
    readonly parent?: TraceContext | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `kind` | Optional | `SpanKind \| undefined` | SpanKind assigned to the new span (default INTERNAL). |
| `attributes` | Optional | `Record<string, SpanAttributeValue> \| undefined` | Initial SpanAttributes recorded at span creation. |
| `startTime` | Optional | `number \| undefined` | Explicit start timestamp override in milliseconds. |
| `parent` | Optional | `TraceContext \| undefined` | Explicit parent TraceContext overriding active async context. |

**Related APIs:** [`Tracer`](#tracer) · [`SpanKind`](#spankind) · [`TraceContext`](#tracecontext)

### `SpanProcessor`

- **Import:** `import type { SpanProcessor } from "@rovixjs-internal/observability";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Lifecycle hook contract receiving span start and end notifications and coordinating flushing and shutdown.
- **Behavior & Lifecycle:** Tracer calls onStart(span, parent) for every started span and onEnd(endedSpan) when span.end() is called.
- **Errors & Edge Cases:** Type-only interface; built-in processors never throw from onStart/onEnd/forceFlush/shutdown.

```ts
export interface SpanProcessor {
    onStart(span: Span, parentContext?: TraceContext): void;
    onEnd(span: ReadableSpan): void;
    shutdown(): Promise<void>;
    forceFlush(): Promise<void>;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `onStart` | Required | `(span: Span, parentContext?: TraceContext) => void` | Called synchronously when Tracer creates a new Span. |
| `onEnd` | Required | `(span: ReadableSpan) => void` | Called synchronously when Span.end() finishes a span. |
| `shutdown` | Required | `() => Promise<void>` | Flushes and tears down processor resources on application stop. |
| `forceFlush` | Required | `() => Promise<void>` | Flushes buffered spans immediately. |

**Related APIs:** [`SimpleSpanProcessor`](#simplespanprocessor) · [`BatchSpanProcessor`](#batchspanprocessor) · [`Tracer`](#tracer) · [`SpanExporter`](#spanexporter)

### `SpanStatus`

- **Import:** `import type { SpanStatus } from "@rovixjs-internal/observability";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Status object containing a SpanStatusCode and optional diagnostic message.
- **Behavior & Lifecycle:** Defaults to { code: SpanStatusCode.UNSET }; once set to ERROR on SpanImpl, non-ERROR updates are ignored.
- **Errors & Edge Cases:** Type-only interface; throws no runtime errors.

```ts
export interface SpanStatus {
    readonly code: SpanStatusCode;
    readonly message?: string | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `code` | Required | `SpanStatusCode` | SpanStatusCode (UNSET \| OK \| ERROR). |
| `message` | Optional | `string \| undefined` | Optional status message explaining ERROR states. |

**Related APIs:** [`SpanStatusCode`](#spanstatuscode) · [`Span`](#span) · [`SpanImpl`](#spanimpl)

### `SpanStatusCode`

- **Import:** `import { SpanStatusCode } from "@rovixjs-internal/observability";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Frozen enum-like constant defining span status codes: UNSET (0), OK (1), and ERROR (2).
- **Behavior & Lifecycle:** Used in SpanStatus; startActiveSpan() transitions UNSET to OK on completion and recordException() sets ERROR.
- **Errors & Edge Cases:** Frozen object; property mutation throws TypeError in strict mode.

```ts
export declare const SpanStatusCode: {
    readonly UNSET: 0;
    readonly OK: 1;
    readonly ERROR: 2;
};
export type SpanStatusCode = (typeof SpanStatusCode)[keyof typeof SpanStatusCode];
```

**Related APIs:** [`SpanStatus`](#spanstatus) · [`SpanImpl`](#spanimpl) · [`Tracer`](#tracer)

### `TRACE_FLAGS_NONE`

- **Import:** `import { TRACE_FLAGS_NONE } from "@rovixjs-internal/observability";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** W3C trace flags byte constant (0x00) indicating an unsampled trace.
- **Behavior & Lifecycle:** Used by createRootTraceContext(false) and Tracer when a span is not sampled.
- **Errors & Edge Cases:** Primitive constant; throws no errors.

```ts
export declare const TRACE_FLAGS_NONE = 0;
```

**Related APIs:** [`TRACE_FLAGS_SAMPLED`](#traceflagssampled) · [`TraceContext`](#tracecontext) · [`createRootTraceContext`](#createroottracecontext)

### `TRACE_FLAGS_SAMPLED`

- **Import:** `import { TRACE_FLAGS_SAMPLED } from "@rovixjs-internal/observability";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** W3C trace flags bitmask constant (0x01) indicating a sampled trace.
- **Behavior & Lifecycle:** Indicates the sampled bit checked by ParentBasedSampler and serialized by serializeTraceParent().
- **Errors & Edge Cases:** Primitive constant; throws no errors.

```ts
export declare const TRACE_FLAGS_SAMPLED = 1;
```

**Related APIs:** [`TRACE_FLAGS_NONE`](#traceflagsnone) · [`TraceContext`](#tracecontext) · [`ParentBasedSampler`](#parentbasedsampler)

### `TraceContext`

- **Import:** `import type { TraceContext } from "@rovixjs-internal/observability";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Immutable W3C trace context carrier holding traceId, spanId, traceFlags, optional traceState, and optional isRemote flag.
- **Behavior & Lifecycle:** Produced by parseTraceParent(), createRootTraceContext(), and Tracer.startSpan() and serialized via serializeTraceParent().
- **Errors & Edge Cases:** Type-only interface; throws no runtime errors.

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

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `traceId` | Required | `string` | 32-character lowercase hex W3C trace identifier. |
| `spanId` | Required | `string` | 16-character lowercase hex W3C span identifier. |
| `traceFlags` | Required | `number` | Numeric W3C flags byte (TRACE_FLAGS_SAMPLED = 1, TRACE_FLAGS_NONE = 0). |
| `traceState` | Optional | `string \| undefined` | Optional serialized W3C tracestate vendor header. |
| `isRemote` | Optional | `boolean \| undefined` | True when parsed from an incoming remote request header. |

**Related APIs:** [`parseTraceParent`](#parsetraceparent) · [`serializeTraceParent`](#serializetraceparent) · [`createRootTraceContext`](#createroottracecontext) · [`getTraceContext`](#gettracecontext)

### `TraceIdRatioBasedSampler`

- **Import:** `import { TraceIdRatioBasedSampler } from "@rovixjs-internal/observability";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Deterministic sampler that samples a configured fraction of traces based on the first 64 bits of traceId.
- **Behavior & Lifecycle:** Exposes get ratio(): number; computes 64-bit threshold via BigInt(Math.floor(clamped * Number(0xffffffffffffffffn))) and samples when BigInt("0x" + traceId.slice(0, 16)) < threshold (note JS Number loses precision above 53 bits). Ignores parentContext.
- **Errors & Edge Cases:** Catches BigInt parse errors on non-hex traceIds and defaults to SamplingDecision.RECORD_AND_SAMPLE; NaN ratio yields NaN clamp and falls through to comparison.

```ts
export declare class TraceIdRatioBasedSampler implements Sampler {
    #private;
    constructor(ratio: number);
    get ratio(): number;
    shouldSample(_parentContext: TraceContext | undefined, traceId: string): SamplingResult;
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `ratio` | Required | `number` | Target sampling probability clamped into [0, 1]. |

**Members:**

| Member | Kind | Type / Signature | Description |
| --- | --- | --- | --- |
| `ratio` | getter | `number` | Target sampling probability clamped into [0, 1]. |
| `shouldSample` | method | `shouldSample(_parentContext: TraceContext \| undefined, traceId: string): SamplingResult` | Deterministically samples traces proportionally to configured ratio using traceId hash. |

**Example:**

```ts
import { TraceIdRatioBasedSampler } from "@rovixjs-internal/observability";

const sampler = new TraceIdRatioBasedSampler(0.25);
```

**Related APIs:** [`ParentBasedSampler`](#parentbasedsampler) · [`Sampler`](#sampler) · [`SamplingDecision`](#samplingdecision)

### `Tracer`

- **Import:** `import { Tracer } from "@rovixjs-internal/observability";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Creates and manages Span lifecycles using a configured Sampler and list of SpanProcessor instances.
- **Behavior & Lifecycle:** startSpan() resolves parent via options.parent ?? parentContext, reuses traceId or generates a new one, runs sampler.shouldSample(), merges SamplingResult.attributes over options.attributes, notifies all processor.onStart() hooks, and hooks end() to processor.onEnd(). startActiveSpan() wraps async/sync fn, sets status OK if UNSET, records/rethrows errors, and ends the span (does not bind ALS automatically).
- **Errors & Edge Cases:** startActiveSpan() catches errors from fn, records the exception on the span, ends the span, and rethrows the original cause.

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

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Required | `string` | Instrumentation scope or service name exposed via tracer.name. |
| `version` | Optional | `string` | Optional instrumentation/service version exposed via tracer.version. |
| `options` | Optional | `TracerOptions` | Optional TracerOptions configuring sampler (default PARENT_BASED) and processors (default []). |

**Members:**

| Member | Kind | Type / Signature | Description |
| --- | --- | --- | --- |
| `name` | getter | `string` | Instrumentation scope or service name exposed via tracer.name. |
| `version` | getter | `string \| undefined` | Optional instrumentation/service version exposed via tracer.version. |
| `startSpan` | method | `startSpan(name: string, options?: SpanOptions, parentContext?: TraceContext): Span` | Creates a new manually ended Span with optional options and parent context. |
| `startActiveSpan` | method | `startActiveSpan<T>(name: string, fn: (span: Span) => Promise<T> \| T, options?: SpanOptions, parentContext?: TraceContext): Promise<T>` | Runs fn inside an active span lifecycle, recording errors and calling span.end() automatically. |

**Example:**

```ts
import { InMemorySpanExporter, SimpleSpanProcessor, Tracer } from "@rovixjs-internal/observability";

const exporter = new InMemorySpanExporter();
const tracer = new Tracer("payments", "1.0.0", { processors: [new SimpleSpanProcessor(exporter)] });
const span = tracer.startSpan("charge");
span.setAttribute("amount", 1000);
span.end();
```

**Related APIs:** [`TracerOptions`](#traceroptions) · [`SpanImpl`](#spanimpl) · [`Span`](#span) · [`SpanOptions`](#spanoptions) · [`PARENT_BASED`](#parentbased)

### `TRACER_TOKEN`

- **Import:** `import { TRACER_TOKEN } from "@rovixjs-internal/observability";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** DI injection token binding the singleton Tracer provided by createObservabilityFeature().
- **Behavior & Lifecycle:** Created via createToken<Tracer>("observability.tracer") from @rovixjs-internal/core.
- **Errors & Edge Cases:** Throws no runtime errors.

```ts
export declare const TRACER_TOKEN: Token<Tracer>;
```

**Related APIs:** [`createObservabilityFeature`](#createobservabilityfeature) · [`OBSERVABILITY_TOKEN`](#observabilitytoken) · [`METRICS_TOKEN`](#metricstoken) · [`Tracer`](#tracer)

### `TracerOptions`

- **Import:** `import type { TracerOptions } from "@rovixjs-internal/observability";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Configuration options for Tracer specifying a Sampler and readonly array of SpanProcessor instances.
- **Behavior & Lifecycle:** Passed as the optional third argument to new Tracer().
- **Errors & Edge Cases:** Type-only interface; throws no runtime errors.

```ts
export interface TracerOptions {
    readonly sampler?: Sampler | undefined;
    readonly processors?: readonly SpanProcessor[] | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `sampler` | Optional | `Sampler \| undefined` | Sampling policy applied to root and child spans. |
| `processors` | Optional | `readonly SpanProcessor[] \| undefined` | Ordered SpanProcessor list notified on span start and completion. |

**Related APIs:** [`Tracer`](#tracer) · [`Sampler`](#sampler) · [`SpanProcessor`](#spanprocessor)

### `UpDownCounter`

- **Import:** `import type { UpDownCounter } from "@rovixjs-internal/observability";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Numeric metric instrument supporting both additive deltas (positive or negative) and direct value assignment.
- **Behavior & Lifecycle:** Implemented by UpDownCounterImpl (used for Gauge via createGauge()); enforces maxCardinality with { overflow: "true" } fallback on both add() and set().
- **Errors & Edge Cases:** Accepts negative deltas without throwing.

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

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Required | `string` | Metric instrument identifier string. |
| `description` | Optional | `string \| undefined` | Human-readable HELP summary text. |
| `unit` | Optional | `string \| undefined` | Optional measurement unit. |
| `add` | Required | `(value: number, attributes?: MetricAttributes) => void` | Adds a positive or negative delta to the gauge/counter. |
| `set` | Required | `(value: number, attributes?: MetricAttributes) => void` | Records an explicit point-in-time numeric value. |

**Related APIs:** [`Gauge`](#gauge) · [`MetricsRegistry`](#metricsregistry) · [`Counter`](#counter) · [`CounterValueSnapshot`](#countervaluesnapshot)
