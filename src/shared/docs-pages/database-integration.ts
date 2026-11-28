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
      "id": "1-learn-orm-independence-adr-017-adr-031",
      "text": "1. Learn: ORM Independence (`ADR-017`, `ADR-031`)",
      "level": 2
    },
    {
      "id": "native-client-ownership-required-vs-optional-boot-transactions-&-migrations",
      "text": "Native Client Ownership, Required vs. Optional Boot, Transactions & Migrations",
      "level": 3
    },
    {
      "id": "2-quick-start-zero-dependency-mock-adapter",
      "text": "2. Quick Start (Zero-Dependency Mock Adapter)",
      "level": 2
    },
    {
      "id": "3-explore-api-database-contracts-&-multi-connection-registry",
      "text": "3. Explore API: Database Contracts & Multi-Connection Registry",
      "level": 2
    },
    {
      "id": "core-exports-@rovixjs-internaldatabase",
      "text": "Core Exports (`@rovixjs-internal/database`)",
      "level": 3
    },
    {
      "id": "class-databaseregistry-createdatabaseregistry",
      "text": "Class: `DatabaseRegistry` (`createDatabaseRegistry`)",
      "level": 3
    },
    {
      "id": "adapter-package-summary",
      "text": "Adapter Package Summary",
      "level": 3
    },
    {
      "id": "4-practice-progressive-exercises",
      "text": "4. Practice: Progressive Exercises",
      "level": 2
    },
    {
      "id": "exercise-1-beginner-redact-connection-strings-in-diagnostics",
      "text": "Exercise 1 (Beginner): Redact Connection Strings in Diagnostics",
      "level": 3
    },
    {
      "id": "exercise-2-intermediate-aggregate-multi-connection-health-checker",
      "text": "Exercise 2 (Intermediate): Aggregate Multi-Connection Health Checker",
      "level": 3
    },
    {
      "id": "5-build-persistent-notes-api-mini-project",
      "text": "5. Build: Persistent Notes API Mini-Project",
      "level": 2
    },
    {
      "id": "objective",
      "text": "Objective",
      "level": 3
    },
    {
      "id": "complete-source-files",
      "text": "Complete Source Files",
      "level": 3
    },
    {
      "id": "6-common-mistakes-&-troubleshooting",
      "text": "6. Common Mistakes & Troubleshooting",
      "level": 2
    },
    {
      "id": "7-next-steps",
      "text": "7. Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. Learn: ORM Independence (`ADR-017`, `ADR-031`)",
      "text": "Many frameworks wrap database libraries in synthetic repository base classes or restrictive query builders. **RovixJS** intentionally avoids that (`ADR-017`). Instead, `@rovixjs-internal/database` manages **connection lifecycle, DI registration, startup rollback, health checks, credential redaction, and reverse shutdown** — while injecting your native **Drizzle**, **Prisma**, or **Mongoose** clients directly into services and features."
    },
    {
      "text": "Currently implemented workspace database packages:",
      "table": {
        "headers": [
          "Engine / Package",
          "Status",
          "Package / Pattern",
          "Capabilities & Notes"
        ],
        "rows": [
          [
            "**Core Contracts & Mock**",
            "**Implemented** (`0.0.0`)",
            "`@rovixjs-internal/database`",
            "Zero-dependency registry, health checker, URL/secret redaction, `createMockDatabaseAdapter`."
          ],
          [
            "**Drizzle ORM** (`pg`, `mysql2`, `better-sqlite3`)",
            "**Implemented** (`0.0.0`)",
            "`@rovixjs-internal/db-drizzle`",
            "Adapter/feature DI, native client access, optional degraded startup, pool teardown (`close()`)."
          ],
          [
            "**Prisma Client**",
            "**Implemented** (`0.0.0`)",
            "`@rovixjs-internal/db-prisma`",
            "`$connect`/`$disconnect`, ping checks, redaction, native `PrismaClient` DI."
          ],
          [
            "**Mongoose ODM** (MongoDB)",
            "**Implemented** (`0.0.0`)",
            "`@rovixjs-internal/db-mongoose`",
            "Isolated `createConnection()` instances, per-model DI tokens (`getMongooseModelToken`), shutdown cleanup."
          ],
          [
            "**Raw Drivers (`pg`, Redis clients)**",
            "**Pattern-Supported**",
            "`@rovixjs-internal/core` `defineProvider`",
            "Any client registered with `initialize`/`dispose` participates in Core LIFO disposal."
          ],
          [
            "**TypeORM / MikroORM adapters**",
            "**Planned / Deferred**",
            "`@rovixjs/db-typeorm`, `@rovixjs/db-mikroorm`",
            "Neither package exists in `packages/` today (`ADR-031`)."
          ]
        ]
      }
    },
    {
      "callout": {
        "type": "note",
        "text": "**Optional Peer Dependencies**: Production adapters require installing the corresponding ORM/driver (`drizzle-orm` + `pg`/`mysql2`/`better-sqlite3`, `@prisma/client`, or `mongoose`), whereas `@rovixjs-internal/database` and `createMockDatabaseAdapter` run with zero external dependencies."
      }
    },
    {
      "title": "Native Client Ownership, Required vs. Optional Boot, Transactions & Migrations",
      "headingLevel": 3,
      "list": [
        "**Two Singleton Providers Per Connection**: Calling `createDatabaseFeature(...)` binds both `getDatabaseConnectionToken(name)` (`DatabaseConnection<TClient>` with `.ping()`, `.close()`, `.state`) and `getDatabaseToken(name)` (the native client `connection.client`).",
        "**Required vs. Optional Startup (`optional: true`)**: By default (`optional: false`), connection failure aborts `app.initialize()` with `DatabaseInitializationError` (with redacted URLs) and rolls back earlier resources. Setting `optional: true` wraps failure in `createUnavailableConnection()`, allowing degraded boot where `ping()` reports `{ status: \"unavailable\" }`.",
        "**Transactions & Migrations**: Execute transactions natively through your ORM (`db.transaction(...)`, `prisma.$transaction(...)`, or `connection.startSession()`), and run native ORM migration CLIs (`drizzle-kit migrate`, `prisma migrate deploy`) rather than a synthetic `rovix migrate` wrapper (`ADR-032`)."
      ]
    },
    {
      "title": "2. Quick Start (Zero-Dependency Mock Adapter)",
      "text": "Because `@rovixjs-internal/database` ships `createMockDatabaseAdapter`, you can run and test full lifecycle startup, DI wiring, SQL logging, health probes, and reverse shutdown without provisioning PostgreSQL or MongoDB first."
    },
    {
      "text": "**File:** `src/database-quickstart.ts`",
      "code": {
        "id": "database-integration-code-1",
        "language": "typescript",
        "filename": "src/database-quickstart.ts",
        "content": "import {\n  createDatabaseFeature,\n  createMockDatabaseAdapter,\n  getDatabaseConnectionToken,\n  getDatabaseToken,\n  type DatabaseConnection,\n  type MockDatabaseClient,\n} from \"@rovixjs-internal/database\";\nimport { defineFeature, type FeatureHandlerContext } from \"@rovixjs-internal/core\";\nimport { createApplication, type NodeHttpRequest, type RouteContext } from \"@rovixjs-internal/node\";\n\nconst mockAdapter = createMockDatabaseAdapter({ name: \"primary\" });\n\ninterface NotesContext {\n  readonly connection: DatabaseConnection<MockDatabaseClient>;\n  readonly db: MockDatabaseClient;\n}\n\nconst dbToken = getDatabaseToken<MockDatabaseClient>(\"primary\");\nconst connToken = getDatabaseConnectionToken<MockDatabaseClient>(\"primary\");\n\nconst databaseFeature = createDatabaseFeature({\n  adapter: mockAdapter,\n  name: \"primary\",\n  options: { url: \"postgres://user:supersecret@localhost:5432/notes\" },\n});\n\nconst appFeature = defineFeature<NotesContext>({\n  name: \"notes\",\n  dependencies: [databaseFeature],\n  context: (c) => ({\n    connection: c.get(connToken),\n    db: c.get(dbToken),\n  }),\n  routes: {\n    routes: {\n      \"GET /db-health\": async (\n        ctx: FeatureHandlerContext<NotesContext, RouteContext<NodeHttpRequest>>,\n      ) => {\n        const health = await ctx.context.connection.ping();\n        const result = await ctx.context.db.query(\"SELECT 1\");\n        return ctx.json({ health, rowCount: result.rowCount });\n      },\n    },\n  },\n});\n\nconst app = createApplication({ features: [databaseFeature, appFeature] });\nconst addr = await app.listen(0, \"127.0.0.1\");\n\nconst res = await fetch(`http://${addr.host}:${String(addr.port)}/db-health`);\nconsole.log(\"Response:\", res.status, await res.json());\n\nawait app.shutdown();\nconsole.log(\"Connect calls:\", mockAdapter.connectCalls, \"Close calls:\", mockAdapter.closeCalls);",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "title": "3. Explore API: Database Contracts & Multi-Connection Registry"
    },
    {
      "title": "Core Exports (`@rovixjs-internal/database`)",
      "headingLevel": 3,
      "list": [
        "**`getDatabaseToken<T>(name = \"default\")`** / **`getDatabaseConnectionToken<T>(name = \"default\")`** / **`createDatabaseToken<T>(name)`**: Return cached or distinct branded DI `Token` instances after normalizing `name` (`normalizeConnectionName`).",
        "**`createDatabaseFeature(options)`** _(alias `defineDatabaseFeature`)_: Wraps any `DatabaseAdapter` in a global Core feature registering connection teardown and native client extraction (`optional?: boolean`).",
        "**`createDatabaseHealthCheck(connection)`** & **`createDatabaseHealthChecker(connections)`**: Aggregate readiness across one or multiple connections (`check(name?, signal?)` and `checkAll(signal?)` reporting `\"healthy\" | \"degraded\" | \"unhealthy\"`).",
        "**`redactDatabaseSecrets(text)`**, **`redactDatabaseUrl(url)`**, **`redactDatabaseError(error)`**: Strip credentials from `postgres://user:pass@host/db` URIs and error messages before diagnostics leave the boundary.",
        "**`createMockDatabaseAdapter(options?)`**: Deterministic test double recording `connectCalls`, `closeCalls`, `pingCalls`, `recordedQueries`, and failure flags (`shouldFailConnect`, `shouldFailPing`)."
      ]
    },
    {
      "title": "Class: `DatabaseRegistry` (`createDatabaseRegistry`)",
      "headingLevel": 3,
      "text": "Centralizes multi-database registration (`primary` PostgreSQL + optional `analytics` store) into one coordinated feature:",
      "list": [
        "`.register(registration)`: Adds a named entry (`DatabaseDuplicateConnectionError` on collision).",
        "`.has(name)` / `.get(name)` / `.getNames()` / `.clear()`",
        "`.toFeature(options?)`: Compiles all registered adapters into one Core feature."
      ]
    },
    {
      "title": "Adapter Package Summary",
      "headingLevel": 3,
      "table": {
        "headers": [
          "Adapter",
          "Package",
          "Dedicated Guide & Required Peer Dependencies"
        ],
        "rows": [
          [
            "**Drizzle ORM**",
            "`@rovixjs-internal/db-drizzle`",
            "[Drizzle ORM Guide](/docs/drizzle-orm) (`drizzle-orm` + `pg`/`mysql2`/`better-sqlite3`)"
          ],
          [
            "**Prisma Client**",
            "`@rovixjs-internal/db-prisma`",
            "[Prisma ORM Guide](/docs/prisma-orm) (`@prisma/client`)"
          ],
          [
            "**Mongoose ODM**",
            "`@rovixjs-internal/db-mongoose`",
            "[Mongoose ODM Guide](/docs/mongoose-odm) (`mongoose`)"
          ]
        ]
      }
    },
    {
      "title": "4. Practice: Progressive Exercises"
    },
    {
      "title": "Exercise 1 (Beginner): Redact Connection Strings in Diagnostics",
      "headingLevel": 3,
      "list": [
        "**Objective**: Confirm `redactDatabaseUrl` and `redactDatabaseSecrets` hide credentials.",
        "**Suggested File**: `src/exercises/ex1-redact-db.ts`"
      ]
    },
    {
      "title": "Exercise 2 (Intermediate): Aggregate Multi-Connection Health Checker",
      "headingLevel": 3,
      "list": [
        "**Objective**: Register `\"primary\"` (healthy) and `\"analytics\"` (`shouldFailConnect: true`, `optional: true`) via `createDatabaseRegistry()`, run `checkAll()`, and assert aggregate status `\"degraded\"`.",
        "**Suggested File**: `src/exercises/ex2-multi-health.ts`"
      ]
    },
    {
      "details": {
        "summary": "Solutions for Exercises 1 and 2",
        "sections": [
          {
            "text": "**File:** `src/exercises/ex1-redact-db.ts`",
            "code": {
              "id": "database-integration-code-2",
              "language": "typescript",
              "filename": "src/exercises/ex1-redact-db.ts",
              "content": "import { redactDatabaseSecrets, redactDatabaseUrl } from \"@rovixjs-internal/database\";\n\nconsole.log(redactDatabaseUrl(\"postgresql://appuser:s3cr3tPass@db.internal:5432/prod\"));\nconsole.log(redactDatabaseSecrets(\"Error: failed auth password=topsecret token=abc\"));",
              "executable": false,
              "verificationType": "compile",
              "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
            }
          },
          {
            "text": "**File:** `src/exercises/ex2-multi-health.ts`",
            "code": {
              "id": "database-integration-code-3",
              "language": "typescript",
              "filename": "src/exercises/ex2-multi-health.ts",
              "content": "import { createApplication } from \"@rovixjs-internal/core\";\nimport {\n  createDatabaseHealthChecker,\n  createDatabaseRegistry,\n  createMockDatabaseAdapter,\n  getDatabaseConnectionToken,\n} from \"@rovixjs-internal/database\";\n\nconst registry = createDatabaseRegistry()\n  .register({\n    name: \"primary\",\n    adapter: createMockDatabaseAdapter({ name: \"primary\" }),\n    options: {},\n  })\n  .register({\n    name: \"analytics\",\n    adapter: createMockDatabaseAdapter({ name: \"analytics\", shouldFailConnect: true }),\n    options: { optional: true },\n  });\n\nconst app = createApplication({\n  configuration: { input: {}, validate: (v) => v },\n  features: [registry.toFeature()],\n});\n\nawait app.initialize();\nconst checker = createDatabaseHealthChecker([\n  app.container!.get(getDatabaseConnectionToken(\"primary\")),\n  app.container!.get(getDatabaseConnectionToken(\"analytics\")),\n]);\n\nconst summary = await checker.checkAll();\nconsole.log(\"Aggregate status:\", summary.status, \"Healthy:\", summary.healthyConnections);\nawait app.shutdown();",
              "executable": true,
              "verificationType": "execute",
              "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
            }
          }
        ]
      }
    },
    {
      "title": "5. Build: Persistent Notes API Mini-Project"
    },
    {
      "title": "Objective",
      "headingLevel": 3,
      "text": "Combine constructor-injected `NotesService`, `@rovixjs-internal/database`'s `DatabaseRegistry`, `createDatabaseHealthChecker`, `readJsonBody(ctx.request)` inside functional feature routes, and graceful shutdown."
    },
    {
      "title": "Complete Source Files",
      "headingLevel": 3,
      "text": "**File:** `src/notes.feature.ts`",
      "code": {
        "id": "database-integration-code-4",
        "language": "typescript",
        "filename": "src/notes.feature.ts",
        "content": "import {\n  createToken,\n  defineFeature,\n  defineProvider,\n  type FeatureHandlerContext,\n  type ProviderDefinition,\n} from \"@rovixjs-internal/core\";\nimport {\n  createDatabaseHealthChecker,\n  getDatabaseConnectionToken,\n  getDatabaseToken,\n  type DatabaseConnection,\n  type MockDatabaseClient,\n} from \"@rovixjs-internal/database\";\nimport {\n  BadRequestError,\n  NotFoundError,\n  readJsonBody,\n  type NodeHttpRequest,\n  type RouteContext,\n} from \"@rovixjs-internal/node\";\n\nexport interface NoteRecord {\n  readonly id: string;\n  readonly title: string;\n}\n\nexport class NotesService {\n  static readonly inject = [getDatabaseToken<MockDatabaseClient>(\"notes\")] as const;\n  readonly #notes = new Map<string, NoteRecord>();\n  private readonly db: MockDatabaseClient;\n\n  constructor(db: MockDatabaseClient) {\n    this.db = db;\n  }\n\n  async list(): Promise<readonly NoteRecord[]> {\n    await this.db.query(\"SELECT id, title FROM notes\");\n    return Array.from(this.#notes.values());\n  }\n\n  async create(title: string): Promise<NoteRecord> {\n    await this.db.query(\"INSERT INTO notes (title) VALUES ($1)\");\n    const note: NoteRecord = { id: `note-${String(this.#notes.size + 1)}`, title };\n    this.#notes.set(note.id, note);\n    return note;\n  }\n\n  async findById(id: string): Promise<NoteRecord> {\n    await this.db.query(\"SELECT id, title FROM notes WHERE id = $1\");\n    const found = this.#notes.get(id);\n    if (found === undefined) {\n      throw new NotFoundError(`Note \"${id}\" was not found.`);\n    }\n    return found;\n  }\n}\n\nexport const NOTES_SERVICE_TOKEN = createToken<NotesService>(\"NotesService\");\n\ninterface NotesContext {\n  readonly connection: DatabaseConnection<MockDatabaseClient>;\n  readonly notes: NotesService;\n}\n\nexport const notesFeature = defineFeature<NotesContext>({\n  name: \"notes\",\n  providers: [\n    defineProvider({\n      provide: NOTES_SERVICE_TOKEN,\n      useClass: NotesService,\n      inject: [getDatabaseToken<MockDatabaseClient>(\"notes\")],\n    }) as ProviderDefinition,\n  ],\n  context: (c) => ({\n    connection: c.get(getDatabaseConnectionToken<MockDatabaseClient>(\"notes\")),\n    notes: c.get(NOTES_SERVICE_TOKEN),\n  }),\n  routes: {\n    routes: {\n      \"GET /notes\": async (\n        ctx: FeatureHandlerContext<NotesContext, RouteContext<NodeHttpRequest>>,\n      ) => {\n        return ctx.json({ items: await ctx.context.notes.list() });\n      },\n      \"POST /notes\": async (\n        ctx: FeatureHandlerContext<NotesContext, RouteContext<NodeHttpRequest>>,\n      ) => {\n        const body = await readJsonBody<{ title?: unknown }>(ctx.request);\n        if (typeof body?.title !== \"string\" || body.title.trim().length === 0) {\n          throw new BadRequestError(\"Note title is required.\");\n        }\n        return ctx.json(await ctx.context.notes.create(body.title.trim()), 201);\n      },\n      \"GET /notes/:id\": async (\n        ctx: FeatureHandlerContext<NotesContext, RouteContext<NodeHttpRequest>>,\n      ) => {\n        return ctx.json(await ctx.context.notes.findById(ctx.getParam(\"id\") ?? \"\"));\n      },\n      \"GET /health/db\": async (\n        ctx: FeatureHandlerContext<NotesContext, RouteContext<NodeHttpRequest>>,\n      ) => {\n        const checker = createDatabaseHealthChecker([ctx.context.connection]);\n        return ctx.json(await checker.checkAll());\n      },\n    },\n  },\n});",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**File:** `src/server.ts`",
      "code": {
        "id": "database-integration-code-5",
        "language": "typescript",
        "filename": "src/server.ts",
        "content": "import {\n  createDatabaseRegistry,\n  createMockDatabaseAdapter,\n  getDatabaseToken,\n  type MockDatabaseClient,\n} from \"@rovixjs-internal/database\";\nimport { createApplication } from \"@rovixjs-internal/node\";\nimport { notesFeature } from \"./notes.feature.js\";\n\nconst mockAdapter = createMockDatabaseAdapter({ name: \"notes\" });\nconst dbFeature = createDatabaseRegistry()\n  .register({ adapter: mockAdapter, name: \"notes\", options: {} })\n  .toFeature();\n\nconst app = createApplication({\n  bodyParser: true,\n  features: [dbFeature, notesFeature],\n});\n\nconst addr = await app.listen(0, \"127.0.0.1\");\nconst baseUrl = `http://${addr.host}:${String(addr.port)}`;\n\ntry {\n  const created = await fetch(`${baseUrl}/notes`, {\n    method: \"POST\",\n    headers: { \"content-type\": \"application/json\" },\n    body: JSON.stringify({ title: \"Verify ADR-017 lifecycle\" }),\n  });\n  const list = await fetch(`${baseUrl}/notes`);\n  const health = await fetch(`${baseUrl}/health/db`);\n  console.log(\"POST /notes:\", created.status, await created.json());\n  console.log(\"GET /notes:\", list.status, await list.json());\n  console.log(\"GET /health/db:\", health.status, await health.json());\n  console.log(\n    \"Recorded SQL count:\",\n    app.container?.get(getDatabaseToken<MockDatabaseClient>(\"notes\")).queries.length,\n  );\n} finally {\n  await app.shutdown();\n}",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "title": "6. Common Mistakes & Troubleshooting",
      "table": {
        "headers": [
          "Symptom",
          "Likely Cause",
          "Solution"
        ],
        "rows": [
          [
            "Putting DB pings inside `/health/live` causes pod restarts",
            "Liveness probes should only test event-loop responsiveness",
            "Put DB pings inside `/health/ready` via `createDatabaseHealthChecker`, never `/health/live`."
          ],
          [
            "`DatabaseNotFoundError` from `checker.check()`",
            "Connection name doesn't match normalized adapter name",
            "Use normalized lowercase names (default is `\"default\"`)."
          ],
          [
            "App fails startup on non-critical analytics DB",
            "`optional` defaults to `false`",
            "Set `optional: true` on non-critical connections and inspect `checkAll()`."
          ],
          [
            "Raw `pool.end()` never runs on Drizzle shutdown",
            "Returned bare Drizzle instance instead of `{ db, close }`",
            "Return `{ db, close: () => pool.end() }` descriptor."
          ]
        ]
      }
    },
    {
      "title": "7. Next Steps",
      "list": [
        "[Drizzle ORM Guide](/docs/drizzle-orm)",
        "[Prisma ORM Guide](/docs/prisma-orm)",
        "[Mongoose ODM Guide](/docs/mongoose-odm)",
        "[Database Error Translation](/docs/database-error-translation-guide)"
      ]
    }
  ]
};

export default doc;
