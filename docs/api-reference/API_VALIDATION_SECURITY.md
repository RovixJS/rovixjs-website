# API Reference — Validation & Security

- **Section:** 15 — API Reference
- **Verified Scope:** `@rovixjs-internal/*` `0.0.0` (Private pre-release) · **AST Exports:** 48 (48 canonical, 0 re-exports) · **Documented:** 48/48
- **Companion Guide:** [Validation & Security](../validation/VALIDATION.md) · [All Packages Portal](./API_REFERENCE.md)

Complete AST-verified API reference for @rovixjs-internal/validation and @rovixjs-internal/security: Standard Schema v1 validation, security headers, CORS, CSRF, rate limiting, trusted proxy resolution, size limits, and timeouts.

---

## Packages Covered

| Package | Canonical | Re-exports | Total AST | Status | Role |
| --- | ---: | ---: | ---: | --- | --- |
| `@rovixjs-internal/validation` | 17 | 0 | 17 | Implemented | Standard Schema v1 compiler, validation middleware, getValidatedData, and ValidationError. |
| `@rovixjs-internal/security` | 31 | 0 | 31 | Implemented | Defense-in-depth securityPreset, CSP/HSTS headers, CORS, CSRF, rate limiting, and proxy trust utilities. |

---

## `@rovixjs-internal/validation`

Standard Schema v1 compiler, validation middleware, getValidatedData, and ValidationError. Total AST-verified exports: **17** (**17** canonical, **0** re-exports).

| Symbol | Kind | Stability | Summary |
| --- | --- | --- | --- |
| [`compileValidator`](#compilevalidator) | `function` | Public | Adapts a StandardSchemaV1, ValidationSchema, or ValidatorFunction into a uniform async validation function. |
| [`createValidationMiddleware`](#createvalidationmiddleware) | `function` | Public | Builds HTTP middleware that validates request body, query, params, and headers, storing frozen validated data on the context. |
| [`getValidatedData`](#getvalidateddata) | `function` | Public | Retrieves validated request data attached to a context by createValidationMiddleware. |
| [`isStandardSchema`](#isstandardschema) | `function` | Public | Type guard detecting objects implementing the Standard Schema v1 ('~standard') contract. |
| [`RequestValidationOptions`](#requestvalidationoptions) | `interface` | Public | Configuration object specifying optional validators for body, query, params, and headers in createValidationMiddleware. |
| [`SchemaValidator`](#schemavalidator) | `type` | Public | Union of all schema and validator representations accepted across @rovixjs-internal/validation. |
| [`StandardSchemaV1`](#standardschemav1) | `interface` | Public | Structural interface matching the Standard Schema v1 specification for third-party schema interoperability. |
| [`StandardSchemaV1Issue`](#standardschemav1issue) | `interface` | Public | Issue entry shape returned inside a StandardSchemaV1Result failure. |
| [`StandardSchemaV1Result`](#standardschemav1result) | `type` | Public | Result union returned by StandardSchemaV1['~standard'].validate(). |
| [`ValidatedContext`](#validatedcontext) | `type` | Public | Type utility intersecting a context type with a readonly validated payload property. |
| [`ValidatedRequestData`](#validatedrequestdata) | `interface` | Public | Frozen container object holding validated body, headers, params, and query sections produced by createValidationMiddleware. |
| [`validateRequest`](#validaterequest) | `function` | Public | Standalone async helper validating an arbitrary value against any SchemaValidator. |
| [`ValidationError`](#validationerror) | `class` | Public | HTTP 400 BadRequestError subclass thrown on validation failure with frozen structured issue details. |
| [`ValidationIssue`](#validationissue) | `interface` | Public | Normalized validation error item attached to failed ValidationResult objects and ValidationError.issues. |
| [`ValidationResult`](#validationresult) | `type` | Public | Discriminated result union returned by ValidationSchema.validate() and compileValidator(). |
| [`ValidationSchema`](#validationschema) | `interface` | Public | Native RovixJS schema object interface exposing a validate() method. |
| [`ValidatorFunction`](#validatorfunction) | `type` | Public | Simple function validator signature returning parsed output or throwing on invalid input. |

### `compileValidator`

- **Import:** `import { compileValidator } from "@rovixjs-internal/validation";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Adapts a StandardSchemaV1, ValidationSchema, or ValidatorFunction into a uniform async validation function.
- **Behavior & Lifecycle:** For StandardSchemaV1, awaits ~standard.validate and converts non-empty issues with normalized (string | number)[] paths and frozen issues array. For ValidationSchema, delegates directly to schema.validate(value). For ValidatorFunction, awaits fn(value) and catches thrown values into { success: false, issues: Object.freeze([{ message }]) }.
- **Returns:** Async function (value: unknown) => Promise<ValidationResult<TOutput>>.
- **Errors & Edge Cases:** Throws TypeError synchronously if validator is not a Standard Schema, ValidationSchema, or function.

```ts
export declare function compileValidator<TOutput>(validator: SchemaValidator<unknown, TOutput>): (value: unknown) => Promise<ValidationResult<TOutput>>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `validator` | Required | `SchemaValidator<unknown, TOutput>` | SchemaValidator<unknown, TOutput> to compile once at setup time. |

**Example:**

```ts
import { compileValidator } from "@rovixjs-internal/validation";

const checkPositive = compileValidator<number>((raw) => {
  if (typeof raw !== "number" || raw <= 0) throw new Error("Must be > 0");
  return raw;
});
console.log(await checkPositive(5));
```

**Related APIs:** [`SchemaValidator`](#schemavalidator) · [`ValidationResult`](#validationresult) · [`isStandardSchema`](#isstandardschema) · [`validateRequest`](#validaterequest) · [`createValidationMiddleware`](#createvalidationmiddleware)

### `createValidationMiddleware`

- **Import:** `import { createValidationMiddleware } from "@rovixjs-internal/validation";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Builds HTTP middleware that validates request body, query, params, and headers, storing frozen validated data on the context.
- **Behavior & Lifecycle:** Compiles validators eagerly at setup. Resolves body via options.getBody(context), else context.body, else context.parseBody() if present. Parses context.queryString into a null-prototype object; defaults missing params/headers to null-prototype empty objects. Collects issues across all sections with path prefixes ('body', 'query', 'params', 'headers'), stores frozen ValidatedRequestData in a WeakMap, and assigns context.validated if context is unfrozen.
- **Returns:** HttpMiddleware<TContext> validating configured sections before calling next().
- **Errors & Edge Cases:** Throws TypeError at middleware creation if any validator is invalid; throws ValidationError before calling next() if any section has validation issues; propagates errors from getBody or parseBody.

```ts
export declare function createValidationMiddleware<TContext extends {
    readonly body?: unknown;
    readonly params?: Readonly<Record<string, unknown>> | undefined;
    readonly queryString?: string | undefined;
    readonly request?: HttpRequest | undefined;
}, TBody = unknown, TQuery = unknown, TParams = unknown, THeaders = unknown>(options: RequestValidationOptions<TBody, TQuery, TParams, THeaders>): HttpMiddleware<TContext>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `options` | Required | `RequestValidationOptions<TBody, TQuery, TParams, THeaders>` | RequestValidationOptions<TBody, TQuery, TParams, THeaders> specifying validators for any subset of body, query, params, headers, plus optional getBody. |

**Example:**

```ts
import { createRouter } from "@rovixjs-internal/router";
import { createValidationMiddleware, getValidatedData } from "@rovixjs-internal/validation";

const router = createRouter((routes) => {
  routes.post(
    "/items",
    {
      middleware: [
        createValidationMiddleware({
          body: (raw: unknown) => raw as { readonly title: string },
        }),
      ],
    },
    (ctx) => {
      const { body } = getValidatedData<{ readonly body: { readonly title: string } }>(ctx);
      return ctx.json({ title: body.title }, 201);
    },
  );
});
void router;
```

**Related APIs:** [`RequestValidationOptions`](#requestvalidationoptions) · [`ValidatedRequestData`](#validatedrequestdata) · [`ValidatedContext`](#validatedcontext) · [`getValidatedData`](#getvalidateddata) · [`ValidationError`](#validationerror)

### `getValidatedData`

- **Import:** `import { getValidatedData } from "@rovixjs-internal/validation";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Retrieves validated request data attached to a context by createValidationMiddleware.
- **Behavior & Lifecycle:** Works even when context is frozen because middleware always records the payload in a WeakMap.
- **Returns:** Validated data object T, reading context.validated first and falling back to the internal WeakMap.
- **Errors & Edge Cases:** Throws Error ('No validated data found for this context.') if neither context.validated nor WeakMap storage exists.

```ts
export declare function getValidatedData<T = ValidatedRequestData>(context: object): T;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `context` | Required | `object` | Request/route context object previously processed by createValidationMiddleware. |

**Example:**

```ts
import { getValidatedData, type ValidatedContext } from "@rovixjs-internal/validation";

function handler(ctx: ValidatedContext<unknown, { readonly params: { readonly id: string } }>) {
  const data = getValidatedData<{ readonly params: { readonly id: string } }>(ctx);
  return data.params.id;
}
void handler;
```

**Related APIs:** [`createValidationMiddleware`](#createvalidationmiddleware) · [`ValidatedRequestData`](#validatedrequestdata) · [`ValidatedContext`](#validatedcontext)

### `isStandardSchema`

- **Import:** `import { isStandardSchema } from "@rovixjs-internal/validation";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Type guard detecting objects implementing the Standard Schema v1 ('~standard') contract.
- **Returns:** True when value is a non-null, non-array object whose '~standard' property is a non-null, non-array object with a function validate.

```ts
export declare function isStandardSchema(value: unknown): value is StandardSchemaV1;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `value` | Required | `unknown` | Candidate schema value. |

**Example:**

```ts
import { isStandardSchema } from "@rovixjs-internal/validation";

const check = isStandardSchema({ "~standard": { vendor: "custom", version: 1, validate: (v: unknown) => ({ value: v }) } });
```

**Related APIs:** [`StandardSchemaV1`](#standardschemav1) · [`compileValidator`](#compilevalidator)

### `RequestValidationOptions`

- **Import:** `import type { RequestValidationOptions } from "@rovixjs-internal/validation";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Configuration object specifying optional validators for body, query, params, and headers in createValidationMiddleware.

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

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `body` | Optional | `SchemaValidator<unknown, TBody> \| undefined` | Optional SchemaValidator<unknown, TBody>. |
| `getBody` | Optional | `((context: unknown) => unknown) \| undefined` | Optional (context: unknown) => unknown extractor (may return a Promise, awaited by middleware) overriding context.body/parseBody. |
| `headers` | Optional | `SchemaValidator<unknown, THeaders> \| undefined` | Optional SchemaValidator<unknown, THeaders>. |
| `params` | Optional | `SchemaValidator<unknown, TParams> \| undefined` | Optional SchemaValidator<unknown, TParams>. |
| `query` | Optional | `SchemaValidator<unknown, TQuery> \| undefined` | Optional SchemaValidator<unknown, TQuery>. |

**Related APIs:** [`createValidationMiddleware`](#createvalidationmiddleware) · [`SchemaValidator`](#schemavalidator) · [`ValidatedRequestData`](#validatedrequestdata)

### `SchemaValidator`

- **Import:** `import type { SchemaValidator } from "@rovixjs-internal/validation";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Union of all schema and validator representations accepted across @rovixjs-internal/validation.
- **Behavior & Lifecycle:** Accepts StandardSchemaV1<TInput, TOutput>, ValidationSchema<TInput, TOutput>, or ValidatorFunction<TOutput>.

```ts
export type SchemaValidator<TInput = unknown, TOutput = TInput> = StandardSchemaV1<TInput, TOutput> | ValidationSchema<TInput, TOutput> | ValidatorFunction<TOutput>;
```

**Related APIs:** [`compileValidator`](#compilevalidator) · [`StandardSchemaV1`](#standardschemav1) · [`ValidationSchema`](#validationschema) · [`ValidatorFunction`](#validatorfunction)

### `StandardSchemaV1`

- **Import:** `import type { StandardSchemaV1 } from "@rovixjs-internal/validation";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Structural interface matching the Standard Schema v1 specification for third-party schema interoperability.
- **Behavior & Lifecycle:** Recognized at runtime via isStandardSchema().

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

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `"~standard"` | Required | `{ readonly validate: (value: unknown) => Promise<StandardSchemaV1Result<TOutput>> \| StandardSchemaV1Result<TOutput>; readonly vendor: string; readonly version: 1; }` | Standard Schema v1 contract descriptor containing version: 1, vendor name, and validate() method. |

**Related APIs:** [`isStandardSchema`](#isstandardschema) · [`StandardSchemaV1Result`](#standardschemav1result) · [`StandardSchemaV1Issue`](#standardschemav1issue) · [`SchemaValidator`](#schemavalidator)

### `StandardSchemaV1Issue`

- **Import:** `import type { StandardSchemaV1Issue } from "@rovixjs-internal/validation";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Issue entry shape returned inside a StandardSchemaV1Result failure.

```ts
export interface StandardSchemaV1Issue {
    readonly message: string;
    readonly path?: ReadonlyArray<string | number | symbol | {
        readonly key: string | number | symbol;
    }> | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Required | `string` | Human-readable validation failure description. |
| `path` | Optional | `ReadonlyArray<string \| number \| symbol \| { readonly key: string \| number \| symbol; }> \| undefined` | Optional readonly array of string, number, symbol, or { key } path segments normalized to string/number by compileValidator. |

**Related APIs:** [`StandardSchemaV1Result`](#standardschemav1result) · [`StandardSchemaV1`](#standardschemav1) · [`ValidationIssue`](#validationissue)

### `StandardSchemaV1Result`

- **Import:** `import type { StandardSchemaV1Result } from "@rovixjs-internal/validation";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Result union returned by StandardSchemaV1['~standard'].validate().
- **Behavior & Lifecycle:** Either { value: T, issues?: undefined } on success or { issues: readonly StandardSchemaV1Issue[], value?: undefined } on failure.

```ts
export type StandardSchemaV1Result<T> = {
    readonly issues?: undefined;
    readonly value: T;
} | {
    readonly issues: readonly StandardSchemaV1Issue[];
    readonly value?: undefined;
};
```

**Related APIs:** [`StandardSchemaV1`](#standardschemav1) · [`StandardSchemaV1Issue`](#standardschemav1issue) · [`ValidationResult`](#validationresult)

### `ValidatedContext`

- **Import:** `import type { ValidatedContext } from "@rovixjs-internal/validation";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Type utility intersecting a context type with a readonly validated payload property.
- **Behavior & Lifecycle:** Useful when contexts are mutable and assigned context.validated directly; frozen contexts should use getValidatedData().

```ts
export type ValidatedContext<TContext, TValidated> = TContext & {
    readonly validated: TValidated;
};
```

**Related APIs:** [`createValidationMiddleware`](#createvalidationmiddleware) · [`getValidatedData`](#getvalidateddata) · [`ValidatedRequestData`](#validatedrequestdata)

### `ValidatedRequestData`

- **Import:** `import type { ValidatedRequestData } from "@rovixjs-internal/validation";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Frozen container object holding validated body, headers, params, and query sections produced by createValidationMiddleware.

```ts
export interface ValidatedRequestData<TBody = unknown, TQuery = unknown, TParams = unknown, THeaders = unknown> {
    readonly body: TBody;
    readonly headers: THeaders;
    readonly params: TParams;
    readonly query: TQuery;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `body` | Required | `TBody` | Validated body output (undefined if body validator was omitted). |
| `headers` | Required | `THeaders` | Validated headers output (undefined if headers validator was omitted). |
| `params` | Required | `TParams` | Validated route params output (undefined if params validator was omitted). |
| `query` | Required | `TQuery` | Validated query output (undefined if query validator was omitted). |

**Related APIs:** [`createValidationMiddleware`](#createvalidationmiddleware) · [`getValidatedData`](#getvalidateddata) · [`RequestValidationOptions`](#requestvalidationoptions)

### `validateRequest`

- **Import:** `import { validateRequest } from "@rovixjs-internal/validation";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Standalone async helper validating an arbitrary value against any SchemaValidator.
- **Behavior & Lifecycle:** Compiles validator via compileValidator and runs it once against value.
- **Returns:** Promise<TOutput> resolving to validated data when validation succeeds.
- **Errors & Edge Cases:** Throws TypeError if validator is invalid, or ValidationError containing result.issues when validation fails.

```ts
export declare function validateRequest<TOutput>(value: unknown, validator: SchemaValidator<unknown, TOutput>): Promise<TOutput>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `value` | Required | `unknown` | Raw unknown value to validate. |
| `validator` | Required | `SchemaValidator<unknown, TOutput>` | SchemaValidator<unknown, TOutput>. |

**Example:**

```ts
import { ValidationError, validateRequest } from "@rovixjs-internal/validation";

function parseName(raw: unknown): { readonly name: string } {
  const obj = raw as { readonly name?: unknown };
  if (typeof obj?.name !== "string" || obj.name.length < 2) {
    throw new ValidationError([{ message: "Name must be >= 2 chars.", path: ["name"] }]);
  }
  return { name: obj.name };
}
const parsed = await validateRequest({ name: "Ada" }, parseName);
console.log(parsed.name);
```

**Related APIs:** [`compileValidator`](#compilevalidator) · [`SchemaValidator`](#schemavalidator) · [`ValidationError`](#validationerror)

### `ValidationError`

- **Import:** `import { ValidationError } from "@rovixjs-internal/validation";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** HTTP 400 BadRequestError subclass thrown on validation failure with frozen structured issue details.
- **Behavior & Lifecycle:** Extends @rovixjs-internal/http BadRequestError with statusCode=400, code='ROVIX_VALIDATION_ERROR', expose=true, title='Bad Request', and name='ValidationError'.

```ts
export declare class ValidationError extends BadRequestError {
    readonly issues: readonly ValidationIssue[];
    constructor(issues: readonly ValidationIssue[], message?: string);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `issues` | Required | `readonly ValidationIssue[]` | Readonly array of ValidationIssue entries copied and frozen onto this.issues. |
| `message` | Optional | `string` | Optional override message; defaults to 'Validation failed.' or 'Validation failed[ at path]: first.message'. |

**Members:**

| Member | Kind | Type / Signature | Description |
| --- | --- | --- | --- |
| `issues` | readonly property (required) | `readonly ValidationIssue[]` | Readonly array of ValidationIssue entries copied and frozen onto this.issues. |

**Example:**

```ts
import { ValidationError } from "@rovixjs-internal/validation";

const err = new ValidationError([{ message: "Invalid email", path: ["email"] }]);
console.log(err.statusCode, err.issues.length);
```

**Related APIs:** [`ValidationIssue`](#validationissue) · [`createValidationMiddleware`](#createvalidationmiddleware) · [`validateRequest`](#validaterequest)

### `ValidationIssue`

- **Import:** `import type { ValidationIssue } from "@rovixjs-internal/validation";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Normalized validation error item attached to failed ValidationResult objects and ValidationError.issues.

```ts
export interface ValidationIssue {
    readonly code?: string | undefined;
    readonly message: string;
    readonly path?: readonly (string | number)[] | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `code` | Optional | `string \| undefined` | Optional issue code string. |
| `message` | Required | `string` | Required human-readable failure message. |
| `path` | Optional | `readonly (string \| number)[] \| undefined` | Optional readonly (string \| number)[] path to the invalid field. |

**Related APIs:** [`ValidationResult`](#validationresult) · [`ValidationError`](#validationerror) · [`StandardSchemaV1Issue`](#standardschemav1issue)

### `ValidationResult`

- **Import:** `import type { ValidationResult } from "@rovixjs-internal/validation";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Discriminated result union returned by ValidationSchema.validate() and compileValidator().
- **Behavior & Lifecycle:** { success: true, data: T } when valid, or { success: false, issues: readonly ValidationIssue[] } when invalid.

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

**Related APIs:** [`ValidationIssue`](#validationissue) · [`ValidationSchema`](#validationschema) · [`compileValidator`](#compilevalidator)

### `ValidationSchema`

- **Import:** `import type { ValidationSchema } from "@rovixjs-internal/validation";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Native RovixJS schema object interface exposing a validate() method.

```ts
export interface ValidationSchema<TInput = unknown, TOutput = TInput> {
    validate(value: unknown): Promise<ValidationResult<TOutput>> | ValidationResult<TOutput>;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `validate` | Required | `(value: unknown) => Promise<ValidationResult<TOutput>> \| ValidationResult<TOutput>` | Method (value: unknown) => Promise<ValidationResult<TOutput>> \| ValidationResult<TOutput>. |

**Related APIs:** [`SchemaValidator`](#schemavalidator) · [`ValidationResult`](#validationresult) · [`compileValidator`](#compilevalidator)

### `ValidatorFunction`

- **Import:** `import type { ValidatorFunction } from "@rovixjs-internal/validation";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Simple function validator signature returning parsed output or throwing on invalid input.
- **Behavior & Lifecycle:** Wrapped by compileValidator so thrown Errors become a failed ValidationResult with a single issue.

```ts
export type ValidatorFunction<TOutput> = (value: unknown) => Promise<TOutput> | TOutput;
```

**Related APIs:** [`SchemaValidator`](#schemavalidator) · [`compileValidator`](#compilevalidator)

---

## `@rovixjs-internal/security`

Defense-in-depth securityPreset, CSP/HSTS headers, CORS, CSRF, rate limiting, and proxy trust utilities. Total AST-verified exports: **31** (**31** canonical, **0** re-exports).

| Symbol | Kind | Stability | Summary |
| --- | --- | --- | --- |
| [`compileProxyTrust`](#compileproxytrust) | `function` | Public | Compiles a ProxyTrustConfig into a synchronous IP predicate function. |
| [`compileSecurityHeaders`](#compilesecurityheaders) | `function` | Public | Compiles SecurityHeadersOptions into a frozen map of lowercase security header names and values. |
| [`ContentSecurityPolicyOptions`](#contentsecuritypolicyoptions) | `interface` | Public | Options configuring Content-Security-Policy or Report-Only header directives. |
| [`cors`](#cors) | `function` | Public | Creates CORS middleware enforcing origin checks, handling OPTIONS preflight responses, and attaching Access-Control headers to responses and HttpErrors. |
| [`CorsOptions`](#corsoptions) | `interface` | Public | Options object configuring allowed origins, methods, headers, credentials, and preflight cache age for cors(). |
| [`CorsOrigin`](#corsorigin) | `type` | Public | Allowed origin specification type supporting booleans, exact strings, string lists, RegExp, or async/sync predicates. |
| [`csrf`](#csrf) | `function` | Public | Creates Double Submit Cookie CSRF middleware using constant-time token comparison and automatic cookie issuance. |
| [`CsrfCookieOptions`](#csrfcookieoptions) | `interface` | Public | Cookie attribute configuration for the CSRF token cookie issued by csrf(). |
| [`CsrfOptions`](#csrfoptions) | `interface` | Public | Configuration object for csrf() middleware. |
| [`defaultMaxBodyBytes`](#defaultmaxbodybytes) | `const` | Public | Default maximum request body size in bytes (1048576 / 1 MiB) re-exported from @rovixjs-internal/http. |
| [`defaultSecurityHeaders`](#defaultsecurityheaders) | `const` | Public | Precomputed frozen header record returned by compileSecurityHeaders({}). |
| [`generateCsrfToken`](#generatecsrftoken) | `function` | Public | Generates a cryptographically random CSRF token string. |
| [`MemoryRateLimitStore`](#memoryratelimitstore) | `class` | Public | In-memory fixed-window RateLimitStore implementation with periodic unref'd expiration sweeps. |
| [`ProxyTrustConfig`](#proxytrustconfig) | `type` | Public | Policy type defining how upstream reverse proxies are trusted for client IP and protocol extraction. |
| [`ProxyTrustOptions`](#proxytrustoptions) | `interface` | Public | Shared option interface carrying an optional trustProxy policy. |
| [`rateLimit`](#ratelimit) | `function` | Public | Creates rate-limiting middleware tracking request counts per key and emitting standard RateLimit-* headers. |
| [`RateLimitOptions`](#ratelimitoptions) | `interface` | Public | Configuration options for rateLimit() middleware. |
| [`RateLimitResult`](#ratelimitresult) | `interface` | Public | Decision payload returned by RateLimitStore.increment() describing remaining quota and reset timing. |
| [`RateLimitStore`](#ratelimitstore) | `interface` | Public | Pluggable persistence contract enabling in-memory or distributed backends for rateLimit(). |
| [`readBody`](#readbody) | `function` | Public | Streams and caches a bounded request body Buffer, failing immediately if maxBytes is exceeded or the request aborts. |
| [`ReadBodyOptions`](#readbodyoptions) | `interface` | Public | Options configuring the maximum byte limit when reading request bodies. |
| [`readJsonBody`](#readjsonbody) | `function` | Public | Reads, parses, and prototype-pollution-sanitizes a bounded JSON request body. |
| [`readTextBody`](#readtextbody) | `function` | Public | Reads and decodes a bounded request body string using explicit or Content-Type charset encoding. |
| [`requestTimeout`](#requesttimeout) | `function` | Public | Creates middleware enforcing a maximum execution duration for downstream handlers. |
| [`resolveClientIp`](#resolveclientip) | `function` | Public | Resolves the client IP address from socket metadata and X-Forwarded-For according to a ProxyTrustConfig. |
| [`resolveClientProtocol`](#resolveclientprotocol) | `function` | Public | Resolves the client protocol ('http' or 'https') from X-Forwarded-Proto when trusted or socket encryption state. |
| [`securityHeaders`](#securityheaders) | `function` | Public | Creates middleware that injects precompiled security headers onto responses and unwinds them onto thrown HttpErrors. |
| [`SecurityHeadersOptions`](#securityheadersoptions) | `interface` | Public | Configuration options controlling each HTTP security header emitted by compileSecurityHeaders and securityHeaders. |
| [`securityPreset`](#securitypreset) | `function` | Public | Composes securityHeaders, optional cors, and optional rateLimit into a single security middleware. |
| [`SecurityPresetOptions`](#securitypresetoptions) | `interface` | Public | Options object enabling, configuring, or disabling headers, CORS, and rate limiting in securityPreset(). |
| [`StrictTransportSecurityOptions`](#stricttransportsecurityoptions) | `interface` | Public | Options configuring the Strict-Transport-Security (HSTS) response header. |

### `compileProxyTrust`

- **Import:** `import { compileProxyTrust } from "@rovixjs-internal/security";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Compiles a ProxyTrustConfig into a synchronous IP predicate function.
- **Behavior & Lifecycle:** Booleans return constant predicates; functions are returned as-is; numbers return () => true (hop count handled in resolveClientIp); string arrays normalize '::ffff:' prefixes, strip IPv4 port suffixes, match '127.0.0.1' against '::1', and evaluate IPv4 CIDR masks; other values return () => false.
- **Returns:** Predicate (ip: string) => boolean.

```ts
export declare function compileProxyTrust(config?: ProxyTrustConfig): (ip: string) => boolean;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `config` | Optional | `ProxyTrustConfig` | ProxyTrustConfig = false (boolean, hop number, string[] of IPs/IPv4 CIDRs, or predicate). |

**Example:**

```ts
import { Readable } from "node:stream";
import { compileProxyTrust, resolveClientIp } from "@rovixjs-internal/security";

const trustMatcher = compileProxyTrust(["127.0.0.1", "10.0.0.0/8"]);
const req = {
  body: Readable.from([]),
  headers: { "x-forwarded-for": "203.0.113.5" },
  method: "GET",
  signal: new AbortController().signal,
  url: "/",
  raw: { socket: { remoteAddress: "10.0.0.2" } },
};
const ip = resolveClientIp(req, trustMatcher);
console.log(ip);
```

**Related APIs:** [`ProxyTrustConfig`](#proxytrustconfig) · [`ProxyTrustOptions`](#proxytrustoptions) · [`resolveClientIp`](#resolveclientip) · [`resolveClientProtocol`](#resolveclientprotocol)

### `compileSecurityHeaders`

- **Import:** `import { compileSecurityHeaders } from "@rovixjs-internal/security";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Compiles SecurityHeadersOptions into a frozen map of lowercase security header names and values.
- **Behavior & Lifecycle:** Emits 9 default headers (nosniff, DENY, no-referrer, COOP same-origin, CORP same-origin, origin-agent-cluster ?1, dns-prefetch off, download noopen, permitted-cross-domain none) unless set to false. COEP, HSTS, and CSP are only emitted when explicitly configured (not undefined or false).
- **Returns:** Frozen Readonly<Record<string, string>> of compiled headers.

```ts
export declare function compileSecurityHeaders(options?: SecurityHeadersOptions): Readonly<Record<string, string>>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `options` | Optional | `SecurityHeadersOptions` | SecurityHeadersOptions = {}. |

**Example:**

```ts
import { compileSecurityHeaders } from "@rovixjs-internal/security";

const headers = compileSecurityHeaders({ xContentTypeOptions: "nosniff", frameOptions: "DENY" });
```

**Related APIs:** [`SecurityHeadersOptions`](#securityheadersoptions) · [`defaultSecurityHeaders`](#defaultsecurityheaders) · [`securityHeaders`](#securityheaders)

### `ContentSecurityPolicyOptions`

- **Import:** `import type { ContentSecurityPolicyOptions } from "@rovixjs-internal/security";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Options configuring Content-Security-Policy or Report-Only header directives.
- **Behavior & Lifecycle:** Empty directive source arrays emit the bare directive name without trailing space.

```ts
export interface ContentSecurityPolicyOptions {
    readonly directives?: Readonly<Record<string, readonly string[] | string>> | undefined;
    readonly reportOnly?: boolean | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `directives` | Optional | `Readonly<Record<string, readonly string[] \| string>> \| undefined` | Optional directive map (string or readonly string[]); defaults to strict self-based directives when omitted. |
| `reportOnly` | Optional | `boolean \| undefined` | Optional boolean emitting 'content-security-policy-report-only' instead of 'content-security-policy' when true. |

**Related APIs:** [`SecurityHeadersOptions`](#securityheadersoptions) · [`compileSecurityHeaders`](#compilesecurityheaders)

### `cors`

- **Import:** `import { cors } from "@rovixjs-internal/security";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Creates CORS middleware enforcing origin checks, handling OPTIONS preflight responses, and attaching Access-Control headers to responses and HttpErrors.
- **Behavior & Lifecycle:** Extracts HttpRequest from context.request or context; passes through untouched when request, non-empty Origin header, or origin match is absent. Reflects requestOrigin unless origin is '*' with credentials=false; sets Vary: Origin (deduplicated) when not '*'. On OPTIONS preflight with access-control-request-method, short-circuits with 204 (reflecting access-control-request-headers if allowedHeaders is unset). On downstream HttpError, mutates error headers via cause.withHeaders() and rethrows.
- **Returns:** HttpMiddleware<TContext> returning frozen 204 preflight responses or frozen CORS-decorated responses.
- **Errors & Edge Cases:** Throws TypeError synchronously if credentials is true and origin is '*'. Propagates downstream errors.

```ts
export declare function cors<TContext>(options?: CorsOptions): HttpMiddleware<TContext>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `options` | Optional | `CorsOptions` | CorsOptions = {} (origin defaults to '*', credentials to false, methods to ['GET','HEAD','PUT','PATCH','POST','DELETE'], optional allowedHeaders, exposedHeaders, maxAge). |

**Example:**

```ts
import { createRouter } from "@rovixjs-internal/router";
import { cors } from "@rovixjs-internal/security";

const router = createRouter((r) => {
  r.use(cors({ origin: ["https://example.com"], credentials: true }));
});
void router;
```

**Related APIs:** [`CorsOptions`](#corsoptions) · [`CorsOrigin`](#corsorigin) · [`securityPreset`](#securitypreset)

### `CorsOptions`

- **Import:** `import type { CorsOptions } from "@rovixjs-internal/security";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Options object configuring allowed origins, methods, headers, credentials, and preflight cache age for cors().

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

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `allowedHeaders` | Optional | `readonly string[] \| string \| undefined` | Optional string or readonly string[] for Access-Control-Allow-Headers on preflight. |
| `credentials` | Optional | `boolean \| undefined` | Optional boolean emitting Access-Control-Allow-Credentials: true (cannot pair with origin: '*'). |
| `exposedHeaders` | Optional | `readonly string[] \| string \| undefined` | Optional string or readonly string[] for Access-Control-Expose-Headers. |
| `maxAge` | Optional | `number \| undefined` | Optional number of seconds for Access-Control-Max-Age on preflight. |
| `methods` | Optional | `readonly string[] \| string \| undefined` | Optional string or readonly string[] (defaults to GET, HEAD, PUT, PATCH, POST, DELETE). |
| `origin` | Optional | `CorsOrigin \| undefined` | Optional CorsOrigin matcher (defaults to '*'). |

**Related APIs:** [`cors`](#cors) · [`CorsOrigin`](#corsorigin) · [`SecurityPresetOptions`](#securitypresetoptions)

### `CorsOrigin`

- **Import:** `import type { CorsOrigin } from "@rovixjs-internal/security";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Allowed origin specification type supporting booleans, exact strings, string lists, RegExp, or async/sync predicates.
- **Behavior & Lifecycle:** true and '*' match any non-empty Origin; false rejects all; predicates receive the trimmed request Origin header.

```ts
export type CorsOrigin = boolean | string | readonly string[] | RegExp | ((origin: string) => boolean | Promise<boolean>);
```

**Related APIs:** [`cors`](#cors) · [`CorsOptions`](#corsoptions)

### `csrf`

- **Import:** `import { csrf } from "@rovixjs-internal/security";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Creates Double Submit Cookie CSRF middleware using constant-time token comparison and automatic cookie issuance.
- **Behavior & Lifecycle:** Extracts HttpRequest from context.request or context. Parses Cookie header; if cookieToken is missing/blank, generates one via generateCsrfToken(). For methods outside ignoredMethods, extracts submitted token from options.getToken(context) or trimmed x-csrf-token/x-xsrf-token header and compares UTF-8 buffers with timingSafeEqual. Appends Set-Cookie onto the frozen response only when a new token was generated and next() resolves.
- **Returns:** HttpMiddleware<TContext> validating tokens on unsafe methods and setting a cookie when missing.
- **Errors & Edge Cases:** Throws ForbiddenError with code 'ROVIX_CSRF_MISSING' when submitted token is missing/empty or 'ROVIX_CSRF_INVALID' on mismatch; decodeURIComponent throws URIError on malformed cookie percent-encoding.

```ts
export declare function csrf<TContext>(options?: CsrfOptions): HttpMiddleware<TContext>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `options` | Optional | `CsrfOptions` | CsrfOptions = {} (cookie defaults to { name: 'rvx-csrf', path: '/', sameSite: 'lax', secure: true }; ignoredMethods defaults to ['GET','HEAD','OPTIONS']; optional getToken). |

**Example:**

```ts
import { createRouter } from "@rovixjs-internal/router";
import { csrf, generateCsrfToken } from "@rovixjs-internal/security";

const token = generateCsrfToken();
const router = createRouter((r) => {
  r.use(csrf());
  r.get("/csrf", (ctx) => ctx.json({ token }));
});
void router;
```

**Related APIs:** [`CsrfOptions`](#csrfoptions) · [`CsrfCookieOptions`](#csrfcookieoptions) · [`generateCsrfToken`](#generatecsrftoken)

### `CsrfCookieOptions`

- **Import:** `import type { CsrfCookieOptions } from "@rovixjs-internal/security";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Cookie attribute configuration for the CSRF token cookie issued by csrf().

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

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `domain` | Optional | `string \| undefined` | Optional Cookie Domain attribute. |
| `httpOnly` | Optional | `boolean \| undefined` | Optional boolean; emits HttpOnly only when strictly true. |
| `maxAge` | Optional | `number \| undefined` | Optional Max-Age in seconds. |
| `name` | Optional | `string \| undefined` | Cookie name (defaults to 'rvx-csrf'). |
| `path` | Optional | `string \| undefined` | Cookie Path (defaults to '/'). |
| `sameSite` | Optional | `"lax" \| "none" \| "strict" \| undefined` | 'lax' \| 'none' \| 'strict' (defaults to 'lax'). |
| `secure` | Optional | `boolean \| undefined` | Optional boolean; emits Secure unless strictly false. |

**Related APIs:** [`CsrfOptions`](#csrfoptions) · [`csrf`](#csrf)

### `CsrfOptions`

- **Import:** `import type { CsrfOptions } from "@rovixjs-internal/security";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Configuration object for csrf() middleware.

```ts
export interface CsrfOptions {
    readonly cookie?: CsrfCookieOptions | undefined;
    readonly getToken?: ((context: unknown) => string | undefined | Promise<string | undefined>) | undefined;
    readonly ignoredMethods?: readonly string[] | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `cookie` | Optional | `CsrfCookieOptions \| undefined` | Optional CsrfCookieOptions. |
| `getToken` | Optional | `((context: unknown) => string \| undefined \| Promise<string \| undefined>) \| undefined` | Optional (context: unknown) => string \| undefined \| Promise<string \| undefined> custom submitted-token extractor. |
| `ignoredMethods` | Optional | `readonly string[] \| undefined` | Optional readonly string[] of safe HTTP methods bypassing verification (defaults to ['GET', 'HEAD', 'OPTIONS']). |

**Related APIs:** [`csrf`](#csrf) · [`CsrfCookieOptions`](#csrfcookieoptions) · [`generateCsrfToken`](#generatecsrftoken)

### `defaultMaxBodyBytes`

- **Import:** `import { defaultMaxBodyBytes } from "@rovixjs-internal/security";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Default maximum request body size in bytes (1048576 / 1 MiB) re-exported from @rovixjs-internal/http.
- **Behavior & Lifecycle:** Equals DEFAULT_MAX_BODY_BYTES (1_048_576).

```ts
export declare const defaultMaxBodyBytes = 1048576;
```

**Related APIs:** [`ReadBodyOptions`](#readbodyoptions) · [`readBody`](#readbody) · [`readTextBody`](#readtextbody) · [`readJsonBody`](#readjsonbody)

### `defaultSecurityHeaders`

- **Import:** `import { defaultSecurityHeaders } from "@rovixjs-internal/security";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Precomputed frozen header record returned by compileSecurityHeaders({}).
- **Behavior & Lifecycle:** Contains the 9 default security headers and excludes opt-in COEP, HSTS, and CSP headers.

```ts
export declare const defaultSecurityHeaders: Readonly<Record<string, string>>;
```

**Related APIs:** [`compileSecurityHeaders`](#compilesecurityheaders) · [`securityHeaders`](#securityheaders) · [`SecurityHeadersOptions`](#securityheadersoptions)

### `generateCsrfToken`

- **Import:** `import { generateCsrfToken } from "@rovixjs-internal/security";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Generates a cryptographically random CSRF token string.
- **Returns:** 64-character lowercase hex string created from crypto.randomBytes(32).

```ts
export declare function generateCsrfToken(): string;
```

**Example:**

```ts
import { generateCsrfToken } from "@rovixjs-internal/security";

const csrfToken = generateCsrfToken();
```

**Related APIs:** [`csrf`](#csrf) · [`CsrfOptions`](#csrfoptions)

### `MemoryRateLimitStore`

- **Import:** `import { MemoryRateLimitStore } from "@rovixjs-internal/security";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** In-memory fixed-window RateLimitStore implementation with periodic unref'd expiration sweeps.
- **Behavior & Lifecycle:** Tracks per-key { count, resetTime } buckets reset when Date.now() >= resetTime. increment() computes isLimited = count > maxRequests and remaining = max(0, maxRequests - count); reset(key) deletes a bucket; dispose() clears the unref'd sweep timer and clears all buckets.

```ts
export declare class MemoryRateLimitStore implements RateLimitStore {
    #private;
    constructor(cleanupIntervalMs?: number);
    increment(key: string, windowMs: number, maxRequests: number): RateLimitResult;
    reset(key: string): void;
    dispose(): void;
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `cleanupIntervalMs` | Optional | `number` | Periodic sweep interval in milliseconds for expired keys (call dispose() when shutting down). |

**Members:**

| Member | Kind | Type / Signature | Description |
| --- | --- | --- | --- |
| `increment` | method | `increment(key: string, windowMs: number, maxRequests: number): RateLimitResult` | Atomically increments request counter for key within windowMs and returns remaining quota & resetAt. |
| `reset` | method | `reset(key: string): void` | Clears rate-limit counters for a single client/key. |
| `dispose` | method | `dispose(): void` | Stops internal cleanup interval timers so tests and processes exit cleanly. |

**Example:**

```ts
import { MemoryRateLimitStore } from "@rovixjs-internal/security";

const store = new MemoryRateLimitStore();
const decision = store.increment("127.0.0.1", 60_000, 100);
store.dispose();
```

**Related APIs:** [`RateLimitStore`](#ratelimitstore) · [`RateLimitResult`](#ratelimitresult) · [`rateLimit`](#ratelimit)

### `ProxyTrustConfig`

- **Import:** `import type { ProxyTrustConfig } from "@rovixjs-internal/security";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Policy type defining how upstream reverse proxies are trusted for client IP and protocol extraction.
- **Behavior & Lifecycle:** Accepts boolean, trusted hop count number, readonly string[] of IPs/IPv4 CIDRs, or (ip: string) => boolean predicate.

```ts
export type ProxyTrustConfig = boolean | number | readonly string[] | ((ip: string) => boolean);
```

**Related APIs:** [`ProxyTrustOptions`](#proxytrustoptions) · [`compileProxyTrust`](#compileproxytrust) · [`resolveClientIp`](#resolveclientip) · [`resolveClientProtocol`](#resolveclientprotocol)

### `ProxyTrustOptions`

- **Import:** `import type { ProxyTrustOptions } from "@rovixjs-internal/security";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Shared option interface carrying an optional trustProxy policy.

```ts
export interface ProxyTrustOptions {
    readonly trustProxy?: ProxyTrustConfig | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `trustProxy` | Optional | `ProxyTrustConfig \| undefined` | Optional ProxyTrustConfig policy. |

**Related APIs:** [`ProxyTrustConfig`](#proxytrustconfig) · [`RateLimitOptions`](#ratelimitoptions) · [`resolveClientIp`](#resolveclientip)

### `rateLimit`

- **Import:** `import { rateLimit } from "@rovixjs-internal/security";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Creates rate-limiting middleware tracking request counts per key and emitting standard RateLimit-* headers.
- **Behavior & Lifecycle:** Checks skip(context) first; derives key from keyGenerator(context) or resolveClientIp(request, trustProxy) (defaulting to '127.0.0.1' if no request exists); increments store and converts resetMs via Math.ceil(resetMs / 1000). Sets ratelimit-limit, ratelimit-remaining, and ratelimit-reset.
- **Returns:** HttpMiddleware<TContext> enforcing limits and merging ratelimit-* headers onto frozen responses.
- **Errors & Edge Cases:** Throws TooManyRequestsError (code 'ROVIX_RATE_LIMITED') with ratelimit-* and retry-after (>= 1s) headers when result.isLimited is true.

```ts
export declare function rateLimit<TContext>(options?: RateLimitOptions<TContext>): HttpMiddleware<TContext>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `options` | Optional | `RateLimitOptions<TContext>` | RateLimitOptions<TContext> = {} (windowMs default 60000, maxRequests default 100, store defaults to new MemoryRateLimitStore(), message default 'Too many requests, please try again later.', trustProxy default false). |

**Example:**

```ts
import { createRouter } from "@rovixjs-internal/router";
import { MemoryRateLimitStore, rateLimit } from "@rovixjs-internal/security";

const store = new MemoryRateLimitStore();
const router = createRouter((r) => {
  r.use(rateLimit({ maxRequests: 60, windowMs: 60_000, store }));
});
store.dispose();
void router;
```

**Related APIs:** [`RateLimitOptions`](#ratelimitoptions) · [`RateLimitStore`](#ratelimitstore) · [`RateLimitResult`](#ratelimitresult) · [`MemoryRateLimitStore`](#memoryratelimitstore) · [`resolveClientIp`](#resolveclientip) · [`securityPreset`](#securitypreset)

### `RateLimitOptions`

- **Import:** `import type { RateLimitOptions } from "@rovixjs-internal/security";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Configuration options for rateLimit() middleware.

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

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `keyGenerator` | Optional | `((context: TContext) => Promise<string> \| string) \| undefined` | Optional (context: TContext) => Promise<string> \| string key override. |
| `maxRequests` | Optional | `number \| undefined` | Optional request limit per window (defaults to 100). |
| `message` | Optional | `string \| undefined` | Optional 429 error message (defaults to 'Too many requests, please try again later.'). |
| `skip` | Optional | `((context: TContext) => boolean \| Promise<boolean>) \| undefined` | Optional (context: TContext) => boolean \| Promise<boolean> predicate bypassing rate limiting. |
| `store` | Optional | `RateLimitStore \| undefined` | Optional RateLimitStore backend (defaults to a new MemoryRateLimitStore()). |
| `trustProxy` | Optional | `ProxyTrustConfig \| undefined` | Optional ProxyTrustConfig passed to resolveClientIp (defaults to false). |
| `windowMs` | Optional | `number \| undefined` | Optional window duration in milliseconds (defaults to 60000). |

**Related APIs:** [`rateLimit`](#ratelimit) · [`RateLimitStore`](#ratelimitstore) · [`MemoryRateLimitStore`](#memoryratelimitstore) · [`ProxyTrustConfig`](#proxytrustconfig)

### `RateLimitResult`

- **Import:** `import type { RateLimitResult } from "@rovixjs-internal/security";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Decision payload returned by RateLimitStore.increment() describing remaining quota and reset timing.

```ts
export interface RateLimitResult {
    readonly isLimited: boolean;
    readonly limit: number;
    readonly remaining: number;
    readonly resetMs: number;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `isLimited` | Required | `boolean` | Whether the caller exceeded maxRequests. |
| `limit` | Required | `number` | Configured request limit for the window. |
| `remaining` | Required | `number` | Non-negative remaining request quota in the current window. |
| `resetMs` | Required | `number` | Milliseconds until the current window resets. |

**Related APIs:** [`RateLimitStore`](#ratelimitstore) · [`MemoryRateLimitStore`](#memoryratelimitstore) · [`rateLimit`](#ratelimit)

### `RateLimitStore`

- **Import:** `import type { RateLimitStore } from "@rovixjs-internal/security";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Pluggable persistence contract enabling in-memory or distributed backends for rateLimit().

```ts
export interface RateLimitStore {
    dispose?(): Promise<void> | void;
    increment(key: string, windowMs: number, maxRequests: number): Promise<RateLimitResult> | RateLimitResult;
    reset?(key: string): Promise<void> | void;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `dispose` | Optional | `() => Promise<void> \| void` | Optional () => Promise<void> \| void cleanup method. |
| `increment` | Required | `(key: string, windowMs: number, maxRequests: number) => Promise<RateLimitResult> \| RateLimitResult` | Required (key: string, windowMs: number, maxRequests: number) => Promise<RateLimitResult> \| RateLimitResult method. |
| `reset` | Optional | `(key: string) => Promise<void> \| void` | Optional (key: string) => Promise<void> \| void method clearing a key's bucket. |

**Related APIs:** [`MemoryRateLimitStore`](#memoryratelimitstore) · [`rateLimit`](#ratelimit) · [`RateLimitResult`](#ratelimitresult) · [`RateLimitOptions`](#ratelimitoptions)

### `readBody`

- **Import:** `import { readBody } from "@rovixjs-internal/security";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Streams and caches a bounded request body Buffer, failing immediately if maxBytes is exceeded or the request aborts.
- **Behavior & Lifecycle:** Delegates to @rovixjs-internal/http readBodyBuffer, caching the Buffer and in-flight promise per request in a WeakMap and checking content-length plus cumulative chunk bytes.
- **Returns:** Promise<Buffer> containing the request body.
- **Errors & Edge Cases:** Throws PayloadTooLargeError (ROVIX_BODY_TOO_LARGE) when exceeding maxBytes and RequestTimeoutError (ROVIX_REQUEST_ABORTED) if request.signal.aborted is true.

```ts
export declare function readBody(request: HttpRequest, options?: ReadBodyOptions): Promise<Buffer>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `request` | Required | `HttpRequest` | HttpRequest whose body AsyncIterable is read. |
| `options` | Optional | `ReadBodyOptions` | ReadBodyOptions = {} (maxBytes defaults to 1048576). |

**Related APIs:** [`ReadBodyOptions`](#readbodyoptions) · [`defaultMaxBodyBytes`](#defaultmaxbodybytes) · [`readTextBody`](#readtextbody) · [`readJsonBody`](#readjsonbody)

### `ReadBodyOptions`

- **Import:** `import type { ReadBodyOptions } from "@rovixjs-internal/security";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Options configuring the maximum byte limit when reading request bodies.

```ts
export interface ReadBodyOptions {
    readonly maxBytes?: number | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `maxBytes` | Optional | `number \| undefined` | Optional maximum byte count (defaults to defaultMaxBodyBytes = 1048576). |

**Related APIs:** [`defaultMaxBodyBytes`](#defaultmaxbodybytes) · [`readBody`](#readbody) · [`readTextBody`](#readtextbody) · [`readJsonBody`](#readjsonbody)

### `readJsonBody`

- **Import:** `import { readJsonBody } from "@rovixjs-internal/security";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Reads, parses, and prototype-pollution-sanitizes a bounded JSON request body.
- **Behavior & Lifecycle:** Delegates to @rovixjs-internal/http readJsonBody, caching the parsed JSON result per request.
- **Returns:** Promise<T> containing parsed JSON with '__proto__', 'constructor', and 'prototype' keys stripped into null-prototype objects.
- **Errors & Edge Cases:** Throws PayloadTooLargeError (ROVIX_BODY_TOO_LARGE), RequestTimeoutError (ROVIX_REQUEST_ABORTED), or BadRequestError (ROVIX_UNSUPPORTED_ENCODING, ROVIX_BODY_EMPTY on blank body, ROVIX_INVALID_JSON on syntax error).

```ts
export declare function readJsonBody<T = unknown>(request: HttpRequest, options?: ReadBodyOptions): Promise<T>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `request` | Required | `HttpRequest` | HttpRequest to read. |
| `options` | Optional | `ReadBodyOptions` | ReadBodyOptions = {} (maxBytes defaults to 1048576). |

**Related APIs:** [`ReadBodyOptions`](#readbodyoptions) · [`readBody`](#readbody) · [`readTextBody`](#readtextbody) · [`defaultMaxBodyBytes`](#defaultmaxbodybytes)

### `readTextBody`

- **Import:** `import { readTextBody } from "@rovixjs-internal/security";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Reads and decodes a bounded request body string using explicit or Content-Type charset encoding.
- **Behavior & Lifecycle:** Delegates to @rovixjs-internal/http readTextBody, validating encoding against supported Node encodings.
- **Returns:** Promise<string> (empty string when body length is 0).
- **Errors & Edge Cases:** Throws PayloadTooLargeError (ROVIX_BODY_TOO_LARGE), RequestTimeoutError (ROVIX_REQUEST_ABORTED), or BadRequestError (ROVIX_UNSUPPORTED_ENCODING).

```ts
export declare function readTextBody(request: HttpRequest, options?: ReadBodyOptions & {
    readonly encoding?: BufferEncoding | undefined;
}): Promise<string>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `request` | Required | `HttpRequest` | HttpRequest to read. |
| `options` | Optional | `ReadBodyOptions & { readonly encoding?: BufferEncoding \| undefined; }` | ReadBodyOptions & { readonly encoding?: BufferEncoding } = {} (maxBytes defaults to 1048576; encoding defaults to Content-Type charset or 'utf8'). |

**Related APIs:** [`ReadBodyOptions`](#readbodyoptions) · [`readBody`](#readbody) · [`readJsonBody`](#readjsonbody) · [`defaultMaxBodyBytes`](#defaultmaxbodybytes)

### `requestTimeout`

- **Import:** `import { requestTimeout } from "@rovixjs-internal/security";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Creates middleware enforcing a maximum execution duration for downstream handlers.
- **Behavior & Lifecycle:** Schedules an unref'd setTimeout per invocation, races it against next(), and clears the timer in finally. Does not abort request.signal.
- **Returns:** HttpMiddleware<TContext> racing next() against the timeout timer.
- **Errors & Edge Cases:** Throws TypeError at setup if timeoutMs is non-finite or <= 0; rejects with RequestTimeoutError (ROVIX_REQUEST_TIMEOUT) when timed out.

```ts
export declare function requestTimeout<TContext>(timeoutMs: number): HttpMiddleware<TContext>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `timeoutMs` | Required | `number` | Positive finite number of milliseconds. |

**Example:**

```ts
import { createRouter } from "@rovixjs-internal/router";
import { requestTimeout } from "@rovixjs-internal/security";

const router = createRouter((r) => {
  r.use(requestTimeout(5_000));
});
void router;
```

**Related APIs:** [`readBody`](#readbody) · [`securityPreset`](#securitypreset)

### `resolveClientIp`

- **Import:** `import { resolveClientIp } from "@rovixjs-internal/security";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Resolves the client IP address from socket metadata and X-Forwarded-For according to a ProxyTrustConfig.
- **Behavior & Lifecycle:** Returns raw socket IP directly when trustConfig is false or x-forwarded-for is missing/blank. When trustConfig is true, returns the leftmost hop; when a number n, steps back Math.max(1, n) hops from the right; when a predicate or IP/CIDR list, verifies socket IP is trusted and walks hops right-to-left returning the first untrusted hop (or hops[0] if all are trusted).
- **Returns:** Resolved client IP string.

```ts
export declare function resolveClientIp(request: HttpRequest, trustConfig?: ProxyTrustConfig): string;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `request` | Required | `HttpRequest` | HttpRequest (reads raw.socket.remoteAddress, defaulting to '127.0.0.1', and x-forwarded-for). |
| `trustConfig` | Optional | `ProxyTrustConfig` | ProxyTrustConfig = false. |

**Example:**

```ts
import { resolveClientIp, type ProxyTrustConfig } from "@rovixjs-internal/security";
import type { HttpRequest } from "@rovixjs-internal/http";

function getIp(req: HttpRequest, trust: ProxyTrustConfig): string {
  return resolveClientIp(req, trust);
}
```

**Related APIs:** [`ProxyTrustConfig`](#proxytrustconfig) · [`compileProxyTrust`](#compileproxytrust) · [`resolveClientProtocol`](#resolveclientprotocol) · [`rateLimit`](#ratelimit)

### `resolveClientProtocol`

- **Import:** `import { resolveClientProtocol } from "@rovixjs-internal/security";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Resolves the client protocol ('http' or 'https') from X-Forwarded-Proto when trusted or socket encryption state.
- **Behavior & Lifecycle:** When trustConfig !== false (including numeric 0 or empty array), parses the first comma-separated x-forwarded-proto token case-insensitively if 'http' or 'https'; otherwise returns 'https' iff request.raw.socket.encrypted === true, else 'http'.
- **Returns:** 'http' or 'https'.

```ts
export declare function resolveClientProtocol(request: HttpRequest, trustConfig?: ProxyTrustConfig): "http" | "https";
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `request` | Required | `HttpRequest` | HttpRequest (reads x-forwarded-proto and raw.socket.encrypted). |
| `trustConfig` | Optional | `ProxyTrustConfig` | ProxyTrustConfig = false. |

**Example:**

```ts
import { resolveClientProtocol, type ProxyTrustConfig } from "@rovixjs-internal/security";
import type { HttpRequest } from "@rovixjs-internal/http";

function getScheme(req: HttpRequest, trust: ProxyTrustConfig): "http" | "https" {
  return resolveClientProtocol(req, trust);
}
```

**Related APIs:** [`ProxyTrustConfig`](#proxytrustconfig) · [`resolveClientIp`](#resolveclientip) · [`compileProxyTrust`](#compileproxytrust)

### `securityHeaders`

- **Import:** `import { securityHeaders } from "@rovixjs-internal/security";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Creates middleware that injects precompiled security headers onto responses and unwinds them onto thrown HttpErrors.
- **Behavior & Lifecycle:** Precompiles headers once at creation. Existing response.headers override compiled defaults on normal returns; on downstream HttpError, attaches compiled headers via cause.withHeaders(compiled) and rethrows.
- **Returns:** HttpMiddleware<TContext> merging compiled headers under response.headers.
- **Errors & Edge Cases:** Propagates downstream errors.

```ts
export declare function securityHeaders<TContext>(options?: SecurityHeadersOptions): HttpMiddleware<TContext>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `options` | Optional | `SecurityHeadersOptions` | SecurityHeadersOptions = {}. |

**Example:**

```ts
import { createRouter } from "@rovixjs-internal/router";
import { securityHeaders } from "@rovixjs-internal/security";

const router = createRouter((r) => {
  r.use(securityHeaders({ frameOptions: "DENY", xContentTypeOptions: "nosniff" }));
});
void router;
```

**Related APIs:** [`compileSecurityHeaders`](#compilesecurityheaders) · [`defaultSecurityHeaders`](#defaultsecurityheaders) · [`SecurityHeadersOptions`](#securityheadersoptions) · [`securityPreset`](#securitypreset)

### `SecurityHeadersOptions`

- **Import:** `import type { SecurityHeadersOptions } from "@rovixjs-internal/security";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Configuration options controlling each HTTP security header emitted by compileSecurityHeaders and securityHeaders.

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

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `contentSecurityPolicy` | Optional | `ContentSecurityPolicyOptions \| false \| undefined` | ContentSecurityPolicyOptions \| false \| undefined (opt-in). |
| `crossOriginEmbedderPolicy` | Optional | `"credentialless" \| "require-corp" \| "unsafe-none" \| false \| undefined` | 'credentialless' \| 'require-corp' \| 'unsafe-none' \| false \| undefined (opt-in). |
| `crossOriginOpenerPolicy` | Optional | `"same-origin" \| "same-origin-allow-popups" \| "unsafe-none" \| false \| undefined` | 'same-origin' \| 'same-origin-allow-popups' \| 'unsafe-none' \| false \| undefined (default 'same-origin'). |
| `crossOriginResourcePolicy` | Optional | `"cross-origin" \| "same-origin" \| "same-site" \| false \| undefined` | 'cross-origin' \| 'same-origin' \| 'same-site' \| false \| undefined (default 'same-origin'). |
| `dnsPrefetchControl` | Optional | `"off" \| "on" \| false \| undefined` | 'off' \| 'on' \| false \| undefined (default 'off'). |
| `downloadOptions` | Optional | `"noopen" \| false \| undefined` | 'noopen' \| false \| undefined (default 'noopen'). |
| `frameOptions` | Optional | `"DENY" \| "SAMEORIGIN" \| false \| undefined` | 'DENY' \| 'SAMEORIGIN' \| false \| undefined (default 'DENY'). |
| `originAgentCluster` | Optional | `boolean \| undefined` | boolean \| undefined (emits '?1' unless false). |
| `permittedCrossDomainPolicies` | Optional | `"all" \| "by-content-type" \| "master-only" \| "none" \| false \| undefined` | 'all' \| 'by-content-type' \| 'master-only' \| 'none' \| false \| undefined (default 'none'). |
| `referrerPolicy` | Optional | `"no-referrer" \| "no-referrer-when-downgrade" \| "origin" \| "origin-when-cross-origin" \| "same-origin" \| "strict-origin" \| "strict-origin-when-cross-origin" \| "unsafe-url" \| false \| undefined` | Referrer policy value or false \| undefined (default 'no-referrer'). |
| `strictTransportSecurity` | Optional | `StrictTransportSecurityOptions \| false \| undefined` | StrictTransportSecurityOptions \| false \| undefined (opt-in). |
| `xContentTypeOptions` | Optional | `"nosniff" \| false \| undefined` | 'nosniff' \| false \| undefined (default 'nosniff'). |

**Related APIs:** [`compileSecurityHeaders`](#compilesecurityheaders) · [`securityHeaders`](#securityheaders) · [`ContentSecurityPolicyOptions`](#contentsecuritypolicyoptions) · [`StrictTransportSecurityOptions`](#stricttransportsecurityoptions)

### `securityPreset`

- **Import:** `import { securityPreset } from "@rovixjs-internal/security";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Composes securityHeaders, optional cors, and optional rateLimit into a single security middleware.
- **Returns:** HttpMiddleware<TContext> running enabled middleware in order [securityHeaders, cors, rateLimit] via composeMiddleware.
- **Errors & Edge Cases:** Throws TypeError synchronously if cors is given origin: '*' with credentials: true; propagates runtime errors from composed middleware.

```ts
export declare function securityPreset<TContext>(options?: SecurityPresetOptions<TContext>): HttpMiddleware<TContext>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `options` | Optional | `SecurityPresetOptions<TContext>` | SecurityPresetOptions<TContext> = {} (headers enabled by default unless false; cors and rateLimit included only when defined and not false). |

**Example:**

```ts
import { createNodeHttpApplication } from "@rovixjs-internal/node";
import { securityPreset } from "@rovixjs-internal/security";

const app = createNodeHttpApplication();
app.use(securityPreset({
  cors: { origin: ["https://app.example.com"] },
  rateLimit: { maxRequests: 100, windowMs: 60_000 },
}));
```

**Related APIs:** [`SecurityPresetOptions`](#securitypresetoptions) · [`securityHeaders`](#securityheaders) · [`cors`](#cors) · [`rateLimit`](#ratelimit)

### `SecurityPresetOptions`

- **Import:** `import type { SecurityPresetOptions } from "@rovixjs-internal/security";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Options object enabling, configuring, or disabling headers, CORS, and rate limiting in securityPreset().

```ts
export interface SecurityPresetOptions<TContext = unknown> {
    readonly cors?: CorsOptions | false | undefined;
    readonly headers?: SecurityHeadersOptions | false | undefined;
    readonly rateLimit?: RateLimitOptions<TContext> | false | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `cors` | Optional | `CorsOptions \| false \| undefined` | Optional CorsOptions \| false (disabled when omitted or false). |
| `headers` | Optional | `SecurityHeadersOptions \| false \| undefined` | Optional SecurityHeadersOptions \| false (enabled with defaults when omitted; disabled when false). |
| `rateLimit` | Optional | `RateLimitOptions<TContext> \| false \| undefined` | Optional RateLimitOptions<TContext> \| false (disabled when omitted or false). |

**Related APIs:** [`securityPreset`](#securitypreset) · [`CorsOptions`](#corsoptions) · [`SecurityHeadersOptions`](#securityheadersoptions) · [`RateLimitOptions`](#ratelimitoptions)

### `StrictTransportSecurityOptions`

- **Import:** `import type { StrictTransportSecurityOptions } from "@rovixjs-internal/security";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Options configuring the Strict-Transport-Security (HSTS) response header.

```ts
export interface StrictTransportSecurityOptions {
    readonly includeSubDomains?: boolean | undefined;
    readonly maxAge?: number | undefined;
    readonly preload?: boolean | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `includeSubDomains` | Optional | `boolean \| undefined` | Optional boolean; appends 'includeSubDomains' unless strictly false. |
| `maxAge` | Optional | `number \| undefined` | Optional max-age seconds (defaults to 15552000). |
| `preload` | Optional | `boolean \| undefined` | Optional boolean; appends 'preload' only when strictly true. |

**Related APIs:** [`SecurityHeadersOptions`](#securityheadersoptions) · [`compileSecurityHeaders`](#compilesecurityheaders)
