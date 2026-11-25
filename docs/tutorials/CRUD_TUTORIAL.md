# Complete Users CRUD Master Tutorial

**Framework Packages:** `@rovixjs/core`, `@rovixjs/http`, `@rovixjs/router`, `@rovixjs/node`, `@rovixjs/validation`, `@rovixjs/security`, `@rovixjs/db-drizzle`  
**Audience:** Backend Developers  
**Level:** Beginner to Intermediate  
**Prerequisites:** [Installation & Setup](../getting-started/INSTALLATION.md), [Core Concepts](../core-concepts/DEPENDENCY_INJECTION.md), [Drizzle ORM Guide](../database/DRIZZLE_ORM.md)  
**Related Guides:** [CRUD Architecture & Patterns](./CRUD_PATTERNS.md), [Pagination & Sorting](./PAGINATION_GUIDE.md), [Database Error Translation](./DATABASE_ERROR_TRANSLATION_GUIDE.md)

---

## 1. What We Are Building

In this tutorial you will build a feature-oriented, production-structured Users CRUD API (`GET`, `POST`, `PUT`, `DELETE`) backed by RovixJS's dependency injection container, `createValidationMiddleware`, typed `HttpError` responses, and automated Vitest HTTP tests.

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
```

---

## 3. Step 1: Request Validation Schemas (`src/features/users/users.schema.ts`)

`createValidationMiddleware` accepts Zod schemas (Zod v3.24+ implements Standard Schema v1 `~standard`), Valibot, ArkType, native `ValidationSchema` objects, or validator functions. Here is a zero-external-dependency Standard Schema v1 implementation you can swap 1:1 with Zod `z.object(...)`:

```typescript
import type { StandardSchemaV1 } from "@rovixjs/validation";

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
      if (raw["name"] !== undefined && (typeof raw["name"] !== "string" || raw["name"].trim().length < 2)) {
        issues.push({ message: "Name must be at least 2 characters", path: ["name"] });
      }
      if (raw["email"] !== undefined && (typeof raw["email"] !== "string" || !raw["email"].includes("@"))) {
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

## 4. Step 2: Domain Service with Constructor DI (`src/features/users/users.service.ts`)

In a Drizzle-backed app, inject `getDrizzleToken()` directly using `static readonly inject` (see [Drizzle ORM Guide](../database/DRIZZLE_ORM.md)). For a standalone runnable walkthrough, here is the repository/service contract:

```typescript
import { ConflictError, NotFoundError } from "@rovixjs/http";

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

## 5. Step 3: Controller with Single-Argument `(ctx)` Handlers (`src/features/users/users.controller.ts`)

Every action method accepts **one** `RouteContext<NodeHttpRequest>` parameter (`ctx`) and reads validated payloads using `getValidatedData(...)` from `@rovixjs/validation`:

```typescript
import { BadRequestError } from "@rovixjs/http";
import type { NodeHttpRequest } from "@rovixjs/node";
import type { RouteContext } from "@rovixjs/router";
import { getValidatedData } from "@rovixjs/validation";
import type { CreateUserInput, UpdateUserInput } from "./users.schema.js";
import { UserService } from "./users.service.js";

export class UserController {
  static readonly inject = [UserService] as const;

  constructor(private readonly service: UserService) {}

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

## 6. Step 4: Feature Definition (`src/features/users/users.feature.ts`)

Wire providers with `defineProvider` and attach `createValidationMiddleware` cleanly per route:

```typescript
import { createToken, defineFeature, defineProvider } from "@rovixjs/core";
import { createValidationMiddleware } from "@rovixjs/validation";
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

## 7. Step 5: Application Bootstrap & Server Startup (`src/app.ts`, `src/server.ts`)

```typescript
import { createNodeHttpApplication } from "@rovixjs/node";
import { securityPreset } from "@rovixjs/security";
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

// In src/server.ts:
const app = createUsersApp();
const addr = await app.listen(3000, "127.0.0.1");
console.log(`Users CRUD API listening on http://${addr.host}:${addr.port}`);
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

In Vitest (`tests/users.test.ts`), bind an ephemeral port via `await app.listen(0, "127.0.0.1")` and clean up in `afterAll(() => app.shutdown())` (never `app.start()`):

```typescript
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createUsersApp } from "../src/app.js";

describe("Users CRUD API", () => {
  const app = createUsersApp();
  let baseUrl = "";

  beforeAll(async () => {
    const addr = await app.listen(0, "127.0.0.1");
    baseUrl = `http://${addr.host}:${addr.port}`;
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

## 9. Next Steps

- [CRUD Architecture & Patterns](./CRUD_PATTERNS.md) — Compare functional feature slices vs class controllers at scale.
- [Pagination, Sorting & Filtering](./PAGINATION_GUIDE.md) — Add validated list query parameters.
- [Database Error Translation](./DATABASE_ERROR_TRANSLATION_GUIDE.md) — Translate driver constraint codes cleanly.
