# RovixJS Mongoose ODM Guide

**Framework:** RovixJS (`@rovixjs/db-mongoose`, `@rovixjs/database`)  
**Audience:** Developers connecting MongoDB document stores to RovixJS  
**Prerequisites:** MongoDB, Mongoose schemas and models  
**Verification:** Verified against `tests/db-mongoose-core.test.ts` (16 tests) and `tests/db-mongoose-integration.test.ts` (8 tests)  

---

## 1. Overview — Native MongoDB Integration

**Mongoose** is the standard Object-Document Mapper (ODM) for Node.js and MongoDB.

The official RovixJS adapter (`@rovixjs/db-mongoose`) provides production-grade MongoDB integration:
- **Isolated Connection Instances**: Avoids mutating global `mongoose` state by managing explicit `mongoose.createConnection()` pools.
- **Model Overwrite Defense**: Safely registers schemas and models without `OverwriteModelError` during testing or development reloading.
- **Automated Lifecycle Drain**: Closes MongoDB connection pools cleanly during application shutdown.
- **Constructor DI Tokens**: Injects typed Mongoose `Connection` or `Model` instances into repositories via branded tokens.

---

## 2. Installation

Install Mongoose and the RovixJS database packages:

```bash
npm install @rovixjs/database @rovixjs/db-mongoose mongoose
npm install -D @types/node
```

---

## 3. Defining Schemas & Models

Define your document interface and Mongoose schema in `src/database/models/user.ts`:

```typescript
import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface UserDocument extends Document {
  name: string;
  email: string;
  createdAt: Date;
}

export const userSchema = new Schema<UserDocument>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now },
});
```

---

## 4. Configuring the Mongoose Adapter & Feature

In `src/database/index.ts`, instantiate the adapter and create the Mongoose feature:

```typescript
import mongoose from "mongoose";
import { 
  createMongooseAdapter, 
  createMongooseFeature, 
  getMongooseToken, 
  getMongooseModelToken 
} from "@rovixjs/db-mongoose";
import { userSchema, type UserDocument } from "./models/user.js";

// 1. Create isolated connection instance
const connection = mongoose.createConnection(
  process.env.MONGODB_URI || "mongodb://localhost:27017/mydb"
);

// 2. Wrap connection in official RovixJS adapter
export const mongooseAdapter = createMongooseAdapter({
  name: "primary",
  connection,
  models: [
    { name: "User", schema: userSchema },
  ],
});

// 3. Create modular feature for DI container
export const mongooseFeature = createMongooseFeature({
  adapter: mongooseAdapter,
});

// 4. Export injection tokens
export const MONGOOSE_TOKEN = getMongooseToken("primary");
export const USER_MODEL_TOKEN = getMongooseModelToken("User", "primary");
```

---

## 5. Injecting Mongoose Models into Repositories

Inject the registered Mongoose model directly into your domain repository:

```typescript
import type { Model } from "mongoose";
import { USER_MODEL_TOKEN } from "../database/index.js";
import type { UserDocument } from "../database/models/user.js";

export class UserRepository {
  static readonly inject = [USER_MODEL_TOKEN] as const;

  constructor(private readonly userModel: Model<UserDocument>) {}

  async findById(id: string): Promise<UserDocument | null> {
    return this.userModel.findById(id).exec();
  }

  async create(data: { name: string; email: string }): Promise<UserDocument> {
    return this.userModel.create(data);
  }

  async delete(id: string): Promise<void> {
    await this.userModel.findByIdAndDelete(id).exec();
  }
}
```

---

## 6. Next Steps

- Explore [Database Core & Registry](./DATABASE_INTEGRATION.md).
- Follow the [Complete Users CRUD Master Tutorial](../tutorials/CRUD_TUTORIAL.md).
