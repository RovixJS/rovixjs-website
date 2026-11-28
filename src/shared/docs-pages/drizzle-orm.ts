// AUTO-GENERATED from docs/database/DRIZZLE_ORM.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "drizzle-orm",
  "title": "Drizzle ORM Guide",
  "section": "Database",
  "description": "Using @rovixjs-internal/db-drizzle for PostgreSQL, MySQL, and SQLite with getDrizzleToken(), lifecycle cleanup, and health checks.",
  "keywords": [
    "drizzle",
    "postgresql",
    "mysql",
    "sqlite",
    "getDrizzleToken",
    "createDrizzleFeature"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-learn-why-@rovixjs-internaldb-drizzle-exists",
      "text": "1. Learn: Why `@rovixjs-internal/db-drizzle` Exists",
      "level": 2
    },
    {
      "id": "2-explore-api-exported-contracts-@rovixjs-internaldb-drizzle",
      "text": "2. Explore API: Exported Contracts (`@rovixjs-internal/db-drizzle`)",
      "level": 2
    },
    {
      "id": "3-quick-start-with-drizzle-orm-+-pg-peers",
      "text": "3. Quick Start (With `drizzle-orm` + `pg` Peers)",
      "level": 2
    },
    {
      "id": "4-runnable-examples-zero-external-db-required",
      "text": "4. Runnable Examples (Zero External DB Required)",
      "level": 2
    },
    {
      "id": "example-1-feature-lifecycle-&-close-teardown-verification",
      "text": "Example 1: Feature Lifecycle & `close()` Teardown Verification",
      "level": 3
    },
    {
      "id": "example-2-injecting-getdrizzletoken-into-class-services",
      "text": "Example 2: Injecting `getDrizzleToken()` into Class Services",
      "level": 3
    },
    {
      "id": "5-practice-transactions-&-troubleshooting",
      "text": "5. Practice, Transactions & Troubleshooting",
      "level": 2
    },
    {
      "id": "5b-dialect-configurations-&-migration-workflow-postgresql-mysql-sqlite",
      "text": "5B. Dialect Configurations & Migration Workflow (PostgreSQL, MySQL, SQLite)",
      "level": 2
    },
    {
      "id": "postgresql-node-postgres-+-pg",
      "text": "PostgreSQL (`node-postgres` + `pg`)",
      "level": 3
    },
    {
      "id": "mysql-mysql2promise",
      "text": "MySQL (`mysql2/promise`)",
      "level": 3
    },
    {
      "id": "sqlite-better-sqlite3",
      "text": "SQLite (`better-sqlite3`)",
      "level": 3
    },
    {
      "id": "step-by-step-drizzle-kit-migrations",
      "text": "Step-by-Step Drizzle Kit Migrations",
      "level": 3
    },
    {
      "id": "6-next-steps",
      "text": "6. Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. Learn: Why `@rovixjs-internal/db-drizzle` Exists",
      "text": "`@rovixjs-internal/db-drizzle` connects Drizzle ORM (`drizzle-orm/node-postgres`, `drizzle-orm/mysql2`, `drizzle-orm/better-sqlite3`) into RovixJS's DI container, health probes, secret redaction, and reverse-order shutdown (`ADR-017`, `ADR-031`) while leaving Drizzle's native schema and query builder 100% untouched."
    },
    {
      "callout": {
        "type": "note",
        "text": "**Optional Peer Dependencies**: Production usage requires installing `drizzle-orm` and your SQL driver (`pg`, `mysql2`, or `better-sqlite3`) plus `drizzle-kit` for migrations. Structural mocks matching `DrizzleDatabaseLike` run with zero database server."
      }
    },
    {
      "title": "2. Explore API: Exported Contracts (`@rovixjs-internal/db-drizzle`)",
      "table": {
        "headers": [
          "Export",
          "Purpose"
        ],
        "rows": [
          [
            "`createDrizzleFeature(options)` (`defineDrizzleFeature`)",
            "Builds a global Core `FeatureDefinition` binding both `getDrizzleToken(name)` and `getDrizzleConnectionToken(name)`."
          ],
          [
            "`createDrizzleAdapter(options)`",
            "Creates a reusable `DatabaseAdapter` for `DatabaseRegistry`."
          ],
          [
            "`getDrizzleToken<T>(name = \"default\")`",
            "Returns the typed DI `Token<T>` (`database.client.<name>`). *(There is no static `DRIZZLE_TOKEN` constant export; call `getDrizzleToken(\"...\")`.)*"
          ],
          [
            "`getDrizzleConnectionToken<T>(name = \"default\")`",
            "Returns `Token<DatabaseConnection<T>>` for readiness health pings."
          ],
          [
            "`getDrizzleClient<T>(container, name = \"default\")`",
            "Resolves the Drizzle instance and throws `DatabaseConnectionError` if `optional: true` startup left it unavailable."
          ],
          [
            "`isDrizzleClientAvailable(client)`",
            "Type guard distinguishing connected clients from `createUnavailableDrizzleClient`."
          ]
        ]
      }
    },
    {
      "title": "3. Quick Start (With `drizzle-orm` + `pg` Peers)",
      "text": "Pass a factory returning `{ db, close }` so `app.shutdown()` drains and closes the underlying driver pool cleanly:"
    },
    {
      "text": "**File:** `src/drizzle-quickstart.example.ts`",
      "code": {
        "id": "drizzle-orm-code-1",
        "language": "typescript",
        "filename": "src/drizzle-quickstart.example.ts",
        "content": "import { Pool } from \"pg\";\nimport { drizzle } from \"drizzle-orm/node-postgres\";\nimport { createDrizzleFeature, getDrizzleToken } from \"@rovixjs-internal/db-drizzle\";\nimport { createApplication } from \"@rovixjs-internal/node\";\n\nconst DB_TOKEN = getDrizzleToken<ReturnType<typeof drizzle>>(\"default\");\n\nconst drizzleFeature = createDrizzleFeature({\n  name: \"default\",\n  db: (opts) => {\n    const pool = new Pool({ connectionString: opts?.datasourceUrl });\n    const db = drizzle(pool);\n    return {\n      db,\n      close: () => pool.end(),\n    };\n  },\n  options: { datasourceUrl: process.env[\"DATABASE_URL\"] },\n});\n\nconst app = createApplication({ bodyParser: true, features: [drizzleFeature] });\n\napp.get(\"/health/db\", async (ctx) => {\n  const db = app.container!.get(DB_TOKEN);\n  await db.execute(\"SELECT 1\");\n  return ctx.json({ ok: true });\n});\n\nconst addr = await app.listen(0, \"127.0.0.1\");\nconsole.log(`Listening on http://${addr.host}:${String(addr.port)}`);\nawait app.shutdown();",
        "executable": false,
        "verificationType": "compile",
        "requiresExternal": true,
        "verificationNotes": "Compile-verified TypeScript snippet using installed/structural peer definitions"
      }
    },
    {
      "title": "4. Runnable Examples (Zero External DB Required)"
    },
    {
      "title": "Example 1: Feature Lifecycle & `close()` Teardown Verification",
      "headingLevel": 3,
      "text": "**File:** `src/drizzle-structural.ts`",
      "code": {
        "id": "drizzle-orm-code-2",
        "language": "typescript",
        "filename": "src/drizzle-structural.ts",
        "content": "import { defineFeature, type FeatureHandlerContext } from \"@rovixjs-internal/core\";\nimport {\n  createDrizzleFeature,\n  getDrizzleClient,\n  isDrizzleClientAvailable,\n  type DrizzleDatabaseLike,\n} from \"@rovixjs-internal/db-drizzle\";\nimport {\n  createApplication,\n  readJsonBody,\n  type NodeHttpRequest,\n  type RouteContext,\n} from \"@rovixjs-internal/node\";\n\ninterface MemoryDrizzle extends DrizzleDatabaseLike {\n  readonly records: Array<{ readonly title: string }>;\n}\n\nlet poolClosed = false;\nconst memoryDb: MemoryDrizzle = {\n  records: [],\n  async execute() {\n    return { ok: 1 };\n  },\n};\n\nconst dbFeature = createDrizzleFeature<MemoryDrizzle>({\n  name: \"default\",\n  db: () => ({\n    db: memoryDb,\n    close: () => {\n      poolClosed = true;\n    },\n  }),\n});\n\nconst notesFeature = defineFeature<{ readonly db: MemoryDrizzle }>({\n  name: \"notes\",\n  dependencies: [dbFeature],\n  context: (c) => ({ db: getDrizzleClient<MemoryDrizzle>(c, \"default\") }),\n  routes: {\n    routes: {\n      \"POST /notes\": async (\n        ctx: FeatureHandlerContext<{ readonly db: MemoryDrizzle }, RouteContext<NodeHttpRequest>>,\n      ) => {\n        const body = await readJsonBody<{ title?: unknown }>(ctx.request);\n        const title = typeof body?.title === \"string\" ? body.title : \"Untitled\";\n        ctx.context.db.records.push({ title });\n        return ctx.json({ saved: title, available: isDrizzleClientAvailable(ctx.context.db) }, 201);\n      },\n    },\n  },\n});\n\nconst app = createApplication({ bodyParser: true, features: [dbFeature, notesFeature] });\nconst addr = await app.listen(0, \"127.0.0.1\");\nconst res = await fetch(`http://${addr.host}:${String(addr.port)}/notes`, {\n  method: \"POST\",\n  headers: { \"content-type\": \"application/json\" },\n  body: JSON.stringify({ title: \"Drizzle lifecycle note\" }),\n});\nconsole.log(res.status, await res.json());\nawait app.shutdown();\nconsole.log(\"Pool closed at shutdown:\", poolClosed);",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "title": "Example 2: Injecting `getDrizzleToken()` into Class Services",
      "headingLevel": 3,
      "text": "**File:** `src/health-service-drizzle.ts`",
      "code": {
        "id": "drizzle-orm-code-3",
        "language": "typescript",
        "filename": "src/health-service-drizzle.ts",
        "content": "import { defineProvider, type ProviderDefinition } from \"@rovixjs-internal/core\";\nimport {\n  createDrizzleFeature,\n  getDrizzleToken,\n  type DrizzleDatabaseLike,\n} from \"@rovixjs-internal/db-drizzle\";\nimport { createNodeHttpApplication } from \"@rovixjs-internal/node\";\n\nexport const PRIMARY_DB_TOKEN = getDrizzleToken<DrizzleDatabaseLike>(\"primary\");\n\nexport function createPrimaryDatabaseFeature(connectionString: string) {\n  return createDrizzleFeature<DrizzleDatabaseLike>({\n    name: \"primary\",\n    token: PRIMARY_DB_TOKEN,\n    options: { url: connectionString },\n    db: async () => ({\n      db: {\n        execute: async () => ({ rows: [{ ok: 1 }] }),\n      },\n      close: async () => {\n        // Call await pool.end() here when backed by pg/mysql2\n      },\n    }),\n    ping: async (db) => {\n      await db.execute?.(\"SELECT 1\");\n    },\n  });\n}\n\nexport class HealthService {\n  static readonly inject = [PRIMARY_DB_TOKEN] as const;\n  private readonly db: DrizzleDatabaseLike;\n\n  constructor(db: DrizzleDatabaseLike) {\n    this.db = db;\n  }\n\n  async checkSql(): Promise<boolean> {\n    await this.db.execute?.(\"SELECT 1\");\n    return true;\n  }\n}\n\nexport const app = createNodeHttpApplication({\n  features: [createPrimaryDatabaseFeature(\"postgresql://user:pass@localhost:5432/app\")],\n  providers: [\n    defineProvider({\n      provide: HealthService,\n      inject: [PRIMARY_DB_TOKEN],\n      useClass: HealthService,\n    }) as ProviderDefinition,\n  ],\n  routes: (r) => {\n    r.get(\"/api/sql-ping\", async (ctx) => {\n      const svc = app.container?.get(HealthService);\n      return ctx.json({ sqlOk: await svc?.checkSql() });\n    });\n  },\n});",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "5. Practice, Transactions & Troubleshooting",
      "list": [
        "**Practice**: Update `createDrizzleFeature` to return an async factory that rejects and set `optional: true`; verify `isDrizzleClientAvailable(client)` handles degraded mode while `getDrizzleClient(container)` throws `DatabaseConnectionError`.",
        "**Transactions & Migrations**: Use Drizzle's native `await db.transaction(async (tx) => { ... })`, `drizzle.config.ts`, and `drizzle-kit generate` / `drizzle-kit migrate`.",
        "**Troubleshooting**: If PostgreSQL/MySQL connections keep Node's event loop alive after `await app.shutdown()`, confirm your factory returns `{ db, close: () => pool.end() }` rather than a bare `drizzle(pool)` instance."
      ]
    },
    {
      "title": "5B. Dialect Configurations & Migration Workflow (PostgreSQL, MySQL, SQLite)",
      "text": "When scaffolding with `create-rovixjs --starter database --database drizzle --dialect <postgresql|mysql|sqlite>`, RovixJS generates matching driver imports, schema tables, and `drizzle.config.ts`:"
    },
    {
      "title": "PostgreSQL (`node-postgres` + `pg`)",
      "headingLevel": 3,
      "code": {
        "id": "drizzle-orm-code-4",
        "language": "typescript",
        "filename": "drizzle-orm-4.ts",
        "content": "import { Pool } from \"pg\";\nimport { drizzle } from \"drizzle-orm/node-postgres\";\nimport { createDrizzleFeature } from \"@rovixjs-internal/db-drizzle\";\n\nexport const pgDatabaseFeature = createDrizzleFeature({\n  global: true,\n  db: (opts) => {\n    const pool = new Pool({ connectionString: opts?.datasourceUrl ?? process.env[\"DATABASE_URL\"] });\n    return { db: drizzle(pool), client: pool, close: () => pool.end() };\n  },\n  ping: (db) => db.execute?.(\"SELECT 1\"),\n});",
        "executable": false,
        "verificationType": "compile",
        "requiresExternal": true,
        "verificationNotes": "Compile-verified TypeScript snippet using installed/structural peer definitions"
      }
    },
    {
      "title": "MySQL (`mysql2/promise`)",
      "headingLevel": 3,
      "code": {
        "id": "drizzle-orm-code-5",
        "language": "typescript",
        "filename": "drizzle-orm-5.ts",
        "content": "import mysql from \"mysql2/promise\";\nimport { drizzle } from \"drizzle-orm/mysql2\";\nimport { createDrizzleFeature } from \"@rovixjs-internal/db-drizzle\";\n\nexport const mysqlDatabaseFeature = createDrizzleFeature({\n  global: true,\n  db: async (opts) => {\n    const pool = mysql.createPool(opts?.datasourceUrl ?? process.env[\"DATABASE_URL\"] ?? \"\");\n    return { db: drizzle(pool), client: pool, close: () => pool.end() };\n  },\n  ping: (db) => db.execute?.(\"SELECT 1\"),\n});",
        "executable": false,
        "verificationType": "compile",
        "requiresExternal": true,
        "verificationNotes": "Compile-verified TypeScript snippet using installed/structural peer definitions"
      }
    },
    {
      "title": "SQLite (`better-sqlite3`)",
      "headingLevel": 3,
      "code": {
        "id": "drizzle-orm-code-6",
        "language": "typescript",
        "filename": "drizzle-orm-6.ts",
        "content": "import Database from \"better-sqlite3\";\nimport { drizzle } from \"drizzle-orm/better-sqlite3\";\nimport { createDrizzleFeature } from \"@rovixjs-internal/db-drizzle\";\n\nexport const sqliteDatabaseFeature = createDrizzleFeature({\n  global: true,\n  db: (opts) => {\n    const sqlite = new Database(opts?.datasourceUrl ?? \"./data/app.db\");\n    return { db: drizzle(sqlite), client: sqlite, close: () => { sqlite.close(); } };\n  },\n  ping: (db) => db.execute?.(\"SELECT 1\"),\n});",
        "executable": false,
        "verificationType": "compile",
        "requiresExternal": true,
        "verificationNotes": "Compile-verified TypeScript snippet using installed/structural peer definitions"
      }
    },
    {
      "title": "Step-by-Step Drizzle Kit Migrations",
      "headingLevel": 3,
      "code": {
        "id": "drizzle-orm-code-7",
        "language": "bash",
        "content": "# 1. Inspect generated drizzle.config.ts (schema: \"./src/database/schema.ts\", out: \"./drizzle\")\nnpx drizzle-kit generate\n# 2. Apply pending SQL migrations to target DATABASE_URL\nnpx drizzle-kit migrate\n# 3. Inspect local data visually in Drizzle Studio\nnpx drizzle-kit studio",
        "executable": false,
        "verificationType": "none",
        "skipReason": "shell-workflow",
        "verificationNotes": "Shell/curl/container workflow reference command"
      }
    },
    {
      "title": "6. Next Steps",
      "list": [
        "[Complete Users CRUD Tutorial](/docs/crud-tutorial) — Pair the Users CRUD feature architecture with the `DrizzleRepository` from Section 4.",
        "[Database Error Translation](/docs/database-error-translation-guide) — Translate SQL constraint codes (`23505`, `23503`) into HTTP `400`/`409`."
      ]
    }
  ]
};

export default doc;
