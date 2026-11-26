# Database Integration & Multi-Connection Registry (`ADR-017`)

**Framework Package:** `@rovixjs-internal/database` (`packages/database/src/*`)  
**Audience:** Backend Developers, Architects  
**Level:** Intermediate  
**Prerequisites:** [Core Concepts (DI & Features)](../core-concepts/DEPENDENCY_INJECTION.md), [Application Lifecycle](../core-concepts/APPLICATION_LIFECYCLE.md)  
**Related Guides:** [Drizzle ORM](./DRIZZLE_ORM.md), [Prisma ORM](./PRISMA_ORM.md), [Mongoose ODM](./MONGOOSE_ODM.md), [Database Error Translation](../tutorials/DATABASE_ERROR_TRANSLATION_GUIDE.md)

---

## 1. Learn: ORM Independence (`ADR-017`, `ADR-031`)

Many frameworks wrap database libraries in synthetic repository base classes or restrictive query builders. **RovixJS** intentionally avoids that (`ADR-017`). Instead, `@rovixjs-internal/database` manages **connection lifecycle, DI registration, startup rollback, health checks, credential redaction, and reverse shutdown** — while injecting your native **Drizzle**, **Prisma**, or **Mongoose** clients directly into services and features.

Currently implemented workspace database packages:

| Engine / Package | Status | Package / Pattern | Capabilities & Notes |
| :--- | :--- | :--- | :--- |
| **Core Contracts & Mock** | **Implemented** (`0.0.0`) | `@rovixjs-internal/database` | Zero-dependency registry, health checker, URL/secret redaction, `createMockDatabaseAdapter`. |
| **Drizzle ORM** (`pg`, `mysql2`, `better-sqlite3`) | **Implemented** (`0.0.0`) | `@rovixjs-internal/db-drizzle` | Adapter/feature DI, native client access, optional degraded startup, pool teardown (`close()`). |
| **Prisma Client** | **Implemented** (`0.0.0`) | `@rovixjs-internal/db-prisma` | `$connect`/`$disconnect`, ping checks, redaction, native `PrismaClient` DI. |
| **Mongoose ODM** (MongoDB) | **Implemented** (`0.0.0`) | `@rovixjs-internal/db-mongoose` | Isolated `createConnection()` instances, per-model DI tokens (`getMongooseModelToken`), shutdown cleanup. |
| **Raw Drivers (`pg`, Redis clients)** | **Pattern-Supported** | `@rovixjs-internal/core` `defineProvider` | Any client registered with `initialize`/`dispose` participates in Core LIFO disposal. |
| **TypeORM / MikroORM adapters** | **Planned / Deferred** | `@rovixjs/db-typeorm`, `@rovixjs/db-mikroorm` | Neither package exists in `packages/` today (`ADR-031`). |

> [!NOTE]
> **Optional Peer Dependencies**: Production adapters require installing the corresponding ORM/driver (`drizzle-orm` + `pg`/`mysql2`/`better-sqlite3`, `@prisma/client`, or `mongoose`), whereas `@rovixjs-internal/database` and `createMockDatabaseAdapter` run with zero external dependencies.

### Native Client Ownership, Required vs. Optional Boot, Transactions & Migrations

- **Two Singleton Providers Per Connection**: Calling `createDatabaseFeature(...)` binds both `getDatabaseConnectionToken(name)` (`DatabaseConnection<TClient>` with `.ping()`, `.close()`, `.state`) and `getDatabaseToken(name)` (the native client `connection.client`).
- **Required vs. Optional Startup (`optional: true`)**: By default (`optional: false`), connection failure aborts `app.initialize()` with `DatabaseInitializationError` (with redacted URLs) and rolls back earlier resources. Setting `optional: true` wraps failure in `createUnavailableConnection()`, allowing degraded boot where `ping()` reports `{ status: "unavailable" }`.
- **Transactions & Migrations**: Execute transactions natively through your ORM (`db.transaction(...)`, `prisma.$transaction(...)`, or `connection.startSession()`), and run native ORM migration CLIs (`drizzle-kit migrate`, `prisma migrate deploy`) rather than a synthetic `rovix migrate` wrapper (`ADR-032`).

---

## 2. Quick Start (Zero-Dependency Mock Adapter)

Because `@rovixjs-internal/database` ships `createMockDatabaseAdapter`, you can run and test full lifecycle startup, DI wiring, SQL logging, health probes, and reverse shutdown without provisioning PostgreSQL or MongoDB first.

**File:** `src/database-quickstart.ts`

```ts
import {
  createDatabaseFeature,
  createMockDatabaseAdapter,
  getDatabaseConnectionToken,
  getDatabaseToken,
  type DatabaseConnection,
  type MockDatabaseClient,
} from "@rovixjs-internal/database";
import { defineFeature, type FeatureHandlerContext } from "@rovixjs-internal/core";
import { createApplication, type NodeHttpRequest, type RouteContext } from "@rovixjs-internal/node";

const mockAdapter = createMockDatabaseAdapter({ name: "primary" });

interface NotesContext {
  readonly connection: DatabaseConnection<MockDatabaseClient>;
  readonly db: MockDatabaseClient;
}

const dbToken = getDatabaseToken<MockDatabaseClient>("primary");
const connToken = getDatabaseConnectionToken<MockDatabaseClient>("primary");

const databaseFeature = createDatabaseFeature({
  adapter: mockAdapter,
  name: "primary",
  options: { url: "postgres://user:supersecret@localhost:5432/notes" },
});

const appFeature = defineFeature<NotesContext>({
  name: "notes",
  dependencies: [databaseFeature],
  context: (c) => ({
    connection: c.get(connToken),
    db: c.get(dbToken),
  }),
  routes: {
    routes: {
      "GET /db-health": async (
        ctx: FeatureHandlerContext<NotesContext, RouteContext<NodeHttpRequest>>,
      ) => {
        const health = await ctx.context.connection.ping();
        const result = await ctx.context.db.query("SELECT 1");
        return ctx.json({ health, rowCount: result.rowCount });
      },
    },
  },
});

const app = createApplication({ features: [databaseFeature, appFeature] });
const addr = await app.listen(0, "127.0.0.1");

const res = await fetch(`http://${addr.host}:${String(addr.port)}/db-health`);
console.log("Response:", res.status, await res.json());

await app.shutdown();
console.log("Connect calls:", mockAdapter.connectCalls, "Close calls:", mockAdapter.closeCalls);
```

---

## 3. Explore API: Database Contracts & Multi-Connection Registry

### Core Exports (`@rovixjs-internal/database`)

- **`getDatabaseToken<T>(name = "default")`** / **`getDatabaseConnectionToken<T>(name = "default")`** / **`createDatabaseToken<T>(name)`**: Return cached or distinct branded DI `Token` instances after normalizing `name` (`normalizeConnectionName`).
- **`createDatabaseFeature(options)`** _(alias `defineDatabaseFeature`)_: Wraps any `DatabaseAdapter` in a global Core feature registering connection teardown and native client extraction (`optional?: boolean`).
- **`createDatabaseHealthCheck(connection)`** & **`createDatabaseHealthChecker(connections)`**: Aggregate readiness across one or multiple connections (`check(name?, signal?)` and `checkAll(signal?)` reporting `"healthy" | "degraded" | "unhealthy"`).
- **`redactDatabaseSecrets(text)`**, **`redactDatabaseUrl(url)`**, **`redactDatabaseError(error)`**: Strip credentials from `postgres://user:pass@host/db` URIs and error messages before diagnostics leave the boundary.
- **`createMockDatabaseAdapter(options?)`**: Deterministic test double recording `connectCalls`, `closeCalls`, `pingCalls`, `recordedQueries`, and failure flags (`shouldFailConnect`, `shouldFailPing`).

### Class: `DatabaseRegistry` (`createDatabaseRegistry`)

Centralizes multi-database registration (`primary` PostgreSQL + optional `analytics` store) into one coordinated feature:

- `.register(registration)`: Adds a named entry (`DatabaseDuplicateConnectionError` on collision).
- `.has(name)` / `.get(name)` / `.getNames()` / `.clear()`
- `.toFeature(options?)`: Compiles all registered adapters into one Core feature.

### Adapter Package Summary

| Adapter | Package | Dedicated Guide & Required Peer Dependencies |
| :--- | :--- | :--- |
| **Drizzle ORM** | `@rovixjs-internal/db-drizzle` | [Drizzle ORM Guide](./DRIZZLE_ORM.md) (`drizzle-orm` + `pg`/`mysql2`/`better-sqlite3`) |
| **Prisma Client** | `@rovixjs-internal/db-prisma` | [Prisma ORM Guide](./PRISMA_ORM.md) (`@prisma/client`) |
| **Mongoose ODM** | `@rovixjs-internal/db-mongoose` | [Mongoose ODM Guide](./MONGOOSE_ODM.md) (`mongoose`) |

---

## 4. Practice: Progressive Exercises

### Exercise 1 (Beginner): Redact Connection Strings in Diagnostics

- **Objective**: Confirm `redactDatabaseUrl` and `redactDatabaseSecrets` hide credentials.
- **Suggested File**: `src/exercises/ex1-redact-db.ts`

### Exercise 2 (Intermediate): Aggregate Multi-Connection Health Checker

- **Objective**: Register `"primary"` (healthy) and `"analytics"` (`shouldFailConnect: true`, `optional: true`) via `createDatabaseRegistry()`, run `checkAll()`, and assert aggregate status `"degraded"`.
- **Suggested File**: `src/exercises/ex2-multi-health.ts`

<details>
<summary>Solutions for Exercises 1 and 2</summary>

**File:** `src/exercises/ex1-redact-db.ts`

```ts
import { redactDatabaseSecrets, redactDatabaseUrl } from "@rovixjs-internal/database";

console.log(redactDatabaseUrl("postgresql://appuser:s3cr3tPass@db.internal:5432/prod"));
console.log(redactDatabaseSecrets("Error: failed auth password=topsecret token=abc"));
```

**File:** `src/exercises/ex2-multi-health.ts`

```ts
import { createApplication } from "@rovixjs-internal/core";
import {
  createDatabaseHealthChecker,
  createDatabaseRegistry,
  createMockDatabaseAdapter,
  getDatabaseConnectionToken,
} from "@rovixjs-internal/database";

const registry = createDatabaseRegistry()
  .register({
    name: "primary",
    adapter: createMockDatabaseAdapter({ name: "primary" }),
    options: {},
  })
  .register({
    name: "analytics",
    adapter: createMockDatabaseAdapter({ name: "analytics", shouldFailConnect: true }),
    options: { optional: true },
  });

const app = createApplication({
  configuration: { input: {}, validate: (v) => v },
  features: [registry.toFeature()],
});

await app.initialize();
const checker = createDatabaseHealthChecker([
  app.container!.get(getDatabaseConnectionToken("primary")),
  app.container!.get(getDatabaseConnectionToken("analytics")),
]);

const summary = await checker.checkAll();
console.log("Aggregate status:", summary.status, "Healthy:", summary.healthyConnections);
await app.shutdown();
```

</details>

---

## 5. Build: Persistent Notes API Mini-Project

### Objective

Combine constructor-injected `NotesService`, `@rovixjs-internal/database`'s `DatabaseRegistry`, `createDatabaseHealthChecker`, `readJsonBody(ctx.request)` inside functional feature routes, and graceful shutdown.

### Complete Source Files

**File:** `src/notes.feature.ts`

```ts
import {
  createToken,
  defineFeature,
  defineProvider,
  type FeatureHandlerContext,
  type ProviderDefinition,
} from "@rovixjs-internal/core";
import {
  createDatabaseHealthChecker,
  getDatabaseConnectionToken,
  getDatabaseToken,
  type DatabaseConnection,
  type MockDatabaseClient,
} from "@rovixjs-internal/database";
import {
  BadRequestError,
  NotFoundError,
  readJsonBody,
  type NodeHttpRequest,
  type RouteContext,
} from "@rovixjs-internal/node";

export interface NoteRecord {
  readonly id: string;
  readonly title: string;
}

export class NotesService {
  static readonly inject = [getDatabaseToken<MockDatabaseClient>("notes")] as const;
  readonly #notes = new Map<string, NoteRecord>();
  private readonly db: MockDatabaseClient;

  constructor(db: MockDatabaseClient) {
    this.db = db;
  }

  async list(): Promise<readonly NoteRecord[]> {
    await this.db.query("SELECT id, title FROM notes");
    return Array.from(this.#notes.values());
  }

  async create(title: string): Promise<NoteRecord> {
    await this.db.query("INSERT INTO notes (title) VALUES ($1)");
    const note: NoteRecord = { id: `note-${String(this.#notes.size + 1)}`, title };
    this.#notes.set(note.id, note);
    return note;
  }

  async findById(id: string): Promise<NoteRecord> {
    await this.db.query("SELECT id, title FROM notes WHERE id = $1");
    const found = this.#notes.get(id);
    if (found === undefined) {
      throw new NotFoundError(`Note "${id}" was not found.`);
    }
    return found;
  }
}

export const NOTES_SERVICE_TOKEN = createToken<NotesService>("NotesService");

interface NotesContext {
  readonly connection: DatabaseConnection<MockDatabaseClient>;
  readonly notes: NotesService;
}

export const notesFeature = defineFeature<NotesContext>({
  name: "notes",
  providers: [
    defineProvider({
      provide: NOTES_SERVICE_TOKEN,
      useClass: NotesService,
      inject: [getDatabaseToken<MockDatabaseClient>("notes")],
    }) as ProviderDefinition,
  ],
  context: (c) => ({
    connection: c.get(getDatabaseConnectionToken<MockDatabaseClient>("notes")),
    notes: c.get(NOTES_SERVICE_TOKEN),
  }),
  routes: {
    routes: {
      "GET /notes": async (
        ctx: FeatureHandlerContext<NotesContext, RouteContext<NodeHttpRequest>>,
      ) => {
        return ctx.json({ items: await ctx.context.notes.list() });
      },
      "POST /notes": async (
        ctx: FeatureHandlerContext<NotesContext, RouteContext<NodeHttpRequest>>,
      ) => {
        const body = await readJsonBody<{ title?: unknown }>(ctx.request);
        if (typeof body?.title !== "string" || body.title.trim().length === 0) {
          throw new BadRequestError("Note title is required.");
        }
        return ctx.json(await ctx.context.notes.create(body.title.trim()), 201);
      },
      "GET /notes/:id": async (
        ctx: FeatureHandlerContext<NotesContext, RouteContext<NodeHttpRequest>>,
      ) => {
        return ctx.json(await ctx.context.notes.findById(ctx.getParam("id") ?? ""));
      },
      "GET /health/db": async (
        ctx: FeatureHandlerContext<NotesContext, RouteContext<NodeHttpRequest>>,
      ) => {
        const checker = createDatabaseHealthChecker([ctx.context.connection]);
        return ctx.json(await checker.checkAll());
      },
    },
  },
});
```

**File:** `src/server.ts`

```ts
import {
  createDatabaseRegistry,
  createMockDatabaseAdapter,
  getDatabaseToken,
  type MockDatabaseClient,
} from "@rovixjs-internal/database";
import { createApplication } from "@rovixjs-internal/node";
import { notesFeature } from "./notes.feature.js";

const mockAdapter = createMockDatabaseAdapter({ name: "notes" });
const dbFeature = createDatabaseRegistry()
  .register({ adapter: mockAdapter, name: "notes", options: {} })
  .toFeature();

const app = createApplication({
  bodyParser: true,
  features: [dbFeature, notesFeature],
});

const addr = await app.listen(0, "127.0.0.1");
const baseUrl = `http://${addr.host}:${String(addr.port)}`;

try {
  const created = await fetch(`${baseUrl}/notes`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ title: "Verify ADR-017 lifecycle" }),
  });
  const list = await fetch(`${baseUrl}/notes`);
  const health = await fetch(`${baseUrl}/health/db`);
  console.log("POST /notes:", created.status, await created.json());
  console.log("GET /notes:", list.status, await list.json());
  console.log("GET /health/db:", health.status, await health.json());
  console.log(
    "Recorded SQL count:",
    app.container?.get(getDatabaseToken<MockDatabaseClient>("notes")).queries.length,
  );
} finally {
  await app.shutdown();
}
```

---

## 6. Common Mistakes & Troubleshooting

| Symptom | Likely Cause | Solution |
| :--- | :--- | :--- |
| Putting DB pings inside `/health/live` causes pod restarts | Liveness probes should only test event-loop responsiveness | Put DB pings inside `/health/ready` via `createDatabaseHealthChecker`, never `/health/live`. |
| `DatabaseNotFoundError` from `checker.check()` | Connection name doesn't match normalized adapter name | Use normalized lowercase names (default is `"default"`). |
| App fails startup on non-critical analytics DB | `optional` defaults to `false` | Set `optional: true` on non-critical connections and inspect `checkAll()`. |
| Raw `pool.end()` never runs on Drizzle shutdown | Returned bare Drizzle instance instead of `{ db, close }` | Return `{ db, close: () => pool.end() }` descriptor. |

---

## 7. Next Steps

- [Drizzle ORM Guide](./DRIZZLE_ORM.md)
- [Prisma ORM Guide](./PRISMA_ORM.md)
- [Mongoose ODM Guide](./MONGOOSE_ODM.md)
- [Database Error Translation](../tutorials/DATABASE_ERROR_TRANSLATION_GUIDE.md)
