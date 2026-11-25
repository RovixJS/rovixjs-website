# Database Integration & Multi-Connection Registry

**Framework Package:** `@rovixjs/database` (`packages/database/src/*`)  
**Audience:** Backend Developers, Architects  
**Level:** Intermediate  
**Prerequisites:** [Core Concepts (DI & Features)](../core-concepts/DEPENDENCY_INJECTION.md), [Application Lifecycle](../core-concepts/APPLICATION_LIFECYCLE.md)  
**Related Guides:** [Drizzle ORM](./DRIZZLE_ORM.md), [Prisma ORM](./PRISMA_ORM.md), [Mongoose ODM](./MONGOOSE_ODM.md), [Database Error Translation](../tutorials/DATABASE_ERROR_TRANSLATION_GUIDE.md)

---

## 1. What Is This & Why Does It Exist (`ADR-017`, `ADR-031`)?

Database pools and ODM connections hold sockets, file descriptors, and background heartbeats that must open reliably during startup, fail cleanly when misconfigured, never leak credentials in logs, and drain before exit.

Following **ADR-017 (ORM Independence)**, `@rovixjs/database` does **not** wrap your ORM in a proprietary query facade or lowest-common-denominator repository class. Instead, it manages **connection lifecycle, DI tokens, secret redaction, and health checks** while injecting native ORM clients (`Drizzle`, `PrismaClient`, `Mongoose Connection`/`Model`) directly into your services.

---

## 2. Support Matrix & Architectural Boundaries

| Engine / Package | Status | Package / Pattern | Capabilities & Notes |
| :--- | :--- | :--- | :--- |
| **Drizzle ORM** (`pg`, `mysql2`, `better-sqlite3`, custom) | **Implemented** (`0.0.0`, private) | `@rovixjs/db-drizzle` | Adapter/feature DI, native client access, optional failure resilience, Core LIFO close. |
| **Prisma Client** (PostgreSQL, MySQL, SQLite, MongoDB) | **Implemented** (`0.0.0`, private) | `@rovixjs/db-prisma` | `$connect`/`$disconnect`, health pings, secret redaction, native `PrismaClient` DI. |
| **Mongoose ODM** (MongoDB) | **Implemented** (`0.0.0`, private) | `@rovixjs/db-mongoose` | Isolated connections, per-model DI tokens (`getMongooseModelToken`), health pings. |
| **Raw Drivers (`pg`, `mysql2`, Redis clients)** | **Pattern-Supported** | `@rovixjs/core` `defineProvider({ factory, dispose })` | Manual pool registration participates directly in Core LIFO disposal. |
| **TypeORM / MikroORM adapters** | **Planned / Deferred** (`ADR-031`) | `@rovixjs/db-typeorm`, `@rovixjs/db-mikroorm` | Planned with decorator-free `EntitySchema` support; no workspace package exists yet. |
| **`@rovixjs/cache`** | **Planned / Deferred** (`PKG-014`) | — | No workspace package exists yet; register cache clients via `defineProvider`. |
| **Decorator/Reflection ORM usage (`@Entity()`, `reflect-metadata`)** | **Unsupported** (`ADR-001`, `ADR-029`) | — | Contrary to RovixJS zero-decorator and zero-reflection core principles. |

### Transactions & Schema Migrations

- **Transactions**: `@rovixjs/database` defines shared TypeScript contract interfaces (`DatabaseTransactional`, `TransactionOptions`, `IsolationLevel`). Actual runtime transactions execute through your ORM's native API (`db.transaction(...)` in Drizzle, `prisma.$transaction(...)` in Prisma, `connection.startSession()` in Mongoose).
- **Migrations**: RovixJS does not implement a custom `rovix migrate` wrapper (`ADR-031`, `ADR-032`). Run native ORM CLI tools directly (`npx drizzle-kit migrate`, `npx prisma migrate deploy`, etc.).

---

## 3. Core Database Primitives (`@rovixjs/database`)

| Export | Purpose |
| :--- | :--- |
| `getDatabaseToken<T>(name = "default")` | Returns a cached branded `Token<T>` (`database.client.<name>`) for the native ORM client. |
| `getDatabaseConnectionToken<T>(name = "default")` | Returns a cached branded `Token<DatabaseConnection<T>>` (`database.connection.<name>`). |
| `DatabaseRegistry` (`createDatabaseRegistry`) | Manages multiple named database registrations and compiles them via `registry.toFeature()` into one DI feature. |
| `createDatabaseFeature` (`defineDatabaseFeature`) | Creates a Core DI feature wrapping any custom `DatabaseAdapter` with LIFO disposal and `optional` fallback mode. |
| `createDatabaseHealthChecker(connections)` | Aggregates `check(name?, signal?)` and `checkAll(signal?)` returning `{ status: "healthy" \| "degraded" \| "unhealthy" \| "unavailable", ... }`. |
| `redactDatabaseUrl` / `redactDatabaseSecrets` / `redactDatabaseError` | Masks passwords/credentials in connection URIs (`postgres://user:[REDACTED]@...`) before errors reach logs. |
| `createMockDatabaseAdapter` | Built-in mock adapter for offline unit/integration testing without a live database server. |

---

## 4. Multi-Connection Registry & Readiness Health Probe Example

```typescript
import {
  createDatabaseHealthChecker,
  createDatabaseRegistry,
  createMockDatabaseAdapter,
  getDatabaseConnectionToken,
  getDatabaseToken,
  redactDatabaseUrl,
  type DatabaseConnection,
} from "@rovixjs/database";
import { createNodeHttpApplication } from "@rovixjs/node";

// 1. Register one or more named database connections
const registry = createDatabaseRegistry();

const primaryAdapter = createMockDatabaseAdapter({ kind: "sql", name: "primary" });
const replicaAdapter = createMockDatabaseAdapter({ kind: "sql", name: "analytics" });

registry
  .register({
    name: "primary",
    adapter: primaryAdapter,
    options: { url: process.env["DATABASE_URL"] ?? "postgresql://user:pass@localhost:5432/app" },
  })
  .register({
    name: "analytics",
    adapter: replicaAdapter,
    optional: true, // Unavailable connections return an error-throwing proxy instead of crashing boot
    options: { url: process.env["ANALYTICS_URL"] },
  });

const PRIMARY_CONN = getDatabaseConnectionToken("primary");
const ANALYTICS_CONN = getDatabaseConnectionToken("analytics");
const PRIMARY_CLIENT = getDatabaseToken("primary");

export const app = createNodeHttpApplication({
  features: [registry.toFeature({ name: "databases" })],
  routes: (r) => {
    r.get("/health/live", (ctx) => ctx.json({ status: "ok" }));

    r.get("/health/ready", async (ctx) => {
      const container = app.container;
      const conns: DatabaseConnection[] = container
        ? [container.get(PRIMARY_CONN), container.get(ANALYTICS_CONN)]
        : [];
      const health = await createDatabaseHealthChecker(conns).checkAll();
      const ready =
        app.state === "ready" &&
        app.server.state === "listening" &&
        health.status !== "unhealthy";

      return ctx.json(
        {
          ready,
          dbStatus: health.status,
          healthyConnections: health.healthyConnections,
          totalConnections: health.totalConnections,
        },
        ready ? 200 : 503,
      );
    });

    r.get("/api/db-check", (ctx) => {
      const client = app.container?.get(PRIMARY_CLIENT);
      const masked = redactDatabaseUrl("postgresql://admin:supersecret@db.internal:5432/prod");
      return ctx.json({ connected: Boolean(client), sanitizedExampleUrl: masked });
    });
  },
});
```

---

## 5. Common Mistakes to Avoid

- **Checking database connectivity in `/health/live`**: Liveness probes should only verify the Node event loop responds (`200 { status: "ok" }`); checking DB in `/health/live` triggers container restart loops during transient DB failovers (`ADR-032`). Put database pings in `/health/ready`.
- **Logging raw connection strings on error**: Always pass connection errors/URIs through `redactDatabaseUrl` or `redactDatabaseError`.
- **Assuming `optional: true` silently ignores missing DB at query time**: `optional: true` allows startup to finish when a DB is down, wrapping the client in an unavailable proxy (`createUnavailableConnection`) that throws `DatabaseConnectionError` if queried.

---

## 6. Next Steps

- [Drizzle ORM Guide](./DRIZZLE_ORM.md)
- [Prisma ORM Guide](./PRISMA_ORM.md)
- [Mongoose ODM Guide](./MONGOOSE_ODM.md)
