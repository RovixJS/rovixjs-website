// AUTO-GENERATED from docs/api-reference/API_VALIDATION_SECURITY.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "api-validation-security",
  "title": "API Reference — Validation & Security",
  "section": "API Reference",
  "description": "Complete AST-verified symbol reference for @rovixjs-internal/validation and @rovixjs-internal/security (48 exports).",
  "keywords": [
    "api",
    "validation",
    "security",
    "createValidationMiddleware",
    "securityPreset",
    "rateLimit"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "packages-covered",
      "text": "Packages Covered",
      "level": 2
    },
    {
      "id": "@rovixjs-internalvalidation",
      "text": "`@rovixjs-internal/validation`",
      "level": 2
    },
    {
      "id": "compilevalidator",
      "text": "`compileValidator`",
      "level": 3
    },
    {
      "id": "createvalidationmiddleware",
      "text": "`createValidationMiddleware`",
      "level": 3
    },
    {
      "id": "getvalidateddata",
      "text": "`getValidatedData`",
      "level": 3
    },
    {
      "id": "isstandardschema",
      "text": "`isStandardSchema`",
      "level": 3
    },
    {
      "id": "requestvalidationoptions",
      "text": "`RequestValidationOptions`",
      "level": 3
    },
    {
      "id": "schemavalidator",
      "text": "`SchemaValidator`",
      "level": 3
    },
    {
      "id": "standardschemav1",
      "text": "`StandardSchemaV1`",
      "level": 3
    },
    {
      "id": "standardschemav1issue",
      "text": "`StandardSchemaV1Issue`",
      "level": 3
    },
    {
      "id": "standardschemav1result",
      "text": "`StandardSchemaV1Result`",
      "level": 3
    },
    {
      "id": "validatedcontext",
      "text": "`ValidatedContext`",
      "level": 3
    },
    {
      "id": "validatedrequestdata",
      "text": "`ValidatedRequestData`",
      "level": 3
    },
    {
      "id": "validaterequest",
      "text": "`validateRequest`",
      "level": 3
    },
    {
      "id": "validationerror",
      "text": "`ValidationError`",
      "level": 3
    },
    {
      "id": "validationissue",
      "text": "`ValidationIssue`",
      "level": 3
    },
    {
      "id": "validationresult",
      "text": "`ValidationResult`",
      "level": 3
    },
    {
      "id": "validationschema",
      "text": "`ValidationSchema`",
      "level": 3
    },
    {
      "id": "validatorfunction",
      "text": "`ValidatorFunction`",
      "level": 3
    },
    {
      "id": "@rovixjs-internalsecurity",
      "text": "`@rovixjs-internal/security`",
      "level": 2
    },
    {
      "id": "compileproxytrust",
      "text": "`compileProxyTrust`",
      "level": 3
    },
    {
      "id": "compilesecurityheaders",
      "text": "`compileSecurityHeaders`",
      "level": 3
    },
    {
      "id": "contentsecuritypolicyoptions",
      "text": "`ContentSecurityPolicyOptions`",
      "level": 3
    },
    {
      "id": "cors",
      "text": "`cors`",
      "level": 3
    },
    {
      "id": "corsoptions",
      "text": "`CorsOptions`",
      "level": 3
    },
    {
      "id": "corsorigin",
      "text": "`CorsOrigin`",
      "level": 3
    },
    {
      "id": "csrf",
      "text": "`csrf`",
      "level": 3
    },
    {
      "id": "csrfcookieoptions",
      "text": "`CsrfCookieOptions`",
      "level": 3
    },
    {
      "id": "csrfoptions",
      "text": "`CsrfOptions`",
      "level": 3
    },
    {
      "id": "defaultmaxbodybytes",
      "text": "`defaultMaxBodyBytes`",
      "level": 3
    },
    {
      "id": "defaultsecurityheaders",
      "text": "`defaultSecurityHeaders`",
      "level": 3
    },
    {
      "id": "generatecsrftoken",
      "text": "`generateCsrfToken`",
      "level": 3
    },
    {
      "id": "memoryratelimitstore",
      "text": "`MemoryRateLimitStore`",
      "level": 3
    },
    {
      "id": "proxytrustconfig",
      "text": "`ProxyTrustConfig`",
      "level": 3
    },
    {
      "id": "proxytrustoptions",
      "text": "`ProxyTrustOptions`",
      "level": 3
    },
    {
      "id": "ratelimit",
      "text": "`rateLimit`",
      "level": 3
    },
    {
      "id": "ratelimitoptions",
      "text": "`RateLimitOptions`",
      "level": 3
    },
    {
      "id": "ratelimitresult",
      "text": "`RateLimitResult`",
      "level": 3
    },
    {
      "id": "ratelimitstore",
      "text": "`RateLimitStore`",
      "level": 3
    },
    {
      "id": "readbody",
      "text": "`readBody`",
      "level": 3
    },
    {
      "id": "readbodyoptions",
      "text": "`ReadBodyOptions`",
      "level": 3
    },
    {
      "id": "readjsonbody",
      "text": "`readJsonBody`",
      "level": 3
    },
    {
      "id": "readtextbody",
      "text": "`readTextBody`",
      "level": 3
    },
    {
      "id": "requesttimeout",
      "text": "`requestTimeout`",
      "level": 3
    },
    {
      "id": "resolveclientip",
      "text": "`resolveClientIp`",
      "level": 3
    },
    {
      "id": "resolveclientprotocol",
      "text": "`resolveClientProtocol`",
      "level": 3
    },
    {
      "id": "securityheaders",
      "text": "`securityHeaders`",
      "level": 3
    },
    {
      "id": "securityheadersoptions",
      "text": "`SecurityHeadersOptions`",
      "level": 3
    },
    {
      "id": "securitypreset",
      "text": "`securityPreset`",
      "level": 3
    },
    {
      "id": "securitypresetoptions",
      "text": "`SecurityPresetOptions`",
      "level": 3
    },
    {
      "id": "stricttransportsecurityoptions",
      "text": "`StrictTransportSecurityOptions`",
      "level": 3
    }
  ],
  "sections": [
    {
      "title": "Packages Covered",
      "table": {
        "headers": [
          "Package",
          "Canonical",
          "Re-exports",
          "Total AST",
          "Status",
          "Role"
        ],
        "rows": [
          [
            "`@rovixjs-internal/validation`",
            "17",
            "0",
            "17",
            "Implemented",
            "Standard Schema v1 compiler, validation middleware, getValidatedData, and ValidationError."
          ],
          [
            "`@rovixjs-internal/security`",
            "31",
            "0",
            "31",
            "Implemented",
            "Defense-in-depth securityPreset, CSP/HSTS headers, CORS, CSRF, rate limiting, and proxy trust utilities."
          ]
        ]
      }
    },
    {
      "title": "`@rovixjs-internal/validation`",
      "text": "Standard Schema v1 compiler, validation middleware, getValidatedData, and ValidationError. Total AST-verified exports: **17** (**17** canonical, **0** re-exports).",
      "table": {
        "headers": [
          "Symbol",
          "Kind",
          "Stability",
          "Summary"
        ],
        "rows": [
          [
            "[`compileValidator`](#compilevalidator)",
            "`function`",
            "Public",
            "Adapts a StandardSchemaV1, ValidationSchema, or ValidatorFunction into a uniform async validation function."
          ],
          [
            "[`createValidationMiddleware`](#createvalidationmiddleware)",
            "`function`",
            "Public",
            "Builds HTTP middleware that validates request body, query, params, and headers, storing frozen validated data on the context."
          ],
          [
            "[`getValidatedData`](#getvalidateddata)",
            "`function`",
            "Public",
            "Retrieves validated request data attached to a context by createValidationMiddleware."
          ],
          [
            "[`isStandardSchema`](#isstandardschema)",
            "`function`",
            "Public",
            "Type guard detecting objects implementing the Standard Schema v1 ('~standard') contract."
          ],
          [
            "[`RequestValidationOptions`](#requestvalidationoptions)",
            "`interface`",
            "Public",
            "Configuration object specifying optional validators for body, query, params, and headers in createValidationMiddleware."
          ],
          [
            "[`SchemaValidator`](#schemavalidator)",
            "`type`",
            "Public",
            "Union of all schema and validator representations accepted across @rovixjs-internal/validation."
          ],
          [
            "[`StandardSchemaV1`](#standardschemav1)",
            "`interface`",
            "Public",
            "Structural interface matching the Standard Schema v1 specification for third-party schema interoperability."
          ],
          [
            "[`StandardSchemaV1Issue`](#standardschemav1issue)",
            "`interface`",
            "Public",
            "Issue entry shape returned inside a StandardSchemaV1Result failure."
          ],
          [
            "[`StandardSchemaV1Result`](#standardschemav1result)",
            "`type`",
            "Public",
            "Result union returned by StandardSchemaV1['~standard'].validate()."
          ],
          [
            "[`ValidatedContext`](#validatedcontext)",
            "`type`",
            "Public",
            "Type utility intersecting a context type with a readonly validated payload property."
          ],
          [
            "[`ValidatedRequestData`](#validatedrequestdata)",
            "`interface`",
            "Public",
            "Frozen container object holding validated body, headers, params, and query sections produced by createValidationMiddleware."
          ],
          [
            "[`validateRequest`](#validaterequest)",
            "`function`",
            "Public",
            "Standalone async helper validating an arbitrary value against any SchemaValidator."
          ],
          [
            "[`ValidationError`](#validationerror)",
            "`class`",
            "Public",
            "HTTP 400 BadRequestError subclass thrown on validation failure with frozen structured issue details."
          ],
          [
            "[`ValidationIssue`](#validationissue)",
            "`interface`",
            "Public",
            "Normalized validation error item attached to failed ValidationResult objects and ValidationError.issues."
          ],
          [
            "[`ValidationResult`](#validationresult)",
            "`type`",
            "Public",
            "Discriminated result union returned by ValidationSchema.validate() and compileValidator()."
          ],
          [
            "[`ValidationSchema`](#validationschema)",
            "`interface`",
            "Public",
            "Native RovixJS schema object interface exposing a validate() method."
          ],
          [
            "[`ValidatorFunction`](#validatorfunction)",
            "`type`",
            "Public",
            "Simple function validator signature returning parsed output or throwing on invalid input."
          ]
        ]
      }
    },
    {
      "title": "`compileValidator`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { compileValidator } from \"@rovixjs-internal/validation\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Adapts a StandardSchemaV1, ValidationSchema, or ValidatorFunction into a uniform async validation function.",
        "**Behavior & Lifecycle:** For StandardSchemaV1, awaits ~standard.validate and converts non-empty issues with normalized (string | number)[] paths and frozen issues array. For ValidationSchema, delegates directly to schema.validate(value). For ValidatorFunction, awaits fn(value) and catches thrown values into { success: false, issues: Object.freeze([{ message }]) }.",
        "**Returns:** Async function (value: unknown) => Promise<ValidationResult<TOutput>>.",
        "**Errors & Edge Cases:** Throws TypeError synchronously if validator is not a Standard Schema, ValidationSchema, or function."
      ],
      "code": {
        "id": "api-validation-security-code-1",
        "language": "typescript",
        "filename": "api-validation-security-1.ts",
        "content": "export declare function compileValidator<TOutput>(validator: SchemaValidator<unknown, TOutput>): (value: unknown) => Promise<ValidationResult<TOutput>>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`validator`",
            "Required",
            "`SchemaValidator<unknown, TOutput>`",
            "SchemaValidator<unknown, TOutput> to compile once at setup time."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-validation-security-code-2",
        "language": "typescript",
        "filename": "api-validation-security-2.ts",
        "content": "import { compileValidator } from \"@rovixjs-internal/validation\";\n\nconst checkPositive = compileValidator<number>((raw) => {\n  if (typeof raw !== \"number\" || raw <= 0) throw new Error(\"Must be > 0\");\n  return raw;\n});\nconsole.log(await checkPositive(5));",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`SchemaValidator`](#schemavalidator) · [`ValidationResult`](#validationresult) · [`isStandardSchema`](#isstandardschema) · [`validateRequest`](#validaterequest) · [`createValidationMiddleware`](#createvalidationmiddleware)"
    },
    {
      "title": "`createValidationMiddleware`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { createValidationMiddleware } from \"@rovixjs-internal/validation\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Builds HTTP middleware that validates request body, query, params, and headers, storing frozen validated data on the context.",
        "**Behavior & Lifecycle:** Compiles validators eagerly at setup. Resolves body via options.getBody(context), else context.body, else context.parseBody() if present. Parses context.queryString into a null-prototype object; defaults missing params/headers to null-prototype empty objects. Collects issues across all sections with path prefixes ('body', 'query', 'params', 'headers'), stores frozen ValidatedRequestData in a WeakMap, and assigns context.validated if context is unfrozen.",
        "**Returns:** HttpMiddleware<TContext> validating configured sections before calling next().",
        "**Errors & Edge Cases:** Throws TypeError at middleware creation if any validator is invalid; throws ValidationError before calling next() if any section has validation issues; propagates errors from getBody or parseBody."
      ],
      "code": {
        "id": "api-validation-security-code-3",
        "language": "typescript",
        "filename": "api-validation-security-3.ts",
        "content": "export declare function createValidationMiddleware<TContext extends {\n    readonly body?: unknown;\n    readonly params?: Readonly<Record<string, unknown>> | undefined;\n    readonly queryString?: string | undefined;\n    readonly request?: HttpRequest | undefined;\n}, TBody = unknown, TQuery = unknown, TParams = unknown, THeaders = unknown>(options: RequestValidationOptions<TBody, TQuery, TParams, THeaders>): HttpMiddleware<TContext>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`RequestValidationOptions<TBody, TQuery, TParams, THeaders>`",
            "RequestValidationOptions<TBody, TQuery, TParams, THeaders> specifying validators for any subset of body, query, params, headers, plus optional getBody."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-validation-security-code-4",
        "language": "typescript",
        "filename": "api-validation-security-4.ts",
        "content": "import { createRouter } from \"@rovixjs-internal/router\";\nimport { createValidationMiddleware, getValidatedData } from \"@rovixjs-internal/validation\";\n\nconst router = createRouter((routes) => {\n  routes.post(\n    \"/items\",\n    {\n      middleware: [\n        createValidationMiddleware({\n          body: (raw: unknown) => raw as { readonly title: string },\n        }),\n      ],\n    },\n    (ctx) => {\n      const { body } = getValidatedData<{ readonly body: { readonly title: string } }>(ctx);\n      return ctx.json({ title: body.title }, 201);\n    },\n  );\n});\nvoid router;",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`RequestValidationOptions`](#requestvalidationoptions) · [`ValidatedRequestData`](#validatedrequestdata) · [`ValidatedContext`](#validatedcontext) · [`getValidatedData`](#getvalidateddata) · [`ValidationError`](#validationerror)"
    },
    {
      "title": "`getValidatedData`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { getValidatedData } from \"@rovixjs-internal/validation\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Retrieves validated request data attached to a context by createValidationMiddleware.",
        "**Behavior & Lifecycle:** Works even when context is frozen because middleware always records the payload in a WeakMap.",
        "**Returns:** Validated data object T, reading context.validated first and falling back to the internal WeakMap.",
        "**Errors & Edge Cases:** Throws Error ('No validated data found for this context.') if neither context.validated nor WeakMap storage exists."
      ],
      "code": {
        "id": "api-validation-security-code-5",
        "language": "typescript",
        "filename": "api-validation-security-5.ts",
        "content": "export declare function getValidatedData<T = ValidatedRequestData>(context: object): T;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`context`",
            "Required",
            "`object`",
            "Request/route context object previously processed by createValidationMiddleware."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-validation-security-code-6",
        "language": "typescript",
        "filename": "api-validation-security-6.ts",
        "content": "import { getValidatedData, type ValidatedContext } from \"@rovixjs-internal/validation\";\n\nfunction handler(ctx: ValidatedContext<unknown, { readonly params: { readonly id: string } }>) {\n  const data = getValidatedData<{ readonly params: { readonly id: string } }>(ctx);\n  return data.params.id;\n}\nvoid handler;",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`createValidationMiddleware`](#createvalidationmiddleware) · [`ValidatedRequestData`](#validatedrequestdata) · [`ValidatedContext`](#validatedcontext)"
    },
    {
      "title": "`isStandardSchema`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { isStandardSchema } from \"@rovixjs-internal/validation\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Type guard detecting objects implementing the Standard Schema v1 ('~standard') contract.",
        "**Returns:** True when value is a non-null, non-array object whose '~standard' property is a non-null, non-array object with a function validate."
      ],
      "code": {
        "id": "api-validation-security-code-7",
        "language": "typescript",
        "filename": "api-validation-security-7.ts",
        "content": "export declare function isStandardSchema(value: unknown): value is StandardSchemaV1;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`value`",
            "Required",
            "`unknown`",
            "Candidate schema value."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-validation-security-code-8",
        "language": "typescript",
        "filename": "api-validation-security-8.ts",
        "content": "import { isStandardSchema } from \"@rovixjs-internal/validation\";\n\nconst check = isStandardSchema({ \"~standard\": { vendor: \"custom\", version: 1, validate: (v: unknown) => ({ value: v }) } });",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`StandardSchemaV1`](#standardschemav1) · [`compileValidator`](#compilevalidator)"
    },
    {
      "title": "`RequestValidationOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { RequestValidationOptions } from \"@rovixjs-internal/validation\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Configuration object specifying optional validators for body, query, params, and headers in createValidationMiddleware."
      ],
      "code": {
        "id": "api-validation-security-code-9",
        "language": "typescript",
        "filename": "api-validation-security-9.ts",
        "content": "export interface RequestValidationOptions<TBody = unknown, TQuery = unknown, TParams = unknown, THeaders = unknown> {\n    readonly body?: SchemaValidator<unknown, TBody> | undefined;\n    readonly getBody?: ((context: unknown) => unknown) | undefined;\n    readonly headers?: SchemaValidator<unknown, THeaders> | undefined;\n    readonly params?: SchemaValidator<unknown, TParams> | undefined;\n    readonly query?: SchemaValidator<unknown, TQuery> | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`body`",
            "Optional",
            "`SchemaValidator<unknown, TBody> | undefined`",
            "Optional SchemaValidator<unknown, TBody>."
          ],
          [
            "`getBody`",
            "Optional",
            "`((context: unknown) => unknown) | undefined`",
            "Optional (context: unknown) => unknown extractor (may return a Promise, awaited by middleware) overriding context.body/parseBody."
          ],
          [
            "`headers`",
            "Optional",
            "`SchemaValidator<unknown, THeaders> | undefined`",
            "Optional SchemaValidator<unknown, THeaders>."
          ],
          [
            "`params`",
            "Optional",
            "`SchemaValidator<unknown, TParams> | undefined`",
            "Optional SchemaValidator<unknown, TParams>."
          ],
          [
            "`query`",
            "Optional",
            "`SchemaValidator<unknown, TQuery> | undefined`",
            "Optional SchemaValidator<unknown, TQuery>."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createValidationMiddleware`](#createvalidationmiddleware) · [`SchemaValidator`](#schemavalidator) · [`ValidatedRequestData`](#validatedrequestdata)"
    },
    {
      "title": "`SchemaValidator`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { SchemaValidator } from \"@rovixjs-internal/validation\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Union of all schema and validator representations accepted across @rovixjs-internal/validation.",
        "**Behavior & Lifecycle:** Accepts StandardSchemaV1<TInput, TOutput>, ValidationSchema<TInput, TOutput>, or ValidatorFunction<TOutput>."
      ],
      "code": {
        "id": "api-validation-security-code-10",
        "language": "typescript",
        "filename": "api-validation-security-10.ts",
        "content": "export type SchemaValidator<TInput = unknown, TOutput = TInput> = StandardSchemaV1<TInput, TOutput> | ValidationSchema<TInput, TOutput> | ValidatorFunction<TOutput>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`compileValidator`](#compilevalidator) · [`StandardSchemaV1`](#standardschemav1) · [`ValidationSchema`](#validationschema) · [`ValidatorFunction`](#validatorfunction)"
    },
    {
      "title": "`StandardSchemaV1`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { StandardSchemaV1 } from \"@rovixjs-internal/validation\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Structural interface matching the Standard Schema v1 specification for third-party schema interoperability.",
        "**Behavior & Lifecycle:** Recognized at runtime via isStandardSchema()."
      ],
      "code": {
        "id": "api-validation-security-code-11",
        "language": "typescript",
        "filename": "api-validation-security-11.ts",
        "content": "export interface StandardSchemaV1<TInput = unknown, TOutput = TInput> {\n    readonly \"~standard\": {\n        readonly validate: (value: unknown) => Promise<StandardSchemaV1Result<TOutput>> | StandardSchemaV1Result<TOutput>;\n        readonly vendor: string;\n        readonly version: 1;\n    };\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`\"~standard\"`",
            "Required",
            "`{ readonly validate: (value: unknown) => Promise<StandardSchemaV1Result<TOutput>> | StandardSchemaV1Result<TOutput>; readonly vendor: string; readonly version: 1; }`",
            "Standard Schema v1 contract descriptor containing version: 1, vendor name, and validate() method."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`isStandardSchema`](#isstandardschema) · [`StandardSchemaV1Result`](#standardschemav1result) · [`StandardSchemaV1Issue`](#standardschemav1issue) · [`SchemaValidator`](#schemavalidator)"
    },
    {
      "title": "`StandardSchemaV1Issue`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { StandardSchemaV1Issue } from \"@rovixjs-internal/validation\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Issue entry shape returned inside a StandardSchemaV1Result failure."
      ],
      "code": {
        "id": "api-validation-security-code-12",
        "language": "typescript",
        "filename": "api-validation-security-12.ts",
        "content": "export interface StandardSchemaV1Issue {\n    readonly message: string;\n    readonly path?: ReadonlyArray<string | number | symbol | {\n        readonly key: string | number | symbol;\n    }> | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Required",
            "`string`",
            "Human-readable validation failure description."
          ],
          [
            "`path`",
            "Optional",
            "`ReadonlyArray<string | number | symbol | { readonly key: string | number | symbol; }> | undefined`",
            "Optional readonly array of string, number, symbol, or { key } path segments normalized to string/number by compileValidator."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`StandardSchemaV1Result`](#standardschemav1result) · [`StandardSchemaV1`](#standardschemav1) · [`ValidationIssue`](#validationissue)"
    },
    {
      "title": "`StandardSchemaV1Result`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { StandardSchemaV1Result } from \"@rovixjs-internal/validation\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Result union returned by StandardSchemaV1['~standard'].validate().",
        "**Behavior & Lifecycle:** Either { value: T, issues?: undefined } on success or { issues: readonly StandardSchemaV1Issue[], value?: undefined } on failure."
      ],
      "code": {
        "id": "api-validation-security-code-13",
        "language": "typescript",
        "filename": "api-validation-security-13.ts",
        "content": "export type StandardSchemaV1Result<T> = {\n    readonly issues?: undefined;\n    readonly value: T;\n} | {\n    readonly issues: readonly StandardSchemaV1Issue[];\n    readonly value?: undefined;\n};",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`StandardSchemaV1`](#standardschemav1) · [`StandardSchemaV1Issue`](#standardschemav1issue) · [`ValidationResult`](#validationresult)"
    },
    {
      "title": "`ValidatedContext`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ValidatedContext } from \"@rovixjs-internal/validation\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Type utility intersecting a context type with a readonly validated payload property.",
        "**Behavior & Lifecycle:** Useful when contexts are mutable and assigned context.validated directly; frozen contexts should use getValidatedData()."
      ],
      "code": {
        "id": "api-validation-security-code-14",
        "language": "typescript",
        "filename": "api-validation-security-14.ts",
        "content": "export type ValidatedContext<TContext, TValidated> = TContext & {\n    readonly validated: TValidated;\n};",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`createValidationMiddleware`](#createvalidationmiddleware) · [`getValidatedData`](#getvalidateddata) · [`ValidatedRequestData`](#validatedrequestdata)"
    },
    {
      "title": "`ValidatedRequestData`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ValidatedRequestData } from \"@rovixjs-internal/validation\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Frozen container object holding validated body, headers, params, and query sections produced by createValidationMiddleware."
      ],
      "code": {
        "id": "api-validation-security-code-15",
        "language": "typescript",
        "filename": "api-validation-security-15.ts",
        "content": "export interface ValidatedRequestData<TBody = unknown, TQuery = unknown, TParams = unknown, THeaders = unknown> {\n    readonly body: TBody;\n    readonly headers: THeaders;\n    readonly params: TParams;\n    readonly query: TQuery;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`body`",
            "Required",
            "`TBody`",
            "Validated body output (undefined if body validator was omitted)."
          ],
          [
            "`headers`",
            "Required",
            "`THeaders`",
            "Validated headers output (undefined if headers validator was omitted)."
          ],
          [
            "`params`",
            "Required",
            "`TParams`",
            "Validated route params output (undefined if params validator was omitted)."
          ],
          [
            "`query`",
            "Required",
            "`TQuery`",
            "Validated query output (undefined if query validator was omitted)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createValidationMiddleware`](#createvalidationmiddleware) · [`getValidatedData`](#getvalidateddata) · [`RequestValidationOptions`](#requestvalidationoptions)"
    },
    {
      "title": "`validateRequest`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { validateRequest } from \"@rovixjs-internal/validation\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Standalone async helper validating an arbitrary value against any SchemaValidator.",
        "**Behavior & Lifecycle:** Compiles validator via compileValidator and runs it once against value.",
        "**Returns:** Promise<TOutput> resolving to validated data when validation succeeds.",
        "**Errors & Edge Cases:** Throws TypeError if validator is invalid, or ValidationError containing result.issues when validation fails."
      ],
      "code": {
        "id": "api-validation-security-code-16",
        "language": "typescript",
        "filename": "api-validation-security-16.ts",
        "content": "export declare function validateRequest<TOutput>(value: unknown, validator: SchemaValidator<unknown, TOutput>): Promise<TOutput>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`value`",
            "Required",
            "`unknown`",
            "Raw unknown value to validate."
          ],
          [
            "`validator`",
            "Required",
            "`SchemaValidator<unknown, TOutput>`",
            "SchemaValidator<unknown, TOutput>."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-validation-security-code-17",
        "language": "typescript",
        "filename": "api-validation-security-17.ts",
        "content": "import { ValidationError, validateRequest } from \"@rovixjs-internal/validation\";\n\nfunction parseName(raw: unknown): { readonly name: string } {\n  const obj = raw as { readonly name?: unknown };\n  if (typeof obj?.name !== \"string\" || obj.name.length < 2) {\n    throw new ValidationError([{ message: \"Name must be >= 2 chars.\", path: [\"name\"] }]);\n  }\n  return { name: obj.name };\n}\nconst parsed = await validateRequest({ name: \"Ada\" }, parseName);\nconsole.log(parsed.name);",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`compileValidator`](#compilevalidator) · [`SchemaValidator`](#schemavalidator) · [`ValidationError`](#validationerror)"
    },
    {
      "title": "`ValidationError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { ValidationError } from \"@rovixjs-internal/validation\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** HTTP 400 BadRequestError subclass thrown on validation failure with frozen structured issue details.",
        "**Behavior & Lifecycle:** Extends @rovixjs-internal/http BadRequestError with statusCode=400, code='ROVIX_VALIDATION_ERROR', expose=true, title='Bad Request', and name='ValidationError'."
      ],
      "code": {
        "id": "api-validation-security-code-18",
        "language": "typescript",
        "filename": "api-validation-security-18.ts",
        "content": "export declare class ValidationError extends BadRequestError {\n    readonly issues: readonly ValidationIssue[];\n    constructor(issues: readonly ValidationIssue[], message?: string);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`issues`",
            "Required",
            "`readonly ValidationIssue[]`",
            "Readonly array of ValidationIssue entries copied and frozen onto this.issues."
          ],
          [
            "`message`",
            "Optional",
            "`string`",
            "Optional override message; defaults to 'Validation failed.' or 'Validation failed[ at path]: first.message'."
          ]
        ]
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Kind",
          "Type / Signature",
          "Description"
        ],
        "rows": [
          [
            "`issues`",
            "readonly property (required)",
            "`readonly ValidationIssue[]`",
            "Readonly array of ValidationIssue entries copied and frozen onto this.issues."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-validation-security-code-19",
        "language": "typescript",
        "filename": "api-validation-security-19.ts",
        "content": "import { ValidationError } from \"@rovixjs-internal/validation\";\n\nconst err = new ValidationError([{ message: \"Invalid email\", path: [\"email\"] }]);\nconsole.log(err.statusCode, err.issues.length);",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`ValidationIssue`](#validationissue) · [`createValidationMiddleware`](#createvalidationmiddleware) · [`validateRequest`](#validaterequest)"
    },
    {
      "title": "`ValidationIssue`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ValidationIssue } from \"@rovixjs-internal/validation\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Normalized validation error item attached to failed ValidationResult objects and ValidationError.issues."
      ],
      "code": {
        "id": "api-validation-security-code-20",
        "language": "typescript",
        "filename": "api-validation-security-20.ts",
        "content": "export interface ValidationIssue {\n    readonly code?: string | undefined;\n    readonly message: string;\n    readonly path?: readonly (string | number)[] | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`code`",
            "Optional",
            "`string | undefined`",
            "Optional issue code string."
          ],
          [
            "`message`",
            "Required",
            "`string`",
            "Required human-readable failure message."
          ],
          [
            "`path`",
            "Optional",
            "`readonly (string | number)[] | undefined`",
            "Optional readonly (string | number)[] path to the invalid field."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`ValidationResult`](#validationresult) · [`ValidationError`](#validationerror) · [`StandardSchemaV1Issue`](#standardschemav1issue)"
    },
    {
      "title": "`ValidationResult`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ValidationResult } from \"@rovixjs-internal/validation\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Discriminated result union returned by ValidationSchema.validate() and compileValidator().",
        "**Behavior & Lifecycle:** { success: true, data: T } when valid, or { success: false, issues: readonly ValidationIssue[] } when invalid."
      ],
      "code": {
        "id": "api-validation-security-code-21",
        "language": "typescript",
        "filename": "api-validation-security-21.ts",
        "content": "export type ValidationResult<T> = {\n    readonly data: T;\n    readonly issues?: undefined;\n    readonly success: true;\n} | {\n    readonly data?: undefined;\n    readonly issues: readonly ValidationIssue[];\n    readonly success: false;\n};",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`ValidationIssue`](#validationissue) · [`ValidationSchema`](#validationschema) · [`compileValidator`](#compilevalidator)"
    },
    {
      "title": "`ValidationSchema`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ValidationSchema } from \"@rovixjs-internal/validation\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Native RovixJS schema object interface exposing a validate() method."
      ],
      "code": {
        "id": "api-validation-security-code-22",
        "language": "typescript",
        "filename": "api-validation-security-22.ts",
        "content": "export interface ValidationSchema<TInput = unknown, TOutput = TInput> {\n    validate(value: unknown): Promise<ValidationResult<TOutput>> | ValidationResult<TOutput>;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`validate`",
            "Required",
            "`(value: unknown) => Promise<ValidationResult<TOutput>> | ValidationResult<TOutput>`",
            "Method (value: unknown) => Promise<ValidationResult<TOutput>> | ValidationResult<TOutput>."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`SchemaValidator`](#schemavalidator) · [`ValidationResult`](#validationresult) · [`compileValidator`](#compilevalidator)"
    },
    {
      "title": "`ValidatorFunction`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ValidatorFunction } from \"@rovixjs-internal/validation\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Simple function validator signature returning parsed output or throwing on invalid input.",
        "**Behavior & Lifecycle:** Wrapped by compileValidator so thrown Errors become a failed ValidationResult with a single issue."
      ],
      "code": {
        "id": "api-validation-security-code-23",
        "language": "typescript",
        "filename": "api-validation-security-23.ts",
        "content": "export type ValidatorFunction<TOutput> = (value: unknown) => Promise<TOutput> | TOutput;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`SchemaValidator`](#schemavalidator) · [`compileValidator`](#compilevalidator)"
    },
    {
      "title": "`@rovixjs-internal/security`",
      "text": "Defense-in-depth securityPreset, CSP/HSTS headers, CORS, CSRF, rate limiting, and proxy trust utilities. Total AST-verified exports: **31** (**31** canonical, **0** re-exports).",
      "table": {
        "headers": [
          "Symbol",
          "Kind",
          "Stability",
          "Summary"
        ],
        "rows": [
          [
            "[`compileProxyTrust`](#compileproxytrust)",
            "`function`",
            "Public",
            "Compiles a ProxyTrustConfig into a synchronous IP predicate function."
          ],
          [
            "[`compileSecurityHeaders`](#compilesecurityheaders)",
            "`function`",
            "Public",
            "Compiles SecurityHeadersOptions into a frozen map of lowercase security header names and values."
          ],
          [
            "[`ContentSecurityPolicyOptions`](#contentsecuritypolicyoptions)",
            "`interface`",
            "Public",
            "Options configuring Content-Security-Policy or Report-Only header directives."
          ],
          [
            "[`cors`](#cors)",
            "`function`",
            "Public",
            "Creates CORS middleware enforcing origin checks, handling OPTIONS preflight responses, and attaching Access-Control headers to responses and HttpErrors."
          ],
          [
            "[`CorsOptions`](#corsoptions)",
            "`interface`",
            "Public",
            "Options object configuring allowed origins, methods, headers, credentials, and preflight cache age for cors()."
          ],
          [
            "[`CorsOrigin`](#corsorigin)",
            "`type`",
            "Public",
            "Allowed origin specification type supporting booleans, exact strings, string lists, RegExp, or async/sync predicates."
          ],
          [
            "[`csrf`](#csrf)",
            "`function`",
            "Public",
            "Creates Double Submit Cookie CSRF middleware using constant-time token comparison and automatic cookie issuance."
          ],
          [
            "[`CsrfCookieOptions`](#csrfcookieoptions)",
            "`interface`",
            "Public",
            "Cookie attribute configuration for the CSRF token cookie issued by csrf()."
          ],
          [
            "[`CsrfOptions`](#csrfoptions)",
            "`interface`",
            "Public",
            "Configuration object for csrf() middleware."
          ],
          [
            "[`defaultMaxBodyBytes`](#defaultmaxbodybytes)",
            "`const`",
            "Public",
            "Default maximum request body size in bytes (1048576 / 1 MiB) re-exported from @rovixjs-internal/http."
          ],
          [
            "[`defaultSecurityHeaders`](#defaultsecurityheaders)",
            "`const`",
            "Public",
            "Precomputed frozen header record returned by compileSecurityHeaders({})."
          ],
          [
            "[`generateCsrfToken`](#generatecsrftoken)",
            "`function`",
            "Public",
            "Generates a cryptographically random CSRF token string."
          ],
          [
            "[`MemoryRateLimitStore`](#memoryratelimitstore)",
            "`class`",
            "Public",
            "In-memory fixed-window RateLimitStore implementation with periodic unref'd expiration sweeps."
          ],
          [
            "[`ProxyTrustConfig`](#proxytrustconfig)",
            "`type`",
            "Public",
            "Policy type defining how upstream reverse proxies are trusted for client IP and protocol extraction."
          ],
          [
            "[`ProxyTrustOptions`](#proxytrustoptions)",
            "`interface`",
            "Public",
            "Shared option interface carrying an optional trustProxy policy."
          ],
          [
            "[`rateLimit`](#ratelimit)",
            "`function`",
            "Public",
            "Creates rate-limiting middleware tracking request counts per key and emitting standard RateLimit-* headers."
          ],
          [
            "[`RateLimitOptions`](#ratelimitoptions)",
            "`interface`",
            "Public",
            "Configuration options for rateLimit() middleware."
          ],
          [
            "[`RateLimitResult`](#ratelimitresult)",
            "`interface`",
            "Public",
            "Decision payload returned by RateLimitStore.increment() describing remaining quota and reset timing."
          ],
          [
            "[`RateLimitStore`](#ratelimitstore)",
            "`interface`",
            "Public",
            "Pluggable persistence contract enabling in-memory or distributed backends for rateLimit()."
          ],
          [
            "[`readBody`](#readbody)",
            "`function`",
            "Public",
            "Streams and caches a bounded request body Buffer, failing immediately if maxBytes is exceeded or the request aborts."
          ],
          [
            "[`ReadBodyOptions`](#readbodyoptions)",
            "`interface`",
            "Public",
            "Options configuring the maximum byte limit when reading request bodies."
          ],
          [
            "[`readJsonBody`](#readjsonbody)",
            "`function`",
            "Public",
            "Reads, parses, and prototype-pollution-sanitizes a bounded JSON request body."
          ],
          [
            "[`readTextBody`](#readtextbody)",
            "`function`",
            "Public",
            "Reads and decodes a bounded request body string using explicit or Content-Type charset encoding."
          ],
          [
            "[`requestTimeout`](#requesttimeout)",
            "`function`",
            "Public",
            "Creates middleware enforcing a maximum execution duration for downstream handlers."
          ],
          [
            "[`resolveClientIp`](#resolveclientip)",
            "`function`",
            "Public",
            "Resolves the client IP address from socket metadata and X-Forwarded-For according to a ProxyTrustConfig."
          ],
          [
            "[`resolveClientProtocol`](#resolveclientprotocol)",
            "`function`",
            "Public",
            "Resolves the client protocol ('http' or 'https') from X-Forwarded-Proto when trusted or socket encryption state."
          ],
          [
            "[`securityHeaders`](#securityheaders)",
            "`function`",
            "Public",
            "Creates middleware that injects precompiled security headers onto responses and unwinds them onto thrown HttpErrors."
          ],
          [
            "[`SecurityHeadersOptions`](#securityheadersoptions)",
            "`interface`",
            "Public",
            "Configuration options controlling each HTTP security header emitted by compileSecurityHeaders and securityHeaders."
          ],
          [
            "[`securityPreset`](#securitypreset)",
            "`function`",
            "Public",
            "Composes securityHeaders, optional cors, and optional rateLimit into a single security middleware."
          ],
          [
            "[`SecurityPresetOptions`](#securitypresetoptions)",
            "`interface`",
            "Public",
            "Options object enabling, configuring, or disabling headers, CORS, and rate limiting in securityPreset()."
          ],
          [
            "[`StrictTransportSecurityOptions`](#stricttransportsecurityoptions)",
            "`interface`",
            "Public",
            "Options configuring the Strict-Transport-Security (HSTS) response header."
          ]
        ]
      }
    },
    {
      "title": "`compileProxyTrust`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { compileProxyTrust } from \"@rovixjs-internal/security\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Compiles a ProxyTrustConfig into a synchronous IP predicate function.",
        "**Behavior & Lifecycle:** Booleans return constant predicates; functions are returned as-is; numbers return () => true (hop count handled in resolveClientIp); string arrays normalize '::ffff:' prefixes, strip IPv4 port suffixes, match '127.0.0.1' against '::1', and evaluate IPv4 CIDR masks; other values return () => false.",
        "**Returns:** Predicate (ip: string) => boolean."
      ],
      "code": {
        "id": "api-validation-security-code-24",
        "language": "typescript",
        "filename": "api-validation-security-24.ts",
        "content": "export declare function compileProxyTrust(config?: ProxyTrustConfig): (ip: string) => boolean;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`config`",
            "Optional",
            "`ProxyTrustConfig`",
            "ProxyTrustConfig = false (boolean, hop number, string[] of IPs/IPv4 CIDRs, or predicate)."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-validation-security-code-25",
        "language": "typescript",
        "filename": "api-validation-security-25.ts",
        "content": "import { Readable } from \"node:stream\";\nimport { compileProxyTrust, resolveClientIp } from \"@rovixjs-internal/security\";\n\nconst trustMatcher = compileProxyTrust([\"127.0.0.1\", \"10.0.0.0/8\"]);\nconst req = {\n  body: Readable.from([]),\n  headers: { \"x-forwarded-for\": \"203.0.113.5\" },\n  method: \"GET\",\n  signal: new AbortController().signal,\n  url: \"/\",\n  raw: { socket: { remoteAddress: \"10.0.0.2\" } },\n};\nconst ip = resolveClientIp(req, trustMatcher);\nconsole.log(ip);",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`ProxyTrustConfig`](#proxytrustconfig) · [`ProxyTrustOptions`](#proxytrustoptions) · [`resolveClientIp`](#resolveclientip) · [`resolveClientProtocol`](#resolveclientprotocol)"
    },
    {
      "title": "`compileSecurityHeaders`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { compileSecurityHeaders } from \"@rovixjs-internal/security\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Compiles SecurityHeadersOptions into a frozen map of lowercase security header names and values.",
        "**Behavior & Lifecycle:** Emits 9 default headers (nosniff, DENY, no-referrer, COOP same-origin, CORP same-origin, origin-agent-cluster ?1, dns-prefetch off, download noopen, permitted-cross-domain none) unless set to false. COEP, HSTS, and CSP are only emitted when explicitly configured (not undefined or false).",
        "**Returns:** Frozen Readonly<Record<string, string>> of compiled headers."
      ],
      "code": {
        "id": "api-validation-security-code-26",
        "language": "typescript",
        "filename": "api-validation-security-26.ts",
        "content": "export declare function compileSecurityHeaders(options?: SecurityHeadersOptions): Readonly<Record<string, string>>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Optional",
            "`SecurityHeadersOptions`",
            "SecurityHeadersOptions = {}."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-validation-security-code-27",
        "language": "typescript",
        "filename": "api-validation-security-27.ts",
        "content": "import { compileSecurityHeaders } from \"@rovixjs-internal/security\";\n\nconst headers = compileSecurityHeaders({ xContentTypeOptions: \"nosniff\", frameOptions: \"DENY\" });",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`SecurityHeadersOptions`](#securityheadersoptions) · [`defaultSecurityHeaders`](#defaultsecurityheaders) · [`securityHeaders`](#securityheaders)"
    },
    {
      "title": "`ContentSecurityPolicyOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ContentSecurityPolicyOptions } from \"@rovixjs-internal/security\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Options configuring Content-Security-Policy or Report-Only header directives.",
        "**Behavior & Lifecycle:** Empty directive source arrays emit the bare directive name without trailing space."
      ],
      "code": {
        "id": "api-validation-security-code-28",
        "language": "typescript",
        "filename": "api-validation-security-28.ts",
        "content": "export interface ContentSecurityPolicyOptions {\n    readonly directives?: Readonly<Record<string, readonly string[] | string>> | undefined;\n    readonly reportOnly?: boolean | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`directives`",
            "Optional",
            "`Readonly<Record<string, readonly string[] | string>> | undefined`",
            "Optional directive map (string or readonly string[]); defaults to strict self-based directives when omitted."
          ],
          [
            "`reportOnly`",
            "Optional",
            "`boolean | undefined`",
            "Optional boolean emitting 'content-security-policy-report-only' instead of 'content-security-policy' when true."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`SecurityHeadersOptions`](#securityheadersoptions) · [`compileSecurityHeaders`](#compilesecurityheaders)"
    },
    {
      "title": "`cors`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { cors } from \"@rovixjs-internal/security\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Creates CORS middleware enforcing origin checks, handling OPTIONS preflight responses, and attaching Access-Control headers to responses and HttpErrors.",
        "**Behavior & Lifecycle:** Extracts HttpRequest from context.request or context; passes through untouched when request, non-empty Origin header, or origin match is absent. Reflects requestOrigin unless origin is '*' with credentials=false; sets Vary: Origin (deduplicated) when not '*'. On OPTIONS preflight with access-control-request-method, short-circuits with 204 (reflecting access-control-request-headers if allowedHeaders is unset). On downstream HttpError, mutates error headers via cause.withHeaders() and rethrows.",
        "**Returns:** HttpMiddleware<TContext> returning frozen 204 preflight responses or frozen CORS-decorated responses.",
        "**Errors & Edge Cases:** Throws TypeError synchronously if credentials is true and origin is '*'. Propagates downstream errors."
      ],
      "code": {
        "id": "api-validation-security-code-29",
        "language": "typescript",
        "filename": "api-validation-security-29.ts",
        "content": "export declare function cors<TContext>(options?: CorsOptions): HttpMiddleware<TContext>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Optional",
            "`CorsOptions`",
            "CorsOptions = {} (origin defaults to '*', credentials to false, methods to ['GET','HEAD','PUT','PATCH','POST','DELETE'], optional allowedHeaders, exposedHeaders, maxAge)."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-validation-security-code-30",
        "language": "typescript",
        "filename": "api-validation-security-30.ts",
        "content": "import { createRouter } from \"@rovixjs-internal/router\";\nimport { cors } from \"@rovixjs-internal/security\";\n\nconst router = createRouter((r) => {\n  r.use(cors({ origin: [\"https://example.com\"], credentials: true }));\n});\nvoid router;",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`CorsOptions`](#corsoptions) · [`CorsOrigin`](#corsorigin) · [`securityPreset`](#securitypreset)"
    },
    {
      "title": "`CorsOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { CorsOptions } from \"@rovixjs-internal/security\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Options object configuring allowed origins, methods, headers, credentials, and preflight cache age for cors()."
      ],
      "code": {
        "id": "api-validation-security-code-31",
        "language": "typescript",
        "filename": "api-validation-security-31.ts",
        "content": "export interface CorsOptions {\n    readonly allowedHeaders?: readonly string[] | string | undefined;\n    readonly credentials?: boolean | undefined;\n    readonly exposedHeaders?: readonly string[] | string | undefined;\n    readonly maxAge?: number | undefined;\n    readonly methods?: readonly string[] | string | undefined;\n    readonly origin?: CorsOrigin | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`allowedHeaders`",
            "Optional",
            "`readonly string[] | string | undefined`",
            "Optional string or readonly string[] for Access-Control-Allow-Headers on preflight."
          ],
          [
            "`credentials`",
            "Optional",
            "`boolean | undefined`",
            "Optional boolean emitting Access-Control-Allow-Credentials: true (cannot pair with origin: '*')."
          ],
          [
            "`exposedHeaders`",
            "Optional",
            "`readonly string[] | string | undefined`",
            "Optional string or readonly string[] for Access-Control-Expose-Headers."
          ],
          [
            "`maxAge`",
            "Optional",
            "`number | undefined`",
            "Optional number of seconds for Access-Control-Max-Age on preflight."
          ],
          [
            "`methods`",
            "Optional",
            "`readonly string[] | string | undefined`",
            "Optional string or readonly string[] (defaults to GET, HEAD, PUT, PATCH, POST, DELETE)."
          ],
          [
            "`origin`",
            "Optional",
            "`CorsOrigin | undefined`",
            "Optional CorsOrigin matcher (defaults to '*')."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`cors`](#cors) · [`CorsOrigin`](#corsorigin) · [`SecurityPresetOptions`](#securitypresetoptions)"
    },
    {
      "title": "`CorsOrigin`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { CorsOrigin } from \"@rovixjs-internal/security\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Allowed origin specification type supporting booleans, exact strings, string lists, RegExp, or async/sync predicates.",
        "**Behavior & Lifecycle:** true and '*' match any non-empty Origin; false rejects all; predicates receive the trimmed request Origin header."
      ],
      "code": {
        "id": "api-validation-security-code-32",
        "language": "typescript",
        "filename": "api-validation-security-32.ts",
        "content": "export type CorsOrigin = boolean | string | readonly string[] | RegExp | ((origin: string) => boolean | Promise<boolean>);",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`cors`](#cors) · [`CorsOptions`](#corsoptions)"
    },
    {
      "title": "`csrf`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { csrf } from \"@rovixjs-internal/security\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Creates Double Submit Cookie CSRF middleware using constant-time token comparison and automatic cookie issuance.",
        "**Behavior & Lifecycle:** Extracts HttpRequest from context.request or context. Parses Cookie header; if cookieToken is missing/blank, generates one via generateCsrfToken(). For methods outside ignoredMethods, extracts submitted token from options.getToken(context) or trimmed x-csrf-token/x-xsrf-token header and compares UTF-8 buffers with timingSafeEqual. Appends Set-Cookie onto the frozen response only when a new token was generated and next() resolves.",
        "**Returns:** HttpMiddleware<TContext> validating tokens on unsafe methods and setting a cookie when missing.",
        "**Errors & Edge Cases:** Throws ForbiddenError with code 'ROVIX_CSRF_MISSING' when submitted token is missing/empty or 'ROVIX_CSRF_INVALID' on mismatch; decodeURIComponent throws URIError on malformed cookie percent-encoding."
      ],
      "code": {
        "id": "api-validation-security-code-33",
        "language": "typescript",
        "filename": "api-validation-security-33.ts",
        "content": "export declare function csrf<TContext>(options?: CsrfOptions): HttpMiddleware<TContext>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Optional",
            "`CsrfOptions`",
            "CsrfOptions = {} (cookie defaults to { name: 'rvx-csrf', path: '/', sameSite: 'lax', secure: true }; ignoredMethods defaults to ['GET','HEAD','OPTIONS']; optional getToken)."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-validation-security-code-34",
        "language": "typescript",
        "filename": "api-validation-security-34.ts",
        "content": "import { createRouter } from \"@rovixjs-internal/router\";\nimport { csrf, generateCsrfToken } from \"@rovixjs-internal/security\";\n\nconst token = generateCsrfToken();\nconst router = createRouter((r) => {\n  r.use(csrf());\n  r.get(\"/csrf\", (ctx) => ctx.json({ token }));\n});\nvoid router;",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`CsrfOptions`](#csrfoptions) · [`CsrfCookieOptions`](#csrfcookieoptions) · [`generateCsrfToken`](#generatecsrftoken)"
    },
    {
      "title": "`CsrfCookieOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { CsrfCookieOptions } from \"@rovixjs-internal/security\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Cookie attribute configuration for the CSRF token cookie issued by csrf()."
      ],
      "code": {
        "id": "api-validation-security-code-35",
        "language": "typescript",
        "filename": "api-validation-security-35.ts",
        "content": "export interface CsrfCookieOptions {\n    readonly domain?: string | undefined;\n    readonly httpOnly?: boolean | undefined;\n    readonly maxAge?: number | undefined;\n    readonly name?: string | undefined;\n    readonly path?: string | undefined;\n    readonly sameSite?: \"lax\" | \"none\" | \"strict\" | undefined;\n    readonly secure?: boolean | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`domain`",
            "Optional",
            "`string | undefined`",
            "Optional Cookie Domain attribute."
          ],
          [
            "`httpOnly`",
            "Optional",
            "`boolean | undefined`",
            "Optional boolean; emits HttpOnly only when strictly true."
          ],
          [
            "`maxAge`",
            "Optional",
            "`number | undefined`",
            "Optional Max-Age in seconds."
          ],
          [
            "`name`",
            "Optional",
            "`string | undefined`",
            "Cookie name (defaults to 'rvx-csrf')."
          ],
          [
            "`path`",
            "Optional",
            "`string | undefined`",
            "Cookie Path (defaults to '/')."
          ],
          [
            "`sameSite`",
            "Optional",
            "`\"lax\" | \"none\" | \"strict\" | undefined`",
            "'lax' | 'none' | 'strict' (defaults to 'lax')."
          ],
          [
            "`secure`",
            "Optional",
            "`boolean | undefined`",
            "Optional boolean; emits Secure unless strictly false."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`CsrfOptions`](#csrfoptions) · [`csrf`](#csrf)"
    },
    {
      "title": "`CsrfOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { CsrfOptions } from \"@rovixjs-internal/security\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Configuration object for csrf() middleware."
      ],
      "code": {
        "id": "api-validation-security-code-36",
        "language": "typescript",
        "filename": "api-validation-security-36.ts",
        "content": "export interface CsrfOptions {\n    readonly cookie?: CsrfCookieOptions | undefined;\n    readonly getToken?: ((context: unknown) => string | undefined | Promise<string | undefined>) | undefined;\n    readonly ignoredMethods?: readonly string[] | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`cookie`",
            "Optional",
            "`CsrfCookieOptions | undefined`",
            "Optional CsrfCookieOptions."
          ],
          [
            "`getToken`",
            "Optional",
            "`((context: unknown) => string | undefined | Promise<string | undefined>) | undefined`",
            "Optional (context: unknown) => string | undefined | Promise<string | undefined> custom submitted-token extractor."
          ],
          [
            "`ignoredMethods`",
            "Optional",
            "`readonly string[] | undefined`",
            "Optional readonly string[] of safe HTTP methods bypassing verification (defaults to ['GET', 'HEAD', 'OPTIONS'])."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`csrf`](#csrf) · [`CsrfCookieOptions`](#csrfcookieoptions) · [`generateCsrfToken`](#generatecsrftoken)"
    },
    {
      "title": "`defaultMaxBodyBytes`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { defaultMaxBodyBytes } from \"@rovixjs-internal/security\";`",
        "**Kind:** `const` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Default maximum request body size in bytes (1048576 / 1 MiB) re-exported from @rovixjs-internal/http.",
        "**Behavior & Lifecycle:** Equals DEFAULT_MAX_BODY_BYTES (1_048_576)."
      ],
      "code": {
        "id": "api-validation-security-code-37",
        "language": "typescript",
        "filename": "api-validation-security-37.ts",
        "content": "export declare const defaultMaxBodyBytes = 1048576;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`ReadBodyOptions`](#readbodyoptions) · [`readBody`](#readbody) · [`readTextBody`](#readtextbody) · [`readJsonBody`](#readjsonbody)"
    },
    {
      "title": "`defaultSecurityHeaders`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { defaultSecurityHeaders } from \"@rovixjs-internal/security\";`",
        "**Kind:** `const` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Precomputed frozen header record returned by compileSecurityHeaders({}).",
        "**Behavior & Lifecycle:** Contains the 9 default security headers and excludes opt-in COEP, HSTS, and CSP headers."
      ],
      "code": {
        "id": "api-validation-security-code-38",
        "language": "typescript",
        "filename": "api-validation-security-38.ts",
        "content": "export declare const defaultSecurityHeaders: Readonly<Record<string, string>>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`compileSecurityHeaders`](#compilesecurityheaders) · [`securityHeaders`](#securityheaders) · [`SecurityHeadersOptions`](#securityheadersoptions)"
    },
    {
      "title": "`generateCsrfToken`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { generateCsrfToken } from \"@rovixjs-internal/security\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Generates a cryptographically random CSRF token string.",
        "**Returns:** 64-character lowercase hex string created from crypto.randomBytes(32)."
      ],
      "code": {
        "id": "api-validation-security-code-39",
        "language": "typescript",
        "filename": "api-validation-security-39.ts",
        "content": "export declare function generateCsrfToken(): string;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-validation-security-code-40",
        "language": "typescript",
        "filename": "api-validation-security-40.ts",
        "content": "import { generateCsrfToken } from \"@rovixjs-internal/security\";\n\nconst csrfToken = generateCsrfToken();",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`csrf`](#csrf) · [`CsrfOptions`](#csrfoptions)"
    },
    {
      "title": "`MemoryRateLimitStore`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { MemoryRateLimitStore } from \"@rovixjs-internal/security\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** In-memory fixed-window RateLimitStore implementation with periodic unref'd expiration sweeps.",
        "**Behavior & Lifecycle:** Tracks per-key { count, resetTime } buckets reset when Date.now() >= resetTime. increment() computes isLimited = count > maxRequests and remaining = max(0, maxRequests - count); reset(key) deletes a bucket; dispose() clears the unref'd sweep timer and clears all buckets."
      ],
      "code": {
        "id": "api-validation-security-code-41",
        "language": "typescript",
        "filename": "api-validation-security-41.ts",
        "content": "export declare class MemoryRateLimitStore implements RateLimitStore {\n    #private;\n    constructor(cleanupIntervalMs?: number);\n    increment(key: string, windowMs: number, maxRequests: number): RateLimitResult;\n    reset(key: string): void;\n    dispose(): void;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`cleanupIntervalMs`",
            "Optional",
            "`number`",
            "Periodic sweep interval in milliseconds for expired keys (call dispose() when shutting down)."
          ]
        ]
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Kind",
          "Type / Signature",
          "Description"
        ],
        "rows": [
          [
            "`increment`",
            "method",
            "`increment(key: string, windowMs: number, maxRequests: number): RateLimitResult`",
            "Atomically increments request counter for key within windowMs and returns remaining quota & resetAt."
          ],
          [
            "`reset`",
            "method",
            "`reset(key: string): void`",
            "Clears rate-limit counters for a single client/key."
          ],
          [
            "`dispose`",
            "method",
            "`dispose(): void`",
            "Stops internal cleanup interval timers so tests and processes exit cleanly."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-validation-security-code-42",
        "language": "typescript",
        "filename": "api-validation-security-42.ts",
        "content": "import { MemoryRateLimitStore } from \"@rovixjs-internal/security\";\n\nconst store = new MemoryRateLimitStore();\nconst decision = store.increment(\"127.0.0.1\", 60_000, 100);\nstore.dispose();",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`RateLimitStore`](#ratelimitstore) · [`RateLimitResult`](#ratelimitresult) · [`rateLimit`](#ratelimit)"
    },
    {
      "title": "`ProxyTrustConfig`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ProxyTrustConfig } from \"@rovixjs-internal/security\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Policy type defining how upstream reverse proxies are trusted for client IP and protocol extraction.",
        "**Behavior & Lifecycle:** Accepts boolean, trusted hop count number, readonly string[] of IPs/IPv4 CIDRs, or (ip: string) => boolean predicate."
      ],
      "code": {
        "id": "api-validation-security-code-43",
        "language": "typescript",
        "filename": "api-validation-security-43.ts",
        "content": "export type ProxyTrustConfig = boolean | number | readonly string[] | ((ip: string) => boolean);",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`ProxyTrustOptions`](#proxytrustoptions) · [`compileProxyTrust`](#compileproxytrust) · [`resolveClientIp`](#resolveclientip) · [`resolveClientProtocol`](#resolveclientprotocol)"
    },
    {
      "title": "`ProxyTrustOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ProxyTrustOptions } from \"@rovixjs-internal/security\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Shared option interface carrying an optional trustProxy policy."
      ],
      "code": {
        "id": "api-validation-security-code-44",
        "language": "typescript",
        "filename": "api-validation-security-44.ts",
        "content": "export interface ProxyTrustOptions {\n    readonly trustProxy?: ProxyTrustConfig | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`trustProxy`",
            "Optional",
            "`ProxyTrustConfig | undefined`",
            "Optional ProxyTrustConfig policy."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`ProxyTrustConfig`](#proxytrustconfig) · [`RateLimitOptions`](#ratelimitoptions) · [`resolveClientIp`](#resolveclientip)"
    },
    {
      "title": "`rateLimit`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { rateLimit } from \"@rovixjs-internal/security\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Creates rate-limiting middleware tracking request counts per key and emitting standard RateLimit-* headers.",
        "**Behavior & Lifecycle:** Checks skip(context) first; derives key from keyGenerator(context) or resolveClientIp(request, trustProxy) (defaulting to '127.0.0.1' if no request exists); increments store and converts resetMs via Math.ceil(resetMs / 1000). Sets ratelimit-limit, ratelimit-remaining, and ratelimit-reset.",
        "**Returns:** HttpMiddleware<TContext> enforcing limits and merging ratelimit-* headers onto frozen responses.",
        "**Errors & Edge Cases:** Throws TooManyRequestsError (code 'ROVIX_RATE_LIMITED') with ratelimit-* and retry-after (>= 1s) headers when result.isLimited is true."
      ],
      "code": {
        "id": "api-validation-security-code-45",
        "language": "typescript",
        "filename": "api-validation-security-45.ts",
        "content": "export declare function rateLimit<TContext>(options?: RateLimitOptions<TContext>): HttpMiddleware<TContext>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Optional",
            "`RateLimitOptions<TContext>`",
            "RateLimitOptions<TContext> = {} (windowMs default 60000, maxRequests default 100, store defaults to new MemoryRateLimitStore(), message default 'Too many requests, please try again later.', trustProxy default false)."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-validation-security-code-46",
        "language": "typescript",
        "filename": "api-validation-security-46.ts",
        "content": "import { createRouter } from \"@rovixjs-internal/router\";\nimport { MemoryRateLimitStore, rateLimit } from \"@rovixjs-internal/security\";\n\nconst store = new MemoryRateLimitStore();\nconst router = createRouter((r) => {\n  r.use(rateLimit({ maxRequests: 60, windowMs: 60_000, store }));\n});\nstore.dispose();\nvoid router;",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`RateLimitOptions`](#ratelimitoptions) · [`RateLimitStore`](#ratelimitstore) · [`RateLimitResult`](#ratelimitresult) · [`MemoryRateLimitStore`](#memoryratelimitstore) · [`resolveClientIp`](#resolveclientip) · [`securityPreset`](#securitypreset)"
    },
    {
      "title": "`RateLimitOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { RateLimitOptions } from \"@rovixjs-internal/security\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Configuration options for rateLimit() middleware."
      ],
      "code": {
        "id": "api-validation-security-code-47",
        "language": "typescript",
        "filename": "api-validation-security-47.ts",
        "content": "export interface RateLimitOptions<TContext = unknown> {\n    readonly keyGenerator?: ((context: TContext) => Promise<string> | string) | undefined;\n    readonly maxRequests?: number | undefined;\n    readonly message?: string | undefined;\n    readonly skip?: ((context: TContext) => boolean | Promise<boolean>) | undefined;\n    readonly store?: RateLimitStore | undefined;\n    readonly trustProxy?: ProxyTrustConfig | undefined;\n    readonly windowMs?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`keyGenerator`",
            "Optional",
            "`((context: TContext) => Promise<string> | string) | undefined`",
            "Optional (context: TContext) => Promise<string> | string key override."
          ],
          [
            "`maxRequests`",
            "Optional",
            "`number | undefined`",
            "Optional request limit per window (defaults to 100)."
          ],
          [
            "`message`",
            "Optional",
            "`string | undefined`",
            "Optional 429 error message (defaults to 'Too many requests, please try again later.')."
          ],
          [
            "`skip`",
            "Optional",
            "`((context: TContext) => boolean | Promise<boolean>) | undefined`",
            "Optional (context: TContext) => boolean | Promise<boolean> predicate bypassing rate limiting."
          ],
          [
            "`store`",
            "Optional",
            "`RateLimitStore | undefined`",
            "Optional RateLimitStore backend (defaults to a new MemoryRateLimitStore())."
          ],
          [
            "`trustProxy`",
            "Optional",
            "`ProxyTrustConfig | undefined`",
            "Optional ProxyTrustConfig passed to resolveClientIp (defaults to false)."
          ],
          [
            "`windowMs`",
            "Optional",
            "`number | undefined`",
            "Optional window duration in milliseconds (defaults to 60000)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`rateLimit`](#ratelimit) · [`RateLimitStore`](#ratelimitstore) · [`MemoryRateLimitStore`](#memoryratelimitstore) · [`ProxyTrustConfig`](#proxytrustconfig)"
    },
    {
      "title": "`RateLimitResult`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { RateLimitResult } from \"@rovixjs-internal/security\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Decision payload returned by RateLimitStore.increment() describing remaining quota and reset timing."
      ],
      "code": {
        "id": "api-validation-security-code-48",
        "language": "typescript",
        "filename": "api-validation-security-48.ts",
        "content": "export interface RateLimitResult {\n    readonly isLimited: boolean;\n    readonly limit: number;\n    readonly remaining: number;\n    readonly resetMs: number;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`isLimited`",
            "Required",
            "`boolean`",
            "Whether the caller exceeded maxRequests."
          ],
          [
            "`limit`",
            "Required",
            "`number`",
            "Configured request limit for the window."
          ],
          [
            "`remaining`",
            "Required",
            "`number`",
            "Non-negative remaining request quota in the current window."
          ],
          [
            "`resetMs`",
            "Required",
            "`number`",
            "Milliseconds until the current window resets."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RateLimitStore`](#ratelimitstore) · [`MemoryRateLimitStore`](#memoryratelimitstore) · [`rateLimit`](#ratelimit)"
    },
    {
      "title": "`RateLimitStore`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { RateLimitStore } from \"@rovixjs-internal/security\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Pluggable persistence contract enabling in-memory or distributed backends for rateLimit()."
      ],
      "code": {
        "id": "api-validation-security-code-49",
        "language": "typescript",
        "filename": "api-validation-security-49.ts",
        "content": "export interface RateLimitStore {\n    dispose?(): Promise<void> | void;\n    increment(key: string, windowMs: number, maxRequests: number): Promise<RateLimitResult> | RateLimitResult;\n    reset?(key: string): Promise<void> | void;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`dispose`",
            "Optional",
            "`() => Promise<void> | void`",
            "Optional () => Promise<void> | void cleanup method."
          ],
          [
            "`increment`",
            "Required",
            "`(key: string, windowMs: number, maxRequests: number) => Promise<RateLimitResult> | RateLimitResult`",
            "Required (key: string, windowMs: number, maxRequests: number) => Promise<RateLimitResult> | RateLimitResult method."
          ],
          [
            "`reset`",
            "Optional",
            "`(key: string) => Promise<void> | void`",
            "Optional (key: string) => Promise<void> | void method clearing a key's bucket."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`MemoryRateLimitStore`](#memoryratelimitstore) · [`rateLimit`](#ratelimit) · [`RateLimitResult`](#ratelimitresult) · [`RateLimitOptions`](#ratelimitoptions)"
    },
    {
      "title": "`readBody`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { readBody } from \"@rovixjs-internal/security\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Streams and caches a bounded request body Buffer, failing immediately if maxBytes is exceeded or the request aborts.",
        "**Behavior & Lifecycle:** Delegates to @rovixjs-internal/http readBodyBuffer, caching the Buffer and in-flight promise per request in a WeakMap and checking content-length plus cumulative chunk bytes.",
        "**Returns:** Promise<Buffer> containing the request body.",
        "**Errors & Edge Cases:** Throws PayloadTooLargeError (ROVIX_BODY_TOO_LARGE) when exceeding maxBytes and RequestTimeoutError (ROVIX_REQUEST_ABORTED) if request.signal.aborted is true."
      ],
      "code": {
        "id": "api-validation-security-code-50",
        "language": "typescript",
        "filename": "api-validation-security-50.ts",
        "content": "export declare function readBody(request: HttpRequest, options?: ReadBodyOptions): Promise<Buffer>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`",
            "HttpRequest whose body AsyncIterable is read."
          ],
          [
            "`options`",
            "Optional",
            "`ReadBodyOptions`",
            "ReadBodyOptions = {} (maxBytes defaults to 1048576)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`ReadBodyOptions`](#readbodyoptions) · [`defaultMaxBodyBytes`](#defaultmaxbodybytes) · [`readTextBody`](#readtextbody) · [`readJsonBody`](#readjsonbody)"
    },
    {
      "title": "`ReadBodyOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ReadBodyOptions } from \"@rovixjs-internal/security\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Options configuring the maximum byte limit when reading request bodies."
      ],
      "code": {
        "id": "api-validation-security-code-51",
        "language": "typescript",
        "filename": "api-validation-security-51.ts",
        "content": "export interface ReadBodyOptions {\n    readonly maxBytes?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`maxBytes`",
            "Optional",
            "`number | undefined`",
            "Optional maximum byte count (defaults to defaultMaxBodyBytes = 1048576)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`defaultMaxBodyBytes`](#defaultmaxbodybytes) · [`readBody`](#readbody) · [`readTextBody`](#readtextbody) · [`readJsonBody`](#readjsonbody)"
    },
    {
      "title": "`readJsonBody`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { readJsonBody } from \"@rovixjs-internal/security\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Reads, parses, and prototype-pollution-sanitizes a bounded JSON request body.",
        "**Behavior & Lifecycle:** Delegates to @rovixjs-internal/http readJsonBody, caching the parsed JSON result per request.",
        "**Returns:** Promise<T> containing parsed JSON with '__proto__', 'constructor', and 'prototype' keys stripped into null-prototype objects.",
        "**Errors & Edge Cases:** Throws PayloadTooLargeError (ROVIX_BODY_TOO_LARGE), RequestTimeoutError (ROVIX_REQUEST_ABORTED), or BadRequestError (ROVIX_UNSUPPORTED_ENCODING, ROVIX_BODY_EMPTY on blank body, ROVIX_INVALID_JSON on syntax error)."
      ],
      "code": {
        "id": "api-validation-security-code-52",
        "language": "typescript",
        "filename": "api-validation-security-52.ts",
        "content": "export declare function readJsonBody<T = unknown>(request: HttpRequest, options?: ReadBodyOptions): Promise<T>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`",
            "HttpRequest to read."
          ],
          [
            "`options`",
            "Optional",
            "`ReadBodyOptions`",
            "ReadBodyOptions = {} (maxBytes defaults to 1048576)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`ReadBodyOptions`](#readbodyoptions) · [`readBody`](#readbody) · [`readTextBody`](#readtextbody) · [`defaultMaxBodyBytes`](#defaultmaxbodybytes)"
    },
    {
      "title": "`readTextBody`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { readTextBody } from \"@rovixjs-internal/security\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Reads and decodes a bounded request body string using explicit or Content-Type charset encoding.",
        "**Behavior & Lifecycle:** Delegates to @rovixjs-internal/http readTextBody, validating encoding against supported Node encodings.",
        "**Returns:** Promise<string> (empty string when body length is 0).",
        "**Errors & Edge Cases:** Throws PayloadTooLargeError (ROVIX_BODY_TOO_LARGE), RequestTimeoutError (ROVIX_REQUEST_ABORTED), or BadRequestError (ROVIX_UNSUPPORTED_ENCODING)."
      ],
      "code": {
        "id": "api-validation-security-code-53",
        "language": "typescript",
        "filename": "api-validation-security-53.ts",
        "content": "export declare function readTextBody(request: HttpRequest, options?: ReadBodyOptions & {\n    readonly encoding?: BufferEncoding | undefined;\n}): Promise<string>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`",
            "HttpRequest to read."
          ],
          [
            "`options`",
            "Optional",
            "`ReadBodyOptions & { readonly encoding?: BufferEncoding | undefined; }`",
            "ReadBodyOptions & { readonly encoding?: BufferEncoding } = {} (maxBytes defaults to 1048576; encoding defaults to Content-Type charset or 'utf8')."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`ReadBodyOptions`](#readbodyoptions) · [`readBody`](#readbody) · [`readJsonBody`](#readjsonbody) · [`defaultMaxBodyBytes`](#defaultmaxbodybytes)"
    },
    {
      "title": "`requestTimeout`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { requestTimeout } from \"@rovixjs-internal/security\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Creates middleware enforcing a maximum execution duration for downstream handlers.",
        "**Behavior & Lifecycle:** Schedules an unref'd setTimeout per invocation, races it against next(), and clears the timer in finally. Does not abort request.signal.",
        "**Returns:** HttpMiddleware<TContext> racing next() against the timeout timer.",
        "**Errors & Edge Cases:** Throws TypeError at setup if timeoutMs is non-finite or <= 0; rejects with RequestTimeoutError (ROVIX_REQUEST_TIMEOUT) when timed out."
      ],
      "code": {
        "id": "api-validation-security-code-54",
        "language": "typescript",
        "filename": "api-validation-security-54.ts",
        "content": "export declare function requestTimeout<TContext>(timeoutMs: number): HttpMiddleware<TContext>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`timeoutMs`",
            "Required",
            "`number`",
            "Positive finite number of milliseconds."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-validation-security-code-55",
        "language": "typescript",
        "filename": "api-validation-security-55.ts",
        "content": "import { createRouter } from \"@rovixjs-internal/router\";\nimport { requestTimeout } from \"@rovixjs-internal/security\";\n\nconst router = createRouter((r) => {\n  r.use(requestTimeout(5_000));\n});\nvoid router;",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`readBody`](#readbody) · [`securityPreset`](#securitypreset)"
    },
    {
      "title": "`resolveClientIp`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { resolveClientIp } from \"@rovixjs-internal/security\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Resolves the client IP address from socket metadata and X-Forwarded-For according to a ProxyTrustConfig.",
        "**Behavior & Lifecycle:** Returns raw socket IP directly when trustConfig is false or x-forwarded-for is missing/blank. When trustConfig is true, returns the leftmost hop; when a number n, steps back Math.max(1, n) hops from the right; when a predicate or IP/CIDR list, verifies socket IP is trusted and walks hops right-to-left returning the first untrusted hop (or hops[0] if all are trusted).",
        "**Returns:** Resolved client IP string."
      ],
      "code": {
        "id": "api-validation-security-code-56",
        "language": "typescript",
        "filename": "api-validation-security-56.ts",
        "content": "export declare function resolveClientIp(request: HttpRequest, trustConfig?: ProxyTrustConfig): string;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`",
            "HttpRequest (reads raw.socket.remoteAddress, defaulting to '127.0.0.1', and x-forwarded-for)."
          ],
          [
            "`trustConfig`",
            "Optional",
            "`ProxyTrustConfig`",
            "ProxyTrustConfig = false."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-validation-security-code-57",
        "language": "typescript",
        "filename": "api-validation-security-57.ts",
        "content": "import { resolveClientIp, type ProxyTrustConfig } from \"@rovixjs-internal/security\";\nimport type { HttpRequest } from \"@rovixjs-internal/http\";\n\nfunction getIp(req: HttpRequest, trust: ProxyTrustConfig): string {\n  return resolveClientIp(req, trust);\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`ProxyTrustConfig`](#proxytrustconfig) · [`compileProxyTrust`](#compileproxytrust) · [`resolveClientProtocol`](#resolveclientprotocol) · [`rateLimit`](#ratelimit)"
    },
    {
      "title": "`resolveClientProtocol`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { resolveClientProtocol } from \"@rovixjs-internal/security\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Resolves the client protocol ('http' or 'https') from X-Forwarded-Proto when trusted or socket encryption state.",
        "**Behavior & Lifecycle:** When trustConfig !== false (including numeric 0 or empty array), parses the first comma-separated x-forwarded-proto token case-insensitively if 'http' or 'https'; otherwise returns 'https' iff request.raw.socket.encrypted === true, else 'http'.",
        "**Returns:** 'http' or 'https'."
      ],
      "code": {
        "id": "api-validation-security-code-58",
        "language": "typescript",
        "filename": "api-validation-security-58.ts",
        "content": "export declare function resolveClientProtocol(request: HttpRequest, trustConfig?: ProxyTrustConfig): \"http\" | \"https\";",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`",
            "HttpRequest (reads x-forwarded-proto and raw.socket.encrypted)."
          ],
          [
            "`trustConfig`",
            "Optional",
            "`ProxyTrustConfig`",
            "ProxyTrustConfig = false."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-validation-security-code-59",
        "language": "typescript",
        "filename": "api-validation-security-59.ts",
        "content": "import { resolveClientProtocol, type ProxyTrustConfig } from \"@rovixjs-internal/security\";\nimport type { HttpRequest } from \"@rovixjs-internal/http\";\n\nfunction getScheme(req: HttpRequest, trust: ProxyTrustConfig): \"http\" | \"https\" {\n  return resolveClientProtocol(req, trust);\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`ProxyTrustConfig`](#proxytrustconfig) · [`resolveClientIp`](#resolveclientip) · [`compileProxyTrust`](#compileproxytrust)"
    },
    {
      "title": "`securityHeaders`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { securityHeaders } from \"@rovixjs-internal/security\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Creates middleware that injects precompiled security headers onto responses and unwinds them onto thrown HttpErrors.",
        "**Behavior & Lifecycle:** Precompiles headers once at creation. Existing response.headers override compiled defaults on normal returns; on downstream HttpError, attaches compiled headers via cause.withHeaders(compiled) and rethrows.",
        "**Returns:** HttpMiddleware<TContext> merging compiled headers under response.headers.",
        "**Errors & Edge Cases:** Propagates downstream errors."
      ],
      "code": {
        "id": "api-validation-security-code-60",
        "language": "typescript",
        "filename": "api-validation-security-60.ts",
        "content": "export declare function securityHeaders<TContext>(options?: SecurityHeadersOptions): HttpMiddleware<TContext>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Optional",
            "`SecurityHeadersOptions`",
            "SecurityHeadersOptions = {}."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-validation-security-code-61",
        "language": "typescript",
        "filename": "api-validation-security-61.ts",
        "content": "import { createRouter } from \"@rovixjs-internal/router\";\nimport { securityHeaders } from \"@rovixjs-internal/security\";\n\nconst router = createRouter((r) => {\n  r.use(securityHeaders({ frameOptions: \"DENY\", xContentTypeOptions: \"nosniff\" }));\n});\nvoid router;",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`compileSecurityHeaders`](#compilesecurityheaders) · [`defaultSecurityHeaders`](#defaultsecurityheaders) · [`SecurityHeadersOptions`](#securityheadersoptions) · [`securityPreset`](#securitypreset)"
    },
    {
      "title": "`SecurityHeadersOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { SecurityHeadersOptions } from \"@rovixjs-internal/security\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Configuration options controlling each HTTP security header emitted by compileSecurityHeaders and securityHeaders."
      ],
      "code": {
        "id": "api-validation-security-code-62",
        "language": "typescript",
        "filename": "api-validation-security-62.ts",
        "content": "export interface SecurityHeadersOptions {\n    readonly contentSecurityPolicy?: ContentSecurityPolicyOptions | false | undefined;\n    readonly crossOriginEmbedderPolicy?: \"credentialless\" | \"require-corp\" | \"unsafe-none\" | false | undefined;\n    readonly crossOriginOpenerPolicy?: \"same-origin\" | \"same-origin-allow-popups\" | \"unsafe-none\" | false | undefined;\n    readonly crossOriginResourcePolicy?: \"cross-origin\" | \"same-origin\" | \"same-site\" | false | undefined;\n    readonly dnsPrefetchControl?: \"off\" | \"on\" | false | undefined;\n    readonly downloadOptions?: \"noopen\" | false | undefined;\n    readonly frameOptions?: \"DENY\" | \"SAMEORIGIN\" | false | undefined;\n    readonly originAgentCluster?: boolean | undefined;\n    readonly permittedCrossDomainPolicies?: \"all\" | \"by-content-type\" | \"master-only\" | \"none\" | false | undefined;\n    readonly referrerPolicy?: \"no-referrer\" | \"no-referrer-when-downgrade\" | \"origin\" | \"origin-when-cross-origin\" | \"same-origin\" | \"strict-origin\" | \"strict-origin-when-cross-origin\" | \"unsafe-url\" | false | undefined;\n    readonly strictTransportSecurity?: StrictTransportSecurityOptions | false | undefined;\n    readonly xContentTypeOptions?: \"nosniff\" | false | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`contentSecurityPolicy`",
            "Optional",
            "`ContentSecurityPolicyOptions | false | undefined`",
            "ContentSecurityPolicyOptions | false | undefined (opt-in)."
          ],
          [
            "`crossOriginEmbedderPolicy`",
            "Optional",
            "`\"credentialless\" | \"require-corp\" | \"unsafe-none\" | false | undefined`",
            "'credentialless' | 'require-corp' | 'unsafe-none' | false | undefined (opt-in)."
          ],
          [
            "`crossOriginOpenerPolicy`",
            "Optional",
            "`\"same-origin\" | \"same-origin-allow-popups\" | \"unsafe-none\" | false | undefined`",
            "'same-origin' | 'same-origin-allow-popups' | 'unsafe-none' | false | undefined (default 'same-origin')."
          ],
          [
            "`crossOriginResourcePolicy`",
            "Optional",
            "`\"cross-origin\" | \"same-origin\" | \"same-site\" | false | undefined`",
            "'cross-origin' | 'same-origin' | 'same-site' | false | undefined (default 'same-origin')."
          ],
          [
            "`dnsPrefetchControl`",
            "Optional",
            "`\"off\" | \"on\" | false | undefined`",
            "'off' | 'on' | false | undefined (default 'off')."
          ],
          [
            "`downloadOptions`",
            "Optional",
            "`\"noopen\" | false | undefined`",
            "'noopen' | false | undefined (default 'noopen')."
          ],
          [
            "`frameOptions`",
            "Optional",
            "`\"DENY\" | \"SAMEORIGIN\" | false | undefined`",
            "'DENY' | 'SAMEORIGIN' | false | undefined (default 'DENY')."
          ],
          [
            "`originAgentCluster`",
            "Optional",
            "`boolean | undefined`",
            "boolean | undefined (emits '?1' unless false)."
          ],
          [
            "`permittedCrossDomainPolicies`",
            "Optional",
            "`\"all\" | \"by-content-type\" | \"master-only\" | \"none\" | false | undefined`",
            "'all' | 'by-content-type' | 'master-only' | 'none' | false | undefined (default 'none')."
          ],
          [
            "`referrerPolicy`",
            "Optional",
            "`\"no-referrer\" | \"no-referrer-when-downgrade\" | \"origin\" | \"origin-when-cross-origin\" | \"same-origin\" | \"strict-origin\" | \"strict-origin-when-cross-origin\" | \"unsafe-url\" | false | undefined`",
            "Referrer policy value or false | undefined (default 'no-referrer')."
          ],
          [
            "`strictTransportSecurity`",
            "Optional",
            "`StrictTransportSecurityOptions | false | undefined`",
            "StrictTransportSecurityOptions | false | undefined (opt-in)."
          ],
          [
            "`xContentTypeOptions`",
            "Optional",
            "`\"nosniff\" | false | undefined`",
            "'nosniff' | false | undefined (default 'nosniff')."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`compileSecurityHeaders`](#compilesecurityheaders) · [`securityHeaders`](#securityheaders) · [`ContentSecurityPolicyOptions`](#contentsecuritypolicyoptions) · [`StrictTransportSecurityOptions`](#stricttransportsecurityoptions)"
    },
    {
      "title": "`securityPreset`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { securityPreset } from \"@rovixjs-internal/security\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Composes securityHeaders, optional cors, and optional rateLimit into a single security middleware.",
        "**Returns:** HttpMiddleware<TContext> running enabled middleware in order [securityHeaders, cors, rateLimit] via composeMiddleware.",
        "**Errors & Edge Cases:** Throws TypeError synchronously if cors is given origin: '*' with credentials: true; propagates runtime errors from composed middleware."
      ],
      "code": {
        "id": "api-validation-security-code-63",
        "language": "typescript",
        "filename": "api-validation-security-63.ts",
        "content": "export declare function securityPreset<TContext>(options?: SecurityPresetOptions<TContext>): HttpMiddleware<TContext>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Optional",
            "`SecurityPresetOptions<TContext>`",
            "SecurityPresetOptions<TContext> = {} (headers enabled by default unless false; cors and rateLimit included only when defined and not false)."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-validation-security-code-64",
        "language": "typescript",
        "filename": "api-validation-security-64.ts",
        "content": "import { createNodeHttpApplication } from \"@rovixjs-internal/node\";\nimport { securityPreset } from \"@rovixjs-internal/security\";\n\nconst app = createNodeHttpApplication();\napp.use(securityPreset({\n  cors: { origin: [\"https://app.example.com\"] },\n  rateLimit: { maxRequests: 100, windowMs: 60_000 },\n}));",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`SecurityPresetOptions`](#securitypresetoptions) · [`securityHeaders`](#securityheaders) · [`cors`](#cors) · [`rateLimit`](#ratelimit)"
    },
    {
      "title": "`SecurityPresetOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { SecurityPresetOptions } from \"@rovixjs-internal/security\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Options object enabling, configuring, or disabling headers, CORS, and rate limiting in securityPreset()."
      ],
      "code": {
        "id": "api-validation-security-code-65",
        "language": "typescript",
        "filename": "api-validation-security-65.ts",
        "content": "export interface SecurityPresetOptions<TContext = unknown> {\n    readonly cors?: CorsOptions | false | undefined;\n    readonly headers?: SecurityHeadersOptions | false | undefined;\n    readonly rateLimit?: RateLimitOptions<TContext> | false | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`cors`",
            "Optional",
            "`CorsOptions | false | undefined`",
            "Optional CorsOptions | false (disabled when omitted or false)."
          ],
          [
            "`headers`",
            "Optional",
            "`SecurityHeadersOptions | false | undefined`",
            "Optional SecurityHeadersOptions | false (enabled with defaults when omitted; disabled when false)."
          ],
          [
            "`rateLimit`",
            "Optional",
            "`RateLimitOptions<TContext> | false | undefined`",
            "Optional RateLimitOptions<TContext> | false (disabled when omitted or false)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`securityPreset`](#securitypreset) · [`CorsOptions`](#corsoptions) · [`SecurityHeadersOptions`](#securityheadersoptions) · [`RateLimitOptions`](#ratelimitoptions)"
    },
    {
      "title": "`StrictTransportSecurityOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { StrictTransportSecurityOptions } from \"@rovixjs-internal/security\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Options configuring the Strict-Transport-Security (HSTS) response header."
      ],
      "code": {
        "id": "api-validation-security-code-66",
        "language": "typescript",
        "filename": "api-validation-security-66.ts",
        "content": "export interface StrictTransportSecurityOptions {\n    readonly includeSubDomains?: boolean | undefined;\n    readonly maxAge?: number | undefined;\n    readonly preload?: boolean | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`includeSubDomains`",
            "Optional",
            "`boolean | undefined`",
            "Optional boolean; appends 'includeSubDomains' unless strictly false."
          ],
          [
            "`maxAge`",
            "Optional",
            "`number | undefined`",
            "Optional max-age seconds (defaults to 15552000)."
          ],
          [
            "`preload`",
            "Optional",
            "`boolean | undefined`",
            "Optional boolean; appends 'preload' only when strictly true."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`SecurityHeadersOptions`](#securityheadersoptions) · [`compileSecurityHeaders`](#compilesecurityheaders)"
    }
  ]
};

export default doc;
