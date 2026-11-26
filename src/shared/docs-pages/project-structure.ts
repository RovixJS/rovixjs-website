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
      "id": "1-learn-why-feature-oriented-layout-exists",
      "text": "1. Learn: Why Feature-Oriented Layout Exists",
      "level": 2
    },
    {
      "id": "2-understand-minimal-vs-database-starter-topology",
      "text": "2. Understand: Minimal vs Database Starter Topology",
      "level": 2
    },
    {
      "id": "minimal-starter-starter-minimal",
      "text": "Minimal Starter (`--starter minimal`)",
      "level": 3
    },
    {
      "id": "scaled-feature-&-database-layout-starter-database-+-domain-features",
      "text": "Scaled Feature & Database Layout (`--starter database` + Domain Features)",
      "level": 3
    },
    {
      "id": "3-build-&-verify-multi-file-feature-wiring-example",
      "text": "3. Build & Verify: Multi-File Feature Wiring Example",
      "level": 2
    },
    {
      "id": "4-next-steps",
      "text": "4. Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. Learn: Why Feature-Oriented Layout Exists",
      "text": "RovixJS organizes backends by **domain feature** (`src/features/<feature>`) rather than sprawling global type folders (`controllers/`, `services/`, `repositories/`). Co-locating a feature's schema, service, controller/routes, and `defineFeature(...)` boundary manifest keeps domain coupling explicit and scales cleanly as more modules are added."
    },
    {
      "title": "2. Understand: Minimal vs Database Starter Topology",
      "text": "`create-rovixjs` produces one of two clean starting structures depending on `--starter`:"
    },
    {
      "title": "Minimal Starter (`--starter minimal`)",
      "headingLevel": 3,
      "code": {
        "id": "project-structure-code-1",
        "language": "text",
        "content": "my-minimal-app/\n├── package.json             # \"type\": \"module\", build/dev/start/test scripts\n├── tsconfig.json            # strict: true, module: NodeNext, erasableSyntaxOnly-compatible\n├── .env.example             # PORT, HOST, NODE_ENV\n├── .gitignore\n├── README.md\n├── src/\n│   ├── config/\n│   │   └── app.config.ts    # Validated ConfigurationDefinition + secretPaths\n│   ├── app.ts               # buildApp() assembling createNodeHttpApplication + observability\n│   └── server.ts            # Process entry point calling app.listen() + SIGINT/SIGTERM shutdown\n└── tests/\n    └── health.test.ts       # Ephemeral port integration test (/health/live, /health/ready)",
        "executable": false,
        "verificationType": "none"
      }
    },
    {
      "title": "Scaled Feature & Database Layout (`--starter database` + Domain Features)",
      "headingLevel": 3,
      "text": "As an application grows or uses `--starter database`, add `src/database/` and feature slices under `src/features/`:",
      "code": {
        "id": "project-structure-code-2",
        "language": "text",
        "content": "my-rovix-app/\n├── src/\n│   ├── app.ts                    # Application assembly (createNodeHttpApplication)\n│   ├── server.ts                 # Process entry point (app.listen + signal traps)\n│   ├── config/\n│   │   └── app.config.ts         # Configuration definition & secretPaths\n│   ├── database/                 # ORM connection & DI feature (database starter)\n│   └── features/\n│       └── users/\n│           ├── users.schema.ts   # Request validation schemas (Standard Schema v1)\n│           ├── users.service.ts  # Business logic (constructor DI)\n│           ├── users.route.ts    # Route definitions or controller\n│           └── users.feature.ts  # defineFeature({ name, providers, exports, routes })\n├── tests/\n│   └── users.test.ts             # Vitest integration tests (ephemeral port or app.handle)\n├── .env.example\n├── tsconfig.json                 # \"module\": \"NodeNext\", \"strict\": true\n└── package.json                  # \"type\": \"module\"",
        "executable": false,
        "verificationType": "none"
      }
    },
    {
      "title": "3. Build & Verify: Multi-File Feature Wiring Example",
      "text": "Below is a minimal three-file vertical slice matching this structure. Notice every class declares explicit fields (avoiding TypeScript parameter properties so code complies with `erasableSyntaxOnly: true` and Node native TypeScript type-stripping) and uses explicit `.js` extensions on relative ESM imports."
    },
    {
      "text": "**File:** `src/config/app.config.ts`",
      "code": {
        "id": "project-structure-code-3",
        "language": "typescript",
        "filename": "src/config/app.config.ts",
        "content": "import { createConfigurationSnapshot } from \"@rovixjs-internal/core\";\n\nexport interface AppConfig {\n  readonly server: {\n    readonly host: string;\n    readonly port: number;\n  };\n}\n\nexport async function loadConfiguration() {\n  return createConfigurationSnapshot<AppConfig>({\n    secretPaths: [],\n    validate: (input) => {\n      const env = (input ?? {}) as Record<string, string | undefined>;\n      return {\n        server: {\n          host: env[\"HOST\"] ?? \"127.0.0.1\",\n          port: Number(env[\"PORT\"] ?? 3000),\n        },\n      };\n    },\n    input: process.env,\n  });\n}",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "text": "**File:** `src/features/users/users.feature.ts`",
      "code": {
        "id": "project-structure-code-4",
        "language": "typescript",
        "filename": "src/features/users/users.feature.ts",
        "content": "import { createToken, defineFeature, defineProvider } from \"@rovixjs-internal/core\";\nimport { NotFoundError } from \"@rovixjs-internal/http\";\nimport type { NodeHttpRequest } from \"@rovixjs-internal/node\";\nimport type { RouteContext } from \"@rovixjs-internal/router\";\n\nexport interface UserRecord {\n  readonly id: string;\n  readonly name: string;\n}\n\nexport class UserRepository {\n  async findById(id: string): Promise<UserRecord | undefined> {\n    return id === \"1\" ? { id: \"1\", name: \"Ada Lovelace\" } : undefined;\n  }\n}\n\nexport class UserService {\n  static readonly inject = [UserRepository] as const;\n  private readonly repo: UserRepository;\n\n  constructor(repo: UserRepository) {\n    this.repo = repo;\n  }\n\n  findById(id: string): Promise<UserRecord | undefined> {\n    return this.repo.findById(id);\n  }\n}\n\nexport class UserController {\n  static readonly inject = [UserService] as const;\n  private readonly users: UserService;\n\n  constructor(users: UserService) {\n    this.users = users;\n  }\n\n  async getById(ctx: RouteContext<NodeHttpRequest>) {\n    const id = ctx.getParam(\"id\") ?? \"\";\n    const user = await this.users.findById(id);\n    if (!user) {\n      throw new NotFoundError(`User '${id}' not found.`);\n    }\n    return ctx.json({ user });\n  }\n}\n\nexport const USER_SERVICE_TOKEN = createToken<UserService>(\"users.service\");\n\nexport const usersFeature = defineFeature({\n  name: \"users\",\n  providers: [\n    UserRepository,\n    defineProvider<unknown>({\n      provide: USER_SERVICE_TOKEN,\n      useClass: UserService,\n    }),\n    UserController,\n  ],\n  exports: [USER_SERVICE_TOKEN],\n  routes: {\n    prefix: \"/api/users\",\n    controller: UserController,\n    routes: {\n      \"GET /:id\": \"getById\",\n    },\n  },\n});",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "text": "**File:** `src/server.ts`",
      "code": {
        "id": "project-structure-code-5",
        "language": "typescript",
        "filename": "src/server.ts",
        "content": "import { createNodeHttpApplication } from \"@rovixjs-internal/node\";\nimport { usersFeature } from \"./features/users/users.feature.js\";\nimport { loadConfiguration } from \"./config/app.config.js\";\n\nconst snapshot = await loadConfiguration();\nconst { server } = snapshot.get();\n\nconst app = createNodeHttpApplication({\n  features: [usersFeature],\n});\n\nconst address = await app.listen(server.port, server.host);\nconsole.log(`Server listening on http://${address.host}:${String(address.port)}`);\n\nprocess.once(\"SIGINT\", () => void app.shutdown());\nprocess.once(\"SIGTERM\", () => void app.shutdown());",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "callout": {
        "type": "tip",
        "text": "Separating `buildApp()` inside `src/app.ts` from process socket binding (`app.listen()`) and signal trapping inside `src/server.ts` makes your tests much cleaner: Vitest can import `buildApp()` and invoke `app.handle(...)` without listening on a fixed port."
      }
    },
    {
      "title": "4. Next Steps",
      "list": [
        "[Core Concepts (DI & Features)](/docs/core-concepts) — Understand provider scopes, feature visibility, and test overrides.",
        "[Configuration](/docs/configuration) — Deep dive into `ConfigurationSnapshot` and secret redaction.",
        "[CLI & Generators](/docs/cli) — Generate new feature slices, controllers, services, and validators consistently with `rovix generate`."
      ]
    }
  ]
};

export default doc;
