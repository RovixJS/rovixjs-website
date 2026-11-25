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
      "id": "1-what-is-this-&-why-does-it-exist",
      "text": "1. What Is This & Why Does It Exist?",
      "level": 2
    },
    {
      "id": "2-typed-http-errors-@rovixjshttp-&-rfc-7807-format",
      "text": "2. Typed HTTP Errors (`@rovixjs/http`) & RFC 7807 Format",
      "level": 2
    },
    {
      "id": "actual-problem-details-payload-shape-packageshttpsrcerrorsts",
      "text": "Actual Problem Details Payload Shape (`packages/http/src/errors.ts`)",
      "level": 3
    },
    {
      "id": "3-structured-pino-logging-@rovixjslogger-pino",
      "text": "3. Structured Pino Logging (`@rovixjs/logger-pino`)",
      "level": 2
    },
    {
      "id": "4-next-steps",
      "text": "4. Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. What Is This & Why Does It Exist?",
      "text": "Production backends require two coordinated capabilities when failures happen:",
      "list": [
        "**Sanitized Client Responses (`@rovixjs/http`)**: Return predictable RFC 7807 Problem Details (`application/problem+json`) with typed HTTP status codes while hiding internal stack traces, SQL strings, and secrets in production.",
        "**Structured Server Telemetry (`@rovixjs/logger-pino`)**: Emit fast JSON logs bound to per-request correlation IDs (`x-request-id` / `x-correlation-id`), serializing root `{ cause }` diagnostics safely with built-in credential redaction."
      ]
    },
    {
      "title": "2. Typed HTTP Errors (`@rovixjs/http`) & RFC 7807 Format",
      "text": "All 13 HTTP exception classes extend `HttpError`:",
      "table": {
        "headers": [
          "Error Class",
          "Status",
          "Default `code`",
          "Default Client Detail Exposure"
        ],
        "rows": [
          [
            "`BadRequestError`",
            "`400`",
            "`ROVIX_HTTP_BAD_REQUEST`",
            "Exposed (`expose: true`)"
          ],
          [
            "`UnauthorizedError`",
            "`401`",
            "`ROVIX_HTTP_UNAUTHORIZED`",
            "Exposed"
          ],
          [
            "`ForbiddenError`",
            "`403`",
            "`ROVIX_HTTP_FORBIDDEN`",
            "Exposed"
          ],
          [
            "`NotFoundError`",
            "`404`",
            "`ROVIX_HTTP_NOT_FOUND`",
            "Exposed"
          ],
          [
            "`MethodNotAllowedError`",
            "`405`",
            "`ROVIX_HTTP_METHOD_NOT_ALLOWED`",
            "Exposed"
          ],
          [
            "`RequestTimeoutError`",
            "`408`",
            "`ROVIX_HTTP_REQUEST_TIMEOUT`",
            "Exposed"
          ],
          [
            "`ConflictError`",
            "`409`",
            "`ROVIX_HTTP_CONFLICT`",
            "Exposed"
          ],
          [
            "`PayloadTooLargeError`",
            "`413`",
            "`ROVIX_HTTP_PAYLOAD_TOO_LARGE`",
            "Exposed"
          ],
          [
            "`UnsupportedMediaTypeError`",
            "`415`",
            "`ROVIX_HTTP_UNSUPPORTED_MEDIA_TYPE`",
            "Exposed"
          ],
          [
            "`UnprocessableEntityError`",
            "`422`",
            "`ROVIX_HTTP_UNPROCESSABLE_ENTITY`",
            "Exposed"
          ],
          [
            "`TooManyRequestsError`",
            "`429`",
            "`ROVIX_HTTP_TOO_MANY_REQUESTS`",
            "Exposed"
          ],
          [
            "`InternalServerError`",
            "`500`",
            "`ROVIX_HTTP_INTERNAL_SERVER_ERROR`",
            "Hidden in production (`expose: false` when `>= 500`)"
          ],
          [
            "`ServiceUnavailableError`",
            "`503`",
            "`ROVIX_HTTP_SERVICE_UNAVAILABLE`",
            "Hidden in production (`expose: false` when `>= 500`)"
          ]
        ]
      }
    },
    {
      "title": "Actual Problem Details Payload Shape (`packages/http/src/errors.ts`)",
      "text": "`createHttpErrorHandler({ environment, logger? })` formats thrown errors with `type` anchored at `https://rovixjs.dev/errors/${statusCode}`:",
      "code": {
        "id": "logging-and-error-handling-code-1",
        "language": "json",
        "content": "{\n  \"type\": \"https://rovixjs.dev/errors/404\",\n  \"title\": \"Not Found\",\n  \"status\": 404,\n  \"detail\": \"User '42' was not found.\",\n  \"instance\": \"/api/users/42\",\n  \"code\": \"ROVIX_HTTP_NOT_FOUND\",\n  \"correlationId\": \"b6b8d0c7-2b5c-414b-9e87-96b4d3f22b44\"\n}",
        "executable": false,
        "verificationType": "none"
      }
    },
    {
      "text": "In `\"production\"` (`environment: \"production\"`), any `5xx` or unhandled non-`HttpError` returns `\"Internal Server Error\"` (`status: 500`, generic message) with **zero** internal stack trace or root cause leakage to HTTP clients, while delivering structured `ErrorLogEvent` details (`{ correlationId, error, level, message, request }`) to your `logger` callback."
    },
    {
      "title": "3. Structured Pino Logging (`@rovixjs/logger-pino`)",
      "callout": {
        "type": "important",
        "text": "**`createLoggingFeature` Option Shape**: Pass logger configuration (`level`, `redact`, `pretty`, `name`) inside the nested **`options`** object (`LoggingFeatureOptions = { name?, global?, logger?, options?: LoggerOptions }`). Also remember `pino` (and optional `pino-pretty`) must be installed in your application's dependencies."
      },
      "code": {
        "id": "logging-and-error-handling-code-2",
        "language": "typescript",
        "filename": "logging-and-error-handling-2.ts",
        "content": "import { createNodeHttpApplication } from \"@rovixjs/node\";\nimport { createHttpErrorHandler, NotFoundError } from \"@rovixjs/http\";\nimport {\n  createLogger,\n  createLoggingFeature,\n  requestLogger,\n  getRequestLogger,\n  LOGGER_TOKEN,\n} from \"@rovixjs/logger-pino\";\n\nconst rootLogger = createLogger({\n  name: \"billing-api\",\n  level: \"info\",\n  redact: [\"req.headers.authorization\", \"password\", \"token\"],\n});\n\nexport const app = createNodeHttpApplication({\n  // Integrates Core lifecycle log events + flushes logger on app.shutdown()\n  logger: rootLogger.asCoreLogger(),\n  features: [\n    createLoggingFeature({\n      logger: rootLogger,\n    }),\n  ],\n  http: {\n    handleRequestError: createHttpErrorHandler({\n      logger: (event) => {\n        rootLogger.error(\n          { err: event.error, correlationId: event.correlationId, level: event.level },\n          event.message,\n        );\n      },\n    }),\n  },\n  routes: (r) => {\n    r.use(requestLogger({ logger: rootLogger }));\n\n    r.get(\"/api/users/:id\", (ctx) => {\n      const log = getRequestLogger(ctx);\n      const id = ctx.getParam(\"id\");\n      log.info({ userId: id }, \"Looking up user\");\n      if (id === \"missing\") {\n        throw new NotFoundError(\"User not found\");\n      }\n      return ctx.json({ id });\n    });\n  },\n});\n\nvoid LOGGER_TOKEN;",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "4. Next Steps",
      "list": [
        "[Observability, Tracing & Metrics](/docs/observability) — Correlate W3C `traceId`/`spanId` automatically into request loggers.",
        "[Database Error Translation](/docs/database-error-translation-guide) — Map constraint violations to `ConflictError` / `BadRequestError` while logging root causes."
      ]
    }
  ]
};

export default doc;
