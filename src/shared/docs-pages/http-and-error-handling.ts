// AUTO-GENERATED from docs/http-routing/HTTP_AND_ERROR_HANDLING.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "http-and-error-handling",
  "title": "HTTP Contracts & Error Handling",
  "section": "HTTP & Routing",
  "description": "HTTP status constants, response builders, query parsing, typed HttpError hierarchy, RFC 7807 Problem Details, and createHttpErrorHandler.",
  "keywords": [
    "http",
    "HttpError",
    "Problem Details",
    "HttpResponse",
    "createHttpErrorHandler",
    "parseQueryString",
    "error handling"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-learn-transport-neutral-http-&-rfc-7807-errors",
      "text": "1. Learn: Transport-Neutral HTTP & RFC 7807 Errors",
      "level": 2
    },
    {
      "id": "2-understand-frozen-responses-&-error-exposure-boundaries",
      "text": "2. Understand: Frozen Responses & Error Exposure Boundaries",
      "level": 2
    },
    {
      "id": "frozen-responses-&-crlf-defense",
      "text": "Frozen Responses & CRLF Defense",
      "level": 3
    },
    {
      "id": "client-vs-server-error-exposure-boundary",
      "text": "Client vs. Server Error Exposure Boundary",
      "level": 3
    },
    {
      "id": "3-quick-start",
      "text": "3. Quick Start",
      "level": 2
    },
    {
      "id": "4-explore-api-http-contracts-&-error-handlers",
      "text": "4. Explore API: HTTP Contracts & Error Handlers",
      "level": 2
    },
    {
      "id": "response-builders-@rovixjs-internalhttp-@rovixjs-internalnode",
      "text": "Response Builders (`@rovixjs-internal/http` / `@rovixjs-internal/node`)",
      "level": 3
    },
    {
      "id": "parsequerystring-@rovixjs-internalhttp-@rovixjs-internalnode",
      "text": "`parseQueryString` (`@rovixjs-internal/http` / `@rovixjs-internal/node`)",
      "level": 3
    },
    {
      "id": "resolvehttpserverconfiguration-&-getstatustitle",
      "text": "`resolveHttpServerConfiguration` & `getStatusTitle`",
      "level": 3
    },
    {
      "id": "createhttperrorhandler",
      "text": "`createHttpErrorHandler`",
      "level": 3
    },
    {
      "id": "5-class-reference-httperror-hierarchy",
      "text": "5. Class Reference: `HttpError` Hierarchy",
      "level": 2
    },
    {
      "id": "httperror",
      "text": "`HttpError`",
      "level": 3
    },
    {
      "id": "built-in-subclasses-@rovixjs-internalhttp-&-@rovixjs-internalnode",
      "text": "Built-In Subclasses (`@rovixjs-internal/http` & `@rovixjs-internal/node`)",
      "level": 3
    },
    {
      "id": "domain-subclass-example",
      "text": "Domain Subclass Example",
      "level": 3
    },
    {
      "id": "6-practice-progressive-exercises",
      "text": "6. Practice: Progressive Exercises",
      "level": 2
    },
    {
      "id": "exercise-1-beginner-redirect-&-empty-responses",
      "text": "Exercise 1 (Beginner): Redirect & Empty Responses",
      "level": 3
    },
    {
      "id": "exercise-2-intermediate-production-vs-development-error-redaction",
      "text": "Exercise 2 (Intermediate): Production vs. Development Error Redaction",
      "level": 3
    },
    {
      "id": "7-build-centralized-account-problem-details-api-mini-project",
      "text": "7. Build: Centralized Account Problem-Details API Mini-Project",
      "level": 2
    },
    {
      "id": "objective",
      "text": "Objective",
      "level": 3
    },
    {
      "id": "directory-structure",
      "text": "Directory Structure",
      "level": 3
    },
    {
      "id": "complete-source-files",
      "text": "Complete Source Files",
      "level": 3
    },
    {
      "id": "verify-expected-output",
      "text": "Verify Expected Output",
      "level": 3
    },
    {
      "id": "8-common-mistakes-&-troubleshooting",
      "text": "8. Common Mistakes & Troubleshooting",
      "level": 2
    },
    {
      "id": "9-next-steps",
      "text": "9. Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. Learn: Transport-Neutral HTTP & RFC 7807 Errors",
      "text": "**RovixJS** separates transport-neutral HTTP semantics (`@rovixjs-internal/http`) from the Node.js socket server (`@rovixjs-internal/node`) and radix-trie router (`@rovixjs-internal/router`). Route handlers never mutate Node's raw `ServerResponse` directly; instead, they read an immutable `HttpRequest` and return a frozen `HttpResponse`."
    },
    {
      "text": "When anything throws — whether a typed `BadRequestError`, malformed JSON `SyntaxError`, or an unexpected runtime exception — a centralized RFC 7807 error boundary (`createHttpErrorHandler`) serializes clean `application/problem+json` responses while redacting internal details in production (`ADR-010`, `ADR-026`, `ADR-030`)."
    },
    {
      "title": "2. Understand: Frozen Responses & Error Exposure Boundaries"
    },
    {
      "title": "Frozen Responses & CRLF Defense",
      "headingLevel": 3,
      "list": [
        "Every response builder (`jsonResponse`, `textResponse`, `htmlResponse`, `emptyResponse`, `redirectResponse`, or `HttpResponse.*`) creates a frozen `HttpResponse` object with lowercase, null-prototype headers.",
        "Header values containing `\\r` or `\\n` immediately throw `HttpResponseError` (`ROVIX_HTTP_RESPONSE_INVALID`) to prevent HTTP response splitting."
      ]
    },
    {
      "title": "Client vs. Server Error Exposure Boundary",
      "headingLevel": 3,
      "list": [
        "**Client errors (`statusCode < 500`)**: Default to `expose: true`, surfacing `.message` inside the Problem Details `detail` field and preserving optional `.issues` as `invalidParams`.",
        "**Server errors (`InternalServerError`, `ServiceUnavailableError`, or unhandled exceptions)**: Default to `expose: false` in production (`NODE_ENV === \"production\"` or `environment: \"production\"`), replacing `detail` with `\"An unexpected error occurred.\"` and omitting `stack` and `diagnostics`.",
        "**Cause preservation**: Every error class preserves `{ cause }`, which `createHttpErrorHandler` forwards to its optional `logger` callback before redacting output sent to HTTP clients."
      ]
    },
    {
      "title": "3. Quick Start",
      "text": "**File:** `src/http-errors-quickstart.ts`",
      "code": {
        "id": "http-and-error-handling-code-1",
        "language": "typescript",
        "filename": "src/http-errors-quickstart.ts",
        "content": "import { ConflictError, HttpResponse, createApplication } from \"@rovixjs-internal/node\";\n\nconst usedEmails = new Set([\"ada@rovixjs.dev\"]);\nconst app = createApplication({ bodyParser: true });\n\napp.post(\"/accounts\", async (ctx) => {\n  const body = await ctx.readJson<{ email?: string }>();\n  const email = body?.email?.trim().toLowerCase() ?? \"\";\n\n  if (usedEmails.has(email)) {\n    throw new ConflictError(`Email \"${email}\" is already registered.`, {\n      headers: { \"retry-after\": \"0\" },\n    });\n  }\n\n  usedEmails.add(email);\n  return HttpResponse.json({ created: true, email }, 201);\n});\n\nconst addr = await app.listen(0, \"127.0.0.1\");\nconst baseUrl = `http://${addr.host}:${String(addr.port)}`;\n\nconst ok = await fetch(`${baseUrl}/accounts`, {\n  method: \"POST\",\n  headers: { \"content-type\": \"application/json\" },\n  body: JSON.stringify({ email: \"grace@rovixjs.dev\" }),\n});\nconst dup = await fetch(`${baseUrl}/accounts`, {\n  method: \"POST\",\n  headers: { \"content-type\": \"application/json\" },\n  body: JSON.stringify({ email: \"ada@rovixjs.dev\" }),\n});\n\nconsole.log(\"Created:\", ok.status, await ok.json());\nconsole.log(\"Conflict:\", dup.status, dup.headers.get(\"content-type\"), await dup.json());\nawait app.shutdown();",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "title": "4. Explore API: HTTP Contracts & Error Handlers"
    },
    {
      "title": "Response Builders (`@rovixjs-internal/http` / `@rovixjs-internal/node`)",
      "headingLevel": 3,
      "text": "All response builders accept either a numeric status code or `{ statusCode?, headers? }`:",
      "code": {
        "id": "http-and-error-handling-code-2",
        "language": "typescript",
        "filename": "http-and-error-handling-2.ts",
        "content": "export function jsonResponse(data: unknown, init?: HttpResponseInit | number): HttpResponse;\nexport function textResponse(data: string, init?: HttpResponseInit | number): HttpResponse;\nexport function htmlResponse(data: string, init?: HttpResponseInit | number): HttpResponse;\nexport function emptyResponse(init?: HttpResponseInit | number): HttpResponse;\nexport function redirectResponse(location: string, init?: HttpResponseInit | number): HttpResponse;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "inline-fragment",
        "verificationNotes": "Partial inline TypeScript fragment without module imports"
      }
    },
    {
      "text": "Short aliases `json`, `text`, `html`, `empty`, `redirect` and namespace `HttpResponse.{json, text, html, empty, redirect}` are exported as well:",
      "list": [
        "`jsonResponse`, `textResponse`, `htmlResponse`: default `statusCode = 200`.",
        "`emptyResponse`: default `statusCode = 204`.",
        "`redirectResponse`: default `statusCode = 302`; rejects any status code outside `{301, 302, 303, 307, 308}` or empty/CRLF `location` with `HttpResponseError`."
      ]
    },
    {
      "title": "`parseQueryString` (`@rovixjs-internal/http` / `@rovixjs-internal/node`)",
      "headingLevel": 3,
      "text": "Parses a query string into a frozen null-prototype dictionary, stripping dangerous keys (`__proto__`, `constructor`, `prototype`):",
      "code": {
        "id": "http-and-error-handling-code-3",
        "language": "typescript",
        "filename": "http-and-error-handling-3.ts",
        "content": "export function parseQueryString(\n  queryString: string,\n): Readonly<Record<string, string | readonly string[]>>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "inline-fragment",
        "verificationNotes": "Partial inline TypeScript fragment without module imports"
      }
    },
    {
      "text": "**File:** `src/query-helper.ts`",
      "code": {
        "id": "http-and-error-handling-code-4",
        "language": "typescript",
        "filename": "src/query-helper.ts",
        "content": "import { parseQueryString } from \"@rovixjs-internal/http\";\n\nconst parsed = parseQueryString(\"?tag=ts&tag=node&page=2\");\nconsole.log(parsed[\"tag\"]); // [\"ts\", \"node\"]\nconsole.log(parsed[\"page\"]); // \"2\"",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "`resolveHttpServerConfiguration` & `getStatusTitle`",
      "headingLevel": 3,
      "list": [
        "`resolveHttpServerConfiguration(input?)`: Validates and freezes `{ host, port }` against defaults (`host: \"127.0.0.1\"`, `port: 3000`), throwing `HttpServerConfigurationError` on invalid ports or control characters in `host`.",
        "`getStatusTitle(statusCode)`: Maps standard status numbers (e.g., `404 -> \"Not Found\"`, `422 -> \"Unprocessable Entity\"`) with fallback to `\"Internal Server Error\"` (`>= 500`) or `\"Bad Request\"`."
      ]
    },
    {
      "title": "`createHttpErrorHandler`",
      "headingLevel": 3,
      "text": "Builds an `HttpErrorHandler<TRequest>` converting errors into RFC 7807 `ProblemDetails` JSON with correlation IDs and environment-aware redaction:",
      "code": {
        "id": "http-and-error-handling-code-5",
        "language": "typescript",
        "filename": "http-and-error-handling-5.ts",
        "content": "export function createHttpErrorHandler<TRequest extends HttpRequest = HttpRequest>(\n  options?: CreateHttpErrorHandlerOptions,\n): HttpErrorHandler<TRequest>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "inline-fragment",
        "verificationNotes": "Partial inline TypeScript fragment without module imports"
      }
    },
    {
      "list": [
        "**Options (`CreateHttpErrorHandlerOptions`)**:",
        "`environment`: `\"development\" | \"production\" | \"test\"` (defaults to `process.env[\"NODE_ENV\"] === \"production\" ? \"production\" : non-prod`).",
        "`defaultErrorMessage`: Fallback detail for unexposed 5xx errors (default: `\"An unexpected error occurred.\"`).",
        "`correlationIdHeader`: Response header name and lookup header (default: `\"x-correlation-id\"`, falling back to `\"x-request-id\"` or `randomUUID()`).",
        "`defaultHeaders`: Extra headers merged onto every Problem Details response.",
        "`logger`: Callback receiving `{ correlationId, error, level, message, request }` (exceptions inside `logger` are swallowed safely)."
      ],
      "listItems": [
        {
          "text": "**Options (`CreateHttpErrorHandlerOptions`)**:",
          "children": [
            "`environment`: `\"development\" | \"production\" | \"test\"` (defaults to `process.env[\"NODE_ENV\"] === \"production\" ? \"production\" : non-prod`).",
            "`defaultErrorMessage`: Fallback detail for unexposed 5xx errors (default: `\"An unexpected error occurred.\"`).",
            "`correlationIdHeader`: Response header name and lookup header (default: `\"x-correlation-id\"`, falling back to `\"x-request-id\"` or `randomUUID()`).",
            "`defaultHeaders`: Extra headers merged onto every Problem Details response.",
            "`logger`: Callback receiving `{ correlationId, error, level, message, request }` (exceptions inside `logger` are swallowed safely)."
          ]
        }
      ]
    },
    {
      "text": "**File:** `src/custom-error-handler.ts`",
      "code": {
        "id": "http-and-error-handling-code-6",
        "language": "typescript",
        "filename": "src/custom-error-handler.ts",
        "content": "import { BadRequestError, createHttpErrorHandler, type HttpRequest } from \"@rovixjs-internal/http\";\n\nconst handler = createHttpErrorHandler({\n  environment: \"production\",\n  logger: (event) => {\n    console.log(`[${event.level}] ${event.correlationId}: ${event.message}`);\n  },\n});\n\nconst mockReq: HttpRequest = {\n  body: (async function* () {})(),\n  headers: { \"x-correlation-id\": \"corr-101\" },\n  method: \"POST\",\n  signal: new AbortController().signal,\n  url: \"/orders\",\n};\n\nconst problemRes = await handler(new BadRequestError(\"Quantity must be positive.\"), mockReq);\nconsole.log(problemRes.statusCode, problemRes.headers?.[\"x-correlation-id\"], problemRes.body);",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "5. Class Reference: `HttpError` Hierarchy"
    },
    {
      "title": "`HttpError`",
      "headingLevel": 3,
      "text": "Base HTTP exception carrying RFC 7807 metadata and fluent header enrichment (`withHeaders`):",
      "code": {
        "id": "http-and-error-handling-code-7",
        "language": "typescript",
        "filename": "http-and-error-handling-7.ts",
        "content": "export class HttpError extends Error {\n  readonly code: string;\n  readonly expose: boolean;\n  headers?: Readonly<Record<string, HttpResponseHeaderValue>> | undefined;\n  readonly statusCode: number;\n  readonly title: string;\n\n  constructor(statusCode: number, message?: string, options?: HttpErrorOptions);\n  withHeaders(newHeaders: Readonly<Record<string, HttpResponseHeaderValue>>): this;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "inline-fragment",
        "verificationNotes": "Partial inline TypeScript fragment without module imports"
      }
    },
    {
      "title": "Built-In Subclasses (`@rovixjs-internal/http` & `@rovixjs-internal/node`)",
      "headingLevel": 3,
      "table": {
        "headers": [
          "Class",
          "Status",
          "Default Code",
          "Default `expose`"
        ],
        "rows": [
          [
            "`BadRequestError`",
            "`400`",
            "`ROVIX_HTTP_BAD_REQUEST`",
            "`true`"
          ],
          [
            "`UnauthorizedError`",
            "`401`",
            "`ROVIX_HTTP_UNAUTHORIZED`",
            "`true`"
          ],
          [
            "`ForbiddenError`",
            "`403`",
            "`ROVIX_HTTP_FORBIDDEN`",
            "`true`"
          ],
          [
            "`NotFoundError`",
            "`404`",
            "`ROVIX_HTTP_NOT_FOUND`",
            "`true`"
          ],
          [
            "`MethodNotAllowedError`",
            "`405`",
            "`ROVIX_HTTP_METHOD_NOT_ALLOWED`",
            "`true`"
          ],
          [
            "`RequestTimeoutError`",
            "`408`",
            "`ROVIX_HTTP_REQUEST_TIMEOUT`",
            "`true`"
          ],
          [
            "`ConflictError`",
            "`409`",
            "`ROVIX_HTTP_CONFLICT`",
            "`true`"
          ],
          [
            "`PayloadTooLargeError`",
            "`413`",
            "`ROVIX_HTTP_PAYLOAD_TOO_LARGE`",
            "`true`"
          ],
          [
            "`UnsupportedMediaTypeError`",
            "`415`",
            "`ROVIX_HTTP_UNSUPPORTED_MEDIA_TYPE`",
            "`true`"
          ],
          [
            "`UnprocessableEntityError`",
            "`422`",
            "`ROVIX_HTTP_UNPROCESSABLE_ENTITY`",
            "`true`"
          ],
          [
            "`TooManyRequestsError`",
            "`429`",
            "`ROVIX_HTTP_TOO_MANY_REQUESTS`",
            "`true`"
          ],
          [
            "`InternalServerError`",
            "`500`",
            "`ROVIX_HTTP_INTERNAL_SERVER_ERROR`",
            "`false`"
          ],
          [
            "`ServiceUnavailableError`",
            "`503`",
            "`ROVIX_HTTP_SERVICE_UNAVAILABLE`",
            "`false`"
          ]
        ]
      }
    },
    {
      "title": "Domain Subclass Example",
      "headingLevel": 3,
      "text": "**File:** `src/domain/payment-error.ts`",
      "code": {
        "id": "http-and-error-handling-code-8",
        "language": "typescript",
        "filename": "src/domain/payment-error.ts",
        "content": "import { HttpError } from \"@rovixjs-internal/http\";\n\nexport class PaymentGatewayError extends HttpError {\n  constructor(providerMessage: string, cause?: unknown) {\n    super(502, providerMessage, {\n      cause,\n      code: \"PAYMENT_UPSTREAM_FAILURE\",\n      expose: false,\n      title: \"Bad Gateway\",\n    });\n  }\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "In production, `createHttpErrorHandler` preserves `status: 502` and `code: \"PAYMENT_UPSTREAM_FAILURE\"`, normalizes `title` to `\"Internal Server Error\"`, replaces `detail` with `\"An unexpected error occurred.\"`, and omits `stack` and `diagnostics`."
    },
    {
      "title": "6. Practice: Progressive Exercises"
    },
    {
      "title": "Exercise 1 (Beginner): Redirect & Empty Responses",
      "headingLevel": 3,
      "list": [
        "**Objective**: Use `HttpResponse.redirect` and `HttpResponse.empty` safely.",
        "**Requirements**:",
        "Create a `301` redirect to `\"/v2/docs\"`.",
        "Create a `204` empty response with `\"x-session-cleared\": \"true\"`.",
        "Trigger `HttpResponse.redirect(\"/bad\\r\\n\")` inside `try/catch` and verify `HttpResponseError` is thrown.",
        "**Suggested File**: `src/exercises/ex1-responses.ts`"
      ],
      "listItems": [
        {
          "text": "**Objective**: Use `HttpResponse.redirect` and `HttpResponse.empty` safely."
        },
        {
          "text": "**Requirements**:",
          "children": [
            "Create a `301` redirect to `\"/v2/docs\"`.",
            "Create a `204` empty response with `\"x-session-cleared\": \"true\"`.",
            "Trigger `HttpResponse.redirect(\"/bad\\r\\n\")` inside `try/catch` and verify `HttpResponseError` is thrown."
          ],
          "childrenOrdered": true
        },
        {
          "text": "**Suggested File**: `src/exercises/ex1-responses.ts`"
        }
      ]
    },
    {
      "title": "Exercise 2 (Intermediate): Production vs. Development Error Redaction",
      "headingLevel": 3,
      "list": [
        "**Objective**: Compare RFC 7807 JSON emitted by `createHttpErrorHandler` across environments.",
        "**Requirements**:",
        "Construct handlers for `\"development\"` and `\"production\"`.",
        "Invoke both with `new InternalServerError(\"postgres://user:pass@localhost/db\", { cause: new Error(\"socket closed\") })`.",
        "Compare serialized bodies (`stack`/`diagnostics` present in dev, redacted in production).",
        "**Suggested File**: `src/exercises/ex2-error-redaction.ts`"
      ],
      "listItems": [
        {
          "text": "**Objective**: Compare RFC 7807 JSON emitted by `createHttpErrorHandler` across environments."
        },
        {
          "text": "**Requirements**:",
          "children": [
            "Construct handlers for `\"development\"` and `\"production\"`.",
            "Invoke both with `new InternalServerError(\"postgres://user:pass@localhost/db\", { cause: new Error(\"socket closed\") })`.",
            "Compare serialized bodies (`stack`/`diagnostics` present in dev, redacted in production)."
          ],
          "childrenOrdered": true
        },
        {
          "text": "**Suggested File**: `src/exercises/ex2-error-redaction.ts`"
        }
      ]
    },
    {
      "details": {
        "summary": "Solutions for Exercises 1 and 2",
        "sections": [
          {
            "text": "**File:** `src/exercises/ex1-responses.ts`",
            "code": {
              "id": "http-and-error-handling-code-9",
              "language": "typescript",
              "filename": "src/exercises/ex1-responses.ts",
              "content": "import { HttpResponse, HttpResponseError } from \"@rovixjs-internal/http\";\n\nconst redir = HttpResponse.redirect(\"/v2/docs\", 301);\nconst cleared = HttpResponse.empty({ statusCode: 204, headers: { \"x-session-cleared\": \"true\" } });\nconsole.log(\"Redirect:\", redir.statusCode, redir.headers?.[\"location\"]);\nconsole.log(\"Cleared:\", cleared.statusCode, cleared.headers?.[\"x-session-cleared\"]);\n\ntry {\n  HttpResponse.redirect(\"/bad\\r\\n\");\n} catch (error) {\n  console.log(\"Blocked CRLF injection:\", error instanceof HttpResponseError);\n}",
              "executable": false,
              "verificationType": "compile",
              "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
            }
          },
          {
            "text": "**File:** `src/exercises/ex2-error-redaction.ts`",
            "code": {
              "id": "http-and-error-handling-code-10",
              "language": "typescript",
              "filename": "src/exercises/ex2-error-redaction.ts",
              "content": "import {\n  InternalServerError,\n  createHttpErrorHandler,\n  type HttpRequest,\n} from \"@rovixjs-internal/http\";\n\nconst req: HttpRequest = {\n  body: (async function* () {})(),\n  headers: {},\n  method: \"GET\",\n  signal: new AbortController().signal,\n  url: \"/secret\",\n};\n\nconst err = new InternalServerError(\"postgres://user:pass@localhost/db\", {\n  cause: new Error(\"socket closed\"),\n});\n\nconst devRes = await createHttpErrorHandler({ environment: \"development\" })(err, req);\nconst prodRes = await createHttpErrorHandler({ environment: \"production\" })(err, req);\n\nconsole.log(\"DEV:\", devRes.body);\nconsole.log(\"PROD:\", prodRes.body);",
              "executable": false,
              "verificationType": "compile",
              "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
            }
          }
        ]
      }
    },
    {
      "title": "7. Build: Centralized Account Problem-Details API Mini-Project"
    },
    {
      "title": "Objective",
      "headingLevel": 3,
      "text": "Build account lookup (`GET /accounts/:id`) and withdrawal (`POST /accounts/:id/withdraw`) endpoints with custom domain errors (`AccountNotFoundError`, `InsufficientFundsError`), centralized correlation-ID logging via `http.handleRequestError`, and production-safe RFC 7807 responses."
    },
    {
      "title": "Directory Structure",
      "headingLevel": 3,
      "code": {
        "id": "http-and-error-handling-code-11",
        "language": "text",
        "content": "account-errors-api/\n└── src/\n    ├── account.errors.ts\n    └── server.ts",
        "executable": false,
        "verificationType": "none",
        "skipReason": "non-code-artifact",
        "verificationNotes": "Configuration, template, diagram, or terminal output illustration"
      }
    },
    {
      "title": "Complete Source Files",
      "headingLevel": 3,
      "text": "**File:** `src/account.errors.ts`",
      "code": {
        "id": "http-and-error-handling-code-12",
        "language": "typescript",
        "filename": "src/account.errors.ts",
        "content": "import { ConflictError, NotFoundError } from \"@rovixjs-internal/node\";\n\nexport class AccountNotFoundError extends NotFoundError {\n  constructor(accountId: string) {\n    super(`Account \"${accountId}\" does not exist.`, {\n      code: \"ACCOUNT_NOT_FOUND\",\n    });\n  }\n}\n\nexport class InsufficientFundsError extends ConflictError {\n  constructor(accountId: string, balance: number, requested: number) {\n    super(\n      `Account \"${accountId}\" balance (${String(balance)}) is below requested amount (${String(requested)}).`,\n      { code: \"INSUFFICIENT_FUNDS\" },\n    );\n  }\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**File:** `src/server.ts`",
      "code": {
        "id": "http-and-error-handling-code-13",
        "language": "typescript",
        "filename": "src/server.ts",
        "content": "import {\n  BadRequestError,\n  createApplication,\n  createHttpErrorHandler,\n  type NodeHttpRequest,\n} from \"@rovixjs-internal/node\";\nimport { AccountNotFoundError, InsufficientFundsError } from \"./account.errors.js\";\n\nconst balances = new Map<string, number>([\n  [\"acct-1\", 100],\n  [\"acct-2\", 25],\n]);\n\nconst loggedErrors: string[] = [];\n\nconst app = createApplication({\n  bodyParser: true,\n  http: {\n    handleRequestError: createHttpErrorHandler<NodeHttpRequest>({\n      environment: \"production\",\n      logger(event) {\n        loggedErrors.push(`${event.level}:${event.correlationId}:${event.message}`);\n      },\n    }),\n  },\n});\n\napp.get(\"/accounts/:id\", (ctx) => {\n  const id = ctx.getParam(\"id\") ?? \"\";\n  const balance = balances.get(id);\n  if (balance === undefined) {\n    throw new AccountNotFoundError(id);\n  }\n  return ctx.json({ id, balance });\n});\n\napp.post(\"/accounts/:id/withdraw\", async (ctx) => {\n  const id = ctx.getParam(\"id\") ?? \"\";\n  const balance = balances.get(id);\n  if (balance === undefined) {\n    throw new AccountNotFoundError(id);\n  }\n\n  const body = await ctx.readJson<{ amount?: unknown }>();\n  if (typeof body?.amount !== \"number\" || !Number.isFinite(body.amount) || body.amount <= 0) {\n    throw new BadRequestError(\"Field 'amount' must be a positive number.\");\n  }\n\n  if (balance < body.amount) {\n    throw new InsufficientFundsError(id, balance, body.amount);\n  }\n\n  const nextBalance = balance - body.amount;\n  balances.set(id, nextBalance);\n  return ctx.json({ id, balance: nextBalance });\n});\n\nconst addr = await app.listen(0, \"127.0.0.1\");\nconst baseUrl = `http://${addr.host}:${String(addr.port)}`;\n\ntry {\n  const missing = await fetch(`${baseUrl}/accounts/acct-999`, {\n    headers: { \"x-correlation-id\": \"req-missing-1\" },\n  });\n  const overdraft = await fetch(`${baseUrl}/accounts/acct-2/withdraw`, {\n    method: \"POST\",\n    headers: {\n      \"content-type\": \"application/json\",\n      \"x-correlation-id\": \"req-overdraft-2\",\n    },\n    body: JSON.stringify({ amount: 500 }),\n  });\n\n  console.log(\"404:\", missing.status, await missing.json());\n  console.log(\"409:\", overdraft.status, await overdraft.json());\n  console.log(\"Logged events:\", loggedErrors);\n} finally {\n  await app.shutdown();\n}",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "title": "Verify Expected Output",
      "headingLevel": 3,
      "list": [
        "`GET /accounts/acct-999` → `404` with `\"code\": \"ACCOUNT_NOT_FOUND\"` and correlation ID `\"req-missing-1\"`.",
        "`POST /accounts/acct-2/withdraw` with `{ \"amount\": 500 }` → `409` with `\"code\": \"INSUFFICIENT_FUNDS\"` and `\"req-overdraft-2\"`.",
        "`environment: \"production\"` keeps `stack` and `diagnostics` omitted from client responses while logging structured events internally."
      ]
    },
    {
      "title": "8. Common Mistakes & Troubleshooting",
      "table": {
        "headers": [
          "Symptom",
          "Likely Cause",
          "Solution"
        ],
        "rows": [
          [
            "`500` response hides custom message in production",
            "`InternalServerError` defaults `expose: false` and prod redacts 5xx",
            "Keep secrets out of client details; inspect internal causes in `logger(event)`."
          ],
          [
            "Returning `null` or `undefined` fails TypeScript",
            "Handlers must always return `HttpResponse`",
            "Return `ctx.empty(204)` or `HttpResponse.empty(204)` for empty bodies."
          ],
          [
            "Headers dropped when throwing inside middleware",
            "Middleware did not attach headers during unwind",
            "Catch, call `err.withHeaders(...)`, and rethrow — or use `@rovixjs-internal/security` helpers."
          ]
        ]
      }
    },
    {
      "title": "9. Next Steps",
      "list": [
        "[HTTP & Routing](/docs/http-and-routing) — Radix-trie matching, groups, class controllers, and middleware guards.",
        "[Request Body Parsing](/docs/request-body-parsing) — Streaming JSON, text, URL-encoded, and multipart limits.",
        "[Logging & Error Correlation](/docs/logging-and-error-handling) — Wire `@rovixjs-internal/logger-pino` with `X-Request-Id`."
      ]
    }
  ]
};

export default doc;
