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
      "id": "1-learn-schema-agnostic-request-validation",
      "text": "1. Learn: Schema-Agnostic Request Validation",
      "level": 2
    },
    {
      "id": "2-understand-validators-weakmap-storage-&-body-order",
      "text": "2. Understand: Validators, `WeakMap` Storage & Body Order",
      "level": 2
    },
    {
      "id": "three-interoperable-validator-forms",
      "text": "Three Interoperable Validator Forms",
      "level": 3
    },
    {
      "id": "non-destructive-weakmap-storage",
      "text": "Non-Destructive `WeakMap` Storage",
      "level": 3
    },
    {
      "id": "automatic-body-reading-order",
      "text": "Automatic Body Reading Order",
      "level": 3
    },
    {
      "id": "3-quick-start",
      "text": "3. Quick Start",
      "level": 2
    },
    {
      "id": "4-explore-api-validation-functions-&-validationerror",
      "text": "4. Explore API: Validation Functions & `ValidationError`",
      "level": 2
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
      "id": "validaterequest",
      "text": "`validateRequest`",
      "level": 3
    },
    {
      "id": "compilevalidator-&-isstandardschema",
      "text": "`compileValidator` & `isStandardSchema`",
      "level": 3
    },
    {
      "id": "validationerror",
      "text": "`ValidationError`",
      "level": 3
    },
    {
      "id": "5-practical-examples",
      "text": "5. Practical Examples",
      "level": 2
    },
    {
      "id": "using-standard-schema-v1-libraries-such-as-zod-—-optional-peer",
      "text": "Using Standard Schema v1 Libraries (such as Zod — Optional Peer)",
      "level": 3
    },
    {
      "id": "independent-validatorfunction-example-zero-external-deps",
      "text": "Independent `ValidatorFunction` Example (Zero External Deps)",
      "level": 3
    },
    {
      "id": "6-practice-progressive-exercises",
      "text": "6. Practice: Progressive Exercises",
      "level": 2
    },
    {
      "id": "exercise-1-beginner-validate-route-params-+-query-together",
      "text": "Exercise 1 (Beginner): Validate Route Params + Query Together",
      "level": 3
    },
    {
      "id": "exercise-2-intermediate-standalone-domain-input-validation",
      "text": "Exercise 2 (Intermediate): Standalone Domain Input Validation",
      "level": 3
    },
    {
      "id": "7-build-validated-user-registration-api-mini-project",
      "text": "7. Build: Validated User Registration API Mini-Project",
      "level": 2
    },
    {
      "id": "objective",
      "text": "Objective",
      "level": 3
    },
    {
      "id": "directory-structure",
      "text": "Directory Structure",
      "level": 3
    },
    {
      "id": "complete-source-files",
      "text": "Complete Source Files",
      "level": 3
    },
    {
      "id": "7b-third-party-standard-schema-libraries-zod-valibot-arktype",
      "text": "7B. Third-Party Standard Schema Libraries (Zod, Valibot, ArkType)",
      "level": 2
    },
    {
      "id": "verifying-any-schema-at-startup-with-isstandardschema",
      "text": "Verifying Any Schema at Startup with `isStandardSchema`",
      "level": 3
    },
    {
      "id": "8-common-mistakes-&-troubleshooting",
      "text": "8. Common Mistakes & Troubleshooting",
      "level": 2
    },
    {
      "id": "9-next-steps",
      "text": "9. Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. Learn: Schema-Agnostic Request Validation",
      "text": "**RovixJS** (`@rovixjs-internal/validation`) provides zero-dependency request validation across bodies, query strings, route parameters, and headers. Rather than locking your codebase into a single schema library, RovixJS natively supports **Standard Schema v1** (`~standard`, implemented by Zod v3.24+/v4, Valibot v1+, and ArkType), structured `ValidationSchema` objects, and plain TypeScript validator functions."
    },
    {
      "text": "Validation failures throw `ValidationError` (`400 Bad Request`), automatically converted into RFC 7807 `application/problem+json` with structured `invalidParams`."
    },
    {
      "title": "2. Understand: Validators, `WeakMap` Storage & Body Order"
    },
    {
      "title": "Three Interoperable Validator Forms",
      "headingLevel": 3,
      "text": "`SchemaValidator<TInput, TOutput>` accepts any of:",
      "list": [
        "**Standard Schema v1 (`StandardSchemaV1`)**: Objects exposing `~standard: { version: 1, vendor, validate }`.",
        "**`ValidationSchema`**: Objects implementing `validate(value): ValidationResult<T>` (`{ success: true, data } | { success: false, issues }`).",
        "**`ValidatorFunction<T>`**: Plain functions `(value: unknown) => Promise<T> | T` that return parsed output or throw an `Error`."
      ],
      "listOrdered": true
    },
    {
      "title": "Non-Destructive `WeakMap` Storage",
      "headingLevel": 3,
      "text": "RovixJS freezes `RouteContext` objects per request. Mutating `ctx.validated = ...` directly would throw in strict mode, so `createValidationMiddleware` stores frozen `ValidatedRequestData` inside an internal `WeakMap` keyed by context. Retrieve typed validated input with **`getValidatedData<T>(ctx)`** (never `validateBody()`, which does not exist)."
    },
    {
      "title": "Automatic Body Reading Order",
      "headingLevel": 3,
      "text": "When validating `body`, `createValidationMiddleware` resolves raw input in order:",
      "list": [
        "Custom `options.getBody(ctx)` if provided.",
        "Cached `ctx.body` if already populated by `bodyParser: true`.",
        "Automatic lazy call to `await ctx.parseBody()` on `RouteContext`."
      ],
      "listOrdered": true
    },
    {
      "title": "3. Quick Start",
      "text": "**File:** `src/validation-quickstart.ts`",
      "code": {
        "id": "validation-code-1",
        "language": "typescript",
        "filename": "src/validation-quickstart.ts",
        "content": "import { createApplication } from \"@rovixjs-internal/node\";\nimport {\n  createValidationMiddleware,\n  getValidatedData,\n  type ValidatedRequestData,\n  type ValidationSchema,\n} from \"@rovixjs-internal/validation\";\n\ninterface CreateNoteBody {\n  readonly title: string;\n}\n\nconst noteBodySchema: ValidationSchema<unknown, CreateNoteBody> = {\n  validate(raw) {\n    const obj = typeof raw === \"object\" && raw !== null ? (raw as Record<string, unknown>) : {};\n    const title = typeof obj[\"title\"] === \"string\" ? obj[\"title\"].trim() : \"\";\n    if (title.length < 3) {\n      return {\n        success: false,\n        issues: [{ path: [\"title\"], message: \"Title must contain at least 3 characters.\" }],\n      };\n    }\n    return { success: true, data: { title } };\n  },\n};\n\nconst app = createApplication({ bodyParser: true });\n\napp.post(\n  \"/notes\",\n  { middleware: [createValidationMiddleware({ body: noteBodySchema })] },\n  (ctx) => {\n    const { body } = getValidatedData<ValidatedRequestData<CreateNoteBody>>(ctx);\n    return ctx.json({ created: true, title: body.title }, 201);\n  },\n);\n\nconst addr = await app.listen(0, \"127.0.0.1\");\nconst baseUrl = `http://${addr.host}:${String(addr.port)}`;\n\nconst bad = await fetch(`${baseUrl}/notes`, {\n  method: \"POST\",\n  headers: { \"content-type\": \"application/json\" },\n  body: JSON.stringify({ title: \"hi\" }),\n});\nconst good = await fetch(`${baseUrl}/notes`, {\n  method: \"POST\",\n  headers: { \"content-type\": \"application/json\" },\n  body: JSON.stringify({ title: \"Ship strict validation\" }),\n});\n\nconsole.log(\"Invalid:\", bad.status, await bad.json());\nconsole.log(\"Valid:\", good.status, await good.json());\nawait app.shutdown();",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "title": "4. Explore API: Validation Functions & `ValidationError`"
    },
    {
      "title": "`createValidationMiddleware`",
      "headingLevel": 3,
      "code": {
        "id": "validation-code-2",
        "language": "typescript",
        "filename": "validation-2.ts",
        "content": "export function createValidationMiddleware<\n  TContext extends {\n    readonly body?: unknown;\n    readonly params?: Readonly<Record<string, unknown>> | undefined;\n    readonly queryString?: string | undefined;\n    readonly request?: HttpRequest | undefined;\n  },\n  TBody = unknown,\n  TQuery = unknown,\n  TParams = unknown,\n  THeaders = unknown,\n>(options: RequestValidationOptions<TBody, TQuery, TParams, THeaders>): HttpMiddleware<TContext>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "inline-fragment",
        "verificationNotes": "Partial inline TypeScript fragment without module imports"
      }
    },
    {
      "list": [
        "**Parameters (`RequestValidationOptions`)**:",
        "`body`: `SchemaValidator<unknown, TBody>`",
        "`query`: `SchemaValidator<unknown, TQuery>` (parses `context.queryString` safely via `parseQueryString`)",
        "`params`: `SchemaValidator<unknown, TParams>` (reads `context.params`)",
        "`headers`: `SchemaValidator<unknown, THeaders>` (reads `context.request.headers`)",
        "`getBody`: Optional extractor `(context) => unknown` overriding default body resolution.",
        "**Error Behavior**: Collects issues across all four sources, prefixes every `issue.path` with its source (`\"body\"`, `\"query\"`, `\"params\"`, `\"headers\"`), and throws `ValidationError`."
      ],
      "listItems": [
        {
          "text": "**Parameters (`RequestValidationOptions`)**:",
          "children": [
            "`body`: `SchemaValidator<unknown, TBody>`",
            "`query`: `SchemaValidator<unknown, TQuery>` (parses `context.queryString` safely via `parseQueryString`)",
            "`params`: `SchemaValidator<unknown, TParams>` (reads `context.params`)",
            "`headers`: `SchemaValidator<unknown, THeaders>` (reads `context.request.headers`)",
            "`getBody`: Optional extractor `(context) => unknown` overriding default body resolution."
          ]
        },
        {
          "text": "**Error Behavior**: Collects issues across all four sources, prefixes every `issue.path` with its source (`\"body\"`, `\"query\"`, `\"params\"`, `\"headers\"`), and throws `ValidationError`."
        }
      ]
    },
    {
      "title": "`getValidatedData`",
      "headingLevel": 3,
      "code": {
        "id": "validation-code-3",
        "language": "typescript",
        "filename": "validation-3.ts",
        "content": "export function getValidatedData<T = ValidatedRequestData>(context: object): T;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "inline-fragment",
        "verificationNotes": "Partial inline TypeScript fragment without module imports"
      }
    },
    {
      "text": "Returns frozen `{ body, query, params, headers }`. Throws `Error(\"No validated data found for this context.\")` if invoked without running validation middleware first."
    },
    {
      "title": "`validateRequest`",
      "headingLevel": 3,
      "text": "Standalone async validator usable inside services, scripts, or custom guards:",
      "code": {
        "id": "validation-code-4",
        "language": "typescript",
        "filename": "validation-4.ts",
        "content": "export async function validateRequest<TOutput>(\n  value: unknown,\n  validator: SchemaValidator<unknown, TOutput>,\n): Promise<TOutput>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "inline-fragment",
        "verificationNotes": "Partial inline TypeScript fragment without module imports"
      }
    },
    {
      "title": "`compileValidator` & `isStandardSchema`",
      "headingLevel": 3,
      "list": [
        "`compileValidator<TOutput>(validator)`: Normalizes any `SchemaValidator` once at startup into `(value: unknown) => Promise<ValidationResult<TOutput>>`.",
        "`isStandardSchema(value)`: Type guard verifying `\"~standard\"` with callable `validate`."
      ]
    },
    {
      "title": "`ValidationError`",
      "headingLevel": 3,
      "text": "Extends `BadRequestError` (`statusCode = 400`, `code = \"ROVIX_VALIDATION_ERROR\"`, `expose = true`). Exposes `readonly issues: readonly ValidationIssue[]`, automatically serialized as `invalidParams` in RFC 7807 Problem Details."
    },
    {
      "title": "5. Practical Examples"
    },
    {
      "title": "Using Standard Schema v1 Libraries (such as Zod — Optional Peer)",
      "headingLevel": 3,
      "callout": {
        "type": "note",
        "text": "**Optional Peer Prerequisite**: `zod` is not bundled inside `@rovixjs-internal/validation`. Install `zod` (`pnpm add zod`) in your application before importing it."
      }
    },
    {
      "text": "**File:** `src/schemas/register-zod.example.ts`",
      "code": {
        "id": "validation-code-5",
        "language": "typescript",
        "filename": "src/schemas/register-zod.example.ts",
        "content": "import { z } from \"zod\";\nimport {\n  createValidationMiddleware,\n  getValidatedData,\n  type ValidatedRequestData,\n} from \"@rovixjs-internal/validation\";\n\nconst RegisterBody = z.object({\n  email: z.string().email(),\n  password: z.string().min(8),\n});\n\ntype RegisterInput = z.infer<typeof RegisterBody>;\n\nexport const validateRegister = createValidationMiddleware({\n  body: RegisterBody,\n});\n\nexport function extractRegisterInput(ctx: object): RegisterInput {\n  return getValidatedData<ValidatedRequestData<RegisterInput>>(ctx).body;\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "Compile-verified TypeScript snippet using installed/structural peer definitions"
      }
    },
    {
      "title": "Independent `ValidatorFunction` Example (Zero External Deps)",
      "headingLevel": 3,
      "text": "**File:** `src/validators/pagination.ts`",
      "code": {
        "id": "validation-code-6",
        "language": "typescript",
        "filename": "src/validators/pagination.ts",
        "content": "import { type ValidatorFunction, validateRequest } from \"@rovixjs-internal/validation\";\n\nexport interface Pagination {\n  readonly limit: number;\n  readonly page: number;\n}\n\nexport const parsePagination: ValidatorFunction<Pagination> = (raw) => {\n  const query = typeof raw === \"object\" && raw !== null ? (raw as Record<string, unknown>) : {};\n  const page = Number(query[\"page\"] ?? 1);\n  const limit = Number(query[\"limit\"] ?? 20);\n\n  if (!Number.isInteger(page) || page < 1) {\n    throw new Error(\"Query parameter 'page' must be an integer >= 1.\");\n  }\n  if (!Number.isInteger(limit) || limit < 1 || limit > 100) {\n    throw new Error(\"Query parameter 'limit' must be an integer between 1 and 100.\");\n  }\n\n  return { limit, page };\n};\n\nconst ok = await validateRequest({ page: \"2\", limit: \"15\" }, parsePagination);\nconsole.log(ok);",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "6. Practice: Progressive Exercises"
    },
    {
      "title": "Exercise 1 (Beginner): Validate Route Params + Query Together",
      "headingLevel": 3,
      "list": [
        "**Objective**: Enforce both `params.id` (`/^ord-[0-9]+$/`) and `query.currency` (`\"USD\" | \"EUR\"`) in one `createValidationMiddleware` call.",
        "**Suggested File**: `src/exercises/ex1-params-query.ts`"
      ]
    },
    {
      "title": "Exercise 2 (Intermediate): Standalone Domain Input Validation",
      "headingLevel": 3,
      "list": [
        "**Objective**: Normalize & validate email strings directly inside business logic using `validateRequest` and inspect `ValidationError.issues`.",
        "**Suggested File**: `src/exercises/ex2-standalone.ts`"
      ]
    },
    {
      "details": {
        "summary": "Solutions for Exercises 1 and 2",
        "sections": [
          {
            "text": "**File:** `src/exercises/ex1-params-query.ts`",
            "code": {
              "id": "validation-code-7",
              "language": "typescript",
              "filename": "src/exercises/ex1-params-query.ts",
              "content": "import { createHttpErrorHandler, type HttpRequest } from \"@rovixjs-internal/http\";\nimport { createRouter } from \"@rovixjs-internal/router\";\nimport {\n  createValidationMiddleware,\n  getValidatedData,\n  type ValidatedRequestData,\n} from \"@rovixjs-internal/validation\";\n\nconst errorHandler = createHttpErrorHandler({ environment: \"development\" });\n\nconst router = createRouter<HttpRequest>((routes) => {\n  routes.get(\n    \"/orders/:id\",\n    {\n      middleware: [\n        createValidationMiddleware({\n          params(raw) {\n            const p = raw as Record<string, unknown>;\n            const id = String(p[\"id\"] ?? \"\");\n            if (!/^ord-[0-9]+$/u.test(id)) {\n              throw new Error(\"Order id must look like ord-123.\");\n            }\n            return { id };\n          },\n          query(raw) {\n            const q = raw as Record<string, unknown>;\n            const currency = q[\"currency\"] === undefined ? \"USD\" : String(q[\"currency\"]);\n            if (currency !== \"USD\" && currency !== \"EUR\") {\n              throw new Error(\"Currency must be USD or EUR.\");\n            }\n            return { currency };\n          },\n        }),\n      ],\n    },\n    (ctx) => {\n      const { params, query } =\n        getValidatedData<ValidatedRequestData<unknown, { currency: string }, { id: string }>>(ctx);\n      return ctx.json({ orderId: params.id, currency: query.currency });\n    },\n  );\n});\n\nconst badReq: HttpRequest = {\n  body: (async function* () {})(),\n  headers: {},\n  method: \"GET\",\n  signal: new AbortController().signal,\n  url: \"/orders/bad?currency=JPY\",\n};\n\ntry {\n  await router.handle(badReq);\n} catch (cause) {\n  const errRes = await errorHandler(cause, badReq);\n  console.log(errRes.statusCode, errRes.body);\n}",
              "executable": false,
              "verificationType": "compile",
              "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
            }
          },
          {
            "text": "**File:** `src/exercises/ex2-standalone.ts`",
            "code": {
              "id": "validation-code-8",
              "language": "typescript",
              "filename": "src/exercises/ex2-standalone.ts",
              "content": "import {\n  ValidationError,\n  validateRequest,\n  type ValidationSchema,\n} from \"@rovixjs-internal/validation\";\n\nconst emailSchema: ValidationSchema<unknown, { readonly email: string }> = {\n  validate(raw) {\n    const obj = typeof raw === \"object\" && raw !== null ? (raw as Record<string, unknown>) : {};\n    const email = typeof obj[\"email\"] === \"string\" ? obj[\"email\"].trim().toLowerCase() : \"\";\n    if (!email.includes(\"@\")) {\n      return { success: false, issues: [{ path: [\"email\"], message: \"Valid email required.\" }] };\n    }\n    return { success: true, data: { email } };\n  },\n};\n\nconsole.log(await validateRequest({ email: \" Ada@Rovix.dev \" }, emailSchema));\n\ntry {\n  await validateRequest({ email: \"not-an-email\" }, emailSchema);\n} catch (err) {\n  if (err instanceof ValidationError) {\n    console.log(\"Caught issues:\", err.issues);\n  }\n}",
              "executable": false,
              "verificationType": "compile",
              "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
            }
          }
        ]
      }
    },
    {
      "title": "7. Build: Validated User Registration API Mini-Project"
    },
    {
      "title": "Objective",
      "headingLevel": 3,
      "text": "Implement `POST /users/register` and `GET /users/:userId` with multi-field schema validation, duplicate email conflict detection (`409`), and RFC 7807 `invalidParams`."
    },
    {
      "title": "Directory Structure",
      "headingLevel": 3,
      "code": {
        "id": "validation-code-9",
        "language": "text",
        "content": "validated-users/\n└── src/\n    ├── user.schemas.ts\n    └── server.ts",
        "executable": false,
        "verificationType": "none",
        "skipReason": "non-code-artifact",
        "verificationNotes": "Configuration, template, diagram, or terminal output illustration"
      }
    },
    {
      "title": "Complete Source Files",
      "headingLevel": 3,
      "text": "**File:** `src/user.schemas.ts`",
      "code": {
        "id": "validation-code-10",
        "language": "typescript",
        "filename": "src/user.schemas.ts",
        "content": "import type { ValidationIssue, ValidationSchema } from \"@rovixjs-internal/validation\";\n\nexport interface RegisterUserBody {\n  readonly email: string;\n  readonly displayName: string;\n  readonly age: number;\n}\n\nexport interface UserIdParams {\n  readonly userId: string;\n}\n\nexport const registerUserBodySchema: ValidationSchema<unknown, RegisterUserBody> = {\n  validate(raw) {\n    const issues: ValidationIssue[] = [];\n    const obj = typeof raw === \"object\" && raw !== null ? (raw as Record<string, unknown>) : {};\n\n    const email = typeof obj[\"email\"] === \"string\" ? obj[\"email\"].trim().toLowerCase() : \"\";\n    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/u.test(email)) {\n      issues.push({ path: [\"email\"], message: \"Must be a valid email address.\" });\n    }\n\n    const displayName = typeof obj[\"displayName\"] === \"string\" ? obj[\"displayName\"].trim() : \"\";\n    if (displayName.length < 2 || displayName.length > 50) {\n      issues.push({ path: [\"displayName\"], message: \"Must contain 2-50 characters.\" });\n    }\n\n    const age = obj[\"age\"];\n    if (typeof age !== \"number\" || !Number.isInteger(age) || age < 13) {\n      issues.push({ path: [\"age\"], message: \"Age must be an integer of at least 13.\" });\n    }\n\n    if (issues.length > 0) {\n      return { success: false, issues };\n    }\n\n    return {\n      success: true,\n      data: {\n        age: age as number,\n        displayName,\n        email,\n      },\n    };\n  },\n};\n\nexport const userIdParamsSchema: ValidationSchema<unknown, UserIdParams> = {\n  validate(raw) {\n    const obj = typeof raw === \"object\" && raw !== null ? (raw as Record<string, unknown>) : {};\n    const userId = typeof obj[\"userId\"] === \"string\" ? obj[\"userId\"] : \"\";\n    if (!/^usr-[0-9]+$/u.test(userId)) {\n      return {\n        success: false,\n        issues: [\n          { path: [\"userId\"], message: \"userId must start with 'usr-' followed by digits.\" },\n        ],\n      };\n    }\n    return { success: true, data: { userId } };\n  },\n};",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**File:** `src/server.ts`",
      "code": {
        "id": "validation-code-11",
        "language": "typescript",
        "filename": "src/server.ts",
        "content": "import { ConflictError, NotFoundError, createApplication } from \"@rovixjs-internal/node\";\nimport {\n  createValidationMiddleware,\n  getValidatedData,\n  type ValidatedRequestData,\n} from \"@rovixjs-internal/validation\";\nimport {\n  registerUserBodySchema,\n  userIdParamsSchema,\n  type RegisterUserBody,\n  type UserIdParams,\n} from \"./user.schemas.js\";\n\ninterface StoredUser extends RegisterUserBody {\n  readonly userId: string;\n}\n\nconst usersById = new Map<string, StoredUser>();\nconst emails = new Set<string>();\n\nconst app = createApplication({ bodyParser: true });\n\napp.post(\n  \"/users/register\",\n  { middleware: [createValidationMiddleware({ body: registerUserBodySchema })] },\n  (ctx) => {\n    const { body } = getValidatedData<ValidatedRequestData<RegisterUserBody>>(ctx);\n    if (emails.has(body.email)) {\n      throw new ConflictError(`Email \"${body.email}\" is already registered.`);\n    }\n\n    const userId = `usr-${String(usersById.size + 1)}`;\n    const record: StoredUser = { ...body, userId };\n    usersById.set(userId, record);\n    emails.add(body.email);\n    return ctx.json(record, 201);\n  },\n);\n\napp.get(\n  \"/users/:userId\",\n  { middleware: [createValidationMiddleware({ params: userIdParamsSchema })] },\n  (ctx) => {\n    const { params } = getValidatedData<ValidatedRequestData<unknown, unknown, UserIdParams>>(ctx);\n    const user = usersById.get(params.userId);\n    if (user === undefined) {\n      throw new NotFoundError(`User \"${params.userId}\" was not found.`);\n    }\n    return ctx.json(user);\n  },\n);\n\nconst addr = await app.listen(0, \"127.0.0.1\");\nconst baseUrl = `http://${addr.host}:${String(addr.port)}`;\n\ntry {\n  const invalidRes = await fetch(`${baseUrl}/users/register`, {\n    method: \"POST\",\n    headers: { \"content-type\": \"application/json\" },\n    body: JSON.stringify({ email: \"bad\", displayName: \"A\", age: 10 }),\n  });\n  const okRes = await fetch(`${baseUrl}/users/register`, {\n    method: \"POST\",\n    headers: { \"content-type\": \"application/json\" },\n    body: JSON.stringify({ email: \"ada@rovixjs.dev\", displayName: \"Ada\", age: 29 }),\n  });\n  const badParamRes = await fetch(`${baseUrl}/users/invalid-id`);\n\n  console.log(\"Invalid body (400):\", invalidRes.status, await invalidRes.json());\n  console.log(\"Created user (201):\", okRes.status, await okRes.json());\n  console.log(\"Bad param (400):\", badParamRes.status, await badParamRes.json());\n} finally {\n  await app.shutdown();\n}",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "title": "7B. Third-Party Standard Schema Libraries (Zod, Valibot, ArkType)",
      "text": "Because `@rovixjs-internal/validation` inspects the open **Standard Schema v1** (`schema[\"~standard\"].version === 1`) contract at runtime, any schema library exporting `~standard` works identically with `validateRequest` and `createValidationMiddleware` without framework-specific adapter packages:",
      "table": {
        "headers": [
          "Library",
          "Support Status in RovixJS",
          "Requirements"
        ],
        "rows": [
          [
            "**Zod (`zod@^3.24` or `zod/v4`)**",
            "Supported via Standard Schema v1",
            "Schema exposes `~standard.validate`"
          ],
          [
            "**Valibot (`valibot@^1.0`)**",
            "Supported via Standard Schema v1",
            "Schema exposes `~standard.validate` (verified via `isStandardSchema()`)"
          ],
          [
            "**ArkType (`arktype@^2.0`)**",
            "Supported via Standard Schema v1",
            "`type({...})` definitions expose `~standard.validate`"
          ],
          [
            "**Legacy Joi / Yup / Custom Classes**",
            "Requires Adapter / `ValidationSchema`",
            "Wrap in `{ validate(raw) { ... } }` or pass a `ValidatorFunction`"
          ]
        ]
      }
    },
    {
      "title": "Verifying Any Schema at Startup with `isStandardSchema`",
      "headingLevel": 3,
      "code": {
        "id": "validation-code-12",
        "language": "typescript",
        "filename": "validation-12.ts",
        "content": "import { isStandardSchema, type StandardSchemaV1 } from \"@rovixjs-internal/validation\";\n\nconst minEmailSchema: StandardSchemaV1<unknown, { readonly email: string }> = {\n  \"~standard\": {\n    vendor: \"custom\",\n    version: 1,\n    validate(value) {\n      if (typeof value === \"object\" && value !== null && \"email\" in value) {\n        const email = String((value as { email: unknown }).email).trim();\n        if (email.includes(\"@\")) return { value: { email } };\n      }\n      return { issues: [{ message: \"Valid email required.\", path: [\"email\"] }] };\n    },\n  },\n};\n\nconsole.log(\"Standard Schema v1 compliant:\", isStandardSchema(minEmailSchema));",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "8. Common Mistakes & Troubleshooting",
      "table": {
        "headers": [
          "Symptom",
          "Likely Cause",
          "Solution"
        ],
        "rows": [
          [
            "`Error: No validated data found for this context.`",
            "Handler ran without `createValidationMiddleware`",
            "Mount `createValidationMiddleware(...)` on the route or group."
          ],
          [
            "Assigning `ctx.validated = ...` crashes",
            "`RouteContext` is frozen per request",
            "Always read validated payloads with `getValidatedData(ctx)`."
          ],
          [
            "Custom schema library fails Standard Schema check",
            "Package version predates Standard Schema v1 (`~standard.version === 1`)",
            "Upgrade library or adapt with `ValidationSchema`."
          ]
        ]
      }
    },
    {
      "title": "9. Next Steps",
      "list": [
        "[Security Suite](/docs/security) — Layer security headers, CORS, CSRF, and rate limiting onto validated routes.",
        "[Pagination & Filtering Guide](/docs/pagination-guide) — Apply validated query bounds safely to collections."
      ]
    }
  ]
};

export default doc;
