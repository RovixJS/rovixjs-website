# Validation & Standard Schema v1

**Framework Package:** `@rovixjs/validation` (`packages/validation/src/contracts.ts`, `validate.ts`, `errors.ts`)  
**Audience:** Backend Developers  
**Level:** Beginner  
**Prerequisites:** [HTTP Server & Dual Radix Routing](../http-routing/HTTP_AND_ROUTING.md), [Request Body Parsing](../http-routing/REQUEST_BODY_PARSING.md)  
**Related Guides:** [Complete Users CRUD Tutorial](../tutorials/CRUD_TUTORIAL.md), [Logging & Error Handling](../observability/LOGGING_AND_ERRORS.md)

---

## 1. What Is This & Why Does It Exist?

Validating untrusted input (`body`, `query`, `params`, `headers`) in every handler manually creates inconsistent error responses and brittle runtime type casts. `@rovixjs/validation` provides a dependency-free validation layer supporting:

1. **Standard Schema v1** (`~standard` interface implemented by Zod v3.24+/v4, Valibot, ArkType, etc.).
2. **Native `ValidationSchema<TInput, TOutput>`** objects implementing `{ validate(value) }`.
3. **Custom `ValidatorFunction<TOutput>`** functions `(value) => output | Promise<output>`.

When validation fails, `@rovixjs/validation` throws a typed `ValidationError` (HTTP `400 Bad Request`, error code `ROVIX_VALIDATION_ERROR`) formatted cleanly into RFC 7807 Problem Details with structured `invalidParams` paths (`packages/http/src/errors.ts`).

---

## 2. Actual Exported API (`@rovixjs/validation`)

> [!IMPORTANT]
> **Exact Verified Symbols**: Use `createValidationMiddleware`, `getValidatedData`, `validateRequest`, `compileValidator`, `isStandardSchema`, and `ValidationError`. Helpers named `validateBody`, `validateQuery`, `validateParams`, `validateStandardSchema`, and `ctx.validatedBody` **do not exist** in `@rovixjs/validation`.

| Symbol | Signature | Purpose |
| :--- | :--- | :--- |
| `createValidationMiddleware(options)` | `({ body?, query?, params?, headers?, getBody? }) => HttpMiddleware` | Validates any combination of request parts (`body`, `query`, `params`, `headers`), throws `ValidationError` on failure, and stores typed `ValidatedRequestData` on `context.validated` / WeakMap. |
| `getValidatedData<T>(context)` | `(context: object) => T` | Safely retrieves `{ body, query, params, headers }` from `context` (works even if the context object is frozen!). |
| `validateRequest<T>(value, schema)` | `(value: unknown, validator: SchemaValidator<unknown, T>) => Promise<T>` | Imperative helper to validate any value against a `SchemaValidator` outside middleware. |
| `compileValidator<T>(schema)` | `(validator: SchemaValidator<unknown, T>) => (val: unknown) => Promise<ValidationResult<T>>` | Compiles any Standard Schema, `ValidationSchema`, or function once into a reusable async validator returning `{ success, data | issues }`. |
| `isStandardSchema(value)` | `(value: unknown) => value is StandardSchemaV1` | Type guard checking whether an object implements `~standard.validate`. |
| `ValidationError` | `extends BadRequestError` | Carries `statusCode = 400`, `code = "ROVIX_VALIDATION_ERROR"`, and `issues: readonly ValidationIssue[]`. |

---

## 3. Route Validation Middleware Example

`createValidationMiddleware` automatically calls `ctx.parseBody()` if `options.body` is configured and `ctx.body` has not been parsed yet (`packages/validation/src/validate.ts` lines 111-129):

```typescript
import { createNodeHttpApplication } from "@rovixjs/node";
import {
  createValidationMiddleware,
  getValidatedData,
  type StandardSchemaV1,
} from "@rovixjs/validation";

export interface CreateProductBody {
  readonly name: string;
  readonly priceCents: number;
}

export interface SearchQuery {
  readonly category?: string | undefined;
}

// Example native Standard Schema v1 object (compatible identically with Zod/Valibot schemas)
const CreateProductSchema: StandardSchemaV1<unknown, CreateProductBody> = {
  "~standard": {
    version: 1,
    vendor: "example",
    validate(value) {
      if (typeof value !== "object" || value === null) {
        return { issues: [{ message: "Body must be a JSON object" }] };
      }
      const record = value as Record<string, unknown>;
      const issues: { message: string; path: (string | number)[] }[] = [];
      if (typeof record["name"] !== "string" || record["name"].trim().length < 2) {
        issues.push({ message: "Product name must be at least 2 characters", path: ["name"] });
      }
      if (typeof record["priceCents"] !== "number" || !Number.isInteger(record["priceCents"]) || record["priceCents"] <= 0) {
        issues.push({ message: "priceCents must be a positive integer", path: ["priceCents"] });
      }
      if (issues.length > 0) return { issues };
      return {
        value: {
          name: (record["name"] as string).trim(),
          priceCents: record["priceCents"] as number,
        },
      };
    },
  },
};

export const app = createNodeHttpApplication({
  routes: (r) => {
    r.post(
      "/api/products",
      {
        middleware: [
          createValidationMiddleware({
            body: CreateProductSchema,
            query: (raw) => {
              const q = raw as Record<string, unknown>;
              return {
                category: typeof q["category"] === "string" ? q["category"] : undefined,
              } satisfies SearchQuery;
            },
          }),
        ],
      },
      (ctx) => {
        const { body, query } = getValidatedData<{
          body: CreateProductBody;
          query: SearchQuery;
        }>(ctx);

        return ctx.json({ created: body, categoryFilter: query.category ?? null }, 201);
      },
    );
  },
});
```

---

## 4. RFC 7807 Problem Details Error Response

When `createValidationMiddleware` rejects invalid input, `createHttpErrorHandler` (configured automatically in `createNodeHttpApplication`) returns HTTP `400` (`Content-Type: application/problem+json; charset=utf-8`):

```json
{
  "type": "https://rovixjs.dev/errors/400",
  "title": "Bad Request",
  "status": 400,
  "detail": "Validation failed at 'body.name': Product name must be at least 2 characters",
  "instance": "/api/products",
  "code": "ROVIX_VALIDATION_ERROR",
  "correlationId": "9fa81c3b-4191-4e78-9580-b7470f1a9a83",
  "invalidParams": [
    {
      "name": "body.name",
      "reason": "Product name must be at least 2 characters"
    }
  ]
}
```

Notice that `createValidationMiddleware` prefixes each issue's path with its request segment (`"body"`, `"query"`, `"params"`, or `"headers"`).

---

## 5. Direct Imperative Validation (`validateRequest`)

Outside HTTP middleware (such as background workers or CLI inputs), use `validateRequest(input, schema)`:

```typescript
import { validateRequest } from "@rovixjs/validation";

const rawJobPayload: unknown = { id: "job-123" };

const payload = await validateRequest(rawJobPayload, (input) => {
  if (typeof input !== "object" || input === null || typeof (input as { id?: unknown }).id !== "string") {
    throw new Error("Job payload requires string 'id'");
  }
  return input as { id: string };
});
```

*(If a `ValidatorFunction` throws a standard `Error`, `compileValidator` converts it into a `ValidationResult` failure issue, and `validateRequest` throws `ValidationError`.)*

---

## 6. Next Steps

- [Security Suite](../security/SECURITY.md) — Combine schema validation with request timeouts, headers, CORS, and rate limiting.
- [Complete Users CRUD Tutorial](../tutorials/CRUD_TUTORIAL.md) — See full request validation wired with Drizzle and DI.
