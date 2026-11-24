# RovixJS Project Anatomy & Directory Structure

**Target Audience:** All developers structuring applications in RovixJS  
**Prerequisites:** [Installation & Scaffolding](./INSTALLATION.md)  
**Verification:** Verified against `create-rovixjs` starter templates (`minimal`, `drizzle`, `prisma`, `mongoose`)  

---

## 1. Overview — The RovixJS Modular Architecture

RovixJS applications follow a **Domain-Driven Modular Feature Architecture**. Instead of scattering related domain code across disjointed global folders (`controllers/`, `services/`, `models/`), RovixJS packages each business capability as a cohesive, self-contained **Feature Module** (`features/<domain>/`).

```
my-rovix-app/
├── package.json               # Pure ESM manifest ("type": "module")
├── tsconfig.json              # Strict NodeNext TypeScript configuration
├── .env                       # Local environment variables
├── .env.example               # Sanitized template for environment configuration
└── src/
    ├── config/                # Validated, immutable application configuration
    │   ├── index.ts           # Config schema, frozen snapshot, and secret paths
    │   └── schema.ts          # Environment variable parser
    ├── features/              # Self-contained business domain modules
    │   ├── health/            # Liveness & readiness probe feature
    │   │   ├── feature.ts     # Health feature declaration
    │   │   └── routes.ts      # Health routes (/health/live, /health/ready)
    │   └── users/             # Domain feature module (e.g., Users)
    │       ├── tokens.ts      # Branded DI injection tokens
    │       ├── repository.ts  # Database persistence layer
    │       ├── service.ts     # Business logic with constructor DI
    │       ├── controller.ts  # HTTP request/response handling
    │       ├── schemas.ts     # Standard Schema v1 validation models
    │       └── feature.ts     # Feature boundary, exports & route bindings
    ├── database/              # Database schema & adapter configuration (if ORM used)
    │   └── schema.ts          # Drizzle tables or Prisma client setup
    └── server.ts              # Canonical application entrypoint & bootstrap
```

---

## 2. File-by-File Breakdown

### 2.1. `src/server.ts` — Application Entrypoint
The root bootstrap file that brings together the configuration snapshot, the database adapter, all domain features, and the HTTP listener:

```typescript
import { createApplication, type NodeHttpRequest } from "@rovixjs/node";
import { createRouter } from "@rovixjs/router";
import { loadConfiguration } from "./config/index.js";
import { healthFeature } from "./features/health/feature.js";
import { usersFeature } from "./features/users/feature.js";

async function bootstrap() {
  // 1. Load and freeze configuration
  const config = await loadConfiguration();

  // 2. Instantiate application with modular features
  const app = createApplication({
    server: {
      host: config.get(["server", "host"]),
      port: config.get(["server", "port"]),
    },
    features: [healthFeature, usersFeature],
  });

  // 3. Initialize and start HTTP server
  await app.initialize();
  const address = await app.start();
  console.log(`Server listening at http://${address.host}:${address.port}`);

  // 4. Graceful shutdown handler
  const shutdown = async () => {
    await app.shutdown();
    process.exit(0);
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

bootstrap().catch(console.error);
```

### 2.2. `src/config/index.ts` — Configuration Snapshot
Defines schema validation and secret paths to ensure environment variables are safe and immutable:

```typescript
import { createConfigurationSnapshot, type ConfigurationDefinition } from "@rovixjs/core";

export interface AppConfig {
  server: {
    host: string;
    port: number;
  };
  database: {
    url: string;
  };
}

const configDefinition: ConfigurationDefinition<AppConfig> = {
  schema: (raw: any) => ({
    server: {
      host: String(raw?.HOST || "127.0.0.1"),
      port: Number(raw?.PORT || 3000),
    },
    database: {
      url: String(raw?.DATABASE_URL || "file:./dev.db"),
    },
  }),
  // Secret paths are automatically masked in logs
  secretPaths: [["database", "url"]],
};

export async function loadConfiguration() {
  return createConfigurationSnapshot(configDefinition, process.env);
}
```

### 2.3. `src/features/<domain>/` — Cohesive Domain Modules

Each feature directory packages everything required for a domain capability:

#### `tokens.ts` — Branded Dependency Injection Tokens
Defines runtime symbols with compile-time type branding:
```typescript
import { createToken } from "@rovixjs/core";
import type { UserService } from "./service.js";
import type { UserRepository } from "./repository.js";

export const USER_SERVICE_TOKEN = createToken<UserService>("USER_SERVICE");
export const USER_REPOSITORY_TOKEN = createToken<UserRepository>("USER_REPOSITORY");
```

#### `repository.ts` — Database Access Layer
Encapsulates database operations:
```typescript
export interface User {
  id: string;
  name: string;
  email: string;
}

export class UserRepository {
  private readonly users = new Map<string, User>();

  async findById(id: string): Promise<User | null> {
    return this.users.get(id) ?? null;
  }

  async create(user: User): Promise<User> {
    this.users.set(user.id, user);
    return user;
  }
}
```

#### `service.ts` — Business Logic Layer
Uses zero-decorator constructor dependency injection:
```typescript
import { USER_REPOSITORY_TOKEN } from "./tokens.js";
import type { UserRepository, User } from "./repository.js";

export class UserService {
  // Static inject metadata informs the DI container of constructor dependencies
  static readonly inject = [USER_REPOSITORY_TOKEN] as const;

  constructor(private readonly repository: UserRepository) {}

  async getUser(id: string): Promise<User | null> {
    return this.repository.findById(id);
  }

  async createUser(id: string, name: string, email: string): Promise<User> {
    return this.repository.create({ id, name, email });
  }
}
```

#### `controller.ts` — HTTP Action Handlers
Maps HTTP endpoints to service invocations:
```typescript
import { jsonResponse, NotFoundError } from "@rovixjs/http";
import type { RouteContext } from "@rovixjs/router";
import { USER_SERVICE_TOKEN } from "./tokens.js";
import type { UserService } from "./service.js";

export class UserController {
  static readonly inject = [USER_SERVICE_TOKEN] as const;

  constructor(private readonly userService: UserService) {}

  async getById(req: any, ctx?: RouteContext) {
    const id = ctx?.params?.["id"] as string;
    const user = await this.userService.getUser(id);
    if (!user) throw new NotFoundError(`User ${id} not found`);
    return jsonResponse(user);
  }
}
```

#### `feature.ts` — Feature Boundary & Route Registration
Declares encapsulated providers, exported tokens, and routing maps:
```typescript
import { defineFeature, defineClassProvider } from "@rovixjs/core";
import { defineController } from "@rovixjs/router";
import { USER_REPOSITORY_TOKEN, USER_SERVICE_TOKEN } from "./tokens.js";
import { UserRepository } from "./repository.js";
import { UserService } from "./service.js";
import { UserController } from "./controller.js";

const userControllerDef = defineController({
  prefix: "/api/users",
  actions: {
    getById: { method: "GET", path: "/:id", handler: "getById" },
  },
});

export const usersFeature = defineFeature({
  id: "users",
  providers: [
    defineClassProvider(USER_REPOSITORY_TOKEN, UserRepository),
    defineClassProvider(USER_SERVICE_TOKEN, UserService),
  ],
  // Only USER_SERVICE_TOKEN is exposed to other features; UserRepository remains private
  exports: [USER_SERVICE_TOKEN],
  routes: (r: any) => {
    r.registerController(userControllerDef);
  },
});
```

---

## 3. Benefits of the Modular Feature Architecture

1. **High Cohesion**: All code related to the `users` domain lives in one place. Renaming or modifying a domain capability doesn't require jumping across disparate folders.
2. **Encapsulation & Information Hiding**: The database repository is private to the `users` feature. If another feature (e.g. `orders`) needs user information, it must depend on the exported `USER_SERVICE_TOKEN`.
3. **Effortless Code Generation**: The official developer CLI (`rovix generate feature <name>`) scaffolds this entire directory structure with a single command.
4. **Testability**: Because dependencies are injected via constructor arguments and branded tokens, mocking services or repositories in unit tests requires zero monkey-patching or complex DI overrides.

---

## 4. Next Steps

- Master the [Core Concepts & Dependency Injection](../core-concepts/DEPENDENCY_INJECTION.md) paradigm.
- Understand how the [Application Lifecycle & State Engine](../core-concepts/APPLICATION_LIFECYCLE.md) operates.
