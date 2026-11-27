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
      "id": "1-learn-managed-prismaclient-lifecycle-adr-017-adr-031",
      "text": "1. Learn: Managed `PrismaClient` Lifecycle (`ADR-017`, `ADR-031`)",
      "level": 2
    },
    {
      "id": "2-explore-api-exported-contracts-@rovixjs-internaldb-prisma",
      "text": "2. Explore API: Exported Contracts (`@rovixjs-internal/db-prisma`)",
      "level": 2
    },
    {
      "id": "3-quick-start-with-@prismaclient-peer",
      "text": "3. Quick Start (With `@prisma/client` Peer)",
      "level": 2
    },
    {
      "id": "4-runnable-structural-examples-zero-external-db-required",
      "text": "4. Runnable Structural Examples (Zero External DB Required)",
      "level": 2
    },
    {
      "id": "example-1-availability-check-&-clean-$disconnect",
      "text": "Example 1: Availability Check & Clean `$disconnect()`",
      "level": 3
    },
    {
      "id": "example-2-injecting-prisma-into-class-services",
      "text": "Example 2: Injecting Prisma into Class Services",
      "level": 3
    },
    {
      "id": "5-practice-transactions-&-troubleshooting",
      "text": "5. Practice, Transactions & Troubleshooting",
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
      "title": "1. Learn: Managed `PrismaClient` Lifecycle (`ADR-017`, `ADR-031`)",
      "text": "`@rovixjs-internal/db-prisma` manages `PrismaClient` connection (`$connect()`), graceful disconnection (`$disconnect()`) during Core shutdown, secret-redacted startup diagnostics, optional degraded startup, and health checks — without wrapping Prisma's generated type-safe queries."
    },
    {
      "callout": {
        "type": "note",
        "text": "**Optional Peer Dependency**: Production apps must install `@prisma/client` and run `prisma generate`. Structurally compatible mock clients implementing `PrismaClientLike` (`$connect`, `$disconnect`) compile and run cleanly for local tests."
      }
    },
    {
      "title": "2. Explore API: Exported Contracts (`@rovixjs-internal/db-prisma`)",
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
            "Returns the typed DI `Token<T>` (`database.client.<name>`). *(Call `getPrismaToken(\"...\")`; no static `PRISMA_TOKEN` constant is exported.)*"
          ],
          [
            "`getPrismaConnectionToken<T>(name = \"default\")`",
            "Returns `Token<DatabaseConnection<T>>` for readiness probes."
          ],
          [
            "`getPrismaClient<T>(container, name = \"default\")`",
            "Resolves the client and throws `DatabaseConnectionError` if `optional: true` startup left it unavailable."
          ],
          [
            "`isPrismaClientAvailable(client)`",
            "Checks whether a resolved `PrismaClient` connected cleanly rather than `createUnavailablePrismaClient`."
          ]
        ]
      }
    },
    {
      "title": "3. Quick Start (With `@prisma/client` Peer)",
      "text": "**File:** `src/prisma-quickstart.example.ts`",
      "code": {
        "id": "prisma-orm-code-1",
        "language": "typescript",
        "filename": "src/prisma-quickstart.example.ts",
        "content": "import { PrismaClient } from \"@prisma/client\";\nimport { createPrismaFeature, getPrismaToken } from \"@rovixjs-internal/db-prisma\";\nimport { createApplication } from \"@rovixjs-internal/node\";\n\nconst PRIMARY_PRISMA_TOKEN = getPrismaToken<PrismaClient>(\"default\");\n\nconst prismaFeature = createPrismaFeature({\n  client: () => new PrismaClient(),\n  name: \"default\",\n});\n\nconst app = createApplication({ features: [prismaFeature] });\n\napp.get(\"/health/db\", async (ctx) => {\n  const prisma = app.container!.get(PRIMARY_PRISMA_TOKEN);\n  await prisma.$queryRawUnsafe(\"SELECT 1\");\n  return ctx.json({ status: \"ok\" });\n});\n\nconst addr = await app.listen(0, \"127.0.0.1\");\nconsole.log(`Listening on http://${addr.host}:${String(addr.port)}`);\nawait app.shutdown();",
        "executable": false,
        "verificationType": "compile",
        "requiresExternal": true,
        "verificationNotes": "Compile-verified TypeScript snippet using installed/structural peer definitions"
      }
    },
    {
      "title": "4. Runnable Structural Examples (Zero External DB Required)"
    },
    {
      "title": "Example 1: Availability Check & Clean `$disconnect()`",
      "headingLevel": 3,
      "text": "**File:** `src/prisma-structural.ts`",
      "code": {
        "id": "prisma-orm-code-2",
        "language": "typescript",
        "filename": "src/prisma-structural.ts",
        "content": "import { defineFeature, type FeatureHandlerContext } from \"@rovixjs-internal/core\";\nimport {\n  createPrismaFeature,\n  getPrismaClient,\n  isPrismaClientAvailable,\n  type PrismaClientLike,\n} from \"@rovixjs-internal/db-prisma\";\nimport { createApplication, type NodeHttpRequest, type RouteContext } from \"@rovixjs-internal/node\";\n\nclass InMemoryPrisma implements PrismaClientLike {\n  connected = false;\n  async $connect() {\n    this.connected = true;\n  }\n  async $disconnect() {\n    this.connected = false;\n  }\n  async $queryRawUnsafe() {\n    return [{ ok: 1 }];\n  }\n}\n\nconst dbFeature = createPrismaFeature({ client: InMemoryPrisma, name: \"default\" });\n\nconst statusFeature = defineFeature<{ readonly prisma: InMemoryPrisma }>({\n  name: \"status\",\n  dependencies: [dbFeature],\n  context: (c) => ({ prisma: getPrismaClient<InMemoryPrisma>(c, \"default\") }),\n  routes: {\n    routes: {\n      \"GET /prisma-check\": (\n        ctx: FeatureHandlerContext<\n          { readonly prisma: InMemoryPrisma },\n          RouteContext<NodeHttpRequest>\n        >,\n      ) => {\n        return ctx.json({\n          available: isPrismaClientAvailable(ctx.context.prisma),\n          connected: ctx.context.prisma.connected,\n        });\n      },\n    },\n  },\n});\n\nconst app = createApplication({ features: [dbFeature, statusFeature] });\nconst addr = await app.listen(0, \"127.0.0.1\");\nconst res = await fetch(`http://${addr.host}:${String(addr.port)}/prisma-check`);\nconsole.log(res.status, await res.json());\nawait app.shutdown();",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "title": "Example 2: Injecting Prisma into Class Services",
      "headingLevel": 3,
      "text": "**File:** `src/prisma-service-di.ts`",
      "code": {
        "id": "prisma-orm-code-3",
        "language": "typescript",
        "filename": "src/prisma-service-di.ts",
        "content": "import { defineProvider, type ProviderDefinition } from \"@rovixjs-internal/core\";\nimport { createPrismaFeature, getPrismaToken, type PrismaClientLike } from \"@rovixjs-internal/db-prisma\";\nimport { createNodeHttpApplication } from \"@rovixjs-internal/node\";\n\nexport const PRISMA_PRIMARY = getPrismaToken<PrismaClientLike>(\"primary\");\n\nclass ExamplePrismaClient implements PrismaClientLike {\n  async $connect() {}\n  async $disconnect() {}\n  async $queryRawUnsafe(_query: string, ..._values: readonly unknown[]) {\n    return [{ ok: 1 }];\n  }\n}\n\nexport class UsersService {\n  static readonly inject = [PRISMA_PRIMARY] as const;\n  private readonly prisma: PrismaClientLike;\n\n  constructor(prisma: PrismaClientLike) {\n    this.prisma = prisma;\n  }\n\n  async pingDatabase(): Promise<unknown> {\n    return this.prisma.$queryRawUnsafe?.(\"SELECT 1\");\n  }\n}\n\nexport const app = createNodeHttpApplication({\n  features: [\n    createPrismaFeature<PrismaClientLike>({\n      name: \"primary\",\n      token: PRISMA_PRIMARY,\n      client: ExamplePrismaClient,\n      options: {\n        url: process.env[\"DATABASE_URL\"],\n        log: [\"warn\", \"error\"],\n      },\n    }),\n  ],\n  providers: [\n    defineProvider({\n      provide: UsersService,\n      inject: [PRISMA_PRIMARY],\n      useClass: UsersService,\n    }) as ProviderDefinition,\n  ],\n  routes: (r) => {\n    r.get(\"/api/prisma-ping\", async (ctx) => {\n      const users = app.container?.get(UsersService);\n      return ctx.json({ ok: true, result: await users?.pingDatabase() });\n    });\n  },\n});",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "5. Practice, Transactions & Troubleshooting",
      "list": [
        "**Practice**: Pass `optional: true` and a failing `$connect()` factory into `createPrismaFeature`, boot the application, and confirm `isPrismaClientAvailable(client)` evaluates to `false` without crashing startup.",
        "**Transactions & Migrations**: Use `await prisma.$transaction(async (tx) => { ... })` directly and execute `npx prisma generate` / `npx prisma migrate deploy` directly (`ADR-031`).",
        "**Common Mistake**: Importing `createApplication` from `@rovixjs-internal/core` without `configuration` when expecting an HTTP server. Always import `createApplication` from `@rovixjs-internal/node` for HTTP APIs."
      ]
    },
    {
      "title": "6. Next Steps",
      "list": [
        "[Database Integration](/docs/database-integration) — Health check aggregation via `DatabaseRegistry`.",
        "[CLI & Generators](/docs/cli) — Generate `--starter database --database prisma` projects."
      ]
    }
  ]
};

export default doc;
