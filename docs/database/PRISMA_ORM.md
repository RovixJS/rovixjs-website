# RovixJS Prisma ORM Guide

**Framework:** RovixJS (`@rovixjs/db-prisma`, `@rovixjs/database`)  
**Audience:** Developers using Prisma ORM with RovixJS  
**Prerequisites:** Prisma schema syntax, SQL databases  
**Verification:** Verified against `tests/db-prisma-core.test.ts` (12 tests) and `tests/db-prisma-integration.test.ts` (9 tests)  

---

## 1. Overview — Prisma ORM Integration

**Prisma** is a widely adopted declarative ORM featuring automatic migrations, type generation, and intuitive query APIs.

The official RovixJS adapter (`@rovixjs/db-prisma`) integrates `PrismaClient` directly into the framework execution graph:
- **Lifecycle Coordination**: `$connect()` is executed during `app.initialize()`; `$disconnect()` is safely called during `app.shutdown()`.
- **Health Checks**: Standardized `$queryRaw` ping checks measure latency and report database status to readiness probes.
- **Constructor DI**: The typed `PrismaClient` is injected into repositories via `getPrismaToken()`.

---

## 2. Installation & Setup

Install Prisma and the RovixJS database packages:

```bash
npm install @rovixjs/database @rovixjs/db-prisma @prisma/client
npm install -D prisma
```

Initialize your Prisma schema:

```bash
npx prisma init
```

Define your models in `prisma/schema.prisma`:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model User {
  id        String   @id @default(uuid())
  name      String
  email     String   @unique
  createdAt DateTime @default(now())
}
```

Generate the Prisma Client:

```bash
npx prisma generate
```

---

## 3. Configuring the Prisma Adapter & Feature

In `src/database/index.ts`, instantiate the adapter and create the Prisma feature:

```typescript
import { PrismaClient } from "@prisma/client";
import { createPrismaAdapter, createPrismaFeature, getPrismaToken } from "@rovixjs/db-prisma";

// 1. Create client instance
export const prismaClient = new PrismaClient({
  log: ["warn", "error"],
});

// 2. Wrap client in official RovixJS adapter
export const prismaAdapter = createPrismaAdapter({
  name: "primary",
  client: prismaClient,
});

// 3. Create modular feature for DI container
export const prismaFeature = createPrismaFeature({
  adapter: prismaAdapter,
});

// 4. Export injection token for repositories
export const PRISMA_TOKEN = getPrismaToken("primary");
```

---

## 4. Injecting Prisma into Repositories

Inject `PrismaClient` into domain repositories via constructor DI:

```typescript
import type { PrismaClient, User } from "@prisma/client";
import { PRISMA_TOKEN } from "../database/index.js";

export class UserRepository {
  static readonly inject = [PRISMA_TOKEN] as const;

  constructor(private readonly prisma: PrismaClient) {}

  async findById(id: string): Promise<User | null> {
    return this.prisma.user.findUnique({
      where: { id },
    });
  }

  async create(data: { name: string; email: string }): Promise<User> {
    return this.prisma.user.create({
      data,
    });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.user.delete({
      where: { id },
    });
  }
}
```

---

## 5. Registering in Application Bootstrap

Register the `prismaFeature` when starting your application:

```typescript
import { createApplication } from "@rovixjs/node";
import { prismaFeature } from "./database/index.js";
import { usersFeature } from "./features/users/feature.js";

const app = createApplication({
  features: [prismaFeature, usersFeature],
});

await app.initialize();
await app.start();
```

During shutdown (`await app.shutdown()`), RovixJS automatically calls `prismaClient.$disconnect()`, releasing database connections without manual boilerplate.

---

## 6. Next Steps

- Explore [Database Core & Registry](./DATABASE_INTEGRATION.md).
- Follow the [Complete Users CRUD Master Tutorial](../tutorials/CRUD_TUTORIAL.md).
