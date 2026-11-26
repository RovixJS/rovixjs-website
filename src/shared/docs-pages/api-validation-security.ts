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
          "AST Exports",
          "Status",
          "Role"
        ],
        "rows": [
          [
            "`@rovixjs-internal/validation`",
            "17",
            "Implemented",
            "Standard Schema v1 compiler, validation middleware, getValidatedData, and ValidationError."
          ],
          [
            "`@rovixjs-internal/security`",
            "31",
            "Implemented",
            "Defense-in-depth securityPreset, CSP/HSTS headers, CORS, CSRF, rate limiting, and proxy trust utilities."
          ]
        ]
      }
    },
    {
      "title": "`@rovixjs-internal/validation`",
      "text": "Standard Schema v1 compiler, validation middleware, getValidatedData, and ValidationError. Total AST-verified exports: **17**.",
      "table": {
        "headers": [
          "Symbol",
          "Kind",
          "Summary"
        ],
        "rows": [
          [
            "`compileValidator`",
            "`function`",
            "Exported function from `@rovixjs-internal/validation`."
          ],
          [
            "`createValidationMiddleware`",
            "`function`",
            "Exported function from `@rovixjs-internal/validation`."
          ],
          [
            "`getValidatedData`",
            "`function`",
            "Exported function from `@rovixjs-internal/validation`."
          ],
          [
            "`isStandardSchema`",
            "`function`",
            "Exported function from `@rovixjs-internal/validation`."
          ],
          [
            "`RequestValidationOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/validation`."
          ],
          [
            "`SchemaValidator`",
            "`type`",
            "Exported type from `@rovixjs-internal/validation`."
          ],
          [
            "`StandardSchemaV1`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/validation`."
          ],
          [
            "`StandardSchemaV1Issue`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/validation`."
          ],
          [
            "`StandardSchemaV1Result`",
            "`type`",
            "Exported type from `@rovixjs-internal/validation`."
          ],
          [
            "`ValidatedContext`",
            "`type`",
            "Exported type from `@rovixjs-internal/validation`."
          ],
          [
            "`ValidatedRequestData`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/validation`."
          ],
          [
            "`validateRequest`",
            "`function`",
            "Exported function from `@rovixjs-internal/validation`."
          ],
          [
            "`ValidationError`",
            "`class`",
            "Exported class from `@rovixjs-internal/validation`."
          ],
          [
            "`ValidationIssue`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/validation`."
          ],
          [
            "`ValidationResult`",
            "`type`",
            "Exported type from `@rovixjs-internal/validation`."
          ],
          [
            "`ValidationSchema`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/validation`."
          ],
          [
            "`ValidatorFunction`",
            "`type`",
            "Exported type from `@rovixjs-internal/validation`."
          ]
        ]
      }
    },
    {
      "title": "`compileValidator`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/validation` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-1",
        "language": "typescript",
        "filename": "api-validation-security-1.ts",
        "content": "export declare function compileValidator<TOutput>(validator: SchemaValidator<unknown, TOutput>): (value: unknown) => Promise<ValidationResult<TOutput>>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`validator`",
            "Required",
            "`SchemaValidator<unknown, TOutput>`"
          ]
        ]
      }
    },
    {
      "title": "`createValidationMiddleware`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/validation` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-2",
        "language": "typescript",
        "filename": "api-validation-security-2.ts",
        "content": "export declare function createValidationMiddleware<TContext extends {\n    readonly body?: unknown;\n    readonly params?: Readonly<Record<string, unknown>> | undefined;\n    readonly queryString?: string | undefined;\n    readonly request?: HttpRequest | undefined;\n}, TBody = unknown, TQuery = unknown, TParams = unknown, THeaders = unknown>(options: RequestValidationOptions<TBody, TQuery, TParams, THeaders>): HttpMiddleware<TContext>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`RequestValidationOptions<TBody, TQuery, TParams, THeaders>`"
          ]
        ]
      }
    },
    {
      "title": "`getValidatedData`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/validation` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-3",
        "language": "typescript",
        "filename": "api-validation-security-3.ts",
        "content": "export declare function getValidatedData<T = ValidatedRequestData>(context: object): T;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`context`",
            "Required",
            "`object`"
          ]
        ]
      }
    },
    {
      "title": "`isStandardSchema`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/validation` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-4",
        "language": "typescript",
        "filename": "api-validation-security-4.ts",
        "content": "export declare function isStandardSchema(value: unknown): value is StandardSchemaV1;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`value`",
            "Required",
            "`unknown`"
          ]
        ]
      }
    },
    {
      "title": "`RequestValidationOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/validation` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-5",
        "language": "typescript",
        "filename": "api-validation-security-5.ts",
        "content": "export interface RequestValidationOptions<TBody = unknown, TQuery = unknown, TParams = unknown, THeaders = unknown> {\n    readonly body?: SchemaValidator<unknown, TBody> | undefined;\n    readonly getBody?: ((context: unknown) => unknown) | undefined;\n    readonly headers?: SchemaValidator<unknown, THeaders> | undefined;\n    readonly params?: SchemaValidator<unknown, TParams> | undefined;\n    readonly query?: SchemaValidator<unknown, TQuery> | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`body`",
            "Optional",
            "`SchemaValidator<unknown, TBody> | undefined`"
          ],
          [
            "`getBody`",
            "Optional",
            "`((context: unknown) => unknown) | undefined`"
          ],
          [
            "`headers`",
            "Optional",
            "`SchemaValidator<unknown, THeaders> | undefined`"
          ],
          [
            "`params`",
            "Optional",
            "`SchemaValidator<unknown, TParams> | undefined`"
          ],
          [
            "`query`",
            "Optional",
            "`SchemaValidator<unknown, TQuery> | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`SchemaValidator`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/validation` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-6",
        "language": "typescript",
        "filename": "api-validation-security-6.ts",
        "content": "export type SchemaValidator<TInput = unknown, TOutput = TInput> = StandardSchemaV1<TInput, TOutput> | ValidationSchema<TInput, TOutput> | ValidatorFunction<TOutput>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`StandardSchemaV1`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/validation` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-7",
        "language": "typescript",
        "filename": "api-validation-security-7.ts",
        "content": "export interface StandardSchemaV1<TInput = unknown, TOutput = TInput> {\n    readonly \"~standard\": {\n        readonly validate: (value: unknown) => Promise<StandardSchemaV1Result<TOutput>> | StandardSchemaV1Result<TOutput>;\n        readonly vendor: string;\n        readonly version: 1;\n    };\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`\"~standard\"`",
            "Required",
            "`{         readonly validate: (value: unknown) => Promise<StandardSchemaV1Result<TOutput>> | StandardSchema...`"
          ]
        ]
      }
    },
    {
      "title": "`StandardSchemaV1Issue`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/validation` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-8",
        "language": "typescript",
        "filename": "api-validation-security-8.ts",
        "content": "export interface StandardSchemaV1Issue {\n    readonly message: string;\n    readonly path?: ReadonlyArray<string | number | symbol | {\n        readonly key: string | number | symbol;\n    }> | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`message`",
            "Required",
            "`string`"
          ],
          [
            "`path`",
            "Optional",
            "`ReadonlyArray<string | number | symbol | {         readonly key: string | number | symbol;     }> | u...`"
          ]
        ]
      }
    },
    {
      "title": "`StandardSchemaV1Result`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/validation` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-9",
        "language": "typescript",
        "filename": "api-validation-security-9.ts",
        "content": "export type StandardSchemaV1Result<T> = {\n    readonly issues?: undefined;\n    readonly value: T;\n} | {\n    readonly issues: readonly StandardSchemaV1Issue[];\n    readonly value?: undefined;\n};",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ValidatedContext`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/validation` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-10",
        "language": "typescript",
        "filename": "api-validation-security-10.ts",
        "content": "export type ValidatedContext<TContext, TValidated> = TContext & {\n    readonly validated: TValidated;\n};",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ValidatedRequestData`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/validation` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-11",
        "language": "typescript",
        "filename": "api-validation-security-11.ts",
        "content": "export interface ValidatedRequestData<TBody = unknown, TQuery = unknown, TParams = unknown, THeaders = unknown> {\n    readonly body: TBody;\n    readonly headers: THeaders;\n    readonly params: TParams;\n    readonly query: TQuery;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`body`",
            "Required",
            "`TBody`"
          ],
          [
            "`headers`",
            "Required",
            "`THeaders`"
          ],
          [
            "`params`",
            "Required",
            "`TParams`"
          ],
          [
            "`query`",
            "Required",
            "`TQuery`"
          ]
        ]
      }
    },
    {
      "title": "`validateRequest`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/validation` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-12",
        "language": "typescript",
        "filename": "api-validation-security-12.ts",
        "content": "export declare function validateRequest<TOutput>(value: unknown, validator: SchemaValidator<unknown, TOutput>): Promise<TOutput>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`value`",
            "Required",
            "`unknown`"
          ],
          [
            "`validator`",
            "Required",
            "`SchemaValidator<unknown, TOutput>`"
          ]
        ]
      }
    },
    {
      "title": "`ValidationError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/validation` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-13",
        "language": "typescript",
        "filename": "api-validation-security-13.ts",
        "content": "export declare class ValidationError extends BadRequestError {\n    readonly issues: readonly ValidationIssue[];\n    constructor(issues: readonly ValidationIssue[], message?: string);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ValidationIssue`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/validation` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-14",
        "language": "typescript",
        "filename": "api-validation-security-14.ts",
        "content": "export interface ValidationIssue {\n    readonly code?: string | undefined;\n    readonly message: string;\n    readonly path?: readonly (string | number)[] | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`code`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`message`",
            "Required",
            "`string`"
          ],
          [
            "`path`",
            "Optional",
            "`readonly (string | number)[] | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`ValidationResult`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/validation` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-15",
        "language": "typescript",
        "filename": "api-validation-security-15.ts",
        "content": "export type ValidationResult<T> = {\n    readonly data: T;\n    readonly issues?: undefined;\n    readonly success: true;\n} | {\n    readonly data?: undefined;\n    readonly issues: readonly ValidationIssue[];\n    readonly success: false;\n};",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ValidationSchema`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/validation` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-16",
        "language": "typescript",
        "filename": "api-validation-security-16.ts",
        "content": "export interface ValidationSchema<TInput = unknown, TOutput = TInput> {\n    validate(value: unknown): Promise<ValidationResult<TOutput>> | ValidationResult<TOutput>;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`validate`",
            "Required",
            "`Promise<ValidationResult<TOutput>> | ValidationResult<TOutput>`"
          ]
        ]
      }
    },
    {
      "title": "`ValidatorFunction`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/validation` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-17",
        "language": "typescript",
        "filename": "api-validation-security-17.ts",
        "content": "export type ValidatorFunction<TOutput> = (value: unknown) => Promise<TOutput> | TOutput;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`@rovixjs-internal/security`",
      "text": "Defense-in-depth securityPreset, CSP/HSTS headers, CORS, CSRF, rate limiting, and proxy trust utilities. Total AST-verified exports: **31**.",
      "table": {
        "headers": [
          "Symbol",
          "Kind",
          "Summary"
        ],
        "rows": [
          [
            "`compileProxyTrust`",
            "`function`",
            "Exported function from `@rovixjs-internal/security`."
          ],
          [
            "`compileSecurityHeaders`",
            "`function`",
            "Exported function from `@rovixjs-internal/security`."
          ],
          [
            "`ContentSecurityPolicyOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/security`."
          ],
          [
            "`cors`",
            "`function`",
            "Exported function from `@rovixjs-internal/security`."
          ],
          [
            "`CorsOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/security`."
          ],
          [
            "`CorsOrigin`",
            "`type`",
            "Exported type from `@rovixjs-internal/security`."
          ],
          [
            "`csrf`",
            "`function`",
            "Exported function from `@rovixjs-internal/security`."
          ],
          [
            "`CsrfCookieOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/security`."
          ],
          [
            "`CsrfOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/security`."
          ],
          [
            "`defaultMaxBodyBytes`",
            "`const`",
            "Exported const from `@rovixjs-internal/security`."
          ],
          [
            "`defaultSecurityHeaders`",
            "`const`",
            "Exported const from `@rovixjs-internal/security`."
          ],
          [
            "`generateCsrfToken`",
            "`function`",
            "Exported function from `@rovixjs-internal/security`."
          ],
          [
            "`MemoryRateLimitStore`",
            "`class`",
            "Exported class from `@rovixjs-internal/security`."
          ],
          [
            "`ProxyTrustConfig`",
            "`type`",
            "Exported type from `@rovixjs-internal/security`."
          ],
          [
            "`ProxyTrustOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/security`."
          ],
          [
            "`rateLimit`",
            "`function`",
            "Exported function from `@rovixjs-internal/security`."
          ],
          [
            "`RateLimitOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/security`."
          ],
          [
            "`RateLimitResult`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/security`."
          ],
          [
            "`RateLimitStore`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/security`."
          ],
          [
            "`readBody`",
            "`function`",
            "Exported function from `@rovixjs-internal/security`."
          ],
          [
            "`ReadBodyOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/security`."
          ],
          [
            "`readJsonBody`",
            "`function`",
            "Exported function from `@rovixjs-internal/security`."
          ],
          [
            "`readTextBody`",
            "`function`",
            "Exported function from `@rovixjs-internal/security`."
          ],
          [
            "`requestTimeout`",
            "`function`",
            "Exported function from `@rovixjs-internal/security`."
          ],
          [
            "`resolveClientIp`",
            "`function`",
            "Exported function from `@rovixjs-internal/security`."
          ],
          [
            "`resolveClientProtocol`",
            "`function`",
            "Exported function from `@rovixjs-internal/security`."
          ],
          [
            "`securityHeaders`",
            "`function`",
            "Exported function from `@rovixjs-internal/security`."
          ],
          [
            "`SecurityHeadersOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/security`."
          ],
          [
            "`securityPreset`",
            "`function`",
            "Exported function from `@rovixjs-internal/security`."
          ],
          [
            "`SecurityPresetOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/security`."
          ],
          [
            "`StrictTransportSecurityOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/security`."
          ]
        ]
      }
    },
    {
      "title": "`compileProxyTrust`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-18",
        "language": "typescript",
        "filename": "api-validation-security-18.ts",
        "content": "export declare function compileProxyTrust(config?: ProxyTrustConfig): (ip: string) => boolean;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`config`",
            "Optional",
            "`ProxyTrustConfig`"
          ]
        ]
      }
    },
    {
      "title": "`compileSecurityHeaders`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-19",
        "language": "typescript",
        "filename": "api-validation-security-19.ts",
        "content": "export declare function compileSecurityHeaders(options?: SecurityHeadersOptions): Readonly<Record<string, string>>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Optional",
            "`SecurityHeadersOptions`"
          ]
        ]
      }
    },
    {
      "title": "`ContentSecurityPolicyOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-20",
        "language": "typescript",
        "filename": "api-validation-security-20.ts",
        "content": "export interface ContentSecurityPolicyOptions {\n    readonly directives?: Readonly<Record<string, readonly string[] | string>> | undefined;\n    readonly reportOnly?: boolean | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`directives`",
            "Optional",
            "`Readonly<Record<string, readonly string[] | string>> | undefined`"
          ],
          [
            "`reportOnly`",
            "Optional",
            "`boolean | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`cors`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-21",
        "language": "typescript",
        "filename": "api-validation-security-21.ts",
        "content": "export declare function cors<TContext>(options?: CorsOptions): HttpMiddleware<TContext>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Optional",
            "`CorsOptions`"
          ]
        ]
      }
    },
    {
      "title": "`CorsOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-22",
        "language": "typescript",
        "filename": "api-validation-security-22.ts",
        "content": "export interface CorsOptions {\n    readonly allowedHeaders?: readonly string[] | string | undefined;\n    readonly credentials?: boolean | undefined;\n    readonly exposedHeaders?: readonly string[] | string | undefined;\n    readonly maxAge?: number | undefined;\n    readonly methods?: readonly string[] | string | undefined;\n    readonly origin?: CorsOrigin | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`allowedHeaders`",
            "Optional",
            "`readonly string[] | string | undefined`"
          ],
          [
            "`credentials`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`exposedHeaders`",
            "Optional",
            "`readonly string[] | string | undefined`"
          ],
          [
            "`maxAge`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`methods`",
            "Optional",
            "`readonly string[] | string | undefined`"
          ],
          [
            "`origin`",
            "Optional",
            "`CorsOrigin | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`CorsOrigin`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-23",
        "language": "typescript",
        "filename": "api-validation-security-23.ts",
        "content": "export type CorsOrigin = boolean | string | readonly string[] | RegExp | ((origin: string) => boolean | Promise<boolean>);",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`csrf`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-24",
        "language": "typescript",
        "filename": "api-validation-security-24.ts",
        "content": "export declare function csrf<TContext>(options?: CsrfOptions): HttpMiddleware<TContext>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Optional",
            "`CsrfOptions`"
          ]
        ]
      }
    },
    {
      "title": "`CsrfCookieOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-25",
        "language": "typescript",
        "filename": "api-validation-security-25.ts",
        "content": "export interface CsrfCookieOptions {\n    readonly domain?: string | undefined;\n    readonly httpOnly?: boolean | undefined;\n    readonly maxAge?: number | undefined;\n    readonly name?: string | undefined;\n    readonly path?: string | undefined;\n    readonly sameSite?: \"lax\" | \"none\" | \"strict\" | undefined;\n    readonly secure?: boolean | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`domain`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`httpOnly`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`maxAge`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`name`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`path`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`sameSite`",
            "Optional",
            "`\"lax\" | \"none\" | \"strict\" | undefined`"
          ],
          [
            "`secure`",
            "Optional",
            "`boolean | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`CsrfOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-26",
        "language": "typescript",
        "filename": "api-validation-security-26.ts",
        "content": "export interface CsrfOptions {\n    readonly cookie?: CsrfCookieOptions | undefined;\n    readonly getToken?: ((context: unknown) => string | undefined | Promise<string | undefined>) | undefined;\n    readonly ignoredMethods?: readonly string[] | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`cookie`",
            "Optional",
            "`CsrfCookieOptions | undefined`"
          ],
          [
            "`getToken`",
            "Optional",
            "`((context: unknown) => string | undefined | Promise<string | undefined>) | undefined`"
          ],
          [
            "`ignoredMethods`",
            "Optional",
            "`readonly string[] | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`defaultMaxBodyBytes`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-27",
        "language": "typescript",
        "filename": "api-validation-security-27.ts",
        "content": "export declare const defaultMaxBodyBytes = 1048576;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`defaultSecurityHeaders`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-28",
        "language": "typescript",
        "filename": "api-validation-security-28.ts",
        "content": "export declare const defaultSecurityHeaders: Readonly<Record<string, string>>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`generateCsrfToken`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-29",
        "language": "typescript",
        "filename": "api-validation-security-29.ts",
        "content": "export declare function generateCsrfToken(): string;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`MemoryRateLimitStore`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-30",
        "language": "typescript",
        "filename": "api-validation-security-30.ts",
        "content": "export declare class MemoryRateLimitStore implements RateLimitStore {\n    #private;\n    constructor(cleanupIntervalMs?: number);\n    increment(key: string, windowMs: number, maxRequests: number): RateLimitResult;\n    reset(key: string): void;\n    dispose(): void;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ProxyTrustConfig`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-31",
        "language": "typescript",
        "filename": "api-validation-security-31.ts",
        "content": "export type ProxyTrustConfig = boolean | number | readonly string[] | ((ip: string) => boolean);",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ProxyTrustOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-32",
        "language": "typescript",
        "filename": "api-validation-security-32.ts",
        "content": "export interface ProxyTrustOptions {\n    readonly trustProxy?: ProxyTrustConfig | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`trustProxy`",
            "Optional",
            "`ProxyTrustConfig | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`rateLimit`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-33",
        "language": "typescript",
        "filename": "api-validation-security-33.ts",
        "content": "export declare function rateLimit<TContext>(options?: RateLimitOptions<TContext>): HttpMiddleware<TContext>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Optional",
            "`RateLimitOptions<TContext>`"
          ]
        ]
      }
    },
    {
      "title": "`RateLimitOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-34",
        "language": "typescript",
        "filename": "api-validation-security-34.ts",
        "content": "export interface RateLimitOptions<TContext = unknown> {\n    readonly keyGenerator?: ((context: TContext) => Promise<string> | string) | undefined;\n    readonly maxRequests?: number | undefined;\n    readonly message?: string | undefined;\n    readonly skip?: ((context: TContext) => boolean | Promise<boolean>) | undefined;\n    readonly store?: RateLimitStore | undefined;\n    readonly trustProxy?: ProxyTrustConfig | undefined;\n    readonly windowMs?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`keyGenerator`",
            "Optional",
            "`((context: TContext) => Promise<string> | string) | undefined`"
          ],
          [
            "`maxRequests`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`message`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`skip`",
            "Optional",
            "`((context: TContext) => boolean | Promise<boolean>) | undefined`"
          ],
          [
            "`store`",
            "Optional",
            "`RateLimitStore | undefined`"
          ],
          [
            "`trustProxy`",
            "Optional",
            "`ProxyTrustConfig | undefined`"
          ],
          [
            "`windowMs`",
            "Optional",
            "`number | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`RateLimitResult`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-35",
        "language": "typescript",
        "filename": "api-validation-security-35.ts",
        "content": "export interface RateLimitResult {\n    readonly isLimited: boolean;\n    readonly limit: number;\n    readonly remaining: number;\n    readonly resetMs: number;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`isLimited`",
            "Required",
            "`boolean`"
          ],
          [
            "`limit`",
            "Required",
            "`number`"
          ],
          [
            "`remaining`",
            "Required",
            "`number`"
          ],
          [
            "`resetMs`",
            "Required",
            "`number`"
          ]
        ]
      }
    },
    {
      "title": "`RateLimitStore`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-36",
        "language": "typescript",
        "filename": "api-validation-security-36.ts",
        "content": "export interface RateLimitStore {\n    dispose?(): Promise<void> | void;\n    increment(key: string, windowMs: number, maxRequests: number): Promise<RateLimitResult> | RateLimitResult;\n    reset?(key: string): Promise<void> | void;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`dispose`",
            "Optional",
            "`Promise<void> | void`"
          ],
          [
            "`increment`",
            "Required",
            "`Promise<RateLimitResult> | RateLimitResult`"
          ],
          [
            "`reset`",
            "Optional",
            "`Promise<void> | void`"
          ]
        ]
      }
    },
    {
      "title": "`readBody`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-37",
        "language": "typescript",
        "filename": "api-validation-security-37.ts",
        "content": "export declare function readBody(request: HttpRequest, options?: ReadBodyOptions): Promise<Buffer>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ],
          [
            "`options`",
            "Optional",
            "`ReadBodyOptions`"
          ]
        ]
      }
    },
    {
      "title": "`ReadBodyOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-38",
        "language": "typescript",
        "filename": "api-validation-security-38.ts",
        "content": "export interface ReadBodyOptions {\n    readonly maxBytes?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`maxBytes`",
            "Optional",
            "`number | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`readJsonBody`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-39",
        "language": "typescript",
        "filename": "api-validation-security-39.ts",
        "content": "export declare function readJsonBody<T = unknown>(request: HttpRequest, options?: ReadBodyOptions): Promise<T>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ],
          [
            "`options`",
            "Optional",
            "`ReadBodyOptions`"
          ]
        ]
      }
    },
    {
      "title": "`readTextBody`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-40",
        "language": "typescript",
        "filename": "api-validation-security-40.ts",
        "content": "export declare function readTextBody(request: HttpRequest, options?: ReadBodyOptions & {\n    readonly encoding?: BufferEncoding | undefined;\n}): Promise<string>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ],
          [
            "`options`",
            "Optional",
            "`ReadBodyOptions & {     readonly encoding?: BufferEncoding | undefined; }`"
          ]
        ]
      }
    },
    {
      "title": "`requestTimeout`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-41",
        "language": "typescript",
        "filename": "api-validation-security-41.ts",
        "content": "export declare function requestTimeout<TContext>(timeoutMs: number): HttpMiddleware<TContext>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`timeoutMs`",
            "Required",
            "`number`"
          ]
        ]
      }
    },
    {
      "title": "`resolveClientIp`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-42",
        "language": "typescript",
        "filename": "api-validation-security-42.ts",
        "content": "export declare function resolveClientIp(request: HttpRequest, trustConfig?: ProxyTrustConfig): string;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ],
          [
            "`trustConfig`",
            "Optional",
            "`ProxyTrustConfig`"
          ]
        ]
      }
    },
    {
      "title": "`resolveClientProtocol`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-43",
        "language": "typescript",
        "filename": "api-validation-security-43.ts",
        "content": "export declare function resolveClientProtocol(request: HttpRequest, trustConfig?: ProxyTrustConfig): \"http\" | \"https\";",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`request`",
            "Required",
            "`HttpRequest`"
          ],
          [
            "`trustConfig`",
            "Optional",
            "`ProxyTrustConfig`"
          ]
        ]
      }
    },
    {
      "title": "`securityHeaders`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-44",
        "language": "typescript",
        "filename": "api-validation-security-44.ts",
        "content": "export declare function securityHeaders<TContext>(options?: SecurityHeadersOptions): HttpMiddleware<TContext>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Optional",
            "`SecurityHeadersOptions`"
          ]
        ]
      }
    },
    {
      "title": "`SecurityHeadersOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-45",
        "language": "typescript",
        "filename": "api-validation-security-45.ts",
        "content": "export interface SecurityHeadersOptions {\n    readonly contentSecurityPolicy?: ContentSecurityPolicyOptions | false | undefined;\n    readonly crossOriginEmbedderPolicy?: \"credentialless\" | \"require-corp\" | \"unsafe-none\" | false | undefined;\n    readonly crossOriginOpenerPolicy?: \"same-origin\" | \"same-origin-allow-popups\" | \"unsafe-none\" | false | undefined;\n    readonly crossOriginResourcePolicy?: \"cross-origin\" | \"same-origin\" | \"same-site\" | false | undefined;\n    readonly dnsPrefetchControl?: \"off\" | \"on\" | false | undefined;\n    readonly downloadOptions?: \"noopen\" | false | undefined;\n    readonly frameOptions?: \"DENY\" | \"SAMEORIGIN\" | false | undefined;\n    readonly originAgentCluster?: boolean | undefined;\n    readonly permittedCrossDomainPolicies?: \"all\" | \"by-content-type\" | \"master-only\" | \"none\" | false | undefined;\n    readonly referrerPolicy?: \"no-referrer\" | \"no-referrer-when-downgrade\" | \"origin\" | \"origin-when-cross-origin\" | \"same-origin\" | \"strict-origin\" | \"strict-origin-when-cross-origin\" | \"unsafe-url\" | false | undefined;\n    readonly strictTransportSecurity?: StrictTransportSecurityOptions | false | undefined;\n    readonly xContentTypeOptions?: \"nosniff\" | false | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`contentSecurityPolicy`",
            "Optional",
            "`ContentSecurityPolicyOptions | false | undefined`"
          ],
          [
            "`crossOriginEmbedderPolicy`",
            "Optional",
            "`\"credentialless\" | \"require-corp\" | \"unsafe-none\" | false | undefined`"
          ],
          [
            "`crossOriginOpenerPolicy`",
            "Optional",
            "`\"same-origin\" | \"same-origin-allow-popups\" | \"unsafe-none\" | false | undefined`"
          ],
          [
            "`crossOriginResourcePolicy`",
            "Optional",
            "`\"cross-origin\" | \"same-origin\" | \"same-site\" | false | undefined`"
          ],
          [
            "`dnsPrefetchControl`",
            "Optional",
            "`\"off\" | \"on\" | false | undefined`"
          ],
          [
            "`downloadOptions`",
            "Optional",
            "`\"noopen\" | false | undefined`"
          ],
          [
            "`frameOptions`",
            "Optional",
            "`\"DENY\" | \"SAMEORIGIN\" | false | undefined`"
          ],
          [
            "`originAgentCluster`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`permittedCrossDomainPolicies`",
            "Optional",
            "`\"all\" | \"by-content-type\" | \"master-only\" | \"none\" | false | undefined`"
          ],
          [
            "`referrerPolicy`",
            "Optional",
            "`\"no-referrer\" | \"no-referrer-when-downgrade\" | \"origin\" | \"origin-when-cross-origin\" | \"same-origin\" |...`"
          ],
          [
            "`strictTransportSecurity`",
            "Optional",
            "`StrictTransportSecurityOptions | false | undefined`"
          ],
          [
            "`xContentTypeOptions`",
            "Optional",
            "`\"nosniff\" | false | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`securityPreset`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-46",
        "language": "typescript",
        "filename": "api-validation-security-46.ts",
        "content": "export declare function securityPreset<TContext>(options?: SecurityPresetOptions<TContext>): HttpMiddleware<TContext>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Optional",
            "`SecurityPresetOptions<TContext>`"
          ]
        ]
      }
    },
    {
      "title": "`SecurityPresetOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-47",
        "language": "typescript",
        "filename": "api-validation-security-47.ts",
        "content": "export interface SecurityPresetOptions<TContext = unknown> {\n    readonly cors?: CorsOptions | false | undefined;\n    readonly headers?: SecurityHeadersOptions | false | undefined;\n    readonly rateLimit?: RateLimitOptions<TContext> | false | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`cors`",
            "Optional",
            "`CorsOptions | false | undefined`"
          ],
          [
            "`headers`",
            "Optional",
            "`SecurityHeadersOptions | false | undefined`"
          ],
          [
            "`rateLimit`",
            "Optional",
            "`RateLimitOptions<TContext> | false | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`StrictTransportSecurityOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/security` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-validation-security-code-48",
        "language": "typescript",
        "filename": "api-validation-security-48.ts",
        "content": "export interface StrictTransportSecurityOptions {\n    readonly includeSubDomains?: boolean | undefined;\n    readonly maxAge?: number | undefined;\n    readonly preload?: boolean | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`includeSubDomains`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`maxAge`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`preload`",
            "Optional",
            "`boolean | undefined`"
          ]
        ]
      }
    }
  ]
};

export default doc;
