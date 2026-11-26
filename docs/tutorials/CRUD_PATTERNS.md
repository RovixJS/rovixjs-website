# CRUD Architecture & Design Patterns

**Framework Packages:** `@rovixjs-internal/core`, `@rovixjs-internal/http`, `@rovixjs-internal/router`, `@rovixjs-internal/db-drizzle`  
**Audience:** Backend Developers, Architects  
**Level:** Intermediate  
**Prerequisites:** [Core Concepts (DI & Features)](../core-concepts/DEPENDENCY_INJECTION.md), [Complete Users CRUD Tutorial](./CRUD_TUTORIAL.md)  
**Related Guides:** [Pagination & Sorting](./PAGINATION_GUIDE.md), [Database Error Translation](./DATABASE_ERROR_TRANSLATION_GUIDE.md)

---

## 1. Learn: Functional Context Slices vs Class Constructor DI

RovixJS gives first-class parity to both architectural styles on the same precompiled DI container (`ADR-029`, `ADR-033`):

| Pattern | When to Use | Token & DI Wiring |
| :--- | :--- | :--- |
| **Functional Feature (`context` + functions)** | Lightweight services, direct handlers, minimal class boilerplate | Define `context: (container) => ({ db: container.get(DB_TOKEN) })` inside `defineFeature`, then read `ctx.context` inside handlers (`FeatureHandlerContext`). |
| **Class Repository + Service + Controller** | Domain-rich business logic, easy unit testing, multi-dependency constructor injection | Declare `static readonly inject = [...] as const` or `defineProvider({ provide, useClass, inject })`. |

> [!WARNING]
> **Two Runtime Caveats with Functional `feature.context` Routes**:
> 1. `feature.context(container)` runs **once at startup** during `compileFeatureRoutes` — do not resolve `"request"`-scoped tokens there (resolve `"singleton"`/`"transient"` dependencies only).
> 2. When `feature.context` is attached, `compileFeatureRoutes` wraps `RouteContext` via `Object.create(base)`, which breaks methods accessing ES private fields (`ctx.readJson()`, `ctx.getQuery()`, `ctx.state`, `ctx.logger`). In functional `feature.context` POST/PUT handlers, read JSON via `readJsonBody(ctx.request)` — or prefer class controllers (`"GET /": "list"`) for full `RouteContext` support.

---

## 2. Functional Pattern Example

**File:** `src/features/reports/reports.feature.ts`

```ts
import { defineFeature, type FeatureHandlerContext } from "@rovixjs-internal/core";
import { getDrizzleToken, type DrizzleDatabaseLike } from "@rovixjs-internal/db-drizzle";
import type { NodeHttpRequest } from "@rovixjs-internal/node";
import type { RouteContext } from "@rovixjs-internal/router";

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

Every class declares explicit `private readonly` fields (compatible with `erasableSyntaxOnly: true`) and wires cleanly through unified `defineProvider(...)`:

**File:** `src/features/users/users.feature.ts`

```ts
import { createToken, defineFeature, defineProvider } from "@rovixjs-internal/core";
import { getDrizzleToken, type DrizzleDatabaseLike } from "@rovixjs-internal/db-drizzle";
import { NotFoundError } from "@rovixjs-internal/http";
import type { NodeHttpRequest } from "@rovixjs-internal/node";
import type { RouteContext } from "@rovixjs-internal/router";

const DB_TOKEN = getDrizzleToken<DrizzleDatabaseLike>("primary");
export const USER_REPOSITORY_TOKEN = createToken<UserRepository>("users.repository");
export const USER_SERVICE_TOKEN = createToken<UserService>("users.service");

export class UserRepository {
  static readonly inject = [DB_TOKEN] as const;
  private readonly db: DrizzleDatabaseLike;

  constructor(db: DrizzleDatabaseLike) {
    this.db = db;
  }

  async findAll() {
    await this.db.execute?.("SELECT 1");
    return [];
  }
}

export class UserService {
  static readonly inject = [USER_REPOSITORY_TOKEN] as const;
  private readonly repo: UserRepository;

  constructor(repo: UserRepository) {
    this.repo = repo;
  }

  async listUsers() {
    return this.repo.findAll();
  }
}

export class UserController {
  static readonly inject = [USER_SERVICE_TOKEN] as const;
  private readonly service: UserService;

  constructor(service: UserService) {
    this.service = service;
  }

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

## 4. Practice & Next Steps

- **Beginner Practice**: Add `"POST /execute"` to `reportsFeature` using `readJsonBody<{ queryName?: string }>(ctx.request)` safely without calling `ctx.readJson()`.
- **Intermediate Practice**: Create a sibling `billingFeature` with `dependencies: [usersFeature]` consuming `USER_SERVICE_TOKEN` via constructor DI.
- [Complete Users CRUD Tutorial](./CRUD_TUTORIAL.md) — Step-by-step validated REST feature.
- [Testing Guide](../operations/TESTING.md) — Test both layered classes and full HTTP routes cleanly.
