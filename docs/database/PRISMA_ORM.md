# Prisma ORM Integration Guide

**Framework Package:** `@rovixjs/db-prisma` (`packages/db-prisma/src/*`)  
**Audience:** Backend Developers  
**Level:** Beginner to Intermediate  
**Prerequisites:** [Database Integration](./DATABASE_INTEGRATION.md), familiarity with Prisma Client (`@prisma/client` >= 5.0.0 optional peer)  
**Related Guides:** [CLI & Generators](../cli/CLI_AND_GENERATORS.md), [Production Deployment](../operations/DEPLOYMENT.md)

---

## 1. What Is This & Why Does It Exist?

`@rovixjs/db-prisma` manages `PrismaClient` connection (`$connect()`), graceful disconnection (`$disconnect()`) during Core shutdown, secret-redacted startup diagnostics, and health checks without wrapping Prisma's generated type-safe client APIs.

---

## 2. Exported API (`@rovixjs/db-prisma`)

| Export | Purpose |
| :--- | :--- |
| `createPrismaFeature(options)` (`definePrismaFeature`) | Registers `DatabaseConnection<TClient>` and `TClient` providers as a Core `FeatureDefinition`. |
| `createPrismaAdapter(options)` | Creates a `DatabaseAdapter<TClient, PrismaConnectionOptions>` for `DatabaseRegistry`. |
| `getPrismaToken<T>(name = "default")` | Returns the typed DI `Token<T>` (`database.client.<name>`). *(Note: Call `getPrismaToken("...")`; there is no static `PRISMA_TOKEN` constant export.)* |
| `getPrismaConnectionToken<T>(name = "default")` | Returns `Token<DatabaseConnection<T>>` for health checks. |
| `getPrismaClient<T>(container, name = "default")` | Resolves the client and throws `DatabaseConnectionError` if unavailable (`optional: true`). |
| `isPrismaClientAvailable(client)` | Checks if a resolved `PrismaClient` connected successfully. |

---

## 3. Complete Prisma Feature & DI Example

`options.client` in `createPrismaFeature` accepts an instantiated `PrismaClient`, a constructor `PrismaClient`, or a factory `(opts) => PrismaClient`:

```typescript
import { defineProvider } from "@rovixjs/core";
import { createPrismaFeature, getPrismaToken, type PrismaClientLike } from "@rovixjs/db-prisma";
import { createNodeHttpApplication } from "@rovixjs/node";
// In a generated project with @prisma/client installed:
// import { PrismaClient } from "@prisma/client";

export const PRISMA_PRIMARY = getPrismaToken<PrismaClientLike>("primary");

// Mock minimal PrismaClientLike shape (swap with real `PrismaClient` in your app)
class ExamplePrismaClient implements PrismaClientLike {
  async $connect() {}
  async $disconnect() {}
  async $queryRawUnsafe(_query: string, ..._values: readonly unknown[]) {
    return [{ ok: 1 }];
  }
}

export class UsersService {
  static readonly inject = [PRISMA_PRIMARY] as const;

  constructor(private readonly prisma: PrismaClientLike) {}

  async pingDatabase(): Promise<unknown> {
    return this.prisma.$queryRawUnsafe?.("SELECT 1");
  }
}

export const app = createNodeHttpApplication({
  features: [
    createPrismaFeature<PrismaClientLike>({
      name: "primary",
      token: PRISMA_PRIMARY,
      client: ExamplePrismaClient, // Constructor, instance, or factory
      options: {
        url: process.env["DATABASE_URL"],
        log: ["warn", "error"],
      },
    }),
  ],
  providers: [
    defineProvider<unknown>({
      provide: UsersService,
      inject: [PRISMA_PRIMARY],
      useClass: UsersService,
    }),
  ],
  routes: (r) => {
    r.get("/api/prisma-ping", async (ctx) => {
      const users = app.container?.get(UsersService);
      return ctx.json({ ok: true, result: await users?.pingDatabase() });
    });
  },
});

// Start via app.listen() (never app.start())
// await app.listen(3000, "127.0.0.1");
```

---

## 4. Transactions & Migrations (Native Prisma)

- **Transactions**: Use `await prisma.$transaction(async (tx) => { ... })` directly on your injected `PrismaClient`.
- **Migrations**: Run `npx prisma generate` and `npx prisma migrate dev` / `prisma migrate deploy` directly (`ADR-031`).

---

## 5. Next Steps

- [Database Integration](./DATABASE_INTEGRATION.md) — Explore multi-connection health checkers and secret redaction.
- [Production Deployment](../operations/DEPLOYMENT.md) — Configure shutdown deadlines and graceful `$disconnect()`.
