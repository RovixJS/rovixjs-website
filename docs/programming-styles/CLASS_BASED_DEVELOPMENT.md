# Class-Based Development (Track B)

**Section:** 05 — Programming Styles
**Learning Track:** Class-Based Architecture (Decorators Not Required)
**Verified Packages:** `@rovixjs-internal/core`, `@rovixjs-internal/http`, `@rovixjs-internal/router`, `@rovixjs-internal/node`, `@rovixjs-internal/validation`

RovixJS provides complete **class-based architecture**—controllers, injectable services, repositories, constructor dependency injection, provider tokens, scopes, and DI overrides—without requiring TypeScript experimental decorators or `reflect-metadata`. Classes remain standard ES/TypeScript constructs compatible with strict mode and `erasableSyntaxOnly: true`.

> [!NOTE]
> **Prerequisites & How to Run This Track**
> 1. Scaffold a workspace (or minimal sandbox) configured with `"type": "module"` in `package.json` and `"module": "NodeNext"`, `"strict": true`, `"rootDir": "./"`, `"outDir": "./dist"` in `tsconfig.json` (plus optional `"erasableSyntaxOnly": true` for native Node.js type stripping; see [Installation](../getting-started/INSTALLATION.md)).
> 2. Place files in `src/class-based/` and compile + run:
>    ```bash
>    npx tsc --noEmit && npx tsc && node dist/src/class-based/users-api.verify.js
>    node dist/src/class-based/users-override.test.js
>    ```
>    *(If your custom `tsconfig.json` sets `"rootDir": "./src"`, run `node dist/class-based/...` instead.)* Or run `.ts` files directly in development with `tsx`: `npx tsx src/class-based/users-api.verify.ts`.

---

## 1. Class-Based Philosophy in RovixJS

Class-based modules appeal to developers who prefer cohesive object encapsulation, explicit method groups (`list`, `getById`, `create`, `update`, `remove`), and automatic constructor dependency wiring:

- **Static Tuple Injection (`static readonly inject`)**: Dependencies are declared as plain TypeScript runtime values (`static readonly inject = [TOKEN_A, TOKEN_B] as const`), visible to IDE tooling and verifiable at container startup.
- **Explicit Fields (`erasableSyntaxOnly` Safe)**: Declare fields explicitly and assign them inside `constructor(...)` instead of using TypeScript constructor parameter properties (`constructor(private readonly x)`).
- **Decoupled HTTP Action Binding (`defineController`)**: Classes never inherit from framework base classes or need `@Get()` decorators; `defineController({ controller, prefix, routes })` maps `"METHOD /path"` entries directly to class methods cleanly.

---

## 2. Constructor Dependency Injection & `static readonly inject`

Every injectable class lists its constructor dependencies in `static readonly inject`:

**File:** `src/class-based/di-basics.ts`

```ts
import {
  createToken,
  defineFeature,
  defineProvider,
  type ProviderDefinition,
} from "@rovixjs-internal/core";

export interface LoggerPort {
  info(message: string): void;
}

export const LOGGER_TOKEN = createToken<LoggerPort>("LoggerPort");

export class ClockRepository {
  nowIso(): string {
    return new Date().toISOString();
  }
}

export class AuditService {
  static readonly inject = [ClockRepository, LOGGER_TOKEN] as const;

  readonly #clock: ClockRepository;
  readonly #logger: LoggerPort;

  constructor(clock: ClockRepository, logger: LoggerPort) {
    this.#clock = clock;
    this.#logger = logger;
  }

  recordEvent(action: string): string {
    const timestamp = this.#clock.nowIso();
    this.#logger.info(`[${timestamp}] ${action}`);
    return timestamp;
  }
}

export const auditFeature = defineFeature({
  name: "audit",
  providers: [
    defineProvider<unknown>({
      provide: LOGGER_TOKEN,
      useValue: { info: (msg: string) => void msg },
    }) as ProviderDefinition,
    ClockRepository,
    AuditService,
  ],
  exports: [AuditService, ClockRepository],
});
```

> [!IMPORTANT]
> **Avoid TypeScript Parameter Properties & Understand `defineProvider<unknown>`**
> - **Explicit Fields (`erasableSyntaxOnly: true`)**: RovixJS compiles packages with `"erasableSyntaxOnly": true` so code works cleanly with native Node.js TypeScript execution and type stripping. Always declare properties (`readonly #repo: ...;` or `private readonly repo: ...;`) explicitly on the class body and assign them in the constructor rather than writing `constructor(private readonly repo: ...)`.
> - **`defineProvider<unknown>(...) as ProviderDefinition`**: Under TypeScript `"strictFunctionTypes": true`, `ProviderDefinition<T>` is contravariant in its optional lifecycle hooks (`initialize?(instance: T)` and `dispose?(instance: T)`), so a typed `ProviderDefinition<LoggerPort>` cannot be placed directly in `ProviderDefinition<unknown>[]`. Calling `defineProvider<unknown>(...) as ProviderDefinition` keeps factory/value type checking intact inside heterogeneous provider arrays.

---

## 3. Tokens, `defineProvider`, Scopes & Feature Encapsulation

When you want interface-driven loose coupling (e.g., swapping a Drizzle repository for an in-memory double in tests):

- **Class as Token**: Register `UserRepository` directly in `providers: [UserRepository]` when concrete inheritance/mocking suffices.
- **Interface + `createToken<IUserRepository>`**: Use `defineProvider({ provide: USER_REPOSITORY_TOKEN, useClass: DrizzleUserRepository, inject: [...] })` when callers depend strictly on an abstraction.
- **Scopes**:
  - `"singleton"` (default): Shared instance initialized once during `app.initialize()` and disposed on `app.shutdown()`.
  - `"transient"`: Fresh class instance allocated per `get()` resolution.
  - `"request"`: Fresh instance shared within a single `container.createRequestScope()`. (Singletons and startup `feature.context` cannot depend directly on `"request"` providers—RovixJS throws `ProviderScopeError` at startup.)

---

## 4. Class Controllers, Middleware & Mounting Rules

Use `defineController` from `@rovixjs-internal/router` to pair a controller class with a path prefix, middleware, and route action map.

> [!WARNING]
> **Controller Mounting & DI Container Visibility**
> `app.group("/api", (routes) => routes.controller(...))` registers nested paths inside a sub-group registry that does **not** forward `application.container`.
> Always mount DI-injected controllers via **top-level `app.controller(def, { prefix })`** OR inside **`feature.routes`** (`defineFeature({ routes: { controller: MyController, prefix, routes } })`), AND include the controller class in **`providers: [..., MyController]`** so the DI container resolves `static readonly inject` automatically instead of invoking `new MyController()` with zero arguments!

**File:** `src/class-based/audit-controller.ts`

```ts
import { type ClassConstructor, defineController } from "@rovixjs-internal/router";
import type { RouteContext } from "@rovixjs-internal/router";
import { AuditService } from "./di-basics.js";

export class HealthAuditController {
  static readonly inject = [AuditService] as const;
  readonly #audit: AuditService;

  constructor(audit: AuditService) {
    this.#audit = audit;
  }

  ping(ctx: RouteContext) {
    const at = this.#audit.recordEvent("health.ping");
    return ctx.json({ ok: true, checkedAt: at });
  }
}

export const healthAuditControllerDef = defineController({
  controller: HealthAuditController as unknown as ClassConstructor,
  prefix: "/audit",
  routes: {
    "GET /ping": "ping",
  },
});
```

> [!NOTE]
> **Why `as unknown as ClassConstructor`?**
> `@rovixjs-internal/router`'s `ClassConstructor<T>` is typed as `new (...args: readonly unknown[]) => T`, whereas concrete controllers declare strongly typed constructor parameters (`constructor(audit: AuditService)`). Asserting `as unknown as ClassConstructor` bridges typed constructors cleanly into `defineController` while `static readonly inject` supplies the runtime arguments from DI.

### Class-Based Middleware, Guards & Validators

Classes encapsulate reusable stateful or configurable policies without decorators:

```ts
import { ForbiddenError, type HttpMiddleware } from "@rovixjs-internal/http";
import type { RouteContext } from "@rovixjs-internal/router";

// Class-based Guard
export class RoleGuard {
  readonly #requiredRole: string;

  constructor(requiredRole: string) {
    this.#requiredRole = requiredRole;
  }

  asMiddleware(): HttpMiddleware<RouteContext> {
    return async (ctx, next) => {
      if (ctx.getHeader("x-user-role") !== this.#requiredRole) {
        throw new ForbiddenError(`Role '${this.#requiredRole}' required.`);
      }
      return next();
    };
  }
}

// Class-based ValidationSchema (implements @rovixjs-internal/validation ValidationSchema<T>)
export class NonEmptyEmailValidator {
  validate(raw: unknown) {
    if (typeof raw === "object" && raw !== null && "email" in raw) {
      const email = String((raw as { email: unknown }).email).trim().toLowerCase();
      if (email.includes("@")) {
        return { success: true as const, data: { email } };
      }
    }
    return {
      success: false as const,
      issues: [{ message: "Valid email is required.", path: ["email"] }],
    };
  }
}

// Class-based Middleware wrapper
export class RequestCorrelationMiddleware {
  readonly #headerName: string;

  constructor(headerName = "x-correlation-id") {
    this.#headerName = headerName;
  }

  handler(): HttpMiddleware<RouteContext> {
    return async (ctx, next) => {
      const incoming = ctx.getHeader(this.#headerName) ?? crypto.randomUUID();
      ctx.state["correlationId"] = incoming;
      const response = await next();
      return Object.freeze({
        ...response,
        headers: Object.freeze({
          ...(response.headers ?? {}),
          [this.#headerName]: incoming,
        }),
      });
    };
  }
}
```

Notice how `NonEmptyEmailValidator` implements `{ validate(value) => ValidationResult }` cleanly, plugging straight into `validateRequest(payload, new NonEmptyEmailValidator())` or `createValidationMiddleware({ body: new NonEmptyEmailValidator() })`.

---

## 5. Complete Runnable Example: Class-Based Users API

Compare this directly line-for-line against the [Functional Development (Track A)](./FUNCTIONAL_DEVELOPMENT.md) Users API:
- Repository class (`UserRepository`) + Service class (`UsersService`) + Controller class (`UsersController`)
- Interface token + `defineProvider` + `defineFeature` + `static readonly inject`
- Class-based validator (`CreateUserValidator`, `PatchUserValidator`) implementing `ValidationSchema`
- Class controller mounted cleanly with `app.controller(...)` (top-level DI container guaranteed)
- Identical CRUD surface (`GET /api/users`, `GET /api/users/:id`, `POST /api/users`, `PATCH /api/users/:id`, `DELETE /api/users/:id`) and verified via `app.handle(req)`

**File:** `src/class-based/users-api.ts`

```ts
import {
  createToken,
  defineFeature,
  defineProvider,
  type ProviderDefinition,
} from "@rovixjs-internal/core";
import {
  ConflictError,
  NotFoundError,
  createHttpErrorHandler,
} from "@rovixjs-internal/http";
import { createNodeHttpApplication } from "@rovixjs-internal/node";
import {
  defineController,
  type ClassConstructor,
  type RouteContext,
} from "@rovixjs-internal/router";
import {
  validateRequest,
  type ValidationIssue,
  type ValidationResult,
  type ValidationSchema,
} from "@rovixjs-internal/validation";

export interface UserEntity {
  readonly id: string;
  readonly email: string;
  readonly name: string;
  readonly role: "admin" | "member";
  readonly createdAt: string;
}

export interface CreateUserDto {
  readonly email: string;
  readonly name: string;
  readonly role: "admin" | "member";
}

export interface UpdateUserDto {
  readonly email?: string | undefined;
  readonly name?: string | undefined;
  readonly role?: "admin" | "member" | undefined;
}

export interface IUserRepository {
  list(): Promise<readonly UserEntity[]>;
  findById(id: string): Promise<UserEntity | undefined>;
  create(data: CreateUserDto): Promise<UserEntity>;
  update(id: string, patch: UpdateUserDto): Promise<UserEntity>;
  remove(id: string): Promise<void>;
}

export const USER_REPOSITORY_TOKEN = createToken<IUserRepository>("ClassUserRepository");
export const USERS_SERVICE_TOKEN = createToken<UsersService>("ClassUsersService");

export class InMemoryUserRepository implements IUserRepository {
  readonly #rows = new Map<string, UserEntity>();
  #seq = 1;

  async list(): Promise<readonly UserEntity[]> {
    return [...this.#rows.values()];
  }

  async findById(id: string): Promise<UserEntity | undefined> {
    return this.#rows.get(id);
  }

  async create(data: CreateUserDto): Promise<UserEntity> {
    for (const existing of this.#rows.values()) {
      if (existing.email === data.email) {
        throw new ConflictError(`Email '${data.email}' already exists.`);
      }
    }
    const created: UserEntity = Object.freeze({
      id: `usr_${String(this.#seq++)}`,
      email: data.email,
      name: data.name,
      role: data.role,
      createdAt: new Date().toISOString(),
    });
    this.#rows.set(created.id, created);
    return created;
  }

  async update(id: string, patch: UpdateUserDto): Promise<UserEntity> {
    const current = this.#rows.get(id);
    if (!current) {
      throw new NotFoundError(`User '${id}' not found.`);
    }
    if (patch.email !== undefined) {
      for (const [otherId, row] of this.#rows.entries()) {
        if (otherId !== id && row.email === patch.email) {
          throw new ConflictError(`Email '${patch.email}' already exists.`);
        }
      }
    }
    const updated: UserEntity = Object.freeze({
      ...current,
      ...(patch.email !== undefined ? { email: patch.email } : {}),
      ...(patch.name !== undefined ? { name: patch.name } : {}),
      ...(patch.role !== undefined ? { role: patch.role } : {}),
    });
    this.#rows.set(id, updated);
    return updated;
  }

  async remove(id: string): Promise<void> {
    if (!this.#rows.delete(id)) {
      throw new NotFoundError(`User '${id}' not found.`);
    }
  }
}

export class UsersService {
  static readonly inject = [USER_REPOSITORY_TOKEN] as const;
  readonly #repo: IUserRepository;

  constructor(repo: IUserRepository) {
    this.#repo = repo;
  }

  listUsers(): Promise<readonly UserEntity[]> {
    return this.#repo.list();
  }

  async getUser(id: string): Promise<UserEntity> {
    const user = await this.#repo.findById(id);
    if (!user) {
      throw new NotFoundError(`User '${id}' does not exist.`);
    }
    return user;
  }

  createUser(input: CreateUserDto): Promise<UserEntity> {
    return this.#repo.create(input);
  }

  updateUser(id: string, patch: UpdateUserDto): Promise<UserEntity> {
    return this.#repo.update(id, patch);
  }

  deleteUser(id: string): Promise<void> {
    return this.#repo.remove(id);
  }
}

export class CreateUserValidator implements ValidationSchema<unknown, CreateUserDto> {
  validate(raw: unknown): ValidationResult<CreateUserDto> {
    if (typeof raw !== "object" || raw === null) {
      return { success: false, issues: [{ message: "Body must be a JSON object." }] };
    }
    const body = raw as Record<string, unknown>;
    const email = typeof body["email"] === "string" ? body["email"].trim().toLowerCase() : "";
    const name = typeof body["name"] === "string" ? body["name"].trim() : "";
    const role = body["role"] === "admin" || body["role"] === "member" ? body["role"] : undefined;
    const issues: ValidationIssue[] = [];

    if (!email.includes("@")) issues.push({ message: "Valid email is required.", path: ["email"] });
    if (name.length < 2) issues.push({ message: "Name must be at least 2 characters.", path: ["name"] });
    if (!role) issues.push({ message: "Role must be 'admin' or 'member'.", path: ["role"] });

    if (issues.length > 0) return { success: false, issues };
    return { success: true, data: { email, name, role: role as "admin" | "member" } };
  }
}

export class PatchUserValidator implements ValidationSchema<unknown, UpdateUserDto> {
  validate(raw: unknown): ValidationResult<UpdateUserDto> {
    if (typeof raw !== "object" || raw === null) {
      return { success: false, issues: [{ message: "Body must be a JSON object." }] };
    }
    const body = raw as Record<string, unknown>;
    const issues: ValidationIssue[] = [];

    let email: string | undefined;
    if (body["email"] !== undefined) {
      if (typeof body["email"] !== "string") {
        issues.push({ message: "Email must be a string.", path: ["email"] });
      } else {
        email = body["email"].trim().toLowerCase();
        if (!email.includes("@")) {
          issues.push({ message: "Invalid email format.", path: ["email"] });
        }
      }
    }

    let name: string | undefined;
    if (body["name"] !== undefined) {
      if (typeof body["name"] !== "string") {
        issues.push({ message: "Name must be a string.", path: ["name"] });
      } else {
        name = body["name"].trim();
        if (name.length < 2) {
          issues.push({ message: "Name must be at least 2 characters.", path: ["name"] });
        }
      }
    }

    let role: "admin" | "member" | undefined;
    if (body["role"] !== undefined) {
      if (body["role"] === "admin" || body["role"] === "member") {
        role = body["role"];
      } else {
        issues.push({ message: "Role must be 'admin' or 'member'.", path: ["role"] });
      }
    }

    if (issues.length > 0) return { success: false, issues };
    return { success: true, data: { email, name, role } };
  }
}

export class UsersController {
  static readonly inject = [USERS_SERVICE_TOKEN] as const;
  readonly #service: UsersService;
  readonly #createValidator = new CreateUserValidator();
  readonly #patchValidator = new PatchUserValidator();

  constructor(service: UsersService) {
    this.#service = service;
  }

  async list(ctx: RouteContext) {
    const users = await this.#service.listUsers();
    return ctx.json({ data: users, count: users.length });
  }

  async getOne(ctx: RouteContext) {
    const user = await this.#service.getUser(ctx.getParam("id") ?? "");
    return ctx.json({ data: user });
  }

  async create(ctx: RouteContext) {
    const payload = await ctx.readJson();
    const input = await validateRequest(payload, this.#createValidator);
    const created = await this.#service.createUser(input);
    return ctx.json({ data: created }, 201);
  }

  async patch(ctx: RouteContext) {
    const payload = await ctx.readJson();
    const dto = await validateRequest(payload, this.#patchValidator);
    const updated = await this.#service.updateUser(ctx.getParam("id") ?? "", dto);
    return ctx.json({ data: updated });
  }

  async remove(ctx: RouteContext) {
    await this.#service.deleteUser(ctx.getParam("id") ?? "");
    return ctx.empty(204);
  }
}

export const usersControllerDef = defineController({
  controller: UsersController as unknown as ClassConstructor,
  prefix: "/api/users",
  routes: {
    "GET /": "list",
    "GET /:id": "getOne",
    "POST /": "create",
    "PATCH /:id": "patch",
    "DELETE /:id": "remove",
  },
});

export const usersClassFeature = defineFeature({
  name: "users-class",
  providers: [
    defineProvider<unknown>({
      provide: USER_REPOSITORY_TOKEN,
      useClass: InMemoryUserRepository,
      scope: "singleton",
    }) as ProviderDefinition,
    defineProvider<unknown>({
      provide: USERS_SERVICE_TOKEN,
      useClass: UsersService,
      inject: [USER_REPOSITORY_TOKEN],
      scope: "singleton",
    }) as ProviderDefinition,
    // Register controller class so container.get(UsersController) injects UsersService via static readonly inject
    UsersController,
  ],
  exports: [USERS_SERVICE_TOKEN],
});

export function buildClassUsersApp() {
  const errorHandler = createHttpErrorHandler({ environment: "test" });
  const app = createNodeHttpApplication({
    features: [usersClassFeature],
    // Bind an ephemeral OS port (port: 0) during initialization so tests never collide on default port 3000.
    // For truly zero TCP sockets, use Core createApplication() + createRouter() directly.
    http: { port: 0, handleRequestError: errorHandler },
  });

  // Ensure RFC 7807 error formatting runs inside direct app.handle(req) calls as well as TCP requests
  app.use(async (ctx, next) => {
    try {
      return await next();
    } catch (error) {
      return errorHandler(error, ctx.request);
    }
  });
  app.controller(usersControllerDef);
  return app;
}
```

Keeping verification inside a dedicated entrypoint prevents `users-override.test.ts` from executing side effects on import:

**File:** `src/class-based/users-api.verify.ts`

```ts
import assert from "node:assert/strict";
import { IncomingMessage } from "node:http";
import { Socket } from "node:net";
import { Readable } from "node:stream";
import type { NodeHttpRequest } from "@rovixjs-internal/node";
import { buildClassUsersApp } from "./users-api.js";

function mockRequest(method: string, url: string, json?: unknown): NodeHttpRequest {
  const text = json !== undefined ? JSON.stringify(json) : "";
  return {
    body: Readable.from(text ? [Buffer.from(text)] : []),
    headers: json !== undefined ? { "content-type": "application/json" } : {},
    method,
    raw: new IncomingMessage(new Socket()),
    signal: new AbortController().signal,
    url,
  };
}

const app = buildClassUsersApp();
await app.initialize();
try {
  const created = await app.handle(
    mockRequest("POST", "/api/users", { email: "grace@rovixjs.dev", name: "Grace", role: "admin" }),
  );
  assert.equal(created.statusCode, 201);
  const createdBody = JSON.parse(String(created.body)) as { readonly data: { readonly id: string } };

  const list = await app.handle(mockRequest("GET", "/api/users"));
  assert.equal(list.statusCode, 200);

  const duplicate = await app.handle(
    mockRequest("POST", "/api/users", { email: "grace@rovixjs.dev", name: "Grace", role: "admin" }),
  );
  assert.equal(duplicate.statusCode, 409);

  // Strict PATCH validation rejects invalid roles and non-string fields (400)
  const badRole = await app.handle(
    mockRequest("PATCH", `/api/users/${createdBody.data.id}`, { role: "superadmin" }),
  );
  assert.equal(badRole.statusCode, 400);

  const badEmail = await app.handle(
    mockRequest("PATCH", `/api/users/${createdBody.data.id}`, { email: 123 }),
  );
  assert.equal(badEmail.statusCode, 400);

  // Updating email to another user's email returns 409 Conflict
  await app.handle(
    mockRequest("POST", "/api/users", { email: "katherine@rovixjs.dev", name: "Katherine", role: "member" }),
  );
  const conflictPatch = await app.handle(
    mockRequest("PATCH", `/api/users/${createdBody.data.id}`, { email: "katherine@rovixjs.dev" }),
  );
  assert.equal(conflictPatch.statusCode, 409);
} finally {
  await app.shutdown();
}
```

---

## 6. Testing Class-Based Components & DI Overrides

Because every dependency enters through `constructor(...)`, you can swap internal providers such as `USER_REPOSITORY_TOKEN` globally using `overrides` without touching production code:

**File:** `src/class-based/users-override.test.ts`

```ts
import assert from "node:assert/strict";
import { IncomingMessage } from "node:http";
import { Socket } from "node:net";
import { Readable } from "node:stream";
import { createNodeHttpApplication, type NodeHttpRequest } from "@rovixjs-internal/node";
import { USER_REPOSITORY_TOKEN, usersClassFeature, usersControllerDef } from "./users-api.js";

const stubRequest: NodeHttpRequest = {
  body: Readable.from([]),
  headers: {},
  method: "GET",
  raw: new IncomingMessage(new Socket()),
  signal: new AbortController().signal,
  url: "/api/users",
};

// Full integration test swapping repository via DI override
const appWithStub = createNodeHttpApplication({
  features: [usersClassFeature],
  http: { port: 0 },
  overrides: [
    {
      action: "replace",
      token: USER_REPOSITORY_TOKEN,
      useValue: {
        list: async () => [],
        findById: async () => undefined,
        create: async () => { throw new Error("stub"); },
        update: async () => { throw new Error("stub"); },
        remove: async () => {},
      },
    },
  ],
});
appWithStub.controller(usersControllerDef);

await appWithStub.initialize();
try {
  const res = await appWithStub.handle(stubRequest);
  assert.equal(res.statusCode, 200);
  assert.deepEqual(JSON.parse(String(res.body)), { data: [], count: 0 });
} finally {
  await appWithStub.shutdown();
}
```

Notice `new UsersController(...)` itself also stays directly unit-testable if you pass a stub `UsersService` directly to `new UsersController(stubService)`!

---

## 7. Best Practices & Limitations of Class-Based Style

### Strengths
- Familiar MVC / service-repository hierarchy (`Controller -> Service -> Repository`) for medium-to-large backend teams.
- Container automatically instantiates controllers registered via `app.controller(...)` or `feature.routes.controller` and resolves `static readonly inject`.
- Easy interface abstraction (`USER_REPOSITORY_TOKEN`) paired with `overrides` for testing.

### Limitations to Watch
1. **`static readonly inject` Discipline**: Omitting `static readonly inject` on a class with constructor parameters causes `ProviderMetadataError` at container startup.
2. **strict `erasableSyntaxOnly` Rules**: Avoid `constructor(private readonly x: T)` shorthand; declare explicit class fields and assign them in the constructor.
3. **Router Type Adaptation**: When passing a controller class with a typed constructor into `defineController`, cast `MyController as unknown as ClassConstructor` (the `@rovixjs-internal/router` constructor signature uses `...args: readonly unknown[]`).

---

## Next Steps

- Compare both tracks side-by-side in [Choosing Between Functional & Class Styles](./CHOOSING_STYLES.md).
- Explore real PostgreSQL, MySQL, SQLite, and MongoDB adapters in [Database Integration](../database/DATABASE_INTEGRATION.md).
