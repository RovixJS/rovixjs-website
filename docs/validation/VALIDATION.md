# Validation & Standard Schema

**Framework Package:** `@rovixjs-internal/validation` (`packages/validation/src/index.ts`)
**Audience:** Backend Developers
**Level:** Beginner to Intermediate
**Prerequisites:** [HTTP & Routing](../http-routing/HTTP_AND_ROUTING.md), [Request Body Parsing](../http-routing/REQUEST_BODY_PARSING.md)
**Related Guides:** [HTTP Contracts & Error Handling](../http-routing/HTTP_AND_ERROR_HANDLING.md), [Security Suite](../security/SECURITY.md)

---

## 1. Learn: Schema-Agnostic Request Validation

**RovixJS** (`@rovixjs-internal/validation`) provides zero-dependency request validation across bodies, query strings, route parameters, and headers. Rather than locking your codebase into a single schema library, RovixJS natively supports **Standard Schema v1** (`~standard`, implemented by Zod v3.24+/v4, Valibot v1+, and ArkType), structured `ValidationSchema` objects, and plain TypeScript validator functions.

Validation failures throw `ValidationError` (`400 Bad Request`), automatically converted into RFC 7807 `application/problem+json` with structured `invalidParams`.

---

## 2. Understand: Validators, `WeakMap` Storage & Body Order

### Three Interoperable Validator Forms

`SchemaValidator<TInput, TOutput>` accepts any of:

1. **Standard Schema v1 (`StandardSchemaV1`)**: Objects exposing `~standard: { version: 1, vendor, validate }`.
2. **`ValidationSchema`**: Objects implementing `validate(value): ValidationResult<T>` (`{ success: true, data } | { success: false, issues }`).
3. **`ValidatorFunction<T>`**: Plain functions `(value: unknown) => Promise<T> | T` that return parsed output or throw an `Error`.

### Non-Destructive `WeakMap` Storage

RovixJS freezes `RouteContext` objects per request. Mutating `ctx.validated = ...` directly would throw in strict mode, so `createValidationMiddleware` stores frozen `ValidatedRequestData` inside an internal `WeakMap` keyed by context. Retrieve typed validated input with **`getValidatedData<T>(ctx)`** (never `validateBody()`, which does not exist).

### Automatic Body Reading Order

When validating `body`, `createValidationMiddleware` resolves raw input in order:

1. Custom `options.getBody(ctx)` if provided.
2. Cached `ctx.body` if already populated by `bodyParser: true`.
3. Automatic lazy call to `await ctx.parseBody()` on `RouteContext`.

---

## 3. Quick Start

**File:** `src/validation-quickstart.ts`

```ts
import { createApplication } from "@rovixjs-internal/node";
import {
  createValidationMiddleware,
  getValidatedData,
  type ValidatedRequestData,
  type ValidationSchema,
} from "@rovixjs-internal/validation";

interface CreateNoteBody {
  readonly title: string;
}

const noteBodySchema: ValidationSchema<unknown, CreateNoteBody> = {
  validate(raw) {
    const obj = typeof raw === "object" && raw !== null ? (raw as Record<string, unknown>) : {};
    const title = typeof obj["title"] === "string" ? obj["title"].trim() : "";
    if (title.length < 3) {
      return {
        success: false,
        issues: [{ path: ["title"], message: "Title must contain at least 3 characters." }],
      };
    }
    return { success: true, data: { title } };
  },
};

const app = createApplication({ bodyParser: true });

app.post(
  "/notes",
  { middleware: [createValidationMiddleware({ body: noteBodySchema })] },
  (ctx) => {
    const { body } = getValidatedData<ValidatedRequestData<CreateNoteBody>>(ctx);
    return ctx.json({ created: true, title: body.title }, 201);
  },
);

const addr = await app.listen(0, "127.0.0.1");
const baseUrl = `http://${addr.host}:${String(addr.port)}`;

const bad = await fetch(`${baseUrl}/notes`, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ title: "hi" }),
});
const good = await fetch(`${baseUrl}/notes`, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ title: "Ship strict validation" }),
});

console.log("Invalid:", bad.status, await bad.json());
console.log("Valid:", good.status, await good.json());
await app.shutdown();
```

---

## 4. Explore API: Validation Functions & `ValidationError`

### `createValidationMiddleware`

```ts
export function createValidationMiddleware<
  TContext extends {
    readonly body?: unknown;
    readonly params?: Readonly<Record<string, unknown>> | undefined;
    readonly queryString?: string | undefined;
    readonly request?: HttpRequest | undefined;
  },
  TBody = unknown,
  TQuery = unknown,
  TParams = unknown,
  THeaders = unknown,
>(options: RequestValidationOptions<TBody, TQuery, TParams, THeaders>): HttpMiddleware<TContext>;
```

- **Parameters (`RequestValidationOptions`)**:
  - `body`: `SchemaValidator<unknown, TBody>`
  - `query`: `SchemaValidator<unknown, TQuery>` (parses `context.queryString` safely via `parseQueryString`)
  - `params`: `SchemaValidator<unknown, TParams>` (reads `context.params`)
  - `headers`: `SchemaValidator<unknown, THeaders>` (reads `context.request.headers`)
  - `getBody`: Optional extractor `(context) => unknown` overriding default body resolution.
- **Error Behavior**: Collects issues across all four sources, prefixes every `issue.path` with its source (`"body"`, `"query"`, `"params"`, `"headers"`), and throws `ValidationError`.

### `getValidatedData`

```ts
export function getValidatedData<T = ValidatedRequestData>(context: object): T;
```

Returns frozen `{ body, query, params, headers }`. Throws `Error("No validated data found for this context.")` if invoked without running validation middleware first.

### `validateRequest`

Standalone async validator usable inside services, scripts, or custom guards:

```ts
export async function validateRequest<TOutput>(
  value: unknown,
  validator: SchemaValidator<unknown, TOutput>,
): Promise<TOutput>;
```

### `compileValidator` & `isStandardSchema`

- `compileValidator<TOutput>(validator)`: Normalizes any `SchemaValidator` once at startup into `(value: unknown) => Promise<ValidationResult<TOutput>>`.
- `isStandardSchema(value)`: Type guard verifying `"~standard"` with callable `validate`.

### `ValidationError`

Extends `BadRequestError` (`statusCode = 400`, `code = "ROVIX_VALIDATION_ERROR"`, `expose = true`). Exposes `readonly issues: readonly ValidationIssue[]`, automatically serialized as `invalidParams` in RFC 7807 Problem Details.

---

## 5. Practical Examples

### Using Standard Schema v1 Libraries (such as Zod — Optional Peer)

> [!NOTE]
> **Optional Peer Prerequisite**: `zod` is not bundled inside `@rovixjs-internal/validation`. Install `zod` (`pnpm add zod`) in your application before importing it.

**File:** `src/schemas/register-zod.example.ts`

```ts
import { z } from "zod";
import {
  createValidationMiddleware,
  getValidatedData,
  type ValidatedRequestData,
} from "@rovixjs-internal/validation";

const RegisterBody = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

type RegisterInput = z.infer<typeof RegisterBody>;

export const validateRegister = createValidationMiddleware({
  body: RegisterBody,
});

export function extractRegisterInput(ctx: object): RegisterInput {
  return getValidatedData<ValidatedRequestData<RegisterInput>>(ctx).body;
}
```

### Independent `ValidatorFunction` Example (Zero External Deps)

**File:** `src/validators/pagination.ts`

```ts
import { type ValidatorFunction, validateRequest } from "@rovixjs-internal/validation";

export interface Pagination {
  readonly limit: number;
  readonly page: number;
}

export const parsePagination: ValidatorFunction<Pagination> = (raw) => {
  const query = typeof raw === "object" && raw !== null ? (raw as Record<string, unknown>) : {};
  const page = Number(query["page"] ?? 1);
  const limit = Number(query["limit"] ?? 20);

  if (!Number.isInteger(page) || page < 1) {
    throw new Error("Query parameter 'page' must be an integer >= 1.");
  }
  if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
    throw new Error("Query parameter 'limit' must be an integer between 1 and 100.");
  }

  return { limit, page };
};

const ok = await validateRequest({ page: "2", limit: "15" }, parsePagination);
console.log(ok);
```

---

## 6. Practice: Progressive Exercises

### Exercise 1 (Beginner): Validate Route Params + Query Together

- **Objective**: Enforce both `params.id` (`/^ord-[0-9]+$/`) and `query.currency` (`"USD" | "EUR"`) in one `createValidationMiddleware` call.
- **Suggested File**: `src/exercises/ex1-params-query.ts`

### Exercise 2 (Intermediate): Standalone Domain Input Validation

- **Objective**: Normalize & validate email strings directly inside business logic using `validateRequest` and inspect `ValidationError.issues`.
- **Suggested File**: `src/exercises/ex2-standalone.ts`

<details>
<summary>Solutions for Exercises 1 and 2</summary>

**File:** `src/exercises/ex1-params-query.ts`

```ts
import { createHttpErrorHandler, type HttpRequest } from "@rovixjs-internal/http";
import { createRouter } from "@rovixjs-internal/router";
import {
  createValidationMiddleware,
  getValidatedData,
  type ValidatedRequestData,
} from "@rovixjs-internal/validation";

const errorHandler = createHttpErrorHandler({ environment: "development" });

const router = createRouter<HttpRequest>((routes) => {
  routes.get(
    "/orders/:id",
    {
      middleware: [
        createValidationMiddleware({
          params(raw) {
            const p = raw as Record<string, unknown>;
            const id = String(p["id"] ?? "");
            if (!/^ord-[0-9]+$/u.test(id)) {
              throw new Error("Order id must look like ord-123.");
            }
            return { id };
          },
          query(raw) {
            const q = raw as Record<string, unknown>;
            const currency = q["currency"] === undefined ? "USD" : String(q["currency"]);
            if (currency !== "USD" && currency !== "EUR") {
              throw new Error("Currency must be USD or EUR.");
            }
            return { currency };
          },
        }),
      ],
    },
    (ctx) => {
      const { params, query } =
        getValidatedData<ValidatedRequestData<unknown, { currency: string }, { id: string }>>(ctx);
      return ctx.json({ orderId: params.id, currency: query.currency });
    },
  );
});

const badReq: HttpRequest = {
  body: (async function* () {})(),
  headers: {},
  method: "GET",
  signal: new AbortController().signal,
  url: "/orders/bad?currency=JPY",
};

try {
  await router.handle(badReq);
} catch (cause) {
  const errRes = await errorHandler(cause, badReq);
  console.log(errRes.statusCode, errRes.body);
}
```

**File:** `src/exercises/ex2-standalone.ts`

```ts
import {
  ValidationError,
  validateRequest,
  type ValidationSchema,
} from "@rovixjs-internal/validation";

const emailSchema: ValidationSchema<unknown, { readonly email: string }> = {
  validate(raw) {
    const obj = typeof raw === "object" && raw !== null ? (raw as Record<string, unknown>) : {};
    const email = typeof obj["email"] === "string" ? obj["email"].trim().toLowerCase() : "";
    if (!email.includes("@")) {
      return { success: false, issues: [{ path: ["email"], message: "Valid email required." }] };
    }
    return { success: true, data: { email } };
  },
};

console.log(await validateRequest({ email: " Ada@Rovix.dev " }, emailSchema));

try {
  await validateRequest({ email: "not-an-email" }, emailSchema);
} catch (err) {
  if (err instanceof ValidationError) {
    console.log("Caught issues:", err.issues);
  }
}
```

</details>

---

## 7. Build: Validated User Registration API Mini-Project

### Objective

Implement `POST /users/register` and `GET /users/:userId` with multi-field schema validation, duplicate email conflict detection (`409`), and RFC 7807 `invalidParams`.

### Directory Structure

```text
validated-users/
└── src/
    ├── user.schemas.ts
    └── server.ts
```

### Complete Source Files

**File:** `src/user.schemas.ts`

```ts
import type { ValidationIssue, ValidationSchema } from "@rovixjs-internal/validation";

export interface RegisterUserBody {
  readonly email: string;
  readonly displayName: string;
  readonly age: number;
}

export interface UserIdParams {
  readonly userId: string;
}

export const registerUserBodySchema: ValidationSchema<unknown, RegisterUserBody> = {
  validate(raw) {
    const issues: ValidationIssue[] = [];
    const obj = typeof raw === "object" && raw !== null ? (raw as Record<string, unknown>) : {};

    const email = typeof obj["email"] === "string" ? obj["email"].trim().toLowerCase() : "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(email)) {
      issues.push({ path: ["email"], message: "Must be a valid email address." });
    }

    const displayName = typeof obj["displayName"] === "string" ? obj["displayName"].trim() : "";
    if (displayName.length < 2 || displayName.length > 50) {
      issues.push({ path: ["displayName"], message: "Must contain 2-50 characters." });
    }

    const age = obj["age"];
    if (typeof age !== "number" || !Number.isInteger(age) || age < 13) {
      issues.push({ path: ["age"], message: "Age must be an integer of at least 13." });
    }

    if (issues.length > 0) {
      return { success: false, issues };
    }

    return {
      success: true,
      data: {
        age: age as number,
        displayName,
        email,
      },
    };
  },
};

export const userIdParamsSchema: ValidationSchema<unknown, UserIdParams> = {
  validate(raw) {
    const obj = typeof raw === "object" && raw !== null ? (raw as Record<string, unknown>) : {};
    const userId = typeof obj["userId"] === "string" ? obj["userId"] : "";
    if (!/^usr-[0-9]+$/u.test(userId)) {
      return {
        success: false,
        issues: [
          { path: ["userId"], message: "userId must start with 'usr-' followed by digits." },
        ],
      };
    }
    return { success: true, data: { userId } };
  },
};
```

**File:** `src/server.ts`

```ts
import { ConflictError, NotFoundError, createApplication } from "@rovixjs-internal/node";
import {
  createValidationMiddleware,
  getValidatedData,
  type ValidatedRequestData,
} from "@rovixjs-internal/validation";
import {
  registerUserBodySchema,
  userIdParamsSchema,
  type RegisterUserBody,
  type UserIdParams,
} from "./user.schemas.js";

interface StoredUser extends RegisterUserBody {
  readonly userId: string;
}

const usersById = new Map<string, StoredUser>();
const emails = new Set<string>();

const app = createApplication({ bodyParser: true });

app.post(
  "/users/register",
  { middleware: [createValidationMiddleware({ body: registerUserBodySchema })] },
  (ctx) => {
    const { body } = getValidatedData<ValidatedRequestData<RegisterUserBody>>(ctx);
    if (emails.has(body.email)) {
      throw new ConflictError(`Email "${body.email}" is already registered.`);
    }

    const userId = `usr-${String(usersById.size + 1)}`;
    const record: StoredUser = { ...body, userId };
    usersById.set(userId, record);
    emails.add(body.email);
    return ctx.json(record, 201);
  },
);

app.get(
  "/users/:userId",
  { middleware: [createValidationMiddleware({ params: userIdParamsSchema })] },
  (ctx) => {
    const { params } = getValidatedData<ValidatedRequestData<unknown, unknown, UserIdParams>>(ctx);
    const user = usersById.get(params.userId);
    if (user === undefined) {
      throw new NotFoundError(`User "${params.userId}" was not found.`);
    }
    return ctx.json(user);
  },
);

const addr = await app.listen(0, "127.0.0.1");
const baseUrl = `http://${addr.host}:${String(addr.port)}`;

try {
  const invalidRes = await fetch(`${baseUrl}/users/register`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email: "bad", displayName: "A", age: 10 }),
  });
  const okRes = await fetch(`${baseUrl}/users/register`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email: "ada@rovixjs.dev", displayName: "Ada", age: 29 }),
  });
  const badParamRes = await fetch(`${baseUrl}/users/invalid-id`);

  console.log("Invalid body (400):", invalidRes.status, await invalidRes.json());
  console.log("Created user (201):", okRes.status, await okRes.json());
  console.log("Bad param (400):", badParamRes.status, await badParamRes.json());
} finally {
  await app.shutdown();
}
```

---

---

## 7B. Third-Party Standard Schema Libraries (Zod, Valibot, ArkType)

Because `@rovixjs-internal/validation` inspects the open **Standard Schema v1** (`schema["~standard"].version === 1`) contract at runtime, any schema library exporting `~standard` works identically with `validateRequest` and `createValidationMiddleware` without framework-specific adapter packages:

| Library | Support Status in RovixJS | Requirements |
| --- | --- | --- |
| **Zod (`zod@^3.24` or `zod/v4`)** | Supported via Standard Schema v1 | Schema exposes `~standard.validate` |
| **Valibot (`valibot@^1.0`)** | Supported via Standard Schema v1 | Schema exposes `~standard.validate` (verified via `isStandardSchema()`) |
| **ArkType (`arktype@^2.0`)** | Supported via Standard Schema v1 | `type({...})` definitions expose `~standard.validate` |
| **Legacy Joi / Yup / Custom Classes** | Requires Adapter / `ValidationSchema` | Wrap in `{ validate(raw) { ... } }` or pass a `ValidatorFunction` |

### Verifying Any Schema at Startup with `isStandardSchema`

```ts
import { isStandardSchema, type StandardSchemaV1 } from "@rovixjs-internal/validation";

const minEmailSchema: StandardSchemaV1<unknown, { readonly email: string }> = {
  "~standard": {
    vendor: "custom",
    version: 1,
    validate(value) {
      if (typeof value === "object" && value !== null && "email" in value) {
        const email = String((value as { email: unknown }).email).trim();
        if (email.includes("@")) return { value: { email } };
      }
      return { issues: [{ message: "Valid email required.", path: ["email"] }] };
    },
  },
};

console.log("Standard Schema v1 compliant:", isStandardSchema(minEmailSchema));
```

## 8. Common Mistakes & Troubleshooting

| Symptom | Likely Cause | Solution |
| :--- | :--- | :--- |
| `Error: No validated data found for this context.` | Handler ran without `createValidationMiddleware` | Mount `createValidationMiddleware(...)` on the route or group. |
| Assigning `ctx.validated = ...` crashes | `RouteContext` is frozen per request | Always read validated payloads with `getValidatedData(ctx)`. |
| Custom schema library fails Standard Schema check | Package version predates Standard Schema v1 (`~standard.version === 1`) | Upgrade library or adapt with `ValidationSchema`. |

---

## 9. Next Steps

- [Security Suite](../security/SECURITY.md) — Layer security headers, CORS, CSRF, and rate limiting onto validated routes.
- [Pagination & Filtering Guide](../tutorials/PAGINATION_GUIDE.md) — Apply validated query bounds safely to collections.
