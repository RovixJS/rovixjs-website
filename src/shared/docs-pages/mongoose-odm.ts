// AUTO-GENERATED from docs/database/MONGOOSE_ODM.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "mongoose-odm",
  "title": "Mongoose ODM Guide",
  "section": "Database",
  "description": "Isolated Mongoose Connections, per-model DI tokens via getMongooseModelToken(), model array registration, and replica set transactions.",
  "keywords": [
    "mongoose",
    "mongodb",
    "models",
    "getMongooseToken",
    "createMongooseFeature"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-learn-isolated-mongoose-connections-adr-031",
      "text": "1. Learn: Isolated Mongoose Connections (`ADR-031`)",
      "level": 2
    },
    {
      "id": "2-explore-api-verified-contracts-@rovixjs-internaldb-mongoose",
      "text": "2. Explore API: Verified Contracts (`@rovixjs-internal/db-mongoose`)",
      "level": 2
    },
    {
      "id": "3-quick-start-with-mongoose-peer",
      "text": "3. Quick Start (With `mongoose` Peer)",
      "level": 2
    },
    {
      "id": "4-runnable-structural-examples-zero-external-mongodb-required",
      "text": "4. Runnable Structural Examples (Zero External MongoDB Required)",
      "level": 2
    },
    {
      "id": "example-1-structural-model-resolution-via-getmongoosemodel",
      "text": "Example 1: Structural Model Resolution via `getMongooseModel()`",
      "level": 3
    },
    {
      "id": "example-2-injecting-model-&-connection-tokens-in-services",
      "text": "Example 2: Injecting Model & Connection Tokens in Services",
      "level": 3
    },
    {
      "id": "5-transactions-replica-sets-&-troubleshooting",
      "text": "5. Transactions, Replica Sets & Troubleshooting",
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
      "title": "1. Learn: Isolated Mongoose Connections (`ADR-031`)",
      "text": "Standard Mongoose usage often calls the global `mongoose.connect()` singleton, leaking shared connection state across parallel test suites and preventing multi-database isolation."
    },
    {
      "text": "`@rovixjs-internal/db-mongoose` creates **isolated Mongoose `Connection` instances** (`mongoose.createConnection()`) and binds per-model DI tokens into Core's application container, closing connections automatically during `app.shutdown()`."
    },
    {
      "callout": {
        "type": "note",
        "text": "**Optional Peer Dependency**: Production MongoDB persistence requires installing `mongoose` and running MongoDB. Structural doubles matching `MongooseConnectionLike` allow zero-database local testing."
      }
    },
    {
      "title": "2. Explore API: Verified Contracts (`@rovixjs-internal/db-mongoose`)",
      "table": {
        "headers": [
          "Export",
          "Signature / Purpose"
        ],
        "rows": [
          [
            "`createMongooseFeature(options)` (`defineMongooseFeature`)",
            "Registers connection + client + `models: readonly MongooseModelDefinition[]` inside a global Core feature. Pass **`uri`** (or **`connection`**) — never `connectionString`."
          ],
          [
            "`getMongooseToken(name = \"default\")`",
            "Returns DI token for the isolated `Connection`. *(No built-in `MONGOOSE_TOKEN` constant exists.)*"
          ],
          [
            "`getMongooseConnectionToken(name = \"default\")`",
            "Returns `Token<DatabaseConnection<...>>` for health pings."
          ],
          [
            "`getMongooseModelToken(modelName, connName = \"default\")`",
            "Returns DI token for a registered model (`{ name, schema, collection?, token? }`)."
          ],
          [
            "`getMongooseClient(container, name)` / `getMongooseModel(container, modelName, connName)`",
            "Resolution helpers throwing `DatabaseConnectionError` if `optional: true` startup failed."
          ],
          [
            "`registerMongooseModel(connection, def)` / `registerMongooseModels(connection, defs)`",
            "Safely registers or reuses models on a connection without Mongoose model-overwrite crashes."
          ],
          [
            "`isMongooseClientAvailable` / `isMongooseModelAvailable`",
            "Availability type guards checking connected state vs unavailable proxies."
          ]
        ]
      }
    },
    {
      "title": "3. Quick Start (With `mongoose` Peer)",
      "text": "**File:** `src/mongoose-quickstart.example.ts`",
      "code": {
        "id": "mongoose-odm-code-1",
        "language": "typescript",
        "filename": "src/mongoose-quickstart.example.ts",
        "content": "import mongoose, { Schema, type HydratedDocument, type Model } from \"mongoose\";\nimport { createMongooseFeature, getMongooseModelToken } from \"@rovixjs-internal/db-mongoose\";\nimport { createApplication } from \"@rovixjs-internal/node\";\n\ninterface UserDoc {\n  readonly email: string;\n}\n\nconst UserSchema = new Schema<UserDoc>({\n  email: { type: String, required: true, unique: true },\n});\n\nconst USER_MODEL_TOKEN = getMongooseModelToken<Model<HydratedDocument<UserDoc>>>(\"User\", \"default\");\n\nconst mongoFeature = createMongooseFeature({\n  name: \"default\",\n  connection: (opts) =>\n    mongoose.createConnection(\n      opts?.uri ?? process.env[\"MONGODB_URI\"] ?? \"mongodb://127.0.0.1:27017/rovix\",\n    ),\n  models: [{ name: \"User\", schema: UserSchema }],\n});\n\nconst app = createApplication({ features: [mongoFeature] });\n\napp.get(\"/users\", async (ctx) => {\n  const UserModel = app.container!.get(USER_MODEL_TOKEN);\n  const users = await UserModel.find().lean();\n  return ctx.json({ users });\n});\n\nconst addr = await app.listen(0, \"127.0.0.1\");\nconsole.log(`Listening on http://${addr.host}:${String(addr.port)}`);\nawait app.shutdown();",
        "executable": false,
        "verificationType": "compile",
        "requiresExternal": true,
        "verificationNotes": "Compile-verified TypeScript snippet using installed/structural peer definitions"
      }
    },
    {
      "title": "4. Runnable Structural Examples (Zero External MongoDB Required)"
    },
    {
      "title": "Example 1: Structural Model Resolution via `getMongooseModel()`",
      "headingLevel": 3,
      "text": "**File:** `src/mongoose-structural.ts`",
      "code": {
        "id": "mongoose-odm-code-2",
        "language": "typescript",
        "filename": "src/mongoose-structural.ts",
        "content": "import { defineFeature, type FeatureHandlerContext } from \"@rovixjs-internal/core\";\nimport {\n  createMongooseFeature,\n  getMongooseModel,\n  isMongooseClientAvailable,\n  isMongooseModelAvailable,\n  type MongooseConnectionLike,\n  type MongooseModelLike,\n} from \"@rovixjs-internal/db-mongoose\";\nimport { createApplication, type NodeHttpRequest, type RouteContext } from \"@rovixjs-internal/node\";\n\ninterface ActivityModel extends MongooseModelLike {\n  count(): number;\n}\n\nconst registeredModels: Record<string, MongooseModelLike> = {};\nconst fakeConnection: MongooseConnectionLike = {\n  models: registeredModels,\n  readyState: 1,\n  async close() {\n    // Closed on shutdown\n  },\n  model(name: string) {\n    const model: ActivityModel = {\n      modelName: name,\n      count: () => 3,\n    };\n    registeredModels[name] = model;\n    return model;\n  },\n};\n\nconst mongoFeature = createMongooseFeature({\n  name: \"default\",\n  connection: fakeConnection,\n  models: [{ name: \"Activity\", schema: { event: String } }],\n});\n\nconst activityFeature = defineFeature<{ readonly Activity: ActivityModel }>({\n  name: \"activity\",\n  dependencies: [mongoFeature],\n  context: (c) => ({ Activity: getMongooseModel<ActivityModel>(c, \"Activity\", \"default\") }),\n  routes: {\n    routes: {\n      \"GET /activities/count\": (\n        ctx: FeatureHandlerContext<\n          { readonly Activity: ActivityModel },\n          RouteContext<NodeHttpRequest>\n        >,\n      ) => {\n        return ctx.json({\n          clientOk: isMongooseClientAvailable(fakeConnection),\n          modelOk: isMongooseModelAvailable(ctx.context.Activity),\n          count: ctx.context.Activity.count(),\n        });\n      },\n    },\n  },\n});\n\nconst app = createApplication({ features: [mongoFeature, activityFeature] });\nconst addr = await app.listen(0, \"127.0.0.1\");\nconst res = await fetch(`http://${addr.host}:${String(addr.port)}/activities/count`);\nconsole.log(res.status, await res.json());\nawait app.shutdown();",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "title": "Example 2: Injecting Model & Connection Tokens in Services",
      "headingLevel": 3,
      "text": "**File:** `src/mongoose-service-di.ts`",
      "code": {
        "id": "mongoose-odm-code-3",
        "language": "typescript",
        "filename": "src/mongoose-service-di.ts",
        "content": "import {\n  createMongooseFeature,\n  getMongooseModelToken,\n  getMongooseToken,\n  type MongooseConnectionLike,\n  type MongooseModelLike,\n} from \"@rovixjs-internal/db-mongoose\";\n\nconst EXAMPLE_SCHEMA = { paths: [\"email\"] };\nexport const MONGO_CONN_TOKEN = getMongooseToken(\"primary\");\nexport const USER_MODEL_TOKEN = getMongooseModelToken(\"User\", \"primary\");\n\nexport class AccountsService {\n  static readonly inject = [USER_MODEL_TOKEN, MONGO_CONN_TOKEN] as const;\n  private readonly userModel: MongooseModelLike;\n  private readonly connection: MongooseConnectionLike;\n\n  constructor(userModel: MongooseModelLike, connection: MongooseConnectionLike) {\n    this.userModel = userModel;\n    this.connection = connection;\n  }\n\n  async listUsers() {\n    return (await this.userModel.find?.({})) ?? [];\n  }\n}\n\nexport function createMongoAppFeature(customConnection?: MongooseConnectionLike) {\n  return createMongooseFeature({\n    name: \"primary\",\n    token: MONGO_CONN_TOKEN,\n    uri: customConnection ? undefined : process.env[\"MONGODB_URI\"],\n    connection: customConnection,\n    models: [\n      {\n        name: \"User\",\n        schema: EXAMPLE_SCHEMA,\n        collection: \"users\",\n        token: USER_MODEL_TOKEN,\n      },\n    ],\n  });\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "5. Transactions, Replica Sets & Troubleshooting",
      "list": [
        "**Transactions**: Multi-document MongoDB transactions (`await session.withTransaction(...)` via `connection.startSession()`) require a **MongoDB Replica Set** (standalone single-node `mongod` instances reject transactions). Always call `session.endSession()` inside `finally`.",
        "**Troubleshooting**: If model queries time out during boot or runtime, verify `MONGODB_URI` points to an active MongoDB instance or pass `optional: true` and check `isMongooseModelAvailable`."
      ]
    },
    {
      "title": "6. Next Steps",
      "list": [
        "[Database Integration](/docs/database-integration) — Health check aggregation across multiple connections.",
        "[Testing Guide](/docs/testing) — Test Mongoose services deterministically using isolated connection instances."
      ]
    }
  ]
};

export default doc;
