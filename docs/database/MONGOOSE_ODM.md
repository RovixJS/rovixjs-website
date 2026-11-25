# Mongoose ODM Integration Guide

**Framework Package:** `@rovixjs/db-mongoose` (`packages/db-mongoose/src/*`)  
**Audience:** Backend Developers  
**Level:** Beginner to Intermediate  
**Prerequisites:** [Database Integration](./DATABASE_INTEGRATION.md), familiarity with MongoDB & Mongoose (`mongoose` >= 7.0 or >= 8.0 optional peer)  
**Related Guides:** [Core Concepts (DI & Features)](../core-concepts/DEPENDENCY_INJECTION.md), [Testing Guide](../operations/TESTING.md)

---

## 1. What Is This & Why Does It Exist?

Standard Mongoose usage often relies on the global `mongoose.connect()` singleton, which leaks connections across parallel test suites and prevents connecting cleanly to two distinct MongoDB databases in one process.

`@rovixjs/db-mongoose` binds **isolated Mongoose `Connection` instances** (`mongoose.createConnection()`) and per-model DI tokens into Core's application container (`ADR-031`), disposing connections automatically during `app.shutdown()`.

---

## 2. Exact Verified Contracts (`@rovixjs/db-mongoose`)

| Export | Signature / Purpose |
| :--- | :--- |
| `createMongooseFeature(options)` (`defineMongooseFeature`) | Registers connection + client + each entry in `models: readonly MongooseModelDefinition[]` inside a Core `FeatureDefinition`. Notice **no `connectionString` option exists** — pass **`uri`** (or **`connection`**). |
| `getMongooseToken(name = "default")` | Returns DI token for the isolated Mongoose `Connection`. *(No built-in `MONGOOSE_TOKEN` constant is exported.)* |
| `getMongooseModelToken(modelName, connName = "default")` | Returns DI token for a registered model (`MongooseModelDefinition` `{ name, schema, collection?, token? }`). |
| `getMongooseClient(container, name)` / `getMongooseModel(container, modelName, connName)` | Container resolution helpers that throw `DatabaseConnectionError` when `optional: true` startup failed. |
| `registerMongooseModel(connection, def)` / `registerMongooseModels(connection, defs)` | Attaches or retrieves compiled models safely on an isolated `Connection` without model-overwrite errors. |

---

## 3. Complete Mongoose Feature & Model Injection Example

`models` **must be an array** of `MongooseModelDefinition` objects `{ name, schema, collection?, token? }`:

```typescript
import {
  createMongooseFeature,
  getMongooseModelToken,
  getMongooseToken,
  type MongooseConnectionLike,
  type MongooseModelLike,
} from "@rovixjs/db-mongoose";
import { createNodeHttpApplication } from "@rovixjs/node";

// In a real app with mongoose installed:
// import mongoose from "mongoose";
// const UserSchema = new mongoose.Schema({ email: { type: String, required: true } });

const EXAMPLE_SCHEMA = { paths: ["email"] };
export const MONGO_CONN_TOKEN = getMongooseToken("primary");
export const USER_MODEL_TOKEN = getMongooseModelToken("User", "primary");

export class AccountsService {
  static readonly inject = [USER_MODEL_TOKEN, MONGO_CONN_TOKEN] as const;

  constructor(
    private readonly userModel: MongooseModelLike,
    private readonly connection: MongooseConnectionLike,
  ) {}

  async listUsers() {
    return (await this.userModel.find?.({})) ?? [];
  }
}

// Pass `uri` for live MongoDB (dynamic import of "mongoose"),
// OR pass a `connection` instance / factory for custom/test connections:
export function createMongoAppFeature(customConnection?: MongooseConnectionLike) {
  return createMongooseFeature({
    name: "primary",
    token: MONGO_CONN_TOKEN,
    uri: customConnection ? undefined : process.env["MONGODB_URI"],
    connection: customConnection,
    models: [
      {
        name: "User",
        schema: EXAMPLE_SCHEMA,
        collection: "users",
        token: USER_MODEL_TOKEN,
      },
    ],
  });
}

void createNodeHttpApplication;
```

---

## 4. Transactions & Replica Sets

Multi-document MongoDB transactions (`await session.withTransaction(...)` via `connection.startSession()`) require a **MongoDB Replica Set** (single standalone `mongod` instances do not support transactions). Check connection readiness and handle `session.endSession()` in a `finally` block.

---

## 5. Next Steps

- [Database Integration](./DATABASE_INTEGRATION.md) — Health check aggregation across multiple connections.
- [Testing Guide](../operations/TESTING.md) — Test Mongoose services deterministically using isolated connection instances.
