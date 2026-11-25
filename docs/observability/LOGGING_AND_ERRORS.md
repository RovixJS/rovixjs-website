# Logging & Error Handling

**Framework Packages:** `@rovixjs/http` (`packages/http/src/errors.ts`), `@rovixjs/logger-pino` (`packages/logger-pino/src/*`)  
**Audience:** Backend Developers, SREs  
**Level:** Beginner to Intermediate  
**Prerequisites:** [HTTP Server & Dual Radix Routing](../http-routing/HTTP_AND_ROUTING.md)  
**Related Guides:** [Observability, Tracing & Metrics](./OBSERVABILITY_METRICS.md), [Database Error Translation](../tutorials/DATABASE_ERROR_TRANSLATION_GUIDE.md)

---

## 1. What Is This & Why Does It Exist?

Production backends require two coordinated capabilities when failures happen:

1. **Sanitized Client Responses (`@rovixjs/http`)**: Return predictable RFC 7807 Problem Details (`application/problem+json`) with typed HTTP status codes while hiding internal stack traces, SQL strings, and secrets in production.
2. **Structured Server Telemetry (`@rovixjs/logger-pino`)**: Emit fast JSON logs bound to per-request correlation IDs (`x-request-id` / `x-correlation-id`), serializing root `{ cause }` diagnostics safely with built-in credential redaction.

---

## 2. Typed HTTP Errors (`@rovixjs/http`) & RFC 7807 Format

All 13 HTTP exception classes extend `HttpError`:

| Error Class | Status | Default `code` | Default Client Detail Exposure |
| :--- | :--- | :--- | :--- |
| `BadRequestError` | `400` | `ROVIX_HTTP_BAD_REQUEST` | Exposed (`expose: true`) |
| `UnauthorizedError` | `401` | `ROVIX_HTTP_UNAUTHORIZED` | Exposed |
| `ForbiddenError` | `403` | `ROVIX_HTTP_FORBIDDEN` | Exposed |
| `NotFoundError` | `404` | `ROVIX_HTTP_NOT_FOUND` | Exposed |
| `MethodNotAllowedError` | `405` | `ROVIX_HTTP_METHOD_NOT_ALLOWED` | Exposed |
| `RequestTimeoutError` | `408` | `ROVIX_HTTP_REQUEST_TIMEOUT` | Exposed |
| `ConflictError` | `409` | `ROVIX_HTTP_CONFLICT` | Exposed |
| `PayloadTooLargeError` | `413` | `ROVIX_HTTP_PAYLOAD_TOO_LARGE` | Exposed |
| `UnsupportedMediaTypeError` | `415` | `ROVIX_HTTP_UNSUPPORTED_MEDIA_TYPE` | Exposed |
| `UnprocessableEntityError` | `422` | `ROVIX_HTTP_UNPROCESSABLE_ENTITY` | Exposed |
| `TooManyRequestsError` | `429` | `ROVIX_HTTP_TOO_MANY_REQUESTS` | Exposed |
| `InternalServerError` | `500` | `ROVIX_HTTP_INTERNAL_SERVER_ERROR` | Hidden in production (`expose: false` when `>= 500`) |
| `ServiceUnavailableError` | `503` | `ROVIX_HTTP_SERVICE_UNAVAILABLE` | Hidden in production (`expose: false` when `>= 500`) |

### Actual Problem Details Payload Shape (`packages/http/src/errors.ts`)

`createHttpErrorHandler({ environment, logger? })` formats thrown errors with `type` anchored at `https://rovixjs.dev/errors/${statusCode}`:

```json
{
  "type": "https://rovixjs.dev/errors/404",
  "title": "Not Found",
  "status": 404,
  "detail": "User '42' was not found.",
  "instance": "/api/users/42",
  "code": "ROVIX_HTTP_NOT_FOUND",
  "correlationId": "b6b8d0c7-2b5c-414b-9e87-96b4d3f22b44"
}
```

In `"production"` (`environment: "production"`), any `5xx` or unhandled non-`HttpError` returns `"Internal Server Error"` (`status: 500`, generic message) with **zero** internal stack trace or root cause leakage to HTTP clients, while delivering structured `ErrorLogEvent` details (`{ correlationId, error, level, message, request }`) to your `logger` callback.

---

## 3. Structured Pino Logging (`@rovixjs/logger-pino`)

> [!IMPORTANT]
> **`createLoggingFeature` Option Shape**: Pass logger configuration (`level`, `redact`, `pretty`, `name`) inside the nested **`options`** object (`LoggingFeatureOptions = { name?, global?, logger?, options?: LoggerOptions }`). Also remember `pino` (and optional `pino-pretty`) must be installed in your application's dependencies.

```typescript
import { createNodeHttpApplication } from "@rovixjs/node";
import { createHttpErrorHandler, NotFoundError } from "@rovixjs/http";
import {
  createLogger,
  createLoggingFeature,
  requestLogger,
  getRequestLogger,
  LOGGER_TOKEN,
} from "@rovixjs/logger-pino";

const rootLogger = createLogger({
  name: "billing-api",
  level: "info",
  redact: ["req.headers.authorization", "password", "token"],
});

export const app = createNodeHttpApplication({
  // Integrates Core lifecycle log events + flushes logger on app.shutdown()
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

## 4. Next Steps

- [Observability, Tracing & Metrics](./OBSERVABILITY_METRICS.md) — Correlate W3C `traceId`/`spanId` automatically into request loggers.
- [Database Error Translation](../tutorials/DATABASE_ERROR_TRANSLATION_GUIDE.md) — Map constraint violations to `ConflictError` / `BadRequestError` while logging root causes.
