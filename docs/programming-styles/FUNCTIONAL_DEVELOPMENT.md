# Functional Development (Track A)

**Section:** 05 — Programming Styles
**Learning Track:** Functional Architecture (Zero Classes Required)
**Verified Packages:** `@rovixjs-internal/core`, `@rovixjs-internal/http`, `@rovixjs-internal/router`, `@rovixjs-internal/node`, `@rovixjs-internal/validation`

RovixJS treats **functional programming** as a first-class architectural paradigm, not a stripped-down demo mode. Every framework primitive—tokens, factories, feature boundaries, route handlers, middleware, guards, validators, repository functions, and tests—works naturally with plain functions, immutable closures, and explicit TypeScript types.

> [!NOTE]
> **Prerequisites & How to Run This Track**
> 1. Scaffold a workspace (or minimal sandbox) configured with `"type": "module"` in `package.json` and `"module": "NodeNext"`, `"strict": true`, `"rootDir": "./"`, `"outDir": "./dist"` in `tsconfig.json` (plus optional `"erasableSyntaxOnly": true` for native Node.js type stripping; see [Installation](../getting-started/INSTALLATION.md)).
> 2. Place files in `src/functional/` and run TypeScript compilation + Node execution:
>    ```bash
>    npx tsc --noEmit && npx tsc && node dist/src/functional/users-api.verify.js
>    node dist/src/functional/users-api.test.js
>    ```
>    *(If your custom `tsconfig.json` sets `"rootDir": "./src"`, run `node dist/functional/...` instead.)* Or run `.ts` files directly in development with `tsx`: `npx tsx src/functional/users-api.verify.ts`.

---

## 1. Functional Philosophy in RovixJS

Functional RovixJS applications avoid class hierarchies, mutable `this` state, and reflection metadata in favor of:

- **Pure Factories**: Services and repositories are plain functions returning frozen plain objects (`Object.freeze({ ... })`).
- **Closure-Captured Dependencies**: Instead of constructor injection, functions receive dependencies as parameters or resolve exported tokens once during `feature` / provider wiring.
- **Immutable HTTP Contexts**: Request handlers receive a single frozen `RouteContext` argument and return immutable `HttpResponse` objects (`ctx.json(...)`, `ctx.empty(...)`).
- **Explicit Side-Effect Boundaries**: State lives inside explicit scoped stores or database connections managed by `defineProvider` + `dispose`.

---

## 2. Functional Feature Definitions & Dependency Access

In a functional codebase, `createToken<T>` + `defineProvider` (`factory` + `inject`) + `defineFeature` compose dependency graphs cleanly without writing a single `class`:

**File:** `src/functional/feature-basics.ts`

```ts
import {
  createToken,
  defineFeature,
  defineProvider,
  type ProviderDefinition,
} from "@rovixjs-internal/core";

export interface ClockService {
  nowIso(): string;
}

export const CLOCK_TOKEN = createToken<ClockService>("ClockService");

export function createClockService(): ClockService {
  return Object.freeze({
    nowIso: () => new Date().toISOString(),
  });
}

export const clockFeature = defineFeature({
  name: "clock",
  providers: [
    defineProvider<unknown>({
      provide: CLOCK_TOKEN,
      factory: () => createClockService(),
      scope: "singleton",
    }) as ProviderDefinition,
  ],
  exports: [CLOCK_TOKEN],
});
```

Consuming features depend on `clockFeature` via `dependencies: [clockFeature]` and resolve `CLOCK_TOKEN` through `inject: [CLOCK_TOKEN]` in downstream factories or via `app.container?.get(CLOCK_TOKEN)`.

> [!NOTE]
> **Why `defineProvider<unknown>(...) as ProviderDefinition`?**
> Under TypeScript `"strictFunctionTypes": true`, `ProviderDefinition<T>` is contravariant in its optional lifecycle hooks (`initialize?(instance: T)` and `dispose?(instance: T)`), so `ProviderDefinition<ClockService>` cannot be widened directly into `ProviderDefinition<unknown>[]`. Calling `defineProvider<unknown>(...) as ProviderDefinition` keeps factory type safety while letting heterogeneous providers share one array.

---

## 3. Functional Route Handlers & Feature Context

You can organize functional HTTP endpoints in two ways:

1. **Direct Route Registration Helpers (`registerUserRoutes(app)` / `app.group`)** — Recommended when handlers want direct access to `ctx.readJson()`, `ctx.getQuery()`, `ctx.state`, `ctx.logger`, and `ctx.container` on `DefaultHandlerContext`.
2. **Feature `context` + Object-Form `feature.routes`** — Convenient for scoping dependencies directly onto route handlers cleanly without extra wiring.

> [!WARNING]
> **Critical Runtime Rule for `feature.context` Handlers**
> When a feature defines `context(container)` AND declares object-form `routes`, RovixJS wraps `RouteContext` with `Object.create(baseContext)`. Because internal `DefaultHandlerContext` stores `#body`, `#query`, `#state`, and `#extra` in JavaScript private `#fields`, calling `ctx.readJson()` or `ctx.getQuery()` inside a `feature.context` route throws a private-field `TypeError`.
> **Always use `readJsonBody(ctx.request)`** (from `@rovixjs-internal/http`) and `new URL(ctx.request.url, "http://localhost").searchParams` inside `feature.context` routes, OR register your functional route helpers with `app.get/post(...)` directly where full `DefaultHandlerContext` methods work natively.

Here is the safe `feature.context` pattern:

**File:** `src/functional/context-routes.ts`

```ts
import {
  createToken,
  defineFeature,
  defineProvider,
  type FeatureHandlerContext,
  type ProviderDefinition,
} from "@rovixjs-internal/core";
import { readJsonBody, type NodeHttpRequest, type RouteContext } from "@rovixjs-internal/node";

interface GreetingContext {
  readonly prefix: string;
}

const PREFIX_TOKEN = createToken<string>("GreetingPrefix");

export const greetingFeature = defineFeature<GreetingContext>({
  name: "greeting",
  providers: [
    defineProvider<unknown>({ provide: PREFIX_TOKEN, useValue: "Hello" }) as ProviderDefinition,
  ],
  context(container): GreetingContext {
    return { prefix: container.get(PREFIX_TOKEN) };
  },
  routes: {
    prefix: "/api/greeting",
    routes: {
      "POST /": async (
        ctx: FeatureHandlerContext<GreetingContext, RouteContext<NodeHttpRequest>>,
      ) => {
        const body = await readJsonBody<{ readonly name?: string }>(ctx.request);
        return ctx.json({ greeting: `${ctx.context.prefix}, ${body.name ?? "World"}!` });
      },
    },
  },
});
```

Remember that `feature.context(container)` executes **once at application startup**, so it must only resolve `"singleton"` (or root `"transient"`) tokens—never `"request"`-scoped tokens.

---

## 4. Functional Middleware, Guards, and Validators

In RovixJS, **middleware** (`HttpMiddleware<RouteContext>`), **guards**, and **validators** are all composable functions:

### Functional Middleware

```ts
import type { HttpMiddleware } from "@rovixjs-internal/http";
import type { RouteContext } from "@rovixjs-internal/router";

export function createTimingMiddleware(): HttpMiddleware<RouteContext> {
  return async (ctx, next) => {
    const start = performance.now();
    const response = await next();
    const durationMs = (performance.now() - start).toFixed(2);
    return Object.freeze({
      ...response,
      headers: Object.freeze({
        ...(response.headers ?? {}),
        "x-response-time-ms": durationMs,
      }),
    });
  };
}
```

### Functional Guard

```ts
import { ForbiddenError, UnauthorizedError, type HttpMiddleware } from "@rovixjs-internal/http";
import type { RouteContext } from "@rovixjs-internal/router";

export function requireRole(expectedRole: "admin" | "member"): HttpMiddleware<RouteContext> {
  return async (ctx, next) => {
    const token = ctx.getHeader("authorization");
    if (!token || !token.startsWith("Bearer ")) {
      throw new UnauthorizedError("Missing Bearer token.");
    }
    const roleHeader = ctx.getHeader("x-user-role");
    if (roleHeader !== expectedRole && roleHeader !== "admin") {
      throw new ForbiddenError(`Requires role '${expectedRole}'.`);
    }
    return next();
  };
}
```

### Functional Validator

Functions taking `(value: unknown) => Output` (or objects implementing `ValidationSchema` or Standard Schema v1) plug directly into `validateRequest` or `createValidationMiddleware`:

```ts
import { ValidationError, validateRequest } from "@rovixjs-internal/validation";

export interface CreateTaskInput {
  readonly title: string;
}

export function parseCreateTaskInput(raw: unknown): CreateTaskInput {
  if (typeof raw !== "object" || raw === null || !("title" in raw)) {
    throw new ValidationError([{ message: "Expected an object with 'title'.", path: ["title"] }]);
  }
  const title = (raw as { readonly title: unknown }).title;
  if (typeof title !== "string" || title.trim().length < 2) {
    throw new ValidationError([{ message: "Title must be at least 2 characters.", path: ["title"] }]);
  }
  return { title: title.trim() };
}
```

When calling `validateRequest(raw, parseCreateTaskInput)` inside a handler or `createValidationMiddleware({ body: parseCreateTaskInput })`, `compileValidator` converts thrown `ValidationError` instances or plain `Error` objects into structured validation issues.

---

## 5. Functional Database Integration & Repository Functions

Instead of stateful classes, pass your Drizzle/Prisma/Mongoose client (or `DatabaseConnection`) into a factory returning pure data functions:

**File:** `src/functional/user-repository-pattern.ts`

```ts
import { ConflictError, NotFoundError } from "@rovixjs-internal/http";

export interface UserEntity {
  readonly id: string;
  readonly email: string;
  readonly name: string;
  readonly role: "admin" | "member";
  readonly createdAt: string;
}

export interface NewUserData {
  readonly email: string;
  readonly name: string;
  readonly role: "admin" | "member";
}

export interface PatchUserData {
  readonly email?: string | undefined;
  readonly name?: string | undefined;
  readonly role?: "admin" | "member" | undefined;
}

export interface UserRepository {
  list(): Promise<readonly UserEntity[]>;
  findById(id: string): Promise<UserEntity | undefined>;
  create(data: NewUserData): Promise<UserEntity>;
  update(id: string, patch: PatchUserData): Promise<UserEntity>;
  remove(id: string): Promise<void>;
}

// Adapter-agnostic factory — swap store parameter with Drizzle/Prisma/Mongoose client
export function createUserRepository(initialSeed: readonly UserEntity[] = []): UserRepository {
  const rows = new Map<string, UserEntity>(initialSeed.map((u) => [u.id, u]));
  let seq = initialSeed.length + 1;

  return Object.freeze({
    async list() {
      return [...rows.values()];
    },
    async findById(id: string) {
      return rows.get(id);
    },
    async create(data: NewUserData) {
      for (const existing of rows.values()) {
        if (existing.email === data.email) {
          throw new ConflictError(`Email '${data.email}' already exists.`);
        }
      }
      const user: UserEntity = Object.freeze({
        id: `usr_${String(seq++)}`,
        email: data.email,
        name: data.name,
        role: data.role,
        createdAt: new Date().toISOString(),
      });
      rows.set(user.id, user);
      return user;
    },
    async update(id: string, patch: PatchUserData) {
      const existing = rows.get(id);
      if (!existing) {
        throw new NotFoundError(`User '${id}' not found.`);
      }
      if (patch.email !== undefined) {
        for (const [otherId, row] of rows.entries()) {
          if (otherId !== id && row.email === patch.email) {
            throw new ConflictError(`Email '${patch.email}' already exists.`);
          }
        }
      }
      const updated: UserEntity = Object.freeze({
        ...existing,
        ...(patch.email !== undefined ? { email: patch.email } : {}),
        ...(patch.name !== undefined ? { name: patch.name } : {}),
        ...(patch.role !== undefined ? { role: patch.role } : {}),
      });
      rows.set(id, updated);
      return updated;
    },
    async remove(id: string) {
      if (!rows.delete(id)) {
        throw new NotFoundError(`User '${id}' not found.`);
      }
    },
  });
}
```

---

## 6. Complete Runnable Example: Functional Users API

Below is the complete **Users CRUD API** built in pure Functional style—covering:
- Repository + Service factories wired cleanly via `createToken` + `defineProvider` + `defineFeature`
- Typed request validation (`createUserValidator`, `updateUserValidator`)
- Full CRUD routes (`GET /api/users`, `GET /api/users/:id`, `POST /api/users`, `PATCH /api/users/:id`, `DELETE /api/users/:id`)
- RFC 7807 error handling (`400` ValidationError, `404` NotFoundError, `409` ConflictError)
- Automated end-to-end verification using `app.handle(req)`

**File:** `src/functional/users-api.ts`

```ts
import {
  createToken,
  defineFeature,
  defineProvider,
  type ProviderDefinition,
} from "@rovixjs-internal/core";
import { NotFoundError, createHttpErrorHandler } from "@rovixjs-internal/http";
import { createNodeHttpApplication } from "@rovixjs-internal/node";
import { ValidationError, validateRequest } from "@rovixjs-internal/validation";
import {
  createUserRepository,
  type NewUserData,
  type PatchUserData,
  type UserEntity,
  type UserRepository,
} from "./user-repository-pattern.js";

export interface UsersService {
  listUsers(): Promise<readonly UserEntity[]>;
  getUser(id: string): Promise<UserEntity>;
  createUser(input: NewUserData): Promise<UserEntity>;
  updateUser(id: string, patch: PatchUserData): Promise<UserEntity>;
  deleteUser(id: string): Promise<void>;
}

export const USER_REPOSITORY_TOKEN = createToken<UserRepository>("FunctionalUserRepository");
export const USERS_SERVICE_TOKEN = createToken<UsersService>("FunctionalUsersService");

export function createUsersService(repo: UserRepository): UsersService {
  const service: UsersService = Object.freeze({
    listUsers: () => repo.list(),
    async getUser(id: string) {
      const user = await repo.findById(id);
      if (!user) {
        throw new NotFoundError(`User '${id}' does not exist.`);
      }
      return user;
    },
    createUser: (input: NewUserData) => repo.create(input),
    updateUser: (id: string, patch: PatchUserData) => repo.update(id, patch),
    deleteUser: (id: string) => repo.remove(id),
  });
  return service;
}

function validateCreateUser(raw: unknown): NewUserData {
  if (typeof raw !== "object" || raw === null) {
    throw new ValidationError([{ message: "Body must be a JSON object." }]);
  }
  const body = raw as Record<string, unknown>;
  const email = typeof body["email"] === "string" ? body["email"].trim().toLowerCase() : "";
  const name = typeof body["name"] === "string" ? body["name"].trim() : "";
  const role = body["role"] === "admin" ? "admin" : body["role"] === "member" ? "member" : undefined;
  const issues: { message: string; path: readonly string[] }[] = [];

  if (!email.includes("@")) issues.push({ message: "Valid email is required.", path: ["email"] });
  if (name.length < 2) issues.push({ message: "Name must be at least 2 characters.", path: ["name"] });
  if (!role) issues.push({ message: "Role must be 'admin' or 'member'.", path: ["role"] });

  if (issues.length > 0) throw new ValidationError(issues);
  return { email, name, role: role as "admin" | "member" };
}

function validatePatchUser(raw: unknown): PatchUserData {
  if (typeof raw !== "object" || raw === null) {
    throw new ValidationError([{ message: "Body must be a JSON object." }]);
  }
  const body = raw as Record<string, unknown>;
  const issues: { message: string; path: readonly string[] }[] = [];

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

  if (issues.length > 0) throw new ValidationError(issues);
  return { email, name, role };
}

export const usersFunctionalFeature = defineFeature({
  name: "users-functional",
  providers: [
    defineProvider<unknown>({
      provide: USER_REPOSITORY_TOKEN,
      factory: () => createUserRepository(),
      scope: "singleton",
    }) as ProviderDefinition,
    defineProvider<unknown>({
      provide: USERS_SERVICE_TOKEN,
      inject: [USER_REPOSITORY_TOKEN],
      factory: (repo) => createUsersService(repo as UserRepository),
      scope: "singleton",
    }) as ProviderDefinition,
  ],
  exports: [USERS_SERVICE_TOKEN],
});

export function buildFunctionalUsersApp() {
  const errorHandler = createHttpErrorHandler({ environment: "test" });
  const app = createNodeHttpApplication({
    features: [usersFunctionalFeature],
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

  app.group("/api/users", (routes) => {
    const getService = () => app.container!.get(USERS_SERVICE_TOKEN);

    routes.get("/", async (ctx) => {
      const users = await getService().listUsers();
      return ctx.json({ data: users, count: users.length });
    });

    routes.get("/:id", async (ctx) => {
      const user = await getService().getUser(ctx.getParam("id") ?? "");
      return ctx.json({ data: user });
    });

    routes.post("/", async (ctx) => {
      const payload = await ctx.readJson();
      const input = await validateRequest(payload, validateCreateUser);
      const created = await getService().createUser(input);
      return ctx.json({ data: created }, 201);
    });

    routes.patch("/:id", async (ctx) => {
      const payload = await ctx.readJson();
      const patch = await validateRequest(payload, validatePatchUser);
      const updated = await getService().updateUser(ctx.getParam("id") ?? "", patch);
      return ctx.json({ data: updated });
    });

    routes.delete("/:id", async (ctx) => {
      await getService().deleteUser(ctx.getParam("id") ?? "");
      return ctx.empty(204);
    });
  });

  return app;
}
```

Note that `createNodeHttpApplication.initialize()` binds `http.host` / `http.port` (default `127.0.0.1:3000`). Keeping verification inside a dedicated entrypoint with `http: { port: 0 }` keeps `users-api.ts` side-effect-free when imported by unit tests and prevents port collisions:

**File:** `src/functional/users-api.verify.ts`

```ts
import assert from "node:assert/strict";
import { IncomingMessage } from "node:http";
import { Socket } from "node:net";
import { Readable } from "node:stream";
import type { NodeHttpRequest } from "@rovixjs-internal/node";
import { buildFunctionalUsersApp } from "./users-api.js";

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

const app = buildFunctionalUsersApp();
await app.initialize();
try {
  const created = await app.handle(
    mockRequest("POST", "/api/users", { email: "ada@rovixjs.dev", name: "Ada", role: "admin" }),
  );
  assert.equal(created.statusCode, 201);
  const createdBody = JSON.parse(String(created.body)) as { readonly data: { readonly id: string } };

  const list = await app.handle(mockRequest("GET", "/api/users"));
  assert.equal(list.statusCode, 200);

  const duplicate = await app.handle(
    mockRequest("POST", "/api/users", { email: "ada@rovixjs.dev", name: "Ada", role: "admin" }),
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
    mockRequest("POST", "/api/users", { email: "alan@rovixjs.dev", name: "Alan", role: "member" }),
  );
  const conflictPatch = await app.handle(
    mockRequest("PATCH", `/api/users/${createdBody.data.id}`, { email: "alan@rovixjs.dev" }),
  );
  assert.equal(conflictPatch.statusCode, 409);
} finally {
  await app.shutdown();
}
```

---

## 7. Testing Functional Components & Scaling Large Apps

### Unit Testing Pure Factories

Because `createUsersService(mockRepo)` has no framework wrapper or container dependency, you can test domain logic directly in milliseconds:

**File:** `src/functional/users-api.test.ts`

```ts
import assert from "node:assert/strict";
import { createUsersService } from "./users-api.js";
import { createUserRepository } from "./user-repository-pattern.js";

const service = createUsersService(createUserRepository());
const created = await service.createUser({ email: "dev@example.com", name: "Dev", role: "member" });
assert.equal((await service.getUser(created.id)).email, "dev@example.com");
```

### Organizing Large Functional Applications

- Keep each feature folder (`src/features/users/`) split into `users.repository.ts`, `users.service.ts`, `users.validator.ts`, `users.routes.ts`, and `users.feature.ts`.
- Export only public **service tokens** via `exports: [...]` so peer features cannot couple directly to private repository implementations.
- Compose feature route registrars cleanly via `app.group("/api/users", (r) => registerUsersRoutes(r, () => app.container!.get(USERS_SERVICE_TOKEN)))`.

---

## 8. Best Practices & Limitations of Functional Style

### Strengths
- Minimal syntactic noise (`Object.freeze` objects, zero `this` binding bugs, zero `erasableSyntaxOnly` constructor pitfalls).
- Trivial unit testing without instantiating DI containers.
- Clean compatibility with `defineProvider({ factory, inject })` and tree-shakable pure utilities.

### Limitations to Watch
1. **Explicit Container Handoff for Dynamic Route Groups**: Functional route groups inside `app.group(...)` should capture a container getter (`() => app.container!.get(...)`) resolved when handlers run (after `app.initialize()`), rather than resolving services eagerly during route registration.
2. **`feature.context` Caveat**: As noted in Section 3, avoid `ctx.readJson()` inside `feature.context` handlers; use `readJsonBody(ctx.request)` instead.

---

## Next Steps

- Explore [Class-Based Development (Track B)](./CLASS_BASED_DEVELOPMENT.md) to compare the exact same Users API built with controllers, classes, and `static readonly inject`.
- Read [Choosing Between Functional & Class Styles](./CHOOSING_STYLES.md) for architecture recommendations and hybrid patterns.
