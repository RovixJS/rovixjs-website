# Project Structure

**Framework Packages:** `@rovixjs-internal/core`, `@rovixjs-internal/node`, `@rovixjs-internal/router`  
**Audience:** Backend Developers  
**Level:** Beginner  
**Prerequisites:** Familiarity with TypeScript ESM (`NodeNext`) projects ([Getting Started](./QUICKSTART.md))  
**Related Guides:** [CLI & Generators](../cli/CLI_AND_GENERATORS.md), [Core Concepts (DI & Features)](../core-concepts/DEPENDENCY_INJECTION.md), [Configuration](../core-concepts/CONFIGURATION.md)

---

## 1. Learn: Why Feature-Oriented Layout Exists

RovixJS organizes backends by **domain feature** (`src/features/<feature>`) rather than sprawling global type folders (`controllers/`, `services/`, `repositories/`). Co-locating a feature's schema, service, controller/routes, and `defineFeature(...)` boundary manifest keeps domain coupling explicit and scales cleanly as more modules are added.

---

## 2. Understand: Minimal vs Database Starter Topology

`create-rovixjs` produces one of two clean starting structures depending on `--starter`:

### Minimal Starter (`--starter minimal`)

```text
my-minimal-app/
├── package.json             # "type": "module", build/dev/start/test scripts
├── tsconfig.json            # strict: true, module: NodeNext, erasableSyntaxOnly-compatible
├── .env.example             # PORT, HOST, NODE_ENV
├── .gitignore
├── README.md
├── src/
│   ├── config/
│   │   └── app.config.ts    # Validated ConfigurationDefinition + secretPaths
│   ├── app.ts               # buildApp() assembling createNodeHttpApplication + observability
│   └── server.ts            # Process entry point calling app.listen() + SIGINT/SIGTERM shutdown
└── tests/
    └── health.test.ts       # Ephemeral port integration test (/health/live, /health/ready)
```

### Scaled Feature & Database Layout (`--starter database` + Domain Features)

As an application grows or uses `--starter database`, add `src/database/` and feature slices under `src/features/`:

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

## 3. Build & Verify: Multi-File Feature Wiring Example

Below is a minimal three-file vertical slice matching this structure. Notice every class declares explicit fields (avoiding TypeScript parameter properties so code complies with `erasableSyntaxOnly: true` and Node native TypeScript type-stripping) and uses explicit `.js` extensions on relative ESM imports.

**File:** `src/config/app.config.ts`

```ts
import { createConfigurationSnapshot } from "@rovixjs-internal/core";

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

**File:** `src/features/users/users.feature.ts`

```ts
import { createToken, defineFeature, defineProvider } from "@rovixjs-internal/core";
import { NotFoundError } from "@rovixjs-internal/http";
import type { NodeHttpRequest } from "@rovixjs-internal/node";
import type { RouteContext } from "@rovixjs-internal/router";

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
  private readonly repo: UserRepository;

  constructor(repo: UserRepository) {
    this.repo = repo;
  }

  findById(id: string): Promise<UserRecord | undefined> {
    return this.repo.findById(id);
  }
}

export class UserController {
  static readonly inject = [UserService] as const;
  private readonly users: UserService;

  constructor(users: UserService) {
    this.users = users;
  }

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

**File:** `src/server.ts`

```ts
import { createNodeHttpApplication } from "@rovixjs-internal/node";
import { usersFeature } from "./features/users/users.feature.js";
import { loadConfiguration } from "./config/app.config.js";

const snapshot = await loadConfiguration();
const { server } = snapshot.get();

const app = createNodeHttpApplication({
  features: [usersFeature],
});

const address = await app.listen(server.port, server.host);
console.log(`Server listening on http://${address.host}:${String(address.port)}`);

process.once("SIGINT", () => void app.shutdown());
process.once("SIGTERM", () => void app.shutdown());
```

> [!TIP]
> Separating `buildApp()` inside `src/app.ts` from process socket binding (`app.listen()`) and signal trapping inside `src/server.ts` makes your tests much cleaner: Vitest can import `buildApp()` and invoke `app.handle(...)` without listening on a fixed port.

---

## 4. Next Steps

- [Core Concepts (DI & Features)](../core-concepts/DEPENDENCY_INJECTION.md) — Understand provider scopes, feature visibility, and test overrides.
- [Configuration](../core-concepts/CONFIGURATION.md) — Deep dive into `ConfigurationSnapshot` and secret redaction.
- [CLI & Generators](../cli/CLI_AND_GENERATORS.md) — Generate new feature slices, controllers, services, and validators consistently with `rovix generate`.
