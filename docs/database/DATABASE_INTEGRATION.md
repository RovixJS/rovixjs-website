# RovixJS Database Core & Connection Registry

**Framework:** RovixJS (`@rovixjs/database`, `@rovixjs/core`)  
**Audience:** All backend developers connecting databases to RovixJS  
**Prerequisites:** SQL or NoSQL database concepts, connection strings  
**Verification:** Verified against database runtime fixture (`project:database-health-redaction`, 5/5 assertions) and `tests/database-core.test.ts` (28 tests)  

---

## 1. Overview — Why a Framework Database Core?

In typical Node.js projects, database connections are created as loose global singletons or isolated file exports. This introduces severe production hazards:
1. **Dangling Connections & Resource Leaks**: When servers shut down or deploy new instances, database connection pools are not drained, holding open hundreds of zombie database sockets.
2. **Credential Leaks**: Database URLs containing passwords (`postgres://user:supersecret@db.internal/prod`) appear in unhandled error stacks, console logs, or APM traces.
3. **Disjointed Health Monitoring**: Each database client has its own ping mechanism, making it difficult for Kubernetes readiness probes to verify connectivity across multiple databases.

RovixJS provides a unified **Database Core & Connection Registry** (`@rovixjs/database`) to resolve these issues.

---

## 2. Core Capabilities

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                     DATABASE CORE ARCHITECTURE                                   │
├─────────────────────┬────────────────────────────┬───────────────────────────────┤
│ Connection Registry │ Automated Health Checks    │ Universal Credential Redaction│
│ • Named connections │ • Ping with latency (ms)   │ • redactDatabaseUrl()         │
│   (primary, replica)│ • Standardized statuses:   │ • redactDatabaseError()       │
│ • Reverse cleanup on│   healthy, degraded,       │ • Masks passwords & tokens in │
│   application stop  │   unhealthy                │   logs and error stacks       │
└─────────────────────┴────────────────────────────┴───────────────────────────────┘
```

---

## 3. The Database Registry (`DatabaseRegistry`)

The `DatabaseRegistry` tracks all database connections across the application lifecycle:

```typescript
import { createDatabaseRegistry } from "@rovixjs/database";

// Instantiate central registry
export const dbRegistry = createDatabaseRegistry();

// Register multiple database adapters
dbRegistry.register("primary", primaryPostgresAdapter);
dbRegistry.register("analytics", clickhouseAdapter);

// Check all database connections simultaneously
const healthReport = await dbRegistry.checkHealth();
console.log(healthReport);
// {
//   status: 'healthy',
//   timestamp: '2026-11-24T14:40:00.000Z',
//   connections: {
//     primary: { status: 'healthy', latencyMs: 1.8 },
//     analytics: { status: 'healthy', latencyMs: 3.4 }
//   }
// }
```

---

## 4. Universal Secret & Credential Redaction

Database connection strings frequently contain sensitive credentials. RovixJS provides automated redaction utilities:

### 4.1. `redactDatabaseUrl(url)`
Sanitizes connection strings before printing or logging:

```typescript
import { redactDatabaseUrl } from "@rovixjs/database";

const rawUrl = "postgresql://postgres:p@ssw0rd!@db.internal:5432/production_db?sslmode=require";
const cleanUrl = redactDatabaseUrl(rawUrl);

console.log(cleanUrl);
// Output: postgresql://postgres:[REDACTED]@db.internal:5432/production_db?sslmode=require
```

### 4.2. `redactDatabaseError(error)`
Scans database driver error messages, query strings, and stack traces, replacing passwords, secrets, and auth tokens with `"[REDACTED_SECRET]"`:

```typescript
import { redactDatabaseError } from "@rovixjs/database";

try {
  await db.query("CONNECT...");
} catch (rawError) {
  // Sanitizes credentials from driver error message and stack trace
  const safeError = redactDatabaseError(rawError as Error);
  logger.error(safeError);
}
```

---

## 5. Automated Application Lifecycle Binding

When you register a database feature with `createApplication`, its lifecycle is automatically tied to the application:

```mermaid
sequenceDiagram
    participant App as CoreApplication
    participant DB as DatabaseRegistry
    participant Driver as PostgreSQL / SQLite Pool

    Note over App: Application Startup (app.initialize())
    App->>DB: initialize()
    DB->>Driver: Establish Connection Pool & Verify Ping
    Driver-->>DB: Connected
    DB-->>App: Ready for Traffic

    Note over App: Application Running...
    Note over App: Application Shutdown (app.shutdown())
    App->>DB: dispose()
    DB->>Driver: Drain in-flight queries & close sockets
    Driver-->>DB: Pool Drained
    DB-->>App: Cleanup Complete
```

---

## 6. Official Database Adapters

RovixJS provides official, first-party adapters for the most popular modern database libraries:

1. **[Drizzle ORM Guide](./DRIZZLE_ORM.md)** (`@rovixjs/db-drizzle`): High-speed TypeScript SQL ORM for PostgreSQL, MySQL, and SQLite.
2. **[Prisma ORM Guide](./PRISMA_ORM.md)** (`@rovixjs/db-prisma`): Declarative schema and type-safe query builder.
3. **[Mongoose ODM Guide](./MONGOOSE_ODM.md)** (`@rovixjs/db-mongoose`): Native MongoDB document mapping with isolated connection pools.

---

## 7. Next Steps

- Proceed to the [Drizzle ORM Integration Guide](./DRIZZLE_ORM.md).
- Follow the [Complete Users CRUD Master Tutorial](../tutorials/CRUD_TUTORIAL.md).
