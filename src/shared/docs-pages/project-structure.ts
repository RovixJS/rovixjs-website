// AUTO-GENERATED from docs/getting-started/PROJECT_STRUCTURE.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "project-structure",
  "title": "Project Structure",
  "section": "Getting Started",
  "description": "Feature-oriented directory conventions, configuration loading, DI feature registration, and clean server bootstrapping.",
  "keywords": [
    "project structure",
    "folders",
    "features",
    "layout",
    "architecture"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-what-is-this-&-why-does-it-exist",
      "text": "1. What Is This & Why Does It Exist?",
      "level": 2
    },
    {
      "id": "2-canonical-feature-oriented-layout",
      "text": "2. Canonical Feature-Oriented Layout",
      "level": 2
    },
    {
      "id": "3-verified-bootstrap-&-feature-examples",
      "text": "3. Verified Bootstrap & Feature Examples",
      "level": 2
    },
    {
      "id": "configuration-srcconfigappconfigts",
      "text": "Configuration (`src/config/app.config.ts`)",
      "level": 3
    },
    {
      "id": "feature-providers-&-routes-srcfeaturesusers",
      "text": "Feature Providers & Routes (`src/features/users/`)",
      "level": 3
    },
    {
      "id": "entry-point-srcserverts",
      "text": "Entry Point (`src/server.ts`)",
      "level": 3
    },
    {
      "id": "4-next-steps",
      "text": "4. Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. What Is This & Why Does It Exist?",
      "text": "RovixJS organizes backends by **domain feature** (`src/features/<feature>`) rather than global type-grouped folders (`controllers/`, `services/`). Co-locating a feature's routes, handlers/controllers, services, schemas, and `defineFeature(...)` manifest keeps boundaries clear and scales cleanly as teams grow."
    },
    {
      "title": "2. Canonical Feature-Oriented Layout",
      "text": "Projects scaffolded with `create-rovixjs --starter database` follow this topology:",
      "code": {
        "id": "project-structure-code-1",
        "language": "text",
        "content": "my-rovix-app/\n├── src/\n│   ├── app.ts                    # Application assembly (createNodeHttpApplication)\n│   ├── server.ts                 # Process entry point (app.listen + signal traps)\n│   ├── config/\n│   │   └── app.config.ts         # Configuration definition & secretPaths\n│   ├── database/                 # ORM connection & DI feature (database starter)\n│   └── features/\n│       └── users/\n│           ├── users.schema.ts   # Request validation schemas (Standard Schema v1)\n│           ├── users.service.ts  # Business logic (constructor DI)\n│           ├── users.route.ts    # Route definitions or controller\n│           └── users.feature.ts  # defineFeature({ name, providers, exports, routes })\n├── tests/\n│   └── users.test.ts             # Vitest integration tests (ephemeral port or app.handle)\n├── .env.example\n├── tsconfig.json                 # \"module\": \"NodeNext\", \"strict\": true\n└── package.json                  # \"type\": \"module\"",
        "executable": false,
        "verificationType": "none"
      }
    },
    {
      "title": "3. Verified Bootstrap & Feature Examples"
    },
    {
      "title": "Configuration (`src/config/app.config.ts`)",
      "text": "`createConfigurationSnapshot(definition)` takes **one** configuration definition object and returns `Promise<ConfigurationSnapshot<T>>`. Values are read via `config.get()` (zero arguments):",
      "code": {
        "id": "project-structure-code-2",
        "language": "typescript",
        "filename": "project-structure-2.ts",
        "content": "import { createConfigurationSnapshot } from \"@rovixjs/core\";\n\nexport interface AppConfig {\n  readonly server: {\n    readonly host: string;\n    readonly port: number;\n  };\n}\n\nexport async function loadConfiguration() {\n  return createConfigurationSnapshot<AppConfig>({\n    secretPaths: [],\n    validate: (input) => {\n      const env = (input ?? {}) as Record<string, string | undefined>;\n      return {\n        server: {\n          host: env[\"HOST\"] ?? \"127.0.0.1\",\n          port: Number(env[\"PORT\"] ?? 3000),\n        },\n      };\n    },\n    input: process.env,\n  });\n}",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "Feature Providers & Routes (`src/features/users/`)",
      "text": "Providers are registered with `defineProvider({ provide, useClass | useValue | factory | useExisting, inject? })`, and handlers accept a **single** `(ctx)` parameter:",
      "code": {
        "id": "project-structure-code-3",
        "language": "typescript",
        "filename": "project-structure-3.ts",
        "content": "import { createToken, defineFeature, defineProvider } from \"@rovixjs/core\";\nimport { NotFoundError } from \"@rovixjs/http\";\nimport type { NodeHttpRequest } from \"@rovixjs/node\";\nimport type { RouteContext } from \"@rovixjs/router\";\n\nexport interface UserRecord {\n  readonly id: string;\n  readonly name: string;\n}\n\nexport class UserRepository {\n  async findById(id: string): Promise<UserRecord | undefined> {\n    return id === \"1\" ? { id: \"1\", name: \"Ada Lovelace\" } : undefined;\n  }\n}\n\nexport class UserService {\n  static readonly inject = [UserRepository] as const;\n\n  constructor(private readonly repo: UserRepository) {}\n\n  findById(id: string): Promise<UserRecord | undefined> {\n    return this.repo.findById(id);\n  }\n}\n\nexport class UserController {\n  static readonly inject = [UserService] as const;\n\n  constructor(private readonly users: UserService) {}\n\n  async getById(ctx: RouteContext<NodeHttpRequest>) {\n    const id = ctx.getParam(\"id\") ?? \"\";\n    const user = await this.users.findById(id);\n    if (!user) {\n      throw new NotFoundError(`User '${id}' not found.`);\n    }\n    return ctx.json({ user });\n  }\n}\n\nexport const USER_SERVICE_TOKEN = createToken<UserService>(\"users.service\");\n\nexport const usersFeature = defineFeature({\n  name: \"users\",\n  providers: [\n    UserRepository,\n    defineProvider<unknown>({\n      provide: USER_SERVICE_TOKEN,\n      useClass: UserService,\n    }),\n    UserController,\n  ],\n  exports: [USER_SERVICE_TOKEN],\n  routes: {\n    prefix: \"/api/users\",\n    controller: UserController,\n    routes: {\n      \"GET /:id\": \"getById\",\n    },\n  },\n});",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "Entry Point (`src/server.ts`)",
      "text": "Use `app.listen(port, host)` and `app.shutdown()` (never `app.start()`):",
      "code": {
        "id": "project-structure-code-4",
        "language": "typescript",
        "filename": "project-structure-4.ts",
        "content": "import { createNodeHttpApplication } from \"@rovixjs/node\";\nimport { usersFeature } from \"./features/users/users.feature.js\";\nimport { loadConfiguration } from \"./config/app.config.js\";\n\nconst snapshot = await loadConfiguration();\nconst { server } = snapshot.get();\n\nconst app = createNodeHttpApplication({\n  features: [usersFeature],\n});\n\nconst address = await app.listen(server.port, server.host);\nconsole.log(`Server listening on http://${address.host}:${address.port}`);\n\nprocess.once(\"SIGINT\", () => void app.shutdown());\nprocess.once(\"SIGTERM\", () => void app.shutdown());",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "text": "*(Note: When writing TypeScript with `\"moduleResolution\": \"NodeNext\"`, relative imports use `.js` extensions even for `.ts` source files.)*"
    },
    {
      "title": "4. Next Steps",
      "list": [
        "[Core Concepts (DI & Features)](/docs/core-concepts) — Understand provider scopes, feature visibility, and overrides.",
        "[Configuration](/docs/configuration) — Deep dive into `ConfigurationSnapshot` and secret redaction."
      ]
    }
  ]
};

export default doc;
