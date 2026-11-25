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
      "id": "1-what-is-this-&-why-does-it-exist",
      "text": "1. What Is This & Why Does It Exist?",
      "level": 2
    },
    {
      "id": "2-exact-verified-contracts-@rovixjsdb-mongoose",
      "text": "2. Exact Verified Contracts (`@rovixjs/db-mongoose`)",
      "level": 2
    },
    {
      "id": "3-complete-mongoose-feature-&-model-injection-example",
      "text": "3. Complete Mongoose Feature & Model Injection Example",
      "level": 2
    },
    {
      "id": "4-transactions-&-replica-sets",
      "text": "4. Transactions & Replica Sets",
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
      "text": "Standard Mongoose usage often relies on the global `mongoose.connect()` singleton, which leaks connections across parallel test suites and prevents connecting cleanly to two distinct MongoDB databases in one process."
    },
    {
      "text": "`@rovixjs/db-mongoose` binds **isolated Mongoose `Connection` instances** (`mongoose.createConnection()`) and per-model DI tokens into Core's application container (`ADR-031`), disposing connections automatically during `app.shutdown()`."
    },
    {
      "title": "2. Exact Verified Contracts (`@rovixjs/db-mongoose`)",
      "table": {
        "headers": [
          "Export",
          "Signature / Purpose"
        ],
        "rows": [
          [
            "`createMongooseFeature(options)` (`defineMongooseFeature`)",
            "Registers connection + client + each entry in `models: readonly MongooseModelDefinition[]` inside a Core `FeatureDefinition`. Notice **no `connectionString` option exists** — pass **`uri`** (or **`connection`**)."
          ],
          [
            "`getMongooseToken(name = \"default\")`",
            "Returns DI token for the isolated Mongoose `Connection`. *(No built-in `MONGOOSE_TOKEN` constant is exported.)*"
          ],
          [
            "`getMongooseModelToken(modelName, connName = \"default\")`",
            "Returns DI token for a registered model (`MongooseModelDefinition` `{ name, schema, collection?, token? }`)."
          ],
          [
            "`getMongooseClient(container, name)` / `getMongooseModel(container, modelName, connName)`",
            "Container resolution helpers that throw `DatabaseConnectionError` when `optional: true` startup failed."
          ],
          [
            "`registerMongooseModel(connection, def)` / `registerMongooseModels(connection, defs)`",
            "Attaches or retrieves compiled models safely on an isolated `Connection` without model-overwrite errors."
          ]
        ]
      }
    },
    {
      "title": "3. Complete Mongoose Feature & Model Injection Example",
      "text": "`models` **must be an array** of `MongooseModelDefinition` objects `{ name, schema, collection?, token? }`:",
      "code": {
        "id": "mongoose-odm-code-1",
        "language": "typescript",
        "filename": "mongoose-odm-1.ts",
        "content": "import {\n  createMongooseFeature,\n  getMongooseModelToken,\n  getMongooseToken,\n  type MongooseConnectionLike,\n  type MongooseModelLike,\n} from \"@rovixjs/db-mongoose\";\nimport { createNodeHttpApplication } from \"@rovixjs/node\";\n\n// In a real app with mongoose installed:\n// import mongoose from \"mongoose\";\n// const UserSchema = new mongoose.Schema({ email: { type: String, required: true } });\n\nconst EXAMPLE_SCHEMA = { paths: [\"email\"] };\nexport const MONGO_CONN_TOKEN = getMongooseToken(\"primary\");\nexport const USER_MODEL_TOKEN = getMongooseModelToken(\"User\", \"primary\");\n\nexport class AccountsService {\n  static readonly inject = [USER_MODEL_TOKEN, MONGO_CONN_TOKEN] as const;\n\n  constructor(\n    private readonly userModel: MongooseModelLike,\n    private readonly connection: MongooseConnectionLike,\n  ) {}\n\n  async listUsers() {\n    return (await this.userModel.find?.({})) ?? [];\n  }\n}\n\n// Pass `uri` for live MongoDB (dynamic import of \"mongoose\"),\n// OR pass a `connection` instance / factory for custom/test connections:\nexport function createMongoAppFeature(customConnection?: MongooseConnectionLike) {\n  return createMongooseFeature({\n    name: \"primary\",\n    token: MONGO_CONN_TOKEN,\n    uri: customConnection ? undefined : process.env[\"MONGODB_URI\"],\n    connection: customConnection,\n    models: [\n      {\n        name: \"User\",\n        schema: EXAMPLE_SCHEMA,\n        collection: \"users\",\n        token: USER_MODEL_TOKEN,\n      },\n    ],\n  });\n}\n\nvoid createNodeHttpApplication;",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "4. Transactions & Replica Sets",
      "text": "Multi-document MongoDB transactions (`await session.withTransaction(...)` via `connection.startSession()`) require a **MongoDB Replica Set** (single standalone `mongod` instances do not support transactions). Check connection readiness and handle `session.endSession()` in a `finally` block."
    },
    {
      "title": "5. Next Steps",
      "list": [
        "[Database Integration](/docs/database-integration) — Health check aggregation across multiple connections.",
        "[Testing Guide](/docs/testing) — Test Mongoose services deterministically using isolated connection instances."
      ]
    }
  ]
};

export default doc;
