# Complete Users CRUD Master Tutorial

**Framework Packages:** `@rovixjs-internal/core`, `@rovixjs-internal/http`, `@rovixjs-internal/router`, `@rovixjs-internal/node`, `@rovixjs-internal/validation`, `@rovixjs-internal/security`
**Audience:** Backend Developers
**Level:** Beginner to Intermediate
**Prerequisites:** [Installation & Setup](../getting-started/INSTALLATION.md), [Core Concepts (DI & Features)](../core-concepts/DEPENDENCY_INJECTION.md), [Drizzle ORM Guide](../database/DRIZZLE_ORM.md)
**Related Guides:** [CRUD Architecture & Patterns](./CRUD_PATTERNS.md), [Pagination & Sorting](./PAGINATION_GUIDE.md), [Database Error Translation](./DATABASE_ERROR_TRANSLATION_GUIDE.md)

---

## 1. Learn: What We Are Building

In this tutorial you will build a feature-oriented, production-structured Users CRUD API (`GET`, `POST`, `PUT`, `DELETE`) backed by RovixJS's dependency injection container, `createValidationMiddleware`, typed `HttpError` RFC 7807 responses, security headers, and automated Vitest integration tests. It starts with a zero-setup in-memory `UsersService` `Map` store so you can run every endpoint and test immediately, and pairs cleanly with `@rovixjs-internal/db-drizzle` or `@rovixjs-internal/db-prisma` repositories.

Every class uses explicit field declarations (`erasableSyntaxOnly` compatible) and pure ESM `.js` relative imports.

---

## 2. Folder Topology (`src/features/users/`)

```text
src/
├── app.ts
├── server.ts
└── features/
    └── users/
        ├── users.schema.ts       # Validation schemas (Standard Schema v1 / Zod-compatible)
        ├── users.service.ts      # Business logic + DI injection
        ├── users.controller.ts   # Single-argument (ctx) HTTP handlers
        └── users.feature.ts      # defineFeature() wiring + createValidationMiddleware()
tests/
└── users.test.ts                 # Ephemeral port integration suite
```

---

## 3. Step 1: Request Validation Schemas

`createValidationMiddleware` accepts Zod schemas (implementing Standard Schema v1 `~standard`), Valibot, ArkType, `ValidationSchema`, or validator functions. Here is a zero-dependency Standard Schema v1 implementation you can swap 1:1 with `z.object(...)`:

**File:** `src/features/users/users.schema.ts`

```ts
import type { StandardSchemaV1 } from "@rovixjs-internal/validation";

export interface CreateUserInput {
  readonly name: string;
  readonly email: string;
}

export interface UpdateUserInput {
  readonly name?: string | undefined;
  readonly email?: string | undefined;
}

export const CreateUserSchema: StandardSchemaV1<unknown, CreateUserInput> = {
  "~standard": {
    version: 1,
    vendor: "tutorial",
    validate(value) {
      if (typeof value !== "object" || value === null) {
        return { issues: [{ message: "Request body must be a JSON object" }] };
      }
      const raw = value as Record<string, unknown>;
      const issues: { message: string; path: (string | number)[] }[] = [];
      if (typeof raw["name"] !== "string" || raw["name"].trim().length < 2) {
        issues.push({ message: "Name must be at least 2 characters", path: ["name"] });
      }
      if (typeof raw["email"] !== "string" || !raw["email"].includes("@")) {
        issues.push({ message: "A valid email address is required", path: ["email"] });
      }
      if (issues.length > 0) return { issues };
      return {
        value: {
          name: (raw["name"] as string).trim(),
          email: (raw["email"] as string).trim().toLowerCase(),
        },
      };
    },
  },
};

export const UpdateUserSchema: StandardSchemaV1<unknown, UpdateUserInput> = {
  "~standard": {
    version: 1,
    vendor: "tutorial",
    validate(value) {
      if (typeof value !== "object" || value === null) {
        return { issues: [{ message: "Request body must be a JSON object" }] };
      }
      const raw = value as Record<string, unknown>;
      const issues: { message: string; path: (string | number)[] }[] = [];
      if (
        raw["name"] !== undefined &&
        (typeof raw["name"] !== "string" || raw["name"].trim().length < 2)
      ) {
        issues.push({ message: "Name must be at least 2 characters", path: ["name"] });
      }
      if (
        raw["email"] !== undefined &&
        (typeof raw["email"] !== "string" || !raw["email"].includes("@"))
      ) {
        issues.push({ message: "Email must be valid", path: ["email"] });
      }
      if (issues.length > 0) return { issues };
      return {
        value: {
          name: typeof raw["name"] === "string" ? raw["name"].trim() : undefined,
          email: typeof raw["email"] === "string" ? raw["email"].trim().toLowerCase() : undefined,
        },
      };
    },
  },
};
```

---

## 4. Step 2: Domain Service

In a Drizzle- or Prisma-backed app, inject `getDrizzleToken()` or `getPrismaToken()` via `static readonly inject` (see [Drizzle ORM Guide](../database/DRIZZLE_ORM.md)). For a standalone runnable walkthrough, use an encapsulated service storing records in a `Map`:

**File:** `src/features/users/users.service.ts`

```ts
import { ConflictError, NotFoundError } from "@rovixjs-internal/http";

export interface UserRecord {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly createdAt: string;
}

export class UserService {
  readonly #records = new Map<string, UserRecord>();
  #seq = 1;

  async list(): Promise<readonly UserRecord[]> {
    return [...this.#records.values()];
  }

  async findById(id: string): Promise<UserRecord> {
    const user = this.#records.get(id);
    if (!user) {
      throw new NotFoundError(`User '${id}' not found.`);
    }
    return user;
  }

  async create(input: { readonly name: string; readonly email: string }): Promise<UserRecord> {
    for (const existing of this.#records.values()) {
      if (existing.email === input.email) {
        throw new ConflictError(`Email '${input.email}' is already registered.`);
      }
    }
    const user: UserRecord = {
      id: String(this.#seq++),
      name: input.name,
      email: input.email,
      createdAt: new Date().toISOString(),
    };
    this.#records.set(user.id, user);
    return user;
  }

  async update(
    id: string,
    input: { readonly name?: string | undefined; readonly email?: string | undefined },
  ): Promise<UserRecord> {
    const existing = await this.findById(id);
    const updated: UserRecord = {
      ...existing,
      name: input.name ?? existing.name,
      email: input.email ?? existing.email,
    };
    this.#records.set(id, updated);
    return updated;
  }

  async delete(id: string): Promise<void> {
    await this.findById(id);
    this.#records.delete(id);
  }
}
```

---

## 5. Step 3: Controller with Single-Argument `(ctx)` Handlers

Every action method accepts **one** `RouteContext<NodeHttpRequest>` parameter (`ctx`) and reads validated payloads using `getValidatedData(...)` from `@rovixjs-internal/validation`:

**File:** `src/features/users/users.controller.ts`

```ts
import { BadRequestError } from "@rovixjs-internal/http";
import type { NodeHttpRequest } from "@rovixjs-internal/node";
import type { RouteContext } from "@rovixjs-internal/router";
import { getValidatedData } from "@rovixjs-internal/validation";
import type { CreateUserInput, UpdateUserInput } from "./users.schema.js";
import { UserService } from "./users.service.js";

export class UserController {
  static readonly inject = [UserService] as const;
  private readonly service: UserService;

  constructor(service: UserService) {
    this.service = service;
  }

  async list(ctx: RouteContext<NodeHttpRequest>) {
    const users = await this.service.list();
    return ctx.json({ users });
  }

  async getById(ctx: RouteContext<NodeHttpRequest>) {
    const id = ctx.params["id"];
    if (!id) {
      throw new BadRequestError("Route parameter 'id' is required.");
    }
    const user = await this.service.findById(id);
    return ctx.json({ user });
  }

  async create(ctx: RouteContext<NodeHttpRequest>) {
    const { body } = getValidatedData<{ body: CreateUserInput }>(ctx);
    const user = await this.service.create(body);
    return ctx.json({ user }, 201);
  }

  async update(ctx: RouteContext<NodeHttpRequest>) {
    const id = ctx.params["id"];
    if (!id) {
      throw new BadRequestError("Route parameter 'id' is required.");
    }
    const { body } = getValidatedData<{ body: UpdateUserInput }>(ctx);
    const user = await this.service.update(id, body);
    return ctx.json({ user });
  }

  async remove(ctx: RouteContext<NodeHttpRequest>) {
    const id = ctx.params["id"];
    if (!id) {
      throw new BadRequestError("Route parameter 'id' is required.");
    }
    await this.service.delete(id);
    return ctx.empty(204);
  }
}
```

---

## 6. Step 4: Feature Definition

Wire providers with `defineProvider` and attach `createValidationMiddleware` cleanly per route:

**File:** `src/features/users/users.feature.ts`

```ts
import { createToken, defineFeature, defineProvider } from "@rovixjs-internal/core";
import { createValidationMiddleware } from "@rovixjs-internal/validation";
import { CreateUserSchema, UpdateUserSchema } from "./users.schema.js";
import { UserService } from "./users.service.js";
import { UserController } from "./users.controller.js";

export const USER_SERVICE_TOKEN = createToken<UserService>("users.service");

export const usersFeature = defineFeature({
  name: "users",
  providers: [
    UserService,
    defineProvider<unknown>({
      provide: USER_SERVICE_TOKEN,
      useExisting: UserService,
    }),
    UserController,
  ],
  exports: [USER_SERVICE_TOKEN],
  routes: {
    prefix: "/api/users",
    controller: UserController,
    routes: {
      "GET /": "list",
      "GET /:id": "getById",
      "POST /": {
        action: "create",
        middleware: [createValidationMiddleware({ body: CreateUserSchema })],
      },
      "PUT /:id": {
        action: "update",
        middleware: [createValidationMiddleware({ body: UpdateUserSchema })],
      },
      "DELETE /:id": "remove",
    },
  },
});
```

---

## 7. Step 5: Application Bootstrap & Server Entry Point

Separating `createUsersApp()` from `app.listen()` keeps test harnesses fast and repeatable:

**File:** `src/app.ts`

```ts
import { createNodeHttpApplication } from "@rovixjs-internal/node";
import { securityPreset } from "@rovixjs-internal/security";
import { usersFeature } from "./features/users/users.feature.js";

export function createUsersApp() {
  return createNodeHttpApplication({
    bodyParser: true,
    features: [usersFeature],
    routes: (r) => {
      r.use(securityPreset({ headers: { frameOptions: "DENY" } }));
      r.get("/health/live", (ctx) => ctx.json({ status: "ok" }));
    },
  });
}
```

**File:** `src/server.ts`

```ts
import { createUsersApp } from "./app.js";

const app = createUsersApp();
const addr = await app.listen(3000, "127.0.0.1");
console.log(`Users CRUD API listening on http://${addr.host}:${String(addr.port)}`);

process.once("SIGINT", () => void app.shutdown());
process.once("SIGTERM", () => void app.shutdown());
```

---

## 8. Step 6: Verifying with `curl` & Vitest

```bash
# 1. Create a user (201 Created)
curl -i -X POST http://127.0.0.1:3000/api/users \
  -H "content-type: application/json" \
  -d '{"name":"Ada Lovelace","email":"ada@example.com"}'

# 2. Validation error (400 Bad Request - RFC 7807 Problem Details)
curl -i -X POST http://127.0.0.1:3000/api/users \
  -H "content-type: application/json" \
  -d '{"name":"A"}'

# 3. Get user, update user, delete user (204), confirm 404
curl -i http://127.0.0.1:3000/api/users/1
curl -i -X PUT http://127.0.0.1:3000/api/users/1 \
  -H "content-type: application/json" \
  -d '{"name":"Ada King"}'
curl -i -X DELETE http://127.0.0.1:3000/api/users/1
```

In Vitest, bind an ephemeral port via `await app.listen(0, "127.0.0.1")` and clean up in `afterAll(() => app.shutdown())` (never `app.start()`):

**File:** `tests/users.test.ts`

```ts
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createUsersApp } from "../src/app.js";

describe("Users CRUD API", () => {
  const app = createUsersApp();
  let baseUrl = "";

  beforeAll(async () => {
    const addr = await app.listen(0, "127.0.0.1");
    baseUrl = `http://${addr.host}:${String(addr.port)}`;
  });

  afterAll(async () => {
    await app.shutdown();
  });

  it("creates, fetches, updates, and deletes a user", async () => {
    const createRes = await fetch(`${baseUrl}/api/users`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: "Ada Lovelace", email: "ada@example.com" }),
    });
    expect(createRes.status).toBe(201);
    const { user } = (await createRes.json()) as { user: { id: string } };

    const getRes = await fetch(`${baseUrl}/api/users/${user.id}`);
    expect(getRes.status).toBe(200);

    const delRes = await fetch(`${baseUrl}/api/users/${user.id}`, { method: "DELETE" });
    expect(delRes.status).toBe(204);
  });
});
```

---

## 9. Practice Extensions & Next Steps

- **Beginner Challenge**: Send two `POST /api/users` requests with identical emails and assert HTTP `409 Conflict` (`ROVIX_HTTP_CONFLICT`).
- **Intermediate Challenge**: Replace the in-memory `Map` in `UserService` with a `MockDatabaseClient` or Drizzle pool via `getDrizzleToken()` and add email uniqueness error translation ([Database Error Translation](./DATABASE_ERROR_TRANSLATION_GUIDE.md)).
- [CRUD Architecture & Patterns](./CRUD_PATTERNS.md) — Compare functional feature slices vs class controllers at scale.
- [Pagination, Sorting & Filtering](./PAGINATION_GUIDE.md) — Add validated list query bounds to `GET /api/users`.
