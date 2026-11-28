// AUTO-GENERATED from docs/programming-styles/CLASS_BASED_DEVELOPMENT.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "class-based-development",
  "title": "Class-Based Development (Track B)",
  "section": "Programming Styles",
  "description": "Complete class-based architecture track: controllers, services, repositories, static readonly inject, erasableSyntaxOnly rules, and Users CRUD API.",
  "keywords": [
    "class",
    "controller",
    "defineController",
    "static readonly inject",
    "erasableSyntaxOnly"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-class-based-philosophy-in-rovixjs",
      "text": "1. Class-Based Philosophy in RovixJS",
      "level": 2
    },
    {
      "id": "2-constructor-dependency-injection-&-static-readonly-inject",
      "text": "2. Constructor Dependency Injection & `static readonly inject`",
      "level": 2
    },
    {
      "id": "3-tokens-defineprovider-scopes-&-feature-encapsulation",
      "text": "3. Tokens, `defineProvider`, Scopes & Feature Encapsulation",
      "level": 2
    },
    {
      "id": "4-class-controllers-middleware-&-mounting-rules",
      "text": "4. Class Controllers, Middleware & Mounting Rules",
      "level": 2
    },
    {
      "id": "class-based-middleware-guards-&-validators",
      "text": "Class-Based Middleware, Guards & Validators",
      "level": 3
    },
    {
      "id": "5-complete-runnable-example-class-based-users-api",
      "text": "5. Complete Runnable Example: Class-Based Users API",
      "level": 2
    },
    {
      "id": "6-testing-class-based-components-&-di-overrides",
      "text": "6. Testing Class-Based Components & DI Overrides",
      "level": 2
    },
    {
      "id": "7-best-practices-&-limitations-of-class-based-style",
      "text": "7. Best Practices & Limitations of Class-Based Style",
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
      "title": "1. Class-Based Philosophy in RovixJS",
      "text": "Class-based modules appeal to developers who prefer cohesive object encapsulation, explicit method groups (`list`, `getById`, `create`, `update`, `remove`), and automatic constructor dependency wiring:",
      "list": [
        "**Static Tuple Injection (`static readonly inject`)**: Dependencies are declared as plain TypeScript runtime values (`static readonly inject = [TOKEN_A, TOKEN_B] as const`), visible to IDE tooling and verifiable at container startup.",
        "**Explicit Fields (`erasableSyntaxOnly` Safe)**: Declare fields explicitly and assign them inside `constructor(...)` instead of using TypeScript constructor parameter properties (`constructor(private readonly x)`).",
        "**Decoupled HTTP Action Binding (`defineController`)**: Classes never inherit from framework base classes or need `@Get()` decorators; `defineController({ controller, prefix, routes })` maps `\"METHOD /path\"` entries directly to class methods cleanly."
      ]
    },
    {
      "title": "2. Constructor Dependency Injection & `static readonly inject`",
      "text": "Every injectable class lists its constructor dependencies in `static readonly inject`:"
    },
    {
      "text": "**File:** `src/class-based/di-basics.ts`",
      "code": {
        "id": "class-based-development-code-1",
        "language": "typescript",
        "filename": "src/class-based/di-basics.ts",
        "content": "import {\n  createToken,\n  defineFeature,\n  defineProvider,\n  type ProviderDefinition,\n} from \"@rovixjs-internal/core\";\n\nexport interface LoggerPort {\n  info(message: string): void;\n}\n\nexport const LOGGER_TOKEN = createToken<LoggerPort>(\"LoggerPort\");\n\nexport class ClockRepository {\n  nowIso(): string {\n    return new Date().toISOString();\n  }\n}\n\nexport class AuditService {\n  static readonly inject = [ClockRepository, LOGGER_TOKEN] as const;\n\n  readonly #clock: ClockRepository;\n  readonly #logger: LoggerPort;\n\n  constructor(clock: ClockRepository, logger: LoggerPort) {\n    this.#clock = clock;\n    this.#logger = logger;\n  }\n\n  recordEvent(action: string): string {\n    const timestamp = this.#clock.nowIso();\n    this.#logger.info(`[${timestamp}] ${action}`);\n    return timestamp;\n  }\n}\n\nexport const auditFeature = defineFeature({\n  name: \"audit\",\n  providers: [\n    defineProvider<unknown>({\n      provide: LOGGER_TOKEN,\n      useValue: { info: (msg: string) => void msg },\n    }) as ProviderDefinition,\n    ClockRepository,\n    AuditService,\n  ],\n  exports: [AuditService, ClockRepository],\n});",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "callout": {
        "type": "important",
        "text": "**Avoid TypeScript Parameter Properties & Understand `defineProvider<unknown>`** - **Explicit Fields (`erasableSyntaxOnly: true`)**: RovixJS compiles packages with `\"erasableSyntaxOnly\": true` so code works cleanly with native Node.js TypeScript execution and type stripping. Always declare properties (`readonly #repo: ...;` or `private readonly repo: ...;`) explicitly on the class body and assign them in the constructor rather than writing `constructor(private readonly repo: ...)`. - **`defineProvider<unknown>(...) as ProviderDefinition`**: Under TypeScript `\"strictFunctionTypes\": true`, `ProviderDefinition<T>` is contravariant in its optional lifecycle hooks (`initialize?(instance: T)` and `dispose?(instance: T)`), so a typed `ProviderDefinition<LoggerPort>` cannot be placed directly in `ProviderDefinition<unknown>[]`. Calling `defineProvider<unknown>(...) as ProviderDefinition` keeps factory/value type checking intact inside heterogeneous provider arrays."
      }
    },
    {
      "title": "3. Tokens, `defineProvider`, Scopes & Feature Encapsulation",
      "text": "When you want interface-driven loose coupling (e.g., swapping a Drizzle repository for an in-memory double in tests):",
      "list": [
        "**Class as Token**: Register `UserRepository` directly in `providers: [UserRepository]` when concrete inheritance/mocking suffices.",
        "**Interface + `createToken<IUserRepository>`**: Use `defineProvider({ provide: USER_REPOSITORY_TOKEN, useClass: DrizzleUserRepository, inject: [...] })` when callers depend strictly on an abstraction.",
        "**Scopes**:",
        "`\"singleton\"` (default): Shared instance initialized once during `app.initialize()` and disposed on `app.shutdown()`.",
        "`\"transient\"`: Fresh class instance allocated per `get()` resolution.",
        "`\"request\"`: Fresh instance shared within a single `container.createRequestScope()`. (Singletons and startup `feature.context` cannot depend directly on `\"request\"` providers—RovixJS throws `ProviderScopeError` at startup.)"
      ],
      "listItems": [
        {
          "text": "**Class as Token**: Register `UserRepository` directly in `providers: [UserRepository]` when concrete inheritance/mocking suffices."
        },
        {
          "text": "**Interface + `createToken<IUserRepository>`**: Use `defineProvider({ provide: USER_REPOSITORY_TOKEN, useClass: DrizzleUserRepository, inject: [...] })` when callers depend strictly on an abstraction."
        },
        {
          "text": "**Scopes**:",
          "children": [
            "`\"singleton\"` (default): Shared instance initialized once during `app.initialize()` and disposed on `app.shutdown()`.",
            "`\"transient\"`: Fresh class instance allocated per `get()` resolution.",
            "`\"request\"`: Fresh instance shared within a single `container.createRequestScope()`. (Singletons and startup `feature.context` cannot depend directly on `\"request\"` providers—RovixJS throws `ProviderScopeError` at startup.)"
          ]
        }
      ]
    },
    {
      "title": "4. Class Controllers, Middleware & Mounting Rules",
      "text": "Use `defineController` from `@rovixjs-internal/router` to pair a controller class with a path prefix, middleware, and route action map."
    },
    {
      "callout": {
        "type": "warning",
        "text": "**Controller Mounting & DI Container Visibility** `app.group(\"/api\", (routes) => routes.controller(...))` registers nested paths inside a sub-group registry that does **not** forward `application.container`. Always mount DI-injected controllers via **top-level `app.controller(def, { prefix })`** OR inside **`feature.routes`** (`defineFeature({ routes: { controller: MyController, prefix, routes } })`), AND include the controller class in **`providers: [..., MyController]`** so the DI container resolves `static readonly inject` automatically instead of invoking `new MyController()` with zero arguments!"
      }
    },
    {
      "text": "**File:** `src/class-based/audit-controller.ts`",
      "code": {
        "id": "class-based-development-code-2",
        "language": "typescript",
        "filename": "src/class-based/audit-controller.ts",
        "content": "import { type ClassConstructor, defineController } from \"@rovixjs-internal/router\";\nimport type { RouteContext } from \"@rovixjs-internal/router\";\nimport { AuditService } from \"./di-basics.js\";\n\nexport class HealthAuditController {\n  static readonly inject = [AuditService] as const;\n  readonly #audit: AuditService;\n\n  constructor(audit: AuditService) {\n    this.#audit = audit;\n  }\n\n  ping(ctx: RouteContext) {\n    const at = this.#audit.recordEvent(\"health.ping\");\n    return ctx.json({ ok: true, checkedAt: at });\n  }\n}\n\nexport const healthAuditControllerDef = defineController({\n  controller: HealthAuditController as unknown as ClassConstructor,\n  prefix: \"/audit\",\n  routes: {\n    \"GET /ping\": \"ping\",\n  },\n});",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "callout": {
        "type": "note",
        "text": "**Why `as unknown as ClassConstructor`?** `@rovixjs-internal/router`'s `ClassConstructor<T>` is typed as `new (...args: readonly unknown[]) => T`, whereas concrete controllers declare strongly typed constructor parameters (`constructor(audit: AuditService)`). Asserting `as unknown as ClassConstructor` bridges typed constructors cleanly into `defineController` while `static readonly inject` supplies the runtime arguments from DI."
      }
    },
    {
      "title": "Class-Based Middleware, Guards & Validators",
      "headingLevel": 3,
      "text": "Classes encapsulate reusable stateful or configurable policies without decorators:",
      "code": {
        "id": "class-based-development-code-3",
        "language": "typescript",
        "filename": "class-based-development-3.ts",
        "content": "import { ForbiddenError, type HttpMiddleware } from \"@rovixjs-internal/http\";\nimport type { RouteContext } from \"@rovixjs-internal/router\";\n\n// Class-based Guard\nexport class RoleGuard {\n  readonly #requiredRole: string;\n\n  constructor(requiredRole: string) {\n    this.#requiredRole = requiredRole;\n  }\n\n  asMiddleware(): HttpMiddleware<RouteContext> {\n    return async (ctx, next) => {\n      if (ctx.getHeader(\"x-user-role\") !== this.#requiredRole) {\n        throw new ForbiddenError(`Role '${this.#requiredRole}' required.`);\n      }\n      return next();\n    };\n  }\n}\n\n// Class-based ValidationSchema (implements @rovixjs-internal/validation ValidationSchema<T>)\nexport class NonEmptyEmailValidator {\n  validate(raw: unknown) {\n    if (typeof raw === \"object\" && raw !== null && \"email\" in raw) {\n      const email = String((raw as { email: unknown }).email).trim().toLowerCase();\n      if (email.includes(\"@\")) {\n        return { success: true as const, data: { email } };\n      }\n    }\n    return {\n      success: false as const,\n      issues: [{ message: \"Valid email is required.\", path: [\"email\"] }],\n    };\n  }\n}\n\n// Class-based Middleware wrapper\nexport class RequestCorrelationMiddleware {\n  readonly #headerName: string;\n\n  constructor(headerName = \"x-correlation-id\") {\n    this.#headerName = headerName;\n  }\n\n  handler(): HttpMiddleware<RouteContext> {\n    return async (ctx, next) => {\n      const incoming = ctx.getHeader(this.#headerName) ?? crypto.randomUUID();\n      ctx.state[\"correlationId\"] = incoming;\n      const response = await next();\n      return Object.freeze({\n        ...response,\n        headers: Object.freeze({\n          ...(response.headers ?? {}),\n          [this.#headerName]: incoming,\n        }),\n      });\n    };\n  }\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "Notice how `NonEmptyEmailValidator` implements `{ validate(value) => ValidationResult }` cleanly, plugging straight into `validateRequest(payload, new NonEmptyEmailValidator())` or `createValidationMiddleware({ body: new NonEmptyEmailValidator() })`."
    },
    {
      "title": "5. Complete Runnable Example: Class-Based Users API",
      "text": "Compare this directly line-for-line against the [Functional Development (Track A)](/docs/functional-development) Users API:",
      "list": [
        "Repository class (`UserRepository`) + Service class (`UsersService`) + Controller class (`UsersController`)",
        "Interface token + `defineProvider` + `defineFeature` + `static readonly inject`",
        "Class-based validator (`CreateUserValidator`, `PatchUserValidator`) implementing `ValidationSchema`",
        "Class controller mounted cleanly with `app.controller(...)` (top-level DI container guaranteed)",
        "Identical CRUD surface (`GET /api/users`, `GET /api/users/:id`, `POST /api/users`, `PATCH /api/users/:id`, `DELETE /api/users/:id`) and verified via `app.handle(req)`"
      ]
    },
    {
      "text": "**File:** `src/class-based/users-api.ts`",
      "code": {
        "id": "class-based-development-code-4",
        "language": "typescript",
        "filename": "src/class-based/users-api.ts",
        "content": "import {\n  createToken,\n  defineFeature,\n  defineProvider,\n  type ProviderDefinition,\n} from \"@rovixjs-internal/core\";\nimport {\n  ConflictError,\n  NotFoundError,\n  createHttpErrorHandler,\n} from \"@rovixjs-internal/http\";\nimport { createNodeHttpApplication } from \"@rovixjs-internal/node\";\nimport {\n  defineController,\n  type ClassConstructor,\n  type RouteContext,\n} from \"@rovixjs-internal/router\";\nimport {\n  validateRequest,\n  type ValidationIssue,\n  type ValidationResult,\n  type ValidationSchema,\n} from \"@rovixjs-internal/validation\";\n\nexport interface UserEntity {\n  readonly id: string;\n  readonly email: string;\n  readonly name: string;\n  readonly role: \"admin\" | \"member\";\n  readonly createdAt: string;\n}\n\nexport interface CreateUserDto {\n  readonly email: string;\n  readonly name: string;\n  readonly role: \"admin\" | \"member\";\n}\n\nexport interface UpdateUserDto {\n  readonly email?: string | undefined;\n  readonly name?: string | undefined;\n  readonly role?: \"admin\" | \"member\" | undefined;\n}\n\nexport interface IUserRepository {\n  list(): Promise<readonly UserEntity[]>;\n  findById(id: string): Promise<UserEntity | undefined>;\n  create(data: CreateUserDto): Promise<UserEntity>;\n  update(id: string, patch: UpdateUserDto): Promise<UserEntity>;\n  remove(id: string): Promise<void>;\n}\n\nexport const USER_REPOSITORY_TOKEN = createToken<IUserRepository>(\"ClassUserRepository\");\nexport const USERS_SERVICE_TOKEN = createToken<UsersService>(\"ClassUsersService\");\n\nexport class InMemoryUserRepository implements IUserRepository {\n  readonly #rows = new Map<string, UserEntity>();\n  #seq = 1;\n\n  async list(): Promise<readonly UserEntity[]> {\n    return [...this.#rows.values()];\n  }\n\n  async findById(id: string): Promise<UserEntity | undefined> {\n    return this.#rows.get(id);\n  }\n\n  async create(data: CreateUserDto): Promise<UserEntity> {\n    for (const existing of this.#rows.values()) {\n      if (existing.email === data.email) {\n        throw new ConflictError(`Email '${data.email}' already exists.`);\n      }\n    }\n    const created: UserEntity = Object.freeze({\n      id: `usr_${String(this.#seq++)}`,\n      email: data.email,\n      name: data.name,\n      role: data.role,\n      createdAt: new Date().toISOString(),\n    });\n    this.#rows.set(created.id, created);\n    return created;\n  }\n\n  async update(id: string, patch: UpdateUserDto): Promise<UserEntity> {\n    const current = this.#rows.get(id);\n    if (!current) {\n      throw new NotFoundError(`User '${id}' not found.`);\n    }\n    if (patch.email !== undefined) {\n      for (const [otherId, row] of this.#rows.entries()) {\n        if (otherId !== id && row.email === patch.email) {\n          throw new ConflictError(`Email '${patch.email}' already exists.`);\n        }\n      }\n    }\n    const updated: UserEntity = Object.freeze({\n      ...current,\n      ...(patch.email !== undefined ? { email: patch.email } : {}),\n      ...(patch.name !== undefined ? { name: patch.name } : {}),\n      ...(patch.role !== undefined ? { role: patch.role } : {}),\n    });\n    this.#rows.set(id, updated);\n    return updated;\n  }\n\n  async remove(id: string): Promise<void> {\n    if (!this.#rows.delete(id)) {\n      throw new NotFoundError(`User '${id}' not found.`);\n    }\n  }\n}\n\nexport class UsersService {\n  static readonly inject = [USER_REPOSITORY_TOKEN] as const;\n  readonly #repo: IUserRepository;\n\n  constructor(repo: IUserRepository) {\n    this.#repo = repo;\n  }\n\n  listUsers(): Promise<readonly UserEntity[]> {\n    return this.#repo.list();\n  }\n\n  async getUser(id: string): Promise<UserEntity> {\n    const user = await this.#repo.findById(id);\n    if (!user) {\n      throw new NotFoundError(`User '${id}' does not exist.`);\n    }\n    return user;\n  }\n\n  createUser(input: CreateUserDto): Promise<UserEntity> {\n    return this.#repo.create(input);\n  }\n\n  updateUser(id: string, patch: UpdateUserDto): Promise<UserEntity> {\n    return this.#repo.update(id, patch);\n  }\n\n  deleteUser(id: string): Promise<void> {\n    return this.#repo.remove(id);\n  }\n}\n\nexport class CreateUserValidator implements ValidationSchema<unknown, CreateUserDto> {\n  validate(raw: unknown): ValidationResult<CreateUserDto> {\n    if (typeof raw !== \"object\" || raw === null) {\n      return { success: false, issues: [{ message: \"Body must be a JSON object.\" }] };\n    }\n    const body = raw as Record<string, unknown>;\n    const email = typeof body[\"email\"] === \"string\" ? body[\"email\"].trim().toLowerCase() : \"\";\n    const name = typeof body[\"name\"] === \"string\" ? body[\"name\"].trim() : \"\";\n    const role = body[\"role\"] === \"admin\" || body[\"role\"] === \"member\" ? body[\"role\"] : undefined;\n    const issues: ValidationIssue[] = [];\n\n    if (!email.includes(\"@\")) issues.push({ message: \"Valid email is required.\", path: [\"email\"] });\n    if (name.length < 2) issues.push({ message: \"Name must be at least 2 characters.\", path: [\"name\"] });\n    if (!role) issues.push({ message: \"Role must be 'admin' or 'member'.\", path: [\"role\"] });\n\n    if (issues.length > 0) return { success: false, issues };\n    return { success: true, data: { email, name, role: role as \"admin\" | \"member\" } };\n  }\n}\n\nexport class PatchUserValidator implements ValidationSchema<unknown, UpdateUserDto> {\n  validate(raw: unknown): ValidationResult<UpdateUserDto> {\n    if (typeof raw !== \"object\" || raw === null) {\n      return { success: false, issues: [{ message: \"Body must be a JSON object.\" }] };\n    }\n    const body = raw as Record<string, unknown>;\n    const issues: ValidationIssue[] = [];\n\n    let email: string | undefined;\n    if (body[\"email\"] !== undefined) {\n      if (typeof body[\"email\"] !== \"string\") {\n        issues.push({ message: \"Email must be a string.\", path: [\"email\"] });\n      } else {\n        email = body[\"email\"].trim().toLowerCase();\n        if (!email.includes(\"@\")) {\n          issues.push({ message: \"Invalid email format.\", path: [\"email\"] });\n        }\n      }\n    }\n\n    let name: string | undefined;\n    if (body[\"name\"] !== undefined) {\n      if (typeof body[\"name\"] !== \"string\") {\n        issues.push({ message: \"Name must be a string.\", path: [\"name\"] });\n      } else {\n        name = body[\"name\"].trim();\n        if (name.length < 2) {\n          issues.push({ message: \"Name must be at least 2 characters.\", path: [\"name\"] });\n        }\n      }\n    }\n\n    let role: \"admin\" | \"member\" | undefined;\n    if (body[\"role\"] !== undefined) {\n      if (body[\"role\"] === \"admin\" || body[\"role\"] === \"member\") {\n        role = body[\"role\"];\n      } else {\n        issues.push({ message: \"Role must be 'admin' or 'member'.\", path: [\"role\"] });\n      }\n    }\n\n    if (issues.length > 0) return { success: false, issues };\n    return { success: true, data: { email, name, role } };\n  }\n}\n\nexport class UsersController {\n  static readonly inject = [USERS_SERVICE_TOKEN] as const;\n  readonly #service: UsersService;\n  readonly #createValidator = new CreateUserValidator();\n  readonly #patchValidator = new PatchUserValidator();\n\n  constructor(service: UsersService) {\n    this.#service = service;\n  }\n\n  async list(ctx: RouteContext) {\n    const users = await this.#service.listUsers();\n    return ctx.json({ data: users, count: users.length });\n  }\n\n  async getOne(ctx: RouteContext) {\n    const user = await this.#service.getUser(ctx.getParam(\"id\") ?? \"\");\n    return ctx.json({ data: user });\n  }\n\n  async create(ctx: RouteContext) {\n    const payload = await ctx.readJson();\n    const input = await validateRequest(payload, this.#createValidator);\n    const created = await this.#service.createUser(input);\n    return ctx.json({ data: created }, 201);\n  }\n\n  async patch(ctx: RouteContext) {\n    const payload = await ctx.readJson();\n    const dto = await validateRequest(payload, this.#patchValidator);\n    const updated = await this.#service.updateUser(ctx.getParam(\"id\") ?? \"\", dto);\n    return ctx.json({ data: updated });\n  }\n\n  async remove(ctx: RouteContext) {\n    await this.#service.deleteUser(ctx.getParam(\"id\") ?? \"\");\n    return ctx.empty(204);\n  }\n}\n\nexport const usersControllerDef = defineController({\n  controller: UsersController as unknown as ClassConstructor,\n  prefix: \"/api/users\",\n  routes: {\n    \"GET /\": \"list\",\n    \"GET /:id\": \"getOne\",\n    \"POST /\": \"create\",\n    \"PATCH /:id\": \"patch\",\n    \"DELETE /:id\": \"remove\",\n  },\n});\n\nexport const usersClassFeature = defineFeature({\n  name: \"users-class\",\n  providers: [\n    defineProvider<unknown>({\n      provide: USER_REPOSITORY_TOKEN,\n      useClass: InMemoryUserRepository,\n      scope: \"singleton\",\n    }) as ProviderDefinition,\n    defineProvider<unknown>({\n      provide: USERS_SERVICE_TOKEN,\n      useClass: UsersService,\n      inject: [USER_REPOSITORY_TOKEN],\n      scope: \"singleton\",\n    }) as ProviderDefinition,\n    // Register controller class so container.get(UsersController) injects UsersService via static readonly inject\n    UsersController,\n  ],\n  exports: [USERS_SERVICE_TOKEN],\n});\n\nexport function buildClassUsersApp() {\n  const errorHandler = createHttpErrorHandler({ environment: \"test\" });\n  const app = createNodeHttpApplication({\n    features: [usersClassFeature],\n    // Bind an ephemeral OS port (port: 0) during initialization so tests never collide on default port 3000.\n    // For truly zero TCP sockets, use Core createApplication() + createRouter() directly.\n    http: { port: 0, handleRequestError: errorHandler },\n  });\n\n  // Ensure RFC 7807 error formatting runs inside direct app.handle(req) calls as well as TCP requests\n  app.use(async (ctx, next) => {\n    try {\n      return await next();\n    } catch (error) {\n      return errorHandler(error, ctx.request);\n    }\n  });\n  app.controller(usersControllerDef);\n  return app;\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "Keeping verification inside a dedicated entrypoint prevents `users-override.test.ts` from executing side effects on import:"
    },
    {
      "text": "**File:** `src/class-based/users-api.verify.ts`",
      "code": {
        "id": "class-based-development-code-5",
        "language": "typescript",
        "filename": "src/class-based/users-api.verify.ts",
        "content": "import assert from \"node:assert/strict\";\nimport { IncomingMessage } from \"node:http\";\nimport { Socket } from \"node:net\";\nimport { Readable } from \"node:stream\";\nimport type { NodeHttpRequest } from \"@rovixjs-internal/node\";\nimport { buildClassUsersApp } from \"./users-api.js\";\n\nfunction mockRequest(method: string, url: string, json?: unknown): NodeHttpRequest {\n  const text = json !== undefined ? JSON.stringify(json) : \"\";\n  return {\n    body: Readable.from(text ? [Buffer.from(text)] : []),\n    headers: json !== undefined ? { \"content-type\": \"application/json\" } : {},\n    method,\n    raw: new IncomingMessage(new Socket()),\n    signal: new AbortController().signal,\n    url,\n  };\n}\n\nconst app = buildClassUsersApp();\nawait app.initialize();\ntry {\n  const created = await app.handle(\n    mockRequest(\"POST\", \"/api/users\", { email: \"grace@rovixjs.dev\", name: \"Grace\", role: \"admin\" }),\n  );\n  assert.equal(created.statusCode, 201);\n  const createdBody = JSON.parse(String(created.body)) as { readonly data: { readonly id: string } };\n\n  const list = await app.handle(mockRequest(\"GET\", \"/api/users\"));\n  assert.equal(list.statusCode, 200);\n\n  const duplicate = await app.handle(\n    mockRequest(\"POST\", \"/api/users\", { email: \"grace@rovixjs.dev\", name: \"Grace\", role: \"admin\" }),\n  );\n  assert.equal(duplicate.statusCode, 409);\n\n  // Strict PATCH validation rejects invalid roles and non-string fields (400)\n  const badRole = await app.handle(\n    mockRequest(\"PATCH\", `/api/users/${createdBody.data.id}`, { role: \"superadmin\" }),\n  );\n  assert.equal(badRole.statusCode, 400);\n\n  const badEmail = await app.handle(\n    mockRequest(\"PATCH\", `/api/users/${createdBody.data.id}`, { email: 123 }),\n  );\n  assert.equal(badEmail.statusCode, 400);\n\n  // Updating email to another user's email returns 409 Conflict\n  await app.handle(\n    mockRequest(\"POST\", \"/api/users\", { email: \"katherine@rovixjs.dev\", name: \"Katherine\", role: \"member\" }),\n  );\n  const conflictPatch = await app.handle(\n    mockRequest(\"PATCH\", `/api/users/${createdBody.data.id}`, { email: \"katherine@rovixjs.dev\" }),\n  );\n  assert.equal(conflictPatch.statusCode, 409);\n} finally {\n  await app.shutdown();\n}",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "title": "6. Testing Class-Based Components & DI Overrides",
      "text": "Because every dependency enters through `constructor(...)`, you can swap internal providers such as `USER_REPOSITORY_TOKEN` globally using `overrides` without touching production code:"
    },
    {
      "text": "**File:** `src/class-based/users-override.test.ts`",
      "code": {
        "id": "class-based-development-code-6",
        "language": "typescript",
        "filename": "src/class-based/users-override.test.ts",
        "content": "import assert from \"node:assert/strict\";\nimport { IncomingMessage } from \"node:http\";\nimport { Socket } from \"node:net\";\nimport { Readable } from \"node:stream\";\nimport { createNodeHttpApplication, type NodeHttpRequest } from \"@rovixjs-internal/node\";\nimport { USER_REPOSITORY_TOKEN, usersClassFeature, usersControllerDef } from \"./users-api.js\";\n\nconst stubRequest: NodeHttpRequest = {\n  body: Readable.from([]),\n  headers: {},\n  method: \"GET\",\n  raw: new IncomingMessage(new Socket()),\n  signal: new AbortController().signal,\n  url: \"/api/users\",\n};\n\n// Full integration test swapping repository via DI override\nconst appWithStub = createNodeHttpApplication({\n  features: [usersClassFeature],\n  http: { port: 0 },\n  overrides: [\n    {\n      action: \"replace\",\n      token: USER_REPOSITORY_TOKEN,\n      useValue: {\n        list: async () => [],\n        findById: async () => undefined,\n        create: async () => { throw new Error(\"stub\"); },\n        update: async () => { throw new Error(\"stub\"); },\n        remove: async () => {},\n      },\n    },\n  ],\n});\nappWithStub.controller(usersControllerDef);\n\nawait appWithStub.initialize();\ntry {\n  const res = await appWithStub.handle(stubRequest);\n  assert.equal(res.statusCode, 200);\n  assert.deepEqual(JSON.parse(String(res.body)), { data: [], count: 0 });\n} finally {\n  await appWithStub.shutdown();\n}",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "text": "Notice `new UsersController(...)` itself also stays directly unit-testable if you pass a stub `UsersService` directly to `new UsersController(stubService)`!"
    },
    {
      "title": "7. Best Practices & Limitations of Class-Based Style"
    },
    {
      "title": "Strengths",
      "headingLevel": 3,
      "list": [
        "Familiar MVC / service-repository hierarchy (`Controller -> Service -> Repository`) for medium-to-large backend teams.",
        "Container automatically instantiates controllers registered via `app.controller(...)` or `feature.routes.controller` and resolves `static readonly inject`.",
        "Easy interface abstraction (`USER_REPOSITORY_TOKEN`) paired with `overrides` for testing."
      ]
    },
    {
      "title": "Limitations to Watch",
      "headingLevel": 3,
      "list": [
        "**`static readonly inject` Discipline**: Omitting `static readonly inject` on a class with constructor parameters causes `ProviderMetadataError` at container startup.",
        "**strict `erasableSyntaxOnly` Rules**: Avoid `constructor(private readonly x: T)` shorthand; declare explicit class fields and assign them in the constructor.",
        "**Router Type Adaptation**: When passing a controller class with a typed constructor into `defineController`, cast `MyController as unknown as ClassConstructor` (the `@rovixjs-internal/router` constructor signature uses `...args: readonly unknown[]`)."
      ],
      "listOrdered": true
    },
    {
      "title": "Next Steps",
      "list": [
        "Compare both tracks side-by-side in [Choosing Between Functional & Class Styles](/docs/choosing-styles).",
        "Explore real PostgreSQL, MySQL, SQLite, and MongoDB adapters in [Database Integration](/docs/database-integration)."
      ]
    }
  ]
};

export default doc;
