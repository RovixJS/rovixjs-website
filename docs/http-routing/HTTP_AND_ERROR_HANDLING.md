# HTTP Contracts & Error Handling

**Framework Packages:** `@rovixjs-internal/http`, `@rovixjs-internal/node`  
**Audience:** Backend Developers  
**Level:** Beginner to Intermediate  
**Prerequisites:** [Getting Started](../getting-started/QUICKSTART.md)  
**Related Guides:** [HTTP & Routing](./HTTP_AND_ROUTING.md), [Request Body Parsing](./REQUEST_BODY_PARSING.md), [Validation & Standard Schema](../validation/VALIDATION.md)

---

## 1. Learn: Transport-Neutral HTTP & RFC 7807 Errors

**RovixJS** separates transport-neutral HTTP semantics (`@rovixjs-internal/http`) from the Node.js socket server (`@rovixjs-internal/node`) and radix-trie router (`@rovixjs-internal/router`). Route handlers never mutate Node's raw `ServerResponse` directly; instead, they read an immutable `HttpRequest` and return a frozen `HttpResponse`.

When anything throws — whether a typed `BadRequestError`, malformed JSON `SyntaxError`, or an unexpected runtime exception — a centralized RFC 7807 error boundary (`createHttpErrorHandler`) serializes clean `application/problem+json` responses while redacting internal details in production (`ADR-010`, `ADR-026`, `ADR-030`).

---

## 2. Understand: Frozen Responses & Error Exposure Boundaries

### Frozen Responses & CRLF Defense

- Every response builder (`jsonResponse`, `textResponse`, `htmlResponse`, `emptyResponse`, `redirectResponse`, or `HttpResponse.*`) creates a frozen `HttpResponse` object with lowercase, null-prototype headers.
- Header values containing `\r` or `\n` immediately throw `HttpResponseError` (`ROVIX_HTTP_RESPONSE_INVALID`) to prevent HTTP response splitting.

### Client vs. Server Error Exposure Boundary

- **Client errors (`statusCode < 500`)**: Default to `expose: true`, surfacing `.message` inside the Problem Details `detail` field and preserving optional `.issues` as `invalidParams`.
- **Server errors (`InternalServerError`, `ServiceUnavailableError`, or unhandled exceptions)**: Default to `expose: false` in production (`NODE_ENV === "production"` or `environment: "production"`), replacing `detail` with `"An unexpected error occurred."` and omitting `stack` and `diagnostics`.
- **Cause preservation**: Every error class preserves `{ cause }`, which `createHttpErrorHandler` forwards to its optional `logger` callback before redacting output sent to HTTP clients.

---

## 3. Quick Start

**File:** `src/http-errors-quickstart.ts`

```ts
import { ConflictError, HttpResponse, createApplication } from "@rovixjs-internal/node";

const usedEmails = new Set(["ada@rovixjs.dev"]);
const app = createApplication({ bodyParser: true });

app.post("/accounts", async (ctx) => {
  const body = await ctx.readJson<{ email?: string }>();
  const email = body?.email?.trim().toLowerCase() ?? "";

  if (usedEmails.has(email)) {
    throw new ConflictError(`Email "${email}" is already registered.`, {
      headers: { "retry-after": "0" },
    });
  }

  usedEmails.add(email);
  return HttpResponse.json({ created: true, email }, 201);
});

const addr = await app.listen(0, "127.0.0.1");
const baseUrl = `http://${addr.host}:${String(addr.port)}`;

const ok = await fetch(`${baseUrl}/accounts`, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ email: "grace@rovixjs.dev" }),
});
const dup = await fetch(`${baseUrl}/accounts`, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ email: "ada@rovixjs.dev" }),
});

console.log("Created:", ok.status, await ok.json());
console.log("Conflict:", dup.status, dup.headers.get("content-type"), await dup.json());
await app.shutdown();
```

---

## 4. Explore API: HTTP Contracts & Error Handlers

### Response Builders (`@rovixjs-internal/http` / `@rovixjs-internal/node`)

All response builders accept either a numeric status code or `{ statusCode?, headers? }`:

```ts
export function jsonResponse(data: unknown, init?: HttpResponseInit | number): HttpResponse;
export function textResponse(data: string, init?: HttpResponseInit | number): HttpResponse;
export function htmlResponse(data: string, init?: HttpResponseInit | number): HttpResponse;
export function emptyResponse(init?: HttpResponseInit | number): HttpResponse;
export function redirectResponse(location: string, init?: HttpResponseInit | number): HttpResponse;
```

Short aliases `json`, `text`, `html`, `empty`, `redirect` and namespace `HttpResponse.{json, text, html, empty, redirect}` are exported as well:

- `jsonResponse`, `textResponse`, `htmlResponse`: default `statusCode = 200`.
- `emptyResponse`: default `statusCode = 204`.
- `redirectResponse`: default `statusCode = 302`; rejects any status code outside `{301, 302, 303, 307, 308}` or empty/CRLF `location` with `HttpResponseError`.

### `parseQueryString` (`@rovixjs-internal/http` / `@rovixjs-internal/node`)

Parses a query string into a frozen null-prototype dictionary, stripping dangerous keys (`__proto__`, `constructor`, `prototype`):

```ts
export function parseQueryString(
  queryString: string,
): Readonly<Record<string, string | readonly string[]>>;
```

**File:** `src/query-helper.ts`

```ts
import { parseQueryString } from "@rovixjs-internal/http";

const parsed = parseQueryString("?tag=ts&tag=node&page=2");
console.log(parsed["tag"]); // ["ts", "node"]
console.log(parsed["page"]); // "2"
```

### `resolveHttpServerConfiguration` & `getStatusTitle`

- `resolveHttpServerConfiguration(input?)`: Validates and freezes `{ host, port }` against defaults (`host: "127.0.0.1"`, `port: 3000`), throwing `HttpServerConfigurationError` on invalid ports or control characters in `host`.
- `getStatusTitle(statusCode)`: Maps standard status numbers (e.g., `404 -> "Not Found"`, `422 -> "Unprocessable Entity"`) with fallback to `"Internal Server Error"` (`>= 500`) or `"Bad Request"`.

### `createHttpErrorHandler`

Builds an `HttpErrorHandler<TRequest>` converting errors into RFC 7807 `ProblemDetails` JSON with correlation IDs and environment-aware redaction:

```ts
export function createHttpErrorHandler<TRequest extends HttpRequest = HttpRequest>(
  options?: CreateHttpErrorHandlerOptions,
): HttpErrorHandler<TRequest>;
```

- **Options (`CreateHttpErrorHandlerOptions`)**:
  - `environment`: `"development" | "production" | "test"` (defaults to `process.env["NODE_ENV"] === "production" ? "production" : non-prod`).
  - `defaultErrorMessage`: Fallback detail for unexposed 5xx errors (default: `"An unexpected error occurred."`).
  - `correlationIdHeader`: Response header name and lookup header (default: `"x-correlation-id"`, falling back to `"x-request-id"` or `randomUUID()`).
  - `defaultHeaders`: Extra headers merged onto every Problem Details response.
  - `logger`: Callback receiving `{ correlationId, error, level, message, request }` (exceptions inside `logger` are swallowed safely).

**File:** `src/custom-error-handler.ts`

```ts
import { BadRequestError, createHttpErrorHandler, type HttpRequest } from "@rovixjs-internal/http";

const handler = createHttpErrorHandler({
  environment: "production",
  logger: (event) => {
    console.log(`[${event.level}] ${event.correlationId}: ${event.message}`);
  },
});

const mockReq: HttpRequest = {
  body: (async function* () {})(),
  headers: { "x-correlation-id": "corr-101" },
  method: "POST",
  signal: new AbortController().signal,
  url: "/orders",
};

const problemRes = await handler(new BadRequestError("Quantity must be positive."), mockReq);
console.log(problemRes.statusCode, problemRes.headers?.["x-correlation-id"], problemRes.body);
```

---

## 5. Class Reference: `HttpError` Hierarchy

### `HttpError`

Base HTTP exception carrying RFC 7807 metadata and fluent header enrichment (`withHeaders`):

```ts
export class HttpError extends Error {
  readonly code: string;
  readonly expose: boolean;
  headers?: Readonly<Record<string, HttpResponseHeaderValue>> | undefined;
  readonly statusCode: number;
  readonly title: string;

  constructor(statusCode: number, message?: string, options?: HttpErrorOptions);
  withHeaders(newHeaders: Readonly<Record<string, HttpResponseHeaderValue>>): this;
}
```

### Built-In Subclasses (`@rovixjs-internal/http` & `@rovixjs-internal/node`)

| Class | Status | Default Code | Default `expose` |
| :--- | :--- | :--- | :--- |
| `BadRequestError` | `400` | `ROVIX_HTTP_BAD_REQUEST` | `true` |
| `UnauthorizedError` | `401` | `ROVIX_HTTP_UNAUTHORIZED` | `true` |
| `ForbiddenError` | `403` | `ROVIX_HTTP_FORBIDDEN` | `true` |
| `NotFoundError` | `404` | `ROVIX_HTTP_NOT_FOUND` | `true` |
| `MethodNotAllowedError` | `405` | `ROVIX_HTTP_METHOD_NOT_ALLOWED` | `true` |
| `RequestTimeoutError` | `408` | `ROVIX_HTTP_REQUEST_TIMEOUT` | `true` |
| `ConflictError` | `409` | `ROVIX_HTTP_CONFLICT` | `true` |
| `PayloadTooLargeError` | `413` | `ROVIX_HTTP_PAYLOAD_TOO_LARGE` | `true` |
| `UnsupportedMediaTypeError` | `415` | `ROVIX_HTTP_UNSUPPORTED_MEDIA_TYPE` | `true` |
| `UnprocessableEntityError` | `422` | `ROVIX_HTTP_UNPROCESSABLE_ENTITY` | `true` |
| `TooManyRequestsError` | `429` | `ROVIX_HTTP_TOO_MANY_REQUESTS` | `true` |
| `InternalServerError` | `500` | `ROVIX_HTTP_INTERNAL_SERVER_ERROR` | `false` |
| `ServiceUnavailableError` | `503` | `ROVIX_HTTP_SERVICE_UNAVAILABLE` | `false` |

### Domain Subclass Example

**File:** `src/domain/payment-error.ts`

```ts
import { HttpError } from "@rovixjs-internal/http";

export class PaymentGatewayError extends HttpError {
  constructor(providerMessage: string, cause?: unknown) {
    super(502, providerMessage, {
      cause,
      code: "PAYMENT_UPSTREAM_FAILURE",
      expose: false,
      title: "Bad Gateway",
    });
  }
}
```

In production, `createHttpErrorHandler` preserves `status: 502` and `code: "PAYMENT_UPSTREAM_FAILURE"`, normalizes `title` to `"Internal Server Error"`, replaces `detail` with `"An unexpected error occurred."`, and omits `stack` and `diagnostics`.

---

## 6. Practice: Progressive Exercises

### Exercise 1 (Beginner): Redirect & Empty Responses

- **Objective**: Use `HttpResponse.redirect` and `HttpResponse.empty` safely.
- **Requirements**:
  1. Create a `301` redirect to `"/v2/docs"`.
  2. Create a `204` empty response with `"x-session-cleared": "true"`.
  3. Trigger `HttpResponse.redirect("/bad\r\n")` inside `try/catch` and verify `HttpResponseError` is thrown.
- **Suggested File**: `src/exercises/ex1-responses.ts`

### Exercise 2 (Intermediate): Production vs. Development Error Redaction

- **Objective**: Compare RFC 7807 JSON emitted by `createHttpErrorHandler` across environments.
- **Requirements**:
  1. Construct handlers for `"development"` and `"production"`.
  2. Invoke both with `new InternalServerError("postgres://user:pass@localhost/db", { cause: new Error("socket closed") })`.
  3. Compare serialized bodies (`stack`/`diagnostics` present in dev, redacted in production).
- **Suggested File**: `src/exercises/ex2-error-redaction.ts`

<details>
<summary>Solutions for Exercises 1 and 2</summary>

**File:** `src/exercises/ex1-responses.ts`

```ts
import { HttpResponse, HttpResponseError } from "@rovixjs-internal/http";

const redir = HttpResponse.redirect("/v2/docs", 301);
const cleared = HttpResponse.empty({ statusCode: 204, headers: { "x-session-cleared": "true" } });
console.log("Redirect:", redir.statusCode, redir.headers?.["location"]);
console.log("Cleared:", cleared.statusCode, cleared.headers?.["x-session-cleared"]);

try {
  HttpResponse.redirect("/bad\r\n");
} catch (error) {
  console.log("Blocked CRLF injection:", error instanceof HttpResponseError);
}
```

**File:** `src/exercises/ex2-error-redaction.ts`

```ts
import {
  InternalServerError,
  createHttpErrorHandler,
  type HttpRequest,
} from "@rovixjs-internal/http";

const req: HttpRequest = {
  body: (async function* () {})(),
  headers: {},
  method: "GET",
  signal: new AbortController().signal,
  url: "/secret",
};

const err = new InternalServerError("postgres://user:pass@localhost/db", {
  cause: new Error("socket closed"),
});

const devRes = await createHttpErrorHandler({ environment: "development" })(err, req);
const prodRes = await createHttpErrorHandler({ environment: "production" })(err, req);

console.log("DEV:", devRes.body);
console.log("PROD:", prodRes.body);
```

</details>

---

## 7. Build: Centralized Account Problem-Details API Mini-Project

### Objective

Build account lookup (`GET /accounts/:id`) and withdrawal (`POST /accounts/:id/withdraw`) endpoints with custom domain errors (`AccountNotFoundError`, `InsufficientFundsError`), centralized correlation-ID logging via `http.handleRequestError`, and production-safe RFC 7807 responses.

### Directory Structure

```text
account-errors-api/
└── src/
    ├── account.errors.ts
    └── server.ts
```

### Complete Source Files

**File:** `src/account.errors.ts`

```ts
import { ConflictError, NotFoundError } from "@rovixjs-internal/node";

export class AccountNotFoundError extends NotFoundError {
  constructor(accountId: string) {
    super(`Account "${accountId}" does not exist.`, {
      code: "ACCOUNT_NOT_FOUND",
    });
  }
}

export class InsufficientFundsError extends ConflictError {
  constructor(accountId: string, balance: number, requested: number) {
    super(
      `Account "${accountId}" balance (${String(balance)}) is below requested amount (${String(requested)}).`,
      { code: "INSUFFICIENT_FUNDS" },
    );
  }
}
```

**File:** `src/server.ts`

```ts
import {
  BadRequestError,
  createApplication,
  createHttpErrorHandler,
  type NodeHttpRequest,
} from "@rovixjs-internal/node";
import { AccountNotFoundError, InsufficientFundsError } from "./account.errors.js";

const balances = new Map<string, number>([
  ["acct-1", 100],
  ["acct-2", 25],
]);

const loggedErrors: string[] = [];

const app = createApplication({
  bodyParser: true,
  http: {
    handleRequestError: createHttpErrorHandler<NodeHttpRequest>({
      environment: "production",
      logger(event) {
        loggedErrors.push(`${event.level}:${event.correlationId}:${event.message}`);
      },
    }),
  },
});

app.get("/accounts/:id", (ctx) => {
  const id = ctx.getParam("id") ?? "";
  const balance = balances.get(id);
  if (balance === undefined) {
    throw new AccountNotFoundError(id);
  }
  return ctx.json({ id, balance });
});

app.post("/accounts/:id/withdraw", async (ctx) => {
  const id = ctx.getParam("id") ?? "";
  const balance = balances.get(id);
  if (balance === undefined) {
    throw new AccountNotFoundError(id);
  }

  const body = await ctx.readJson<{ amount?: unknown }>();
  if (typeof body?.amount !== "number" || !Number.isFinite(body.amount) || body.amount <= 0) {
    throw new BadRequestError("Field 'amount' must be a positive number.");
  }

  if (balance < body.amount) {
    throw new InsufficientFundsError(id, balance, body.amount);
  }

  const nextBalance = balance - body.amount;
  balances.set(id, nextBalance);
  return ctx.json({ id, balance: nextBalance });
});

const addr = await app.listen(0, "127.0.0.1");
const baseUrl = `http://${addr.host}:${String(addr.port)}`;

try {
  const missing = await fetch(`${baseUrl}/accounts/acct-999`, {
    headers: { "x-correlation-id": "req-missing-1" },
  });
  const overdraft = await fetch(`${baseUrl}/accounts/acct-2/withdraw`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-correlation-id": "req-overdraft-2",
    },
    body: JSON.stringify({ amount: 500 }),
  });

  console.log("404:", missing.status, await missing.json());
  console.log("409:", overdraft.status, await overdraft.json());
  console.log("Logged events:", loggedErrors);
} finally {
  await app.shutdown();
}
```

### Verify Expected Output

- `GET /accounts/acct-999` → `404` with `"code": "ACCOUNT_NOT_FOUND"` and correlation ID `"req-missing-1"`.
- `POST /accounts/acct-2/withdraw` with `{ "amount": 500 }` → `409` with `"code": "INSUFFICIENT_FUNDS"` and `"req-overdraft-2"`.
- `environment: "production"` keeps `stack` and `diagnostics` omitted from client responses while logging structured events internally.

---

## 8. Common Mistakes & Troubleshooting

| Symptom | Likely Cause | Solution |
| :--- | :--- | :--- |
| `500` response hides custom message in production | `InternalServerError` defaults `expose: false` and prod redacts 5xx | Keep secrets out of client details; inspect internal causes in `logger(event)`. |
| Returning `null` or `undefined` fails TypeScript | Handlers must always return `HttpResponse` | Return `ctx.empty(204)` or `HttpResponse.empty(204)` for empty bodies. |
| Headers dropped when throwing inside middleware | Middleware did not attach headers during unwind | Catch, call `err.withHeaders(...)`, and rethrow — or use `@rovixjs-internal/security` helpers. |

---

## 9. Next Steps

- [HTTP & Routing](./HTTP_AND_ROUTING.md) — Radix-trie matching, groups, class controllers, and middleware guards.
- [Request Body Parsing](./REQUEST_BODY_PARSING.md) — Streaming JSON, text, URL-encoded, and multipart limits.
- [Logging & Error Correlation](../observability/LOGGING_AND_ERRORS.md) — Wire `@rovixjs-internal/logger-pino` with `X-Request-Id`.
