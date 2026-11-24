# RovixJS Validation & Standard Schema v1

**Framework:** RovixJS (`@rovixjs/validation`, `@rovixjs/http`)  
**Audience:** All developers building validated APIs and forms  
**Prerequisites:** Schema library basics (Zod, Valibot, or ArkType)  
**Verification:** Verified against validation runtime fixture (`project:crud-tutorial-users`, 7/7 assertions) and `tests/validation.test.ts` (10 tests)  

---

## 1. Overview — What is Standard Schema v1?

In traditional Node.js backend frameworks, validation is tightly bound to a specific schema library (e.g., `class-validator`, `joi`, or `yup`). If your team prefers Zod or Valibot, you are forced to write custom pipes, decorators, or glue code.

RovixJS embraces the **Standard Schema v1** specification (`~standard`). Standard Schema is an open, vendor-neutral interface adopted by the modern TypeScript ecosystem:

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                         STANDARD SCHEMA V1 ADAPTER                               │
├─────────────────────┬────────────────────────────┬───────────────────────────────┤
│ Universal Interop   │ Zero Framework Lock-In     │ Standard RFC 7807 Errors      │
│ • Works with Zod    │ • @rovixjs/validation has  │ • Automatic HTTP 400 Problem  │
│ • Works with Valibot│   zero hard dependency on  │   Details formatting          │
│ • Works with ArkType│   any schema library       │ • Formatted issues: path/msg  │
└─────────────────────┴────────────────────────────┴───────────────────────────────┘
```

---

## 2. Installing Your Preferred Schema Library

Choose and install whichever schema validator your team prefers:

```bash
# Using Zod:
npm install zod

# Or using Valibot (ultra-lightweight):
npm install valibot

# Or using ArkType (fastest syntax):
npm install arktype
```

RovixJS automatically detects the Standard Schema contract on any schema object!

---

## 3. How to Validate Request Data

RovixJS provides three specialized validation middlewares:
- `validateBody(schema)`: Validates parsed JSON or form request body.
- `validateQuery(schema)`: Validates URL search/query parameters.
- `validateParams(schema)`: Validates path parameters (`:id`).

### 3.1. Validating Request Bodies with Zod
```typescript
import { z } from "zod";
import { validateBody } from "@rovixjs/validation";
import { jsonResponse } from "@rovixjs/http";

// 1. Define your Zod schema
export const CreateUserSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email format"),
  age: z.number().int().min(18, "Must be at least 18 years old").optional(),
});

// Extract TypeScript type automatically
export type CreateUserInput = z.infer<typeof CreateUserSchema>;

// 2. Attach validateBody to your route
r.post(
  "/api/users",
  {
    middleware: [validateBody(CreateUserSchema)],
  },
  async (req, ctx) => {
    // Validated, sanitized data is available on ctx.validatedBody
    const body = ctx.validatedBody as CreateUserInput;
    
    console.log(`Creating user: ${body.name} (${body.email})`);
    return jsonResponse({ success: true, user: body }, 201);
  }
);
```

### 3.2. Validating Request Bodies with Valibot
```typescript
import * as v from "valibot";
import { validateBody } from "@rovixjs/validation";

// Valibot schema implements ~standard natively
export const ProductSchema = v.object({
  sku: v.pipe(v.string(), v.minLength(4)),
  price: v.pipe(v.number(), v.minValue(0)),
});

r.post("/api/products", { middleware: [validateBody(ProductSchema)] }, async (req, ctx) => {
  const product = ctx.validatedBody;
  return jsonResponse({ created: product });
});
```

---

## 4. RFC 7807 Problem Details Error Formatting

When validation fails, RovixJS automatically intercepts the error and returns a standardized **RFC 7807 Problem Details** response with HTTP status `400 Bad Request`:

### Example Request:
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "A", "email": "invalid-email"}'
```

### Formatted Response (`Content-Type: application/problem+json`):
```json
{
  "type": "https://rovixjs.org/errors/validation-failed",
  "title": "Validation Failed",
  "status": 400,
  "code": "ROVIX_VALIDATION_ERROR",
  "detail": "Request validation failed with 2 issues",
  "issues": [
    {
      "path": "name",
      "message": "Name must be at least 2 characters"
    },
    {
      "path": "email",
      "message": "Invalid email format"
    }
  ]
}
```

---

## 5. Direct Manual Validation (`validateStandardSchema`)

You can also validate data programmatically inside services or utilities without using middleware:

```typescript
import { validateStandardSchema } from "@rovixjs/validation";
import { CreateUserSchema } from "./schemas.js";

async function processIncomingJob(rawJobData: unknown) {
  // Throws ValidationError if data fails schema validation
  const validatedJob = await validateStandardSchema(CreateUserSchema, rawJobData);
  console.log("Job is valid:", validatedJob.email);
}
```

---

## 6. Next Steps

- Explore the complete [Defense-in-Depth Security Suite](../security/SECURITY.md).
- Connect to databases in the [Database Core & Registry Guide](../database/DATABASE_INTEGRATION.md).
- See full end-to-end usage in the [Complete Users CRUD Master Tutorial](../tutorials/CRUD_TUTORIAL.md).
