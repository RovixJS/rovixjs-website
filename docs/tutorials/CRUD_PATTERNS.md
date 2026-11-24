# RovixJS CRUD Architecture & Clean Patterns

**Audience:** Software engineers, system architects, and technical leads  
**Prerequisites:** [Complete Users CRUD Master Tutorial](./CRUD_TUTORIAL.md), [Core Concepts & DI](../core-concepts/DEPENDENCY_INJECTION.md)  
**Topics Covered:** Layered architecture, pagination, transaction handling, domain boundaries, error mapping  

---

## 1. Overview — Clean Architecture in RovixJS

Building enterprise-grade backends requires more than just making endpoints return 200 OK. As systems grow to dozens of domain models and hundreds of endpoints, applications must maintain **separation of concerns**, **strict encapsulation**, and **deterministic error boundaries**.

RovixJS enforces a clean, three-tier architecture:

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                             THE 3-TIER ARCHITECTURE                              │
├─────────────────────┬────────────────────────────┬───────────────────────────────┤
│ 1. Controller Layer │ 2. Service Layer           │ 3. Repository Layer           │
│ • Transport concern │ • Domain business logic    │ • Data persistence concern   │
│ • HTTP verbs & URLs │ • Transaction orchestration│ • SQL / MongoDB queries       │
│ • Header/Status code│ • Validation enforcement   │ • Drizzle / Prisma / Mongoose │
│ • Standard Schema   │ • Throws domain/HTTP errors│ • Returns entity types        │
└─────────────────────┴────────────────────────────┴───────────────────────────────┘
```

---

## 2. Layer Responsibilities & Anti-Patterns

| Layer | Strict Responsibilities | Anti-Patterns (What to Avoid) |
|---|---|---|
| **Controller** | 1. Parse route params and query params.<br>2. Delegate to service.<br>3. Return `jsonResponse()`, `emptyResponse()`, or `redirectResponse()`. | ❌ Writing SQL queries in controllers.<br>❌ Calling external third-party HTTP APIs directly.<br>❌ Catching database errors manually in every action. |
| **Service** | 1. Implement business rules.<br>2. Coordinate multiple repositories.<br>3. Manage database transactions.<br>4. Throw typed errors (`NotFoundError`, `ConflictError`). | ❌ Accessing `req` or `res` objects (keeps services transport-neutral).<br>❌ Emitting raw HTTP status codes. |
| **Repository** | 1. Execute SQL queries via Drizzle/Prisma.<br>2. Map database rows to domain entity types.<br>3. Handle low-level connection pooling. | ❌ Validating HTTP payloads.<br>❌ Generating HTTP response envelopes. |

---

## 3. Standardized Pagination Patterns

API endpoints returning lists of items should never return unbounded datasets. RovixJS pairs Standard Schema v1 validation with repository limit/offset or cursor queries:

### 3.1. Offset-Based Pagination Schema
```typescript
import { z } from "zod";

export const PaginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  sort: z.enum(["asc", "desc"]).default("desc"),
});

export type PaginationQuery = z.infer<typeof PaginationQuerySchema>;

export interface PaginatedResult<T> {
  items: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}
```

### 3.2. Repository Implementation (Drizzle ORM)
```typescript
import { sql, desc, asc } from "drizzle-orm";
import { usersTable, type User } from "../../database/schema.js";
import type { PaginatedResult, PaginationQuery } from "./schemas.js";

export class UserRepository {
  constructor(private readonly db: any) {}

  async findPaginated(query: PaginationQuery): Promise<PaginatedResult<User>> {
    const offset = (query.page - 1) * query.limit;

    // 1. Fetch total count
    const [countResult] = await this.db
      .select({ count: sql<number>`count(*)` })
      .from(usersTable);
    const total = Number(countResult?.count || 0);

    // 2. Fetch paginated records
    const orderClause = query.sort === "asc" 
      ? asc(usersTable.createdAt) 
      : desc(usersTable.createdAt);

    const items = await this.db
      .select()
      .from(usersTable)
      .orderBy(orderClause)
      .limit(query.limit)
      .offset(offset);

    const totalPages = Math.ceil(total / query.limit);

    return {
      items,
      meta: {
        page: query.page,
        limit: query.limit,
        total,
        totalPages,
        hasNextPage: query.page < totalPages,
        hasPrevPage: query.page > 1,
      },
    };
  }
}
```

---

## 4. Database Transaction Management

When an operation requires mutating multiple tables (e.g. creating a user profile and an initial account balance), execute the operations inside a single atomic transaction:

```typescript
import { USER_REPOSITORY_TOKEN } from "./tokens.js";
import { DRIZZLE_TOKEN } from "../../database/index.js";
import type { DrizzleDatabase } from "../../database/index.js";
import type { IUserRepository } from "./repository.js";

export class UserRegistrationService {
  static readonly inject = [DRIZZLE_TOKEN, USER_REPOSITORY_TOKEN] as const;

  constructor(
    private readonly db: DrizzleDatabase,
    private readonly userRepo: IUserRepository
  ) {}

  async registerUserWithAccount(name: string, email: string) {
    // Execute atomic transaction across multiple tables
    return this.db.transaction(async (tx) => {
      // 1. Insert User
      const [user] = await tx
        .insert(usersTable)
        .values({ id: crypto.randomUUID(), name, email, createdAt: new Date() })
        .returning();

      // 2. Insert Initial Wallet/Account Balance
      await tx.insert(accountsTable).values({
        id: crypto.randomUUID(),
        userId: user.id,
        balance: 0,
      });

      return user;
    });
  }
}
```

If any query inside `tx.transaction()` fails or throws an exception, the entire transaction rolls back automatically, preventing orphaned or corrupt records.

---

## 5. Domain Boundary Encapsulation

When designing modular features (`defineFeature`), observe the **Principle of Least Privilege**:

```typescript
export const usersFeature = defineFeature({
  id: "users",
  providers: [
    // Database Repository: PRIVATE to users feature
    defineClassProvider(USER_REPOSITORY_TOKEN, UserRepository),
    // Domain Service: PUBLIC to external features
    defineClassProvider(USER_SERVICE_TOKEN, UserService),
    // HTTP Controller: PRIVATE (only mounted to router)
    defineClassProvider(UserController, UserController),
  ],
  // ⭐️ ONLY export UserService! 
  // External features should never touch UserRepository directly.
  exports: [USER_SERVICE_TOKEN],
  routes: (r) => {
    r.registerController(userControllerDef);
  },
});
```

### Why Hide Repositories?
If the `orders` feature directly accessed `UserRepository`, any schema change in the `users` table could break the `orders` feature. By enforcing that `orders` communicates exclusively with `UserService`, business rules (such as user active checks, permission gates, or caching) cannot be bypassed.

---

## 6. Next Steps

- Master automated testing in the [Testing Guide & Best Practices](../operations/TESTING.md).
- Review [Production Deployment & Containerization](../operations/DEPLOYMENT.md).
