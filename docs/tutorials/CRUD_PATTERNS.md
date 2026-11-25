# CRUD Architecture & Design Patterns

**Framework Packages:** `@rovixjs/core`, `@rovixjs/http`, `@rovixjs/router`, `@rovixjs/db-drizzle`  
**Audience:** Backend Developers, Architects  
**Level:** Intermediate  
**Prerequisites:** [Core Concepts](../core-concepts/DEPENDENCY_INJECTION.md), [Complete Users CRUD Tutorial](./CRUD_TUTORIAL.md)  
**Related Guides:** [Pagination & Sorting](./PAGINATION_GUIDE.md), [Database Error Translation](./DATABASE_ERROR_TRANSLATION_GUIDE.md)

---

## 1. Functional Context Slices vs Class Constructor DI

RovixJS gives first-class support to both architectural styles on the same DI container (`ADR-029`, `ADR-033`):

| Pattern | When to Use | Token & DI Wiring |
| :--- | :--- | :--- |
| **Functional Feature (`context` + functions)** | Lightweight microservices, stateless handlers, minimal class boilerplate | Define `context: (container) => ({ db: container.get(DB_TOKEN) })` inside `defineFeature`, then read `ctx.context` inside handlers (`FeatureHandlerContext`). |
| **Class Repository + Service + Controller** | Complex business logic, clear interface/test mocking, multi-dependency injection | Declare `static readonly inject = [...] as const` or `defineProvider({ provide, useClass, inject })`. |

---

## 2. Functional Pattern Example

```typescript
import { defineFeature, type FeatureHandlerContext } from "@rovixjs/core";
import { getDrizzleToken, type DrizzleDatabaseLike } from "@rovixjs/db-drizzle";
import type { NodeHttpRequest } from "@rovixjs/node";
import type { RouteContext } from "@rovixjs/router";

export const DB_TOKEN = getDrizzleToken<DrizzleDatabaseLike>("primary");

export const reportsFeature = defineFeature({
  name: "reports",
  context: (container) => ({
    db: container.get(DB_TOKEN),
  }),
  routes: {
    prefix: "/api/reports",
    routes: {
      "GET /health": async (
        ctx: RouteContext<NodeHttpRequest> & FeatureHandlerContext<{ readonly db: DrizzleDatabaseLike }>,
      ) => {
        const { db } = ctx.context;
        await db.execute?.("SELECT 1");
        return ctx.json({ ok: true });
      },
    },
  },
});
```

---

## 3. Class Layered Pattern Example (`Repository -> Service -> Controller`)

Use `getDrizzleToken()` and unified `defineProvider(...)` (`@rovixjs/core`):

```typescript
import { createToken, defineFeature, defineProvider } from "@rovixjs/core";
import { getDrizzleToken, type DrizzleDatabaseLike } from "@rovixjs/db-drizzle";
import { NotFoundError } from "@rovixjs/http";
import type { NodeHttpRequest } from "@rovixjs/node";
import type { RouteContext } from "@rovixjs/router";

const DB_TOKEN = getDrizzleToken<DrizzleDatabaseLike>("primary");
export const USER_REPOSITORY_TOKEN = createToken<UserRepository>("users.repository");
export const USER_SERVICE_TOKEN = createToken<UserService>("users.service");

export class UserRepository {
  static readonly inject = [DB_TOKEN] as const;
  constructor(private readonly db: DrizzleDatabaseLike) {}

  async findAll() {
    await this.db.execute?.("SELECT 1");
    return [];
  }
}

export class UserService {
  static readonly inject = [USER_REPOSITORY_TOKEN] as const;
  constructor(private readonly repo: UserRepository) {}

  async listUsers() {
    return this.repo.findAll();
  }
}

export class UserController {
  static readonly inject = [USER_SERVICE_TOKEN] as const;
  constructor(private readonly service: UserService) {}

  async list(ctx: RouteContext<NodeHttpRequest>) {
    const users = await this.service.listUsers();
    return ctx.json({ users });
  }

  async missing(ctx: RouteContext<NodeHttpRequest>) {
    throw new NotFoundError(`No record for '${ctx.params["id"] ?? ""}'`);
  }
}

export const usersFeature = defineFeature({
  name: "users",
  providers: [
    defineProvider<unknown>({ provide: USER_REPOSITORY_TOKEN, useClass: UserRepository }),
    defineProvider<unknown>({ provide: USER_SERVICE_TOKEN, useClass: UserService }),
    UserController,
  ],
  exports: [USER_SERVICE_TOKEN],
  routes: {
    prefix: "/api/users",
    controller: UserController,
    routes: {
      "GET /": "list",
    },
  },
});
```

---

## 4. Next Steps

- [Complete Users CRUD Tutorial](./CRUD_TUTORIAL.md)
- [Testing Guide](../operations/TESTING.md)
