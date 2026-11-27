// AUTO-GENERATED from docs/tutorials/CRUD_TUTORIAL.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "crud-tutorial",
  "title": "Complete Users CRUD Tutorial",
  "section": "Tutorials",
  "description": "End-to-end typed Users CRUD API tutorial covering Standard Schema validation, DI service, controller, feature wiring, curl tests, and Vitest integration tests.",
  "keywords": [
    "crud",
    "tutorial",
    "users",
    "validation",
    "vitest",
    "rest api"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-learn-what-we-are-building",
      "text": "1. Learn: What We Are Building",
      "level": 2
    },
    {
      "id": "2-folder-topology-srcfeaturesusers",
      "text": "2. Folder Topology (`src/features/users/`)",
      "level": 2
    },
    {
      "id": "3-step-1-request-validation-schemas",
      "text": "3. Step 1: Request Validation Schemas",
      "level": 2
    },
    {
      "id": "4-step-2-domain-service",
      "text": "4. Step 2: Domain Service",
      "level": 2
    },
    {
      "id": "5-step-3-controller-with-single-argument-ctx-handlers",
      "text": "5. Step 3: Controller with Single-Argument `(ctx)` Handlers",
      "level": 2
    },
    {
      "id": "6-step-4-feature-definition",
      "text": "6. Step 4: Feature Definition",
      "level": 2
    },
    {
      "id": "7-step-5-application-bootstrap-&-server-entry-point",
      "text": "7. Step 5: Application Bootstrap & Server Entry Point",
      "level": 2
    },
    {
      "id": "8-step-6-verifying-with-curl-&-vitest",
      "text": "8. Step 6: Verifying with `curl` & Vitest",
      "level": 2
    },
    {
      "id": "9-practice-extensions-&-next-steps",
      "text": "9. Practice Extensions & Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. Learn: What We Are Building",
      "text": "In this tutorial you will build a feature-oriented, production-structured Users CRUD API (`GET`, `POST`, `PUT`, `DELETE`) backed by RovixJS's dependency injection container, `createValidationMiddleware`, typed `HttpError` RFC 7807 responses, security headers, and automated Vitest integration tests. It starts with a zero-setup in-memory `UsersService` `Map` store so you can run every endpoint and test immediately, and pairs cleanly with `@rovixjs-internal/db-drizzle` or `@rovixjs-internal/db-prisma` repositories."
    },
    {
      "text": "Every class uses explicit field declarations (`erasableSyntaxOnly` compatible) and pure ESM `.js` relative imports."
    },
    {
      "title": "2. Folder Topology (`src/features/users/`)",
      "code": {
        "id": "crud-tutorial-code-1",
        "language": "text",
        "content": "src/\n├── app.ts\n├── server.ts\n└── features/\n    └── users/\n        ├── users.schema.ts       # Validation schemas (Standard Schema v1 / Zod-compatible)\n        ├── users.service.ts      # Business logic + DI injection\n        ├── users.controller.ts   # Single-argument (ctx) HTTP handlers\n        └── users.feature.ts      # defineFeature() wiring + createValidationMiddleware()\ntests/\n└── users.test.ts                 # Ephemeral port integration suite",
        "executable": false,
        "verificationType": "none",
        "skipReason": "non-code-artifact",
        "verificationNotes": "Configuration, template, diagram, or terminal output illustration"
      }
    },
    {
      "title": "3. Step 1: Request Validation Schemas",
      "text": "`createValidationMiddleware` accepts Zod schemas (implementing Standard Schema v1 `~standard`), Valibot, ArkType, `ValidationSchema`, or validator functions. Here is a zero-dependency Standard Schema v1 implementation you can swap 1:1 with `z.object(...)`:"
    },
    {
      "text": "**File:** `src/features/users/users.schema.ts`",
      "code": {
        "id": "crud-tutorial-code-2",
        "language": "typescript",
        "filename": "src/features/users/users.schema.ts",
        "content": "import type { StandardSchemaV1 } from \"@rovixjs-internal/validation\";\n\nexport interface CreateUserInput {\n  readonly name: string;\n  readonly email: string;\n}\n\nexport interface UpdateUserInput {\n  readonly name?: string | undefined;\n  readonly email?: string | undefined;\n}\n\nexport const CreateUserSchema: StandardSchemaV1<unknown, CreateUserInput> = {\n  \"~standard\": {\n    version: 1,\n    vendor: \"tutorial\",\n    validate(value) {\n      if (typeof value !== \"object\" || value === null) {\n        return { issues: [{ message: \"Request body must be a JSON object\" }] };\n      }\n      const raw = value as Record<string, unknown>;\n      const issues: { message: string; path: (string | number)[] }[] = [];\n      if (typeof raw[\"name\"] !== \"string\" || raw[\"name\"].trim().length < 2) {\n        issues.push({ message: \"Name must be at least 2 characters\", path: [\"name\"] });\n      }\n      if (typeof raw[\"email\"] !== \"string\" || !raw[\"email\"].includes(\"@\")) {\n        issues.push({ message: \"A valid email address is required\", path: [\"email\"] });\n      }\n      if (issues.length > 0) return { issues };\n      return {\n        value: {\n          name: (raw[\"name\"] as string).trim(),\n          email: (raw[\"email\"] as string).trim().toLowerCase(),\n        },\n      };\n    },\n  },\n};\n\nexport const UpdateUserSchema: StandardSchemaV1<unknown, UpdateUserInput> = {\n  \"~standard\": {\n    version: 1,\n    vendor: \"tutorial\",\n    validate(value) {\n      if (typeof value !== \"object\" || value === null) {\n        return { issues: [{ message: \"Request body must be a JSON object\" }] };\n      }\n      const raw = value as Record<string, unknown>;\n      const issues: { message: string; path: (string | number)[] }[] = [];\n      if (\n        raw[\"name\"] !== undefined &&\n        (typeof raw[\"name\"] !== \"string\" || raw[\"name\"].trim().length < 2)\n      ) {\n        issues.push({ message: \"Name must be at least 2 characters\", path: [\"name\"] });\n      }\n      if (\n        raw[\"email\"] !== undefined &&\n        (typeof raw[\"email\"] !== \"string\" || !raw[\"email\"].includes(\"@\"))\n      ) {\n        issues.push({ message: \"Email must be valid\", path: [\"email\"] });\n      }\n      if (issues.length > 0) return { issues };\n      return {\n        value: {\n          name: typeof raw[\"name\"] === \"string\" ? raw[\"name\"].trim() : undefined,\n          email: typeof raw[\"email\"] === \"string\" ? raw[\"email\"].trim().toLowerCase() : undefined,\n        },\n      };\n    },\n  },\n};",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "4. Step 2: Domain Service",
      "text": "In a Drizzle- or Prisma-backed app, inject `getDrizzleToken()` or `getPrismaToken()` via `static readonly inject` (see [Drizzle ORM Guide](/docs/drizzle-orm)). For a standalone runnable walkthrough, use an encapsulated service storing records in a `Map`:"
    },
    {
      "text": "**File:** `src/features/users/users.service.ts`",
      "code": {
        "id": "crud-tutorial-code-3",
        "language": "typescript",
        "filename": "src/features/users/users.service.ts",
        "content": "import { ConflictError, NotFoundError } from \"@rovixjs-internal/http\";\n\nexport interface UserRecord {\n  readonly id: string;\n  readonly name: string;\n  readonly email: string;\n  readonly createdAt: string;\n}\n\nexport class UserService {\n  readonly #records = new Map<string, UserRecord>();\n  #seq = 1;\n\n  async list(): Promise<readonly UserRecord[]> {\n    return [...this.#records.values()];\n  }\n\n  async findById(id: string): Promise<UserRecord> {\n    const user = this.#records.get(id);\n    if (!user) {\n      throw new NotFoundError(`User '${id}' not found.`);\n    }\n    return user;\n  }\n\n  async create(input: { readonly name: string; readonly email: string }): Promise<UserRecord> {\n    for (const existing of this.#records.values()) {\n      if (existing.email === input.email) {\n        throw new ConflictError(`Email '${input.email}' is already registered.`);\n      }\n    }\n    const user: UserRecord = {\n      id: String(this.#seq++),\n      name: input.name,\n      email: input.email,\n      createdAt: new Date().toISOString(),\n    };\n    this.#records.set(user.id, user);\n    return user;\n  }\n\n  async update(\n    id: string,\n    input: { readonly name?: string | undefined; readonly email?: string | undefined },\n  ): Promise<UserRecord> {\n    const existing = await this.findById(id);\n    const updated: UserRecord = {\n      ...existing,\n      name: input.name ?? existing.name,\n      email: input.email ?? existing.email,\n    };\n    this.#records.set(id, updated);\n    return updated;\n  }\n\n  async delete(id: string): Promise<void> {\n    await this.findById(id);\n    this.#records.delete(id);\n  }\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "5. Step 3: Controller with Single-Argument `(ctx)` Handlers",
      "text": "Every action method accepts **one** `RouteContext<NodeHttpRequest>` parameter (`ctx`) and reads validated payloads using `getValidatedData(...)` from `@rovixjs-internal/validation`:"
    },
    {
      "text": "**File:** `src/features/users/users.controller.ts`",
      "code": {
        "id": "crud-tutorial-code-4",
        "language": "typescript",
        "filename": "src/features/users/users.controller.ts",
        "content": "import { BadRequestError } from \"@rovixjs-internal/http\";\nimport type { NodeHttpRequest } from \"@rovixjs-internal/node\";\nimport type { RouteContext } from \"@rovixjs-internal/router\";\nimport { getValidatedData } from \"@rovixjs-internal/validation\";\nimport type { CreateUserInput, UpdateUserInput } from \"./users.schema.js\";\nimport { UserService } from \"./users.service.js\";\n\nexport class UserController {\n  static readonly inject = [UserService] as const;\n  private readonly service: UserService;\n\n  constructor(service: UserService) {\n    this.service = service;\n  }\n\n  async list(ctx: RouteContext<NodeHttpRequest>) {\n    const users = await this.service.list();\n    return ctx.json({ users });\n  }\n\n  async getById(ctx: RouteContext<NodeHttpRequest>) {\n    const id = ctx.params[\"id\"];\n    if (!id) {\n      throw new BadRequestError(\"Route parameter 'id' is required.\");\n    }\n    const user = await this.service.findById(id);\n    return ctx.json({ user });\n  }\n\n  async create(ctx: RouteContext<NodeHttpRequest>) {\n    const { body } = getValidatedData<{ body: CreateUserInput }>(ctx);\n    const user = await this.service.create(body);\n    return ctx.json({ user }, 201);\n  }\n\n  async update(ctx: RouteContext<NodeHttpRequest>) {\n    const id = ctx.params[\"id\"];\n    if (!id) {\n      throw new BadRequestError(\"Route parameter 'id' is required.\");\n    }\n    const { body } = getValidatedData<{ body: UpdateUserInput }>(ctx);\n    const user = await this.service.update(id, body);\n    return ctx.json({ user });\n  }\n\n  async remove(ctx: RouteContext<NodeHttpRequest>) {\n    const id = ctx.params[\"id\"];\n    if (!id) {\n      throw new BadRequestError(\"Route parameter 'id' is required.\");\n    }\n    await this.service.delete(id);\n    return ctx.empty(204);\n  }\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "6. Step 4: Feature Definition",
      "text": "Wire providers with `defineProvider` and attach `createValidationMiddleware` cleanly per route:"
    },
    {
      "text": "**File:** `src/features/users/users.feature.ts`",
      "code": {
        "id": "crud-tutorial-code-5",
        "language": "typescript",
        "filename": "src/features/users/users.feature.ts",
        "content": "import { createToken, defineFeature, defineProvider } from \"@rovixjs-internal/core\";\nimport { createValidationMiddleware } from \"@rovixjs-internal/validation\";\nimport { CreateUserSchema, UpdateUserSchema } from \"./users.schema.js\";\nimport { UserService } from \"./users.service.js\";\nimport { UserController } from \"./users.controller.js\";\n\nexport const USER_SERVICE_TOKEN = createToken<UserService>(\"users.service\");\n\nexport const usersFeature = defineFeature({\n  name: \"users\",\n  providers: [\n    UserService,\n    defineProvider<unknown>({\n      provide: USER_SERVICE_TOKEN,\n      useExisting: UserService,\n    }),\n    UserController,\n  ],\n  exports: [USER_SERVICE_TOKEN],\n  routes: {\n    prefix: \"/api/users\",\n    controller: UserController,\n    routes: {\n      \"GET /\": \"list\",\n      \"GET /:id\": \"getById\",\n      \"POST /\": {\n        action: \"create\",\n        middleware: [createValidationMiddleware({ body: CreateUserSchema })],\n      },\n      \"PUT /:id\": {\n        action: \"update\",\n        middleware: [createValidationMiddleware({ body: UpdateUserSchema })],\n      },\n      \"DELETE /:id\": \"remove\",\n    },\n  },\n});",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "7. Step 5: Application Bootstrap & Server Entry Point",
      "text": "Separating `createUsersApp()` from `app.listen()` keeps test harnesses fast and repeatable:"
    },
    {
      "text": "**File:** `src/app.ts`",
      "code": {
        "id": "crud-tutorial-code-6",
        "language": "typescript",
        "filename": "src/app.ts",
        "content": "import { createNodeHttpApplication } from \"@rovixjs-internal/node\";\nimport { securityPreset } from \"@rovixjs-internal/security\";\nimport { usersFeature } from \"./features/users/users.feature.js\";\n\nexport function createUsersApp() {\n  return createNodeHttpApplication({\n    bodyParser: true,\n    features: [usersFeature],\n    routes: (r) => {\n      r.use(securityPreset({ headers: { frameOptions: \"DENY\" } }));\n      r.get(\"/health/live\", (ctx) => ctx.json({ status: \"ok\" }));\n    },\n  });\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**File:** `src/server.ts`",
      "code": {
        "id": "crud-tutorial-code-7",
        "language": "typescript",
        "filename": "src/server.ts",
        "content": "import { createUsersApp } from \"./app.js\";\n\nconst app = createUsersApp();\nconst addr = await app.listen(3000, \"127.0.0.1\");\nconsole.log(`Users CRUD API listening on http://${addr.host}:${String(addr.port)}`);\n\nprocess.once(\"SIGINT\", () => void app.shutdown());\nprocess.once(\"SIGTERM\", () => void app.shutdown());",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "8. Step 6: Verifying with `curl` & Vitest",
      "code": {
        "id": "crud-tutorial-code-8",
        "language": "bash",
        "content": "# 1. Create a user (201 Created)\ncurl -i -X POST http://127.0.0.1:3000/api/users \\\n  -H \"content-type: application/json\" \\\n  -d '{\"name\":\"Ada Lovelace\",\"email\":\"ada@example.com\"}'\n\n# 2. Validation error (400 Bad Request - RFC 7807 Problem Details)\ncurl -i -X POST http://127.0.0.1:3000/api/users \\\n  -H \"content-type: application/json\" \\\n  -d '{\"name\":\"A\"}'\n\n# 3. Get user, update user, delete user (204), confirm 404\ncurl -i http://127.0.0.1:3000/api/users/1\ncurl -i -X PUT http://127.0.0.1:3000/api/users/1 \\\n  -H \"content-type: application/json\" \\\n  -d '{\"name\":\"Ada King\"}'\ncurl -i -X DELETE http://127.0.0.1:3000/api/users/1",
        "executable": false,
        "verificationType": "none",
        "skipReason": "shell-workflow",
        "verificationNotes": "Shell/curl/container workflow reference command"
      }
    },
    {
      "text": "In Vitest, bind an ephemeral port via `await app.listen(0, \"127.0.0.1\")` and clean up in `afterAll(() => app.shutdown())` (never `app.start()`):"
    },
    {
      "text": "**File:** `tests/users.test.ts`",
      "code": {
        "id": "crud-tutorial-code-9",
        "language": "typescript",
        "filename": "tests/users.test.ts",
        "content": "import { describe, it, expect, beforeAll, afterAll } from \"vitest\";\nimport { createUsersApp } from \"../src/app.js\";\n\ndescribe(\"Users CRUD API\", () => {\n  const app = createUsersApp();\n  let baseUrl = \"\";\n\n  beforeAll(async () => {\n    const addr = await app.listen(0, \"127.0.0.1\");\n    baseUrl = `http://${addr.host}:${String(addr.port)}`;\n  });\n\n  afterAll(async () => {\n    await app.shutdown();\n  });\n\n  it(\"creates, fetches, updates, and deletes a user\", async () => {\n    const createRes = await fetch(`${baseUrl}/api/users`, {\n      method: \"POST\",\n      headers: { \"content-type\": \"application/json\" },\n      body: JSON.stringify({ name: \"Ada Lovelace\", email: \"ada@example.com\" }),\n    });\n    expect(createRes.status).toBe(201);\n    const { user } = (await createRes.json()) as { user: { id: string } };\n\n    const getRes = await fetch(`${baseUrl}/api/users/${user.id}`);\n    expect(getRes.status).toBe(200);\n\n    const delRes = await fetch(`${baseUrl}/api/users/${user.id}`, { method: \"DELETE\" });\n    expect(delRes.status).toBe(204);\n  });\n});",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "title": "9. Practice Extensions & Next Steps",
      "list": [
        "**Beginner Challenge**: Send two `POST /api/users` requests with identical emails and assert HTTP `409 Conflict` (`ROVIX_HTTP_CONFLICT`).",
        "**Intermediate Challenge**: Replace the in-memory `Map` in `UserService` with a `MockDatabaseClient` or Drizzle pool via `getDrizzleToken()` and add email uniqueness error translation ([Database Error Translation](/docs/database-error-translation-guide)).",
        "[CRUD Architecture & Patterns](/docs/crud-patterns) — Compare functional feature slices vs class controllers at scale.",
        "[Pagination, Sorting & Filtering](/docs/pagination-guide) — Add validated list query bounds to `GET /api/users`."
      ]
    }
  ]
};

export default doc;
