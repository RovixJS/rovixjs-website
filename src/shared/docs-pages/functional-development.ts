// AUTO-GENERATED from docs/programming-styles/FUNCTIONAL_DEVELOPMENT.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "functional-development",
  "title": "Functional Development (Track A)",
  "section": "Programming Styles",
  "description": "Complete functional architecture track: factories, closures, functional features, middleware, guards, validators, repositories, testing, and Users CRUD API.",
  "keywords": [
    "functional",
    "factories",
    "feature.context",
    "middleware",
    "guards",
    "users crud"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-functional-philosophy-in-rovixjs",
      "text": "1. Functional Philosophy in RovixJS",
      "level": 2
    },
    {
      "id": "2-functional-feature-definitions-&-dependency-access",
      "text": "2. Functional Feature Definitions & Dependency Access",
      "level": 2
    },
    {
      "id": "3-functional-route-handlers-&-feature-context",
      "text": "3. Functional Route Handlers & Feature Context",
      "level": 2
    },
    {
      "id": "4-functional-middleware-guards-and-validators",
      "text": "4. Functional Middleware, Guards, and Validators",
      "level": 2
    },
    {
      "id": "functional-middleware",
      "text": "Functional Middleware",
      "level": 3
    },
    {
      "id": "functional-guard",
      "text": "Functional Guard",
      "level": 3
    },
    {
      "id": "functional-validator",
      "text": "Functional Validator",
      "level": 3
    },
    {
      "id": "5-functional-database-integration-&-repository-functions",
      "text": "5. Functional Database Integration & Repository Functions",
      "level": 2
    },
    {
      "id": "6-complete-runnable-example-functional-users-api",
      "text": "6. Complete Runnable Example: Functional Users API",
      "level": 2
    },
    {
      "id": "7-testing-functional-components-&-scaling-large-apps",
      "text": "7. Testing Functional Components & Scaling Large Apps",
      "level": 2
    },
    {
      "id": "unit-testing-pure-factories",
      "text": "Unit Testing Pure Factories",
      "level": 3
    },
    {
      "id": "organizing-large-functional-applications",
      "text": "Organizing Large Functional Applications",
      "level": 3
    },
    {
      "id": "8-best-practices-&-limitations-of-functional-style",
      "text": "8. Best Practices & Limitations of Functional Style",
      "level": 2
    },
    {
      "id": "strengths",
      "text": "Strengths",
      "level": 3
    },
    {
      "id": "limitations-to-watch",
      "text": "Limitations to Watch",
      "level": 3
    },
    {
      "id": "next-steps",
      "text": "Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. Functional Philosophy in RovixJS",
      "text": "Functional RovixJS applications avoid class hierarchies, mutable `this` state, and reflection metadata in favor of:",
      "list": [
        "**Pure Factories**: Services and repositories are plain functions returning frozen plain objects (`Object.freeze({ ... })`).",
        "**Closure-Captured Dependencies**: Instead of constructor injection, functions receive dependencies as parameters or resolve exported tokens once during `feature` / provider wiring.",
        "**Immutable HTTP Contexts**: Request handlers receive a single frozen `RouteContext` argument and return immutable `HttpResponse` objects (`ctx.json(...)`, `ctx.empty(...)`).",
        "**Explicit Side-Effect Boundaries**: State lives inside explicit scoped stores or database connections managed by `defineProvider` + `dispose`."
      ]
    },
    {
      "title": "2. Functional Feature Definitions & Dependency Access",
      "text": "In a functional codebase, `createToken<T>` + `defineProvider` (`factory` + `inject`) + `defineFeature` compose dependency graphs cleanly without writing a single `class`:"
    },
    {
      "text": "**File:** `src/functional/feature-basics.ts`",
      "code": {
        "id": "functional-development-code-1",
        "language": "typescript",
        "filename": "src/functional/feature-basics.ts",
        "content": "import {\n  createToken,\n  defineFeature,\n  defineProvider,\n  type ProviderDefinition,\n} from \"@rovixjs-internal/core\";\n\nexport interface ClockService {\n  nowIso(): string;\n}\n\nexport const CLOCK_TOKEN = createToken<ClockService>(\"ClockService\");\n\nexport function createClockService(): ClockService {\n  return Object.freeze({\n    nowIso: () => new Date().toISOString(),\n  });\n}\n\nexport const clockFeature = defineFeature({\n  name: \"clock\",\n  providers: [\n    defineProvider<unknown>({\n      provide: CLOCK_TOKEN,\n      factory: () => createClockService(),\n      scope: \"singleton\",\n    }) as ProviderDefinition,\n  ],\n  exports: [CLOCK_TOKEN],\n});",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "text": "Consuming features depend on `clockFeature` via `dependencies: [clockFeature]` and resolve `CLOCK_TOKEN` through `inject: [CLOCK_TOKEN]` in downstream factories or via `app.container?.get(CLOCK_TOKEN)`."
    },
    {
      "title": "3. Functional Route Handlers & Feature Context",
      "text": "You can organize functional HTTP endpoints in two ways:",
      "list": [
        "**Direct Route Registration Helpers (`registerUserRoutes(app)` / `app.group`)** — Recommended when handlers want direct access to `ctx.readJson()`, `ctx.getQuery()`, `ctx.state`, `ctx.logger`, and `ctx.container` on `DefaultHandlerContext`.",
        "**Feature `context` + Object-Form `feature.routes`** — Convenient for scoping dependencies directly onto route handlers cleanly without extra wiring."
      ],
      "listOrdered": true
    },
    {
      "callout": {
        "type": "warning",
        "text": "**Critical Runtime Rule for `feature.context` Handlers** When a feature defines `context(container)` AND declares object-form `routes`, RovixJS wraps `RouteContext` with `Object.create(baseContext)`. Because internal `DefaultHandlerContext` stores `#body`, `#query`, `#state`, and `#extra` in JavaScript private `#fields`, calling `ctx.readJson()` or `ctx.getQuery()` inside a `feature.context` route throws a private-field `TypeError`. **Always use `readJsonBody(ctx.request)`** (from `@rovixjs-internal/http`) and `new URL(ctx.request.url, \"http://localhost\").searchParams` inside `feature.context` routes, OR register your functional route helpers with `app.get/post(...)` directly where full `DefaultHandlerContext` methods work natively."
      }
    },
    {
      "text": "Here is the safe `feature.context` pattern:"
    },
    {
      "text": "**File:** `src/functional/context-routes.ts`",
      "code": {
        "id": "functional-development-code-2",
        "language": "typescript",
        "filename": "src/functional/context-routes.ts",
        "content": "import {\n  createToken,\n  defineFeature,\n  defineProvider,\n  type FeatureHandlerContext,\n  type ProviderDefinition,\n} from \"@rovixjs-internal/core\";\nimport { readJsonBody, type NodeHttpRequest, type RouteContext } from \"@rovixjs-internal/node\";\n\ninterface GreetingContext {\n  readonly prefix: string;\n}\n\nconst PREFIX_TOKEN = createToken<string>(\"GreetingPrefix\");\n\nexport const greetingFeature = defineFeature<GreetingContext>({\n  name: \"greeting\",\n  providers: [\n    defineProvider<unknown>({ provide: PREFIX_TOKEN, useValue: \"Hello\" }) as ProviderDefinition,\n  ],\n  context(container): GreetingContext {\n    return { prefix: container.get(PREFIX_TOKEN) };\n  },\n  routes: {\n    prefix: \"/api/greeting\",\n    routes: {\n      \"POST /\": async (\n        ctx: FeatureHandlerContext<GreetingContext, RouteContext<NodeHttpRequest>>,\n      ) => {\n        const body = await readJsonBody<{ readonly name?: string }>(ctx.request);\n        return ctx.json({ greeting: `${ctx.context.prefix}, ${body.name ?? \"World\"}!` });\n      },\n    },\n  },\n});",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "text": "Remember that `feature.context(container)` executes **once at application startup**, so it must only resolve `\"singleton\"` (or root `\"transient\"`) tokens—never `\"request\"`-scoped tokens."
    },
    {
      "title": "4. Functional Middleware, Guards, and Validators",
      "text": "In RovixJS, **middleware** (`HttpMiddleware<RouteContext>`), **guards**, and **validators** are all composable functions:"
    },
    {
      "title": "Functional Middleware",
      "headingLevel": 3,
      "code": {
        "id": "functional-development-code-3",
        "language": "typescript",
        "filename": "functional-development-3.ts",
        "content": "import type { HttpMiddleware } from \"@rovixjs-internal/http\";\nimport type { RouteContext } from \"@rovixjs-internal/router\";\n\nexport function createTimingMiddleware(): HttpMiddleware<RouteContext> {\n  return async (ctx, next) => {\n    const start = performance.now();\n    const response = await next();\n    const durationMs = (performance.now() - start).toFixed(2);\n    return Object.freeze({\n      ...response,\n      headers: Object.freeze({\n        ...(response.headers ?? {}),\n        \"x-response-time-ms\": durationMs,\n      }),\n    });\n  };\n}",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "Functional Guard",
      "headingLevel": 3,
      "code": {
        "id": "functional-development-code-4",
        "language": "typescript",
        "filename": "functional-development-4.ts",
        "content": "import { ForbiddenError, UnauthorizedError, type HttpMiddleware } from \"@rovixjs-internal/http\";\nimport type { RouteContext } from \"@rovixjs-internal/router\";\n\nexport function requireRole(expectedRole: \"admin\" | \"member\"): HttpMiddleware<RouteContext> {\n  return async (ctx, next) => {\n    const token = ctx.getHeader(\"authorization\");\n    if (!token || !token.startsWith(\"Bearer \")) {\n      throw new UnauthorizedError(\"Missing Bearer token.\");\n    }\n    const roleHeader = ctx.getHeader(\"x-user-role\");\n    if (roleHeader !== expectedRole && roleHeader !== \"admin\") {\n      throw new ForbiddenError(`Requires role '${expectedRole}'.`);\n    }\n    return next();\n  };\n}",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "Functional Validator",
      "headingLevel": 3,
      "text": "Functions taking `(value: unknown) => Output` (or objects implementing `ValidationSchema` or Standard Schema v1) plug directly into `validateRequest` or `createValidationMiddleware`:",
      "code": {
        "id": "functional-development-code-5",
        "language": "typescript",
        "filename": "functional-development-5.ts",
        "content": "import { ValidationError, validateRequest } from \"@rovixjs-internal/validation\";\n\nexport interface CreateTaskInput {\n  readonly title: string;\n}\n\nexport function parseCreateTaskInput(raw: unknown): CreateTaskInput {\n  if (typeof raw !== \"object\" || raw === null || !(\"title\" in raw)) {\n    throw new ValidationError([{ message: \"Expected an object with 'title'.\", path: [\"title\"] }]);\n  }\n  const title = (raw as { readonly title: unknown }).title;\n  if (typeof title !== \"string\" || title.trim().length < 2) {\n    throw new ValidationError([{ message: \"Title must be at least 2 characters.\", path: [\"title\"] }]);\n  }\n  return { title: title.trim() };\n}",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "text": "Wait—when calling `validateRequest(raw, parseCreateTaskInput)` inside a handler or `createValidationMiddleware({ body: parseCreateTaskInput })`, `compileValidator` wraps thrown `Error` / `ValidationError` cleanly into validation issues!"
    },
    {
      "title": "5. Functional Database Integration & Repository Functions",
      "text": "Instead of stateful classes, pass your Drizzle/Prisma/Mongoose client (or `DatabaseConnection`) into a factory returning pure data functions:"
    },
    {
      "text": "**File:** `src/functional/user-repository-pattern.ts`",
      "code": {
        "id": "functional-development-code-6",
        "language": "typescript",
        "filename": "src/functional/user-repository-pattern.ts",
        "content": "import { ConflictError, NotFoundError } from \"@rovixjs-internal/http\";\n\nexport interface UserEntity {\n  readonly id: string;\n  readonly email: string;\n  readonly name: string;\n  readonly role: \"admin\" | \"member\";\n  readonly createdAt: string;\n}\n\nexport interface NewUserData {\n  readonly email: string;\n  readonly name: string;\n  readonly role: \"admin\" | \"member\";\n}\n\nexport interface PatchUserData {\n  readonly email?: string | undefined;\n  readonly name?: string | undefined;\n  readonly role?: \"admin\" | \"member\" | undefined;\n}\n\nexport interface UserRepository {\n  list(): Promise<readonly UserEntity[]>;\n  findById(id: string): Promise<UserEntity | undefined>;\n  create(data: NewUserData): Promise<UserEntity>;\n  update(id: string, patch: PatchUserData): Promise<UserEntity>;\n  remove(id: string): Promise<void>;\n}\n\n// Adapter-agnostic factory — swap store parameter with Drizzle/Prisma/Mongoose client\nexport function createUserRepository(initialSeed: readonly UserEntity[] = []): UserRepository {\n  const rows = new Map<string, UserEntity>(initialSeed.map((u) => [u.id, u]));\n  let seq = initialSeed.length + 1;\n\n  return Object.freeze({\n    async list() {\n      return [...rows.values()];\n    },\n    async findById(id: string) {\n      return rows.get(id);\n    },\n    async create(data: NewUserData) {\n      for (const existing of rows.values()) {\n        if (existing.email === data.email) {\n          throw new ConflictError(`Email '${data.email}' already exists.`);\n        }\n      }\n      const user: UserEntity = Object.freeze({\n        id: `usr_${String(seq++)}`,\n        email: data.email,\n        name: data.name,\n        role: data.role,\n        createdAt: new Date().toISOString(),\n      });\n      rows.set(user.id, user);\n      return user;\n    },\n    async update(id: string, patch: PatchUserData) {\n      const existing = rows.get(id);\n      if (!existing) {\n        throw new NotFoundError(`User '${id}' not found.`);\n      }\n      const updated: UserEntity = Object.freeze({\n        ...existing,\n        ...(patch.email !== undefined ? { email: patch.email } : {}),\n        ...(patch.name !== undefined ? { name: patch.name } : {}),\n        ...(patch.role !== undefined ? { role: patch.role } : {}),\n      });\n      rows.set(id, updated);\n      return updated;\n    },\n    async remove(id: string) {\n      if (!rows.delete(id)) {\n        throw new NotFoundError(`User '${id}' not found.`);\n      }\n    },\n  });\n}",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "6. Complete Runnable Example: Functional Users API",
      "text": "Below is the complete **Users CRUD API** built in pure Functional style—covering:",
      "list": [
        "Repository + Service factories wired cleanly via `createToken` + `defineProvider` + `defineFeature`",
        "Typed request validation (`createUserValidator`, `updateUserValidator`)",
        "Full CRUD routes (`GET /api/users`, `GET /api/users/:id`, `POST /api/users`, `PATCH /api/users/:id`, `DELETE /api/users/:id`)",
        "RFC 7807 error handling (`400` ValidationError, `404` NotFoundError, `409` ConflictError)",
        "Automated end-to-end verification using `app.handle(req)`"
      ]
    },
    {
      "text": "**File:** `src/functional/users-api.ts`",
      "code": {
        "id": "functional-development-code-7",
        "language": "typescript",
        "filename": "src/functional/users-api.ts",
        "content": "import assert from \"node:assert/strict\";\nimport { IncomingMessage } from \"node:http\";\nimport { Socket } from \"node:net\";\nimport { Readable } from \"node:stream\";\nimport {\n  createToken,\n  defineFeature,\n  defineProvider,\n  type ProviderDefinition,\n} from \"@rovixjs-internal/core\";\nimport { NotFoundError, createHttpErrorHandler } from \"@rovixjs-internal/http\";\nimport { createNodeHttpApplication, type NodeHttpRequest } from \"@rovixjs-internal/node\";\nimport { ValidationError, validateRequest } from \"@rovixjs-internal/validation\";\nimport {\n  createUserRepository,\n  type NewUserData,\n  type PatchUserData,\n  type UserEntity,\n  type UserRepository,\n} from \"./user-repository-pattern.js\";\n\nexport interface UsersService {\n  listUsers(): Promise<readonly UserEntity[]>;\n  getUser(id: string): Promise<UserEntity>;\n  createUser(input: NewUserData): Promise<UserEntity>;\n  updateUser(id: string, patch: PatchUserData): Promise<UserEntity>;\n  deleteUser(id: string): Promise<void>;\n}\n\nexport const USER_REPOSITORY_TOKEN = createToken<UserRepository>(\"FunctionalUserRepository\");\nexport const USERS_SERVICE_TOKEN = createToken<UsersService>(\"FunctionalUsersService\");\n\nexport function createUsersService(repo: UserRepository): UsersService {\n  const service: UsersService = Object.freeze({\n    listUsers: () => repo.list(),\n    async getUser(id: string) {\n      const user = await repo.findById(id);\n      if (!user) {\n        throw new NotFoundError(`User '${id}' does not exist.`);\n      }\n      return user;\n    },\n    createUser: (input: NewUserData) => repo.create(input),\n    updateUser: (id: string, patch: PatchUserData) => repo.update(id, patch),\n    deleteUser: (id: string) => repo.remove(id),\n  });\n  return service;\n}\n\nfunction validateCreateUser(raw: unknown): NewUserData {\n  if (typeof raw !== \"object\" || raw === null) {\n    throw new ValidationError([{ message: \"Body must be a JSON object.\" }]);\n  }\n  const body = raw as Record<string, unknown>;\n  const email = typeof body[\"email\"] === \"string\" ? body[\"email\"].trim().toLowerCase() : \"\";\n  const name = typeof body[\"name\"] === \"string\" ? body[\"name\"].trim() : \"\";\n  const role = body[\"role\"] === \"admin\" ? \"admin\" : body[\"role\"] === \"member\" ? \"member\" : undefined;\n  const issues: { message: string; path: readonly string[] }[] = [];\n\n  if (!email.includes(\"@\")) issues.push({ message: \"Valid email is required.\", path: [\"email\"] });\n  if (name.length < 2) issues.push({ message: \"Name must be at least 2 characters.\", path: [\"name\"] });\n  if (!role) issues.push({ message: \"Role must be 'admin' or 'member'.\", path: [\"role\"] });\n\n  if (issues.length > 0) throw new ValidationError(issues);\n  return { email, name, role: role as \"admin\" | \"member\" };\n}\n\nfunction validatePatchUser(raw: unknown): PatchUserData {\n  if (typeof raw !== \"object\" || raw === null) {\n    throw new ValidationError([{ message: \"Body must be a JSON object.\" }]);\n  }\n  const body = raw as Record<string, unknown>;\n  const email = body[\"email\"] !== undefined ? String(body[\"email\"]).trim().toLowerCase() : undefined;\n  const name = body[\"name\"] !== undefined ? String(body[\"name\"]).trim() : undefined;\n  const role = body[\"role\"] === \"admin\" || body[\"role\"] === \"member\" ? body[\"role\"] : undefined;\n\n  if (email !== undefined && !email.includes(\"@\")) {\n    throw new ValidationError([{ message: \"Invalid email format.\", path: [\"email\"] }]);\n  }\n  if (name !== undefined && name.length < 2) {\n    throw new ValidationError([{ message: \"Name must be at least 2 characters.\", path: [\"name\"] }]);\n  }\n  return { email, name, role };\n}\n\nexport const usersFunctionalFeature = defineFeature({\n  name: \"users-functional\",\n  providers: [\n    defineProvider<unknown>({\n      provide: USER_REPOSITORY_TOKEN,\n      factory: () => createUserRepository(),\n      scope: \"singleton\",\n    }) as ProviderDefinition,\n    defineProvider<unknown>({\n      provide: USERS_SERVICE_TOKEN,\n      inject: [USER_REPOSITORY_TOKEN],\n      factory: (repo) => createUsersService(repo as UserRepository),\n      scope: \"singleton\",\n    }) as ProviderDefinition,\n  ],\n  exports: [USERS_SERVICE_TOKEN, USER_REPOSITORY_TOKEN],\n});\n\nexport function buildFunctionalUsersApp() {\n  const errorHandler = createHttpErrorHandler({ environment: \"test\" });\n  const app = createNodeHttpApplication({\n    features: [usersFunctionalFeature],\n    http: { handleRequestError: errorHandler },\n  });\n\n  app.group(\"/api/users\", (routes) => {\n    const getService = () => app.container!.get(USERS_SERVICE_TOKEN);\n\n    routes.get(\"/\", async (ctx) => {\n      const users = await getService().listUsers();\n      return ctx.json({ data: users, count: users.length });\n    });\n\n    routes.get(\"/:id\", async (ctx) => {\n      const user = await getService().getUser(ctx.getParam(\"id\") ?? \"\");\n      return ctx.json({ data: user });\n    });\n\n    routes.post(\"/\", async (ctx) => {\n      const payload = await ctx.readJson();\n      const input = await validateRequest(payload, validateCreateUser);\n      const created = await getService().createUser(input);\n      return ctx.json({ data: created }, 201);\n    });\n\n    routes.patch(\"/:id\", async (ctx) => {\n      const payload = await ctx.readJson();\n      const patch = await validateRequest(payload, validatePatchUser);\n      const updated = await getService().updateUser(ctx.getParam(\"id\") ?? \"\", patch);\n      return ctx.json({ data: updated });\n    });\n\n    routes.delete(\"/:id\", async (ctx) => {\n      await getService().deleteUser(ctx.getParam(\"id\") ?? \"\");\n      return ctx.empty(204);\n    });\n  });\n\n  return app;\n}\n\n// In-memory verification with app.handle(req) — zero TCP port required\nfunction mockRequest(method: string, url: string, json?: unknown): NodeHttpRequest {\n  const text = json !== undefined ? JSON.stringify(json) : \"\";\n  return {\n    body: Readable.from(text ? [Buffer.from(text)] : []),\n    headers: json !== undefined ? { \"content-type\": \"application/json\" } : {},\n    method,\n    raw: new IncomingMessage(new Socket()),\n    signal: new AbortController().signal,\n    url,\n  };\n}\n\nconst app = buildFunctionalUsersApp();\nawait app.initialize();\n\nconst created = await app.handle(\n  mockRequest(\"POST\", \"/api/users\", { email: \"ada@rovixjs.dev\", name: \"Ada\", role: \"admin\" }),\n);\nassert.equal(created.statusCode, 201);\n\nconst list = await app.handle(mockRequest(\"GET\", \"/api/users\"));\nassert.equal(list.statusCode, 200);\n\nconst duplicate = await app.handle(\n  mockRequest(\"POST\", \"/api/users\", { email: \"ada@rovixjs.dev\", name: \"Ada\", role: \"admin\" }),\n);\nassert.equal(duplicate.statusCode, 409);\n\nawait app.shutdown();",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "7. Testing Functional Components & Scaling Large Apps"
    },
    {
      "title": "Unit Testing Pure Factories",
      "headingLevel": 3,
      "text": "Because `createUsersService(mockRepo)` has no framework wrapper or container dependency, you can test domain logic directly in milliseconds:"
    },
    {
      "text": "**File:** `src/functional/users-api.test.ts`",
      "code": {
        "id": "functional-development-code-8",
        "language": "typescript",
        "filename": "src/functional/users-api.test.ts",
        "content": "import assert from \"node:assert/strict\";\nimport { createUsersService } from \"./users-api.js\";\nimport { createUserRepository } from \"./user-repository-pattern.js\";\n\nconst service = createUsersService(createUserRepository());\nconst created = await service.createUser({ email: \"dev@example.com\", name: \"Dev\", role: \"member\" });\nassert.equal((await service.getUser(created.id)).email, \"dev@example.com\");",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "Organizing Large Functional Applications",
      "headingLevel": 3,
      "list": [
        "Keep each feature folder (`src/features/users/`) split into `users.repository.ts`, `users.service.ts`, `users.validator.ts`, `users.routes.ts`, and `users.feature.ts`.",
        "Export only public **service tokens** via `exports: [...]` so peer features cannot couple directly to private repository implementations.",
        "Compose feature route registrars cleanly via `app.group(\"/api/users\", (r) => registerUsersRoutes(r, () => app.container!.get(USERS_SERVICE_TOKEN)))`."
      ]
    },
    {
      "title": "8. Best Practices & Limitations of Functional Style"
    },
    {
      "title": "Strengths",
      "headingLevel": 3,
      "list": [
        "Minimal syntactic noise (`Object.freeze` objects, zero `this` binding bugs, zero `erasableSyntaxOnly` constructor pitfalls).",
        "Trivial unit testing without instantiating DI containers.",
        "Clean compatibility with `defineProvider({ factory, inject })` and tree-shakable pure utilities."
      ]
    },
    {
      "title": "Limitations to Watch",
      "headingLevel": 3,
      "list": [
        "**Explicit Container Handoff for Dynamic Route Groups**: Functional route groups inside `app.group(...)` should capture a container getter (`() => app.container!.get(...)`) resolved when handlers run (after `app.initialize()`), rather than resolving services eagerly during route registration.",
        "**`feature.context` Caveat**: As noted in Section 3, avoid `ctx.readJson()` inside `feature.context` handlers; use `readJsonBody(ctx.request)` instead."
      ],
      "listOrdered": true
    },
    {
      "title": "Next Steps",
      "list": [
        "Explore [Class-Based Development (Track B)](/docs/class-based-development) to compare the exact same Users API built with controllers, classes, and `static readonly inject`.",
        "Read [Choosing Between Functional & Class Styles](/docs/choosing-styles) for architecture recommendations and hybrid patterns."
      ]
    }
  ]
};

export default doc;
