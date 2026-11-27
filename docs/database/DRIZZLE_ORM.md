# Drizzle ORM Integration Guide

**Framework Package:** `@rovixjs-internal/db-drizzle` (`packages/db-drizzle/src/*`)
**Audience:** Backend Developers
**Level:** Beginner to Intermediate
**Prerequisites:** [Database Integration](./DATABASE_INTEGRATION.md), familiarity with Drizzle ORM
**Related Guides:** [Complete Users CRUD Tutorial](../tutorials/CRUD_TUTORIAL.md), [Database Error Translation](../tutorials/DATABASE_ERROR_TRANSLATION_GUIDE.md)

---

## 1. Learn: Why `@rovixjs-internal/db-drizzle` Exists

`@rovixjs-internal/db-drizzle` connects Drizzle ORM (`drizzle-orm/node-postgres`, `drizzle-orm/mysql2`, `drizzle-orm/better-sqlite3`) into RovixJS's DI container, health probes, secret redaction, and reverse-order shutdown (`ADR-017`, `ADR-031`) while leaving Drizzle's native schema and query builder 100% untouched.

> [!NOTE]
> **Optional Peer Dependencies**: Production usage requires installing `drizzle-orm` and your SQL driver (`pg`, `mysql2`, or `better-sqlite3`) plus `drizzle-kit` for migrations. Structural mocks matching `DrizzleDatabaseLike` run with zero database server.

---

## 2. Explore API: Exported Contracts (`@rovixjs-internal/db-drizzle`)

| Export | Purpose |
| :--- | :--- |
| `createDrizzleFeature(options)` (`defineDrizzleFeature`) | Builds a global Core `FeatureDefinition` binding both `getDrizzleToken(name)` and `getDrizzleConnectionToken(name)`. |
| `createDrizzleAdapter(options)` | Creates a reusable `DatabaseAdapter` for `DatabaseRegistry`. |
| `getDrizzleToken<T>(name = "default")` | Returns the typed DI `Token<T>` (`database.client.<name>`). *(There is no static `DRIZZLE_TOKEN` constant export; call `getDrizzleToken("...")`.)* |
| `getDrizzleConnectionToken<T>(name = "default")` | Returns `Token<DatabaseConnection<T>>` for readiness health pings. |
| `getDrizzleClient<T>(container, name = "default")` | Resolves the Drizzle instance and throws `DatabaseConnectionError` if `optional: true` startup left it unavailable. |
| `isDrizzleClientAvailable(client)` | Type guard distinguishing connected clients from `createUnavailableDrizzleClient`. |

---

## 3. Quick Start (With `drizzle-orm` + `pg` Peers)

Pass a factory returning `{ db, close }` so `app.shutdown()` drains and closes the underlying driver pool cleanly:

**File:** `src/drizzle-quickstart.example.ts`

```ts
import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { createDrizzleFeature, getDrizzleToken } from "@rovixjs-internal/db-drizzle";
import { createApplication } from "@rovixjs-internal/node";

const DB_TOKEN = getDrizzleToken<ReturnType<typeof drizzle>>("default");

const drizzleFeature = createDrizzleFeature({
  name: "default",
  db: (opts) => {
    const pool = new Pool({ connectionString: opts?.datasourceUrl });
    const db = drizzle(pool);
    return {
      db,
      close: () => pool.end(),
    };
  },
  options: { datasourceUrl: process.env["DATABASE_URL"] },
});

const app = createApplication({ bodyParser: true, features: [drizzleFeature] });

app.get("/health/db", async (ctx) => {
  const db = app.container!.get(DB_TOKEN);
  await db.execute("SELECT 1");
  return ctx.json({ ok: true });
});

const addr = await app.listen(0, "127.0.0.1");
console.log(`Listening on http://${addr.host}:${String(addr.port)}`);
await app.shutdown();
```

---

## 4. Runnable Examples (Zero External DB Required)

### Example 1: Feature Lifecycle & `close()` Teardown Verification

**File:** `src/drizzle-structural.ts`

```ts
import { defineFeature, type FeatureHandlerContext } from "@rovixjs-internal/core";
import {
  createDrizzleFeature,
  getDrizzleClient,
  isDrizzleClientAvailable,
  type DrizzleDatabaseLike,
} from "@rovixjs-internal/db-drizzle";
import {
  createApplication,
  readJsonBody,
  type NodeHttpRequest,
  type RouteContext,
} from "@rovixjs-internal/node";

interface MemoryDrizzle extends DrizzleDatabaseLike {
  readonly records: Array<{ readonly title: string }>;
}

let poolClosed = false;
const memoryDb: MemoryDrizzle = {
  records: [],
  async execute() {
    return { ok: 1 };
  },
};

const dbFeature = createDrizzleFeature<MemoryDrizzle>({
  name: "default",
  db: () => ({
    db: memoryDb,
    close: () => {
      poolClosed = true;
    },
  }),
});

const notesFeature = defineFeature<{ readonly db: MemoryDrizzle }>({
  name: "notes",
  dependencies: [dbFeature],
  context: (c) => ({ db: getDrizzleClient<MemoryDrizzle>(c, "default") }),
  routes: {
    routes: {
      "POST /notes": async (
        ctx: FeatureHandlerContext<{ readonly db: MemoryDrizzle }, RouteContext<NodeHttpRequest>>,
      ) => {
        const body = await readJsonBody<{ title?: unknown }>(ctx.request);
        const title = typeof body?.title === "string" ? body.title : "Untitled";
        ctx.context.db.records.push({ title });
        return ctx.json({ saved: title, available: isDrizzleClientAvailable(ctx.context.db) }, 201);
      },
    },
  },
});

const app = createApplication({ bodyParser: true, features: [dbFeature, notesFeature] });
const addr = await app.listen(0, "127.0.0.1");
const res = await fetch(`http://${addr.host}:${String(addr.port)}/notes`, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ title: "Drizzle lifecycle note" }),
});
console.log(res.status, await res.json());
await app.shutdown();
console.log("Pool closed at shutdown:", poolClosed);
```

### Example 2: Injecting `getDrizzleToken()` into Class Services

**File:** `src/health-service-drizzle.ts`

```ts
import { defineProvider, type ProviderDefinition } from "@rovixjs-internal/core";
import {
  createDrizzleFeature,
  getDrizzleToken,
  type DrizzleDatabaseLike,
} from "@rovixjs-internal/db-drizzle";
import { createNodeHttpApplication } from "@rovixjs-internal/node";

export const PRIMARY_DB_TOKEN = getDrizzleToken<DrizzleDatabaseLike>("primary");

export function createPrimaryDatabaseFeature(connectionString: string) {
  return createDrizzleFeature<DrizzleDatabaseLike>({
    name: "primary",
    token: PRIMARY_DB_TOKEN,
    options: { url: connectionString },
    db: async () => ({
      db: {
        execute: async () => ({ rows: [{ ok: 1 }] }),
      },
      close: async () => {
        // Call await pool.end() here when backed by pg/mysql2
      },
    }),
    ping: async (db) => {
      await db.execute?.("SELECT 1");
    },
  });
}

export class HealthService {
  static readonly inject = [PRIMARY_DB_TOKEN] as const;
  private readonly db: DrizzleDatabaseLike;

  constructor(db: DrizzleDatabaseLike) {
    this.db = db;
  }

  async checkSql(): Promise<boolean> {
    await this.db.execute?.("SELECT 1");
    return true;
  }
}

export const app = createNodeHttpApplication({
  features: [createPrimaryDatabaseFeature("postgresql://user:pass@localhost:5432/app")],
  providers: [
    defineProvider({
      provide: HealthService,
      inject: [PRIMARY_DB_TOKEN],
      useClass: HealthService,
    }) as ProviderDefinition,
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

## 5. Practice, Transactions & Troubleshooting

- **Practice**: Update `createDrizzleFeature` to return an async factory that rejects and set `optional: true`; verify `isDrizzleClientAvailable(client)` handles degraded mode while `getDrizzleClient(container)` throws `DatabaseConnectionError`.
- **Transactions & Migrations**: Use Drizzle's native `await db.transaction(async (tx) => { ... })`, `drizzle.config.ts`, and `drizzle-kit generate` / `drizzle-kit migrate`.
- **Troubleshooting**: If PostgreSQL/MySQL connections keep Node's event loop alive after `await app.shutdown()`, confirm your factory returns `{ db, close: () => pool.end() }` rather than a bare `drizzle(pool)` instance.

---

---

## 5B. Dialect Configurations & Migration Workflow (PostgreSQL, MySQL, SQLite)

When scaffolding with `create-rovixjs --starter database --database drizzle --dialect <postgresql|mysql|sqlite>`, RovixJS generates matching driver imports, schema tables, and `drizzle.config.ts`:

### PostgreSQL (`node-postgres` + `pg`)

```ts
import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { createDrizzleFeature } from "@rovixjs-internal/db-drizzle";

export const pgDatabaseFeature = createDrizzleFeature({
  global: true,
  db: (opts) => {
    const pool = new Pool({ connectionString: opts?.datasourceUrl ?? process.env["DATABASE_URL"] });
    return { db: drizzle(pool), client: pool, close: () => pool.end() };
  },
  ping: (db) => db.execute?.("SELECT 1"),
});
```

### MySQL (`mysql2/promise`)

```ts
import mysql from "mysql2/promise";
import { drizzle } from "drizzle-orm/mysql2";
import { createDrizzleFeature } from "@rovixjs-internal/db-drizzle";

export const mysqlDatabaseFeature = createDrizzleFeature({
  global: true,
  db: async (opts) => {
    const pool = mysql.createPool(opts?.datasourceUrl ?? process.env["DATABASE_URL"] ?? "");
    return { db: drizzle(pool), client: pool, close: () => pool.end() };
  },
  ping: (db) => db.execute?.("SELECT 1"),
});
```

### SQLite (`better-sqlite3`)

```ts
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { createDrizzleFeature } from "@rovixjs-internal/db-drizzle";

export const sqliteDatabaseFeature = createDrizzleFeature({
  global: true,
  db: (opts) => {
    const sqlite = new Database(opts?.datasourceUrl ?? "./data/app.db");
    return { db: drizzle(sqlite), client: sqlite, close: () => { sqlite.close(); } };
  },
  ping: (db) => db.execute?.("SELECT 1"),
});
```

### Step-by-Step Drizzle Kit Migrations

```bash
# 1. Inspect generated drizzle.config.ts (schema: "./src/database/schema.ts", out: "./drizzle")
npx drizzle-kit generate
# 2. Apply pending SQL migrations to target DATABASE_URL
npx drizzle-kit migrate
# 3. Inspect local data visually in Drizzle Studio
npx drizzle-kit studio
```

## 6. Next Steps

- [Complete Users CRUD Tutorial](../tutorials/CRUD_TUTORIAL.md) — Pair the Users CRUD feature architecture with the `DrizzleRepository` from Section 4.
- [Database Error Translation](../tutorials/DATABASE_ERROR_TRANSLATION_GUIDE.md) — Translate SQL constraint codes (`23505`, `23503`) into HTTP `400`/`409`.
