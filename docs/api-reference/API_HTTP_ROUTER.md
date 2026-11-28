# API Reference — HTTP, Router & Node Adapter

- **Section:** 15 — API Reference
- **Verified Scope:** `@rovixjs-internal/*` `0.0.0` (Private pre-release) · **AST Exports:** 265 (137 canonical, 128 re-exports) · **Documented:** 137/137
- **Companion Guide:** [HTTP & Routing](../http-routing/HTTP_AND_ROUTING.md) · [All Packages Portal](./API_REFERENCE.md)

Complete AST-verified API reference for @rovixjs-internal/http, @rovixjs-internal/router, and @rovixjs-internal/node: RFC 7807 error boundaries, body/multipart parsing, radix router, controllers, and Node HTTP runtime.

---

## Packages Covered

| Package | Canonical | Re-exports | Total AST | Status | Role |
| --- | ---: | ---: | ---: | --- | --- |
| `@rovixjs-internal/http` | 92 | 0 | 92 | Implemented | HTTP request/response primitives, RFC 7807 Problem Details errors, middleware composer, and multipart/JSON/urlencoded parsers. |
| `@rovixjs-internal/router` | 34 | 35 | 69 | Implemented | Radix-trie HTTP router, controller registration, route groups, parameters, and RouteContext helpers. |
| `@rovixjs-internal/node` | 11 | 93 | 104 | Implemented | Native Node.js HTTP server adapter and unified createNodeHttpApplication runtime. |

---

## `@rovixjs-internal/http`

HTTP request/response primitives, RFC 7807 Problem Details errors, middleware composer, and multipart/JSON/urlencoded parsers. Total AST-verified exports: **92** (**92** canonical, **0** re-exports).

| Symbol | Kind | Stability | Summary |
| --- | --- | --- | --- |
| [`BadRequestError`](#badrequesterror) | `class` | Public | HttpError subclass representing HTTP 400 Bad Request. |
| [`bodyParser`](#bodyparser) | `const` | Public | Primary alias export for createBodyParserMiddleware. |
| [`BodyParserOptions`](#bodyparseroptions) | `interface` | Public | Options extending ParseBodyOptions for bodyParser/createBodyParserMiddleware adding a limit alias for maxBytes. |
| [`BodyReaderOptions`](#bodyreaderoptions) | `interface` | Public | Base options interface for body readers specifying the maximum permitted byte limit. |
| [`ComposedMiddleware`](#composedmiddleware) | `type` | Public | Compiled async pipeline function produced by composeMiddleware that executes middleware and terminal handler for a context. |
| [`composeMiddleware`](#composemiddleware) | `function` | Public | Compiles an ordered array of middleware and a terminal function into a single async pipeline with guarded next() continuations. |
| [`ConflictError`](#conflicterror) | `class` | Public | HttpError subclass representing HTTP 409 Conflict. |
| [`createBodyParserMiddleware`](#createbodyparsermiddleware) | `function` | Public | Creates an HttpMiddleware that automatically parses non-GET/HEAD/OPTIONS request bodies and assigns context.body before calling next(). |
| [`createHttpErrorHandler`](#createhttperrorhandler) | `function` | Public | Creates an HttpErrorHandler that formats thrown errors into RFC 7807 application/problem+json HttpResponse objects. |
| [`CreateHttpErrorHandlerOptions`](#createhttperrorhandleroptions) | `interface` | Public | Configuration options for createHttpErrorHandler controlling correlation header, default message, headers, environment, and logger hook. |
| [`DEFAULT_MAX_BODY_BYTES`](#defaultmaxbodybytes) | `const` | Public | Default maximum request body byte limit (1,048,576 bytes / 1 MB) enforced by readBodyBuffer. |
| [`DEFAULT_MAX_FIELDS`](#defaultmaxfields) | `const` | Public | Default maximum number of non-file multipart form fields (1000). |
| [`DEFAULT_MAX_FIELDS_SIZE`](#defaultmaxfieldssize) | `const` | Public | Default maximum cumulative byte size (1,048,576 bytes / 1 MB) across all non-file multipart form fields. |
| [`DEFAULT_MAX_FILE_SIZE`](#defaultmaxfilesize) | `const` | Public | Default maximum byte size (10,485,760 bytes / 10 MB) per uploaded multipart file part. |
| [`DEFAULT_MAX_FILES`](#defaultmaxfiles) | `const` | Public | Default maximum number of uploaded file parts (10) in a multipart payload. |
| [`DEFAULT_MAX_MULTIPART_BYTES`](#defaultmaxmultipartbytes) | `const` | Public | Default maximum total byte size (10,485,760 bytes / 10 MB) for multipart request bodies. |
| [`defaultHttpServerConfiguration`](#defaulthttpserverconfiguration) | `const` | Public | Frozen default HTTP server configuration targeting loopback host '127.0.0.1' and port 3000. |
| [`empty`](#empty) | `function` | Public | Direct named alias export of emptyResponse. |
| [`emptyResponse`](#emptyresponse) | `function` | Public | Builds a frozen bodyless HttpResponse defaulting to status 204 No Content. |
| [`ErrorLogEvent`](#errorlogevent) | `interface` | Public | Structured error log payload passed to the logger callback configured in createHttpErrorHandler. |
| [`ForbiddenError`](#forbiddenerror) | `class` | Public | HttpError subclass representing HTTP 403 Forbidden. |
| [`getCachedBody`](#getcachedbody) | `function` | Internal / Plumbing | Retrieves any previously parsed body stored for an HttpRequest in the internal WeakMap cache. |
| [`getStatusTitle`](#getstatustitle) | `function` | Public | Resolves a canonical HTTP reason phrase for common 4xx and 5xx status codes with 400/500 fallbacks. |
| [`html`](#html) | `function` | Public | Direct named alias export of htmlResponse. |
| [`htmlResponse`](#htmlresponse) | `function` | Public | Builds a frozen HttpResponse with an HTML string body and default UTF-8 text/html Content-Type header. |
| [`HttpAdapterError`](#httpadaptererror) | `class` | Public | Base error class for HTTP adapter configuration, lifecycle state, startup, shutdown, and response validation errors. |
| [`HttpError`](#httperror) | `class` | Public | Base HTTP error class carrying statusCode, stable code, expose flag, Problem Details title, and optional headers. |
| [`HttpErrorHandler`](#httperrorhandler) | `type` | Public | Function type for translating a thrown error cause and request into an HttpResponse. |
| [`HttpErrorOptions`](#httperroroptions) | `interface` | Public | Options object for customizing HttpError cause, machine code, exposure flag, response headers, and Problem Details title. |
| [`HttpHandler`](#httphandler) | `type` | Public | Function type for a transport-neutral request handler taking an HttpRequest and returning an HttpResponse synchronously or asynchronously. |
| [`HttpMiddleware`](#httpmiddleware) | `type` | Public | Function type for onion-style middleware receiving a context and a guarded next() continuation. |
| [`HttpRequest`](#httprequest) | `interface` | Public | Transport-neutral read-only HTTP request contract exposing a streaming body, headers, method, abort signal, and URL. |
| [`HttpRequestHeaderValue`](#httprequestheadervalue) | `type` | Public | Type alias representing an incoming HTTP request header value as a single string, readonly string array, or undefined. |
| [`HttpResponse`](#httpresponse) | `const` | Public | Merged TypeScript interface (statusCode, optional headers, optional string or Uint8Array body) and frozen companion factory namespace (empty, html, json, redirect, text). |
| [`HttpResponseError`](#httpresponseerror) | `class` | Public | Adapter error thrown when constructing or writing an invalid HTTP response (header CRLF injection, invalid redirect, or invalid statusCode). |
| [`HttpResponseHeaderValue`](#httpresponseheadervalue) | `type` | Public | Type alias representing an outgoing HTTP response header value as a number, string, or readonly string array. |
| [`HttpResponseInit`](#httpresponseinit) | `interface` | Public | Optional configuration object passed to response builder helpers to override statusCode and custom headers. |
| [`HttpServerAdapter`](#httpserveradapter) | `interface` | Public | Transport-agnostic server adapter interface for observing address, configuration, and state and controlling listen/close lifecycle. |
| [`HttpServerAddress`](#httpserveraddress) | `interface` | Public | Resolved bound TCP socket address interface exposing family, host, and port. |
| [`HttpServerConfiguration`](#httpserverconfiguration) | `interface` | Public | Resolved, non-optional server bind configuration interface containing host and port. |
| [`HttpServerConfigurationError`](#httpserverconfigurationerror) | `class` | Public | Adapter error thrown when resolved host or port server configuration fails validation. |
| [`HttpServerConfigurationInput`](#httpserverconfigurationinput) | `interface` | Public | Optional input configuration interface for specifying server host and port. |
| [`HttpServerShutdownError`](#httpservershutdownerror) | `class` | Public | Adapter error wrapping failures encountered while closing the HTTP server. |
| [`HttpServerStartupError`](#httpserverstartuperror) | `class` | Public | Adapter error wrapping failures encountered while binding and starting the HTTP server. |
| [`HttpServerState`](#httpserverstate) | `type` | Public | String literal union representing the six lifecycle states of an HttpServerAdapter: 'idle' \| 'starting' \| 'listening' \| 'closing' \| 'closed' \| 'failed'. |
| [`HttpServerStateError`](#httpserverstateerror) | `class` | Public | Adapter error thrown when an operation is attempted while the HTTP server is in an incompatible HttpServerState. |
| [`InternalServerError`](#internalservererror) | `class` | Public | HttpError subclass representing HTTP 500 Internal Server Error with expose defaulted to false. |
| [`isJsonMediaType`](#isjsonmediatype) | `function` | Public | Checks whether a lowercased media type essence represents JSON ('application/json' or '+json' structured suffix). |
| [`isMultipartMediaType`](#ismultipartmediatype) | `function` | Public | Checks whether a lowercased media type essence equals 'multipart/form-data'. |
| [`isTextMediaType`](#istextmediatype) | `function` | Public | Checks whether a lowercased media type essence belongs to the 'text/*' family. |
| [`isUrlEncodedMediaType`](#isurlencodedmediatype) | `function` | Public | Checks whether a lowercased media type essence equals 'application/x-www-form-urlencoded'. |
| [`json`](#json) | `function` | Public | Direct named alias export of jsonResponse. |
| [`JsonBodyOptions`](#jsonbodyoptions) | `interface` | Public | Options extending BodyReaderOptions for readJsonBody supporting empty bodies and strict JSON media-type checking. |
| [`jsonResponse`](#jsonresponse) | `function` | Public | Builds a frozen HttpResponse with a JSON-serialized body and default UTF-8 application/json Content-Type header. |
| [`MethodNotAllowedError`](#methodnotallowederror) | `class` | Public | HttpError subclass representing HTTP 405 Method Not Allowed. |
| [`MiddlewareContinuationError`](#middlewarecontinuationerror) | `class` | Public | Error thrown when a middleware invokes next() more than once or after the middleware has already completed. |
| [`MiddlewareContinuationFailure`](#middlewarecontinuationfailure) | `type` | Public | Discriminated string union ('inactive' \| 'repeated') describing invalid middleware next() calls. |
| [`MiddlewareNext`](#middlewarenext) | `type` | Public | Continuation callback type passed to HttpMiddleware to invoke the next middleware or terminal handler. |
| [`MultipartBodyOptions`](#multipartbodyoptions) | `interface` | Public | Combined options interface merging BodyReaderOptions and MultipartOptions for readMultipartBody. |
| [`MultipartData`](#multipartdata) | `interface` | Public | Parsed multipart/form-data result containing frozen form fields and an array of MultipartFile objects. |
| [`MultipartFile`](#multipartfile) | `interface` | Public | Metadata and owned Buffer payload for an uploaded file part extracted from a multipart/form-data request. |
| [`MultipartOptions`](#multipartoptions) | `interface` | Public | Limits configuration for multipart parsing (field count, cumulative field bytes, individual file size, file count, and total body bytes). |
| [`NotFoundError`](#notfounderror) | `class` | Public | HttpError subclass representing HTTP 404 Not Found. |
| [`ParseBodyOptions`](#parsebodyoptions) | `interface` | Public | Options extending BodyReaderOptions for parseRequestBody automatic content-type negotiation. |
| [`ParsedMediaType`](#parsedmediatype) | `interface` | Public | Structured representation of a parsed Content-Type header exposing essence, type, and lowercased parameters. |
| [`parseMediaType`](#parsemediatype) | `function` | Public | Parses an HTTP Content-Type header string into its lowercased media type essence and parameters. |
| [`parseMultipartBuffer`](#parsemultipartbuffer) | `function` | Public | Parses a buffered multipart/form-data payload into frozen fields and MultipartFile entries with strict limits and header sanitization. |
| [`parseQueryString`](#parsequerystring) | `function` | Public | Parses a URL query string into a frozen null-prototype dictionary with prototype-pollution protection. |
| [`parseRequestBody`](#parserequestbody) | `function` | Public | Automatically selects and runs the appropriate body parser based on the request's Content-Type header, returning any cached parsed body immediately. |
| [`PayloadTooLargeError`](#payloadtoolargeerror) | `class` | Public | HttpError subclass representing HTTP 413 Payload Too Large. |
| [`ProblemDetails`](#problemdetails) | `interface` | Public | RFC 7807 Problem Details JSON response schema produced by createHttpErrorHandler. |
| [`readBodyBuffer`](#readbodybuffer) | `function` | Public | Streams, size-limits, coalesces, and caches the raw request body into a single Node.js Buffer. |
| [`readJsonBody`](#readjsonbody) | `function` | Public | Reads, parses, prototype-sanitizes, and caches a JSON request body with single-consumption coalescing. |
| [`readMultipartBody`](#readmultipartbody) | `function` | Public | Validates multipart/form-data Content-Type and boundary, buffers up to the multipart byte limit, parses fields/files, and caches the result. |
| [`readTextBody`](#readtextbody) | `function` | Public | Reads the request body buffer and decodes it as text using an explicit encoding, Content-Type charset, or UTF-8 fallback. |
| [`readUrlEncodedBody`](#readurlencodedbody) | `function` | Public | Parses an application/x-www-form-urlencoded body into a frozen null-prototype dictionary with key-count and prototype-pollution guards. |
| [`redirect`](#redirect) | `function` | Public | Direct named alias export of redirectResponse. |
| [`redirectResponse`](#redirectresponse) | `function` | Public | Builds a frozen HTTP redirect response with a validated Location header, text fallback body, and redirect status code. |
| [`RequestTimeoutError`](#requesttimeouterror) | `class` | Public | HttpError subclass representing HTTP 408 Request Timeout. |
| [`resolveHttpServerConfiguration`](#resolvehttpserverconfiguration) | `function` | Public | Validates optional host and port inputs against defaults and returns a frozen HttpServerConfiguration. |
| [`sanitizeFilename`](#sanitizefilename) | `function` | Public | Sanitizes an uploaded multipart filename against control characters, path traversal separators, and leading dots. |
| [`ServiceUnavailableError`](#serviceunavailableerror) | `class` | Public | HttpError subclass representing HTTP 503 Service Unavailable with expose defaulted to false. |
| [`setCachedBody`](#setcachedbody) | `function` | Internal / Plumbing | Stores a parsed body value (and optional parser type tag) in the WeakMap cache associated with an HttpRequest. |
| [`text`](#text) | `function` | Public | Direct named alias export of textResponse. |
| [`TextBodyOptions`](#textbodyoptions) | `interface` | Public | Options extending BodyReaderOptions for readTextBody to force a BufferEncoding. |
| [`textResponse`](#textresponse) | `function` | Public | Builds a frozen HttpResponse with a plain-text string body and default UTF-8 text/plain Content-Type header. |
| [`TooManyRequestsError`](#toomanyrequestserror) | `class` | Public | HttpError subclass representing HTTP 429 Too Many Requests. |
| [`UnauthorizedError`](#unauthorizederror) | `class` | Public | HttpError subclass representing HTTP 401 Unauthorized. |
| [`UnprocessableEntityError`](#unprocessableentityerror) | `class` | Public | HttpError subclass representing HTTP 422 Unprocessable Entity. |
| [`UnsupportedMediaTypeError`](#unsupportedmediatypeerror) | `class` | Public | HttpError subclass representing HTTP 415 Unsupported Media Type. |
| [`UrlEncodedBodyOptions`](#urlencodedbodyoptions) | `interface` | Public | Options extending BodyReaderOptions for readUrlEncodedBody to cap maximum key-value pairs. |
| [`validateMultipartBoundary`](#validatemultipartboundary) | `function` | Public | Validates and trims a multipart Content-Type boundary parameter against RFC-compatible character and length rules. |

### `BadRequestError`

- **Import:** `import { BadRequestError } from "@rovixjs-internal/http";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** HttpError subclass representing HTTP 400 Bad Request.
- **Behavior & Lifecycle:** Sets statusCode=400; also thrown by body and multipart parsers on malformed payloads.
- **Returns:** BadRequestError instance with statusCode 400 and expose=true by default.
- **Errors & Edge Cases:** None on construction.

```ts
export declare class BadRequestError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Optional | `string` | Error message (defaults to 'Bad Request'). |
| `options` | Optional | `Omit<HttpErrorOptions, "code"> & { code?: string; }` | Optional HttpErrorOptions (code defaults to 'ROVIX_HTTP_BAD_REQUEST'). |

**Example:**

```ts
import { BadRequestError } from "@rovixjs-internal/http";

function requirePositiveLimit(limit: number): number {
  if (!Number.isInteger(limit) || limit <= 0) {
    throw new BadRequestError("Query parameter 'limit' must be a positive integer.");
  }
  return limit;
}
```

**Related APIs:** [`HttpError`](#httperror) · [`HttpErrorOptions`](#httperroroptions)

### `bodyParser`

- **Import:** `import { bodyParser } from "@rovixjs-internal/http";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Primary alias export for createBodyParserMiddleware.
- **Behavior & Lifecycle:** Identical reference to createBodyParserMiddleware.
- **Returns:** HttpMiddleware<TContext> function.
- **Errors & Edge Cases:** Propagates rejections from parseRequestBody.

```ts
export declare const bodyParser: typeof createBodyParserMiddleware;
```

**Related APIs:** [`createBodyParserMiddleware`](#createbodyparsermiddleware) · [`BodyParserOptions`](#bodyparseroptions) · [`NodeHttpApplicationOptions`](#nodehttpapplicationoptions)

### `BodyParserOptions`

- **Import:** `import type { BodyParserOptions } from "@rovixjs-internal/http";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Options extending ParseBodyOptions for bodyParser/createBodyParserMiddleware adding a limit alias for maxBytes.
- **Behavior & Lifecycle:** limit takes precedence over maxBytes when passed to createBodyParserMiddleware.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface BodyParserOptions extends ParseBodyOptions {
    readonly limit?: number | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `limit` | Optional | `number \| undefined` | Maximum request body size in bytes (alias of maxBytes; defaults to DEFAULT_MAX_BODY_BYTES). |

**Related APIs:** [`createBodyParserMiddleware`](#createbodyparsermiddleware) · [`bodyParser`](#bodyparser) · [`ParseBodyOptions`](#parsebodyoptions)

### `BodyReaderOptions`

- **Import:** `import type { BodyReaderOptions } from "@rovixjs-internal/http";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Base options interface for body readers specifying the maximum permitted byte limit.
- **Behavior & Lifecycle:** Extended by JsonBodyOptions, TextBodyOptions, UrlEncodedBodyOptions, MultipartBodyOptions, and ParseBodyOptions.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface BodyReaderOptions {
    readonly maxBytes?: number | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `maxBytes` | Optional | `number \| undefined` | Maximum allowed request payload bytes before throwing PayloadTooLargeError (413). |

**Related APIs:** [`readBodyBuffer`](#readbodybuffer) · [`DEFAULT_MAX_BODY_BYTES`](#defaultmaxbodybytes)

### `ComposedMiddleware`

- **Import:** `import type { ComposedMiddleware } from "@rovixjs-internal/http";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Compiled async pipeline function produced by composeMiddleware that executes middleware and terminal handler for a context.
- **Behavior & Lifecycle:** Represents the precompiled entry point of a middleware chain.
- **Returns:** Promise<TResult>.
- **Errors & Edge Cases:** None (compile-time TypeScript type).

```ts
export type ComposedMiddleware<TContext, TResult = HttpResponse> = (context: TContext) => Promise<TResult>;
```

**Related APIs:** [`composeMiddleware`](#composemiddleware) · [`HttpMiddleware`](#httpmiddleware)

### `composeMiddleware`

- **Import:** `import { composeMiddleware } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Compiles an ordered array of middleware and a terminal function into a single async pipeline with guarded next() continuations.
- **Behavior & Lifecycle:** Composes right-to-left once at setup; tracks per-invocation 'active' and 'called' flags, resetting active=false in finally.
- **Returns:** ComposedMiddleware<TContext, TResult> async function.
- **Errors & Edge Cases:** Invoking next() after completion rejects with MiddlewareContinuationError('inactive'); invoking next() twice rejects with MiddlewareContinuationError('repeated').

```ts
export declare function composeMiddleware<TContext, TResult = HttpResponse>(middleware: readonly HttpMiddleware<TContext, TResult>[], terminal: (context: TContext) => Promise<TResult> | TResult): ComposedMiddleware<TContext, TResult>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `middleware` | Required | `readonly HttpMiddleware<TContext, TResult>[]` | Readonly array of HttpMiddleware functions (undefined elements are skipped). |
| `terminal` | Required | `(context: TContext) => Promise<TResult> \| TResult` | Terminal handler function invoked after all middleware call next(). |

**Example:**

```ts
import { composeMiddleware, jsonResponse, type HttpMiddleware } from "@rovixjs-internal/http";

const addHeader: HttpMiddleware<{ readonly path: string }> = async (_ctx, next) => {
  const res = await next();
  return { ...res, headers: { ...(res.headers ?? {}), "x-composed": "1" } };
};
const pipeline = composeMiddleware([addHeader], (ctx) => jsonResponse({ path: ctx.path }));
const out = await pipeline({ path: "/ping" });
console.log(out.statusCode);
```

**Related APIs:** [`HttpMiddleware`](#httpmiddleware) · [`MiddlewareNext`](#middlewarenext) · [`ComposedMiddleware`](#composedmiddleware) · [`MiddlewareContinuationError`](#middlewarecontinuationerror)

### `ConflictError`

- **Import:** `import { ConflictError } from "@rovixjs-internal/http";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** HttpError subclass representing HTTP 409 Conflict.
- **Behavior & Lifecycle:** Sets statusCode=409.
- **Returns:** ConflictError instance with statusCode 409 and expose=true by default.
- **Errors & Edge Cases:** None on construction.

```ts
export declare class ConflictError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Optional | `string` | Error message (defaults to 'Conflict'). |
| `options` | Optional | `Omit<HttpErrorOptions, "code"> & { code?: string; }` | Optional HttpErrorOptions (code defaults to 'ROVIX_HTTP_CONFLICT'). |

**Example:**

```ts
import { ConflictError } from "@rovixjs-internal/http";

function assertEmailAvailable(taken: boolean, email: string): void {
  if (taken) {
    throw new ConflictError(`Email "${email}" is already registered.`, { code: "EMAIL_TAKEN" });
  }
}
```

**Related APIs:** [`HttpError`](#httperror) · [`HttpErrorOptions`](#httperroroptions)

### `createBodyParserMiddleware`

- **Import:** `import { createBodyParserMiddleware } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Creates an HttpMiddleware that automatically parses non-GET/HEAD/OPTIONS request bodies and assigns context.body before calling next().
- **Behavior & Lifecycle:** Skips parsing for GET, HEAD, OPTIONS, or requests lacking content-length, transfer-encoding, and content-type headers; otherwise sets context.body = await parseRequestBody(context.request, opts) and calls next().
- **Returns:** HttpMiddleware<TContext> function.
- **Errors & Edge Cases:** Propagates rejections from parseRequestBody.

```ts
export declare function createBodyParserMiddleware<TContext extends {
    body?: unknown;
    readonly method?: string;
    readonly request: HttpRequest;
} = {
    body?: unknown;
    readonly method?: string;
    readonly request: HttpRequest;
}>(options?: BodyParserOptions): HttpMiddleware<TContext>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `options` | Optional | `BodyParserOptions` | Optional BodyParserOptions (maxBytes resolves to options.limit ?? options.maxBytes). |

**Example:**

```ts
import { createBodyParserMiddleware, type HttpRequest } from "@rovixjs-internal/http";

const parser = createBodyParserMiddleware<{ body?: unknown; readonly method: string; readonly request: HttpRequest }>({
  maxBytes: 262_144,
});
```

**Related APIs:** [`bodyParser`](#bodyparser) · [`BodyParserOptions`](#bodyparseroptions) · [`parseRequestBody`](#parserequestbody)

### `createHttpErrorHandler`

- **Import:** `import { createHttpErrorHandler } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Creates an HttpErrorHandler that formats thrown errors into RFC 7807 application/problem+json HttpResponse objects.
- **Behavior & Lifecycle:** Resolves correlationId from correlationIdHeader, then x-request-id, then randomUUID(). Handles HttpError (preserving headers and array 'issues' as invalidParams), SyntaxError (400), and plain objects with numeric statusCode/status in 400..599; masks detail/title and omits stack/diagnostics in production for >= 500. Invokes logger in try/catch.
- **Returns:** HttpErrorHandler<TRequest> synchronous handler returning a frozen HttpResponse.
- **Errors & Edge Cases:** Never throws; if JSON.stringify(problem) fails (e.g. cyclic invalidParams), falls back to a minimal 500 JSON payload.

```ts
export declare function createHttpErrorHandler<TRequest extends HttpRequest = HttpRequest>(options?: CreateHttpErrorHandlerOptions): HttpErrorHandler<TRequest>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `options` | Optional | `CreateHttpErrorHandlerOptions` | Optional CreateHttpErrorHandlerOptions (defaults: correlationIdHeader='x-correlation-id', defaultErrorMessage='An unexpected error occurred.', environment inferred from NODE_ENV). |

**Example:**

```ts
import { Readable } from "node:stream";
import { createHttpErrorHandler, NotFoundError } from "@rovixjs-internal/http";

const handleError = createHttpErrorHandler({ environment: "production" });
const response = await handleError(new NotFoundError("Order not found."), {
  body: Readable.from([]),
  headers: {},
  method: "GET",
  signal: new AbortController().signal,
  url: "/orders/missing",
});
console.log(response.statusCode, response.headers?.["content-type"]);
```

**Related APIs:** [`HttpErrorHandler`](#httperrorhandler) · [`CreateHttpErrorHandlerOptions`](#createhttperrorhandleroptions) · [`ProblemDetails`](#problemdetails) · [`HttpError`](#httperror)

### `CreateHttpErrorHandlerOptions`

- **Import:** `import type { CreateHttpErrorHandlerOptions } from "@rovixjs-internal/http";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Configuration options for createHttpErrorHandler controlling correlation header, default message, headers, environment, and logger hook.
- **Behavior & Lifecycle:** All fields optional; environment falls back to NODE_ENV === 'production' check.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface CreateHttpErrorHandlerOptions {
    readonly correlationIdHeader?: string | undefined;
    readonly defaultErrorMessage?: string | undefined;
    readonly defaultHeaders?: Readonly<Record<string, HttpResponseHeaderValue>> | undefined;
    readonly environment?: "development" | "production" | "test" | undefined;
    readonly logger?: ((event: ErrorLogEvent) => void) | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `correlationIdHeader` | Optional | `string \| undefined` | Incoming header name read to preserve request correlation IDs (default "x-correlation-id"). |
| `defaultErrorMessage` | Optional | `string \| undefined` | Fallback client detail message used for redacted 5xx errors in production. |
| `defaultHeaders` | Optional | `Readonly<Record<string, HttpResponseHeaderValue>> \| undefined` | Extra response headers merged onto emitted Problem Details responses. |
| `environment` | Optional | `"development" \| "production" \| "test" \| undefined` | Runtime mode ("development" \| "production" \| "test"); "production" hides non-exposed 5xx stacks and diagnostics. |
| `logger` | Optional | `((event: ErrorLogEvent) => void) \| undefined` | Callback receiving ErrorLogEvent records for 5xx or internal request failures. |

**Related APIs:** [`createHttpErrorHandler`](#createhttperrorhandler) · [`ErrorLogEvent`](#errorlogevent)

### `DEFAULT_MAX_BODY_BYTES`

- **Import:** `import { DEFAULT_MAX_BODY_BYTES } from "@rovixjs-internal/http";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Default maximum request body byte limit (1,048,576 bytes / 1 MB) enforced by readBodyBuffer.
- **Behavior & Lifecycle:** Applied whenever maxBytes is not explicitly provided to readBodyBuffer or non-multipart readers.
- **Errors & Edge Cases:** None.

```ts
export declare const DEFAULT_MAX_BODY_BYTES = 1048576;
```

**Related APIs:** [`readBodyBuffer`](#readbodybuffer) · [`DEFAULT_MAX_MULTIPART_BYTES`](#defaultmaxmultipartbytes)

### `DEFAULT_MAX_FIELDS`

- **Import:** `import { DEFAULT_MAX_FIELDS } from "@rovixjs-internal/http";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Default maximum number of non-file multipart form fields (1000).
- **Behavior & Lifecycle:** Used when MultipartOptions.maxFields is omitted.
- **Errors & Edge Cases:** None.

```ts
export declare const DEFAULT_MAX_FIELDS = 1000;
```

**Related APIs:** [`parseMultipartBuffer`](#parsemultipartbuffer) · [`MultipartOptions`](#multipartoptions)

### `DEFAULT_MAX_FIELDS_SIZE`

- **Import:** `import { DEFAULT_MAX_FIELDS_SIZE } from "@rovixjs-internal/http";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Default maximum cumulative byte size (1,048,576 bytes / 1 MB) across all non-file multipart form fields.
- **Behavior & Lifecycle:** Used when MultipartOptions.maxFieldsSize is omitted.
- **Errors & Edge Cases:** None.

```ts
export declare const DEFAULT_MAX_FIELDS_SIZE = 1048576;
```

**Related APIs:** [`parseMultipartBuffer`](#parsemultipartbuffer) · [`MultipartOptions`](#multipartoptions)

### `DEFAULT_MAX_FILE_SIZE`

- **Import:** `import { DEFAULT_MAX_FILE_SIZE } from "@rovixjs-internal/http";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Default maximum byte size (10,485,760 bytes / 10 MB) per uploaded multipart file part.
- **Behavior & Lifecycle:** Used when MultipartOptions.maxFileSize is omitted.
- **Errors & Edge Cases:** None.

```ts
export declare const DEFAULT_MAX_FILE_SIZE = 10485760;
```

**Related APIs:** [`parseMultipartBuffer`](#parsemultipartbuffer) · [`MultipartOptions`](#multipartoptions)

### `DEFAULT_MAX_FILES`

- **Import:** `import { DEFAULT_MAX_FILES } from "@rovixjs-internal/http";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Default maximum number of uploaded file parts (10) in a multipart payload.
- **Behavior & Lifecycle:** Used when MultipartOptions.maxFiles is omitted.
- **Errors & Edge Cases:** None.

```ts
export declare const DEFAULT_MAX_FILES = 10;
```

**Related APIs:** [`parseMultipartBuffer`](#parsemultipartbuffer) · [`MultipartOptions`](#multipartoptions)

### `DEFAULT_MAX_MULTIPART_BYTES`

- **Import:** `import { DEFAULT_MAX_MULTIPART_BYTES } from "@rovixjs-internal/http";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Default maximum total byte size (10,485,760 bytes / 10 MB) for multipart request bodies.
- **Behavior & Lifecycle:** Used as fallback maxTotalBytes in readMultipartBody when neither maxTotalBytes nor maxBytes is specified.
- **Errors & Edge Cases:** None.

```ts
export declare const DEFAULT_MAX_MULTIPART_BYTES = 10485760;
```

**Related APIs:** [`readMultipartBody`](#readmultipartbody) · [`DEFAULT_MAX_BODY_BYTES`](#defaultmaxbodybytes)

### `defaultHttpServerConfiguration`

- **Import:** `import { defaultHttpServerConfiguration } from "@rovixjs-internal/http";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Frozen default HTTP server configuration targeting loopback host '127.0.0.1' and port 3000.
- **Behavior & Lifecycle:** Object.freeze({ host: '127.0.0.1', port: 3000 }); used as fallback in resolveHttpServerConfiguration.
- **Errors & Edge Cases:** None.

```ts
export declare const defaultHttpServerConfiguration: HttpServerConfiguration;
```

**Related APIs:** [`HttpServerConfiguration`](#httpserverconfiguration) · [`resolveHttpServerConfiguration`](#resolvehttpserverconfiguration)

### `empty`

- **Import:** `import { empty } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Direct named alias export of emptyResponse.
- **Behavior & Lifecycle:** Identical reference to emptyResponse.
- **Returns:** Frozen bodyless HttpResponse.
- **Errors & Edge Cases:** Throws HttpResponseError on CR/LF in custom header values.

```ts
export declare function emptyResponse(init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `init` | Optional | `HttpResponseInit \| number` | Optional HttpResponseInit object or numeric statusCode (defaults to 204). |

**Example:**

```ts
import { empty } from "@rovixjs-internal/http";

const res = empty(204);
```

**Related APIs:** [`emptyResponse`](#emptyresponse) · [`HttpResponse`](#httpresponse)

### `emptyResponse`

- **Import:** `import { emptyResponse } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Builds a frozen bodyless HttpResponse defaulting to status 204 No Content.
- **Behavior & Lifecycle:** Only creates a frozen null-prototype headers object when custom headers are provided.
- **Returns:** Frozen HttpResponse without body, and with headers omitted unless init.headers is provided.
- **Errors & Edge Cases:** Throws HttpResponseError ('ROVIX_HTTP_RESPONSE_INVALID') if any custom header value contains CR or LF.

```ts
export declare function emptyResponse(init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `init` | Optional | `HttpResponseInit \| number` | Optional HttpResponseInit object or numeric statusCode (defaults statusCode to 204). |

**Related APIs:** [`HttpResponse`](#httpresponse) · [`empty`](#empty) · [`HttpResponseError`](#httpresponseerror)

### `ErrorLogEvent`

- **Import:** `import type { ErrorLogEvent } from "@rovixjs-internal/http";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Structured error log payload passed to the logger callback configured in createHttpErrorHandler.
- **Behavior & Lifecycle:** Includes correlationId, raw error, level ('error' for >= 500, 'warn' for < 500), message, and request.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface ErrorLogEvent {
    readonly correlationId: string;
    readonly error: unknown;
    readonly level: "error" | "warn";
    readonly message: string;
    readonly request: HttpRequest;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `correlationId` | Required | `string` | Resolved correlation identifier included in both logs and Problem Details responses. |
| `error` | Required | `unknown` | Original thrown error or rejection value captured during request dispatch. |
| `level` | Required | `"error" \| "warn"` | Severity assigned by error handler ("error" for 5xx/unknown, "warn" for handled 4xx where logged). |
| `message` | Required | `string` | Diagnostic error message string safe for internal server logs. |
| `request` | Required | `HttpRequest` | Incoming HttpRequest triggering the failed request. |

**Related APIs:** [`CreateHttpErrorHandlerOptions`](#createhttperrorhandleroptions) · [`createHttpErrorHandler`](#createhttperrorhandler)

### `ForbiddenError`

- **Import:** `import { ForbiddenError } from "@rovixjs-internal/http";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** HttpError subclass representing HTTP 403 Forbidden.
- **Behavior & Lifecycle:** Sets statusCode=403.
- **Returns:** ForbiddenError instance with statusCode 403 and expose=true by default.
- **Errors & Edge Cases:** None on construction.

```ts
export declare class ForbiddenError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Optional | `string` | Error message (defaults to 'Forbidden'). |
| `options` | Optional | `Omit<HttpErrorOptions, "code"> & { code?: string; }` | Optional HttpErrorOptions (code defaults to 'ROVIX_HTTP_FORBIDDEN'). |

**Related APIs:** [`HttpError`](#httperror) · [`HttpErrorOptions`](#httperroroptions)

### `getCachedBody`

- **Import:** `import { getCachedBody } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented
- **Purpose:** Retrieves any previously parsed body stored for an HttpRequest in the internal WeakMap cache.
- **Behavior & Lifecycle:** Performs a non-allocating WeakMap lookup; does not consume the request stream.
- **Returns:** Cached parsed body value, or undefined if not yet parsed/set.
- **Errors & Edge Cases:** None.

```ts
export declare function getCachedBody(request: HttpRequest): unknown;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `request` | Required | `HttpRequest` | HttpRequest instance used as the WeakMap key. |

**Related APIs:** [`setCachedBody`](#setcachedbody) · [`parseRequestBody`](#parserequestbody) · [`DefaultHandlerContext`](#defaulthandlercontext)

### `getStatusTitle`

- **Import:** `import { getStatusTitle } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Resolves a canonical HTTP reason phrase for common 4xx and 5xx status codes with 400/500 fallbacks.
- **Behavior & Lifecycle:** Covers 31 standard error status codes (400..451, 500..505).
- **Returns:** Standard title string from lookup table, or 'Internal Server Error' for >= 500 else 'Bad Request'.
- **Errors & Edge Cases:** None.

```ts
export declare function getStatusTitle(statusCode: number): string;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `statusCode` | Required | `number` | Numeric HTTP status code. |

**Related APIs:** [`HttpError`](#httperror) · [`createHttpErrorHandler`](#createhttperrorhandler)

### `html`

- **Import:** `import { html } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Direct named alias export of htmlResponse.
- **Behavior & Lifecycle:** Identical reference to htmlResponse.
- **Returns:** Frozen HTML HttpResponse.
- **Errors & Edge Cases:** Throws HttpResponseError on CR/LF in custom header values.

```ts
export declare function htmlResponse(data: string, init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | `string` | HTML string body. |
| `init` | Optional | `HttpResponseInit \| number` | Optional HttpResponseInit object or numeric statusCode (defaults to 200). |

**Example:**

```ts
import { html } from "@rovixjs-internal/http";

const res = html("<h1>RovixJS Service</h1>", 200);
```

**Related APIs:** [`htmlResponse`](#htmlresponse) · [`HttpResponse`](#httpresponse)

### `htmlResponse`

- **Import:** `import { htmlResponse } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Builds a frozen HttpResponse with an HTML string body and default UTF-8 text/html Content-Type header.
- **Behavior & Lifecycle:** Sets default content-type to 'text/html; charset=utf-8' and merges validated custom init.headers.
- **Returns:** Frozen HttpResponse with string body, frozen null-prototype lowercased headers, and statusCode.
- **Errors & Edge Cases:** Throws HttpResponseError ('ROVIX_HTTP_RESPONSE_INVALID') if any custom header value contains CR or LF.

```ts
export declare function htmlResponse(data: string, init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | `string` | HTML string payload for the response body. |
| `init` | Optional | `HttpResponseInit \| number` | Optional HttpResponseInit object or numeric statusCode (defaults statusCode to 200). |

**Related APIs:** [`HttpResponse`](#httpresponse) · [`html`](#html) · [`HttpResponseError`](#httpresponseerror)

### `HttpAdapterError`

- **Import:** `import { HttpAdapterError } from "@rovixjs-internal/http";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Base error class for HTTP adapter configuration, lifecycle state, startup, shutdown, and response validation errors.
- **Behavior & Lifecycle:** Sets this.name to new.target.name and exposes readonly code.
- **Returns:** HttpAdapterError instance extending Error.
- **Errors & Edge Cases:** Base class for adapter-layer errors.

```ts
export declare class HttpAdapterError extends Error {
    readonly code: string;
    constructor(code: string, message: string, cause?: unknown);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `code` | Required | `string` | Stable ROVIX_HTTP_* error code string. |
| `message` | Required | `string` | Human-readable error message. |
| `cause` | Optional | `unknown` | Optional underlying cause passed to Error options when defined. |

**Members:**

| Member | Kind | Type / Signature | Description |
| --- | --- | --- | --- |
| `code` | readonly property (required) | `string` | Stable ROVIX_HTTP_* error code string. |

**Related APIs:** [`HttpServerConfigurationError`](#httpserverconfigurationerror) · [`HttpServerStateError`](#httpserverstateerror) · [`HttpServerStartupError`](#httpserverstartuperror) · [`HttpServerShutdownError`](#httpservershutdownerror) · [`HttpResponseError`](#httpresponseerror)

### `HttpError`

- **Import:** `import { HttpError } from "@rovixjs-internal/http";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Base HTTP error class carrying statusCode, stable code, expose flag, Problem Details title, and optional headers.
- **Behavior & Lifecycle:** Provides chainable withHeaders(newHeaders) which merges into a frozen headers record on the instance and returns this.
- **Returns:** HttpError instance extending Error.
- **Errors & Edge Cases:** Consumed by createHttpErrorHandler to emit RFC 7807 Problem Details.

```ts
export declare class HttpError extends Error {
    readonly code: string;
    readonly expose: boolean;
    headers?: Readonly<Record<string, HttpResponseHeaderValue>> | undefined;
    readonly statusCode: number;
    readonly title: string;
    constructor(statusCode: number, message?: string, options?: HttpErrorOptions);
    withHeaders(newHeaders: Readonly<Record<string, HttpResponseHeaderValue>>): this;
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `statusCode` | Required | `number` | HTTP status code (e.g. 400, 500). |
| `message` | Optional | `string` | Optional error message (defaults to getStatusTitle(statusCode)). |
| `options` | Optional | `HttpErrorOptions` | Optional HttpErrorOptions (code defaults to 'ROVIX_HTTP_<statusCode>', expose defaults to statusCode < 500, title defaults to getStatusTitle(statusCode)). |

**Members:**

| Member | Kind | Type / Signature | Description |
| --- | --- | --- | --- |
| `code` | readonly property (required) | `string` | Stable uppercase RovixJS or domain error code (for example ROVIX_HTTP_BAD_REQUEST). |
| `expose` | readonly property (required) | `boolean` | Controls whether message and diagnostic details are exposed to clients in production. |
| `headers` | property (optional) | `Readonly<Record<string, HttpResponseHeaderValue>> \| undefined` | Optional HTTP headers merged into the Problem Details response. |
| `statusCode` | readonly property (required) | `number` | HTTP status code (e.g. 400, 500). |
| `title` | readonly property (required) | `string` | Standard short RFC 7807 summary title for the HTTP status code. |
| `withHeaders` | method | `withHeaders(newHeaders: Readonly<Record<string, HttpResponseHeaderValue>>): this` | Returns a new HttpError clone (or mutates safe clone headers) carrying additional response headers. |

**Example:**

```ts
import { HttpError } from "@rovixjs-internal/http";

const err = new HttpError(402, "Account balance insufficient", {
  code: "PAYMENT_REQUIRED",
  expose: true,
});
```

**Related APIs:** [`HttpErrorOptions`](#httperroroptions) · [`createHttpErrorHandler`](#createhttperrorhandler) · [`getStatusTitle`](#getstatustitle)

### `HttpErrorHandler`

- **Import:** `import type { HttpErrorHandler } from "@rovixjs-internal/http";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Function type for translating a thrown error cause and request into an HttpResponse.
- **Behavior & Lifecycle:** Returned by createHttpErrorHandler and accepted by NodeHttpServerOptions.handleRequestError.
- **Returns:** HttpResponse or Promise<HttpResponse>.
- **Errors & Edge Cases:** None (compile-time TypeScript type).

```ts
export type HttpErrorHandler<TRequest extends HttpRequest = HttpRequest> = (cause: unknown, request: TRequest) => HttpResponse | Promise<HttpResponse>;
```

**Related APIs:** [`createHttpErrorHandler`](#createhttperrorhandler) · [`NodeHttpErrorHandler`](#nodehttperrorhandler)

### `HttpErrorOptions`

- **Import:** `import type { HttpErrorOptions } from "@rovixjs-internal/http";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Options object for customizing HttpError cause, machine code, exposure flag, response headers, and Problem Details title.
- **Behavior & Lifecycle:** Accepted by HttpError constructor and narrowed variants by subclasses.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface HttpErrorOptions {
    readonly cause?: unknown;
    readonly code?: string | undefined;
    readonly expose?: boolean | undefined;
    readonly headers?: Readonly<Record<string, HttpResponseHeaderValue>> | undefined;
    readonly title?: string | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `cause` | Optional | `unknown` | Underlying Error or unknown cause preserved on Error.cause for logging. |
| `code` | Optional | `string \| undefined` | Application-specific error code surfaced in RFC 7807 ProblemDetails.code. |
| `expose` | Optional | `boolean \| undefined` | Override whether details are exposed in production responses. |
| `headers` | Optional | `Readonly<Record<string, HttpResponseHeaderValue>> \| undefined` | Custom HTTP response headers (validated against CRLF injection). |
| `title` | Optional | `string \| undefined` | Custom RFC 7807 title overriding getStatusTitle(statusCode). |

**Related APIs:** [`HttpError`](#httperror) · [`createHttpErrorHandler`](#createhttperrorhandler)

### `HttpHandler`

- **Import:** `import type { HttpHandler } from "@rovixjs-internal/http";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Function type for a transport-neutral request handler taking an HttpRequest and returning an HttpResponse synchronously or asynchronously.
- **Behavior & Lifecycle:** Implemented by HttpRouter.handle and NodeHttpServerOptions.handler.
- **Returns:** HttpResponse or Promise<HttpResponse>.
- **Errors & Edge Cases:** None (compile-time TypeScript type).

```ts
export type HttpHandler<TRequest extends HttpRequest = HttpRequest> = (request: TRequest) => HttpResponse | Promise<HttpResponse>;
```

**Related APIs:** [`HttpRequest`](#httprequest) · [`HttpResponse`](#httpresponse) · [`HttpErrorHandler`](#httperrorhandler)

### `HttpMiddleware`

- **Import:** `import type { HttpMiddleware } from "@rovixjs-internal/http";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Function type for onion-style middleware receiving a context and a guarded next() continuation.
- **Behavior & Lifecycle:** Can short-circuit by returning a result without calling next(), or wrap downstream work via await next().
- **Returns:** Promise<TResult> | TResult (defaults TResult to HttpResponse).
- **Errors & Edge Cases:** None (compile-time TypeScript type).

```ts
export type HttpMiddleware<TContext, TResult = HttpResponse> = (context: TContext, next: MiddlewareNext<TResult>) => Promise<TResult> | TResult;
```

**Related APIs:** [`composeMiddleware`](#composemiddleware) · [`MiddlewareNext`](#middlewarenext) · [`ComposedMiddleware`](#composedmiddleware)

### `HttpRequest`

- **Import:** `import type { HttpRequest } from "@rovixjs-internal/http";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Transport-neutral read-only HTTP request contract exposing a streaming body, headers, method, abort signal, and URL.
- **Behavior & Lifecycle:** Models body as AsyncIterable<Uint8Array> and cancellation via AbortSignal without importing node:http types.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface HttpRequest {
    readonly body: AsyncIterable<Uint8Array>;
    readonly headers: Readonly<Record<string, HttpRequestHeaderValue>>;
    readonly method: string;
    readonly signal: AbortSignal;
    readonly url: string;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `body` | Required | `AsyncIterable<Uint8Array>` | Readable byte-chunk stream implementing AsyncIterable<Uint8Array>. |
| `headers` | Required | `Readonly<Record<string, HttpRequestHeaderValue>>` | Normalized request headers dictionary mapped by lowercase header name. |
| `method` | Required | `string` | HTTP method verb string (GET, POST, PUT, DELETE, etc.). |
| `signal` | Required | `AbortSignal` | AbortSignal aborted when client closes or request times out. |
| `url` | Required | `string` | Raw request URL target string including pathname and query string. |

**Related APIs:** [`HttpResponse`](#httpresponse) · [`HttpHandler`](#httphandler) · [`NodeHttpRequest`](#nodehttprequest)

### `HttpRequestHeaderValue`

- **Import:** `import type { HttpRequestHeaderValue } from "@rovixjs-internal/http";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Type alias representing an incoming HTTP request header value as a single string, readonly string array, or undefined.
- **Behavior & Lifecycle:** Used as the value type of HttpRequest.headers.
- **Errors & Edge Cases:** None (compile-time TypeScript type).

```ts
export type HttpRequestHeaderValue = string | readonly string[] | undefined;
```

**Related APIs:** [`HttpRequest`](#httprequest) · [`HttpResponseHeaderValue`](#httpresponseheadervalue)

### `HttpResponse`

- **Import:** `import { HttpResponse } from "@rovixjs-internal/http";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Merged TypeScript interface (statusCode, optional headers, optional string or Uint8Array body) and frozen companion factory namespace (empty, html, json, redirect, text).
- **Behavior & Lifecycle:** Interface defines the transport-neutral response shape; runtime object is Object.freeze({ empty, html, json, redirect, text }).
- **Errors & Edge Cases:** Companion builders inherit validation errors from their underlying *Response functions (e.g. HttpResponseError).

```ts
export interface HttpResponse {
    readonly body?: string | Uint8Array;
    readonly headers?: Readonly<Record<string, HttpResponseHeaderValue>>;
    readonly statusCode: number;
}
export declare const HttpResponse: Readonly<{
    empty: typeof emptyResponse;
    html: typeof htmlResponse;
    json: typeof jsonResponse;
    redirect: typeof redirectResponse;
    text: typeof textResponse;
}>;
```

**Related APIs:** [`HttpResponseInit`](#httpresponseinit) · [`jsonResponse`](#jsonresponse) · [`textResponse`](#textresponse) · [`htmlResponse`](#htmlresponse) · [`emptyResponse`](#emptyresponse) · [`redirectResponse`](#redirectresponse)

### `HttpResponseError`

- **Import:** `import { HttpResponseError } from "@rovixjs-internal/http";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Adapter error thrown when constructing or writing an invalid HTTP response (header CRLF injection, invalid redirect, or invalid statusCode).
- **Behavior & Lifecycle:** Sets code to 'ROVIX_HTTP_RESPONSE_INVALID'.
- **Returns:** HttpResponseError instance extending HttpAdapterError.
- **Errors & Edge Cases:** Thrown by response builders on CR/LF in headers or invalid redirect location/status, and by Node response writer on statusCode outside 100..999.

```ts
export declare class HttpResponseError extends HttpAdapterError {
    constructor(message: string);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Required | `string` | Validation failure message. |

**Related APIs:** [`HttpAdapterError`](#httpadaptererror) · [`redirectResponse`](#redirectresponse) · [`jsonResponse`](#jsonresponse)

### `HttpResponseHeaderValue`

- **Import:** `import type { HttpResponseHeaderValue } from "@rovixjs-internal/http";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Type alias representing an outgoing HTTP response header value as a number, string, or readonly string array.
- **Behavior & Lifecycle:** Used in HttpResponse.headers, HttpResponseInit.headers, and HttpError.headers.
- **Errors & Edge Cases:** None (compile-time TypeScript type).

```ts
export type HttpResponseHeaderValue = number | string | readonly string[];
```

**Related APIs:** [`HttpResponse`](#httpresponse) · [`HttpResponseInit`](#httpresponseinit) · [`HttpError`](#httperror)

### `HttpResponseInit`

- **Import:** `import type { HttpResponseInit } from "@rovixjs-internal/http";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Optional configuration object passed to response builder helpers to override statusCode and custom headers.
- **Behavior & Lifecycle:** Supports both readonly and mutable header record types; each field is optional.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface HttpResponseInit {
    readonly headers?: Readonly<Record<string, HttpResponseHeaderValue>> | Record<string, HttpResponseHeaderValue>;
    readonly statusCode?: number;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `headers` | Optional | `Readonly<Record<string, HttpResponseHeaderValue>> \| Record<string, HttpResponseHeaderValue>` | Custom HTTP response headers validated against CR/LF header injection. |
| `statusCode` | Optional | `number` | HTTP numeric status code (defaults vary per helper, typically 200 or 204). |

**Related APIs:** [`HttpResponse`](#httpresponse) · [`HttpResponseHeaderValue`](#httpresponseheadervalue)

### `HttpServerAdapter`

- **Import:** `import type { HttpServerAdapter } from "@rovixjs-internal/http";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Transport-agnostic server adapter interface for observing address, configuration, and state and controlling listen/close lifecycle.
- **Behavior & Lifecycle:** Implemented by NodeHttpServerAdapter in @rovixjs-internal/node.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface HttpServerAdapter {
    readonly address: HttpServerAddress | undefined;
    readonly configuration: HttpServerConfiguration;
    readonly state: HttpServerState;
    close(signal?: AbortSignal): Promise<void>;
    listen(): Promise<HttpServerAddress>;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `address` | Required | `HttpServerAddress \| undefined` | Bound HttpServerAddress (host, port, family) once listening, or undefined. |
| `configuration` | Required | `HttpServerConfiguration` | Resolved HttpServerConfiguration host and port settings. |
| `state` | Required | `HttpServerState` | Server lifecycle state (idle \| starting \| listening \| closing \| closed \| failed). |
| `close` | Required | `(signal?: AbortSignal) => Promise<void>` | Gracefully drains active connections and closes the underlying transport server. |
| `listen` | Required | `() => Promise<HttpServerAddress>` | Starts accepting connections and resolves with the bound HttpServerAddress. |

**Related APIs:** [`HttpServerState`](#httpserverstate) · [`HttpServerAddress`](#httpserveraddress) · [`HttpServerConfiguration`](#httpserverconfiguration) · [`NodeHttpServerAdapter`](#nodehttpserveradapter)

### `HttpServerAddress`

- **Import:** `import type { HttpServerAddress } from "@rovixjs-internal/http";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Resolved bound TCP socket address interface exposing family, host, and port.
- **Behavior & Lifecycle:** Resolved asynchronously by HttpServerAdapter.listen() and exposed on HttpServerAdapter.address.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface HttpServerAddress {
    readonly family: string;
    readonly host: string;
    readonly port: number;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `family` | Required | `string` | Socket address family reported by OS (for example "IPv4" or "IPv6"). |
| `host` | Required | `string` | Resolved bound IP address or hostname string. |
| `port` | Required | `number` | Actual bound TCP port number (useful when passing 0 for ephemeral allocation). |

**Related APIs:** [`HttpServerAdapter`](#httpserveradapter) · [`NodeHttpServerAdapter`](#nodehttpserveradapter)

### `HttpServerConfiguration`

- **Import:** `import type { HttpServerConfiguration } from "@rovixjs-internal/http";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Resolved, non-optional server bind configuration interface containing host and port.
- **Behavior & Lifecycle:** Returned as a frozen object by resolveHttpServerConfiguration and exposed on HttpServerAdapter.configuration.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface HttpServerConfiguration {
    readonly host: string;
    readonly port: number;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `host` | Required | `string` | Hostname or IP interface string the server binds to. |
| `port` | Required | `number` | TCP port number configured for the HTTP server. |

**Related APIs:** [`HttpServerConfigurationInput`](#httpserverconfigurationinput) · [`defaultHttpServerConfiguration`](#defaulthttpserverconfiguration) · [`resolveHttpServerConfiguration`](#resolvehttpserverconfiguration)

### `HttpServerConfigurationError`

- **Import:** `import { HttpServerConfigurationError } from "@rovixjs-internal/http";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Adapter error thrown when resolved host or port server configuration fails validation.
- **Behavior & Lifecycle:** Always sets code to 'ROVIX_HTTP_CONFIGURATION_INVALID'.
- **Returns:** HttpServerConfigurationError instance extending HttpAdapterError.
- **Errors & Edge Cases:** Thrown synchronously by resolveHttpServerConfiguration and adapter construction/listen overrides.

```ts
export declare class HttpServerConfigurationError extends HttpAdapterError {
    constructor(option: "host" | "port", message: string);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `option` | Required | `"host" \| "port"` | 'host' or 'port' indicating the invalid option. |
| `message` | Required | `string` | Validation failure reason appended to 'HTTP <option> <message>.'. |

**Related APIs:** [`HttpAdapterError`](#httpadaptererror) · [`resolveHttpServerConfiguration`](#resolvehttpserverconfiguration)

### `HttpServerConfigurationInput`

- **Import:** `import type { HttpServerConfigurationInput } from "@rovixjs-internal/http";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Optional input configuration interface for specifying server host and port.
- **Behavior & Lifecycle:** Passed to resolveHttpServerConfiguration, NodeHttpServerOptions, and NodeHttpServerAdapter.listen.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface HttpServerConfigurationInput {
    readonly host?: string;
    readonly port?: number;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `host` | Optional | `string` | Optional bind interface overriding default "127.0.0.1". |
| `port` | Optional | `number` | Optional TCP port overriding default 3000 (pass 0 for OS ephemeral port). |

**Related APIs:** [`HttpServerConfiguration`](#httpserverconfiguration) · [`resolveHttpServerConfiguration`](#resolvehttpserverconfiguration)

### `HttpServerShutdownError`

- **Import:** `import { HttpServerShutdownError } from "@rovixjs-internal/http";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Adapter error wrapping failures encountered while closing the HTTP server.
- **Behavior & Lifecycle:** Sets code to 'ROVIX_HTTP_SERVER_SHUTDOWN_FAILED', message 'HTTP server shutdown failed.', and preserves cause.
- **Returns:** HttpServerShutdownError instance extending HttpAdapterError.
- **Errors & Edge Cases:** Rejected by NodeHttpServerAdapter.close() if native server.close() reports an error.

```ts
export declare class HttpServerShutdownError extends HttpAdapterError {
    constructor(cause: unknown);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `cause` | Required | `unknown` | Underlying shutdown error passed from server.close(). |

**Related APIs:** [`HttpAdapterError`](#httpadaptererror) · [`createNodeHttpServer`](#createnodehttpserver)

### `HttpServerStartupError`

- **Import:** `import { HttpServerStartupError } from "@rovixjs-internal/http";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Adapter error wrapping failures encountered while binding and starting the HTTP server.
- **Behavior & Lifecycle:** Sets code to 'ROVIX_HTTP_SERVER_STARTUP_FAILED', message 'HTTP server startup failed.', and preserves cause.
- **Returns:** HttpServerStartupError instance extending HttpAdapterError.
- **Errors & Edge Cases:** Rejected by NodeHttpServerAdapter.listen() when socket bind/listen fails or address is non-TCP.

```ts
export declare class HttpServerStartupError extends HttpAdapterError {
    constructor(cause: unknown);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `cause` | Required | `unknown` | Underlying startup failure (e.g. EADDRINUSE error). |

**Related APIs:** [`HttpAdapterError`](#httpadaptererror) · [`createNodeHttpServer`](#createnodehttpserver)

### `HttpServerState`

- **Import:** `import type { HttpServerState } from "@rovixjs-internal/http";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** String literal union representing the six lifecycle states of an HttpServerAdapter: 'idle' | 'starting' | 'listening' | 'closing' | 'closed' | 'failed'.
- **Behavior & Lifecycle:** Tracks server readiness and prevents invalid state transitions.
- **Errors & Edge Cases:** None (compile-time TypeScript type).

```ts
export type HttpServerState = "idle" | "starting" | "listening" | "closing" | "closed" | "failed";
```

**Related APIs:** [`HttpServerAdapter`](#httpserveradapter) · [`HttpServerStateError`](#httpserverstateerror)

### `HttpServerStateError`

- **Import:** `import { HttpServerStateError } from "@rovixjs-internal/http";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Adapter error thrown when an operation is attempted while the HTTP server is in an incompatible HttpServerState.
- **Behavior & Lifecycle:** Always sets code to 'ROVIX_HTTP_INVALID_SERVER_STATE' with message 'Cannot <operation> the HTTP server while it is <state>.'.
- **Returns:** HttpServerStateError instance extending HttpAdapterError.
- **Errors & Edge Cases:** Rejected by NodeHttpServerAdapter.listen() when state is not 'idle' and no active listenPromise exists.

```ts
export declare class HttpServerStateError extends HttpAdapterError {
    constructor(operation: string, state: HttpServerState);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `operation` | Required | `string` | Attempted operation label (e.g. 'start'). |
| `state` | Required | `HttpServerState` | Current HttpServerState. |

**Related APIs:** [`HttpAdapterError`](#httpadaptererror) · [`HttpServerState`](#httpserverstate)

### `InternalServerError`

- **Import:** `import { InternalServerError } from "@rovixjs-internal/http";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** HttpError subclass representing HTTP 500 Internal Server Error with expose defaulted to false.
- **Behavior & Lifecycle:** Sets expose=false before spreading options so explicit options.expose can override.
- **Returns:** InternalServerError instance with statusCode 500.
- **Errors & Edge Cases:** None on construction.

```ts
export declare class InternalServerError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Optional | `string` | Error message (defaults to 'Internal Server Error'). |
| `options` | Optional | `Omit<HttpErrorOptions, "code"> & { code?: string; }` | Optional HttpErrorOptions (code defaults to 'ROVIX_HTTP_INTERNAL_SERVER_ERROR'; expose defaults to false unless overridden in options). |

**Related APIs:** [`HttpError`](#httperror) · [`createHttpErrorHandler`](#createhttperrorhandler)

### `isJsonMediaType`

- **Import:** `import { isJsonMediaType } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Checks whether a lowercased media type essence represents JSON ('application/json' or '+json' structured suffix).
- **Behavior & Lifecycle:** Expects an already-lowercased essence such as ParsedMediaType.essence.
- **Returns:** Boolean true for 'application/json' or essence ending with '+json'.
- **Errors & Edge Cases:** None.

```ts
export declare function isJsonMediaType(essence: string): boolean;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `essence` | Required | `string` | Lowercased media type essence string. |

**Related APIs:** [`parseMediaType`](#parsemediatype) · [`readJsonBody`](#readjsonbody) · [`parseRequestBody`](#parserequestbody)

### `isMultipartMediaType`

- **Import:** `import { isMultipartMediaType } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Checks whether a lowercased media type essence equals 'multipart/form-data'.
- **Behavior & Lifecycle:** Exact string comparison against lowercased essence.
- **Returns:** Boolean true when essence === 'multipart/form-data'.
- **Errors & Edge Cases:** None.

```ts
export declare function isMultipartMediaType(essence: string): boolean;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `essence` | Required | `string` | Lowercased media type essence string. |

**Related APIs:** [`parseMediaType`](#parsemediatype) · [`readMultipartBody`](#readmultipartbody) · [`parseRequestBody`](#parserequestbody)

### `isTextMediaType`

- **Import:** `import { isTextMediaType } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Checks whether a lowercased media type essence belongs to the 'text/*' family.
- **Behavior & Lifecycle:** Prefix check against lowercased essence.
- **Returns:** Boolean true when essence starts with 'text/'.
- **Errors & Edge Cases:** None.

```ts
export declare function isTextMediaType(essence: string): boolean;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `essence` | Required | `string` | Lowercased media type essence string. |

**Related APIs:** [`parseMediaType`](#parsemediatype) · [`readTextBody`](#readtextbody) · [`parseRequestBody`](#parserequestbody)

### `isUrlEncodedMediaType`

- **Import:** `import { isUrlEncodedMediaType } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Checks whether a lowercased media type essence equals 'application/x-www-form-urlencoded'.
- **Behavior & Lifecycle:** Exact string comparison against lowercased essence.
- **Returns:** Boolean true when essence === 'application/x-www-form-urlencoded'.
- **Errors & Edge Cases:** None.

```ts
export declare function isUrlEncodedMediaType(essence: string): boolean;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `essence` | Required | `string` | Lowercased media type essence string. |

**Related APIs:** [`parseMediaType`](#parsemediatype) · [`readUrlEncodedBody`](#readurlencodedbody) · [`parseRequestBody`](#parserequestbody)

### `json`

- **Import:** `import { json } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Direct named alias export of jsonResponse.
- **Behavior & Lifecycle:** Identical reference to jsonResponse.
- **Returns:** Frozen JSON HttpResponse.
- **Errors & Edge Cases:** Throws HttpResponseError on CR/LF in custom header values or TypeError from JSON.stringify.

```ts
export declare function jsonResponse(data: unknown, init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | `unknown` | Value to JSON-stringify. |
| `init` | Optional | `HttpResponseInit \| number` | Optional HttpResponseInit object or numeric statusCode (defaults to 200). |

**Example:**

```ts
import { json } from "@rovixjs-internal/http";

const res = json({ created: true, id: "ord-1" }, 201);
```

**Related APIs:** [`jsonResponse`](#jsonresponse) · [`HttpResponse`](#httpresponse)

### `JsonBodyOptions`

- **Import:** `import type { JsonBodyOptions } from "@rovixjs-internal/http";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Options extending BodyReaderOptions for readJsonBody supporting empty bodies and strict JSON media-type checking.
- **Behavior & Lifecycle:** allowEmpty returns undefined on blank bodies; strictMediaType enforces JSON Content-Type.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface JsonBodyOptions extends BodyReaderOptions {
    readonly allowEmpty?: boolean | undefined;
    readonly strictMediaType?: boolean | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `allowEmpty` | Optional | `boolean \| undefined` | When true, permits zero-byte request bodies without throwing ROVIX_BODY_EMPTY. |
| `strictMediaType` | Optional | `boolean \| undefined` | Enforces application/json or *+json Content-Type when true (default true). |

**Related APIs:** [`readJsonBody`](#readjsonbody) · [`BodyReaderOptions`](#bodyreaderoptions)

### `jsonResponse`

- **Import:** `import { jsonResponse } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Builds a frozen HttpResponse with a JSON-serialized body and default UTF-8 application/json Content-Type header.
- **Behavior & Lifecycle:** Sets default content-type to 'application/json; charset=utf-8' before applying custom init.headers (lowercased).
- **Returns:** Frozen HttpResponse with string body, frozen null-prototype lowercased headers, and statusCode.
- **Errors & Edge Cases:** Throws HttpResponseError ('ROVIX_HTTP_RESPONSE_INVALID') if any custom header value contains CR or LF; JSON.stringify may throw TypeError on circular/BigInt values.

```ts
export declare function jsonResponse(data: unknown, init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | `unknown` | Unknown value serialized via JSON.stringify(data). |
| `init` | Optional | `HttpResponseInit \| number` | Optional HttpResponseInit object or numeric statusCode (defaults statusCode to 200). |

**Example:**

```ts
import { jsonResponse } from "@rovixjs-internal/http";

const res = jsonResponse({ ok: true, items: [1, 2] }, { statusCode: 201, headers: { "x-request-id": "req-1" } });
console.log(res.statusCode, res.body);
```

**Related APIs:** [`HttpResponse`](#httpresponse) · [`json`](#json) · [`HttpResponseError`](#httpresponseerror)

### `MethodNotAllowedError`

- **Import:** `import { MethodNotAllowedError } from "@rovixjs-internal/http";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** HttpError subclass representing HTTP 405 Method Not Allowed.
- **Behavior & Lifecycle:** Sets statusCode=405.
- **Returns:** MethodNotAllowedError instance with statusCode 405 and expose=true by default.
- **Errors & Edge Cases:** None on construction.

```ts
export declare class MethodNotAllowedError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Optional | `string` | Error message (defaults to 'Method Not Allowed'). |
| `options` | Optional | `Omit<HttpErrorOptions, "code"> & { code?: string; }` | Optional HttpErrorOptions (code defaults to 'ROVIX_HTTP_METHOD_NOT_ALLOWED'). |

**Related APIs:** [`HttpError`](#httperror) · [`HttpErrorOptions`](#httperroroptions)

### `MiddlewareContinuationError`

- **Import:** `import { MiddlewareContinuationError } from "@rovixjs-internal/http";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Error thrown when a middleware invokes next() more than once or after the middleware has already completed.
- **Behavior & Lifecycle:** Sets code to 'ROVIX_HTTP_MIDDLEWARE_NEXT_REPEATED' for 'repeated' or 'ROVIX_HTTP_MIDDLEWARE_NEXT_INACTIVE' for 'inactive'.
- **Returns:** MiddlewareContinuationError instance extending Error.
- **Errors & Edge Cases:** Represents an async rejection from guarded next() inside composeMiddleware.

```ts
export declare class MiddlewareContinuationError extends Error {
    readonly code: string;
    readonly failure: MiddlewareContinuationFailure;
    constructor(failure: MiddlewareContinuationFailure);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `failure` | Required | `MiddlewareContinuationFailure` | 'inactive' or 'repeated' continuation failure reason. |

**Members:**

| Member | Kind | Type / Signature | Description |
| --- | --- | --- | --- |
| `code` | readonly property (required) | `string` | Diagnostic error code identifying duplicate or invalid next() invocation. |
| `failure` | readonly property (required) | `MiddlewareContinuationFailure` | 'inactive' or 'repeated' continuation failure reason. |

**Related APIs:** [`MiddlewareContinuationFailure`](#middlewarecontinuationfailure) · [`composeMiddleware`](#composemiddleware) · [`MiddlewareNext`](#middlewarenext)

### `MiddlewareContinuationFailure`

- **Import:** `import type { MiddlewareContinuationFailure } from "@rovixjs-internal/http";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Discriminated string union ('inactive' | 'repeated') describing invalid middleware next() calls.
- **Behavior & Lifecycle:** Stored on MiddlewareContinuationError.failure.
- **Errors & Edge Cases:** None (compile-time TypeScript type).

```ts
export type MiddlewareContinuationFailure = "inactive" | "repeated";
```

**Related APIs:** [`MiddlewareContinuationError`](#middlewarecontinuationerror) · [`composeMiddleware`](#composemiddleware)

### `MiddlewareNext`

- **Import:** `import type { MiddlewareNext } from "@rovixjs-internal/http";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Continuation callback type passed to HttpMiddleware to invoke the next middleware or terminal handler.
- **Behavior & Lifecycle:** At runtime inside composeMiddleware, next() is guarded against repeated and post-completion invocations.
- **Returns:** Promise<TResult>.
- **Errors & Edge Cases:** None (compile-time TypeScript type).

```ts
export type MiddlewareNext<TResult> = () => Promise<TResult>;
```

**Related APIs:** [`HttpMiddleware`](#httpmiddleware) · [`composeMiddleware`](#composemiddleware) · [`MiddlewareContinuationError`](#middlewarecontinuationerror)

### `MultipartBodyOptions`

- **Import:** `import type { MultipartBodyOptions } from "@rovixjs-internal/http";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Combined options interface merging BodyReaderOptions and MultipartOptions for readMultipartBody.
- **Behavior & Lifecycle:** maxTotalBytes takes precedence over maxBytes in readMultipartBody.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface MultipartBodyOptions extends BodyReaderOptions, MultipartOptions {
}
```

**Related APIs:** [`readMultipartBody`](#readmultipartbody) · [`MultipartOptions`](#multipartoptions) · [`BodyReaderOptions`](#bodyreaderoptions)

### `MultipartData`

- **Import:** `import type { MultipartData } from "@rovixjs-internal/http";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Parsed multipart/form-data result containing frozen form fields and an array of MultipartFile objects.
- **Behavior & Lifecycle:** Repeated field names are stored as frozen string arrays.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface MultipartData {
    readonly fields: Readonly<Record<string, string | readonly string[]>>;
    readonly files: readonly MultipartFile[];
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `fields` | Required | `Readonly<Record<string, string \| readonly string[]>>` | Null-prototype record of parsed text form fields mapped to single strings or string arrays. |
| `files` | Required | `readonly MultipartFile[]` | Array of buffered MultipartFile records containing sanitized filenames and content. |

**Related APIs:** [`MultipartFile`](#multipartfile) · [`parseMultipartBuffer`](#parsemultipartbuffer) · [`readMultipartBody`](#readmultipartbody)

### `MultipartFile`

- **Import:** `import type { MultipartFile } from "@rovixjs-internal/http";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Metadata and owned Buffer payload for an uploaded file part extracted from a multipart/form-data request.
- **Behavior & Lifecycle:** Frozen object holding contentType (defaults to 'application/octet-stream'), Buffer copy data, sanitized filename, frozen null-prototype part headers, field name, and byte size.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface MultipartFile {
    readonly contentType: string;
    readonly data: Buffer;
    readonly filename: string;
    readonly headers: Readonly<Record<string, string>>;
    readonly name: string;
    readonly size: number;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `contentType` | Required | `string` | Declared MIME type from the uploaded part header (default application/octet-stream). |
| `data` | Required | `Buffer` | Raw uploaded file bytes stored in a Node.js Buffer. |
| `filename` | Required | `string` | Directory-traversal-stripped basename produced by sanitizeFilename(). |
| `headers` | Required | `Readonly<Record<string, string>>` | Lowercased headers associated with this individual multipart file part. |
| `name` | Required | `string` | Form field name declared in Content-Disposition. |
| `size` | Required | `number` | Byte length of the uploaded file Buffer. |

**Related APIs:** [`MultipartData`](#multipartdata) · [`parseMultipartBuffer`](#parsemultipartbuffer) · [`sanitizeFilename`](#sanitizefilename)

### `MultipartOptions`

- **Import:** `import type { MultipartOptions } from "@rovixjs-internal/http";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Limits configuration for multipart parsing (field count, cumulative field bytes, individual file size, file count, and total body bytes).
- **Behavior & Lifecycle:** maxTotalBytes is enforced by readMultipartBody before invoking parseMultipartBuffer; the remaining four limits are enforced in parseMultipartBuffer.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface MultipartOptions {
    readonly maxFields?: number | undefined;
    readonly maxFieldsSize?: number | undefined;
    readonly maxFileSize?: number | undefined;
    readonly maxFiles?: number | undefined;
    readonly maxTotalBytes?: number | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `maxFields` | Optional | `number \| undefined` | Maximum allowed non-file text fields per request (default DEFAULT_MAX_FIELDS). |
| `maxFieldsSize` | Optional | `number \| undefined` | Maximum aggregate byte size across text form fields (default DEFAULT_MAX_FIELDS_SIZE). |
| `maxFileSize` | Optional | `number \| undefined` | Maximum size in bytes permitted per individual uploaded file part. |
| `maxFiles` | Optional | `number \| undefined` | Maximum number of file parts permitted per request (default DEFAULT_MAX_FILES). |
| `maxTotalBytes` | Optional | `number \| undefined` | Combined streaming byte limit across fields, files, and multipart boundaries. |

**Related APIs:** [`MultipartBodyOptions`](#multipartbodyoptions) · [`parseMultipartBuffer`](#parsemultipartbuffer) · [`readMultipartBody`](#readmultipartbody)

### `NotFoundError`

- **Import:** `import { NotFoundError } from "@rovixjs-internal/http";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** HttpError subclass representing HTTP 404 Not Found.
- **Behavior & Lifecycle:** Sets statusCode=404.
- **Returns:** NotFoundError instance with statusCode 404 and expose=true by default.
- **Errors & Edge Cases:** None on construction.

```ts
export declare class NotFoundError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Optional | `string` | Error message (defaults to 'Not Found'). |
| `options` | Optional | `Omit<HttpErrorOptions, "code"> & { code?: string; }` | Optional HttpErrorOptions (code defaults to 'ROVIX_HTTP_NOT_FOUND'). |

**Example:**

```ts
import { NotFoundError } from "@rovixjs-internal/http";

throw new NotFoundError("User not found.", { code: "USER_MISSING" });
```

**Related APIs:** [`HttpError`](#httperror) · [`HttpErrorOptions`](#httperroroptions)

### `ParseBodyOptions`

- **Import:** `import type { ParseBodyOptions } from "@rovixjs-internal/http";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Options extending BodyReaderOptions for parseRequestBody automatic content-type negotiation.
- **Behavior & Lifecycle:** Includes allowEmpty, allowMissingContentType, multipart limit options, and an unused defaultEncoding field declared on the interface.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface ParseBodyOptions extends BodyReaderOptions {
    readonly allowEmpty?: boolean | undefined;
    readonly allowMissingContentType?: boolean | undefined;
    readonly defaultEncoding?: BufferEncoding | undefined;
    readonly maxFields?: number | undefined;
    readonly maxFieldsSize?: number | undefined;
    readonly maxFileSize?: number | undefined;
    readonly maxFiles?: number | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `allowEmpty` | Optional | `boolean \| undefined` | Allow empty request bodies to return undefined instead of throwing. |
| `allowMissingContentType` | Optional | `boolean \| undefined` | Allow non-empty bodies without a Content-Type header to fall back cleanly. |
| `defaultEncoding` | Optional | `BufferEncoding \| undefined` | Fallback BufferEncoding used when Content-Type lacks a charset parameter. |
| `maxFields` | Optional | `number \| undefined` | Maximum allowed multipart non-file fields. |
| `maxFieldsSize` | Optional | `number \| undefined` | Maximum combined size in bytes for multipart text fields. |
| `maxFileSize` | Optional | `number \| undefined` | Maximum size in bytes per uploaded multipart file. |
| `maxFiles` | Optional | `number \| undefined` | Maximum uploaded file count permitted in a multipart request. |

**Related APIs:** [`parseRequestBody`](#parserequestbody) · [`BodyParserOptions`](#bodyparseroptions)

### `ParsedMediaType`

- **Import:** `import type { ParsedMediaType } from "@rovixjs-internal/http";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Structured representation of a parsed Content-Type header exposing essence, type, and lowercased parameters.
- **Behavior & Lifecycle:** Both essence and type contain the lowercased 'type/subtype' string; parameters is a frozen null-prototype record.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface ParsedMediaType {
    readonly essence: string;
    readonly parameters: Readonly<Record<string, string>>;
    readonly type: string;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `essence` | Required | `string` | Normalized lowercase media type without parameters (for example "application/json"). |
| `parameters` | Required | `Readonly<Record<string, string>>` | Parsed lowercase parameter map from the Content-Type header (charset, boundary, etc.). |
| `type` | Required | `string` | Primary top-level media type segment before '/' (for example "application" or "text"). |

**Related APIs:** [`parseMediaType`](#parsemediatype)

### `parseMediaType`

- **Import:** `import { parseMediaType } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Parses an HTTP Content-Type header string into its lowercased media type essence and parameters.
- **Behavior & Lifecycle:** Supports token and quoted-string parameter values with backslash unescaping; lowercases parameter keys and drops '__proto__', 'constructor', and 'prototype'.
- **Returns:** Frozen ParsedMediaType, or undefined if headerValue is missing, empty, or lacks '/'.
- **Errors & Edge Cases:** None.

```ts
export declare function parseMediaType(headerValue: string | undefined): ParsedMediaType | undefined;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `headerValue` | Required | `string \| undefined` | Raw Content-Type header string or undefined. |

**Related APIs:** [`ParsedMediaType`](#parsedmediatype) · [`isJsonMediaType`](#isjsonmediatype) · [`isUrlEncodedMediaType`](#isurlencodedmediatype) · [`isTextMediaType`](#istextmediatype) · [`isMultipartMediaType`](#ismultipartmediatype)

### `parseMultipartBuffer`

- **Import:** `import { parseMultipartBuffer } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Parses a buffered multipart/form-data payload into frozen fields and MultipartFile entries with strict limits and header sanitization.
- **Behavior & Lifecycle:** Requires initial '--<boundary>' and '\r\n--<boundary>' delimiters; supports immediate '--' empty form termination; skips '__proto__', 'constructor', 'prototype' in part headers and field names; copies file slices via Buffer.from() and freezes all outputs.
- **Returns:** Frozen MultipartData ({ fields, files }).
- **Errors & Edge Cases:** Throws BadRequestError ('ROVIX_MALFORMED_MULTIPART', 'ROVIX_MULTIPART_MAX_FILES_EXCEEDED', 'ROVIX_MULTIPART_MAX_FIELDS_EXCEEDED') or PayloadTooLargeError ('ROVIX_BODY_TOO_LARGE').

```ts
export declare function parseMultipartBuffer(buffer: Buffer, boundary: string, options?: MultipartOptions): MultipartData;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `buffer` | Required | `Buffer` | Complete multipart payload Buffer. |
| `boundary` | Required | `string` | Validated boundary string (without leading '--'). |
| `options` | Optional | `MultipartOptions` | Optional MultipartOptions (defaults: maxFields=1000, maxFieldsSize=1_048_576, maxFileSize=10_485_760, maxFiles=10). |

**Example:**

```ts
import { parseMultipartBuffer, validateMultipartBoundary } from "@rovixjs-internal/http";

const boundary = validateMultipartBoundary("rovix-boundary");
const body = Buffer.from("--rovix-boundary\r\nContent-Disposition: form-data; name=\"title\"\r\n\r\nHello\r\n--rovix-boundary--\r\n");
const data = parseMultipartBuffer(body, boundary);
console.log(data.fields["title"]);
```

**Related APIs:** [`readMultipartBody`](#readmultipartbody) · [`validateMultipartBoundary`](#validatemultipartboundary) · [`sanitizeFilename`](#sanitizefilename) · [`MultipartData`](#multipartdata)

### `parseQueryString`

- **Import:** `import { parseQueryString } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Parses a URL query string into a frozen null-prototype dictionary with prototype-pollution protection.
- **Behavior & Lifecycle:** Returns a shared frozen empty null-prototype object for '' or '?'; parses via URLSearchParams and drops '__proto__', 'constructor', and 'prototype' keys.
- **Returns:** Frozen null-prototype record mapping keys to a single string or a frozen readonly string[] for repeated keys.
- **Errors & Edge Cases:** None explicitly thrown.

```ts
export declare function parseQueryString(queryString: string): Readonly<Record<string, string | readonly string[]>>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `queryString` | Required | `string` | Raw query string, with or without a leading '?'. |

**Example:**

```ts
import { parseQueryString } from "@rovixjs-internal/http";

const q = parseQueryString("?page=2&tag=node&tag=ts");
console.log(q["page"], q["tag"]);
```

**Related APIs:** [`DefaultHandlerContext`](#defaulthandlercontext) · [`RouteContext`](#routecontext)

### `parseRequestBody`

- **Import:** `import { parseRequestBody } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Automatically selects and runs the appropriate body parser based on the request's Content-Type header, returning any cached parsed body immediately.
- **Behavior & Lifecycle:** Returns cache.parsed if already populated regardless of type. Without valid Content-Type: returns undefined for Content-Length='0' or GET/HEAD; if allowMissingContentType=true, tries readJsonBody(allowEmpty:true) and falls back on error to readTextBody. Otherwise dispatches JSON, urlencoded, text/* (using header charset), or multipart/form-data.
- **Returns:** Promise<T> with cached or newly parsed body, or undefined for Content-Length '0' / GET / HEAD when Content-Type is absent.
- **Errors & Edge Cases:** Rejects with UnsupportedMediaTypeError ('ROVIX_MISSING_CONTENT_TYPE' or 'ROVIX_UNSUPPORTED_MEDIA_TYPE') or errors from the delegated parser.

```ts
export declare function parseRequestBody<T = unknown>(request: HttpRequest, options?: ParseBodyOptions): Promise<T>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `request` | Required | `HttpRequest` | HttpRequest to inspect and parse. |
| `options` | Optional | `ParseBodyOptions` | Optional ParseBodyOptions (allowMissingContentType defaults to false). |

**Example:**

```ts
import { parseRequestBody, type HttpRequest } from "@rovixjs-internal/http";

async function readWebhookPayload(request: HttpRequest) {
  return parseRequestBody(request, { allowMissingContentType: false });
}
```

**Related APIs:** [`ParseBodyOptions`](#parsebodyoptions) · [`createBodyParserMiddleware`](#createbodyparsermiddleware) · [`readJsonBody`](#readjsonbody) · [`readUrlEncodedBody`](#readurlencodedbody) · [`readTextBody`](#readtextbody) · [`readMultipartBody`](#readmultipartbody)

### `PayloadTooLargeError`

- **Import:** `import { PayloadTooLargeError } from "@rovixjs-internal/http";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** HttpError subclass representing HTTP 413 Payload Too Large.
- **Behavior & Lifecycle:** Sets statusCode=413; also thrown with code 'ROVIX_BODY_TOO_LARGE' when stream/file/field byte limits are exceeded.
- **Returns:** PayloadTooLargeError instance with statusCode 413 and expose=true by default.
- **Errors & Edge Cases:** None on construction.

```ts
export declare class PayloadTooLargeError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Optional | `string` | Error message (defaults to 'Payload Too Large'). |
| `options` | Optional | `Omit<HttpErrorOptions, "code"> & { code?: string; }` | Optional HttpErrorOptions (code defaults to 'ROVIX_HTTP_PAYLOAD_TOO_LARGE'). |

**Related APIs:** [`HttpError`](#httperror) · [`readBodyBuffer`](#readbodybuffer) · [`parseMultipartBuffer`](#parsemultipartbuffer)

### `ProblemDetails`

- **Import:** `import type { ProblemDetails } from "@rovixjs-internal/http";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** RFC 7807 Problem Details JSON response schema produced by createHttpErrorHandler.
- **Behavior & Lifecycle:** Requires status, title, and type; optionally carries code, correlationId, detail, diagnostics, instance, invalidParams, stack, and extension members.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface ProblemDetails {
    readonly code?: string | undefined;
    readonly correlationId?: string | undefined;
    readonly detail?: string | undefined;
    readonly diagnostics?: Readonly<Record<string, unknown>> | undefined;
    readonly instance?: string | undefined;
    readonly invalidParams?: readonly unknown[] | undefined;
    readonly stack?: string | undefined;
    readonly status: number;
    readonly title: string;
    readonly type: string;
    readonly [key: string]: unknown;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `code` | Optional | `string \| undefined` | Stable RovixJS or domain error code string. |
| `correlationId` | Optional | `string \| undefined` | Request correlation identifier for cross-referencing logs. |
| `detail` | Optional | `string \| undefined` | Human-readable explanation specific to this error occurrence. |
| `diagnostics` | Optional | `Readonly<Record<string, unknown>> \| undefined` | Structured internal diagnostic object emitted only in non-production environments. |
| `instance` | Optional | `string \| undefined` | Request pathname URI identifying the failing endpoint. |
| `invalidParams` | Optional | `readonly unknown[] \| undefined` | Array of field-level ValidationIssue entries emitted on validation failures. |
| `stack` | Optional | `string \| undefined` | Error stack trace included in non-production environments when configured. |
| `status` | Required | `number` | HTTP numeric status code matching the response status. |
| `title` | Required | `string` | Short standardized RFC 7807 summary title. |
| `type` | Required | `string` | RFC 7807 problem type URI (for example https://rovixjs.dev/errors/400). |
| `[index]` | Index | `[key: string]: unknown` | Allows additional RFC 7807 extension members on problem detail payloads. |

**Related APIs:** [`createHttpErrorHandler`](#createhttperrorhandler) · [`CreateHttpErrorHandlerOptions`](#createhttperrorhandleroptions)

### `readBodyBuffer`

- **Import:** `import { readBodyBuffer } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Streams, size-limits, coalesces, and caches the raw request body into a single Node.js Buffer.
- **Behavior & Lifecycle:** Returns cached buffer or awaits in-flight bufferPromise (re-checking byteLength > maxBytes); fast-fails on finite Content-Length > maxBytes; checks request.signal.aborted initially and per chunk; enforces streaming byte limit and caches concatenated Buffer.
- **Returns:** Promise<Buffer> resolving to the complete raw body.
- **Errors & Edge Cases:** Rejects with PayloadTooLargeError ('ROVIX_BODY_TOO_LARGE') if Content-Length, cached buffer, or streamed bytes exceed maxBytes; RequestTimeoutError ('ROVIX_REQUEST_ABORTED') if aborted.

```ts
export declare function readBodyBuffer(request: HttpRequest, options?: BodyReaderOptions): Promise<Buffer>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `request` | Required | `HttpRequest` | HttpRequest whose AsyncIterable body stream is consumed at most once. |
| `options` | Optional | `BodyReaderOptions` | Optional BodyReaderOptions (maxBytes defaults to DEFAULT_MAX_BODY_BYTES = 1_048_576). |

**Related APIs:** [`DEFAULT_MAX_BODY_BYTES`](#defaultmaxbodybytes) · [`readTextBody`](#readtextbody) · [`PayloadTooLargeError`](#payloadtoolargeerror) · [`RequestTimeoutError`](#requesttimeouterror)

### `readJsonBody`

- **Import:** `import { readJsonBody } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Reads, parses, prototype-sanitizes, and caches a JSON request body with single-consumption coalescing.
- **Behavior & Lifecycle:** Reuses cached parsed body or coalesces concurrent calls when parsedType === 'json'. When strictMediaType=true, validates Content-Type with isJsonMediaType. Strips '__proto__', 'constructor', and 'prototype' recursively into null-prototype objects and caches parsed result (except empty allowEmpty return).
- **Returns:** Promise<T> containing the sanitized JSON value (or undefined when allowEmpty=true and body is blank).
- **Errors & Edge Cases:** Rejects with UnsupportedMediaTypeError ('ROVIX_UNSUPPORTED_MEDIA_TYPE'), BadRequestError ('ROVIX_BODY_EMPTY' or 'ROVIX_INVALID_JSON'), or errors from readTextBody/readBodyBuffer.

```ts
export declare function readJsonBody<T = unknown>(request: HttpRequest, options?: JsonBodyOptions): Promise<T>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `request` | Required | `HttpRequest` | HttpRequest to read. |
| `options` | Optional | `JsonBodyOptions` | Optional JsonBodyOptions (allowEmpty defaults to false; strictMediaType defaults to false; maxBytes defaults to 1 MB). |

**Example:**

```ts
import { readJsonBody, type HttpRequest } from "@rovixjs-internal/http";

async function parseOrderPayload(request: HttpRequest) {
  return readJsonBody<{ sku: string; quantity: number }>(request, { maxBytes: 16_384 });
}
```

**Related APIs:** [`JsonBodyOptions`](#jsonbodyoptions) · [`isJsonMediaType`](#isjsonmediatype) · [`readTextBody`](#readtextbody)

### `readMultipartBody`

- **Import:** `import { readMultipartBody } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Validates multipart/form-data Content-Type and boundary, buffers up to the multipart byte limit, parses fields/files, and caches the result.
- **Behavior & Lifecycle:** Reuses cached parsed body when parsedType === 'multipart'; enforces boundary validation before buffering and caches output under 'multipart'.
- **Returns:** Promise<MultipartData> containing frozen fields and files.
- **Errors & Edge Cases:** Rejects with UnsupportedMediaTypeError ('ROVIX_UNSUPPORTED_MEDIA_TYPE') if Content-Type is not multipart/form-data, plus errors from validateMultipartBoundary, readBodyBuffer, and parseMultipartBuffer.

```ts
export declare function readMultipartBody(request: HttpRequest, options?: MultipartBodyOptions): Promise<MultipartData>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `request` | Required | `HttpRequest` | HttpRequest to read. |
| `options` | Optional | `MultipartBodyOptions` | Optional MultipartBodyOptions (maxTotalBytes defaults to options.maxTotalBytes ?? options.maxBytes ?? DEFAULT_MAX_MULTIPART_BYTES = 10 MB). |

**Example:**

```ts
import { readMultipartBody, type HttpRequest } from "@rovixjs-internal/http";

async function handleAvatarUpload(request: HttpRequest) {
  return readMultipartBody(request, { maxFiles: 1, maxFileSize: 2 * 1024 * 1024 });
}
```

**Related APIs:** [`MultipartBodyOptions`](#multipartbodyoptions) · [`parseMultipartBuffer`](#parsemultipartbuffer) · [`validateMultipartBoundary`](#validatemultipartboundary) · [`DEFAULT_MAX_MULTIPART_BYTES`](#defaultmaxmultipartbytes)

### `readTextBody`

- **Import:** `import { readTextBody } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Reads the request body buffer and decodes it as text using an explicit encoding, Content-Type charset, or UTF-8 fallback.
- **Behavior & Lifecycle:** Delegates streaming/caching to readBodyBuffer; normalizes supported charset aliases (utf8/utf-8, ascii/us-ascii, latin1/iso-8859-1/binary, utf16le/utf-16le/ucs2/ucs-2, base64, hex); does not set cache.parsed.
- **Returns:** Promise<string> (empty string '' when body buffer has zero length).
- **Errors & Edge Cases:** Rejects with BadRequestError ('ROVIX_UNSUPPORTED_ENCODING') for unsupported encodings, or errors from readBodyBuffer.

```ts
export declare function readTextBody(request: HttpRequest, options?: TextBodyOptions): Promise<string>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `request` | Required | `HttpRequest` | HttpRequest to read. |
| `options` | Optional | `TextBodyOptions` | Optional TextBodyOptions (maxBytes defaults to 1 MB; encoding overrides Content-Type charset). |

**Related APIs:** [`readBodyBuffer`](#readbodybuffer) · [`TextBodyOptions`](#textbodyoptions) · [`parseMediaType`](#parsemediatype)

### `readUrlEncodedBody`

- **Import:** `import { readUrlEncodedBody } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Parses an application/x-www-form-urlencoded body into a frozen null-prototype dictionary with key-count and prototype-pollution guards.
- **Behavior & Lifecycle:** Reuses cached parsed body when parsedType === 'urlencoded'; converts '+' to spaces, percent-decodes keys and values, ignores empty keys and '__proto__'/'constructor'/'prototype', freezes repeated arrays and caches result under 'urlencoded'.
- **Returns:** Promise<T> resolving to a frozen null-prototype dictionary mapping keys to string or frozen readonly string[].
- **Errors & Edge Cases:** Rejects with BadRequestError ('ROVIX_URLENCODED_MAX_KEYS_EXCEEDED' or 'ROVIX_MALFORMED_URLENCODED') or errors from readTextBody/readBodyBuffer.

```ts
export declare function readUrlEncodedBody<T = Readonly<Record<string, string | readonly string[]>>>(request: HttpRequest, options?: UrlEncodedBodyOptions): Promise<T>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `request` | Required | `HttpRequest` | HttpRequest to read. |
| `options` | Optional | `UrlEncodedBodyOptions` | Optional UrlEncodedBodyOptions (maxKeys defaults to 1000; maxBytes defaults to 1 MB). |

**Example:**

```ts
import { readUrlEncodedBody, type HttpRequest } from "@rovixjs-internal/http";

async function handleFormSubmit(request: HttpRequest) {
  return readUrlEncodedBody<{ username?: string }>(request, { maxKeys: 50 });
}
```

**Related APIs:** [`UrlEncodedBodyOptions`](#urlencodedbodyoptions) · [`readTextBody`](#readtextbody) · [`setCachedBody`](#setcachedbody)

### `redirect`

- **Import:** `import { redirect } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Direct named alias export of redirectResponse.
- **Behavior & Lifecycle:** Identical reference to redirectResponse.
- **Returns:** Frozen redirect HttpResponse.
- **Errors & Edge Cases:** Throws HttpResponseError on invalid location, status code, or CR/LF headers.

```ts
export declare function redirectResponse(location: string, init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `location` | Required | `string` | Non-empty target URL without CR/LF. |
| `init` | Optional | `HttpResponseInit \| number` | Optional HttpResponseInit object or numeric statusCode (defaults to 302). |

**Example:**

```ts
import { redirect } from "@rovixjs-internal/http";

const res = redirect("/docs/overview", 302);
```

**Related APIs:** [`redirectResponse`](#redirectresponse) · [`HttpResponse`](#httpresponse)

### `redirectResponse`

- **Import:** `import { redirectResponse } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Builds a frozen HTTP redirect response with a validated Location header, text fallback body, and redirect status code.
- **Behavior & Lifecycle:** Validates location and redirect status code before normalizing default and custom headers.
- **Returns:** Frozen HttpResponse with body 'Redirecting to <location>', lowercased headers including location and text/plain content-type, and statusCode.
- **Errors & Edge Cases:** Throws HttpResponseError ('ROVIX_HTTP_RESPONSE_INVALID') for non-string/empty location, CR/LF in location or custom headers, or statusCode outside {301, 302, 303, 307, 308}.

```ts
export declare function redirectResponse(location: string, init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `location` | Required | `string` | Non-empty target URL string free of CR/LF characters. |
| `init` | Optional | `HttpResponseInit \| number` | Optional HttpResponseInit object or numeric statusCode (defaults statusCode to 302; must be 301, 302, 303, 307, or 308). |

**Example:**

```ts
import { redirectResponse } from "@rovixjs-internal/http";

const res = redirectResponse("/docs/overview", { statusCode: 301 });
console.log(res.statusCode, res.headers?.["location"]);
```

**Related APIs:** [`HttpResponse`](#httpresponse) · [`redirect`](#redirect) · [`HttpResponseError`](#httpresponseerror)

### `RequestTimeoutError`

- **Import:** `import { RequestTimeoutError } from "@rovixjs-internal/http";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** HttpError subclass representing HTTP 408 Request Timeout.
- **Behavior & Lifecycle:** Sets statusCode=408; also thrown with code 'ROVIX_REQUEST_ABORTED' if body reading is aborted.
- **Returns:** RequestTimeoutError instance with statusCode 408 and expose=true by default.
- **Errors & Edge Cases:** None on construction.

```ts
export declare class RequestTimeoutError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Optional | `string` | Error message (defaults to 'Request Timeout'). |
| `options` | Optional | `Omit<HttpErrorOptions, "code"> & { code?: string; }` | Optional HttpErrorOptions (code defaults to 'ROVIX_HTTP_REQUEST_TIMEOUT'). |

**Related APIs:** [`HttpError`](#httperror) · [`readBodyBuffer`](#readbodybuffer)

### `resolveHttpServerConfiguration`

- **Import:** `import { resolveHttpServerConfiguration } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Validates optional host and port inputs against defaults and returns a frozen HttpServerConfiguration.
- **Behavior & Lifecycle:** Validates host has 1..255 characters with no whitespace/control characters (charCode <= 32 or 127) and port is an integer in 0..65535.
- **Returns:** Frozen HttpServerConfiguration ({ host, port }).
- **Errors & Edge Cases:** Throws HttpServerConfigurationError ('ROVIX_HTTP_CONFIGURATION_INVALID') on invalid host or port.

```ts
export declare function resolveHttpServerConfiguration(input?: HttpServerConfigurationInput): HttpServerConfiguration;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `input` | Optional | `HttpServerConfigurationInput` | Optional HttpServerConfigurationInput (defaults to {}, resolving host='127.0.0.1', port=3000). |

**Example:**

```ts
import { resolveHttpServerConfiguration } from "@rovixjs-internal/http";

const cfg = resolveHttpServerConfiguration({ port: 0 });
console.log(cfg.host, cfg.port);
```

**Related APIs:** [`defaultHttpServerConfiguration`](#defaulthttpserverconfiguration) · [`HttpServerConfiguration`](#httpserverconfiguration) · [`HttpServerConfigurationError`](#httpserverconfigurationerror)

### `sanitizeFilename`

- **Import:** `import { sanitizeFilename } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Sanitizes an uploaded multipart filename against control characters, path traversal separators, and leading dots.
- **Behavior & Lifecycle:** Strips control chars (< 32 or 127), takes substring after last '/' or '\', trims whitespace, and strips leading dots.
- **Returns:** Sanitized basename string, or 'file' if nothing remains after cleaning.
- **Errors & Edge Cases:** None.

```ts
export declare function sanitizeFilename(filename: string): string;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `filename` | Required | `string` | Raw filename from Content-Disposition. |

**Example:**

```ts
import { sanitizeFilename } from "@rovixjs-internal/http";

const safe = sanitizeFilename("../../etc/passwd");
```

**Related APIs:** [`MultipartFile`](#multipartfile) · [`parseMultipartBuffer`](#parsemultipartbuffer)

### `ServiceUnavailableError`

- **Import:** `import { ServiceUnavailableError } from "@rovixjs-internal/http";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** HttpError subclass representing HTTP 503 Service Unavailable with expose defaulted to false.
- **Behavior & Lifecycle:** Sets expose=false before spreading options so explicit options.expose can override.
- **Returns:** ServiceUnavailableError instance with statusCode 503.
- **Errors & Edge Cases:** None on construction.

```ts
export declare class ServiceUnavailableError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Optional | `string` | Error message (defaults to 'Service Unavailable'). |
| `options` | Optional | `Omit<HttpErrorOptions, "code"> & { code?: string; }` | Optional HttpErrorOptions (code defaults to 'ROVIX_HTTP_SERVICE_UNAVAILABLE'; expose defaults to false unless overridden in options). |

**Related APIs:** [`HttpError`](#httperror) · [`createHttpErrorHandler`](#createhttperrorhandler)

### `setCachedBody`

- **Import:** `import { setCachedBody } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented
- **Purpose:** Stores a parsed body value (and optional parser type tag) in the WeakMap cache associated with an HttpRequest.
- **Behavior & Lifecycle:** Initializes the WeakMap entry if absent and updates cache.parsed (and cache.parsedType when type is provided).
- **Returns:** void.
- **Errors & Edge Cases:** None.

```ts
export declare function setCachedBody(request: HttpRequest, body: unknown, type?: string): void;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `request` | Required | `HttpRequest` | HttpRequest instance used as the WeakMap key. |
| `body` | Required | `unknown` | Parsed body value to store. |
| `type` | Optional | `string` | Optional parser type identifier (e.g. 'json', 'urlencoded', 'multipart'). |

**Related APIs:** [`getCachedBody`](#getcachedbody) · [`DefaultHandlerContext`](#defaulthandlercontext)

### `text`

- **Import:** `import { text } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Direct named alias export of textResponse.
- **Behavior & Lifecycle:** Identical reference to textResponse.
- **Returns:** Frozen plain-text HttpResponse.
- **Errors & Edge Cases:** Throws HttpResponseError on CR/LF in custom header values.

```ts
export declare function textResponse(data: string, init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | `string` | Plain text string body. |
| `init` | Optional | `HttpResponseInit \| number` | Optional HttpResponseInit object or numeric statusCode (defaults to 200). |

**Example:**

```ts
import { text } from "@rovixjs-internal/http";

const res = text("healthy", 200);
```

**Related APIs:** [`textResponse`](#textresponse) · [`HttpResponse`](#httpresponse)

### `TextBodyOptions`

- **Import:** `import type { TextBodyOptions } from "@rovixjs-internal/http";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Options extending BodyReaderOptions for readTextBody to force a BufferEncoding.
- **Behavior & Lifecycle:** When encoding is omitted, readTextBody checks Content-Type charset and falls back to 'utf8'.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface TextBodyOptions extends BodyReaderOptions {
    readonly encoding?: BufferEncoding | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `encoding` | Optional | `BufferEncoding \| undefined` | Explicit Node.js BufferEncoding overriding Content-Type charset decoding. |

**Related APIs:** [`readTextBody`](#readtextbody) · [`BodyReaderOptions`](#bodyreaderoptions)

### `textResponse`

- **Import:** `import { textResponse } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Builds a frozen HttpResponse with a plain-text string body and default UTF-8 text/plain Content-Type header.
- **Behavior & Lifecycle:** Sets default content-type to 'text/plain; charset=utf-8' and merges validated custom init.headers.
- **Returns:** Frozen HttpResponse with string body, frozen null-prototype lowercased headers, and statusCode.
- **Errors & Edge Cases:** Throws HttpResponseError ('ROVIX_HTTP_RESPONSE_INVALID') if any custom header value contains CR or LF.

```ts
export declare function textResponse(data: string, init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | `string` | String payload for the response body. |
| `init` | Optional | `HttpResponseInit \| number` | Optional HttpResponseInit object or numeric statusCode (defaults statusCode to 200). |

**Example:**

```ts
import { textResponse } from "@rovixjs-internal/http";

const res = textResponse("healthy", 200);
console.log(res.headers?.["content-type"], res.body);
```

**Related APIs:** [`HttpResponse`](#httpresponse) · [`text`](#text) · [`HttpResponseError`](#httpresponseerror)

### `TooManyRequestsError`

- **Import:** `import { TooManyRequestsError } from "@rovixjs-internal/http";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** HttpError subclass representing HTTP 429 Too Many Requests.
- **Behavior & Lifecycle:** Sets statusCode=429.
- **Returns:** TooManyRequestsError instance with statusCode 429 and expose=true by default.
- **Errors & Edge Cases:** None on construction.

```ts
export declare class TooManyRequestsError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Optional | `string` | Error message (defaults to 'Too Many Requests'). |
| `options` | Optional | `Omit<HttpErrorOptions, "code"> & { code?: string; }` | Optional HttpErrorOptions (code defaults to 'ROVIX_HTTP_TOO_MANY_REQUESTS'). |

**Related APIs:** [`HttpError`](#httperror) · [`HttpErrorOptions`](#httperroroptions)

### `UnauthorizedError`

- **Import:** `import { UnauthorizedError } from "@rovixjs-internal/http";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** HttpError subclass representing HTTP 401 Unauthorized.
- **Behavior & Lifecycle:** Sets statusCode=401.
- **Returns:** UnauthorizedError instance with statusCode 401 and expose=true by default.
- **Errors & Edge Cases:** None on construction.

```ts
export declare class UnauthorizedError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Optional | `string` | Error message (defaults to 'Unauthorized'). |
| `options` | Optional | `Omit<HttpErrorOptions, "code"> & { code?: string; }` | Optional HttpErrorOptions (code defaults to 'ROVIX_HTTP_UNAUTHORIZED'). |

**Example:**

```ts
import { UnauthorizedError } from "@rovixjs-internal/http";

function assertBearerHeader(authHeader: string | undefined): string {
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new UnauthorizedError("Bearer token is required.");
  }
  return authHeader.slice(7);
}
```

**Related APIs:** [`HttpError`](#httperror) · [`HttpErrorOptions`](#httperroroptions)

### `UnprocessableEntityError`

- **Import:** `import { UnprocessableEntityError } from "@rovixjs-internal/http";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** HttpError subclass representing HTTP 422 Unprocessable Entity.
- **Behavior & Lifecycle:** Sets statusCode=422.
- **Returns:** UnprocessableEntityError instance with statusCode 422 and expose=true by default.
- **Errors & Edge Cases:** None on construction.

```ts
export declare class UnprocessableEntityError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Optional | `string` | Error message (defaults to 'Unprocessable Entity'). |
| `options` | Optional | `Omit<HttpErrorOptions, "code"> & { code?: string; }` | Optional HttpErrorOptions (code defaults to 'ROVIX_HTTP_UNPROCESSABLE_ENTITY'). |

**Related APIs:** [`HttpError`](#httperror) · [`HttpErrorOptions`](#httperroroptions)

### `UnsupportedMediaTypeError`

- **Import:** `import { UnsupportedMediaTypeError } from "@rovixjs-internal/http";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** HttpError subclass representing HTTP 415 Unsupported Media Type.
- **Behavior & Lifecycle:** Sets statusCode=415; thrown by readJsonBody (strictMediaType), readMultipartBody, and parseRequestBody.
- **Returns:** UnsupportedMediaTypeError instance with statusCode 415 and expose=true by default.
- **Errors & Edge Cases:** None on construction.

```ts
export declare class UnsupportedMediaTypeError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Optional | `string` | Error message (defaults to 'Unsupported Media Type'). |
| `options` | Optional | `Omit<HttpErrorOptions, "code"> & { code?: string; }` | Optional HttpErrorOptions (code defaults to 'ROVIX_HTTP_UNSUPPORTED_MEDIA_TYPE'). |

**Related APIs:** [`HttpError`](#httperror) · [`parseRequestBody`](#parserequestbody) · [`readJsonBody`](#readjsonbody) · [`readMultipartBody`](#readmultipartbody)

### `UrlEncodedBodyOptions`

- **Import:** `import type { UrlEncodedBodyOptions } from "@rovixjs-internal/http";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Options extending BodyReaderOptions for readUrlEncodedBody to cap maximum key-value pairs.
- **Behavior & Lifecycle:** maxKeys defaults to 1000 inside readUrlEncodedBody.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface UrlEncodedBodyOptions extends BodyReaderOptions {
    readonly maxKeys?: number | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `maxKeys` | Optional | `number \| undefined` | Maximum form field pairs accepted per payload to bound parser CPU work. |

**Related APIs:** [`readUrlEncodedBody`](#readurlencodedbody) · [`BodyReaderOptions`](#bodyreaderoptions)

### `validateMultipartBoundary`

- **Import:** `import { validateMultipartBoundary } from "@rovixjs-internal/http";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Validates and trims a multipart Content-Type boundary parameter against RFC-compatible character and length rules.
- **Behavior & Lifecycle:** Requires trimmed length 1..70 matching /^[0-9a-zA-Z'()+_,-./:=? ]{1,70}$/.
- **Returns:** Trimmed valid boundary string.
- **Errors & Edge Cases:** Throws BadRequestError with code 'ROVIX_MULTIPART_MISSING_BOUNDARY' if empty/missing, or 'ROVIX_MULTIPART_INVALID_BOUNDARY' if regex fails.

```ts
export declare function validateMultipartBoundary(boundary: string | undefined): string;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `boundary` | Required | `string \| undefined` | Raw boundary parameter value or undefined. |

**Related APIs:** [`readMultipartBody`](#readmultipartbody) · [`parseMultipartBuffer`](#parsemultipartbuffer)

---

## `@rovixjs-internal/router`

Radix-trie HTTP router, controller registration, route groups, parameters, and RouteContext helpers. Total AST-verified exports: **69** (**34** canonical, **35** re-exports).

| Symbol | Kind | Stability | Summary |
| --- | --- | --- | --- |
| [`bodyParser`](#bodyparser) | `const` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`BodyParserOptions`](#bodyparseroptions) | `interface` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`BodyReaderOptions`](#bodyreaderoptions) | `interface` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`ClassConstructor`](#classconstructor) | `type` | Public | Generic constructor signature type representing a class constructible with readonly unknown[] arguments. |
| [`CONTROLLER_DEFINITION_BRAND`](#controllerdefinitionbrand) | `const` | Internal / Plumbing | Global symbol brand ('rovix.controller_definition') used to tag and identify ControllerDefinition objects. |
| [`ControllerActionDefinition`](#controlleractiondefinition) | `type` | Public | Union type for a single controller route mapping value: method name string, inline RouteHandler, or ControllerActionOptions. |
| [`ControllerActionMap`](#controlleractionmap) | `type` | Public | Readonly map from 'METHOD /path' route keys to ControllerActionDefinition entries. |
| [`ControllerActionOptions`](#controlleractionoptions) | `interface` | Public | Detailed controller route entry configuring either an action method name or inline handler, plus optional id, metadata, and middleware. |
| [`ControllerDefinition`](#controllerdefinition) | `interface` | Public | Interface representing a defined controller with optional brand, prefix, name, middleware, and a register(routes, container?) method. |
| [`ControllerOptions`](#controlleroptions) | `interface` | Public | Options passed when registering a controller with registerController or routes.controller(). |
| [`createBodyParserMiddleware`](#createbodyparsermiddleware) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`createRouter`](#createrouter) | `function` | Public | Executes a synchronous route registration callback, compiles method-specific radix tries and middleware chains, and returns an immutable HttpRouter. |
| [`DEFAULT_MAX_BODY_BYTES`](#defaultmaxbodybytes) | `const` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`DEFAULT_MAX_FIELDS`](#defaultmaxfields) | `const` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`DEFAULT_MAX_FIELDS_SIZE`](#defaultmaxfieldssize) | `const` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`DEFAULT_MAX_FILE_SIZE`](#defaultmaxfilesize) | `const` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`DEFAULT_MAX_FILES`](#defaultmaxfiles) | `const` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`DEFAULT_MAX_MULTIPART_BYTES`](#defaultmaxmultipartbytes) | `const` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`DefaultHandlerContext`](#defaulthandlercontext) | `class` | Internal / Plumbing | Default concrete class implementing RouteContext / HandlerContext with lazy query parsing, null-prototype state, response builders, and cached body readers. |
| [`defineController`](#definecontroller) | `function` | Public | Creates an immutable, branded ControllerDefinition from a route-registration callback or declarative object configuration. |
| [`ExtractParamNames`](#extractparamnames) | `type` | Public | Recursive template-literal conditional type that extracts :param and *catchAll parameter names from a route path string type. |
| [`ExtractRouteParams`](#extractrouteparams) | `type` | Public | Maps a route path literal type to a typed readonly parameter record, falling back to RouteParameters when no parameters exist. |
| [`getCachedBody`](#getcachedbody) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`HandlerContext`](#handlercontext) | `type` | Public | Type alias for RouteContext<TRequest, TParams>. |
| [`HttpRouter`](#httprouter) | `interface` | Public | Compiled immutable router interface exposing routes, match(), findAllowedMethods(), and HttpHandler-compatible handle(). |
| [`isJsonMediaType`](#isjsonmediatype) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`isMultipartMediaType`](#ismultipartmediatype) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`isTextMediaType`](#istextmediatype) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`isUrlEncodedMediaType`](#isurlencodedmediatype) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`JsonBodyOptions`](#jsonbodyoptions) | `interface` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`MultipartBodyOptions`](#multipartbodyoptions) | `interface` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`MultipartData`](#multipartdata) | `interface` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`MultipartFile`](#multipartfile) | `interface` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`MultipartOptions`](#multipartoptions) | `interface` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`ParseBodyOptions`](#parsebodyoptions) | `interface` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`ParsedMediaType`](#parsedmediatype) | `interface` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`parseMediaType`](#parsemediatype) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`parseMultipartBuffer`](#parsemultipartbuffer) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`parseRequestBody`](#parserequestbody) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`readBodyBuffer`](#readbodybuffer) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`readJsonBody`](#readjsonbody) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`readMultipartBody`](#readmultipartbody) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`readTextBody`](#readtextbody) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`readUrlEncodedBody`](#readurlencodedbody) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`registerController`](#registercontroller) | `function` | Public | Mounts a functional callback, ControllerDefinition, class constructor, or controller instance onto a RouteRegistry with combined prefix and middleware. |
| [`RouteConflictError`](#routeconflicterror) | `class` | Public | Router error thrown when two routes occupy the same method-specific radix trie slot (even with different parameter names). |
| [`RouteContext`](#routecontext) | `interface` | Public | Per-request handler and middleware context interface exposing request data, route params/query, response builders, body readers, and optional DI/observability fields. |
| [`RouteDefinitionError`](#routedefinitionerror) | `class` | Public | Router error thrown for invalid route paths, methods, parameters, duplicate route IDs, invalid router options, invalid controllers, or post-compilation mutations. |
| [`RouteGroupOptions`](#routegroupoptions) | `interface` | Public | Options interface for RouteRegistry.group() allowing group-scoped middleware. |
| [`RouteHandler`](#routehandler) | `type` | Public | Function type for a route endpoint handler receiving HandlerContext and returning an HttpResponse or Promise<HttpResponse>. |
| [`RouteInfo`](#routeinfo) | `interface` | Public | Immutable descriptor of a compiled route exposing id, metadata, normalized methods, and normalized path. |
| [`RouteMatch`](#routematch) | `interface` | Public | Result shape returned by HttpRouter.match() containing extracted params, normalized pathname, raw queryString, and matched RouteInfo. |
| [`RouteMetadata`](#routemetadata) | `interface` | Public | Readonly arbitrary key-value metadata record attached to registered routes. |
| [`RouteMethodNotAllowedHandler`](#routemethodnotallowedhandler) | `type` | Public | Custom 405 handler type receiving HandlerContext and sorted allowedMethods. |
| [`RouteMiddleware`](#routemiddleware) | `type` | Public | Type alias specializing HttpMiddleware for HandlerContext<TRequest, TParams>. |
| [`RouteParameters`](#routeparameters) | `type` | Public | Readonly dictionary type mapping route parameter names to RouteParameterValue. |
| [`RouteParameterValue`](#routeparametervalue) | `type` | Public | Type alias representing an extracted route parameter value: string \| undefined. |
| [`RouteRegistrationOptions`](#routeregistrationoptions) | `interface` | Public | Optional per-route registration configuration specifying custom id, metadata, and route-level middleware. |
| [`RouteRegistry`](#routeregistry) | `interface` | Public | Mutable registration interface passed to the createRouter configure callback for declaring middleware, routes, groups, and controllers. |
| [`RouteRequestTargetError`](#routerequesttargeterror) | `class` | Public | Router error thrown when an incoming request URL/target contains malformed percent encoding, unsafe paths, fragments, non-HTTP(S) schemes, or credentials. |
| [`RouterError`](#routererror) | `class` | Public | Base error class for all router definition, conflict, and request-target parsing errors. |
| [`RouterOptions`](#routeroptions) | `interface` | Public | Configuration options interface for createRouter controlling trailing slashes, autoHead, autoOptions, methodNotAllowed, notFound, container, and logger. |
| [`sanitizeFilename`](#sanitizefilename) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`setCachedBody`](#setcachedbody) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`STANDARD_HTTP_METHODS`](#standardhttpmethods) | `const` | Public | Frozen readonly tuple of the 7 standard HTTP methods registered by RouteRegistry.all(): DELETE, GET, HEAD, OPTIONS, PATCH, POST, PUT. |
| [`StandardHttpMethod`](#standardhttpmethod) | `type` | Public | String literal union type derived from STANDARD_HTTP_METHODS. |
| [`TextBodyOptions`](#textbodyoptions) | `interface` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`UrlEncodedBodyOptions`](#urlencodedbodyoptions) | `interface` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`validateMultipartBoundary`](#validatemultipartboundary) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |

> [!NOTE] **Re-exports from Upstream Packages (35):** `@rovixjs-internal/router` convenience-exports these symbols directly from their canonical packages above so callers can import from a single entry point without duplicating API definitions here.

### `ClassConstructor`

- **Import:** `import type { ClassConstructor } from "@rovixjs-internal/router";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Generic constructor signature type representing a class constructible with readonly unknown[] arguments.
- **Behavior & Lifecycle:** Accepted by RouteRegistry.controller/registerController and NodeHttpApplicationOptions.providers.
- **Errors & Edge Cases:** None (compile-time TypeScript type).

```ts
export type ClassConstructor<T = unknown> = new (...args: readonly unknown[]) => T;
```

**Related APIs:** [`registerController`](#registercontroller) · [`defineController`](#definecontroller) · [`ControllerOptions`](#controlleroptions)

### `CONTROLLER_DEFINITION_BRAND`

- **Import:** `import { CONTROLLER_DEFINITION_BRAND } from "@rovixjs-internal/router";`
- **Kind:** `const` · **Stability:** Internal / Plumbing · **Status:** Implemented
- **Purpose:** Global symbol brand ('rovix.controller_definition') used to tag and identify ControllerDefinition objects.
- **Behavior & Lifecycle:** Attached as a non-enumerable/frozen property key on objects returned by defineController and checked by isControllerDefinition.
- **Errors & Edge Cases:** None.

```ts
export declare const CONTROLLER_DEFINITION_BRAND: unique symbol;
```

**Related APIs:** [`ControllerDefinition`](#controllerdefinition) · [`defineController`](#definecontroller) · [`registerController`](#registercontroller)

### `ControllerActionDefinition`

- **Import:** `import type { ControllerActionDefinition } from "@rovixjs-internal/router";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Union type for a single controller route mapping value: method name string, inline RouteHandler, or ControllerActionOptions.
- **Behavior & Lifecycle:** Evaluated per entry of ControllerActionMap inside registerController.
- **Errors & Edge Cases:** None (compile-time TypeScript type).

```ts
export type ControllerActionDefinition<TRequest extends HttpRequest = HttpRequest> = string | RouteHandler<TRequest> | ControllerActionOptions<TRequest>;
```

**Related APIs:** [`ControllerActionMap`](#controlleractionmap) · [`ControllerActionOptions`](#controlleractionoptions)

### `ControllerActionMap`

- **Import:** `import type { ControllerActionMap } from "@rovixjs-internal/router";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Readonly map from 'METHOD /path' route keys to ControllerActionDefinition entries.
- **Behavior & Lifecycle:** Used in ControllerOptions.routes, static Class.routes, and defineController({ routes }).
- **Errors & Edge Cases:** None (compile-time TypeScript type).

```ts
export type ControllerActionMap<TRequest extends HttpRequest = HttpRequest> = Readonly<Record<string, ControllerActionDefinition<TRequest>>>;
```

**Related APIs:** [`ControllerActionDefinition`](#controlleractiondefinition) · [`ControllerOptions`](#controlleroptions) · [`defineController`](#definecontroller)

### `ControllerActionOptions`

- **Import:** `import type { ControllerActionOptions } from "@rovixjs-internal/router";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Detailed controller route entry configuring either an action method name or inline handler, plus optional id, metadata, and middleware.
- **Behavior & Lifecycle:** action takes precedence over handler if both are defined inside registerController.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface ControllerActionOptions<TRequest extends HttpRequest = HttpRequest> {
    readonly action?: string | undefined;
    readonly handler?: RouteHandler<TRequest> | undefined;
    readonly id?: string | undefined;
    readonly metadata?: RouteMetadata | undefined;
    readonly middleware?: readonly RouteMiddleware<TRequest>[] | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `action` | Optional | `string \| undefined` | Method name invoked on the resolved class controller instance. |
| `handler` | Optional | `RouteHandler<TRequest> \| undefined` | Standalone handler function used when overriding or omitting a class method name. |
| `id` | Optional | `string \| undefined` | Explicit unique route identifier exposed on RouteInfo.id. |
| `metadata` | Optional | `RouteMetadata \| undefined` | Custom metadata record attached to this controller route. |
| `middleware` | Optional | `readonly RouteMiddleware<TRequest>[] \| undefined` | Middleware array executed before the controller action runs. |

**Related APIs:** [`ControllerActionDefinition`](#controlleractiondefinition) · [`ControllerActionMap`](#controlleractionmap) · [`registerController`](#registercontroller)

### `ControllerDefinition`

- **Import:** `import type { ControllerDefinition } from "@rovixjs-internal/router";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Interface representing a defined controller with optional brand, prefix, name, middleware, and a register(routes, container?) method.
- **Behavior & Lifecycle:** Produced by defineController and consumed by registerController.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface ControllerDefinition<TRequest extends HttpRequest = HttpRequest> {
    readonly [CONTROLLER_DEFINITION_BRAND]?: true | undefined;
    readonly middleware?: readonly RouteMiddleware<TRequest>[] | undefined;
    readonly name?: string | undefined;
    readonly prefix?: string | undefined;
    register(routes: RouteRegistry<TRequest>, container?: unknown): void;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `[CONTROLLER_DEFINITION_BRAND]` | Optional | `true \| undefined` | Internal symbol brand marking objects constructed via defineController(). |
| `middleware` | Optional | `readonly RouteMiddleware<TRequest>[] \| undefined` | Controller-wide middleware applied before every route in this controller. |
| `name` | Optional | `string \| undefined` | Optional logical controller name used for diagnostics. |
| `prefix` | Optional | `string \| undefined` | Default path prefix mounted when registered onto RouteRegistry. |
| `register` | Required | `(routes: RouteRegistry<TRequest>, container?: unknown) => void` | Internal binder called by router/app to attach routes with container DI resolution. |

**Related APIs:** [`CONTROLLER_DEFINITION_BRAND`](#controllerdefinitionbrand) · [`defineController`](#definecontroller) · [`registerController`](#registercontroller)

### `ControllerOptions`

- **Import:** `import type { ControllerOptions } from "@rovixjs-internal/router";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Options passed when registering a controller with registerController or routes.controller().
- **Behavior & Lifecycle:** Allows overriding or supplying DI container, middleware, prefix, and routes.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface ControllerOptions<TRequest extends HttpRequest = HttpRequest> {
    readonly container?: unknown;
    readonly middleware?: readonly RouteMiddleware<TRequest>[] | undefined;
    readonly prefix?: string | undefined;
    readonly routes?: ControllerActionMap<TRequest> | ((routes: RouteRegistry<TRequest>) => void) | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `container` | Optional | `unknown` | Explicit ApplicationContainer used to resolve controller class tokens when omitted on router. |
| `middleware` | Optional | `readonly RouteMiddleware<TRequest>[] \| undefined` | Additional middleware mounted around this controller registration call. |
| `prefix` | Optional | `string \| undefined` | Path prefix override prepended onto the controller's own prefix. |
| `routes` | Optional | `ControllerActionMap<TRequest> \| ((routes: RouteRegistry<TRequest>) => void) \| undefined` | Inline route action map or RouteRegistry callback when registering raw classes or objects. |

**Related APIs:** [`registerController`](#registercontroller) · [`ControllerActionMap`](#controlleractionmap) · [`RouteRegistry`](#routeregistry)

### `createRouter`

- **Import:** `import { createRouter } from "@rovixjs-internal/router";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Executes a synchronous route registration callback, compiles method-specific radix tries and middleware chains, and returns an immutable HttpRouter.
- **Behavior & Lifecycle:** Closes registry after configure(), composes [global+group scopes, route middleware, handler], enforces static > :param > *catchAll precedence independent of registration order. router.handle() returns 400 on RouteRequestTargetError, dispatches matched route, optionally handles HEAD->GET (autoHead) and OPTIONS->204 Allow (autoOptions), 405 Allow (methodNotAllowed), or 404 wrapped in global middleware. match() and findAllowedMethods() do not catch RouteRequestTargetError.
- **Returns:** Frozen HttpRouter<TRequest> ({ findAllowedMethods, handle, match, routes }).
- **Errors & Edge Cases:** Throws RouteDefinitionError on invalid options/routes/ids/middleware or post-compile registry use; RouteConflictError on duplicate method+path pattern; RouteRequestTargetError from match()/findAllowedMethods() on unsafe URLs.

```ts
export declare function createRouter<TRequest extends HttpRequest = HttpRequest>(configure: RouteConfigure<TRequest>, options?: RouterOptions<TRequest>): HttpRouter<TRequest>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `configure` | Required | `RouteConfigure<TRequest>` | Synchronous callback (routes: RouteRegistry<TRequest>) => void. |
| `options` | Optional | `RouterOptions<TRequest>` | Optional RouterOptions<TRequest> (defaults: trailingSlash='ignore', autoHead=undefined, autoOptions=undefined, methodNotAllowed=undefined, notFound=404). |

**Example:**

```ts
import { Readable } from "node:stream";
import { createRouter } from "@rovixjs-internal/router";

const router = createRouter((routes) => {
  routes.get("/users/:id", (ctx) => ctx.json({ id: ctx.getParam("id") }));
});
const res = await router.handle({
  body: Readable.from([]),
  headers: {},
  method: "GET",
  signal: new AbortController().signal,
  url: "/users/42",
});
console.log(res.statusCode, res.body);
```

**Related APIs:** [`HttpRouter`](#httprouter) · [`RouterOptions`](#routeroptions) · [`RouteRegistry`](#routeregistry) · [`DefaultHandlerContext`](#defaulthandlercontext) · [`RouteConflictError`](#routeconflicterror)

### `DefaultHandlerContext`

- **Import:** `import { DefaultHandlerContext } from "@rovixjs-internal/router";`
- **Kind:** `class` · **Stability:** Internal / Plumbing · **Status:** Implemented
- **Purpose:** Default concrete class implementing RouteContext / HandlerContext with lazy query parsing, null-prototype state, response builders, and cached body readers.
- **Behavior & Lifecycle:** Lazily parses query via parseQueryString and lazily allocates null-prototype state. Syncs body getter/setter with WeakMap cache; readText/readJson/readUrlEncoded/readMultipart/parseBody cache into this.body, whereas readBody returns Buffer without setting this.body. Uses ES private # fields (#body, #query, #state, #extra), so Object.create(ctx) wrappers fail if accessing those fields.
- **Returns:** DefaultHandlerContext<TRequest, TParams> instance.
- **Errors & Edge Cases:** Delegates body-parsing errors and response validation errors to underlying @rovixjs-internal/http helpers.

```ts
export declare class DefaultHandlerContext<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> implements HandlerContext<TRequest, TParams> {
    #private;
    readonly allowedMethods?: readonly string[] | undefined;
    readonly params: TParams;
    readonly pathname: string;
    readonly queryString: string;
    readonly request: TRequest;
    readonly route?: RouteInfo | undefined;
    constructor(request: TRequest, pathname: string, queryString: string, params: TParams, route?: RouteInfo, allowedMethods?: readonly string[], extra?: {
        container?: unknown;
        logger?: unknown;
    });
    get method(): string;
    get url(): string;
    get headers(): TRequest["headers"];
    get signal(): AbortSignal;
    get raw(): unknown;
    get metadata(): RouteMetadata;
    get query(): Readonly<Record<string, string | readonly string[]>>;
    get state(): Record<string, unknown>;
    get logger(): unknown;
    get trace(): unknown;
    get span(): unknown;
    get metrics(): unknown;
    get container(): unknown;
    getQuery(name: string): string | undefined;
    getQueryAll(name: string): readonly string[];
    getParam<K extends keyof TParams>(name: K): TParams[K];
    getParam(name: string): string | undefined;
    getHeader(name: string): string | undefined;
    json(data: unknown, init?: HttpResponseInit | number): HttpResponse;
    text(data: string, init?: HttpResponseInit | number): HttpResponse;
    html(data: string, init?: HttpResponseInit | number): HttpResponse;
    empty(init?: HttpResponseInit | number): HttpResponse;
    redirect(location: string, init?: HttpResponseInit | number): HttpResponse;
    get body(): unknown;
    set body(value: unknown);
    readBody(options?: BodyReaderOptions): Promise<Buffer>;
    readText(options?: TextBodyOptions): Promise<string>;
    readJson<T = unknown>(options?: JsonBodyOptions): Promise<T>;
    readUrlEncoded<T = Record<string, string | readonly string[]>>(options?: UrlEncodedBodyOptions): Promise<T>;
    readMultipart(options?: MultipartBodyOptions): Promise<MultipartData>;
    parseBody<T = unknown>(options?: ParseBodyOptions): Promise<T>;
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `request` | Required | `TRequest` | Underlying HTTP request object implementing HttpRequest. |
| `pathname` | Required | `string` | Decoded request URL pathname excluding query string. |
| `queryString` | Required | `string` | Raw request query string without leading '?'. |
| `params` | Required | `TParams` | Matched dynamic route parameters extracted from the URL path. |
| `route` | Optional | `RouteInfo` | Matched RouteInfo metadata descriptor when dispatched by HttpRouter. |
| `allowedMethods` | Optional | `readonly string[]` | Matched allowed HTTP methods when invoking custom 405 Method Not Allowed handlers. |
| `extra` | Optional | `{ container?: unknown; logger?: unknown; }` | Optional { container?, logger? } fallback bindings. |

**Members:**

| Member | Kind | Type / Signature | Description |
| --- | --- | --- | --- |
| `allowedMethods` | readonly property (optional) | `readonly string[] \| undefined` | Matched allowed HTTP methods when invoking custom 405 Method Not Allowed handlers. |
| `params` | readonly property (required) | `TParams` | Matched dynamic route parameters extracted from the URL path. |
| `pathname` | readonly property (required) | `string` | Decoded request URL pathname excluding query string. |
| `queryString` | readonly property (required) | `string` | Raw request query string without leading '?'. |
| `request` | readonly property (required) | `TRequest` | Underlying HTTP request object implementing HttpRequest. |
| `route` | readonly property (optional) | `RouteInfo \| undefined` | Matched RouteInfo metadata descriptor when dispatched by HttpRouter. |
| `method` | getter | `string` | Normalized uppercase HTTP request method string (GET, POST, etc.). |
| `url` | getter | `string` | Raw incoming request URL target string including query string. |
| `headers` | getter | `TRequest["headers"]` | Lowercased incoming HTTP request headers record. |
| `signal` | getter | `AbortSignal` | AbortSignal propagated from request teardown and client disconnects. |
| `raw` | getter | `unknown` | Underlying transport request object (for example IncomingMessage in @rovixjs-internal/node). |
| `metadata` | getter | `RouteMetadata` | Merged static metadata object attached on route registration. |
| `query` | getter | `Readonly<Record<string, string \| readonly string[]>>` | Parsed URL query parameters with string values or string arrays for repeated keys. |
| `state` | getter | `Record<string, unknown>` | Mutable per-request state map shared between middleware and the final route handler. |
| `logger` | getter | `unknown` | Request-scoped logger attached by logger middleware when registered. |
| `trace` | getter | `unknown` | Active W3C TraceContext associated with the incoming request. |
| `span` | getter | `unknown` | Active observability Span attached to this request when tracing is enabled. |
| `metrics` | getter | `unknown` | Active MetricsRegistry reference attached by observability middleware when configured. |
| `container` | getter | `unknown` | Active ApplicationContainer (or RequestScopeContainer) attached to this request context. |
| `getQuery` | method | `getQuery(name: string): string \| undefined` | Returns the first query parameter value for key, or undefined if missing. |
| `getQueryAll` | method | `getQueryAll(name: string): readonly string[]` | Returns all query values for key as an array (empty array if absent). |
| `getParam` | method | `getParam<K extends keyof TParams>(name: K): TParams[K]` | Returns a dynamic route parameter value by name or undefined. |
| `getParam` | method | `getParam(name: string): string \| undefined` | Returns a dynamic route parameter value by name or undefined. |
| `getHeader` | method | `getHeader(name: string): string \| undefined` | Returns a normalized single string value for a header name (case-insensitive). |
| `json` | method | `json(data: unknown, init?: HttpResponseInit \| number): HttpResponse` | Creates a JSON-serialized HttpResponse (200 by default) with content-type application/json. |
| `text` | method | `text(data: string, init?: HttpResponseInit \| number): HttpResponse` | Creates a plain-text HttpResponse (200 by default) with content-type text/plain. |
| `html` | method | `html(data: string, init?: HttpResponseInit \| number): HttpResponse` | Creates an HTML HttpResponse (200 by default) with content-type text/html; charset=utf-8. |
| `empty` | method | `empty(init?: HttpResponseInit \| number): HttpResponse` | Creates a bodyless HttpResponse (204 No Content by default). |
| `redirect` | method | `redirect(location: string, init?: HttpResponseInit \| number): HttpResponse` | Creates an HTTP redirect response (302 by default) setting the Location header. |
| `body` | getter | `unknown` | Cached pre-parsed request body populated by bodyParser middleware or body reader methods. |
| `body` | setter | `(value: unknown)` | Cached pre-parsed request body populated by bodyParser middleware or body reader methods. |
| `readBody` | method | `readBody(options?: BodyReaderOptions): Promise<Buffer>` | Reads the bounded raw request body into a Buffer enforcing BodyReaderOptions.maxBytes. |
| `readText` | method | `readText(options?: TextBodyOptions): Promise<string>` | Reads and decodes a text/* payload using header charset or UTF-8 fallback. |
| `readJson` | method | `readJson<T = unknown>(options?: JsonBodyOptions): Promise<T>` | Streams, enforces size limits, parses JSON, and strips prototype-pollution keys. |
| `readUrlEncoded` | method | `readUrlEncoded<T = Record<string, string \| readonly string[]>>(options?: UrlEncodedBodyOptions): Promise<T>` | Reads and parses application/x-www-form-urlencoded form fields safely. |
| `readMultipart` | method | `readMultipart(options?: MultipartBodyOptions): Promise<MultipartData>` | Streams and parses multipart/form-data fields and uploaded files into MultipartData. |
| `parseBody` | method | `parseBody<T = unknown>(options?: ParseBodyOptions): Promise<T>` | Negotiates Content-Type and parses JSON, URL-encoded, text, or multipart request bodies. |

**Related APIs:** [`RouteContext`](#routecontext) · [`HandlerContext`](#handlercontext) · [`createRouter`](#createrouter)

### `defineController`

- **Import:** `import { defineController } from "@rovixjs-internal/router";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Creates an immutable, branded ControllerDefinition from a route-registration callback or declarative object configuration.
- **Behavior & Lifecycle:** When routes is a function, register() invokes it directly; when routes is a ControllerActionMap, register() delegates to registerController(routesRegistry, controller ?? {}, { container?, routes }). Note: when routes is a function on the object form, container is not forwarded to it.
- **Returns:** Frozen ControllerDefinition<TRequest> tagged with CONTROLLER_DEFINITION_BRAND.
- **Errors & Edge Cases:** None on creation; route/controller errors occur when registered.

```ts
export declare function defineController<TRequest extends HttpRequest = HttpRequest>(definition: {
    readonly controller?: ClassConstructor | undefined;
    readonly middleware?: readonly RouteMiddleware<TRequest>[] | undefined;
    readonly name?: string | undefined;
    readonly prefix?: string | undefined;
    readonly routes: ControllerActionMap<TRequest> | ((routes: RouteRegistry<TRequest>) => void);
} | ((routes: RouteRegistry<TRequest>) => void)): ControllerDefinition<TRequest>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `definition` | Required | `{ readonly controller?: ClassConstructor \| undefined; readonly middleware?: readonly RouteMiddleware<TRequest>[] \| undefined; readonly name?: string \| undefined; readonly prefix?: string \| undefined; readonly routes: ControllerActionMap<TRequest> \| ((routes: RouteRegistry<TRequest>) => void); } \| ((routes: RouteRegistry<TRequest>) => void)` | Either a callback (routes) => void, or { controller?, middleware?, name?, prefix?, routes }. |

**Example:**

```ts
import { createRouter, defineController, type RouteContext } from "@rovixjs-internal/router";

class HealthController {
  check(ctx: RouteContext) { return ctx.json({ ok: true }); }
}
const def = defineController({
  controller: HealthController,
  prefix: "/health",
  routes: { "GET /live": "check" },
});
const router = createRouter((r) => r.controller(def));
void router;
```

**Related APIs:** [`ControllerDefinition`](#controllerdefinition) · [`CONTROLLER_DEFINITION_BRAND`](#controllerdefinitionbrand) · [`registerController`](#registercontroller)

### `ExtractParamNames`

- **Import:** `import type { ExtractParamNames } from "@rovixjs-internal/router";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Recursive template-literal conditional type that extracts :param and *catchAll parameter names from a route path string type.
- **Behavior & Lifecycle:** Used by ExtractRouteParams to infer typed params for route handlers.
- **Errors & Edge Cases:** None (compile-time TypeScript type).

```ts
export type ExtractParamNames<T extends string> = T extends `${string}:${infer Param}/${infer Rest}` ? Param | ExtractParamNames<`/${Rest}`> : T extends `${string}:${infer Param}` ? Param : T extends `${string}*${infer CatchAll}` ? CatchAll : never;
```

**Related APIs:** [`ExtractRouteParams`](#extractrouteparams)

### `ExtractRouteParams`

- **Import:** `import type { ExtractRouteParams } from "@rovixjs-internal/router";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Maps a route path literal type to a typed readonly parameter record, falling back to RouteParameters when no parameters exist.
- **Behavior & Lifecycle:** Used on RouteRegistry and NodeHttpApplication route methods for compile-time ctx.params and ctx.getParam() typing.
- **Errors & Edge Cases:** None (compile-time TypeScript type).

```ts
export type ExtractRouteParams<TPath extends string> = [ExtractParamNames<TPath>] extends [never] ? RouteParameters : Readonly<{
    [K in ExtractParamNames<TPath>]: RouteParameterValue;
} & Record<string, RouteParameterValue>>;
```

**Related APIs:** [`ExtractParamNames`](#extractparamnames) · [`RouteParameters`](#routeparameters) · [`RouteRegistry`](#routeregistry)

### `HandlerContext`

- **Import:** `import type { HandlerContext } from "@rovixjs-internal/router";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Type alias for RouteContext<TRequest, TParams>.
- **Behavior & Lifecycle:** Interchangeable with RouteContext across handlers, middleware, and controllers.
- **Errors & Edge Cases:** None (compile-time TypeScript type).

```ts
export type HandlerContext<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> = RouteContext<TRequest, TParams>;
```

**Related APIs:** [`RouteContext`](#routecontext) · [`RouteHandler`](#routehandler) · [`RouteMiddleware`](#routemiddleware)

### `HttpRouter`

- **Import:** `import type { HttpRouter } from "@rovixjs-internal/router";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Compiled immutable router interface exposing routes, match(), findAllowedMethods(), and HttpHandler-compatible handle().
- **Behavior & Lifecycle:** Returned as a frozen object by createRouter.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface HttpRouter<TRequest extends HttpRequest = HttpRequest> {
    readonly findAllowedMethods: (url: string) => readonly string[];
    readonly handle: HttpHandler<TRequest>;
    readonly routes: readonly RouteInfo[];
    match<TParams extends RouteParameters = RouteParameters>(method: string, url: string): RouteMatch<TParams> | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `findAllowedMethods` | Required | `(url: string) => readonly string[]` | Returns all registered HTTP methods matching url for Allow header and 405 responses. |
| `handle` | Required | `HttpHandler<TRequest>` | Matches and executes middleware + handler pipeline returning a frozen HttpResponse. |
| `routes` | Required | `readonly RouteInfo[]` | Frozen catalog of all compiled RouteInfo descriptors registered on the router. |
| `match` | Required | `<TParams extends RouteParameters = RouteParameters>(method: string, url: string) => RouteMatch<TParams> \| undefined` | Performs pure O(1)/radix route lookup returning matched RouteMatch or undefined without running handlers. |

**Related APIs:** [`createRouter`](#createrouter) · [`RouteMatch`](#routematch) · [`RouteInfo`](#routeinfo)

### `registerController`

- **Import:** `import { registerController } from "@rovixjs-internal/router";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Mounts a functional callback, ControllerDefinition, class constructor, or controller instance onto a RouteRegistry with combined prefix and middleware.
- **Behavior & Lifecycle:** Resolves ClassConstructor from options.container.get(cls) if container.has(cls), else calls new cls(). Merges options.prefix/middleware with static/definition prefix/middleware, wraps in routes.group() if non-empty, and binds 'METHOD /path' action methods via actionMethod.call(instance, ctx).
- **Returns:** void.
- **Errors & Edge Cases:** Throws RouteDefinitionError ('ROVIX_ROUTER_ROUTE_INVALID') if controller type is invalid, instantiation throws, routes/register are missing, route key format is not 'METHOD /path', action method is missing on instance, or route entry lacks action/handler.

```ts
export declare function registerController<TRequest extends HttpRequest = HttpRequest>(routes: RouteRegistry<TRequest>, controller: ControllerDefinition<TRequest> | ClassConstructor | object | ((routes: RouteRegistry<TRequest>) => void), options?: ControllerOptions<TRequest>): void;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `routes` | Required | `RouteRegistry<TRequest>` | Target RouteRegistry<TRequest>. |
| `controller` | Required | `ControllerDefinition<TRequest> \| ClassConstructor \| object \| ((routes: RouteRegistry<TRequest>) => void)` | Callback function, ControllerDefinition, ClassConstructor, or controller object instance. |
| `options` | Optional | `ControllerOptions<TRequest>` | Optional ControllerOptions<TRequest> (defaults to {}; provides container, prefix, middleware, routes). |

**Example:**

```ts
import { createRouter, registerController, type RouteContext } from "@rovixjs-internal/router";

class PingController {
  ping(ctx: RouteContext) { return ctx.text("pong"); }
}
const router = createRouter((routes) => {
  registerController(routes, new PingController(), {
    prefix: "/api",
    routes: { "GET /ping": "ping" },
  });
});
void router;
```

**Related APIs:** [`defineController`](#definecontroller) · [`ControllerDefinition`](#controllerdefinition) · [`ControllerOptions`](#controlleroptions) · [`RouteDefinitionError`](#routedefinitionerror)

### `RouteConflictError`

- **Import:** `import { RouteConflictError } from "@rovixjs-internal/router";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Router error thrown when two routes occupy the same method-specific radix trie slot (even with different parameter names).
- **Behavior & Lifecycle:** Sets code to 'ROVIX_ROUTER_ROUTE_CONFLICT' and exposes method, routeId, and conflictingRouteId.
- **Returns:** RouteConflictError instance extending RouterError.
- **Errors & Edge Cases:** Thrown synchronously during createRouter compilation.

```ts
export declare class RouteConflictError extends RouterError {
    readonly conflictingRouteId: string;
    readonly method: string;
    readonly routeId: string;
    constructor(method: string, routeId: string, conflictingRouteId: string);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `method` | Required | `string` | Uppercased HTTP method with the conflict. |
| `routeId` | Required | `string` | ID of the newly inserted route. |
| `conflictingRouteId` | Required | `string` | ID of the existing route already occupying that trie edge/node. |

**Members:**

| Member | Kind | Type / Signature | Description |
| --- | --- | --- | --- |
| `conflictingRouteId` | readonly property (required) | `string` | ID of the existing route already occupying that trie edge/node. |
| `method` | readonly property (required) | `string` | Uppercased HTTP method with the conflict. |
| `routeId` | readonly property (required) | `string` | ID of the newly inserted route. |

**Related APIs:** [`RouterError`](#routererror) · [`createRouter`](#createrouter)

### `RouteContext`

- **Import:** `import type { RouteContext } from "@rovixjs-internal/router";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Per-request handler and middleware context interface exposing request data, route params/query, response builders, body readers, and optional DI/observability fields.
- **Behavior & Lifecycle:** Implemented by DefaultHandlerContext; passed to route handlers, middleware, notFound, and methodNotAllowed handlers.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface RouteContext<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> {
    readonly allowedMethods?: readonly string[] | undefined;
    body?: unknown;
    readonly container?: unknown;
    readonly headers: TRequest["headers"];
    readonly logger?: unknown;
    readonly metadata: RouteMetadata;
    readonly method: string;
    readonly metrics?: unknown;
    readonly params: TParams;
    readonly pathname: string;
    readonly query: Readonly<Record<string, string | readonly string[]>>;
    readonly queryString: string;
    readonly raw?: unknown;
    readonly request: TRequest;
    readonly route?: RouteInfo | undefined;
    readonly signal: AbortSignal;
    readonly span?: unknown;
    readonly state: Record<string, unknown>;
    readonly trace?: unknown;
    readonly url: string;
    empty(init?: HttpResponseInit | number): HttpResponse;
    getHeader(name: string): string | undefined;
    getParam<K extends keyof TParams>(name: K): TParams[K];
    getParam(name: string): string | undefined;
    getQuery(name: string): string | undefined;
    getQueryAll(name: string): readonly string[];
    html(data: string, init?: HttpResponseInit | number): HttpResponse;
    json(data: unknown, init?: HttpResponseInit | number): HttpResponse;
    parseBody<T = unknown>(options?: ParseBodyOptions): Promise<T>;
    readBody(options?: BodyReaderOptions): Promise<Buffer>;
    readJson<T = unknown>(options?: JsonBodyOptions): Promise<T>;
    readMultipart(options?: MultipartBodyOptions): Promise<MultipartData>;
    readText(options?: TextBodyOptions): Promise<string>;
    readUrlEncoded<T = Record<string, string | readonly string[]>>(options?: UrlEncodedBodyOptions): Promise<T>;
    redirect(location: string, init?: HttpResponseInit | number): HttpResponse;
    text(data: string, init?: HttpResponseInit | number): HttpResponse;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `allowedMethods` | Optional | `readonly string[] \| undefined` | Matched allowed HTTP methods when invoking custom 405 Method Not Allowed handlers. |
| `body` | Optional | `unknown` | Cached pre-parsed request body populated by bodyParser middleware or body reader methods. |
| `container` | Optional | `unknown` | Active ApplicationContainer (or RequestScopeContainer) attached to this request context. |
| `headers` | Required | `TRequest["headers"]` | Lowercased incoming HTTP request headers record. |
| `logger` | Optional | `unknown` | Request-scoped logger attached by logger middleware when registered. |
| `metadata` | Required | `RouteMetadata` | Merged static metadata object attached on route registration. |
| `method` | Required | `string` | Normalized uppercase HTTP request method string (GET, POST, etc.). |
| `metrics` | Optional | `unknown` | Active MetricsRegistry reference attached by observability middleware when configured. |
| `params` | Required | `TParams` | Matched dynamic route parameters extracted from the URL path. |
| `pathname` | Required | `string` | Decoded request URL pathname excluding query string. |
| `query` | Required | `Readonly<Record<string, string \| readonly string[]>>` | Parsed URL query parameters with string values or string arrays for repeated keys. |
| `queryString` | Required | `string` | Raw request query string without leading '?'. |
| `raw` | Optional | `unknown` | Underlying transport request object (for example IncomingMessage in @rovixjs-internal/node). |
| `request` | Required | `TRequest` | Underlying HTTP request object implementing HttpRequest. |
| `route` | Optional | `RouteInfo \| undefined` | Matched RouteInfo metadata descriptor when dispatched by HttpRouter. |
| `signal` | Required | `AbortSignal` | AbortSignal propagated from request teardown and client disconnects. |
| `span` | Optional | `unknown` | Active observability Span attached to this request when tracing is enabled. |
| `state` | Required | `Record<string, unknown>` | Mutable per-request state map shared between middleware and the final route handler. |
| `trace` | Optional | `unknown` | Active W3C TraceContext associated with the incoming request. |
| `url` | Required | `string` | Raw incoming request URL target string including query string. |
| `empty` | Required | `(init?: HttpResponseInit \| number) => HttpResponse` | Creates a bodyless HttpResponse (204 No Content by default). |
| `getHeader` | Required | `(name: string) => string \| undefined` | Returns a normalized single string value for a header name (case-insensitive). |
| `getParam` | Required | `<K extends keyof TParams>(name: K) => TParams[K]` | Returns a dynamic route parameter value by name or undefined. |
| `getParam` | Required | `(name: string) => string \| undefined` | Returns a dynamic route parameter value by name or undefined. |
| `getQuery` | Required | `(name: string) => string \| undefined` | Returns the first query parameter value for key, or undefined if missing. |
| `getQueryAll` | Required | `(name: string) => readonly string[]` | Returns all query values for key as an array (empty array if absent). |
| `html` | Required | `(data: string, init?: HttpResponseInit \| number) => HttpResponse` | Creates an HTML HttpResponse (200 by default) with content-type text/html; charset=utf-8. |
| `json` | Required | `(data: unknown, init?: HttpResponseInit \| number) => HttpResponse` | Creates a JSON-serialized HttpResponse (200 by default) with content-type application/json. |
| `parseBody` | Required | `<T = unknown>(options?: ParseBodyOptions) => Promise<T>` | Negotiates Content-Type and parses JSON, URL-encoded, text, or multipart request bodies. |
| `readBody` | Required | `(options?: BodyReaderOptions) => Promise<Buffer>` | Reads the bounded raw request body into a Buffer enforcing BodyReaderOptions.maxBytes. |
| `readJson` | Required | `<T = unknown>(options?: JsonBodyOptions) => Promise<T>` | Streams, enforces size limits, parses JSON, and strips prototype-pollution keys. |
| `readMultipart` | Required | `(options?: MultipartBodyOptions) => Promise<MultipartData>` | Streams and parses multipart/form-data fields and uploaded files into MultipartData. |
| `readText` | Required | `(options?: TextBodyOptions) => Promise<string>` | Reads and decodes a text/* payload using header charset or UTF-8 fallback. |
| `readUrlEncoded` | Required | `<T = Record<string, string \| readonly string[]>>(options?: UrlEncodedBodyOptions) => Promise<T>` | Reads and parses application/x-www-form-urlencoded form fields safely. |
| `redirect` | Required | `(location: string, init?: HttpResponseInit \| number) => HttpResponse` | Creates an HTTP redirect response (302 by default) setting the Location header. |
| `text` | Required | `(data: string, init?: HttpResponseInit \| number) => HttpResponse` | Creates a plain-text HttpResponse (200 by default) with content-type text/plain. |

**Related APIs:** [`HandlerContext`](#handlercontext) · [`DefaultHandlerContext`](#defaulthandlercontext) · [`RouteHandler`](#routehandler) · [`RouteMiddleware`](#routemiddleware)

### `RouteDefinitionError`

- **Import:** `import { RouteDefinitionError } from "@rovixjs-internal/router";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Router error thrown for invalid route paths, methods, parameters, duplicate route IDs, invalid router options, invalid controllers, or post-compilation mutations.
- **Behavior & Lifecycle:** Always sets code to 'ROVIX_ROUTER_ROUTE_INVALID'.
- **Returns:** RouteDefinitionError instance extending RouterError.
- **Errors & Edge Cases:** Thrown synchronously during route/controller registration and router construction.

```ts
export declare class RouteDefinitionError extends RouterError {
    constructor(message: string, cause?: unknown);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Required | `string` | Validation failure description. |
| `cause` | Optional | `unknown` | Optional underlying cause. |

**Related APIs:** [`RouterError`](#routererror) · [`createRouter`](#createrouter) · [`registerController`](#registercontroller)

### `RouteGroupOptions`

- **Import:** `import type { RouteGroupOptions } from "@rovixjs-internal/router";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Options interface for RouteRegistry.group() allowing group-scoped middleware.
- **Behavior & Lifecycle:** Group middleware applies to routes registered inside the group and any nested child groups.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface RouteGroupOptions<TRequest extends HttpRequest = HttpRequest> {
    readonly middleware?: readonly RouteMiddleware<TRequest>[] | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `middleware` | Optional | `readonly RouteMiddleware<TRequest>[] \| undefined` | Middleware chain prepended to all routes registered within this app.group(...) block. |

**Related APIs:** [`RouteRegistry`](#routeregistry) · [`RouteMiddleware`](#routemiddleware)

### `RouteHandler`

- **Import:** `import type { RouteHandler } from "@rovixjs-internal/router";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Function type for a route endpoint handler receiving HandlerContext and returning an HttpResponse or Promise<HttpResponse>.
- **Behavior & Lifecycle:** Serves as the terminal step of a compiled route middleware chain.
- **Returns:** HttpResponse | Promise<HttpResponse>.
- **Errors & Edge Cases:** None (compile-time TypeScript type).

```ts
export type RouteHandler<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> = (context: HandlerContext<TRequest, TParams>) => HttpResponse | Promise<HttpResponse>;
```

**Related APIs:** [`HandlerContext`](#handlercontext) · [`RouteMiddleware`](#routemiddleware) · [`RouteRegistry`](#routeregistry)

### `RouteInfo`

- **Import:** `import type { RouteInfo } from "@rovixjs-internal/router";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Immutable descriptor of a compiled route exposing id, metadata, normalized methods, and normalized path.
- **Behavior & Lifecycle:** Exposed via HttpRouter.routes, RouteMatch.route, and RouteContext.route.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface RouteInfo {
    readonly id: string;
    readonly metadata: RouteMetadata;
    readonly methods: readonly string[];
    readonly path: string;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `id` | Required | `string` | Unique route identifier string for tracing, logging, and diagnostics. |
| `metadata` | Required | `RouteMetadata` | Frozen RouteMetadata record attached during route definition. |
| `methods` | Required | `readonly string[]` | HTTP methods handled by this route entry. |
| `path` | Required | `string` | Normalized full route pattern string (for example "/api/users/:id"). |

**Related APIs:** [`RouteMetadata`](#routemetadata) · [`RouteMatch`](#routematch) · [`HttpRouter`](#httprouter)

### `RouteMatch`

- **Import:** `import type { RouteMatch } from "@rovixjs-internal/router";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Result shape returned by HttpRouter.match() containing extracted params, normalized pathname, raw queryString, and matched RouteInfo.
- **Behavior & Lifecycle:** Returned as a frozen object from router.match() when a route matches.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface RouteMatch<TParams extends RouteParameters = RouteParameters> {
    readonly params: TParams;
    readonly pathname: string;
    readonly queryString: string;
    readonly route: RouteInfo;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `params` | Required | `TParams` | Decoded dynamic parameter record extracted from URL segments. |
| `pathname` | Required | `string` | Normalized request URL pathname. |
| `queryString` | Required | `string` | Raw query string segment without leading '?'. |
| `route` | Required | `RouteInfo` | Descriptor metadata for the matched compiled route. |

**Related APIs:** [`HttpRouter`](#httprouter) · [`RouteInfo`](#routeinfo) · [`RouteParameters`](#routeparameters)

### `RouteMetadata`

- **Import:** `import type { RouteMetadata } from "@rovixjs-internal/router";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Readonly arbitrary key-value metadata record attached to registered routes.
- **Behavior & Lifecycle:** Shallow-cloned and frozen onto RouteInfo.metadata during route registration.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface RouteMetadata {
    readonly [key: string]: unknown;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `[index]` | Index | `[key: string]: unknown` | Arbitrary structured metadata attributes attached at route registration time. |

**Related APIs:** [`RouteInfo`](#routeinfo) · [`RouteRegistrationOptions`](#routeregistrationoptions)

### `RouteMethodNotAllowedHandler`

- **Import:** `import type { RouteMethodNotAllowedHandler } from "@rovixjs-internal/router";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Custom 405 handler type receiving HandlerContext and sorted allowedMethods.
- **Behavior & Lifecycle:** Wrapped by global router middleware when configured on RouterOptions.methodNotAllowed.
- **Returns:** HttpResponse | Promise<HttpResponse>.
- **Errors & Edge Cases:** None (compile-time TypeScript type).

```ts
export type RouteMethodNotAllowedHandler<TRequest extends HttpRequest = HttpRequest> = (context: HandlerContext<TRequest>, allowedMethods: readonly string[]) => HttpResponse | Promise<HttpResponse>;
```

**Related APIs:** [`RouterOptions`](#routeroptions) · [`createRouter`](#createrouter)

### `RouteMiddleware`

- **Import:** `import type { RouteMiddleware } from "@rovixjs-internal/router";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Type alias specializing HttpMiddleware for HandlerContext<TRequest, TParams>.
- **Behavior & Lifecycle:** Used in router.use(), group middleware, route middleware, and controller middleware.
- **Errors & Edge Cases:** None (compile-time TypeScript type).

```ts
export type RouteMiddleware<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> = HttpMiddleware<HandlerContext<TRequest, TParams>>;
```

**Related APIs:** [`HttpMiddleware`](#httpmiddleware) · [`HandlerContext`](#handlercontext) · [`RouteRegistry`](#routeregistry)

### `RouteParameters`

- **Import:** `import type { RouteParameters } from "@rovixjs-internal/router";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Readonly dictionary type mapping route parameter names to RouteParameterValue.
- **Behavior & Lifecycle:** Created at runtime as a frozen null-prototype object by createParameters.
- **Errors & Edge Cases:** None (compile-time TypeScript type).

```ts
export type RouteParameters = Readonly<Record<string, RouteParameterValue>>;
```

**Related APIs:** [`RouteParameterValue`](#routeparametervalue) · [`ExtractRouteParams`](#extractrouteparams) · [`RouteMatch`](#routematch)

### `RouteParameterValue`

- **Import:** `import type { RouteParameterValue } from "@rovixjs-internal/router";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Type alias representing an extracted route parameter value: string | undefined.
- **Behavior & Lifecycle:** Used as the value type in RouteParameters.
- **Errors & Edge Cases:** None (compile-time TypeScript type).

```ts
export type RouteParameterValue = string | undefined;
```

**Related APIs:** [`RouteParameters`](#routeparameters) · [`ExtractRouteParams`](#extractrouteparams)

### `RouteRegistrationOptions`

- **Import:** `import type { RouteRegistrationOptions } from "@rovixjs-internal/router";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Optional per-route registration configuration specifying custom id, metadata, and route-level middleware.
- **Behavior & Lifecycle:** If id is omitted, defaults to '<SORTED_METHODS.join("|")> <normalizedPath>'.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface RouteRegistrationOptions<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> {
    readonly id?: string | undefined;
    readonly metadata?: RouteMetadata | undefined;
    readonly middleware?: readonly RouteMiddleware<TRequest, TParams>[] | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `id` | Optional | `string \| undefined` | Optional unique identifier overriding generated route IDs. |
| `metadata` | Optional | `RouteMetadata \| undefined` | Static route metadata surfaced via ctx.metadata and ctx.route?.metadata. |
| `middleware` | Optional | `readonly RouteMiddleware<TRequest, TParams>[] \| undefined` | Ordered route-specific middleware chain executed before the route handler. |

**Related APIs:** [`RouteRegistry`](#routeregistry) · [`RouteMetadata`](#routemetadata) · [`RouteMiddleware`](#routemiddleware)

### `RouteRegistry`

- **Import:** `import type { RouteRegistry } from "@rovixjs-internal/router";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Mutable registration interface passed to the createRouter configure callback for declaring middleware, routes, groups, and controllers.
- **Behavior & Lifecycle:** Becomes closed as soon as createRouter's configure callback finishes; subsequent calls throw RouteDefinitionError.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface RouteRegistry<TRequest extends HttpRequest = HttpRequest> {
    all<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;
    all<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;
    controller(controller: ControllerDefinition<TRequest> | ClassConstructor | object | ((routes: RouteRegistry<TRequest>) => void), options?: ControllerOptions<TRequest>): void;
    delete<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;
    delete<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;
    get<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;
    get<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;
    group(prefix: string, configure: RouteConfigure<TRequest>): void;
    group(prefix: string, options: RouteGroupOptions<TRequest>, configure: RouteConfigure<TRequest>): void;
    head<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;
    head<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;
    on<TPath extends string = string>(methods: string | readonly string[], path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;
    on<TPath extends string = string>(methods: string | readonly string[], path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;
    options<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;
    options<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;
    patch<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;
    patch<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;
    post<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;
    post<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;
    put<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;
    put<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>): void;
    registerController(controller: ControllerDefinition<TRequest> | ClassConstructor | object | ((routes: RouteRegistry<TRequest>) => void), options?: ControllerOptions<TRequest>): void;
    use(...middleware: readonly (RouteMiddleware<TRequest> | HttpMiddleware<RouteContext<TRequest>>)[]): void;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `all` | Required | `<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void` | Registers a handler matching every standard HTTP method on the given path pattern. |
| `all` | Required | `<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void` | Registers a handler matching every standard HTTP method on the given path pattern. |
| `controller` | Required | `(controller: ControllerDefinition<TRequest> \| ClassConstructor \| object \| ((routes: RouteRegistry<TRequest>) => void), options?: ControllerOptions<TRequest>) => void` | Mounts a class controller definition or route callback with shared prefix and middleware. |
| `delete` | Required | `<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void` | Registers an HTTP DELETE route handler with optional per-route middleware and metadata. |
| `delete` | Required | `<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void` | Registers an HTTP DELETE route handler with optional per-route middleware and metadata. |
| `get` | Required | `<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void` | Registers an HTTP GET route handler with optional per-route middleware and metadata. |
| `get` | Required | `<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void` | Registers an HTTP GET route handler with optional per-route middleware and metadata. |
| `group` | Required | `(prefix: string, configure: RouteConfigure<TRequest>) => void` | Creates a nested route prefix scope sharing common route middleware. |
| `group` | Required | `(prefix: string, options: RouteGroupOptions<TRequest>, configure: RouteConfigure<TRequest>) => void` | Creates a nested route prefix scope sharing common route middleware. |
| `head` | Required | `<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void` | Registers an HTTP HEAD route handler explicitly. |
| `head` | Required | `<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void` | Registers an HTTP HEAD route handler explicitly. |
| `on` | Required | `<TPath extends string = string>(methods: string \| readonly string[], path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void` | Registers a handler for one or more explicit HTTP method names. |
| `on` | Required | `<TPath extends string = string>(methods: string \| readonly string[], path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void` | Registers a handler for one or more explicit HTTP method names. |
| `options` | Required | `<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void` | Registers an HTTP OPTIONS route handler explicitly. |
| `options` | Required | `<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void` | Registers an HTTP OPTIONS route handler explicitly. |
| `patch` | Required | `<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void` | Registers an HTTP PATCH route handler with optional per-route middleware and metadata. |
| `patch` | Required | `<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void` | Registers an HTTP PATCH route handler with optional per-route middleware and metadata. |
| `post` | Required | `<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void` | Registers an HTTP POST route handler with optional per-route middleware and metadata. |
| `post` | Required | `<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void` | Registers an HTTP POST route handler with optional per-route middleware and metadata. |
| `put` | Required | `<TPath extends string = string>(path: TPath, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void` | Registers an HTTP PUT route handler with optional per-route middleware and metadata. |
| `put` | Required | `<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<TRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<TRequest, ExtractRouteParams<TPath>>) => void` | Registers an HTTP PUT route handler with optional per-route middleware and metadata. |
| `registerController` | Required | `(controller: ControllerDefinition<TRequest> \| ClassConstructor \| object \| ((routes: RouteRegistry<TRequest>) => void), options?: ControllerOptions<TRequest>) => void` | Registers a ControllerDefinition or controller class directly (equivalent to controller()). |
| `use` | Required | `(...middleware: readonly (RouteMiddleware<TRequest> \| HttpMiddleware<RouteContext<TRequest>>)[]) => void` | Attaches one or more middleware functions across all routes registered in this scope. |

**Related APIs:** [`createRouter`](#createrouter) · [`RouteGroupOptions`](#routegroupoptions) · [`RouteRegistrationOptions`](#routeregistrationoptions)

### `RouteRequestTargetError`

- **Import:** `import { RouteRequestTargetError } from "@rovixjs-internal/router";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Router error thrown when an incoming request URL/target contains malformed percent encoding, unsafe paths, fragments, non-HTTP(S) schemes, or credentials.
- **Behavior & Lifecycle:** Sets code to 'ROVIX_ROUTER_REQUEST_TARGET_INVALID'; caught by router.handle() to return 400 Bad Request, but propagates from match() and findAllowedMethods().
- **Returns:** RouteRequestTargetError instance extending RouterError.
- **Errors & Edge Cases:** Thrown during target parsing on unsafe/malformed URLs.

```ts
export declare class RouteRequestTargetError extends RouterError {
    constructor(message: string, cause?: unknown);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Required | `string` | Validation failure description. |
| `cause` | Optional | `unknown` | Optional underlying cause. |

**Related APIs:** [`RouterError`](#routererror) · [`createRouter`](#createrouter)

### `RouterError`

- **Import:** `import { RouterError } from "@rovixjs-internal/router";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Base error class for all router definition, conflict, and request-target parsing errors.
- **Behavior & Lifecycle:** Sets this.name to new.target.name and exposes readonly code.
- **Returns:** RouterError instance extending Error.
- **Errors & Edge Cases:** Base class for router errors.

```ts
export declare class RouterError extends Error {
    readonly code: string;
    constructor(code: string, message: string, cause?: unknown);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `code` | Required | `string` | Stable ROVIX_ROUTER_* error code string. |
| `message` | Required | `string` | Human-readable error message. |
| `cause` | Optional | `unknown` | Optional underlying cause passed to Error options when defined. |

**Members:**

| Member | Kind | Type / Signature | Description |
| --- | --- | --- | --- |
| `code` | readonly property (required) | `string` | Stable ROVIX_ROUTER_* error code string. |

**Related APIs:** [`RouteDefinitionError`](#routedefinitionerror) · [`RouteConflictError`](#routeconflicterror) · [`RouteRequestTargetError`](#routerequesttargeterror)

### `RouterOptions`

- **Import:** `import type { RouterOptions } from "@rovixjs-internal/router";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Configuration options interface for createRouter controlling trailing slashes, autoHead, autoOptions, methodNotAllowed, notFound, container, and logger.
- **Behavior & Lifecycle:** createRouter defaults trailingSlash='ignore' and leaves autoHead/autoOptions/methodNotAllowed disabled unless enabled; createNodeHttpApplication defaults autoHead to true.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface RouterOptions<TRequest extends HttpRequest = HttpRequest> {
    readonly autoHead?: boolean | undefined;
    readonly autoOptions?: boolean | undefined;
    readonly container?: unknown;
    readonly logger?: unknown;
    readonly methodNotAllowed?: boolean | RouteMethodNotAllowedHandler<TRequest> | undefined;
    readonly notFound?: RouteHandler<TRequest> | undefined;
    readonly trailingSlash?: "ignore" | "strict" | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `autoHead` | Optional | `boolean \| undefined` | Automatically responds to HEAD requests using matching GET handlers with empty body (default true). |
| `autoOptions` | Optional | `boolean \| undefined` | Automatically responds to OPTIONS requests with an Allow header when explicit handler is absent. |
| `container` | Optional | `unknown` | Optional DI container instance passed to controller instantiation. |
| `logger` | Optional | `unknown` | Optional logger propagated onto RouteContext.logger. |
| `methodNotAllowed` | Optional | `boolean \| RouteMethodNotAllowedHandler<TRequest> \| undefined` | Enables 405 Method Not Allowed responses (boolean) or supplies a custom 405 handler. |
| `notFound` | Optional | `RouteHandler<TRequest> \| undefined` | Custom fallback handler invoked when no route matches the request pathname. |
| `trailingSlash` | Optional | `"ignore" \| "strict" \| undefined` | Route matching mode: "ignore" normalizes trailing slashes; "strict" treats /a and /a/ as distinct. |

**Related APIs:** [`createRouter`](#createrouter) · [`RouteMethodNotAllowedHandler`](#routemethodnotallowedhandler)

### `STANDARD_HTTP_METHODS`

- **Import:** `import { STANDARD_HTTP_METHODS } from "@rovixjs-internal/router";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Frozen readonly tuple of the 7 standard HTTP methods registered by RouteRegistry.all(): DELETE, GET, HEAD, OPTIONS, PATCH, POST, PUT.
- **Behavior & Lifecycle:** Used internally by RouteRegistryImplementation.all().
- **Errors & Edge Cases:** None.

```ts
export declare const STANDARD_HTTP_METHODS: readonly ["DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT"];
```

**Related APIs:** [`StandardHttpMethod`](#standardhttpmethod) · [`RouteRegistry`](#routeregistry)

### `StandardHttpMethod`

- **Import:** `import type { StandardHttpMethod } from "@rovixjs-internal/router";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** String literal union type derived from STANDARD_HTTP_METHODS.
- **Behavior & Lifecycle:** Equals 'DELETE' | 'GET' | 'HEAD' | 'OPTIONS' | 'PATCH' | 'POST' | 'PUT'.
- **Errors & Edge Cases:** None (compile-time TypeScript type).

```ts
export type StandardHttpMethod = (typeof STANDARD_HTTP_METHODS)[number];
```

**Related APIs:** [`STANDARD_HTTP_METHODS`](#standardhttpmethods)

---

## `@rovixjs-internal/node`

Native Node.js HTTP server adapter and unified createNodeHttpApplication runtime. Total AST-verified exports: **104** (**11** canonical, **93** re-exports).

| Symbol | Kind | Stability | Summary |
| --- | --- | --- | --- |
| [`BadRequestError`](#badrequesterror) | `class` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`bodyParser`](#bodyparser) | `const` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`BodyParserOptions`](#bodyparseroptions) | `interface` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`BodyReaderOptions`](#bodyreaderoptions) | `interface` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`ClassConstructor`](#classconstructor) | `type` | Re-export | Re-exported from `@rovixjs-internal/router`. |
| [`ConflictError`](#conflicterror) | `class` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`ControllerActionDefinition`](#controlleractiondefinition) | `type` | Re-export | Re-exported from `@rovixjs-internal/router`. |
| [`ControllerActionMap`](#controlleractionmap) | `type` | Re-export | Re-exported from `@rovixjs-internal/router`. |
| [`ControllerActionOptions`](#controlleractionoptions) | `interface` | Re-export | Re-exported from `@rovixjs-internal/router`. |
| [`ControllerDefinition`](#controllerdefinition) | `interface` | Re-export | Re-exported from `@rovixjs-internal/router`. |
| [`ControllerOptions`](#controlleroptions) | `interface` | Re-export | Re-exported from `@rovixjs-internal/router`. |
| [`createApplication`](#createapplication) | `const` | Public | Primary developer-facing alias export for createNodeHttpApplication. |
| [`createBodyParserMiddleware`](#createbodyparsermiddleware) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`createHttpErrorHandler`](#createhttperrorhandler) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`CreateHttpErrorHandlerOptions`](#createhttperrorhandleroptions) | `interface` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`createNodeHttpApplication`](#createnodehttpapplication) | `function` | Public | Creates a lifecycle-managed NodeHttpApplication uniting @rovixjs-internal/core, @rovixjs-internal/router, and createNodeHttpServer. |
| [`createNodeHttpServer`](#createnodehttpserver) | `function` | Public | Creates a side-effect-free Node.js HTTP server adapter wrapping node:http Server with deterministic state transitions, error containment, and signal-aware shutdown. |
| [`createRouter`](#createrouter) | `function` | Re-export | Re-exported from `@rovixjs-internal/router`. |
| [`DEFAULT_MAX_BODY_BYTES`](#defaultmaxbodybytes) | `const` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`DEFAULT_MAX_FIELDS`](#defaultmaxfields) | `const` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`DEFAULT_MAX_FIELDS_SIZE`](#defaultmaxfieldssize) | `const` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`DEFAULT_MAX_FILE_SIZE`](#defaultmaxfilesize) | `const` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`DEFAULT_MAX_FILES`](#defaultmaxfiles) | `const` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`DEFAULT_MAX_MULTIPART_BYTES`](#defaultmaxmultipartbytes) | `const` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`defineController`](#definecontroller) | `function` | Re-export | Re-exported from `@rovixjs-internal/router`. |
| [`empty`](#empty) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`emptyResponse`](#emptyresponse) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`ErrorLogEvent`](#errorlogevent) | `interface` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`ExtractParamNames`](#extractparamnames) | `type` | Re-export | Re-exported from `@rovixjs-internal/router`. |
| [`ExtractRouteParams`](#extractrouteparams) | `type` | Re-export | Re-exported from `@rovixjs-internal/router`. |
| [`ForbiddenError`](#forbiddenerror) | `class` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`getCachedBody`](#getcachedbody) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`getStatusTitle`](#getstatustitle) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`HandlerContext`](#handlercontext) | `type` | Re-export | Re-exported from `@rovixjs-internal/router`. |
| [`html`](#html) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`htmlResponse`](#htmlresponse) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`HttpError`](#httperror) | `class` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`HttpErrorOptions`](#httperroroptions) | `interface` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`HttpResponse`](#httpresponse) | `const` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`HttpResponseInit`](#httpresponseinit) | `interface` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`HttpRouter`](#httprouter) | `interface` | Re-export | Re-exported from `@rovixjs-internal/router`. |
| [`InternalServerError`](#internalservererror) | `class` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`isJsonMediaType`](#isjsonmediatype) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`isMultipartMediaType`](#ismultipartmediatype) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`isTextMediaType`](#istextmediatype) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`isUrlEncodedMediaType`](#isurlencodedmediatype) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`json`](#json) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`JsonBodyOptions`](#jsonbodyoptions) | `interface` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`jsonResponse`](#jsonresponse) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`MethodNotAllowedError`](#methodnotallowederror) | `class` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`MultipartBodyOptions`](#multipartbodyoptions) | `interface` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`MultipartData`](#multipartdata) | `interface` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`MultipartFile`](#multipartfile) | `interface` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`MultipartOptions`](#multipartoptions) | `interface` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`NodeHttpApplication`](#nodehttpapplication) | `interface` | Public | Full-stack Node.js application interface extending CoreApplication with server access, compiled router, handle(), listen(), close(), and fluent route/middleware registration. |
| [`NodeHttpApplicationHttpOptions`](#nodehttpapplicationhttpoptions) | `interface` | Public | HTTP server sub-options interface accepted at NodeHttpApplicationOptions.http. |
| [`NodeHttpApplicationOptions`](#nodehttpapplicationoptions) | `interface` | Public | Top-level configuration interface for createNodeHttpApplication / createApplication uniting Core lifecycle, DI/features, routing, body parsing, observability, and Node HTTP server options. |
| [`NodeHttpErrorHandler`](#nodehttperrorhandler) | `type` | Public | Type alias specializing HttpErrorHandler for NodeHttpRequest. |
| [`NodeHttpHandler`](#nodehttphandler) | `type` | Public | Type alias specializing HttpHandler for NodeHttpRequest. |
| [`NodeHttpRequest`](#nodehttprequest) | `interface` | Public | HttpRequest extension for Node.js that exposes the underlying IncomingMessage as raw. |
| [`NodeHttpServerAdapter`](#nodehttpserveradapter) | `interface` | Public | HttpServerAdapter extension for Node.js exposing nativeServer (node:http Server) and listen(override?). |
| [`NodeHttpServerOptions`](#nodehttpserveroptions) | `interface` | Public | Options interface extending HttpServerConfigurationInput for configuring createNodeHttpServer. |
| [`NotFoundError`](#notfounderror) | `class` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`ParseBodyOptions`](#parsebodyoptions) | `interface` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`ParsedMediaType`](#parsedmediatype) | `interface` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`parseMediaType`](#parsemediatype) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`parseMultipartBuffer`](#parsemultipartbuffer) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`parseQueryString`](#parsequerystring) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`parseRequestBody`](#parserequestbody) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`PayloadTooLargeError`](#payloadtoolargeerror) | `class` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`ProblemDetails`](#problemdetails) | `interface` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`readBodyBuffer`](#readbodybuffer) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`readJsonBody`](#readjsonbody) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`readMultipartBody`](#readmultipartbody) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`readTextBody`](#readtextbody) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`readUrlEncodedBody`](#readurlencodedbody) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`redirect`](#redirect) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`redirectResponse`](#redirectresponse) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`registerController`](#registercontroller) | `function` | Re-export | Re-exported from `@rovixjs-internal/router`. |
| [`RequestTimeoutError`](#requesttimeouterror) | `class` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`RouteContext`](#routecontext) | `interface` | Re-export | Re-exported from `@rovixjs-internal/router`. |
| [`RouteGroupOptions`](#routegroupoptions) | `interface` | Re-export | Re-exported from `@rovixjs-internal/router`. |
| [`RouteHandler`](#routehandler) | `type` | Re-export | Re-exported from `@rovixjs-internal/router`. |
| [`RouteInfo`](#routeinfo) | `interface` | Re-export | Re-exported from `@rovixjs-internal/router`. |
| [`RouteMatch`](#routematch) | `interface` | Re-export | Re-exported from `@rovixjs-internal/router`. |
| [`RouteMetadata`](#routemetadata) | `interface` | Re-export | Re-exported from `@rovixjs-internal/router`. |
| [`RouteMiddleware`](#routemiddleware) | `type` | Re-export | Re-exported from `@rovixjs-internal/router`. |
| [`RouteParameters`](#routeparameters) | `type` | Re-export | Re-exported from `@rovixjs-internal/router`. |
| [`RouteParameterValue`](#routeparametervalue) | `type` | Re-export | Re-exported from `@rovixjs-internal/router`. |
| [`RouteRegistrationOptions`](#routeregistrationoptions) | `interface` | Re-export | Re-exported from `@rovixjs-internal/router`. |
| [`RouteRegistry`](#routeregistry) | `interface` | Re-export | Re-exported from `@rovixjs-internal/router`. |
| [`RouterOptions`](#routeroptions) | `interface` | Re-export | Re-exported from `@rovixjs-internal/router`. |
| [`sanitizeFilename`](#sanitizefilename) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`ServiceUnavailableError`](#serviceunavailableerror) | `class` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`setCachedBody`](#setcachedbody) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`text`](#text) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`TextBodyOptions`](#textbodyoptions) | `interface` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`textResponse`](#textresponse) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`TooManyRequestsError`](#toomanyrequestserror) | `class` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`UnauthorizedError`](#unauthorizederror) | `class` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`UnprocessableEntityError`](#unprocessableentityerror) | `class` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`UnsupportedMediaTypeError`](#unsupportedmediatypeerror) | `class` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`UrlEncodedBodyOptions`](#urlencodedbodyoptions) | `interface` | Re-export | Re-exported from `@rovixjs-internal/http`. |
| [`validateMultipartBoundary`](#validatemultipartboundary) | `function` | Re-export | Re-exported from `@rovixjs-internal/http`. |

> [!NOTE] **Re-exports from Upstream Packages (93):** `@rovixjs-internal/node` convenience-exports these symbols directly from their canonical packages above so callers can import from a single entry point without duplicating API definitions here.

### `createApplication`

- **Import:** `import { createApplication } from "@rovixjs-internal/node";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Primary developer-facing alias export for createNodeHttpApplication.
- **Behavior & Lifecycle:** Identical function reference to createNodeHttpApplication.
- **Returns:** Frozen NodeHttpApplication<T>.
- **Errors & Edge Cases:** Identical to createNodeHttpApplication.

```ts
export declare const createApplication: typeof createNodeHttpApplication;
```

**Example:**

```ts
import { createApplication } from "@rovixjs-internal/node";

const app = createApplication({ http: { port: 0 } });
app.get("/ping", (ctx) => ctx.text("pong"));
await app.initialize();
await app.shutdown();
```

**Related APIs:** [`createNodeHttpApplication`](#createnodehttpapplication) · [`NodeHttpApplication`](#nodehttpapplication) · [`NodeHttpApplicationOptions`](#nodehttpapplicationoptions)

### `createNodeHttpApplication`

- **Import:** `import { createNodeHttpApplication } from "@rovixjs-internal/node";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Creates a lifecycle-managed NodeHttpApplication uniting @rovixjs-internal/core, @rovixjs-internal/router, and createNodeHttpServer.
- **Behavior & Lifecycle:** compileAppRouter mounts middleware in order: options.observability -> options.bodyParser (if true/object) -> app.use() -> options.routes & fluent app routes -> Core feature routes. Custom options.handler bypasses router/bodyParser/observability during dispatchHandler (used by server and app.handle()). app.handle(req) invokes dispatchHandler directly without NodeHttpServer's error boundary (errors reject directly instead of becoming RFC 7807 Problem Details). listen(port?, host?) initializes Core (compiling router, calling options.initialize, registering 'http:node-server' resource, calling server.listen) when state === 'created'. app.controller forwards application.container, whereas app.group(prefix, g => g.controller(...)) does not.
- **Returns:** Frozen NodeHttpApplication<T> in Core state 'created'.
- **Errors & Edge Cases:** Fluent registration methods throw LifecycleStateError ('ROVIX_CORE_INVALID_LIFECYCLE_STATE') if state !== 'created'; initialize()/listen() throw ApplicationInitializationError or Core/Router/Http errors; server configuration validated via createNodeHttpServer.

```ts
export declare function createNodeHttpApplication<T = unknown>(options?: NodeHttpApplicationOptions<T>): NodeHttpApplication<T>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `options` | Optional | `NodeHttpApplicationOptions<T>` | Optional NodeHttpApplicationOptions<T> (defaults to {}; configuration defaults to pass-through object; router.autoHead defaults to true; http.handleRequestError defaults to createHttpErrorHandler with NODE_ENV). |

**Example:**

```ts
import { createNodeHttpApplication } from "@rovixjs-internal/node";

const app = createNodeHttpApplication({ http: { port: 0 } });
app.get("/health", (ctx) => ctx.json({ status: "ok" }));
const addr = await app.listen();
console.log(addr.host, addr.port);
await app.shutdown();
```

**Related APIs:** [`createApplication`](#createapplication) · [`NodeHttpApplication`](#nodehttpapplication) · [`NodeHttpApplicationOptions`](#nodehttpapplicationoptions) · [`createNodeHttpServer`](#createnodehttpserver) · [`createRouter`](#createrouter)

### `createNodeHttpServer`

- **Import:** `import { createNodeHttpServer } from "@rovixjs-internal/node";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Creates a side-effect-free Node.js HTTP server adapter wrapping node:http Server with deterministic state transitions, error containment, and signal-aware shutdown.
- **Behavior & Lifecycle:** Socket creation waits until listen(); listen(override?) coalesces concurrent calls and resolves OS-assigned HttpServerAddress. Per-request #serve creates frozen NodeHttpRequest with AbortController wired to request 'aborted' and premature response 'close', executes handler inside try/catch falling back to onError + handleRequestError or 500 text, strips body for HEAD, and validates statusCode in 100..999. close(signal?) stops accepting connections via server.close() and calls closeAllConnections() if signal aborts.
- **Returns:** NodeHttpServerAdapter initially in state 'idle'.
- **Errors & Edge Cases:** Constructor/listen() throw/reject HttpServerConfigurationError on invalid host/port; listen() rejects HttpServerStateError if not idle, or HttpServerStartupError on bind failure; close() rejects HttpServerShutdownError on close failure; invalid statusCode throws HttpResponseError inside #serve (converted to 500 or response.destroy).

```ts
export declare function createNodeHttpServer(options: NodeHttpServerOptions): NodeHttpServerAdapter;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `options` | Required | `NodeHttpServerOptions` | NodeHttpServerOptions specifying handler and optional host (default '127.0.0.1'), port (default 3000), handleRequestError, and onError. |

**Example:**

```ts
import { HttpResponse, createNodeHttpServer } from "@rovixjs-internal/node";

const server = createNodeHttpServer({
  host: "127.0.0.1",
  port: 0,
  handler: (req) => HttpResponse.json({ url: req.url }),
});
const addr = await server.listen();
console.log(addr.port);
await server.close();
```

**Related APIs:** [`NodeHttpServerAdapter`](#nodehttpserveradapter) · [`NodeHttpServerOptions`](#nodehttpserveroptions) · [`HttpResponseError`](#httpresponseerror) · [`HttpServerStartupError`](#httpserverstartuperror) · [`HttpServerShutdownError`](#httpservershutdownerror)

### `NodeHttpApplication`

- **Import:** `import type { NodeHttpApplication } from "@rovixjs-internal/node";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Full-stack Node.js application interface extending CoreApplication with server access, compiled router, handle(), listen(), close(), and fluent route/middleware registration.
- **Behavior & Lifecycle:** Fluent methods (use, all, get, post, put, patch, delete, head, options, on, group, controller, registerController) return this and mutate registration queues only while state === 'created'.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface NodeHttpApplication<T = unknown> extends CoreApplication<T> {
    readonly address: HttpServerAddress | undefined;
    readonly router: HttpRouter<NodeHttpRequest>;
    readonly server: NodeHttpServerAdapter;
    close(signal?: AbortSignal): Promise<void>;
    handle(request: NodeHttpRequest): Promise<HttpResponse>;
    listen(port?: number, host?: string): Promise<HttpServerAddress>;
    use(...middleware: readonly (RouteMiddleware<NodeHttpRequest> | HttpMiddleware<RouteContext<NodeHttpRequest>>)[]): this;
    all<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;
    all<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;
    controller(controller: ControllerDefinition<NodeHttpRequest> | ClassConstructor | object | ((routes: RouteRegistry<NodeHttpRequest>) => void), options?: ControllerOptions<NodeHttpRequest>): this;
    delete<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;
    delete<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;
    get<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;
    get<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;
    group(prefix: string, configure: (routes: RouteRegistry<NodeHttpRequest>) => void): this;
    group(prefix: string, options: RouteGroupOptions<NodeHttpRequest>, configure: (routes: RouteRegistry<NodeHttpRequest>) => void): this;
    head<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;
    head<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;
    on<TPath extends string = string>(methods: string | readonly string[], path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;
    on<TPath extends string = string>(methods: string | readonly string[], path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;
    options<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;
    options<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;
    patch<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;
    patch<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;
    post<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;
    post<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;
    put<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;
    put<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>): this;
    registerController(controller: ControllerDefinition<NodeHttpRequest> | ClassConstructor | object | ((routes: RouteRegistry<NodeHttpRequest>) => void), options?: ControllerOptions<NodeHttpRequest>): this;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `address` | Required | `HttpServerAddress \| undefined` | Current bound HttpServerAddress once listening, or undefined before listen()/initialize(). |
| `router` | Required | `HttpRouter<NodeHttpRequest>` | Underlying compiled HttpRouter instance used for route dispatch and testing. |
| `server` | Required | `NodeHttpServerAdapter` | Managed NodeHttpServerAdapter wrapping Node's native http.Server. |
| `close` | Required | `(signal?: AbortSignal) => Promise<void>` | Gracefully drains connections and disposes Core lifecycle resources. |
| `handle` | Required | `(request: NodeHttpRequest) => Promise<HttpResponse>` | Executes an in-memory NodeHttpRequest through middleware and router without opening TCP sockets. |
| `listen` | Required | `(port?: number, host?: string) => Promise<HttpServerAddress>` | Initializes the Core application, binds Node HTTP server on (port, host), and resolves address. |
| `use` | Required | `(...middleware: readonly (RouteMiddleware<NodeHttpRequest> \| HttpMiddleware<RouteContext<NodeHttpRequest>>)[]) => this` | Attaches one or more middleware functions across all routes registered in this scope. |
| `all` | Required | `<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this` | Registers a handler matching every standard HTTP method on the given path pattern. |
| `all` | Required | `<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this` | Registers a handler matching every standard HTTP method on the given path pattern. |
| `controller` | Required | `(controller: ControllerDefinition<NodeHttpRequest> \| ClassConstructor \| object \| ((routes: RouteRegistry<NodeHttpRequest>) => void), options?: ControllerOptions<NodeHttpRequest>) => this` | Mounts a class controller definition or route callback with shared prefix and middleware. |
| `delete` | Required | `<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this` | Registers an HTTP DELETE route handler with optional per-route middleware and metadata. |
| `delete` | Required | `<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this` | Registers an HTTP DELETE route handler with optional per-route middleware and metadata. |
| `get` | Required | `<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this` | Registers an HTTP GET route handler with optional per-route middleware and metadata. |
| `get` | Required | `<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this` | Registers an HTTP GET route handler with optional per-route middleware and metadata. |
| `group` | Required | `(prefix: string, configure: (routes: RouteRegistry<NodeHttpRequest>) => void) => this` | Creates a nested route prefix scope sharing common route middleware. |
| `group` | Required | `(prefix: string, options: RouteGroupOptions<NodeHttpRequest>, configure: (routes: RouteRegistry<NodeHttpRequest>) => void) => this` | Creates a nested route prefix scope sharing common route middleware. |
| `head` | Required | `<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this` | Registers an HTTP HEAD route handler explicitly. |
| `head` | Required | `<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this` | Registers an HTTP HEAD route handler explicitly. |
| `on` | Required | `<TPath extends string = string>(methods: string \| readonly string[], path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this` | Registers a handler for one or more explicit HTTP method names. |
| `on` | Required | `<TPath extends string = string>(methods: string \| readonly string[], path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this` | Registers a handler for one or more explicit HTTP method names. |
| `options` | Required | `<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this` | Registers an HTTP OPTIONS route handler explicitly. |
| `options` | Required | `<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this` | Registers an HTTP OPTIONS route handler explicitly. |
| `patch` | Required | `<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this` | Registers an HTTP PATCH route handler with optional per-route middleware and metadata. |
| `patch` | Required | `<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this` | Registers an HTTP PATCH route handler with optional per-route middleware and metadata. |
| `post` | Required | `<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this` | Registers an HTTP POST route handler with optional per-route middleware and metadata. |
| `post` | Required | `<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this` | Registers an HTTP POST route handler with optional per-route middleware and metadata. |
| `put` | Required | `<TPath extends string = string>(path: TPath, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this` | Registers an HTTP PUT route handler with optional per-route middleware and metadata. |
| `put` | Required | `<TPath extends string = string>(path: TPath, options: RouteRegistrationOptions<NodeHttpRequest, ExtractRouteParams<TPath>>, handler: RouteHandler<NodeHttpRequest, ExtractRouteParams<TPath>>) => this` | Registers an HTTP PUT route handler with optional per-route middleware and metadata. |
| `registerController` | Required | `(controller: ControllerDefinition<NodeHttpRequest> \| ClassConstructor \| object \| ((routes: RouteRegistry<NodeHttpRequest>) => void), options?: ControllerOptions<NodeHttpRequest>) => this` | Registers a ControllerDefinition or controller class directly (equivalent to controller()). |

**Related APIs:** [`createNodeHttpApplication`](#createnodehttpapplication) · [`createApplication`](#createapplication) · [`NodeHttpServerAdapter`](#nodehttpserveradapter)

### `NodeHttpApplicationHttpOptions`

- **Import:** `import type { NodeHttpApplicationHttpOptions } from "@rovixjs-internal/node";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** HTTP server sub-options interface accepted at NodeHttpApplicationOptions.http.
- **Behavior & Lifecycle:** Configures host, port, handleRequestError (defaults to createHttpErrorHandler), and onError.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface NodeHttpApplicationHttpOptions extends HttpServerConfigurationInput {
    readonly handleRequestError?: NodeHttpErrorHandler | undefined;
    readonly onError?: ((cause: unknown) => void) | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `handleRequestError` | Optional | `NodeHttpErrorHandler \| undefined` | Custom RFC 7807 HTTP error handler created with createHttpErrorHandler. |
| `onError` | Optional | `((cause: unknown) => void) \| undefined` | Low-level fallback error callback invoked if request error formatting itself throws. |

**Related APIs:** [`NodeHttpApplicationOptions`](#nodehttpapplicationoptions) · [`NodeHttpServerOptions`](#nodehttpserveroptions)

### `NodeHttpApplicationOptions`

- **Import:** `import type { NodeHttpApplicationOptions } from "@rovixjs-internal/node";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Top-level configuration interface for createNodeHttpApplication / createApplication uniting Core lifecycle, DI/features, routing, body parsing, observability, and Node HTTP server options.
- **Behavior & Lifecycle:** All fields optional; providing handler bypasses internal router compilation during request dispatch; observability expects an HttpMiddleware function (not a boolean); bodyParser accepts boolean or BodyParserOptions.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface NodeHttpApplicationOptions<T = unknown> {
    readonly bodyParser?: boolean | BodyParserOptions | undefined;
    readonly configuration?: ConfigurationDefinition<T> | undefined;
    readonly features?: readonly FeatureDefinition[] | undefined;
    readonly handler?: NodeHttpHandler | undefined;
    readonly http?: NodeHttpApplicationHttpOptions | undefined;
    readonly initialize?: ((context: ApplicationInitializationContext<T>) => Promise<void> | void) | undefined;
    readonly logger?: CoreLogger | undefined;
    readonly observability?: HttpMiddleware<RouteContext<NodeHttpRequest>> | undefined;
    readonly overrides?: readonly ApplicationOverride[] | undefined;
    readonly providers?: readonly (ClassConstructor | ProviderDefinition)[] | undefined;
    readonly rollbackTimeoutMs?: number | undefined;
    readonly router?: RouterOptions<NodeHttpRequest> | undefined;
    readonly routes?: ((routes: RouteRegistry<NodeHttpRequest>) => void) | undefined;
    readonly shutdownTimeoutMs?: number | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `bodyParser` | Optional | `boolean \| BodyParserOptions \| undefined` | Enables automatic pre-parsing middleware globally (boolean or BodyParserOptions). |
| `configuration` | Optional | `ConfigurationDefinition<T> \| undefined` | Optional startup ConfigurationDefinition validated and frozen before sockets open. |
| `features` | Optional | `readonly FeatureDefinition[] \| undefined` | Ordered array of FeatureDefinition modules registered into the DI container and router. |
| `handler` | Optional | `NodeHttpHandler \| undefined` | Optional custom low-level NodeHttpHandler replacing built-in router dispatch. |
| `http` | Optional | `NodeHttpApplicationHttpOptions \| undefined` | Error handling options applied to incoming Node HTTP requests. |
| `initialize` | Optional | `((context: ApplicationInitializationContext<T>) => Promise<void> \| void) \| undefined` | Async/sync hook running during initialize() with container access and resource registration. |
| `logger` | Optional | `CoreLogger \| undefined` | CoreLogger instance reporting container, feature, and lifecycle events. |
| `observability` | Optional | `HttpMiddleware<RouteContext<NodeHttpRequest>> \| undefined` | Telemetry middleware mounted around requests (e.g. observability(manager)). |
| `overrides` | Optional | `readonly ApplicationOverride[] \| undefined` | Test or runtime ApplicationOverride entries replacing tokens or disabling features. |
| `providers` | Optional | `readonly (ClassConstructor \| ProviderDefinition)[] \| undefined` | Top-level class constructors or ProviderDefinition items registered into DI. |
| `rollbackTimeoutMs` | Optional | `number \| undefined` | Maximum milliseconds awaited during startup failure rollback (default 10_000). |
| `router` | Optional | `RouterOptions<NodeHttpRequest> \| undefined` | RouterOptions forwarded to createRouter() when constructing built-in router dispatch. |
| `routes` | Optional | `((routes: RouteRegistry<NodeHttpRequest>) => void) \| undefined` | Callback registering top-level routes cleanly at application creation time. |
| `shutdownTimeoutMs` | Optional | `number \| undefined` | Maximum milliseconds awaited during graceful shutdown disposal (default 10_000). |

**Related APIs:** [`createNodeHttpApplication`](#createnodehttpapplication) · [`createApplication`](#createapplication) · [`NodeHttpApplication`](#nodehttpapplication)

### `NodeHttpErrorHandler`

- **Import:** `import type { NodeHttpErrorHandler } from "@rovixjs-internal/node";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Type alias specializing HttpErrorHandler for NodeHttpRequest.
- **Behavior & Lifecycle:** Accepted as handleRequestError in NodeHttpServerOptions and NodeHttpApplicationHttpOptions.
- **Errors & Edge Cases:** None (compile-time TypeScript type).

```ts
export type NodeHttpErrorHandler = HttpErrorHandler<NodeHttpRequest>;
```

**Related APIs:** [`HttpErrorHandler`](#httperrorhandler) · [`NodeHttpRequest`](#nodehttprequest) · [`createHttpErrorHandler`](#createhttperrorhandler)

### `NodeHttpHandler`

- **Import:** `import type { NodeHttpHandler } from "@rovixjs-internal/node";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Type alias specializing HttpHandler for NodeHttpRequest.
- **Behavior & Lifecycle:** Accepted as NodeHttpServerOptions.handler and NodeHttpApplicationOptions.handler.
- **Errors & Edge Cases:** None (compile-time TypeScript type).

```ts
export type NodeHttpHandler = HttpHandler<NodeHttpRequest>;
```

**Related APIs:** [`HttpHandler`](#httphandler) · [`NodeHttpRequest`](#nodehttprequest) · [`NodeHttpServerOptions`](#nodehttpserveroptions)

### `NodeHttpRequest`

- **Import:** `import type { NodeHttpRequest } from "@rovixjs-internal/node";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** HttpRequest extension for Node.js that exposes the underlying IncomingMessage as raw.
- **Behavior & Lifecycle:** Constructed as a frozen object per incoming request inside NodeHttpServerImplementation.#serve.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface NodeHttpRequest extends HttpRequest {
    readonly raw: IncomingMessage;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `raw` | Required | `IncomingMessage` | Native Node.js http.IncomingMessage stream backing this request. |

**Related APIs:** [`HttpRequest`](#httprequest) · [`NodeHttpHandler`](#nodehttphandler) · [`createNodeHttpServer`](#createnodehttpserver)

### `NodeHttpServerAdapter`

- **Import:** `import type { NodeHttpServerAdapter } from "@rovixjs-internal/node";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** HttpServerAdapter extension for Node.js exposing nativeServer (node:http Server) and listen(override?).
- **Behavior & Lifecycle:** Returned by createNodeHttpServer and exposed at app.server.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface NodeHttpServerAdapter extends HttpServerAdapter {
    readonly nativeServer: Server;
    listen(override?: HttpServerConfigurationInput): Promise<HttpServerAddress>;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `nativeServer` | Required | `Server` | Underlying Node.js http.Server instance created for this adapter. |
| `listen` | Required | `(override?: HttpServerConfigurationInput) => Promise<HttpServerAddress>` | Starts the Node HTTP server with optional host/port overrides and resolves bound HttpServerAddress. |

**Related APIs:** [`HttpServerAdapter`](#httpserveradapter) · [`createNodeHttpServer`](#createnodehttpserver) · [`NodeHttpApplication`](#nodehttpapplication)

### `NodeHttpServerOptions`

- **Import:** `import type { NodeHttpServerOptions } from "@rovixjs-internal/node";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Options interface extending HttpServerConfigurationInput for configuring createNodeHttpServer.
- **Behavior & Lifecycle:** Requires handler; optionally sets host, port, handleRequestError, and onError diagnostic hook.
- **Errors & Edge Cases:** None (compile-time TypeScript interface).

```ts
export interface NodeHttpServerOptions extends HttpServerConfigurationInput {
    readonly handleRequestError?: NodeHttpErrorHandler | undefined;
    readonly handler: NodeHttpHandler;
    readonly onError?: ((cause: unknown) => void) | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `handleRequestError` | Optional | `NodeHttpErrorHandler \| undefined` | Structured error handler translating uncaught request errors into HttpResponse payloads. |
| `handler` | Required | `NodeHttpHandler` | Required NodeHttpHandler processing each normalized NodeHttpRequest. |
| `onError` | Optional | `((cause: unknown) => void) \| undefined` | Transport-level fallback error observer invoked on unexpected socket or serialization errors. |

**Related APIs:** [`createNodeHttpServer`](#createnodehttpserver) · [`NodeHttpHandler`](#nodehttphandler) · [`NodeHttpErrorHandler`](#nodehttperrorhandler)
