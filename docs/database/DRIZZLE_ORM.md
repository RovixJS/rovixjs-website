# Drizzle ORM Integration Guide

**Framework Package:** `@rovixjs/db-drizzle` (`packages/db-drizzle/src/*`)  
**Audience:** Backend Developers  
**Level:** Beginner to Intermediate  
**Prerequisites:** [Database Integration](./DATABASE_INTEGRATION.md), familiarity with Drizzle ORM  
**Related Guides:** [Complete Users CRUD Tutorial](../tutorials/CRUD_TUTORIAL.md), [Database Error Translation](../tutorials/DATABASE_ERROR_TRANSLATION_GUIDE.md)

---

## 1. What Is This & Why Does It Exist?

`@rovixjs/db-drizzle` integrates Drizzle ORM (`drizzle-orm/node-postgres`, `drizzle-orm/mysql2`, `drizzle-orm/better-sqlite3`, etc.) cleanly into RovixJS's DI container and reverse-order lifecycle cleanup (`ADR-017`, `ADR-031`) while leaving Drizzle's native query builder 100% untouched.

---

## 2. Exported API (`@rovixjs/db-drizzle`)

| Export | Purpose |
| :--- | :--- |
| `createDrizzleFeature(options)` (`defineDrizzleFeature`) | Builds a Core `FeatureDefinition` providing both the Drizzle client token (`getDrizzleToken(name)`) and connection token (`getDrizzleConnectionToken(name)`). |
| `createDrizzleAdapter(options)` | Creates a reusable `DatabaseAdapter` for `DatabaseRegistry`. |
| `getDrizzleToken<T>(name = "default")` | Returns the typed DI `Token<T>` for a named Drizzle instance. *(Note: No static `DRIZZLE_TOKEN` constant is exported; call `getDrizzleToken("...")`.)* |
| `getDrizzleConnectionToken<T>(name = "default")` | Returns the `DatabaseConnection<T>` token (for health pings). |
| `getDrizzleClient<T>(container, name = "default")` | Resolves a Drizzle client from a DI `Container` and throws `DatabaseConnectionError` if `optional: true` startup left it unavailable. |
| `isDrizzleClientAvailable(client)` | Type guard checking whether a resolved client is connected rather than `createUnavailableDrizzleClient`. |

---

## 3. Complete Drizzle Feature & DI Service Example

```typescript
import { defineProvider } from "@rovixjs/core";
import { createDrizzleFeature, getDrizzleToken } from "@rovixjs/db-drizzle";
import { createNodeHttpApplication } from "@rovixjs/node";
import type { DrizzleDatabaseLike } from "@rovixjs/db-drizzle";
// In a real app with pg + drizzle-orm installed:
// import { Pool } from "pg";
// import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";

// 1. Create a typed DI token for your Drizzle client
export const PRIMARY_DB_TOKEN = getDrizzleToken<DrizzleDatabaseLike>("primary");

// 2. Wire the Drizzle feature (factory form receives connectionOptions)
export function createPrimaryDatabaseFeature(connectionString: string) {
  return createDrizzleFeature<DrizzleDatabaseLike>({
    name: "primary",
    token: PRIMARY_DB_TOKEN,
    options: { url: connectionString },
    // Provide `db` as an instance, { db, client, close }, or async factory:
    db: async () => {
      // Example with pg Pool + drizzle-orm:
      // const pool = new Pool({ connectionString });
      // const db = drizzle(pool, { schema });
      // return { db, client: pool, close: async () => { await pool.end(); } };
      return {
        db: {
          execute: async (_query: unknown) => ({ rows: [{ ok: 1 }] }),
        },
        close: async () => {
          // Close underlying driver pool during app.shutdown()
        },
      };
    },
    ping: async (db) => {
      await db.execute?.("SELECT 1");
    },
  });
}

// 3. Inject natively via static readonly inject
export class HealthService {
  static readonly inject = [PRIMARY_DB_TOKEN] as const;

  constructor(private readonly db: DrizzleDatabaseLike) {}

  async checkSql(): Promise<boolean> {
    await this.db.execute?.("SELECT 1");
    return true;
  }
}

export const app = createNodeHttpApplication({
  features: [createPrimaryDatabaseFeature("postgresql://user:pass@localhost:5432/app")],
  providers: [
    defineProvider<unknown>({
      provide: HealthService,
      inject: [PRIMARY_DB_TOKEN],
      useClass: HealthService,
    }),
  ],
  routes: (r) => {
    r.get("/api/sql-ping", async (ctx) => {
      const svc = app.container?.get(HealthService);
      return ctx.json({ sqlOk: await svc?.checkSql() });
    });
  },
});
```

---

## 4. Transactions & Migrations (Native Drizzle)

- **Transactions**: Use Drizzle's native `await db.transaction(async (tx) => { ... })`.
- **Migrations**: Use `drizzle.config.ts` and native `drizzle-kit generate` / `drizzle-kit migrate` scripts (generated automatically by `create-rovixjs --starter database --database drizzle`).

---

## 5. Next Steps

- [Complete Users CRUD Tutorial](../tutorials/CRUD_TUTORIAL.md) — Build a complete CRUD API with Drizzle.
- [Database Error Translation](../tutorials/DATABASE_ERROR_TRANSLATION_GUIDE.md) — Convert PostgreSQL/MySQL constraint errors into clean HTTP 400/409 responses.
