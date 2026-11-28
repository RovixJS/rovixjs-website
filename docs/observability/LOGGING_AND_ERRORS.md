# Logging & Error Correlation

**Framework Packages:** `@rovixjs-internal/logger-pino`, `@rovixjs-internal/http`
**Audience:** Backend Developers, SREs
**Level:** Beginner to Intermediate
**Prerequisites:** [HTTP Contracts & Error Handling](../http-routing/HTTP_AND_ERROR_HANDLING.md), [HTTP & Routing](../http-routing/HTTP_AND_ROUTING.md)
**Related Guides:** [Observability, Tracing & Metrics](./OBSERVABILITY_METRICS.md), [Database Error Translation](../tutorials/DATABASE_ERROR_TRANSLATION_GUIDE.md)

---

## 1. Learn: Coordinated Client Errors & Server Telemetry

Production backends need two coordinated signals whenever work succeeds or fails:

1. **Sanitized Client Error Responses (`@rovixjs-internal/http`)**: Return predictable RFC 7807 Problem Details (`application/problem+json`) with typed HTTP status codes while hiding stack traces, SQL strings, and credentials in production.
2. **Structured JSON Server Logs (`@rovixjs-internal/logger-pino`)**: Emit Pino logs bound to `x-request-id` / `x-correlation-id` and W3C `traceId` / `spanId`, automatically redacting passwords, bearer tokens, cookies, and authorization headers (`ADR-035`).

> [!IMPORTANT]
> **Installing the Optional `pino` Peer Dependency**
> `@rovixjs-internal/logger-pino` delegates formatting to `pino` at runtime via Node module resolution (and optional `pino-pretty` in development), and is not automatically bundled into the `minimal` starter. Install `pino` explicitly before calling `createLogger()` or `createLoggingFeature()`:
> ```bash
> pnpm add pino
> # or: npm install pino
> ```

---

## 2. Quick Start: Per-Request Child Loggers & Redaction

**File:** `src/logger-quickstart.ts`

```ts
import { Writable } from "node:stream";
import { createLogger, getRequestLogger, requestLogger } from "@rovixjs-internal/logger-pino";
import { createApplication } from "@rovixjs-internal/node";

const entries: string[] = [];
const destination = new Writable({
  write(chunk: Buffer, _enc, cb) {
    entries.push(chunk.toString("utf8").trim());
    cb();
  },
});

const logger = createLogger({
  destination,
  level: "info",
  name: "quickstart-api",
});

const app = createApplication({ logger: logger.asCoreLogger() });
app.use(requestLogger({ logger }));

app.get("/users/:id", (ctx) => {
  const reqLog = getRequestLogger(ctx);
  reqLog.info({ userId: ctx.getParam("id"), authorization: "Bearer should-redact" }, "User read");
  return ctx.json({ id: ctx.getParam("id") });
});

const addr = await app.listen(0, "127.0.0.1");
await fetch(`http://${addr.host}:${String(addr.port)}/users/42`);
await app.shutdown();
await logger.flush();

console.log("Captured log records:", entries.length);
console.log("Last entry:", entries.at(-1));
```

---

## 3. Explore API: `@rovixjs-internal/logger-pino` & Error Correlation

### Logger Factory, Middleware & DI Feature

- **`createLogger(options?)`**: Creates a Pino-backed `Logger` (`trace`, `debug`, `info`, `warn`, `error`, `fatal`, `child()`, `flush()`, `asCoreLogger()`). Deep path redaction is enabled automatically (`DEFAULT_REDACT_PATHS`, censor `"[REDACTED]"`).
- **`requestLogger(options?)`**: Global middleware propagating or generating `x-request-id`, attaching a child logger with `{ reqId, traceId, spanId }`, logging completion/error duration, and storing the logger in a `WeakMap`.
- **`getRequestLogger(ctx)` / `hasRequestLogger(ctx)` / `setRequestLogger(ctx, logger)`**: Safe `WeakMap`-backed typed accessors (prefer over `ctx.logger`, which is typed `unknown`). Throws if `requestLogger()` did not execute.
- **`createLoggingFeature(options?)`**: Registers `LOGGER_TOKEN` / `getLoggerToken(name)` (`singleton`) and `REQUEST_LOGGER_TOKEN` (`request`) inside a Core feature (`LoggingFeatureOptions = { name?, global?, logger?, options?: LoggerOptions }`) with automatic `flush()` on shutdown.
- **Core Bridge (`logger.asCoreLogger()`)**: Call `.asCoreLogger()` when passing a logger to `createApplication({ logger })` or `createHttpErrorHandler`.
- **Redaction & Serializers**: `DEFAULT_CENSOR`, `DEFAULT_REDACT_PATHS`, `resolveRedaction`, `redactSecrets(text)`, `createErrorSerializer`, `frameworkErrorSerializer`, `requestSerializer`, `responseSerializer`.

### Correlating RFC 7807 Errors with Server Logs

**File:** `src/correlated-logging.ts`

```ts
import { createNodeHttpApplication } from "@rovixjs-internal/node";
import { createHttpErrorHandler, NotFoundError } from "@rovixjs-internal/http";
import {
  createLogger,
  createLoggingFeature,
  requestLogger,
  getRequestLogger,
  LOGGER_TOKEN,
} from "@rovixjs-internal/logger-pino";

const rootLogger = createLogger({
  name: "billing-api",
  level: "info",
  redact: ["req.headers.authorization", "password", "token"],
});

export const app = createNodeHttpApplication({
  logger: rootLogger.asCoreLogger(),
  features: [
    createLoggingFeature({
      logger: rootLogger,
    }),
  ],
  http: {
    handleRequestError: createHttpErrorHandler({
      logger: (event) => {
        rootLogger.error(
          { err: event.error, correlationId: event.correlationId, level: event.level },
          event.message,
        );
      },
    }),
  },
  routes: (r) => {
    r.use(requestLogger({ logger: rootLogger }));

    r.get("/api/users/:id", (ctx) => {
      const log = getRequestLogger(ctx);
      const id = ctx.getParam("id");
      log.info({ userId: id }, "Looking up user");
      if (id === "missing") {
        throw new NotFoundError("User not found");
      }
      return ctx.json({ id });
    });
  },
});

void LOGGER_TOKEN;
```

---

## 4. Practice: Redaction & DI Feature Logging

- **Beginner**: Verify `redactSecrets("postgres://user:my-pass@host/db authorization=Bearer tok")` replaces secrets with `"[REDACTED]"`.
- **Intermediate**: Wire `createLoggingFeature({ options: { level: "debug", name: "worker" } })` into a Core app, resolve `LOGGER_TOKEN`, log an event, and shut down cleanly.

<details>
<summary>Practice Solution (<code>src/exercises/ex-logging.ts</code>)</summary>

**File:** `src/exercises/ex-logging.ts`

```ts
import { createApplication } from "@rovixjs-internal/core";
import { LOGGER_TOKEN, createLoggingFeature, redactSecrets } from "@rovixjs-internal/logger-pino";

console.log(redactSecrets("Authorization: Bearer topsecret"));

const app = createApplication({
  configuration: { input: {}, validate: (v) => v },
  features: [createLoggingFeature({ options: { level: "debug", name: "worker" } })],
});

await app.initialize();
app.container!.get(LOGGER_TOKEN).info("Worker initialized via DI");
await app.shutdown();
```

</details>

---

## 5. Common Mistakes & Troubleshooting

| Symptom | Cause | Solution |
| :--- | :--- | :--- |
| `Error: No request-scoped logger found` | Called `getRequestLogger(ctx)` without running `requestLogger` | Mount `app.use(requestLogger({ logger }))` globally before routes. |
| Log entries missing `traceId` / `spanId` | `requestLogger()` mounted before `observability()` | Pass `observability: observability<{ readonly request: HttpRequest }>(manager)` in `createApplication` options so tracing initializes first. |
| Type error passing `createLogger()` into `ApplicationOptions.logger` | `Logger` interface differs slightly from `CoreLogger` | Call `logger.asCoreLogger()` when assigning `ApplicationOptions.logger`. |

---

## 6. Next Steps

- [Observability, Tracing & Metrics](./OBSERVABILITY_METRICS.md) — Correlate W3C spans and Prometheus metrics automatically.
- [Database Error Translation](../tutorials/DATABASE_ERROR_TRANSLATION_GUIDE.md) — Map constraint violations to `ConflictError` while logging causes securely.
