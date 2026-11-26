# Prisma ORM Integration Guide

**Framework Package:** `@rovixjs-internal/db-prisma` (`packages/db-prisma/src/*`)  
**Audience:** Backend Developers  
**Level:** Beginner to Intermediate  
**Prerequisites:** [Database Integration](./DATABASE_INTEGRATION.md), familiarity with Prisma Client (`@prisma/client`)  
**Related Guides:** [CLI & Generators](../cli/CLI_AND_GENERATORS.md), [Production Deployment](../operations/DEPLOYMENT.md)

---

## 1. Learn: Managed `PrismaClient` Lifecycle (`ADR-017`, `ADR-031`)

`@rovixjs-internal/db-prisma` manages `PrismaClient` connection (`$connect()`), graceful disconnection (`$disconnect()`) during Core shutdown, secret-redacted startup diagnostics, optional degraded startup, and health checks — without wrapping Prisma's generated type-safe queries.

> [!NOTE]
> **Optional Peer Dependency**: Production apps must install `@prisma/client` and run `prisma generate`. Structurally compatible mock clients implementing `PrismaClientLike` (`$connect`, `$disconnect`) compile and run cleanly for local tests.

---

## 2. Explore API: Exported Contracts (`@rovixjs-internal/db-prisma`)

| Export | Purpose |
| :--- | :--- |
| `createPrismaFeature(options)` (`definePrismaFeature`) | Registers `DatabaseConnection<TClient>` and `TClient` providers as a Core `FeatureDefinition`. |
| `createPrismaAdapter(options)` | Creates a `DatabaseAdapter<TClient, PrismaConnectionOptions>` for `DatabaseRegistry`. |
| `getPrismaToken<T>(name = "default")` | Returns the typed DI `Token<T>` (`database.client.<name>`). *(Call `getPrismaToken("...")`; no static `PRISMA_TOKEN` constant is exported.)* |
| `getPrismaConnectionToken<T>(name = "default")` | Returns `Token<DatabaseConnection<T>>` for readiness probes. |
| `getPrismaClient<T>(container, name = "default")` | Resolves the client and throws `DatabaseConnectionError` if `optional: true` startup left it unavailable. |
| `isPrismaClientAvailable(client)` | Checks whether a resolved `PrismaClient` connected cleanly rather than `createUnavailablePrismaClient`. |

---

## 3. Quick Start (With `@prisma/client` Peer)

**File:** `src/prisma-quickstart.example.ts`

```ts
import { PrismaClient } from "@prisma/client";
import { createPrismaFeature, getPrismaToken } from "@rovixjs-internal/db-prisma";
import { createApplication } from "@rovixjs-internal/node";

const PRIMARY_PRISMA_TOKEN = getPrismaToken<PrismaClient>("default");

const prismaFeature = createPrismaFeature({
  client: () => new PrismaClient(),
  name: "default",
});

const app = createApplication({ features: [prismaFeature] });

app.get("/health/db", async (ctx) => {
  const prisma = app.container!.get(PRIMARY_PRISMA_TOKEN);
  await prisma.$queryRawUnsafe("SELECT 1");
  return ctx.json({ status: "ok" });
});

const addr = await app.listen(0, "127.0.0.1");
console.log(`Listening on http://${addr.host}:${String(addr.port)}`);
await app.shutdown();
```

---

## 4. Runnable Structural Examples (Zero External DB Required)

### Example 1: Availability Check & Clean `$disconnect()`

**File:** `src/prisma-structural.ts`

```ts
import { defineFeature, type FeatureHandlerContext } from "@rovixjs-internal/core";
import {
  createPrismaFeature,
  getPrismaClient,
  isPrismaClientAvailable,
  type PrismaClientLike,
} from "@rovixjs-internal/db-prisma";
import { createApplication, type NodeHttpRequest, type RouteContext } from "@rovixjs-internal/node";

class InMemoryPrisma implements PrismaClientLike {
  connected = false;
  async $connect() {
    this.connected = true;
  }
  async $disconnect() {
    this.connected = false;
  }
  async $queryRawUnsafe() {
    return [{ ok: 1 }];
  }
}

const dbFeature = createPrismaFeature({ client: InMemoryPrisma, name: "default" });

const statusFeature = defineFeature<{ readonly prisma: InMemoryPrisma }>({
  name: "status",
  dependencies: [dbFeature],
  context: (c) => ({ prisma: getPrismaClient<InMemoryPrisma>(c, "default") }),
  routes: {
    routes: {
      "GET /prisma-check": (
        ctx: FeatureHandlerContext<
          { readonly prisma: InMemoryPrisma },
          RouteContext<NodeHttpRequest>
        >,
      ) => {
        return ctx.json({
          available: isPrismaClientAvailable(ctx.context.prisma),
          connected: ctx.context.prisma.connected,
        });
      },
    },
  },
});

const app = createApplication({ features: [dbFeature, statusFeature] });
const addr = await app.listen(0, "127.0.0.1");
const res = await fetch(`http://${addr.host}:${String(addr.port)}/prisma-check`);
console.log(res.status, await res.json());
await app.shutdown();
```

### Example 2: Injecting Prisma into Class Services

**File:** `src/prisma-service-di.ts`

```ts
import { defineProvider, type ProviderDefinition } from "@rovixjs-internal/core";
import { createPrismaFeature, getPrismaToken, type PrismaClientLike } from "@rovixjs-internal/db-prisma";
import { createNodeHttpApplication } from "@rovixjs-internal/node";

export const PRISMA_PRIMARY = getPrismaToken<PrismaClientLike>("primary");

class ExamplePrismaClient implements PrismaClientLike {
  async $connect() {}
  async $disconnect() {}
  async $queryRawUnsafe(_query: string, ..._values: readonly unknown[]) {
    return [{ ok: 1 }];
  }
}

export class UsersService {
  static readonly inject = [PRISMA_PRIMARY] as const;
  private readonly prisma: PrismaClientLike;

  constructor(prisma: PrismaClientLike) {
    this.prisma = prisma;
  }

  async pingDatabase(): Promise<unknown> {
    return this.prisma.$queryRawUnsafe?.("SELECT 1");
  }
}

export const app = createNodeHttpApplication({
  features: [
    createPrismaFeature<PrismaClientLike>({
      name: "primary",
      token: PRISMA_PRIMARY,
      client: ExamplePrismaClient,
      options: {
        url: process.env["DATABASE_URL"],
        log: ["warn", "error"],
      },
    }),
  ],
  providers: [
    defineProvider({
      provide: UsersService,
      inject: [PRISMA_PRIMARY],
      useClass: UsersService,
    }) as ProviderDefinition,
  ],
  routes: (r) => {
    r.get("/api/prisma-ping", async (ctx) => {
      const users = app.container?.get(UsersService);
      return ctx.json({ ok: true, result: await users?.pingDatabase() });
    });
  },
});
```

---

## 5. Practice, Transactions & Troubleshooting

- **Practice**: Pass `optional: true` and a failing `$connect()` factory into `createPrismaFeature`, boot the application, and confirm `isPrismaClientAvailable(client)` evaluates to `false` without crashing startup.
- **Transactions & Migrations**: Use `await prisma.$transaction(async (tx) => { ... })` directly and execute `npx prisma generate` / `npx prisma migrate deploy` directly (`ADR-031`).
- **Common Mistake**: Importing `createApplication` from `@rovixjs-internal/core` without `configuration` when expecting an HTTP server. Always import `createApplication` from `@rovixjs-internal/node` for HTTP APIs.

---

## 6. Next Steps

- [Database Integration](./DATABASE_INTEGRATION.md) — Health check aggregation via `DatabaseRegistry`.
- [CLI & Generators](../cli/CLI_AND_GENERATORS.md) — Generate `--starter database --database prisma` projects.
