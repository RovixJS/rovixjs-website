# API Reference — HTTP, Router & Node Adapter

- **Section:** 15 — API Reference
- **Verified Scope:** `@rovixjs-internal/*` `0.0.0` (Private pre-release) · **AST Exports:** 265
- **Companion Guide:** [HTTP & Routing](../http-routing/HTTP_AND_ROUTING.md) · [All Packages Portal](./API_REFERENCE.md)

Complete AST-verified API reference for @rovixjs-internal/http, @rovixjs-internal/router, and @rovixjs-internal/node: RFC 7807 error boundaries, body/multipart parsing, radix router, controllers, and Node HTTP runtime.

---

## Packages Covered

| Package | AST Exports | Status | Role |
| --- | ---: | --- | --- |
| `@rovixjs-internal/http` | 92 | Implemented | HTTP request/response primitives, RFC 7807 Problem Details errors, middleware composer, and multipart/JSON/urlencoded parsers. |
| `@rovixjs-internal/router` | 69 | Implemented | Radix-trie HTTP router, controller registration, route groups, parameters, and RouteContext helpers. |
| `@rovixjs-internal/node` | 104 | Implemented | Native Node.js HTTP server adapter and unified createNodeHttpApplication runtime. |

---

## `@rovixjs-internal/http`

HTTP request/response primitives, RFC 7807 Problem Details errors, middleware composer, and multipart/JSON/urlencoded parsers. Total AST-verified exports: **92**.

| Symbol | Kind | Summary |
| --- | --- | --- |
| `BadRequestError` | `class` | Exported class from `@rovixjs-internal/http`. |
| `bodyParser` | `const` | Exported const from `@rovixjs-internal/http`. |
| `BodyParserOptions` | `interface` | Exported interface from `@rovixjs-internal/http`. |
| `BodyReaderOptions` | `interface` | Exported interface from `@rovixjs-internal/http`. |
| `ComposedMiddleware` | `type` | Exported type from `@rovixjs-internal/http`. |
| `composeMiddleware` | `function` | Exported function from `@rovixjs-internal/http`. |
| `ConflictError` | `class` | Exported class from `@rovixjs-internal/http`. |
| `createBodyParserMiddleware` | `function` | Exported function from `@rovixjs-internal/http`. |
| `createHttpErrorHandler` | `function` | Exported function from `@rovixjs-internal/http`. |
| `CreateHttpErrorHandlerOptions` | `interface` | Exported interface from `@rovixjs-internal/http`. |
| `DEFAULT_MAX_BODY_BYTES` | `const` | Exported const from `@rovixjs-internal/http`. |
| `DEFAULT_MAX_FIELDS` | `const` | Exported const from `@rovixjs-internal/http`. |
| `DEFAULT_MAX_FIELDS_SIZE` | `const` | Exported const from `@rovixjs-internal/http`. |
| `DEFAULT_MAX_FILE_SIZE` | `const` | Exported const from `@rovixjs-internal/http`. |
| `DEFAULT_MAX_FILES` | `const` | Exported const from `@rovixjs-internal/http`. |
| `DEFAULT_MAX_MULTIPART_BYTES` | `const` | Exported const from `@rovixjs-internal/http`. |
| `defaultHttpServerConfiguration` | `const` | Exported const from `@rovixjs-internal/http`. |
| `empty` | `function` | Exported function from `@rovixjs-internal/http`. |
| `emptyResponse` | `function` | Exported function from `@rovixjs-internal/http`. |
| `ErrorLogEvent` | `interface` | Exported interface from `@rovixjs-internal/http`. |
| `ForbiddenError` | `class` | Exported class from `@rovixjs-internal/http`. |
| `getCachedBody` | `function` | Exported function from `@rovixjs-internal/http`. |
| `getStatusTitle` | `function` | Exported function from `@rovixjs-internal/http`. |
| `html` | `function` | Exported function from `@rovixjs-internal/http`. |
| `htmlResponse` | `function` | Exported function from `@rovixjs-internal/http`. |
| `HttpAdapterError` | `class` | Exported class from `@rovixjs-internal/http`. |
| `HttpError` | `class` | Exported class from `@rovixjs-internal/http`. |
| `HttpErrorHandler` | `type` | Exported type from `@rovixjs-internal/http`. |
| `HttpErrorOptions` | `interface` | Exported interface from `@rovixjs-internal/http`. |
| `HttpHandler` | `type` | Exported type from `@rovixjs-internal/http`. |
| `HttpMiddleware` | `type` | Exported type from `@rovixjs-internal/http`. |
| `HttpRequest` | `interface` | Exported interface from `@rovixjs-internal/http`. |
| `HttpRequestHeaderValue` | `type` | Exported type from `@rovixjs-internal/http`. |
| `HttpResponse` | `const` | Exported const from `@rovixjs-internal/http`. |
| `HttpResponseError` | `class` | Exported class from `@rovixjs-internal/http`. |
| `HttpResponseHeaderValue` | `type` | Exported type from `@rovixjs-internal/http`. |
| `HttpResponseInit` | `interface` | Exported interface from `@rovixjs-internal/http`. |
| `HttpServerAdapter` | `interface` | Exported interface from `@rovixjs-internal/http`. |
| `HttpServerAddress` | `interface` | Exported interface from `@rovixjs-internal/http`. |
| `HttpServerConfiguration` | `interface` | Exported interface from `@rovixjs-internal/http`. |
| `HttpServerConfigurationError` | `class` | Exported class from `@rovixjs-internal/http`. |
| `HttpServerConfigurationInput` | `interface` | Exported interface from `@rovixjs-internal/http`. |
| `HttpServerShutdownError` | `class` | Exported class from `@rovixjs-internal/http`. |
| `HttpServerStartupError` | `class` | Exported class from `@rovixjs-internal/http`. |
| `HttpServerState` | `type` | Exported type from `@rovixjs-internal/http`. |
| `HttpServerStateError` | `class` | Exported class from `@rovixjs-internal/http`. |
| `InternalServerError` | `class` | Exported class from `@rovixjs-internal/http`. |
| `isJsonMediaType` | `function` | Exported function from `@rovixjs-internal/http`. |
| `isMultipartMediaType` | `function` | Exported function from `@rovixjs-internal/http`. |
| `isTextMediaType` | `function` | Exported function from `@rovixjs-internal/http`. |
| `isUrlEncodedMediaType` | `function` | Exported function from `@rovixjs-internal/http`. |
| `json` | `function` | Exported function from `@rovixjs-internal/http`. |
| `JsonBodyOptions` | `interface` | Exported interface from `@rovixjs-internal/http`. |
| `jsonResponse` | `function` | Exported function from `@rovixjs-internal/http`. |
| `MethodNotAllowedError` | `class` | Exported class from `@rovixjs-internal/http`. |
| `MiddlewareContinuationError` | `class` | Exported class from `@rovixjs-internal/http`. |
| `MiddlewareContinuationFailure` | `type` | Exported type from `@rovixjs-internal/http`. |
| `MiddlewareNext` | `type` | Exported type from `@rovixjs-internal/http`. |
| `MultipartBodyOptions` | `interface` | Exported interface from `@rovixjs-internal/http`. |
| `MultipartData` | `interface` | Exported interface from `@rovixjs-internal/http`. |
| `MultipartFile` | `interface` | Exported interface from `@rovixjs-internal/http`. |
| `MultipartOptions` | `interface` | Exported interface from `@rovixjs-internal/http`. |
| `NotFoundError` | `class` | Exported class from `@rovixjs-internal/http`. |
| `ParseBodyOptions` | `interface` | Exported interface from `@rovixjs-internal/http`. |
| `ParsedMediaType` | `interface` | Exported interface from `@rovixjs-internal/http`. |
| `parseMediaType` | `function` | Exported function from `@rovixjs-internal/http`. |
| `parseMultipartBuffer` | `function` | Exported function from `@rovixjs-internal/http`. |
| `parseQueryString` | `function` | Exported function from `@rovixjs-internal/http`. |
| `parseRequestBody` | `function` | Exported function from `@rovixjs-internal/http`. |
| `PayloadTooLargeError` | `class` | Exported class from `@rovixjs-internal/http`. |
| `ProblemDetails` | `interface` | Exported interface from `@rovixjs-internal/http`. |
| `readBodyBuffer` | `function` | Exported function from `@rovixjs-internal/http`. |
| `readJsonBody` | `function` | Exported function from `@rovixjs-internal/http`. |
| `readMultipartBody` | `function` | Exported function from `@rovixjs-internal/http`. |
| `readTextBody` | `function` | Exported function from `@rovixjs-internal/http`. |
| `readUrlEncodedBody` | `function` | Exported function from `@rovixjs-internal/http`. |
| `redirect` | `function` | Exported function from `@rovixjs-internal/http`. |
| `redirectResponse` | `function` | Exported function from `@rovixjs-internal/http`. |
| `RequestTimeoutError` | `class` | Exported class from `@rovixjs-internal/http`. |
| `resolveHttpServerConfiguration` | `function` | Exported function from `@rovixjs-internal/http`. |
| `sanitizeFilename` | `function` | Exported function from `@rovixjs-internal/http`. |
| `ServiceUnavailableError` | `class` | Exported class from `@rovixjs-internal/http`. |
| `setCachedBody` | `function` | Exported function from `@rovixjs-internal/http`. |
| `text` | `function` | Exported function from `@rovixjs-internal/http`. |
| `TextBodyOptions` | `interface` | Exported interface from `@rovixjs-internal/http`. |
| `textResponse` | `function` | Exported function from `@rovixjs-internal/http`. |
| `TooManyRequestsError` | `class` | Exported class from `@rovixjs-internal/http`. |
| `UnauthorizedError` | `class` | Exported class from `@rovixjs-internal/http`. |
| `UnprocessableEntityError` | `class` | Exported class from `@rovixjs-internal/http`. |
| `UnsupportedMediaTypeError` | `class` | Exported class from `@rovixjs-internal/http`. |
| `UrlEncodedBodyOptions` | `interface` | Exported interface from `@rovixjs-internal/http`. |
| `validateMultipartBoundary` | `function` | Exported function from `@rovixjs-internal/http`. |

### `BadRequestError`

- **Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class BadRequestError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

### `bodyParser`

- **Package:** `@rovixjs-internal/http` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const bodyParser: typeof createBodyParserMiddleware;
```

### `BodyParserOptions`

- **Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface BodyParserOptions extends ParseBodyOptions {
    readonly limit?: number | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `limit` | Optional | `number \| undefined` |

### `BodyReaderOptions`

- **Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface BodyReaderOptions {
    readonly maxBytes?: number | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `maxBytes` | Optional | `number \| undefined` |

### `ComposedMiddleware`

- **Package:** `@rovixjs-internal/http` · **Kind:** `type` · **Status:** Implemented

```ts
export type ComposedMiddleware<TContext, TResult = HttpResponse> = (context: TContext) => Promise<TResult>;
```

### `composeMiddleware`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function composeMiddleware<TContext, TResult = HttpResponse>(middleware: readonly HttpMiddleware<TContext, TResult>[], terminal: (context: TContext) => Promise<TResult> | TResult): ComposedMiddleware<TContext, TResult>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `middleware` | Required | `readonly HttpMiddleware<TContext, TResult>[]` |
| `terminal` | Required | `(context: TContext) => Promise<TResult> \| TResult` |

### `ConflictError`

- **Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class ConflictError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

### `createBodyParserMiddleware`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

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

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Optional | `BodyParserOptions` |

### `createHttpErrorHandler`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createHttpErrorHandler<TRequest extends HttpRequest = HttpRequest>(options?: CreateHttpErrorHandlerOptions): HttpErrorHandler<TRequest>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Optional | `CreateHttpErrorHandlerOptions` |

### `CreateHttpErrorHandlerOptions`

- **Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `correlationIdHeader` | Optional | `string \| undefined` |
| `defaultErrorMessage` | Optional | `string \| undefined` |
| `defaultHeaders` | Optional | `Readonly<Record<string, HttpResponseHeaderValue>> \| undefined` |
| `environment` | Optional | `"development" \| "production" \| "test" \| undefined` |
| `logger` | Optional | `((event: ErrorLogEvent) => void) \| undefined` |

### `DEFAULT_MAX_BODY_BYTES`

- **Package:** `@rovixjs-internal/http` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const DEFAULT_MAX_BODY_BYTES = 1048576;
```

### `DEFAULT_MAX_FIELDS`

- **Package:** `@rovixjs-internal/http` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const DEFAULT_MAX_FIELDS = 1000;
```

### `DEFAULT_MAX_FIELDS_SIZE`

- **Package:** `@rovixjs-internal/http` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const DEFAULT_MAX_FIELDS_SIZE = 1048576;
```

### `DEFAULT_MAX_FILE_SIZE`

- **Package:** `@rovixjs-internal/http` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const DEFAULT_MAX_FILE_SIZE = 10485760;
```

### `DEFAULT_MAX_FILES`

- **Package:** `@rovixjs-internal/http` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const DEFAULT_MAX_FILES = 10;
```

### `DEFAULT_MAX_MULTIPART_BYTES`

- **Package:** `@rovixjs-internal/http` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const DEFAULT_MAX_MULTIPART_BYTES = 10485760;
```

### `defaultHttpServerConfiguration`

- **Package:** `@rovixjs-internal/http` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const defaultHttpServerConfiguration: HttpServerConfiguration;
```

### `empty`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function emptyResponse(init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `init` | Optional | `HttpResponseInit \| number` |

### `emptyResponse`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function emptyResponse(init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `init` | Optional | `HttpResponseInit \| number` |

### `ErrorLogEvent`

- **Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `correlationId` | Required | `string` |
| `error` | Required | `unknown` |
| `level` | Required | `"error" \| "warn"` |
| `message` | Required | `string` |
| `request` | Required | `HttpRequest` |

### `ForbiddenError`

- **Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class ForbiddenError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

### `getCachedBody`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function getCachedBody(request: HttpRequest): unknown;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `request` | Required | `HttpRequest` |

### `getStatusTitle`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function getStatusTitle(statusCode: number): string;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `statusCode` | Required | `number` |

### `html`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function htmlResponse(data: string, init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `data` | Required | `string` |
| `init` | Optional | `HttpResponseInit \| number` |

### `htmlResponse`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function htmlResponse(data: string, init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `data` | Required | `string` |
| `init` | Optional | `HttpResponseInit \| number` |

### `HttpAdapterError`

- **Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class HttpAdapterError extends Error {
    readonly code: string;
    constructor(code: string, message: string, cause?: unknown);
}
```

### `HttpError`

- **Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented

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

### `HttpErrorHandler`

- **Package:** `@rovixjs-internal/http` · **Kind:** `type` · **Status:** Implemented

```ts
export type HttpErrorHandler<TRequest extends HttpRequest = HttpRequest> = (cause: unknown, request: TRequest) => HttpResponse | Promise<HttpResponse>;
```

### `HttpErrorOptions`

- **Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `cause` | Optional | `unknown` |
| `code` | Optional | `string \| undefined` |
| `expose` | Optional | `boolean \| undefined` |
| `headers` | Optional | `Readonly<Record<string, HttpResponseHeaderValue>> \| undefined` |
| `title` | Optional | `string \| undefined` |

### `HttpHandler`

- **Package:** `@rovixjs-internal/http` · **Kind:** `type` · **Status:** Implemented

```ts
export type HttpHandler<TRequest extends HttpRequest = HttpRequest> = (request: TRequest) => HttpResponse | Promise<HttpResponse>;
```

### `HttpMiddleware`

- **Package:** `@rovixjs-internal/http` · **Kind:** `type` · **Status:** Implemented

```ts
export type HttpMiddleware<TContext, TResult = HttpResponse> = (context: TContext, next: MiddlewareNext<TResult>) => Promise<TResult> | TResult;
```

### `HttpRequest`

- **Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `body` | Required | `AsyncIterable<Uint8Array>` |
| `headers` | Required | `Readonly<Record<string, HttpRequestHeaderValue>>` |
| `method` | Required | `string` |
| `signal` | Required | `AbortSignal` |
| `url` | Required | `string` |

### `HttpRequestHeaderValue`

- **Package:** `@rovixjs-internal/http` · **Kind:** `type` · **Status:** Implemented

```ts
export type HttpRequestHeaderValue = string | readonly string[] | undefined;
```

### `HttpResponse`

- **Package:** `@rovixjs-internal/http` · **Kind:** `const` · **Status:** Implemented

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

### `HttpResponseError`

- **Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class HttpResponseError extends HttpAdapterError {
    constructor(message: string);
}
```

### `HttpResponseHeaderValue`

- **Package:** `@rovixjs-internal/http` · **Kind:** `type` · **Status:** Implemented

```ts
export type HttpResponseHeaderValue = number | string | readonly string[];
```

### `HttpResponseInit`

- **Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface HttpResponseInit {
    readonly headers?: Readonly<Record<string, HttpResponseHeaderValue>> | Record<string, HttpResponseHeaderValue>;
    readonly statusCode?: number;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `headers` | Optional | `Readonly<Record<string, HttpResponseHeaderValue>> \| Record<string, HttpResponseHeaderValue>` |
| `statusCode` | Optional | `number` |

### `HttpServerAdapter`

- **Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `address` | Required | `HttpServerAddress \| undefined` |
| `configuration` | Required | `HttpServerConfiguration` |
| `state` | Required | `HttpServerState` |
| `close` | Required | `Promise<void>` |
| `listen` | Required | `Promise<HttpServerAddress>` |

### `HttpServerAddress`

- **Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface HttpServerAddress {
    readonly family: string;
    readonly host: string;
    readonly port: number;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `family` | Required | `string` |
| `host` | Required | `string` |
| `port` | Required | `number` |

### `HttpServerConfiguration`

- **Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface HttpServerConfiguration {
    readonly host: string;
    readonly port: number;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `host` | Required | `string` |
| `port` | Required | `number` |

### `HttpServerConfigurationError`

- **Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class HttpServerConfigurationError extends HttpAdapterError {
    constructor(option: "host" | "port", message: string);
}
```

### `HttpServerConfigurationInput`

- **Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface HttpServerConfigurationInput {
    readonly host?: string;
    readonly port?: number;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `host` | Optional | `string` |
| `port` | Optional | `number` |

### `HttpServerShutdownError`

- **Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class HttpServerShutdownError extends HttpAdapterError {
    constructor(cause: unknown);
}
```

### `HttpServerStartupError`

- **Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class HttpServerStartupError extends HttpAdapterError {
    constructor(cause: unknown);
}
```

### `HttpServerState`

- **Package:** `@rovixjs-internal/http` · **Kind:** `type` · **Status:** Implemented

```ts
export type HttpServerState = "idle" | "starting" | "listening" | "closing" | "closed" | "failed";
```

### `HttpServerStateError`

- **Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class HttpServerStateError extends HttpAdapterError {
    constructor(operation: string, state: HttpServerState);
}
```

### `InternalServerError`

- **Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class InternalServerError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

### `isJsonMediaType`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function isJsonMediaType(essence: string): boolean;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `essence` | Required | `string` |

### `isMultipartMediaType`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function isMultipartMediaType(essence: string): boolean;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `essence` | Required | `string` |

### `isTextMediaType`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function isTextMediaType(essence: string): boolean;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `essence` | Required | `string` |

### `isUrlEncodedMediaType`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function isUrlEncodedMediaType(essence: string): boolean;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `essence` | Required | `string` |

### `json`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function jsonResponse(data: unknown, init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `data` | Required | `unknown` |
| `init` | Optional | `HttpResponseInit \| number` |

### `JsonBodyOptions`

- **Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface JsonBodyOptions extends BodyReaderOptions {
    readonly allowEmpty?: boolean | undefined;
    readonly strictMediaType?: boolean | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `allowEmpty` | Optional | `boolean \| undefined` |
| `strictMediaType` | Optional | `boolean \| undefined` |

### `jsonResponse`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function jsonResponse(data: unknown, init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `data` | Required | `unknown` |
| `init` | Optional | `HttpResponseInit \| number` |

### `MethodNotAllowedError`

- **Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class MethodNotAllowedError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

### `MiddlewareContinuationError`

- **Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class MiddlewareContinuationError extends Error {
    readonly code: string;
    readonly failure: MiddlewareContinuationFailure;
    constructor(failure: MiddlewareContinuationFailure);
}
```

### `MiddlewareContinuationFailure`

- **Package:** `@rovixjs-internal/http` · **Kind:** `type` · **Status:** Implemented

```ts
export type MiddlewareContinuationFailure = "inactive" | "repeated";
```

### `MiddlewareNext`

- **Package:** `@rovixjs-internal/http` · **Kind:** `type` · **Status:** Implemented

```ts
export type MiddlewareNext<TResult> = () => Promise<TResult>;
```

### `MultipartBodyOptions`

- **Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface MultipartBodyOptions extends BodyReaderOptions, MultipartOptions {
}
```

### `MultipartData`

- **Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface MultipartData {
    readonly fields: Readonly<Record<string, string | readonly string[]>>;
    readonly files: readonly MultipartFile[];
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `fields` | Required | `Readonly<Record<string, string \| readonly string[]>>` |
| `files` | Required | `readonly MultipartFile[]` |

### `MultipartFile`

- **Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `contentType` | Required | `string` |
| `data` | Required | `Buffer` |
| `filename` | Required | `string` |
| `headers` | Required | `Readonly<Record<string, string>>` |
| `name` | Required | `string` |
| `size` | Required | `number` |

### `MultipartOptions`

- **Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `maxFields` | Optional | `number \| undefined` |
| `maxFieldsSize` | Optional | `number \| undefined` |
| `maxFileSize` | Optional | `number \| undefined` |
| `maxFiles` | Optional | `number \| undefined` |
| `maxTotalBytes` | Optional | `number \| undefined` |

### `NotFoundError`

- **Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class NotFoundError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

### `ParseBodyOptions`

- **Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `allowEmpty` | Optional | `boolean \| undefined` |
| `allowMissingContentType` | Optional | `boolean \| undefined` |
| `defaultEncoding` | Optional | `BufferEncoding \| undefined` |
| `maxFields` | Optional | `number \| undefined` |
| `maxFieldsSize` | Optional | `number \| undefined` |
| `maxFileSize` | Optional | `number \| undefined` |
| `maxFiles` | Optional | `number \| undefined` |

### `ParsedMediaType`

- **Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface ParsedMediaType {
    readonly essence: string;
    readonly parameters: Readonly<Record<string, string>>;
    readonly type: string;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `essence` | Required | `string` |
| `parameters` | Required | `Readonly<Record<string, string>>` |
| `type` | Required | `string` |

### `parseMediaType`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function parseMediaType(headerValue: string | undefined): ParsedMediaType | undefined;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `headerValue` | Required | `string \| undefined` |

### `parseMultipartBuffer`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function parseMultipartBuffer(buffer: Buffer, boundary: string, options?: MultipartOptions): MultipartData;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `buffer` | Required | `Buffer` |
| `boundary` | Required | `string` |
| `options` | Optional | `MultipartOptions` |

### `parseQueryString`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function parseQueryString(queryString: string): Readonly<Record<string, string | readonly string[]>>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `queryString` | Required | `string` |

### `parseRequestBody`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function parseRequestBody<T = unknown>(request: HttpRequest, options?: ParseBodyOptions): Promise<T>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `request` | Required | `HttpRequest` |
| `options` | Optional | `ParseBodyOptions` |

### `PayloadTooLargeError`

- **Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class PayloadTooLargeError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

### `ProblemDetails`

- **Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `code` | Optional | `string \| undefined` |
| `correlationId` | Optional | `string \| undefined` |
| `detail` | Optional | `string \| undefined` |
| `diagnostics` | Optional | `Readonly<Record<string, unknown>> \| undefined` |
| `instance` | Optional | `string \| undefined` |
| `invalidParams` | Optional | `readonly unknown[] \| undefined` |
| `stack` | Optional | `string \| undefined` |
| `status` | Required | `number` |
| `title` | Required | `string` |
| `type` | Required | `string` |

### `readBodyBuffer`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function readBodyBuffer(request: HttpRequest, options?: BodyReaderOptions): Promise<Buffer>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `request` | Required | `HttpRequest` |
| `options` | Optional | `BodyReaderOptions` |

### `readJsonBody`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function readJsonBody<T = unknown>(request: HttpRequest, options?: JsonBodyOptions): Promise<T>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `request` | Required | `HttpRequest` |
| `options` | Optional | `JsonBodyOptions` |

### `readMultipartBody`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function readMultipartBody(request: HttpRequest, options?: MultipartBodyOptions): Promise<MultipartData>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `request` | Required | `HttpRequest` |
| `options` | Optional | `MultipartBodyOptions` |

### `readTextBody`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function readTextBody(request: HttpRequest, options?: TextBodyOptions): Promise<string>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `request` | Required | `HttpRequest` |
| `options` | Optional | `TextBodyOptions` |

### `readUrlEncodedBody`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function readUrlEncodedBody<T = Readonly<Record<string, string | readonly string[]>>>(request: HttpRequest, options?: UrlEncodedBodyOptions): Promise<T>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `request` | Required | `HttpRequest` |
| `options` | Optional | `UrlEncodedBodyOptions` |

### `redirect`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function redirectResponse(location: string, init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `location` | Required | `string` |
| `init` | Optional | `HttpResponseInit \| number` |

### `redirectResponse`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function redirectResponse(location: string, init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `location` | Required | `string` |
| `init` | Optional | `HttpResponseInit \| number` |

### `RequestTimeoutError`

- **Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class RequestTimeoutError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

### `resolveHttpServerConfiguration`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function resolveHttpServerConfiguration(input?: HttpServerConfigurationInput): HttpServerConfiguration;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `input` | Optional | `HttpServerConfigurationInput` |

### `sanitizeFilename`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function sanitizeFilename(filename: string): string;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `filename` | Required | `string` |

### `ServiceUnavailableError`

- **Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class ServiceUnavailableError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

### `setCachedBody`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function setCachedBody(request: HttpRequest, body: unknown, type?: string): void;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `request` | Required | `HttpRequest` |
| `body` | Required | `unknown` |
| `type` | Optional | `string` |

### `text`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function textResponse(data: string, init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `data` | Required | `string` |
| `init` | Optional | `HttpResponseInit \| number` |

### `TextBodyOptions`

- **Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface TextBodyOptions extends BodyReaderOptions {
    readonly encoding?: BufferEncoding | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `encoding` | Optional | `BufferEncoding \| undefined` |

### `textResponse`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function textResponse(data: string, init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `data` | Required | `string` |
| `init` | Optional | `HttpResponseInit \| number` |

### `TooManyRequestsError`

- **Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class TooManyRequestsError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

### `UnauthorizedError`

- **Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class UnauthorizedError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

### `UnprocessableEntityError`

- **Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class UnprocessableEntityError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

### `UnsupportedMediaTypeError`

- **Package:** `@rovixjs-internal/http` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class UnsupportedMediaTypeError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

### `UrlEncodedBodyOptions`

- **Package:** `@rovixjs-internal/http` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface UrlEncodedBodyOptions extends BodyReaderOptions {
    readonly maxKeys?: number | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `maxKeys` | Optional | `number \| undefined` |

### `validateMultipartBoundary`

- **Package:** `@rovixjs-internal/http` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function validateMultipartBoundary(boundary: string | undefined): string;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `boundary` | Required | `string \| undefined` |

---

## `@rovixjs-internal/router`

Radix-trie HTTP router, controller registration, route groups, parameters, and RouteContext helpers. Total AST-verified exports: **69**.

| Symbol | Kind | Summary |
| --- | --- | --- |
| `bodyParser` | `const` | Exported const from `@rovixjs-internal/router`. |
| `BodyParserOptions` | `interface` | Exported interface from `@rovixjs-internal/router`. |
| `BodyReaderOptions` | `interface` | Exported interface from `@rovixjs-internal/router`. |
| `ClassConstructor` | `type` | Exported type from `@rovixjs-internal/router`. |
| `CONTROLLER_DEFINITION_BRAND` | `const` | Exported const from `@rovixjs-internal/router`. |
| `ControllerActionDefinition` | `type` | Exported type from `@rovixjs-internal/router`. |
| `ControllerActionMap` | `type` | Exported type from `@rovixjs-internal/router`. |
| `ControllerActionOptions` | `interface` | Exported interface from `@rovixjs-internal/router`. |
| `ControllerDefinition` | `interface` | Exported interface from `@rovixjs-internal/router`. |
| `ControllerOptions` | `interface` | Exported interface from `@rovixjs-internal/router`. |
| `createBodyParserMiddleware` | `function` | Exported function from `@rovixjs-internal/router`. |
| `createRouter` | `function` | Exported function from `@rovixjs-internal/router`. |
| `DEFAULT_MAX_BODY_BYTES` | `const` | Exported const from `@rovixjs-internal/router`. |
| `DEFAULT_MAX_FIELDS` | `const` | Exported const from `@rovixjs-internal/router`. |
| `DEFAULT_MAX_FIELDS_SIZE` | `const` | Exported const from `@rovixjs-internal/router`. |
| `DEFAULT_MAX_FILE_SIZE` | `const` | Exported const from `@rovixjs-internal/router`. |
| `DEFAULT_MAX_FILES` | `const` | Exported const from `@rovixjs-internal/router`. |
| `DEFAULT_MAX_MULTIPART_BYTES` | `const` | Exported const from `@rovixjs-internal/router`. |
| `DefaultHandlerContext` | `class` | Exported class from `@rovixjs-internal/router`. |
| `defineController` | `function` | Exported function from `@rovixjs-internal/router`. |
| `ExtractParamNames` | `type` | Exported type from `@rovixjs-internal/router`. |
| `ExtractRouteParams` | `type` | Exported type from `@rovixjs-internal/router`. |
| `getCachedBody` | `function` | Exported function from `@rovixjs-internal/router`. |
| `HandlerContext` | `type` | Exported type from `@rovixjs-internal/router`. |
| `HttpRouter` | `interface` | Exported interface from `@rovixjs-internal/router`. |
| `isJsonMediaType` | `function` | Exported function from `@rovixjs-internal/router`. |
| `isMultipartMediaType` | `function` | Exported function from `@rovixjs-internal/router`. |
| `isTextMediaType` | `function` | Exported function from `@rovixjs-internal/router`. |
| `isUrlEncodedMediaType` | `function` | Exported function from `@rovixjs-internal/router`. |
| `JsonBodyOptions` | `interface` | Exported interface from `@rovixjs-internal/router`. |
| `MultipartBodyOptions` | `interface` | Exported interface from `@rovixjs-internal/router`. |
| `MultipartData` | `interface` | Exported interface from `@rovixjs-internal/router`. |
| `MultipartFile` | `interface` | Exported interface from `@rovixjs-internal/router`. |
| `MultipartOptions` | `interface` | Exported interface from `@rovixjs-internal/router`. |
| `ParseBodyOptions` | `interface` | Exported interface from `@rovixjs-internal/router`. |
| `ParsedMediaType` | `interface` | Exported interface from `@rovixjs-internal/router`. |
| `parseMediaType` | `function` | Exported function from `@rovixjs-internal/router`. |
| `parseMultipartBuffer` | `function` | Exported function from `@rovixjs-internal/router`. |
| `parseRequestBody` | `function` | Exported function from `@rovixjs-internal/router`. |
| `readBodyBuffer` | `function` | Exported function from `@rovixjs-internal/router`. |
| `readJsonBody` | `function` | Exported function from `@rovixjs-internal/router`. |
| `readMultipartBody` | `function` | Exported function from `@rovixjs-internal/router`. |
| `readTextBody` | `function` | Exported function from `@rovixjs-internal/router`. |
| `readUrlEncodedBody` | `function` | Exported function from `@rovixjs-internal/router`. |
| `registerController` | `function` | Exported function from `@rovixjs-internal/router`. |
| `RouteConflictError` | `class` | Exported class from `@rovixjs-internal/router`. |
| `RouteContext` | `interface` | Exported interface from `@rovixjs-internal/router`. |
| `RouteDefinitionError` | `class` | Exported class from `@rovixjs-internal/router`. |
| `RouteGroupOptions` | `interface` | Exported interface from `@rovixjs-internal/router`. |
| `RouteHandler` | `type` | Exported type from `@rovixjs-internal/router`. |
| `RouteInfo` | `interface` | Exported interface from `@rovixjs-internal/router`. |
| `RouteMatch` | `interface` | Exported interface from `@rovixjs-internal/router`. |
| `RouteMetadata` | `interface` | Exported interface from `@rovixjs-internal/router`. |
| `RouteMethodNotAllowedHandler` | `type` | Exported type from `@rovixjs-internal/router`. |
| `RouteMiddleware` | `type` | Exported type from `@rovixjs-internal/router`. |
| `RouteParameters` | `type` | Exported type from `@rovixjs-internal/router`. |
| `RouteParameterValue` | `type` | Exported type from `@rovixjs-internal/router`. |
| `RouteRegistrationOptions` | `interface` | Exported interface from `@rovixjs-internal/router`. |
| `RouteRegistry` | `interface` | Exported interface from `@rovixjs-internal/router`. |
| `RouteRequestTargetError` | `class` | Exported class from `@rovixjs-internal/router`. |
| `RouterError` | `class` | Exported class from `@rovixjs-internal/router`. |
| `RouterOptions` | `interface` | Exported interface from `@rovixjs-internal/router`. |
| `sanitizeFilename` | `function` | Exported function from `@rovixjs-internal/router`. |
| `setCachedBody` | `function` | Exported function from `@rovixjs-internal/router`. |
| `STANDARD_HTTP_METHODS` | `const` | Exported const from `@rovixjs-internal/router`. |
| `StandardHttpMethod` | `type` | Exported type from `@rovixjs-internal/router`. |
| `TextBodyOptions` | `interface` | Exported interface from `@rovixjs-internal/router`. |
| `UrlEncodedBodyOptions` | `interface` | Exported interface from `@rovixjs-internal/router`. |
| `validateMultipartBoundary` | `function` | Exported function from `@rovixjs-internal/router`. |

### `bodyParser`

- **Package:** `@rovixjs-internal/router` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const bodyParser: typeof createBodyParserMiddleware;
```

### `BodyParserOptions`

- **Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface BodyParserOptions extends ParseBodyOptions {
    readonly limit?: number | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `limit` | Optional | `number \| undefined` |

### `BodyReaderOptions`

- **Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface BodyReaderOptions {
    readonly maxBytes?: number | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `maxBytes` | Optional | `number \| undefined` |

### `ClassConstructor`

- **Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented

```ts
export type ClassConstructor<T = unknown> = new (...args: readonly unknown[]) => T;
```

### `CONTROLLER_DEFINITION_BRAND`

- **Package:** `@rovixjs-internal/router` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const CONTROLLER_DEFINITION_BRAND: unique symbol;
```

### `ControllerActionDefinition`

- **Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented

```ts
export type ControllerActionDefinition<TRequest extends HttpRequest = HttpRequest> = string | RouteHandler<TRequest> | ControllerActionOptions<TRequest>;
```

### `ControllerActionMap`

- **Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented

```ts
export type ControllerActionMap<TRequest extends HttpRequest = HttpRequest> = Readonly<Record<string, ControllerActionDefinition<TRequest>>>;
```

### `ControllerActionOptions`

- **Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `action` | Optional | `string \| undefined` |
| `handler` | Optional | `RouteHandler<TRequest> \| undefined` |
| `id` | Optional | `string \| undefined` |
| `metadata` | Optional | `RouteMetadata \| undefined` |
| `middleware` | Optional | `readonly RouteMiddleware<TRequest>[] \| undefined` |

### `ControllerDefinition`

- **Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `[CONTROLLER_DEFINITION_BRAND]` | Optional | `true \| undefined` |
| `middleware` | Optional | `readonly RouteMiddleware<TRequest>[] \| undefined` |
| `name` | Optional | `string \| undefined` |
| `prefix` | Optional | `string \| undefined` |
| `register` | Required | `void` |

### `ControllerOptions`

- **Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface ControllerOptions<TRequest extends HttpRequest = HttpRequest> {
    readonly container?: unknown;
    readonly middleware?: readonly RouteMiddleware<TRequest>[] | undefined;
    readonly prefix?: string | undefined;
    readonly routes?: ControllerActionMap<TRequest> | ((routes: RouteRegistry<TRequest>) => void) | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `container` | Optional | `unknown` |
| `middleware` | Optional | `readonly RouteMiddleware<TRequest>[] \| undefined` |
| `prefix` | Optional | `string \| undefined` |
| `routes` | Optional | `ControllerActionMap<TRequest> \| ((routes: RouteRegistry<TRequest>) => void) \| undefined` |

### `createBodyParserMiddleware`

- **Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented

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

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Optional | `BodyParserOptions` |

### `createRouter`

- **Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createRouter<TRequest extends HttpRequest = HttpRequest>(configure: RouteConfigure<TRequest>, options?: RouterOptions<TRequest>): HttpRouter<TRequest>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `configure` | Required | `RouteConfigure<TRequest>` |
| `options` | Optional | `RouterOptions<TRequest>` |

### `DEFAULT_MAX_BODY_BYTES`

- **Package:** `@rovixjs-internal/router` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const DEFAULT_MAX_BODY_BYTES = 1048576;
```

### `DEFAULT_MAX_FIELDS`

- **Package:** `@rovixjs-internal/router` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const DEFAULT_MAX_FIELDS = 1000;
```

### `DEFAULT_MAX_FIELDS_SIZE`

- **Package:** `@rovixjs-internal/router` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const DEFAULT_MAX_FIELDS_SIZE = 1048576;
```

### `DEFAULT_MAX_FILE_SIZE`

- **Package:** `@rovixjs-internal/router` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const DEFAULT_MAX_FILE_SIZE = 10485760;
```

### `DEFAULT_MAX_FILES`

- **Package:** `@rovixjs-internal/router` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const DEFAULT_MAX_FILES = 10;
```

### `DEFAULT_MAX_MULTIPART_BYTES`

- **Package:** `@rovixjs-internal/router` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const DEFAULT_MAX_MULTIPART_BYTES = 10485760;
```

### `DefaultHandlerContext`

- **Package:** `@rovixjs-internal/router` · **Kind:** `class` · **Status:** Implemented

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
    // ... additional members declared in .d.ts
}
```

### `defineController`

- **Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented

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

| Parameter | Required | Type |
| --- | --- | --- |
| `definition` | Required | `{     readonly controller?: ClassConstructor \| undefined;     readonly middleware?: readonly RouteMiddleware<TRequest>[] \| undefined;     readonly name?: string \| undefined;     readonly prefix?: string \| undefined;     readonly routes: ControllerActionMap<TRequest> \| ((routes: RouteRegistry<TRequest>) => void); } \| ((routes: RouteRegistry<TRequest>) => void)` |

### `ExtractParamNames`

- **Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented

```ts
export type ExtractParamNames<T extends string> = T extends `${string}:${infer Param}/${infer Rest}` ? Param | ExtractParamNames<`/${Rest}`> : T extends `${string}:${infer Param}` ? Param : T extends `${string}*${infer CatchAll}` ? CatchAll : never;
```

### `ExtractRouteParams`

- **Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented

```ts
export type ExtractRouteParams<TPath extends string> = [ExtractParamNames<TPath>] extends [never] ? RouteParameters : Readonly<{
    [K in ExtractParamNames<TPath>]: RouteParameterValue;
} & Record<string, RouteParameterValue>>;
```

### `getCachedBody`

- **Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function getCachedBody(request: HttpRequest): unknown;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `request` | Required | `HttpRequest` |

### `HandlerContext`

- **Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented

```ts
export type HandlerContext<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> = RouteContext<TRequest, TParams>;
```

### `HttpRouter`

- **Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface HttpRouter<TRequest extends HttpRequest = HttpRequest> {
    readonly findAllowedMethods: (url: string) => readonly string[];
    readonly handle: HttpHandler<TRequest>;
    readonly routes: readonly RouteInfo[];
    match<TParams extends RouteParameters = RouteParameters>(method: string, url: string): RouteMatch<TParams> | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `findAllowedMethods` | Required | `(url: string) => readonly string[]` |
| `handle` | Required | `HttpHandler<TRequest>` |
| `routes` | Required | `readonly RouteInfo[]` |
| `match` | Required | `RouteMatch<TParams> \| undefined` |

### `isJsonMediaType`

- **Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function isJsonMediaType(essence: string): boolean;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `essence` | Required | `string` |

### `isMultipartMediaType`

- **Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function isMultipartMediaType(essence: string): boolean;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `essence` | Required | `string` |

### `isTextMediaType`

- **Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function isTextMediaType(essence: string): boolean;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `essence` | Required | `string` |

### `isUrlEncodedMediaType`

- **Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function isUrlEncodedMediaType(essence: string): boolean;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `essence` | Required | `string` |

### `JsonBodyOptions`

- **Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface JsonBodyOptions extends BodyReaderOptions {
    readonly allowEmpty?: boolean | undefined;
    readonly strictMediaType?: boolean | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `allowEmpty` | Optional | `boolean \| undefined` |
| `strictMediaType` | Optional | `boolean \| undefined` |

### `MultipartBodyOptions`

- **Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface MultipartBodyOptions extends BodyReaderOptions, MultipartOptions {
}
```

### `MultipartData`

- **Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface MultipartData {
    readonly fields: Readonly<Record<string, string | readonly string[]>>;
    readonly files: readonly MultipartFile[];
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `fields` | Required | `Readonly<Record<string, string \| readonly string[]>>` |
| `files` | Required | `readonly MultipartFile[]` |

### `MultipartFile`

- **Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `contentType` | Required | `string` |
| `data` | Required | `Buffer` |
| `filename` | Required | `string` |
| `headers` | Required | `Readonly<Record<string, string>>` |
| `name` | Required | `string` |
| `size` | Required | `number` |

### `MultipartOptions`

- **Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `maxFields` | Optional | `number \| undefined` |
| `maxFieldsSize` | Optional | `number \| undefined` |
| `maxFileSize` | Optional | `number \| undefined` |
| `maxFiles` | Optional | `number \| undefined` |
| `maxTotalBytes` | Optional | `number \| undefined` |

### `ParseBodyOptions`

- **Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `allowEmpty` | Optional | `boolean \| undefined` |
| `allowMissingContentType` | Optional | `boolean \| undefined` |
| `defaultEncoding` | Optional | `BufferEncoding \| undefined` |
| `maxFields` | Optional | `number \| undefined` |
| `maxFieldsSize` | Optional | `number \| undefined` |
| `maxFileSize` | Optional | `number \| undefined` |
| `maxFiles` | Optional | `number \| undefined` |

### `ParsedMediaType`

- **Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface ParsedMediaType {
    readonly essence: string;
    readonly parameters: Readonly<Record<string, string>>;
    readonly type: string;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `essence` | Required | `string` |
| `parameters` | Required | `Readonly<Record<string, string>>` |
| `type` | Required | `string` |

### `parseMediaType`

- **Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function parseMediaType(headerValue: string | undefined): ParsedMediaType | undefined;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `headerValue` | Required | `string \| undefined` |

### `parseMultipartBuffer`

- **Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function parseMultipartBuffer(buffer: Buffer, boundary: string, options?: MultipartOptions): MultipartData;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `buffer` | Required | `Buffer` |
| `boundary` | Required | `string` |
| `options` | Optional | `MultipartOptions` |

### `parseRequestBody`

- **Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function parseRequestBody<T = unknown>(request: HttpRequest, options?: ParseBodyOptions): Promise<T>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `request` | Required | `HttpRequest` |
| `options` | Optional | `ParseBodyOptions` |

### `readBodyBuffer`

- **Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function readBodyBuffer(request: HttpRequest, options?: BodyReaderOptions): Promise<Buffer>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `request` | Required | `HttpRequest` |
| `options` | Optional | `BodyReaderOptions` |

### `readJsonBody`

- **Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function readJsonBody<T = unknown>(request: HttpRequest, options?: JsonBodyOptions): Promise<T>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `request` | Required | `HttpRequest` |
| `options` | Optional | `JsonBodyOptions` |

### `readMultipartBody`

- **Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function readMultipartBody(request: HttpRequest, options?: MultipartBodyOptions): Promise<MultipartData>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `request` | Required | `HttpRequest` |
| `options` | Optional | `MultipartBodyOptions` |

### `readTextBody`

- **Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function readTextBody(request: HttpRequest, options?: TextBodyOptions): Promise<string>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `request` | Required | `HttpRequest` |
| `options` | Optional | `TextBodyOptions` |

### `readUrlEncodedBody`

- **Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function readUrlEncodedBody<T = Readonly<Record<string, string | readonly string[]>>>(request: HttpRequest, options?: UrlEncodedBodyOptions): Promise<T>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `request` | Required | `HttpRequest` |
| `options` | Optional | `UrlEncodedBodyOptions` |

### `registerController`

- **Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function registerController<TRequest extends HttpRequest = HttpRequest>(routes: RouteRegistry<TRequest>, controller: ControllerDefinition<TRequest> | ClassConstructor | object | ((routes: RouteRegistry<TRequest>) => void), options?: ControllerOptions<TRequest>): void;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `routes` | Required | `RouteRegistry<TRequest>` |
| `controller` | Required | `ControllerDefinition<TRequest> \| ClassConstructor \| object \| ((routes: RouteRegistry<TRequest>) => void)` |
| `options` | Optional | `ControllerOptions<TRequest>` |

### `RouteConflictError`

- **Package:** `@rovixjs-internal/router` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class RouteConflictError extends RouterError {
    readonly conflictingRouteId: string;
    readonly method: string;
    readonly routeId: string;
    constructor(method: string, routeId: string, conflictingRouteId: string);
}
```

### `RouteContext`

- **Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented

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
    // ... additional members declared in .d.ts
}
```

### `RouteDefinitionError`

- **Package:** `@rovixjs-internal/router` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class RouteDefinitionError extends RouterError {
    constructor(message: string, cause?: unknown);
}
```

### `RouteGroupOptions`

- **Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface RouteGroupOptions<TRequest extends HttpRequest = HttpRequest> {
    readonly middleware?: readonly RouteMiddleware<TRequest>[] | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `middleware` | Optional | `readonly RouteMiddleware<TRequest>[] \| undefined` |

### `RouteHandler`

- **Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented

```ts
export type RouteHandler<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> = (context: HandlerContext<TRequest, TParams>) => HttpResponse | Promise<HttpResponse>;
```

### `RouteInfo`

- **Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface RouteInfo {
    readonly id: string;
    readonly metadata: RouteMetadata;
    readonly methods: readonly string[];
    readonly path: string;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `id` | Required | `string` |
| `metadata` | Required | `RouteMetadata` |
| `methods` | Required | `readonly string[]` |
| `path` | Required | `string` |

### `RouteMatch`

- **Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface RouteMatch<TParams extends RouteParameters = RouteParameters> {
    readonly params: TParams;
    readonly pathname: string;
    readonly queryString: string;
    readonly route: RouteInfo;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `params` | Required | `TParams` |
| `pathname` | Required | `string` |
| `queryString` | Required | `string` |
| `route` | Required | `RouteInfo` |

### `RouteMetadata`

- **Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface RouteMetadata {
    readonly [key: string]: unknown;
}
```

### `RouteMethodNotAllowedHandler`

- **Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented

```ts
export type RouteMethodNotAllowedHandler<TRequest extends HttpRequest = HttpRequest> = (context: HandlerContext<TRequest>, allowedMethods: readonly string[]) => HttpResponse | Promise<HttpResponse>;
```

### `RouteMiddleware`

- **Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented

```ts
export type RouteMiddleware<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> = HttpMiddleware<HandlerContext<TRequest, TParams>>;
```

### `RouteParameters`

- **Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented

```ts
export type RouteParameters = Readonly<Record<string, RouteParameterValue>>;
```

### `RouteParameterValue`

- **Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented

```ts
export type RouteParameterValue = string | undefined;
```

### `RouteRegistrationOptions`

- **Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface RouteRegistrationOptions<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> {
    readonly id?: string | undefined;
    readonly metadata?: RouteMetadata | undefined;
    readonly middleware?: readonly RouteMiddleware<TRequest, TParams>[] | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `id` | Optional | `string \| undefined` |
| `metadata` | Optional | `RouteMetadata \| undefined` |
| `middleware` | Optional | `readonly RouteMiddleware<TRequest, TParams>[] \| undefined` |

### `RouteRegistry`

- **Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented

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

### `RouteRequestTargetError`

- **Package:** `@rovixjs-internal/router` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class RouteRequestTargetError extends RouterError {
    constructor(message: string, cause?: unknown);
}
```

### `RouterError`

- **Package:** `@rovixjs-internal/router` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class RouterError extends Error {
    readonly code: string;
    constructor(code: string, message: string, cause?: unknown);
}
```

### `RouterOptions`

- **Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `autoHead` | Optional | `boolean \| undefined` |
| `autoOptions` | Optional | `boolean \| undefined` |
| `container` | Optional | `unknown` |
| `logger` | Optional | `unknown` |
| `methodNotAllowed` | Optional | `boolean \| RouteMethodNotAllowedHandler<TRequest> \| undefined` |
| `notFound` | Optional | `RouteHandler<TRequest> \| undefined` |
| `trailingSlash` | Optional | `"ignore" \| "strict" \| undefined` |

### `sanitizeFilename`

- **Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function sanitizeFilename(filename: string): string;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `filename` | Required | `string` |

### `setCachedBody`

- **Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function setCachedBody(request: HttpRequest, body: unknown, type?: string): void;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `request` | Required | `HttpRequest` |
| `body` | Required | `unknown` |
| `type` | Optional | `string` |

### `STANDARD_HTTP_METHODS`

- **Package:** `@rovixjs-internal/router` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const STANDARD_HTTP_METHODS: readonly ["DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT"];
```

### `StandardHttpMethod`

- **Package:** `@rovixjs-internal/router` · **Kind:** `type` · **Status:** Implemented

```ts
export type StandardHttpMethod = (typeof STANDARD_HTTP_METHODS)[number];
```

### `TextBodyOptions`

- **Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface TextBodyOptions extends BodyReaderOptions {
    readonly encoding?: BufferEncoding | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `encoding` | Optional | `BufferEncoding \| undefined` |

### `UrlEncodedBodyOptions`

- **Package:** `@rovixjs-internal/router` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface UrlEncodedBodyOptions extends BodyReaderOptions {
    readonly maxKeys?: number | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `maxKeys` | Optional | `number \| undefined` |

### `validateMultipartBoundary`

- **Package:** `@rovixjs-internal/router` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function validateMultipartBoundary(boundary: string | undefined): string;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `boundary` | Required | `string \| undefined` |

---

## `@rovixjs-internal/node`

Native Node.js HTTP server adapter and unified createNodeHttpApplication runtime. Total AST-verified exports: **104**.

| Symbol | Kind | Summary |
| --- | --- | --- |
| `BadRequestError` | `class` | Exported class from `@rovixjs-internal/node`. |
| `bodyParser` | `const` | Exported const from `@rovixjs-internal/node`. |
| `BodyParserOptions` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `BodyReaderOptions` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `ClassConstructor` | `type` | Exported type from `@rovixjs-internal/node`. |
| `ConflictError` | `class` | Exported class from `@rovixjs-internal/node`. |
| `ControllerActionDefinition` | `type` | Exported type from `@rovixjs-internal/node`. |
| `ControllerActionMap` | `type` | Exported type from `@rovixjs-internal/node`. |
| `ControllerActionOptions` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `ControllerDefinition` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `ControllerOptions` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `createApplication` | `const` | Exported const from `@rovixjs-internal/node`. |
| `createBodyParserMiddleware` | `function` | Exported function from `@rovixjs-internal/node`. |
| `createHttpErrorHandler` | `function` | Exported function from `@rovixjs-internal/node`. |
| `CreateHttpErrorHandlerOptions` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `createNodeHttpApplication` | `function` | Exported function from `@rovixjs-internal/node`. |
| `createNodeHttpServer` | `function` | Exported function from `@rovixjs-internal/node`. |
| `createRouter` | `function` | Exported function from `@rovixjs-internal/node`. |
| `DEFAULT_MAX_BODY_BYTES` | `const` | Exported const from `@rovixjs-internal/node`. |
| `DEFAULT_MAX_FIELDS` | `const` | Exported const from `@rovixjs-internal/node`. |
| `DEFAULT_MAX_FIELDS_SIZE` | `const` | Exported const from `@rovixjs-internal/node`. |
| `DEFAULT_MAX_FILE_SIZE` | `const` | Exported const from `@rovixjs-internal/node`. |
| `DEFAULT_MAX_FILES` | `const` | Exported const from `@rovixjs-internal/node`. |
| `DEFAULT_MAX_MULTIPART_BYTES` | `const` | Exported const from `@rovixjs-internal/node`. |
| `defineController` | `function` | Exported function from `@rovixjs-internal/node`. |
| `empty` | `function` | Exported function from `@rovixjs-internal/node`. |
| `emptyResponse` | `function` | Exported function from `@rovixjs-internal/node`. |
| `ErrorLogEvent` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `ExtractParamNames` | `type` | Exported type from `@rovixjs-internal/node`. |
| `ExtractRouteParams` | `type` | Exported type from `@rovixjs-internal/node`. |
| `ForbiddenError` | `class` | Exported class from `@rovixjs-internal/node`. |
| `getCachedBody` | `function` | Exported function from `@rovixjs-internal/node`. |
| `getStatusTitle` | `function` | Exported function from `@rovixjs-internal/node`. |
| `HandlerContext` | `type` | Exported type from `@rovixjs-internal/node`. |
| `html` | `function` | Exported function from `@rovixjs-internal/node`. |
| `htmlResponse` | `function` | Exported function from `@rovixjs-internal/node`. |
| `HttpError` | `class` | Exported class from `@rovixjs-internal/node`. |
| `HttpErrorOptions` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `HttpResponse` | `const` | Exported const from `@rovixjs-internal/node`. |
| `HttpResponseInit` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `HttpRouter` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `InternalServerError` | `class` | Exported class from `@rovixjs-internal/node`. |
| `isJsonMediaType` | `function` | Exported function from `@rovixjs-internal/node`. |
| `isMultipartMediaType` | `function` | Exported function from `@rovixjs-internal/node`. |
| `isTextMediaType` | `function` | Exported function from `@rovixjs-internal/node`. |
| `isUrlEncodedMediaType` | `function` | Exported function from `@rovixjs-internal/node`. |
| `json` | `function` | Exported function from `@rovixjs-internal/node`. |
| `JsonBodyOptions` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `jsonResponse` | `function` | Exported function from `@rovixjs-internal/node`. |
| `MethodNotAllowedError` | `class` | Exported class from `@rovixjs-internal/node`. |
| `MultipartBodyOptions` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `MultipartData` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `MultipartFile` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `MultipartOptions` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `NodeHttpApplication` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `NodeHttpApplicationHttpOptions` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `NodeHttpApplicationOptions` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `NodeHttpErrorHandler` | `type` | Exported type from `@rovixjs-internal/node`. |
| `NodeHttpHandler` | `type` | Exported type from `@rovixjs-internal/node`. |
| `NodeHttpRequest` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `NodeHttpServerAdapter` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `NodeHttpServerOptions` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `NotFoundError` | `class` | Exported class from `@rovixjs-internal/node`. |
| `ParseBodyOptions` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `ParsedMediaType` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `parseMediaType` | `function` | Exported function from `@rovixjs-internal/node`. |
| `parseMultipartBuffer` | `function` | Exported function from `@rovixjs-internal/node`. |
| `parseQueryString` | `function` | Exported function from `@rovixjs-internal/node`. |
| `parseRequestBody` | `function` | Exported function from `@rovixjs-internal/node`. |
| `PayloadTooLargeError` | `class` | Exported class from `@rovixjs-internal/node`. |
| `ProblemDetails` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `readBodyBuffer` | `function` | Exported function from `@rovixjs-internal/node`. |
| `readJsonBody` | `function` | Exported function from `@rovixjs-internal/node`. |
| `readMultipartBody` | `function` | Exported function from `@rovixjs-internal/node`. |
| `readTextBody` | `function` | Exported function from `@rovixjs-internal/node`. |
| `readUrlEncodedBody` | `function` | Exported function from `@rovixjs-internal/node`. |
| `redirect` | `function` | Exported function from `@rovixjs-internal/node`. |
| `redirectResponse` | `function` | Exported function from `@rovixjs-internal/node`. |
| `registerController` | `function` | Exported function from `@rovixjs-internal/node`. |
| `RequestTimeoutError` | `class` | Exported class from `@rovixjs-internal/node`. |
| `RouteContext` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `RouteGroupOptions` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `RouteHandler` | `type` | Exported type from `@rovixjs-internal/node`. |
| `RouteInfo` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `RouteMatch` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `RouteMetadata` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `RouteMiddleware` | `type` | Exported type from `@rovixjs-internal/node`. |
| `RouteParameters` | `type` | Exported type from `@rovixjs-internal/node`. |
| `RouteParameterValue` | `type` | Exported type from `@rovixjs-internal/node`. |
| `RouteRegistrationOptions` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `RouteRegistry` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `RouterOptions` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `sanitizeFilename` | `function` | Exported function from `@rovixjs-internal/node`. |
| `ServiceUnavailableError` | `class` | Exported class from `@rovixjs-internal/node`. |
| `setCachedBody` | `function` | Exported function from `@rovixjs-internal/node`. |
| `text` | `function` | Exported function from `@rovixjs-internal/node`. |
| `TextBodyOptions` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `textResponse` | `function` | Exported function from `@rovixjs-internal/node`. |
| `TooManyRequestsError` | `class` | Exported class from `@rovixjs-internal/node`. |
| `UnauthorizedError` | `class` | Exported class from `@rovixjs-internal/node`. |
| `UnprocessableEntityError` | `class` | Exported class from `@rovixjs-internal/node`. |
| `UnsupportedMediaTypeError` | `class` | Exported class from `@rovixjs-internal/node`. |
| `UrlEncodedBodyOptions` | `interface` | Exported interface from `@rovixjs-internal/node`. |
| `validateMultipartBoundary` | `function` | Exported function from `@rovixjs-internal/node`. |

### `BadRequestError`

- **Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class BadRequestError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

### `bodyParser`

- **Package:** `@rovixjs-internal/node` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const bodyParser: typeof createBodyParserMiddleware;
```

### `BodyParserOptions`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface BodyParserOptions extends ParseBodyOptions {
    readonly limit?: number | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `limit` | Optional | `number \| undefined` |

### `BodyReaderOptions`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface BodyReaderOptions {
    readonly maxBytes?: number | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `maxBytes` | Optional | `number \| undefined` |

### `ClassConstructor`

- **Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented

```ts
export type ClassConstructor<T = unknown> = new (...args: readonly unknown[]) => T;
```

### `ConflictError`

- **Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class ConflictError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

### `ControllerActionDefinition`

- **Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented

```ts
export type ControllerActionDefinition<TRequest extends HttpRequest = HttpRequest> = string | RouteHandler<TRequest> | ControllerActionOptions<TRequest>;
```

### `ControllerActionMap`

- **Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented

```ts
export type ControllerActionMap<TRequest extends HttpRequest = HttpRequest> = Readonly<Record<string, ControllerActionDefinition<TRequest>>>;
```

### `ControllerActionOptions`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `action` | Optional | `string \| undefined` |
| `handler` | Optional | `RouteHandler<TRequest> \| undefined` |
| `id` | Optional | `string \| undefined` |
| `metadata` | Optional | `RouteMetadata \| undefined` |
| `middleware` | Optional | `readonly RouteMiddleware<TRequest>[] \| undefined` |

### `ControllerDefinition`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `[CONTROLLER_DEFINITION_BRAND]` | Optional | `true \| undefined` |
| `middleware` | Optional | `readonly RouteMiddleware<TRequest>[] \| undefined` |
| `name` | Optional | `string \| undefined` |
| `prefix` | Optional | `string \| undefined` |
| `register` | Required | `void` |

### `ControllerOptions`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface ControllerOptions<TRequest extends HttpRequest = HttpRequest> {
    readonly container?: unknown;
    readonly middleware?: readonly RouteMiddleware<TRequest>[] | undefined;
    readonly prefix?: string | undefined;
    readonly routes?: ControllerActionMap<TRequest> | ((routes: RouteRegistry<TRequest>) => void) | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `container` | Optional | `unknown` |
| `middleware` | Optional | `readonly RouteMiddleware<TRequest>[] \| undefined` |
| `prefix` | Optional | `string \| undefined` |
| `routes` | Optional | `ControllerActionMap<TRequest> \| ((routes: RouteRegistry<TRequest>) => void) \| undefined` |

### `createApplication`

- **Package:** `@rovixjs-internal/node` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const createApplication: typeof createNodeHttpApplication;
```

### `createBodyParserMiddleware`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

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

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Optional | `BodyParserOptions` |

### `createHttpErrorHandler`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createHttpErrorHandler<TRequest extends HttpRequest = HttpRequest>(options?: CreateHttpErrorHandlerOptions): HttpErrorHandler<TRequest>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Optional | `CreateHttpErrorHandlerOptions` |

### `CreateHttpErrorHandlerOptions`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `correlationIdHeader` | Optional | `string \| undefined` |
| `defaultErrorMessage` | Optional | `string \| undefined` |
| `defaultHeaders` | Optional | `Readonly<Record<string, HttpResponseHeaderValue>> \| undefined` |
| `environment` | Optional | `"development" \| "production" \| "test" \| undefined` |
| `logger` | Optional | `((event: ErrorLogEvent) => void) \| undefined` |

### `createNodeHttpApplication`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createNodeHttpApplication<T = unknown>(options?: NodeHttpApplicationOptions<T>): NodeHttpApplication<T>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Optional | `NodeHttpApplicationOptions<T>` |

### `createNodeHttpServer`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createNodeHttpServer(options: NodeHttpServerOptions): NodeHttpServerAdapter;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Required | `NodeHttpServerOptions` |

### `createRouter`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createRouter<TRequest extends HttpRequest = HttpRequest>(configure: RouteConfigure<TRequest>, options?: RouterOptions<TRequest>): HttpRouter<TRequest>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `configure` | Required | `RouteConfigure<TRequest>` |
| `options` | Optional | `RouterOptions<TRequest>` |

### `DEFAULT_MAX_BODY_BYTES`

- **Package:** `@rovixjs-internal/node` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const DEFAULT_MAX_BODY_BYTES = 1048576;
```

### `DEFAULT_MAX_FIELDS`

- **Package:** `@rovixjs-internal/node` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const DEFAULT_MAX_FIELDS = 1000;
```

### `DEFAULT_MAX_FIELDS_SIZE`

- **Package:** `@rovixjs-internal/node` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const DEFAULT_MAX_FIELDS_SIZE = 1048576;
```

### `DEFAULT_MAX_FILE_SIZE`

- **Package:** `@rovixjs-internal/node` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const DEFAULT_MAX_FILE_SIZE = 10485760;
```

### `DEFAULT_MAX_FILES`

- **Package:** `@rovixjs-internal/node` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const DEFAULT_MAX_FILES = 10;
```

### `DEFAULT_MAX_MULTIPART_BYTES`

- **Package:** `@rovixjs-internal/node` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const DEFAULT_MAX_MULTIPART_BYTES = 10485760;
```

### `defineController`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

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

| Parameter | Required | Type |
| --- | --- | --- |
| `definition` | Required | `{     readonly controller?: ClassConstructor \| undefined;     readonly middleware?: readonly RouteMiddleware<TRequest>[] \| undefined;     readonly name?: string \| undefined;     readonly prefix?: string \| undefined;     readonly routes: ControllerActionMap<TRequest> \| ((routes: RouteRegistry<TRequest>) => void); } \| ((routes: RouteRegistry<TRequest>) => void)` |

### `empty`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function emptyResponse(init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `init` | Optional | `HttpResponseInit \| number` |

### `emptyResponse`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function emptyResponse(init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `init` | Optional | `HttpResponseInit \| number` |

### `ErrorLogEvent`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `correlationId` | Required | `string` |
| `error` | Required | `unknown` |
| `level` | Required | `"error" \| "warn"` |
| `message` | Required | `string` |
| `request` | Required | `HttpRequest` |

### `ExtractParamNames`

- **Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented

```ts
export type ExtractParamNames<T extends string> = T extends `${string}:${infer Param}/${infer Rest}` ? Param | ExtractParamNames<`/${Rest}`> : T extends `${string}:${infer Param}` ? Param : T extends `${string}*${infer CatchAll}` ? CatchAll : never;
```

### `ExtractRouteParams`

- **Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented

```ts
export type ExtractRouteParams<TPath extends string> = [ExtractParamNames<TPath>] extends [never] ? RouteParameters : Readonly<{
    [K in ExtractParamNames<TPath>]: RouteParameterValue;
} & Record<string, RouteParameterValue>>;
```

### `ForbiddenError`

- **Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class ForbiddenError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

### `getCachedBody`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function getCachedBody(request: HttpRequest): unknown;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `request` | Required | `HttpRequest` |

### `getStatusTitle`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function getStatusTitle(statusCode: number): string;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `statusCode` | Required | `number` |

### `HandlerContext`

- **Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented

```ts
export type HandlerContext<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> = RouteContext<TRequest, TParams>;
```

### `html`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function htmlResponse(data: string, init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `data` | Required | `string` |
| `init` | Optional | `HttpResponseInit \| number` |

### `htmlResponse`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function htmlResponse(data: string, init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `data` | Required | `string` |
| `init` | Optional | `HttpResponseInit \| number` |

### `HttpError`

- **Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented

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

### `HttpErrorOptions`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `cause` | Optional | `unknown` |
| `code` | Optional | `string \| undefined` |
| `expose` | Optional | `boolean \| undefined` |
| `headers` | Optional | `Readonly<Record<string, HttpResponseHeaderValue>> \| undefined` |
| `title` | Optional | `string \| undefined` |

### `HttpResponse`

- **Package:** `@rovixjs-internal/node` · **Kind:** `const` · **Status:** Implemented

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

### `HttpResponseInit`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface HttpResponseInit {
    readonly headers?: Readonly<Record<string, HttpResponseHeaderValue>> | Record<string, HttpResponseHeaderValue>;
    readonly statusCode?: number;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `headers` | Optional | `Readonly<Record<string, HttpResponseHeaderValue>> \| Record<string, HttpResponseHeaderValue>` |
| `statusCode` | Optional | `number` |

### `HttpRouter`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface HttpRouter<TRequest extends HttpRequest = HttpRequest> {
    readonly findAllowedMethods: (url: string) => readonly string[];
    readonly handle: HttpHandler<TRequest>;
    readonly routes: readonly RouteInfo[];
    match<TParams extends RouteParameters = RouteParameters>(method: string, url: string): RouteMatch<TParams> | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `findAllowedMethods` | Required | `(url: string) => readonly string[]` |
| `handle` | Required | `HttpHandler<TRequest>` |
| `routes` | Required | `readonly RouteInfo[]` |
| `match` | Required | `RouteMatch<TParams> \| undefined` |

### `InternalServerError`

- **Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class InternalServerError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

### `isJsonMediaType`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function isJsonMediaType(essence: string): boolean;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `essence` | Required | `string` |

### `isMultipartMediaType`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function isMultipartMediaType(essence: string): boolean;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `essence` | Required | `string` |

### `isTextMediaType`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function isTextMediaType(essence: string): boolean;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `essence` | Required | `string` |

### `isUrlEncodedMediaType`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function isUrlEncodedMediaType(essence: string): boolean;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `essence` | Required | `string` |

### `json`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function jsonResponse(data: unknown, init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `data` | Required | `unknown` |
| `init` | Optional | `HttpResponseInit \| number` |

### `JsonBodyOptions`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface JsonBodyOptions extends BodyReaderOptions {
    readonly allowEmpty?: boolean | undefined;
    readonly strictMediaType?: boolean | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `allowEmpty` | Optional | `boolean \| undefined` |
| `strictMediaType` | Optional | `boolean \| undefined` |

### `jsonResponse`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function jsonResponse(data: unknown, init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `data` | Required | `unknown` |
| `init` | Optional | `HttpResponseInit \| number` |

### `MethodNotAllowedError`

- **Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class MethodNotAllowedError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

### `MultipartBodyOptions`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface MultipartBodyOptions extends BodyReaderOptions, MultipartOptions {
}
```

### `MultipartData`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface MultipartData {
    readonly fields: Readonly<Record<string, string | readonly string[]>>;
    readonly files: readonly MultipartFile[];
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `fields` | Required | `Readonly<Record<string, string \| readonly string[]>>` |
| `files` | Required | `readonly MultipartFile[]` |

### `MultipartFile`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `contentType` | Required | `string` |
| `data` | Required | `Buffer` |
| `filename` | Required | `string` |
| `headers` | Required | `Readonly<Record<string, string>>` |
| `name` | Required | `string` |
| `size` | Required | `number` |

### `MultipartOptions`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `maxFields` | Optional | `number \| undefined` |
| `maxFieldsSize` | Optional | `number \| undefined` |
| `maxFileSize` | Optional | `number \| undefined` |
| `maxFiles` | Optional | `number \| undefined` |
| `maxTotalBytes` | Optional | `number \| undefined` |

### `NodeHttpApplication`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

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

### `NodeHttpApplicationHttpOptions`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface NodeHttpApplicationHttpOptions extends HttpServerConfigurationInput {
    readonly handleRequestError?: NodeHttpErrorHandler | undefined;
    readonly onError?: ((cause: unknown) => void) | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `handleRequestError` | Optional | `NodeHttpErrorHandler \| undefined` |
| `onError` | Optional | `((cause: unknown) => void) \| undefined` |

### `NodeHttpApplicationOptions`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `bodyParser` | Optional | `boolean \| BodyParserOptions \| undefined` |
| `configuration` | Optional | `ConfigurationDefinition<T> \| undefined` |
| `features` | Optional | `readonly FeatureDefinition[] \| undefined` |
| `handler` | Optional | `NodeHttpHandler \| undefined` |
| `http` | Optional | `NodeHttpApplicationHttpOptions \| undefined` |
| `initialize` | Optional | `((context: ApplicationInitializationContext<T>) => Promise<void> \| void) \| undefined` |
| `logger` | Optional | `CoreLogger \| undefined` |
| `observability` | Optional | `HttpMiddleware<RouteContext<NodeHttpRequest>> \| undefined` |
| `overrides` | Optional | `readonly ApplicationOverride[] \| undefined` |
| `providers` | Optional | `readonly (ClassConstructor \| ProviderDefinition)[] \| undefined` |
| `rollbackTimeoutMs` | Optional | `number \| undefined` |
| `router` | Optional | `RouterOptions<NodeHttpRequest> \| undefined` |
| `routes` | Optional | `((routes: RouteRegistry<NodeHttpRequest>) => void) \| undefined` |
| `shutdownTimeoutMs` | Optional | `number \| undefined` |

### `NodeHttpErrorHandler`

- **Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented

```ts
export type NodeHttpErrorHandler = HttpErrorHandler<NodeHttpRequest>;
```

### `NodeHttpHandler`

- **Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented

```ts
export type NodeHttpHandler = HttpHandler<NodeHttpRequest>;
```

### `NodeHttpRequest`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface NodeHttpRequest extends HttpRequest {
    readonly raw: IncomingMessage;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `raw` | Required | `IncomingMessage` |

### `NodeHttpServerAdapter`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface NodeHttpServerAdapter extends HttpServerAdapter {
    readonly nativeServer: Server;
    listen(override?: HttpServerConfigurationInput): Promise<HttpServerAddress>;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `nativeServer` | Required | `Server` |
| `listen` | Required | `Promise<HttpServerAddress>` |

### `NodeHttpServerOptions`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface NodeHttpServerOptions extends HttpServerConfigurationInput {
    readonly handleRequestError?: NodeHttpErrorHandler | undefined;
    readonly handler: NodeHttpHandler;
    readonly onError?: ((cause: unknown) => void) | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `handleRequestError` | Optional | `NodeHttpErrorHandler \| undefined` |
| `handler` | Required | `NodeHttpHandler` |
| `onError` | Optional | `((cause: unknown) => void) \| undefined` |

### `NotFoundError`

- **Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class NotFoundError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

### `ParseBodyOptions`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `allowEmpty` | Optional | `boolean \| undefined` |
| `allowMissingContentType` | Optional | `boolean \| undefined` |
| `defaultEncoding` | Optional | `BufferEncoding \| undefined` |
| `maxFields` | Optional | `number \| undefined` |
| `maxFieldsSize` | Optional | `number \| undefined` |
| `maxFileSize` | Optional | `number \| undefined` |
| `maxFiles` | Optional | `number \| undefined` |

### `ParsedMediaType`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface ParsedMediaType {
    readonly essence: string;
    readonly parameters: Readonly<Record<string, string>>;
    readonly type: string;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `essence` | Required | `string` |
| `parameters` | Required | `Readonly<Record<string, string>>` |
| `type` | Required | `string` |

### `parseMediaType`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function parseMediaType(headerValue: string | undefined): ParsedMediaType | undefined;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `headerValue` | Required | `string \| undefined` |

### `parseMultipartBuffer`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function parseMultipartBuffer(buffer: Buffer, boundary: string, options?: MultipartOptions): MultipartData;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `buffer` | Required | `Buffer` |
| `boundary` | Required | `string` |
| `options` | Optional | `MultipartOptions` |

### `parseQueryString`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function parseQueryString(queryString: string): Readonly<Record<string, string | readonly string[]>>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `queryString` | Required | `string` |

### `parseRequestBody`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function parseRequestBody<T = unknown>(request: HttpRequest, options?: ParseBodyOptions): Promise<T>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `request` | Required | `HttpRequest` |
| `options` | Optional | `ParseBodyOptions` |

### `PayloadTooLargeError`

- **Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class PayloadTooLargeError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

### `ProblemDetails`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `code` | Optional | `string \| undefined` |
| `correlationId` | Optional | `string \| undefined` |
| `detail` | Optional | `string \| undefined` |
| `diagnostics` | Optional | `Readonly<Record<string, unknown>> \| undefined` |
| `instance` | Optional | `string \| undefined` |
| `invalidParams` | Optional | `readonly unknown[] \| undefined` |
| `stack` | Optional | `string \| undefined` |
| `status` | Required | `number` |
| `title` | Required | `string` |
| `type` | Required | `string` |

### `readBodyBuffer`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function readBodyBuffer(request: HttpRequest, options?: BodyReaderOptions): Promise<Buffer>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `request` | Required | `HttpRequest` |
| `options` | Optional | `BodyReaderOptions` |

### `readJsonBody`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function readJsonBody<T = unknown>(request: HttpRequest, options?: JsonBodyOptions): Promise<T>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `request` | Required | `HttpRequest` |
| `options` | Optional | `JsonBodyOptions` |

### `readMultipartBody`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function readMultipartBody(request: HttpRequest, options?: MultipartBodyOptions): Promise<MultipartData>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `request` | Required | `HttpRequest` |
| `options` | Optional | `MultipartBodyOptions` |

### `readTextBody`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function readTextBody(request: HttpRequest, options?: TextBodyOptions): Promise<string>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `request` | Required | `HttpRequest` |
| `options` | Optional | `TextBodyOptions` |

### `readUrlEncodedBody`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function readUrlEncodedBody<T = Readonly<Record<string, string | readonly string[]>>>(request: HttpRequest, options?: UrlEncodedBodyOptions): Promise<T>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `request` | Required | `HttpRequest` |
| `options` | Optional | `UrlEncodedBodyOptions` |

### `redirect`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function redirectResponse(location: string, init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `location` | Required | `string` |
| `init` | Optional | `HttpResponseInit \| number` |

### `redirectResponse`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function redirectResponse(location: string, init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `location` | Required | `string` |
| `init` | Optional | `HttpResponseInit \| number` |

### `registerController`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function registerController<TRequest extends HttpRequest = HttpRequest>(routes: RouteRegistry<TRequest>, controller: ControllerDefinition<TRequest> | ClassConstructor | object | ((routes: RouteRegistry<TRequest>) => void), options?: ControllerOptions<TRequest>): void;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `routes` | Required | `RouteRegistry<TRequest>` |
| `controller` | Required | `ControllerDefinition<TRequest> \| ClassConstructor \| object \| ((routes: RouteRegistry<TRequest>) => void)` |
| `options` | Optional | `ControllerOptions<TRequest>` |

### `RequestTimeoutError`

- **Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class RequestTimeoutError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

### `RouteContext`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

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
    // ... additional members declared in .d.ts
}
```

### `RouteGroupOptions`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface RouteGroupOptions<TRequest extends HttpRequest = HttpRequest> {
    readonly middleware?: readonly RouteMiddleware<TRequest>[] | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `middleware` | Optional | `readonly RouteMiddleware<TRequest>[] \| undefined` |

### `RouteHandler`

- **Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented

```ts
export type RouteHandler<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> = (context: HandlerContext<TRequest, TParams>) => HttpResponse | Promise<HttpResponse>;
```

### `RouteInfo`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface RouteInfo {
    readonly id: string;
    readonly metadata: RouteMetadata;
    readonly methods: readonly string[];
    readonly path: string;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `id` | Required | `string` |
| `metadata` | Required | `RouteMetadata` |
| `methods` | Required | `readonly string[]` |
| `path` | Required | `string` |

### `RouteMatch`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface RouteMatch<TParams extends RouteParameters = RouteParameters> {
    readonly params: TParams;
    readonly pathname: string;
    readonly queryString: string;
    readonly route: RouteInfo;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `params` | Required | `TParams` |
| `pathname` | Required | `string` |
| `queryString` | Required | `string` |
| `route` | Required | `RouteInfo` |

### `RouteMetadata`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface RouteMetadata {
    readonly [key: string]: unknown;
}
```

### `RouteMiddleware`

- **Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented

```ts
export type RouteMiddleware<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> = HttpMiddleware<HandlerContext<TRequest, TParams>>;
```

### `RouteParameters`

- **Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented

```ts
export type RouteParameters = Readonly<Record<string, RouteParameterValue>>;
```

### `RouteParameterValue`

- **Package:** `@rovixjs-internal/node` · **Kind:** `type` · **Status:** Implemented

```ts
export type RouteParameterValue = string | undefined;
```

### `RouteRegistrationOptions`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface RouteRegistrationOptions<TRequest extends HttpRequest = HttpRequest, TParams extends RouteParameters = RouteParameters> {
    readonly id?: string | undefined;
    readonly metadata?: RouteMetadata | undefined;
    readonly middleware?: readonly RouteMiddleware<TRequest, TParams>[] | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `id` | Optional | `string \| undefined` |
| `metadata` | Optional | `RouteMetadata \| undefined` |
| `middleware` | Optional | `readonly RouteMiddleware<TRequest, TParams>[] \| undefined` |

### `RouteRegistry`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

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

### `RouterOptions`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `autoHead` | Optional | `boolean \| undefined` |
| `autoOptions` | Optional | `boolean \| undefined` |
| `container` | Optional | `unknown` |
| `logger` | Optional | `unknown` |
| `methodNotAllowed` | Optional | `boolean \| RouteMethodNotAllowedHandler<TRequest> \| undefined` |
| `notFound` | Optional | `RouteHandler<TRequest> \| undefined` |
| `trailingSlash` | Optional | `"ignore" \| "strict" \| undefined` |

### `sanitizeFilename`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function sanitizeFilename(filename: string): string;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `filename` | Required | `string` |

### `ServiceUnavailableError`

- **Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class ServiceUnavailableError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

### `setCachedBody`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function setCachedBody(request: HttpRequest, body: unknown, type?: string): void;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `request` | Required | `HttpRequest` |
| `body` | Required | `unknown` |
| `type` | Optional | `string` |

### `text`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function textResponse(data: string, init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `data` | Required | `string` |
| `init` | Optional | `HttpResponseInit \| number` |

### `TextBodyOptions`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface TextBodyOptions extends BodyReaderOptions {
    readonly encoding?: BufferEncoding | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `encoding` | Optional | `BufferEncoding \| undefined` |

### `textResponse`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function textResponse(data: string, init?: HttpResponseInit | number): HttpResponse;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `data` | Required | `string` |
| `init` | Optional | `HttpResponseInit \| number` |

### `TooManyRequestsError`

- **Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class TooManyRequestsError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

### `UnauthorizedError`

- **Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class UnauthorizedError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

### `UnprocessableEntityError`

- **Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class UnprocessableEntityError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

### `UnsupportedMediaTypeError`

- **Package:** `@rovixjs-internal/node` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class UnsupportedMediaTypeError extends HttpError {
    constructor(message?: string, options?: Omit<HttpErrorOptions, "code"> & {
        code?: string;
    });
}
```

### `UrlEncodedBodyOptions`

- **Package:** `@rovixjs-internal/node` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface UrlEncodedBodyOptions extends BodyReaderOptions {
    readonly maxKeys?: number | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `maxKeys` | Optional | `number \| undefined` |

### `validateMultipartBoundary`

- **Package:** `@rovixjs-internal/node` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function validateMultipartBoundary(boundary: string | undefined): string;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `boundary` | Required | `string \| undefined` |
