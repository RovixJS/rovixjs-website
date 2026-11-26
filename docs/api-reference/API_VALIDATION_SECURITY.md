# API Reference — Validation & Security

- **Section:** 15 — API Reference
- **Verified Scope:** `@rovixjs-internal/*` `0.0.0` (Private pre-release) · **AST Exports:** 48
- **Companion Guide:** [Validation & Security](../validation/VALIDATION.md) · [All Packages Portal](./API_REFERENCE.md)

Complete AST-verified API reference for @rovixjs-internal/validation and @rovixjs-internal/security: Standard Schema v1 validation, security headers, CORS, CSRF, rate limiting, trusted proxy resolution, size limits, and timeouts.

---

## Packages Covered

| Package | AST Exports | Status | Role |
| --- | ---: | --- | --- |
| `@rovixjs-internal/validation` | 17 | Implemented | Standard Schema v1 compiler, validation middleware, getValidatedData, and ValidationError. |
| `@rovixjs-internal/security` | 31 | Implemented | Defense-in-depth securityPreset, CSP/HSTS headers, CORS, CSRF, rate limiting, and proxy trust utilities. |

---

## `@rovixjs-internal/validation`

Standard Schema v1 compiler, validation middleware, getValidatedData, and ValidationError. Total AST-verified exports: **17**.

| Symbol | Kind | Summary |
| --- | --- | --- |
| `compileValidator` | `function` | Exported function from `@rovixjs-internal/validation`. |
| `createValidationMiddleware` | `function` | Exported function from `@rovixjs-internal/validation`. |
| `getValidatedData` | `function` | Exported function from `@rovixjs-internal/validation`. |
| `isStandardSchema` | `function` | Exported function from `@rovixjs-internal/validation`. |
| `RequestValidationOptions` | `interface` | Exported interface from `@rovixjs-internal/validation`. |
| `SchemaValidator` | `type` | Exported type from `@rovixjs-internal/validation`. |
| `StandardSchemaV1` | `interface` | Exported interface from `@rovixjs-internal/validation`. |
| `StandardSchemaV1Issue` | `interface` | Exported interface from `@rovixjs-internal/validation`. |
| `StandardSchemaV1Result` | `type` | Exported type from `@rovixjs-internal/validation`. |
| `ValidatedContext` | `type` | Exported type from `@rovixjs-internal/validation`. |
| `ValidatedRequestData` | `interface` | Exported interface from `@rovixjs-internal/validation`. |
| `validateRequest` | `function` | Exported function from `@rovixjs-internal/validation`. |
| `ValidationError` | `class` | Exported class from `@rovixjs-internal/validation`. |
| `ValidationIssue` | `interface` | Exported interface from `@rovixjs-internal/validation`. |
| `ValidationResult` | `type` | Exported type from `@rovixjs-internal/validation`. |
| `ValidationSchema` | `interface` | Exported interface from `@rovixjs-internal/validation`. |
| `ValidatorFunction` | `type` | Exported type from `@rovixjs-internal/validation`. |

### `compileValidator`

- **Package:** `@rovixjs-internal/validation` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function compileValidator<TOutput>(validator: SchemaValidator<unknown, TOutput>): (value: unknown) => Promise<ValidationResult<TOutput>>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `validator` | Required | `SchemaValidator<unknown, TOutput>` |

### `createValidationMiddleware`

- **Package:** `@rovixjs-internal/validation` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createValidationMiddleware<TContext extends {
    readonly body?: unknown;
    readonly params?: Readonly<Record<string, unknown>> | undefined;
    readonly queryString?: string | undefined;
    readonly request?: HttpRequest | undefined;
}, TBody = unknown, TQuery = unknown, TParams = unknown, THeaders = unknown>(options: RequestValidationOptions<TBody, TQuery, TParams, THeaders>): HttpMiddleware<TContext>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Required | `RequestValidationOptions<TBody, TQuery, TParams, THeaders>` |

### `getValidatedData`

- **Package:** `@rovixjs-internal/validation` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function getValidatedData<T = ValidatedRequestData>(context: object): T;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `context` | Required | `object` |

### `isStandardSchema`

- **Package:** `@rovixjs-internal/validation` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function isStandardSchema(value: unknown): value is StandardSchemaV1;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `value` | Required | `unknown` |

### `RequestValidationOptions`

- **Package:** `@rovixjs-internal/validation` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface RequestValidationOptions<TBody = unknown, TQuery = unknown, TParams = unknown, THeaders = unknown> {
    readonly body?: SchemaValidator<unknown, TBody> | undefined;
    readonly getBody?: ((context: unknown) => unknown) | undefined;
    readonly headers?: SchemaValidator<unknown, THeaders> | undefined;
    readonly params?: SchemaValidator<unknown, TParams> | undefined;
    readonly query?: SchemaValidator<unknown, TQuery> | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `body` | Optional | `SchemaValidator<unknown, TBody> \| undefined` |
| `getBody` | Optional | `((context: unknown) => unknown) \| undefined` |
| `headers` | Optional | `SchemaValidator<unknown, THeaders> \| undefined` |
| `params` | Optional | `SchemaValidator<unknown, TParams> \| undefined` |
| `query` | Optional | `SchemaValidator<unknown, TQuery> \| undefined` |

### `SchemaValidator`

- **Package:** `@rovixjs-internal/validation` · **Kind:** `type` · **Status:** Implemented

```ts
export type SchemaValidator<TInput = unknown, TOutput = TInput> = StandardSchemaV1<TInput, TOutput> | ValidationSchema<TInput, TOutput> | ValidatorFunction<TOutput>;
```

### `StandardSchemaV1`

- **Package:** `@rovixjs-internal/validation` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface StandardSchemaV1<TInput = unknown, TOutput = TInput> {
    readonly "~standard": {
        readonly validate: (value: unknown) => Promise<StandardSchemaV1Result<TOutput>> | StandardSchemaV1Result<TOutput>;
        readonly vendor: string;
        readonly version: 1;
    };
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `"~standard"` | Required | `{         readonly validate: (value: unknown) => Promise<StandardSchemaV1Result<TOutput>> \| StandardSchema...` |

### `StandardSchemaV1Issue`

- **Package:** `@rovixjs-internal/validation` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface StandardSchemaV1Issue {
    readonly message: string;
    readonly path?: ReadonlyArray<string | number | symbol | {
        readonly key: string | number | symbol;
    }> | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `message` | Required | `string` |
| `path` | Optional | `ReadonlyArray<string \| number \| symbol \| {         readonly key: string \| number \| symbol;     }> \| u...` |

### `StandardSchemaV1Result`

- **Package:** `@rovixjs-internal/validation` · **Kind:** `type` · **Status:** Implemented

```ts
export type StandardSchemaV1Result<T> = {
    readonly issues?: undefined;
    readonly value: T;
} | {
    readonly issues: readonly StandardSchemaV1Issue[];
    readonly value?: undefined;
};
```

### `ValidatedContext`

- **Package:** `@rovixjs-internal/validation` · **Kind:** `type` · **Status:** Implemented

```ts
export type ValidatedContext<TContext, TValidated> = TContext & {
    readonly validated: TValidated;
};
```

### `ValidatedRequestData`

- **Package:** `@rovixjs-internal/validation` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface ValidatedRequestData<TBody = unknown, TQuery = unknown, TParams = unknown, THeaders = unknown> {
    readonly body: TBody;
    readonly headers: THeaders;
    readonly params: TParams;
    readonly query: TQuery;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `body` | Required | `TBody` |
| `headers` | Required | `THeaders` |
| `params` | Required | `TParams` |
| `query` | Required | `TQuery` |

### `validateRequest`

- **Package:** `@rovixjs-internal/validation` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function validateRequest<TOutput>(value: unknown, validator: SchemaValidator<unknown, TOutput>): Promise<TOutput>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `value` | Required | `unknown` |
| `validator` | Required | `SchemaValidator<unknown, TOutput>` |

### `ValidationError`

- **Package:** `@rovixjs-internal/validation` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class ValidationError extends BadRequestError {
    readonly issues: readonly ValidationIssue[];
    constructor(issues: readonly ValidationIssue[], message?: string);
}
```

### `ValidationIssue`

- **Package:** `@rovixjs-internal/validation` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface ValidationIssue {
    readonly code?: string | undefined;
    readonly message: string;
    readonly path?: readonly (string | number)[] | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `code` | Optional | `string \| undefined` |
| `message` | Required | `string` |
| `path` | Optional | `readonly (string \| number)[] \| undefined` |

### `ValidationResult`

- **Package:** `@rovixjs-internal/validation` · **Kind:** `type` · **Status:** Implemented

```ts
export type ValidationResult<T> = {
    readonly data: T;
    readonly issues?: undefined;
    readonly success: true;
} | {
    readonly data?: undefined;
    readonly issues: readonly ValidationIssue[];
    readonly success: false;
};
```

### `ValidationSchema`

- **Package:** `@rovixjs-internal/validation` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface ValidationSchema<TInput = unknown, TOutput = TInput> {
    validate(value: unknown): Promise<ValidationResult<TOutput>> | ValidationResult<TOutput>;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `validate` | Required | `Promise<ValidationResult<TOutput>> \| ValidationResult<TOutput>` |

### `ValidatorFunction`

- **Package:** `@rovixjs-internal/validation` · **Kind:** `type` · **Status:** Implemented

```ts
export type ValidatorFunction<TOutput> = (value: unknown) => Promise<TOutput> | TOutput;
```

---

## `@rovixjs-internal/security`

Defense-in-depth securityPreset, CSP/HSTS headers, CORS, CSRF, rate limiting, and proxy trust utilities. Total AST-verified exports: **31**.

| Symbol | Kind | Summary |
| --- | --- | --- |
| `compileProxyTrust` | `function` | Exported function from `@rovixjs-internal/security`. |
| `compileSecurityHeaders` | `function` | Exported function from `@rovixjs-internal/security`. |
| `ContentSecurityPolicyOptions` | `interface` | Exported interface from `@rovixjs-internal/security`. |
| `cors` | `function` | Exported function from `@rovixjs-internal/security`. |
| `CorsOptions` | `interface` | Exported interface from `@rovixjs-internal/security`. |
| `CorsOrigin` | `type` | Exported type from `@rovixjs-internal/security`. |
| `csrf` | `function` | Exported function from `@rovixjs-internal/security`. |
| `CsrfCookieOptions` | `interface` | Exported interface from `@rovixjs-internal/security`. |
| `CsrfOptions` | `interface` | Exported interface from `@rovixjs-internal/security`. |
| `defaultMaxBodyBytes` | `const` | Exported const from `@rovixjs-internal/security`. |
| `defaultSecurityHeaders` | `const` | Exported const from `@rovixjs-internal/security`. |
| `generateCsrfToken` | `function` | Exported function from `@rovixjs-internal/security`. |
| `MemoryRateLimitStore` | `class` | Exported class from `@rovixjs-internal/security`. |
| `ProxyTrustConfig` | `type` | Exported type from `@rovixjs-internal/security`. |
| `ProxyTrustOptions` | `interface` | Exported interface from `@rovixjs-internal/security`. |
| `rateLimit` | `function` | Exported function from `@rovixjs-internal/security`. |
| `RateLimitOptions` | `interface` | Exported interface from `@rovixjs-internal/security`. |
| `RateLimitResult` | `interface` | Exported interface from `@rovixjs-internal/security`. |
| `RateLimitStore` | `interface` | Exported interface from `@rovixjs-internal/security`. |
| `readBody` | `function` | Exported function from `@rovixjs-internal/security`. |
| `ReadBodyOptions` | `interface` | Exported interface from `@rovixjs-internal/security`. |
| `readJsonBody` | `function` | Exported function from `@rovixjs-internal/security`. |
| `readTextBody` | `function` | Exported function from `@rovixjs-internal/security`. |
| `requestTimeout` | `function` | Exported function from `@rovixjs-internal/security`. |
| `resolveClientIp` | `function` | Exported function from `@rovixjs-internal/security`. |
| `resolveClientProtocol` | `function` | Exported function from `@rovixjs-internal/security`. |
| `securityHeaders` | `function` | Exported function from `@rovixjs-internal/security`. |
| `SecurityHeadersOptions` | `interface` | Exported interface from `@rovixjs-internal/security`. |
| `securityPreset` | `function` | Exported function from `@rovixjs-internal/security`. |
| `SecurityPresetOptions` | `interface` | Exported interface from `@rovixjs-internal/security`. |
| `StrictTransportSecurityOptions` | `interface` | Exported interface from `@rovixjs-internal/security`. |

### `compileProxyTrust`

- **Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function compileProxyTrust(config?: ProxyTrustConfig): (ip: string) => boolean;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `config` | Optional | `ProxyTrustConfig` |

### `compileSecurityHeaders`

- **Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function compileSecurityHeaders(options?: SecurityHeadersOptions): Readonly<Record<string, string>>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Optional | `SecurityHeadersOptions` |

### `ContentSecurityPolicyOptions`

- **Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface ContentSecurityPolicyOptions {
    readonly directives?: Readonly<Record<string, readonly string[] | string>> | undefined;
    readonly reportOnly?: boolean | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `directives` | Optional | `Readonly<Record<string, readonly string[] \| string>> \| undefined` |
| `reportOnly` | Optional | `boolean \| undefined` |

### `cors`

- **Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function cors<TContext>(options?: CorsOptions): HttpMiddleware<TContext>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Optional | `CorsOptions` |

### `CorsOptions`

- **Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface CorsOptions {
    readonly allowedHeaders?: readonly string[] | string | undefined;
    readonly credentials?: boolean | undefined;
    readonly exposedHeaders?: readonly string[] | string | undefined;
    readonly maxAge?: number | undefined;
    readonly methods?: readonly string[] | string | undefined;
    readonly origin?: CorsOrigin | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `allowedHeaders` | Optional | `readonly string[] \| string \| undefined` |
| `credentials` | Optional | `boolean \| undefined` |
| `exposedHeaders` | Optional | `readonly string[] \| string \| undefined` |
| `maxAge` | Optional | `number \| undefined` |
| `methods` | Optional | `readonly string[] \| string \| undefined` |
| `origin` | Optional | `CorsOrigin \| undefined` |

### `CorsOrigin`

- **Package:** `@rovixjs-internal/security` · **Kind:** `type` · **Status:** Implemented

```ts
export type CorsOrigin = boolean | string | readonly string[] | RegExp | ((origin: string) => boolean | Promise<boolean>);
```

### `csrf`

- **Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function csrf<TContext>(options?: CsrfOptions): HttpMiddleware<TContext>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Optional | `CsrfOptions` |

### `CsrfCookieOptions`

- **Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface CsrfCookieOptions {
    readonly domain?: string | undefined;
    readonly httpOnly?: boolean | undefined;
    readonly maxAge?: number | undefined;
    readonly name?: string | undefined;
    readonly path?: string | undefined;
    readonly sameSite?: "lax" | "none" | "strict" | undefined;
    readonly secure?: boolean | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `domain` | Optional | `string \| undefined` |
| `httpOnly` | Optional | `boolean \| undefined` |
| `maxAge` | Optional | `number \| undefined` |
| `name` | Optional | `string \| undefined` |
| `path` | Optional | `string \| undefined` |
| `sameSite` | Optional | `"lax" \| "none" \| "strict" \| undefined` |
| `secure` | Optional | `boolean \| undefined` |

### `CsrfOptions`

- **Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface CsrfOptions {
    readonly cookie?: CsrfCookieOptions | undefined;
    readonly getToken?: ((context: unknown) => string | undefined | Promise<string | undefined>) | undefined;
    readonly ignoredMethods?: readonly string[] | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `cookie` | Optional | `CsrfCookieOptions \| undefined` |
| `getToken` | Optional | `((context: unknown) => string \| undefined \| Promise<string \| undefined>) \| undefined` |
| `ignoredMethods` | Optional | `readonly string[] \| undefined` |

### `defaultMaxBodyBytes`

- **Package:** `@rovixjs-internal/security` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const defaultMaxBodyBytes = 1048576;
```

### `defaultSecurityHeaders`

- **Package:** `@rovixjs-internal/security` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const defaultSecurityHeaders: Readonly<Record<string, string>>;
```

### `generateCsrfToken`

- **Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function generateCsrfToken(): string;
```

### `MemoryRateLimitStore`

- **Package:** `@rovixjs-internal/security` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class MemoryRateLimitStore implements RateLimitStore {
    #private;
    constructor(cleanupIntervalMs?: number);
    increment(key: string, windowMs: number, maxRequests: number): RateLimitResult;
    reset(key: string): void;
    dispose(): void;
}
```

### `ProxyTrustConfig`

- **Package:** `@rovixjs-internal/security` · **Kind:** `type` · **Status:** Implemented

```ts
export type ProxyTrustConfig = boolean | number | readonly string[] | ((ip: string) => boolean);
```

### `ProxyTrustOptions`

- **Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface ProxyTrustOptions {
    readonly trustProxy?: ProxyTrustConfig | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `trustProxy` | Optional | `ProxyTrustConfig \| undefined` |

### `rateLimit`

- **Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function rateLimit<TContext>(options?: RateLimitOptions<TContext>): HttpMiddleware<TContext>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Optional | `RateLimitOptions<TContext>` |

### `RateLimitOptions`

- **Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface RateLimitOptions<TContext = unknown> {
    readonly keyGenerator?: ((context: TContext) => Promise<string> | string) | undefined;
    readonly maxRequests?: number | undefined;
    readonly message?: string | undefined;
    readonly skip?: ((context: TContext) => boolean | Promise<boolean>) | undefined;
    readonly store?: RateLimitStore | undefined;
    readonly trustProxy?: ProxyTrustConfig | undefined;
    readonly windowMs?: number | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `keyGenerator` | Optional | `((context: TContext) => Promise<string> \| string) \| undefined` |
| `maxRequests` | Optional | `number \| undefined` |
| `message` | Optional | `string \| undefined` |
| `skip` | Optional | `((context: TContext) => boolean \| Promise<boolean>) \| undefined` |
| `store` | Optional | `RateLimitStore \| undefined` |
| `trustProxy` | Optional | `ProxyTrustConfig \| undefined` |
| `windowMs` | Optional | `number \| undefined` |

### `RateLimitResult`

- **Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface RateLimitResult {
    readonly isLimited: boolean;
    readonly limit: number;
    readonly remaining: number;
    readonly resetMs: number;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `isLimited` | Required | `boolean` |
| `limit` | Required | `number` |
| `remaining` | Required | `number` |
| `resetMs` | Required | `number` |

### `RateLimitStore`

- **Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface RateLimitStore {
    dispose?(): Promise<void> | void;
    increment(key: string, windowMs: number, maxRequests: number): Promise<RateLimitResult> | RateLimitResult;
    reset?(key: string): Promise<void> | void;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `dispose` | Optional | `Promise<void> \| void` |
| `increment` | Required | `Promise<RateLimitResult> \| RateLimitResult` |
| `reset` | Optional | `Promise<void> \| void` |

### `readBody`

- **Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function readBody(request: HttpRequest, options?: ReadBodyOptions): Promise<Buffer>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `request` | Required | `HttpRequest` |
| `options` | Optional | `ReadBodyOptions` |

### `ReadBodyOptions`

- **Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface ReadBodyOptions {
    readonly maxBytes?: number | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `maxBytes` | Optional | `number \| undefined` |

### `readJsonBody`

- **Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function readJsonBody<T = unknown>(request: HttpRequest, options?: ReadBodyOptions): Promise<T>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `request` | Required | `HttpRequest` |
| `options` | Optional | `ReadBodyOptions` |

### `readTextBody`

- **Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function readTextBody(request: HttpRequest, options?: ReadBodyOptions & {
    readonly encoding?: BufferEncoding | undefined;
}): Promise<string>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `request` | Required | `HttpRequest` |
| `options` | Optional | `ReadBodyOptions & {     readonly encoding?: BufferEncoding \| undefined; }` |

### `requestTimeout`

- **Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function requestTimeout<TContext>(timeoutMs: number): HttpMiddleware<TContext>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `timeoutMs` | Required | `number` |

### `resolveClientIp`

- **Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function resolveClientIp(request: HttpRequest, trustConfig?: ProxyTrustConfig): string;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `request` | Required | `HttpRequest` |
| `trustConfig` | Optional | `ProxyTrustConfig` |

### `resolveClientProtocol`

- **Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function resolveClientProtocol(request: HttpRequest, trustConfig?: ProxyTrustConfig): "http" | "https";
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `request` | Required | `HttpRequest` |
| `trustConfig` | Optional | `ProxyTrustConfig` |

### `securityHeaders`

- **Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function securityHeaders<TContext>(options?: SecurityHeadersOptions): HttpMiddleware<TContext>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Optional | `SecurityHeadersOptions` |

### `SecurityHeadersOptions`

- **Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface SecurityHeadersOptions {
    readonly contentSecurityPolicy?: ContentSecurityPolicyOptions | false | undefined;
    readonly crossOriginEmbedderPolicy?: "credentialless" | "require-corp" | "unsafe-none" | false | undefined;
    readonly crossOriginOpenerPolicy?: "same-origin" | "same-origin-allow-popups" | "unsafe-none" | false | undefined;
    readonly crossOriginResourcePolicy?: "cross-origin" | "same-origin" | "same-site" | false | undefined;
    readonly dnsPrefetchControl?: "off" | "on" | false | undefined;
    readonly downloadOptions?: "noopen" | false | undefined;
    readonly frameOptions?: "DENY" | "SAMEORIGIN" | false | undefined;
    readonly originAgentCluster?: boolean | undefined;
    readonly permittedCrossDomainPolicies?: "all" | "by-content-type" | "master-only" | "none" | false | undefined;
    readonly referrerPolicy?: "no-referrer" | "no-referrer-when-downgrade" | "origin" | "origin-when-cross-origin" | "same-origin" | "strict-origin" | "strict-origin-when-cross-origin" | "unsafe-url" | false | undefined;
    readonly strictTransportSecurity?: StrictTransportSecurityOptions | false | undefined;
    readonly xContentTypeOptions?: "nosniff" | false | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `contentSecurityPolicy` | Optional | `ContentSecurityPolicyOptions \| false \| undefined` |
| `crossOriginEmbedderPolicy` | Optional | `"credentialless" \| "require-corp" \| "unsafe-none" \| false \| undefined` |
| `crossOriginOpenerPolicy` | Optional | `"same-origin" \| "same-origin-allow-popups" \| "unsafe-none" \| false \| undefined` |
| `crossOriginResourcePolicy` | Optional | `"cross-origin" \| "same-origin" \| "same-site" \| false \| undefined` |
| `dnsPrefetchControl` | Optional | `"off" \| "on" \| false \| undefined` |
| `downloadOptions` | Optional | `"noopen" \| false \| undefined` |
| `frameOptions` | Optional | `"DENY" \| "SAMEORIGIN" \| false \| undefined` |
| `originAgentCluster` | Optional | `boolean \| undefined` |
| `permittedCrossDomainPolicies` | Optional | `"all" \| "by-content-type" \| "master-only" \| "none" \| false \| undefined` |
| `referrerPolicy` | Optional | `"no-referrer" \| "no-referrer-when-downgrade" \| "origin" \| "origin-when-cross-origin" \| "same-origin" \|...` |
| `strictTransportSecurity` | Optional | `StrictTransportSecurityOptions \| false \| undefined` |
| `xContentTypeOptions` | Optional | `"nosniff" \| false \| undefined` |

### `securityPreset`

- **Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function securityPreset<TContext>(options?: SecurityPresetOptions<TContext>): HttpMiddleware<TContext>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Optional | `SecurityPresetOptions<TContext>` |

### `SecurityPresetOptions`

- **Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface SecurityPresetOptions<TContext = unknown> {
    readonly cors?: CorsOptions | false | undefined;
    readonly headers?: SecurityHeadersOptions | false | undefined;
    readonly rateLimit?: RateLimitOptions<TContext> | false | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `cors` | Optional | `CorsOptions \| false \| undefined` |
| `headers` | Optional | `SecurityHeadersOptions \| false \| undefined` |
| `rateLimit` | Optional | `RateLimitOptions<TContext> \| false \| undefined` |

### `StrictTransportSecurityOptions`

- **Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface StrictTransportSecurityOptions {
    readonly includeSubDomains?: boolean | undefined;
    readonly maxAge?: number | undefined;
    readonly preload?: boolean | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `includeSubDomains` | Optional | `boolean \| undefined` |
| `maxAge` | Optional | `number \| undefined` |
| `preload` | Optional | `boolean \| undefined` |
