# Project Structure

**Framework Packages:** `@rovixjs/core`, `@rovixjs/node`, `@rovixjs/router`  
**Audience:** Backend Developers  
**Level:** Beginner  
**Prerequisites:** Familiarity with TypeScript ESM (`NodeNext`) projects  
**Related Guides:** [Getting Started](./QUICKSTART.md), [Core Concepts](../core-concepts/DEPENDENCY_INJECTION.md), [CLI & Generators](../cli/CLI_AND_GENERATORS.md)

---

## 1. What Is This & Why Does It Exist?

RovixJS organizes backends by **domain feature** (`src/features/<feature>`) rather than global type-grouped folders (`controllers/`, `services/`). Co-locating a feature's routes, handlers/controllers, services, schemas, and `defineFeature(...)` manifest keeps boundaries clear and scales cleanly as teams grow.

---

## 2. Canonical Feature-Oriented Layout

Projects scaffolded with `create-rovixjs --starter database` follow this topology:

```text
my-rovix-app/
├── src/
│   ├── app.ts                    # Application assembly (createNodeHttpApplication)
│   ├── server.ts                 # Process entry point (app.listen + signal traps)
│   ├── config/
│   │   └── app.config.ts         # Configuration definition & secretPaths
│   ├── database/                 # ORM connection & DI feature (database starter)
│   └── features/
│       └── users/
│           ├── users.schema.ts   # Request validation schemas (Standard Schema v1)
│           ├── users.service.ts  # Business logic (constructor DI)
│           ├── users.route.ts    # Route definitions or controller
│           └── users.feature.ts  # defineFeature({ name, providers, exports, routes })
├── tests/
│   └── users.test.ts             # Vitest integration tests (ephemeral port or app.handle)
├── .env.example
├── tsconfig.json                 # "module": "NodeNext", "strict": true
└── package.json                  # "type": "module"
```

---

## 3. Verified Bootstrap & Feature Examples

### Configuration (`src/config/app.config.ts`)

`createConfigurationSnapshot(definition)` takes **one** configuration definition object and returns `Promise<ConfigurationSnapshot<T>>`. Values are read via `config.get()` (zero arguments):

```typescript
import { createConfigurationSnapshot } from "@rovixjs/core";

export interface AppConfig {
  readonly server: {
    readonly host: string;
    readonly port: number;
  };
}

export async function loadConfiguration() {
  return createConfigurationSnapshot<AppConfig>({
    secretPaths: [],
    validate: (input) => {
      const env = (input ?? {}) as Record<string, string | undefined>;
      return {
        server: {
          host: env["HOST"] ?? "127.0.0.1",
          port: Number(env["PORT"] ?? 3000),
        },
      };
    },
    input: process.env,
  });
}
```

### Feature Providers & Routes (`src/features/users/`)

Providers are registered with `defineProvider({ provide, useClass | useValue | factory | useExisting, inject? })`, and handlers accept a **single** `(ctx)` parameter:

```typescript
import { createToken, defineFeature, defineProvider } from "@rovixjs/core";
import { NotFoundError } from "@rovixjs/http";
import type { NodeHttpRequest } from "@rovixjs/node";
import type { RouteContext } from "@rovixjs/router";

export interface UserRecord {
  readonly id: string;
  readonly name: string;
}

export class UserRepository {
  async findById(id: string): Promise<UserRecord | undefined> {
    return id === "1" ? { id: "1", name: "Ada Lovelace" } : undefined;
  }
}

export class UserService {
  static readonly inject = [UserRepository] as const;

  constructor(private readonly repo: UserRepository) {}

  findById(id: string): Promise<UserRecord | undefined> {
    return this.repo.findById(id);
  }
}

export class UserController {
  static readonly inject = [UserService] as const;

  constructor(private readonly users: UserService) {}

  async getById(ctx: RouteContext<NodeHttpRequest>) {
    const id = ctx.getParam("id") ?? "";
    const user = await this.users.findById(id);
    if (!user) {
      throw new NotFoundError(`User '${id}' not found.`);
    }
    return ctx.json({ user });
  }
}

export const USER_SERVICE_TOKEN = createToken<UserService>("users.service");

export const usersFeature = defineFeature({
  name: "users",
  providers: [
    UserRepository,
    defineProvider<unknown>({
      provide: USER_SERVICE_TOKEN,
      useClass: UserService,
    }),
    UserController,
  ],
  exports: [USER_SERVICE_TOKEN],
  routes: {
    prefix: "/api/users",
    controller: UserController,
    routes: {
      "GET /:id": "getById",
    },
  },
});
```

### Entry Point (`src/server.ts`)

Use `app.listen(port, host)` and `app.shutdown()` (never `app.start()`):

```typescript
import { createNodeHttpApplication } from "@rovixjs/node";
import { usersFeature } from "./features/users/users.feature.js";
import { loadConfiguration } from "./config/app.config.js";

const snapshot = await loadConfiguration();
const { server } = snapshot.get();

const app = createNodeHttpApplication({
  features: [usersFeature],
});

const address = await app.listen(server.port, server.host);
console.log(`Server listening on http://${address.host}:${address.port}`);

process.once("SIGINT", () => void app.shutdown());
process.once("SIGTERM", () => void app.shutdown());
```

*(Note: When writing TypeScript with `"moduleResolution": "NodeNext"`, relative imports use `.js` extensions even for `.ts` source files.)*

---

## 4. Next Steps

- [Core Concepts (DI & Features)](../core-concepts/DEPENDENCY_INJECTION.md) — Understand provider scopes, feature visibility, and overrides.
- [Configuration](../core-concepts/CONFIGURATION.md) — Deep dive into `ConfigurationSnapshot` and secret redaction.
