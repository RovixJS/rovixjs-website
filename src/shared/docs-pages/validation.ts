// AUTO-GENERATED from docs/validation/VALIDATION.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "validation",
  "title": "Validation & Standard Schema",
  "section": "Validation & Security",
  "description": "Request validation using Standard Schema v1 (Zod, Valibot, ArkType), custom validators, createValidationMiddleware(), getValidatedData(), and ValidationError.",
  "keywords": [
    "validation",
    "standard schema",
    "zod",
    "createValidationMiddleware",
    "getValidatedData"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-what-is-this-&-why-does-it-exist",
      "text": "1. What Is This & Why Does It Exist?",
      "level": 2
    },
    {
      "id": "2-actual-exported-api-@rovixjsvalidation",
      "text": "2. Actual Exported API (`@rovixjs/validation`)",
      "level": 2
    },
    {
      "id": "3-route-validation-middleware-example",
      "text": "3. Route Validation Middleware Example",
      "level": 2
    },
    {
      "id": "4-rfc-7807-problem-details-error-response",
      "text": "4. RFC 7807 Problem Details Error Response",
      "level": 2
    },
    {
      "id": "5-direct-imperative-validation-validaterequest",
      "text": "5. Direct Imperative Validation (`validateRequest`)",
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
      "title": "1. What Is This & Why Does It Exist?",
      "text": "Validating untrusted input (`body`, `query`, `params`, `headers`) in every handler manually creates inconsistent error responses and brittle runtime type casts. `@rovixjs/validation` provides a dependency-free validation layer supporting:",
      "list": [
        "**Standard Schema v1** (`~standard` interface implemented by Zod v3.24+/v4, Valibot, ArkType, etc.).",
        "**Native `ValidationSchema<TInput, TOutput>`** objects implementing `{ validate(value) }`.",
        "**Custom `ValidatorFunction<TOutput>`** functions `(value) => output | Promise<output>`."
      ]
    },
    {
      "text": "When validation fails, `@rovixjs/validation` throws a typed `ValidationError` (HTTP `400 Bad Request`, error code `ROVIX_VALIDATION_ERROR`) formatted cleanly into RFC 7807 Problem Details with structured `invalidParams` paths (`packages/http/src/errors.ts`)."
    },
    {
      "title": "2. Actual Exported API (`@rovixjs/validation`)",
      "callout": {
        "type": "important",
        "text": "**Exact Verified Symbols**: Use `createValidationMiddleware`, `getValidatedData`, `validateRequest`, `compileValidator`, `isStandardSchema`, and `ValidationError`. Helpers named `validateBody`, `validateQuery`, `validateParams`, `validateStandardSchema`, and `ctx.validatedBody` **do not exist** in `@rovixjs/validation`."
      },
      "table": {
        "headers": [
          "Symbol",
          "Signature",
          "Purpose"
        ],
        "rows": [
          [
            "`createValidationMiddleware(options)`",
            "`({ body?, query?, params?, headers?, getBody? }) => HttpMiddleware`",
            "Validates any combination of request parts (`body`, `query`, `params`, `headers`), throws `ValidationError` on failure, and stores typed `ValidatedRequestData` on `context.validated` / WeakMap."
          ],
          [
            "`getValidatedData<T>(context)`",
            "`(context: object) => T`",
            "Safely retrieves `{ body, query, params, headers }` from `context` (works even if the context object is frozen!)."
          ],
          [
            "`validateRequest<T>(value, schema)`",
            "`(value: unknown, validator: SchemaValidator<unknown, T>) => Promise<T>`",
            "Imperative helper to validate any value against a `SchemaValidator` outside middleware."
          ],
          [
            "`compileValidator<T>(schema)`",
            "`(validator: SchemaValidator<unknown, T>) => (val: unknown) => Promise<ValidationResult<T>>`",
            "Compiles any Standard Schema, `ValidationSchema`, or function once into a reusable async validator returning `{ success, data",
            "issues }`."
          ],
          [
            "`isStandardSchema(value)`",
            "`(value: unknown) => value is StandardSchemaV1`",
            "Type guard checking whether an object implements `~standard.validate`."
          ],
          [
            "`ValidationError`",
            "`extends BadRequestError`",
            "Carries `statusCode = 400`, `code = \"ROVIX_VALIDATION_ERROR\"`, and `issues: readonly ValidationIssue[]`."
          ]
        ]
      }
    },
    {
      "title": "3. Route Validation Middleware Example",
      "text": "`createValidationMiddleware` automatically calls `ctx.parseBody()` if `options.body` is configured and `ctx.body` has not been parsed yet (`packages/validation/src/validate.ts` lines 111-129):",
      "code": {
        "id": "validation-code-1",
        "language": "typescript",
        "filename": "validation-1.ts",
        "content": "import { createNodeHttpApplication } from \"@rovixjs/node\";\nimport {\n  createValidationMiddleware,\n  getValidatedData,\n  type StandardSchemaV1,\n} from \"@rovixjs/validation\";\n\nexport interface CreateProductBody {\n  readonly name: string;\n  readonly priceCents: number;\n}\n\nexport interface SearchQuery {\n  readonly category?: string | undefined;\n}\n\n// Example native Standard Schema v1 object (compatible identically with Zod/Valibot schemas)\nconst CreateProductSchema: StandardSchemaV1<unknown, CreateProductBody> = {\n  \"~standard\": {\n    version: 1,\n    vendor: \"example\",\n    validate(value) {\n      if (typeof value !== \"object\" || value === null) {\n        return { issues: [{ message: \"Body must be a JSON object\" }] };\n      }\n      const record = value as Record<string, unknown>;\n      const issues: { message: string; path: (string | number)[] }[] = [];\n      if (typeof record[\"name\"] !== \"string\" || record[\"name\"].trim().length < 2) {\n        issues.push({ message: \"Product name must be at least 2 characters\", path: [\"name\"] });\n      }\n      if (typeof record[\"priceCents\"] !== \"number\" || !Number.isInteger(record[\"priceCents\"]) || record[\"priceCents\"] <= 0) {\n        issues.push({ message: \"priceCents must be a positive integer\", path: [\"priceCents\"] });\n      }\n      if (issues.length > 0) return { issues };\n      return {\n        value: {\n          name: (record[\"name\"] as string).trim(),\n          priceCents: record[\"priceCents\"] as number,\n        },\n      };\n    },\n  },\n};\n\nexport const app = createNodeHttpApplication({\n  routes: (r) => {\n    r.post(\n      \"/api/products\",\n      {\n        middleware: [\n          createValidationMiddleware({\n            body: CreateProductSchema,\n            query: (raw) => {\n              const q = raw as Record<string, unknown>;\n              return {\n                category: typeof q[\"category\"] === \"string\" ? q[\"category\"] : undefined,\n              } satisfies SearchQuery;\n            },\n          }),\n        ],\n      },\n      (ctx) => {\n        const { body, query } = getValidatedData<{\n          body: CreateProductBody;\n          query: SearchQuery;\n        }>(ctx);\n\n        return ctx.json({ created: body, categoryFilter: query.category ?? null }, 201);\n      },\n    );\n  },\n});",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "4. RFC 7807 Problem Details Error Response",
      "text": "When `createValidationMiddleware` rejects invalid input, `createHttpErrorHandler` (configured automatically in `createNodeHttpApplication`) returns HTTP `400` (`Content-Type: application/problem+json; charset=utf-8`):",
      "code": {
        "id": "validation-code-2",
        "language": "json",
        "content": "{\n  \"type\": \"https://rovixjs.dev/errors/400\",\n  \"title\": \"Bad Request\",\n  \"status\": 400,\n  \"detail\": \"Validation failed at 'body.name': Product name must be at least 2 characters\",\n  \"instance\": \"/api/products\",\n  \"code\": \"ROVIX_VALIDATION_ERROR\",\n  \"correlationId\": \"9fa81c3b-4191-4e78-9580-b7470f1a9a83\",\n  \"invalidParams\": [\n    {\n      \"name\": \"body.name\",\n      \"reason\": \"Product name must be at least 2 characters\"\n    }\n  ]\n}",
        "executable": false,
        "verificationType": "none"
      }
    },
    {
      "text": "Notice that `createValidationMiddleware` prefixes each issue's path with its request segment (`\"body\"`, `\"query\"`, `\"params\"`, or `\"headers\"`)."
    },
    {
      "title": "5. Direct Imperative Validation (`validateRequest`)",
      "text": "Outside HTTP middleware (such as background workers or CLI inputs), use `validateRequest(input, schema)`:",
      "code": {
        "id": "validation-code-3",
        "language": "typescript",
        "filename": "validation-3.ts",
        "content": "import { validateRequest } from \"@rovixjs/validation\";\n\nconst rawJobPayload: unknown = { id: \"job-123\" };\n\nconst payload = await validateRequest(rawJobPayload, (input) => {\n  if (typeof input !== \"object\" || input === null || typeof (input as { id?: unknown }).id !== \"string\") {\n    throw new Error(\"Job payload requires string 'id'\");\n  }\n  return input as { id: string };\n});",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "text": "*(If a `ValidatorFunction` throws a standard `Error`, `compileValidator` converts it into a `ValidationResult` failure issue, and `validateRequest` throws `ValidationError`.)*"
    },
    {
      "title": "6. Next Steps",
      "list": [
        "[Security Suite](/docs/security) — Combine schema validation with request timeouts, headers, CORS, and rate limiting.",
        "[Complete Users CRUD Tutorial](/docs/crud-tutorial) — See full request validation wired with Drizzle and DI."
      ]
    }
  ]
};

export default doc;
