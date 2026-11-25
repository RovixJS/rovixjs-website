// AUTO-GENERATED from docs/database/DATABASE_INTEGRATION.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "database-integration",
  "title": "Database Integration",
  "section": "Database",
  "description": "DatabaseRegistry, multi-connection lifecycle teardown, aggregate health checks, secret redaction, and ORM independence (ADR-017/ADR-031).",
  "keywords": [
    "database",
    "registry",
    "health check",
    "redactDatabaseUrl",
    "drizzle",
    "prisma",
    "mongoose"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-what-is-this-&-why-does-it-exist-adr-017-adr-031",
      "text": "1. What Is This & Why Does It Exist (`ADR-017`, `ADR-031`)?",
      "level": 2
    },
    {
      "id": "2-support-matrix-&-architectural-boundaries",
      "text": "2. Support Matrix & Architectural Boundaries",
      "level": 2
    },
    {
      "id": "transactions-&-schema-migrations",
      "text": "Transactions & Schema Migrations",
      "level": 3
    },
    {
      "id": "3-core-database-primitives-@rovixjsdatabase",
      "text": "3. Core Database Primitives (`@rovixjs/database`)",
      "level": 2
    },
    {
      "id": "4-multi-connection-registry-&-readiness-health-probe-example",
      "text": "4. Multi-Connection Registry & Readiness Health Probe Example",
      "level": 2
    },
    {
      "id": "5-common-mistakes-to-avoid",
      "text": "5. Common Mistakes to Avoid",
      "level": 2
    },
    {
      "id": "6-next-steps",
      "text": "6. Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. What Is This & Why Does It Exist (`ADR-017`, `ADR-031`)?",
      "text": "Database pools and ODM connections hold sockets, file descriptors, and background heartbeats that must open reliably during startup, fail cleanly when misconfigured, never leak credentials in logs, and drain before exit."
    },
    {
      "text": "Following **ADR-017 (ORM Independence)**, `@rovixjs/database` does **not** wrap your ORM in a proprietary query facade or lowest-common-denominator repository class. Instead, it manages **connection lifecycle, DI tokens, secret redaction, and health checks** while injecting native ORM clients (`Drizzle`, `PrismaClient`, `Mongoose Connection`/`Model`) directly into your services."
    },
    {
      "title": "2. Support Matrix & Architectural Boundaries",
      "table": {
        "headers": [
          "Engine / Package",
          "Status",
          "Package / Pattern",
          "Capabilities & Notes"
        ],
        "rows": [
          [
            "**Drizzle ORM** (`pg`, `mysql2`, `better-sqlite3`, custom)",
            "**Implemented** (`0.0.0`, private)",
            "`@rovixjs/db-drizzle`",
            "Adapter/feature DI, native client access, optional failure resilience, Core LIFO close."
          ],
          [
            "**Prisma Client** (PostgreSQL, MySQL, SQLite, MongoDB)",
            "**Implemented** (`0.0.0`, private)",
            "`@rovixjs/db-prisma`",
            "`$connect`/`$disconnect`, health pings, secret redaction, native `PrismaClient` DI."
          ],
          [
            "**Mongoose ODM** (MongoDB)",
            "**Implemented** (`0.0.0`, private)",
            "`@rovixjs/db-mongoose`",
            "Isolated connections, per-model DI tokens (`getMongooseModelToken`), health pings."
          ],
          [
            "**Raw Drivers (`pg`, `mysql2`, Redis clients)**",
            "**Pattern-Supported**",
            "`@rovixjs/core` `defineProvider({ factory, dispose })`",
            "Manual pool registration participates directly in Core LIFO disposal."
          ],
          [
            "**TypeORM / MikroORM adapters**",
            "**Planned / Deferred** (`ADR-031`)",
            "`@rovixjs/db-typeorm`, `@rovixjs/db-mikroorm`",
            "Planned with decorator-free `EntitySchema` support; no workspace package exists yet."
          ],
          [
            "**`@rovixjs/cache`**",
            "**Planned / Deferred** (`PKG-014`)",
            "—",
            "No workspace package exists yet; register cache clients via `defineProvider`."
          ],
          [
            "**Decorator/Reflection ORM usage (`@Entity()`, `reflect-metadata`)**",
            "**Unsupported** (`ADR-001`, `ADR-029`)",
            "—",
            "Contrary to RovixJS zero-decorator and zero-reflection core principles."
          ]
        ]
      }
    },
    {
      "title": "Transactions & Schema Migrations",
      "list": [
        "**Transactions**: `@rovixjs/database` defines shared TypeScript contract interfaces (`DatabaseTransactional`, `TransactionOptions`, `IsolationLevel`). Actual runtime transactions execute through your ORM's native API (`db.transaction(...)` in Drizzle, `prisma.$transaction(...)` in Prisma, `connection.startSession()` in Mongoose).",
        "**Migrations**: RovixJS does not implement a custom `rovix migrate` wrapper (`ADR-031`, `ADR-032`). Run native ORM CLI tools directly (`npx drizzle-kit migrate`, `npx prisma migrate deploy`, etc.)."
      ]
    },
    {
      "title": "3. Core Database Primitives (`@rovixjs/database`)",
      "table": {
        "headers": [
          "Export",
          "Purpose"
        ],
        "rows": [
          [
            "`getDatabaseToken<T>(name = \"default\")`",
            "Returns a cached branded `Token<T>` (`database.client.<name>`) for the native ORM client."
          ],
          [
            "`getDatabaseConnectionToken<T>(name = \"default\")`",
            "Returns a cached branded `Token<DatabaseConnection<T>>` (`database.connection.<name>`)."
          ],
          [
            "`DatabaseRegistry` (`createDatabaseRegistry`)",
            "Manages multiple named database registrations and compiles them via `registry.toFeature()` into one DI feature."
          ],
          [
            "`createDatabaseFeature` (`defineDatabaseFeature`)",
            "Creates a Core DI feature wrapping any custom `DatabaseAdapter` with LIFO disposal and `optional` fallback mode."
          ],
          [
            "`createDatabaseHealthChecker(connections)`",
            "Aggregates `check(name?, signal?)` and `checkAll(signal?)` returning `{ status: \"healthy\" | \"degraded\" | \"unhealthy\" | \"unavailable\", ... }`."
          ],
          [
            "`redactDatabaseUrl` / `redactDatabaseSecrets` / `redactDatabaseError`",
            "Masks passwords/credentials in connection URIs (`postgres://user:[REDACTED]@...`) before errors reach logs."
          ],
          [
            "`createMockDatabaseAdapter`",
            "Built-in mock adapter for offline unit/integration testing without a live database server."
          ]
        ]
      }
    },
    {
      "title": "4. Multi-Connection Registry & Readiness Health Probe Example",
      "code": {
        "id": "database-integration-code-1",
        "language": "typescript",
        "filename": "database-integration-1.ts",
        "content": "import {\n  createDatabaseHealthChecker,\n  createDatabaseRegistry,\n  createMockDatabaseAdapter,\n  getDatabaseConnectionToken,\n  getDatabaseToken,\n  redactDatabaseUrl,\n  type DatabaseConnection,\n} from \"@rovixjs/database\";\nimport { createNodeHttpApplication } from \"@rovixjs/node\";\n\n// 1. Register one or more named database connections\nconst registry = createDatabaseRegistry();\n\nconst primaryAdapter = createMockDatabaseAdapter({ kind: \"sql\", name: \"primary\" });\nconst replicaAdapter = createMockDatabaseAdapter({ kind: \"sql\", name: \"analytics\" });\n\nregistry\n  .register({\n    name: \"primary\",\n    adapter: primaryAdapter,\n    options: { url: process.env[\"DATABASE_URL\"] ?? \"postgresql://user:pass@localhost:5432/app\" },\n  })\n  .register({\n    name: \"analytics\",\n    adapter: replicaAdapter,\n    optional: true, // Unavailable connections return an error-throwing proxy instead of crashing boot\n    options: { url: process.env[\"ANALYTICS_URL\"] },\n  });\n\nconst PRIMARY_CONN = getDatabaseConnectionToken(\"primary\");\nconst ANALYTICS_CONN = getDatabaseConnectionToken(\"analytics\");\nconst PRIMARY_CLIENT = getDatabaseToken(\"primary\");\n\nexport const app = createNodeHttpApplication({\n  features: [registry.toFeature({ name: \"databases\" })],\n  routes: (r) => {\n    r.get(\"/health/live\", (ctx) => ctx.json({ status: \"ok\" }));\n\n    r.get(\"/health/ready\", async (ctx) => {\n      const container = app.container;\n      const conns: DatabaseConnection[] = container\n        ? [container.get(PRIMARY_CONN), container.get(ANALYTICS_CONN)]\n        : [];\n      const health = await createDatabaseHealthChecker(conns).checkAll();\n      const ready =\n        app.state === \"ready\" &&\n        app.server.state === \"listening\" &&\n        health.status !== \"unhealthy\";\n\n      return ctx.json(\n        {\n          ready,\n          dbStatus: health.status,\n          healthyConnections: health.healthyConnections,\n          totalConnections: health.totalConnections,\n        },\n        ready ? 200 : 503,\n      );\n    });\n\n    r.get(\"/api/db-check\", (ctx) => {\n      const client = app.container?.get(PRIMARY_CLIENT);\n      const masked = redactDatabaseUrl(\"postgresql://admin:supersecret@db.internal:5432/prod\");\n      return ctx.json({ connected: Boolean(client), sanitizedExampleUrl: masked });\n    });\n  },\n});",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "5. Common Mistakes to Avoid",
      "list": [
        "**Checking database connectivity in `/health/live`**: Liveness probes should only verify the Node event loop responds (`200 { status: \"ok\" }`); checking DB in `/health/live` triggers container restart loops during transient DB failovers (`ADR-032`). Put database pings in `/health/ready`.",
        "**Logging raw connection strings on error**: Always pass connection errors/URIs through `redactDatabaseUrl` or `redactDatabaseError`.",
        "**Assuming `optional: true` silently ignores missing DB at query time**: `optional: true` allows startup to finish when a DB is down, wrapping the client in an unavailable proxy (`createUnavailableConnection`) that throws `DatabaseConnectionError` if queried."
      ]
    },
    {
      "title": "6. Next Steps",
      "list": [
        "[Drizzle ORM Guide](/docs/drizzle-orm)",
        "[Prisma ORM Guide](/docs/prisma-orm)",
        "[Mongoose ODM Guide](/docs/mongoose-odm)"
      ]
    }
  ]
};

export default doc;
