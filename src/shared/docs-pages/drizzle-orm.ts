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
      "id": "1-what-is-this-&-why-does-it-exist",
      "text": "1. What Is This & Why Does It Exist?",
      "level": 2
    },
    {
      "id": "2-exported-api-@rovixjsdb-drizzle",
      "text": "2. Exported API (`@rovixjs/db-drizzle`)",
      "level": 2
    },
    {
      "id": "3-complete-drizzle-feature-&-di-service-example",
      "text": "3. Complete Drizzle Feature & DI Service Example",
      "level": 2
    },
    {
      "id": "4-transactions-&-migrations-native-drizzle",
      "text": "4. Transactions & Migrations (Native Drizzle)",
      "level": 2
    },
    {
      "id": "5-next-steps",
      "text": "5. Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. What Is This & Why Does It Exist?",
      "text": "`@rovixjs/db-drizzle` integrates Drizzle ORM (`drizzle-orm/node-postgres`, `drizzle-orm/mysql2`, `drizzle-orm/better-sqlite3`, etc.) cleanly into RovixJS's DI container and reverse-order lifecycle cleanup (`ADR-017`, `ADR-031`) while leaving Drizzle's native query builder 100% untouched."
    },
    {
      "title": "2. Exported API (`@rovixjs/db-drizzle`)",
      "table": {
        "headers": [
          "Export",
          "Purpose"
        ],
        "rows": [
          [
            "`createDrizzleFeature(options)` (`defineDrizzleFeature`)",
            "Builds a Core `FeatureDefinition` providing both the Drizzle client token (`getDrizzleToken(name)`) and connection token (`getDrizzleConnectionToken(name)`)."
          ],
          [
            "`createDrizzleAdapter(options)`",
            "Creates a reusable `DatabaseAdapter` for `DatabaseRegistry`."
          ],
          [
            "`getDrizzleToken<T>(name = \"default\")`",
            "Returns the typed DI `Token<T>` for a named Drizzle instance. *(Note: No static `DRIZZLE_TOKEN` constant is exported; call `getDrizzleToken(\"...\")`.)*"
          ],
          [
            "`getDrizzleConnectionToken<T>(name = \"default\")`",
            "Returns the `DatabaseConnection<T>` token (for health pings)."
          ],
          [
            "`getDrizzleClient<T>(container, name = \"default\")`",
            "Resolves a Drizzle client from a DI `Container` and throws `DatabaseConnectionError` if `optional: true` startup left it unavailable."
          ],
          [
            "`isDrizzleClientAvailable(client)`",
            "Type guard checking whether a resolved client is connected rather than `createUnavailableDrizzleClient`."
          ]
        ]
      }
    },
    {
      "title": "3. Complete Drizzle Feature & DI Service Example",
      "code": {
        "id": "drizzle-orm-code-1",
        "language": "typescript",
        "filename": "drizzle-orm-1.ts",
        "content": "import { defineProvider } from \"@rovixjs/core\";\nimport { createDrizzleFeature, getDrizzleToken } from \"@rovixjs/db-drizzle\";\nimport { createNodeHttpApplication } from \"@rovixjs/node\";\nimport type { DrizzleDatabaseLike } from \"@rovixjs/db-drizzle\";\n// In a real app with pg + drizzle-orm installed:\n// import { Pool } from \"pg\";\n// import { drizzle, type NodePgDatabase } from \"drizzle-orm/node-postgres\";\n\n// 1. Create a typed DI token for your Drizzle client\nexport const PRIMARY_DB_TOKEN = getDrizzleToken<DrizzleDatabaseLike>(\"primary\");\n\n// 2. Wire the Drizzle feature (factory form receives connectionOptions)\nexport function createPrimaryDatabaseFeature(connectionString: string) {\n  return createDrizzleFeature<DrizzleDatabaseLike>({\n    name: \"primary\",\n    token: PRIMARY_DB_TOKEN,\n    options: { url: connectionString },\n    // Provide `db` as an instance, { db, client, close }, or async factory:\n    db: async () => {\n      // Example with pg Pool + drizzle-orm:\n      // const pool = new Pool({ connectionString });\n      // const db = drizzle(pool, { schema });\n      // return { db, client: pool, close: async () => { await pool.end(); } };\n      return {\n        db: {\n          execute: async (_query: unknown) => ({ rows: [{ ok: 1 }] }),\n        },\n        close: async () => {\n          // Close underlying driver pool during app.shutdown()\n        },\n      };\n    },\n    ping: async (db) => {\n      await db.execute?.(\"SELECT 1\");\n    },\n  });\n}\n\n// 3. Inject natively via static readonly inject\nexport class HealthService {\n  static readonly inject = [PRIMARY_DB_TOKEN] as const;\n\n  constructor(private readonly db: DrizzleDatabaseLike) {}\n\n  async checkSql(): Promise<boolean> {\n    await this.db.execute?.(\"SELECT 1\");\n    return true;\n  }\n}\n\nexport const app = createNodeHttpApplication({\n  features: [createPrimaryDatabaseFeature(\"postgresql://user:pass@localhost:5432/app\")],\n  providers: [\n    defineProvider<unknown>({\n      provide: HealthService,\n      inject: [PRIMARY_DB_TOKEN],\n      useClass: HealthService,\n    }),\n  ],\n  routes: (r) => {\n    r.get(\"/api/sql-ping\", async (ctx) => {\n      const svc = app.container?.get(HealthService);\n      return ctx.json({ sqlOk: await svc?.checkSql() });\n    });\n  },\n});",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "4. Transactions & Migrations (Native Drizzle)",
      "list": [
        "**Transactions**: Use Drizzle's native `await db.transaction(async (tx) => { ... })`.",
        "**Migrations**: Use `drizzle.config.ts` and native `drizzle-kit generate` / `drizzle-kit migrate` scripts (generated automatically by `create-rovixjs --starter database --database drizzle`)."
      ]
    },
    {
      "title": "5. Next Steps",
      "list": [
        "[Complete Users CRUD Tutorial](/docs/crud-tutorial) — Build a complete CRUD API with Drizzle.",
        "[Database Error Translation](/docs/database-error-translation-guide) — Convert PostgreSQL/MySQL constraint errors into clean HTTP 400/409 responses."
      ]
    }
  ]
};

export default doc;
