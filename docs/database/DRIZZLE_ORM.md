# RovixJS Drizzle ORM Guide

**Framework:** RovixJS (`@rovixjs/db-drizzle`, `@rovixjs/database`)  
**Audience:** All developers building SQL-backed applications with Drizzle ORM  
**Supported Dialects:** PostgreSQL, MySQL, and SQLite  
**Verification:** Verified against Drizzle SQLite runtime fixture (`project:crud-tutorial-users`, 20/20 assertions) and `tests/db-drizzle-core.test.ts` (20 tests)  

---

## 1. Overview — Why Drizzle with RovixJS?

**Drizzle ORM** is a modern, lightweight TypeScript SQL ORM designed for maximum type safety with zero runtime overhead. Unlike traditional ORMs that generate slow, opaque SQL abstractions, Drizzle mirrors raw SQL semantics directly into TypeScript types.

Combined with RovixJS's zero-decorator constructor dependency injection, Drizzle provides:
- **Maximum Execution Speed**: Direct SQL mapping with zero reflection overhead.
- **Strict Compile-Time Types**: Schema changes instantly propagate into repository queries.
- **Clean DI Injection**: The typed database client is injected into repositories via `DRIZZLE_TOKEN`.
- **Lifecycle Integration**: Database connections are established at application startup and cleanly closed at shutdown.

---

## 2. Installation

Install the Drizzle adapter and driver for your database dialect:

### For PostgreSQL:
```bash
npm install @rovixjs/database @rovixjs/db-drizzle drizzle-orm pg
npm install -D @types/pg drizzle-kit
```

### For MySQL:
```bash
npm install @rovixjs/database @rovixjs/db-drizzle drizzle-orm mysql2
npm install -D drizzle-kit
```

### For SQLite:
```bash
npm install @rovixjs/database @rovixjs/db-drizzle drizzle-orm better-sqlite3
npm install -D @types/better-sqlite3 drizzle-kit
```

---

## 3. Defining Database Schemas

Create your schema in `src/database/schema.ts`:

### PostgreSQL Example:
```typescript
import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
```

### SQLite Example:
```typescript
import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const users = sqliteTable("users", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
});

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
```

---

## 4. Configuring the Drizzle Adapter & Feature

In `src/database/index.ts`, instantiate the adapter and create the Drizzle feature:

```typescript
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import { createDrizzleAdapter, createDrizzleFeature, getDrizzleToken } from "@rovixjs/db-drizzle";
import * as schema from "./schema.js";

const { Pool } = pg;

// 1. Create native driver pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://user:pass@localhost:5432/mydb",
});

// 2. Initialize Drizzle instance
export const db = drizzle(pool, { schema });

// 3. Create official RovixJS adapter
export const drizzleAdapter = createDrizzleAdapter({
  name: "primary",
  dialect: "postgresql",
  client: db,
  schema,
  onDisconnect: async () => {
    await pool.end();
  },
});

// 4. Create modular Drizzle feature for the DI container
export const drizzleFeature = createDrizzleFeature({
  adapter: drizzleAdapter,
});

// 5. Export injection token for repositories
export const DRIZZLE_TOKEN = getDrizzleToken("primary");
export type DrizzleDatabase = typeof db;
```

---

## 5. Injecting Drizzle into Repositories

Inject the typed Drizzle instance into domain repositories via constructor dependency injection:

```typescript
import { eq } from "drizzle-orm";
import { DRIZZLE_TOKEN, type DrizzleDatabase } from "../database/index.js";
import { users, type User, type NewUser } from "../database/schema.js";

export class UserRepository {
  // Static inject metadata binds DRIZZLE_TOKEN to constructor parameter
  static readonly inject = [DRIZZLE_TOKEN] as const;

  constructor(private readonly db: DrizzleDatabase) {}

  async findById(id: string): Promise<User | null> {
    const result = await this.db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0] ?? null;
  }

  async create(data: NewUser): Promise<User> {
    const [created] = await this.db.insert(users).values(data).returning();
    if (!created) throw new Error("Failed to create user record");
    return created;
  }

  async update(id: string, name: string): Promise<User | null> {
    const [updated] = await this.db.update(users).set({ name }).where(eq(users.id, id)).returning();
    return updated ?? null;
  }

  async delete(id: string): Promise<void> {
    await this.db.delete(users).where(eq(users.id, id));
  }
}
```

---

## 6. Next Steps

- Walk through the [Complete Users CRUD Master Tutorial](../tutorials/CRUD_TUTORIAL.md) featuring Drizzle ORM.
- Learn about [Prisma ORM Guide](./PRISMA_ORM.md) if your team uses Prisma.
