// AUTO-GENERATED from docs/observability/LOGGING_AND_ERRORS.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "logging-and-error-handling",
  "title": "Logging and Error Handling",
  "section": "Observability",
  "description": "Typed HttpError hierarchy, RFC 7807 Problem Details (https://rovixjs.dev/errors/*), production sanitization, and Pino request correlation.",
  "keywords": [
    "logging",
    "pino",
    "errors",
    "problem details",
    "rfc 7807",
    "createLoggingFeature"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-learn-coordinated-client-errors-&-server-telemetry",
      "text": "1. Learn: Coordinated Client Errors & Server Telemetry",
      "level": 2
    },
    {
      "id": "2-quick-start-per-request-child-loggers-&-redaction",
      "text": "2. Quick Start: Per-Request Child Loggers & Redaction",
      "level": 2
    },
    {
      "id": "3-explore-api-@rovixjs-internallogger-pino-&-error-correlation",
      "text": "3. Explore API: `@rovixjs-internal/logger-pino` & Error Correlation",
      "level": 2
    },
    {
      "id": "logger-factory-middleware-&-di-feature",
      "text": "Logger Factory, Middleware & DI Feature",
      "level": 3
    },
    {
      "id": "correlating-rfc-7807-errors-with-server-logs",
      "text": "Correlating RFC 7807 Errors with Server Logs",
      "level": 3
    },
    {
      "id": "4-practice-redaction-&-di-feature-logging",
      "text": "4. Practice: Redaction & DI Feature Logging",
      "level": 2
    },
    {
      "id": "5-common-mistakes-&-troubleshooting",
      "text": "5. Common Mistakes & Troubleshooting",
      "level": 2
    },
    {
      "id": "6-next-steps",
      "text": "6. Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. Learn: Coordinated Client Errors & Server Telemetry",
      "text": "Production backends need two coordinated signals whenever work succeeds or fails:",
      "list": [
        "**Sanitized Client Error Responses (`@rovixjs-internal/http`)**: Return predictable RFC 7807 Problem Details (`application/problem+json`) with typed HTTP status codes while hiding stack traces, SQL strings, and credentials in production.",
        "**Structured JSON Server Logs (`@rovixjs-internal/logger-pino`)**: Emit Pino logs bound to `x-request-id` / `x-correlation-id` and W3C `traceId` / `spanId`, automatically redacting passwords, bearer tokens, cookies, and authorization headers (`ADR-035`)."
      ],
      "listOrdered": true
    },
    {
      "callout": {
        "type": "important",
        "text": "**Installing the Optional `pino` Peer Dependency** `@rovixjs-internal/logger-pino` delegates formatting to `pino` at runtime via Node module resolution (and optional `pino-pretty` in development), and is not automatically bundled into the `minimal` starter. Install `pino` explicitly before calling `createLogger()` or `createLoggingFeature()`: ```bash pnpm add pino # or: npm install pino ```"
      }
    },
    {
      "title": "2. Quick Start: Per-Request Child Loggers & Redaction",
      "text": "**File:** `src/logger-quickstart.ts`",
      "code": {
        "id": "logging-and-error-handling-code-1",
        "language": "typescript",
        "filename": "src/logger-quickstart.ts",
        "content": "import { Writable } from \"node:stream\";\nimport { createLogger, getRequestLogger, requestLogger } from \"@rovixjs-internal/logger-pino\";\nimport { createApplication } from \"@rovixjs-internal/node\";\n\nconst entries: string[] = [];\nconst destination = new Writable({\n  write(chunk: Buffer, _enc, cb) {\n    entries.push(chunk.toString(\"utf8\").trim());\n    cb();\n  },\n});\n\nconst logger = createLogger({\n  destination,\n  level: \"info\",\n  name: \"quickstart-api\",\n});\n\nconst app = createApplication({ logger: logger.asCoreLogger() });\napp.use(requestLogger({ logger }));\n\napp.get(\"/users/:id\", (ctx) => {\n  const reqLog = getRequestLogger(ctx);\n  reqLog.info({ userId: ctx.getParam(\"id\"), authorization: \"Bearer should-redact\" }, \"User read\");\n  return ctx.json({ id: ctx.getParam(\"id\") });\n});\n\nconst addr = await app.listen(0, \"127.0.0.1\");\nawait fetch(`http://${addr.host}:${String(addr.port)}/users/42`);\nawait app.shutdown();\nawait logger.flush();\n\nconsole.log(\"Captured log records:\", entries.length);\nconsole.log(\"Last entry:\", entries.at(-1));",
        "executable": true,
        "verificationType": "execute",
        "requiresExternal": true,
        "verificationNotes": "Executable Markdown tutorial (compiles strictly; runtime requires optional peer or external service)"
      }
    },
    {
      "title": "3. Explore API: `@rovixjs-internal/logger-pino` & Error Correlation"
    },
    {
      "title": "Logger Factory, Middleware & DI Feature",
      "headingLevel": 3,
      "list": [
        "**`createLogger(options?)`**: Creates a Pino-backed `Logger` (`trace`, `debug`, `info`, `warn`, `error`, `fatal`, `child()`, `flush()`, `asCoreLogger()`). Deep path redaction is enabled automatically (`DEFAULT_REDACT_PATHS`, censor `\"[REDACTED]\"`).",
        "**`requestLogger(options?)`**: Global middleware propagating or generating `x-request-id`, attaching a child logger with `{ reqId, traceId, spanId }`, logging completion/error duration, and storing the logger in a `WeakMap`.",
        "**`getRequestLogger(ctx)` / `hasRequestLogger(ctx)` / `setRequestLogger(ctx, logger)`**: Safe `WeakMap`-backed typed accessors (prefer over `ctx.logger`, which is typed `unknown`). Throws if `requestLogger()` did not execute.",
        "**`createLoggingFeature(options?)`**: Registers `LOGGER_TOKEN` / `getLoggerToken(name)` (`singleton`) and `REQUEST_LOGGER_TOKEN` (`request`) inside a Core feature (`LoggingFeatureOptions = { name?, global?, logger?, options?: LoggerOptions }`) with automatic `flush()` on shutdown.",
        "**Core Bridge (`logger.asCoreLogger()`)**: Call `.asCoreLogger()` when passing a logger to `createApplication({ logger })` or `createHttpErrorHandler`.",
        "**Redaction & Serializers**: `DEFAULT_CENSOR`, `DEFAULT_REDACT_PATHS`, `resolveRedaction`, `redactSecrets(text)`, `createErrorSerializer`, `frameworkErrorSerializer`, `requestSerializer`, `responseSerializer`."
      ]
    },
    {
      "title": "Correlating RFC 7807 Errors with Server Logs",
      "headingLevel": 3,
      "text": "**File:** `src/correlated-logging.ts`",
      "code": {
        "id": "logging-and-error-handling-code-2",
        "language": "typescript",
        "filename": "src/correlated-logging.ts",
        "content": "import { createNodeHttpApplication } from \"@rovixjs-internal/node\";\nimport { createHttpErrorHandler, NotFoundError } from \"@rovixjs-internal/http\";\nimport {\n  createLogger,\n  createLoggingFeature,\n  requestLogger,\n  getRequestLogger,\n  LOGGER_TOKEN,\n} from \"@rovixjs-internal/logger-pino\";\n\nconst rootLogger = createLogger({\n  name: \"billing-api\",\n  level: \"info\",\n  redact: [\"req.headers.authorization\", \"password\", \"token\"],\n});\n\nexport const app = createNodeHttpApplication({\n  logger: rootLogger.asCoreLogger(),\n  features: [\n    createLoggingFeature({\n      logger: rootLogger,\n    }),\n  ],\n  http: {\n    handleRequestError: createHttpErrorHandler({\n      logger: (event) => {\n        rootLogger.error(\n          { err: event.error, correlationId: event.correlationId, level: event.level },\n          event.message,\n        );\n      },\n    }),\n  },\n  routes: (r) => {\n    r.use(requestLogger({ logger: rootLogger }));\n\n    r.get(\"/api/users/:id\", (ctx) => {\n      const log = getRequestLogger(ctx);\n      const id = ctx.getParam(\"id\");\n      log.info({ userId: id }, \"Looking up user\");\n      if (id === \"missing\") {\n        throw new NotFoundError(\"User not found\");\n      }\n      return ctx.json({ id });\n    });\n  },\n});\n\nvoid LOGGER_TOKEN;",
        "executable": false,
        "verificationType": "compile",
        "requiresExternal": true,
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "4. Practice: Redaction & DI Feature Logging",
      "list": [
        "**Beginner**: Verify `redactSecrets(\"postgres://user:my-pass@host/db authorization=Bearer tok\")` replaces secrets with `\"[REDACTED]\"`.",
        "**Intermediate**: Wire `createLoggingFeature({ options: { level: \"debug\", name: \"worker\" } })` into a Core app, resolve `LOGGER_TOKEN`, log an event, and shut down cleanly."
      ]
    },
    {
      "details": {
        "summary": "Practice Solution (src/exercises/ex-logging.ts)",
        "sections": [
          {
            "text": "**File:** `src/exercises/ex-logging.ts`",
            "code": {
              "id": "logging-and-error-handling-code-3",
              "language": "typescript",
              "filename": "src/exercises/ex-logging.ts",
              "content": "import { createApplication } from \"@rovixjs-internal/core\";\nimport { LOGGER_TOKEN, createLoggingFeature, redactSecrets } from \"@rovixjs-internal/logger-pino\";\n\nconsole.log(redactSecrets(\"Authorization: Bearer topsecret\"));\n\nconst app = createApplication({\n  configuration: { input: {}, validate: (v) => v },\n  features: [createLoggingFeature({ options: { level: \"debug\", name: \"worker\" } })],\n});\n\nawait app.initialize();\napp.container!.get(LOGGER_TOKEN).info(\"Worker initialized via DI\");\nawait app.shutdown();",
              "executable": true,
              "verificationType": "execute",
              "requiresExternal": true,
              "verificationNotes": "Executable Markdown tutorial (compiles strictly; runtime requires optional peer or external service)"
            }
          }
        ]
      }
    },
    {
      "title": "5. Common Mistakes & Troubleshooting",
      "table": {
        "headers": [
          "Symptom",
          "Cause",
          "Solution"
        ],
        "rows": [
          [
            "`Error: No request-scoped logger found`",
            "Called `getRequestLogger(ctx)` without running `requestLogger`",
            "Mount `app.use(requestLogger({ logger }))` globally before routes."
          ],
          [
            "Log entries missing `traceId` / `spanId`",
            "`requestLogger()` mounted before `observability()`",
            "Pass `observability: observability<{ readonly request: HttpRequest }>(manager)` in `createApplication` options so tracing initializes first."
          ],
          [
            "Type error passing `createLogger()` into `ApplicationOptions.logger`",
            "`Logger` interface differs slightly from `CoreLogger`",
            "Call `logger.asCoreLogger()` when assigning `ApplicationOptions.logger`."
          ]
        ]
      }
    },
    {
      "title": "6. Next Steps",
      "list": [
        "[Observability, Tracing & Metrics](/docs/observability) — Correlate W3C spans and Prometheus metrics automatically.",
        "[Database Error Translation](/docs/database-error-translation-guide) — Map constraint violations to `ConflictError` while logging causes securely."
      ]
    }
  ]
};

export default doc;
