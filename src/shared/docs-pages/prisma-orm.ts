// AUTO-GENERATED from docs/database/PRISMA_ORM.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "prisma-orm",
  "title": "Prisma ORM Guide",
  "section": "Database",
  "description": "Connecting Prisma Client with createPrismaFeature(), getPrismaToken(), graceful $disconnect(), and native migrations.",
  "keywords": [
    "prisma",
    "getPrismaToken",
    "createPrismaFeature",
    "orm",
    "sql"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-what-is-this-&-why-does-it-exist",
      "text": "1. What Is This & Why Does It Exist?",
      "level": 2
    },
    {
      "id": "2-exported-api-@rovixjsdb-prisma",
      "text": "2. Exported API (`@rovixjs/db-prisma`)",
      "level": 2
    },
    {
      "id": "3-complete-prisma-feature-&-di-example",
      "text": "3. Complete Prisma Feature & DI Example",
      "level": 2
    },
    {
      "id": "4-transactions-&-migrations-native-prisma",
      "text": "4. Transactions & Migrations (Native Prisma)",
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
      "text": "`@rovixjs/db-prisma` manages `PrismaClient` connection (`$connect()`), graceful disconnection (`$disconnect()`) during Core shutdown, secret-redacted startup diagnostics, and health checks without wrapping Prisma's generated type-safe client APIs."
    },
    {
      "title": "2. Exported API (`@rovixjs/db-prisma`)",
      "table": {
        "headers": [
          "Export",
          "Purpose"
        ],
        "rows": [
          [
            "`createPrismaFeature(options)` (`definePrismaFeature`)",
            "Registers `DatabaseConnection<TClient>` and `TClient` providers as a Core `FeatureDefinition`."
          ],
          [
            "`createPrismaAdapter(options)`",
            "Creates a `DatabaseAdapter<TClient, PrismaConnectionOptions>` for `DatabaseRegistry`."
          ],
          [
            "`getPrismaToken<T>(name = \"default\")`",
            "Returns the typed DI `Token<T>` (`database.client.<name>`). *(Note: Call `getPrismaToken(\"...\")`; there is no static `PRISMA_TOKEN` constant export.)*"
          ],
          [
            "`getPrismaConnectionToken<T>(name = \"default\")`",
            "Returns `Token<DatabaseConnection<T>>` for health checks."
          ],
          [
            "`getPrismaClient<T>(container, name = \"default\")`",
            "Resolves the client and throws `DatabaseConnectionError` if unavailable (`optional: true`)."
          ],
          [
            "`isPrismaClientAvailable(client)`",
            "Checks if a resolved `PrismaClient` connected successfully."
          ]
        ]
      }
    },
    {
      "title": "3. Complete Prisma Feature & DI Example",
      "text": "`options.client` in `createPrismaFeature` accepts an instantiated `PrismaClient`, a constructor `PrismaClient`, or a factory `(opts) => PrismaClient`:",
      "code": {
        "id": "prisma-orm-code-1",
        "language": "typescript",
        "filename": "prisma-orm-1.ts",
        "content": "import { defineProvider } from \"@rovixjs/core\";\nimport { createPrismaFeature, getPrismaToken, type PrismaClientLike } from \"@rovixjs/db-prisma\";\nimport { createNodeHttpApplication } from \"@rovixjs/node\";\n// In a generated project with @prisma/client installed:\n// import { PrismaClient } from \"@prisma/client\";\n\nexport const PRISMA_PRIMARY = getPrismaToken<PrismaClientLike>(\"primary\");\n\n// Mock minimal PrismaClientLike shape (swap with real `PrismaClient` in your app)\nclass ExamplePrismaClient implements PrismaClientLike {\n  async $connect() {}\n  async $disconnect() {}\n  async $queryRawUnsafe(_query: string, ..._values: readonly unknown[]) {\n    return [{ ok: 1 }];\n  }\n}\n\nexport class UsersService {\n  static readonly inject = [PRISMA_PRIMARY] as const;\n\n  constructor(private readonly prisma: PrismaClientLike) {}\n\n  async pingDatabase(): Promise<unknown> {\n    return this.prisma.$queryRawUnsafe?.(\"SELECT 1\");\n  }\n}\n\nexport const app = createNodeHttpApplication({\n  features: [\n    createPrismaFeature<PrismaClientLike>({\n      name: \"primary\",\n      token: PRISMA_PRIMARY,\n      client: ExamplePrismaClient, // Constructor, instance, or factory\n      options: {\n        url: process.env[\"DATABASE_URL\"],\n        log: [\"warn\", \"error\"],\n      },\n    }),\n  ],\n  providers: [\n    defineProvider<unknown>({\n      provide: UsersService,\n      inject: [PRISMA_PRIMARY],\n      useClass: UsersService,\n    }),\n  ],\n  routes: (r) => {\n    r.get(\"/api/prisma-ping\", async (ctx) => {\n      const users = app.container?.get(UsersService);\n      return ctx.json({ ok: true, result: await users?.pingDatabase() });\n    });\n  },\n});\n\n// Start via app.listen() (never app.start())\n// await app.listen(3000, \"127.0.0.1\");",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "4. Transactions & Migrations (Native Prisma)",
      "list": [
        "**Transactions**: Use `await prisma.$transaction(async (tx) => { ... })` directly on your injected `PrismaClient`.",
        "**Migrations**: Run `npx prisma generate` and `npx prisma migrate dev` / `prisma migrate deploy` directly (`ADR-031`)."
      ]
    },
    {
      "title": "5. Next Steps",
      "list": [
        "[Database Integration](/docs/database-integration) — Explore multi-connection health checkers and secret redaction.",
        "[Production Deployment](/docs/deployment) — Configure shutdown deadlines and graceful `$disconnect()`."
      ]
    }
  ]
};

export default doc;
