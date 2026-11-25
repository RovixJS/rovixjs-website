// AUTO-GENERATED from docs/tutorials/CRUD_PATTERNS.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "crud-patterns",
  "title": "CRUD Architecture & Patterns",
  "section": "Tutorials",
  "description": "Compare functional feature context slices with layered Repository-Service-Controller DI architecture in RovixJS.",
  "keywords": [
    "patterns",
    "functional",
    "class",
    "repository",
    "service",
    "architecture"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-functional-context-slices-vs-class-constructor-di",
      "text": "1. Functional Context Slices vs Class Constructor DI",
      "level": 2
    },
    {
      "id": "2-functional-pattern-example",
      "text": "2. Functional Pattern Example",
      "level": 2
    },
    {
      "id": "3-class-layered-pattern-example-repository-service-controller",
      "text": "3. Class Layered Pattern Example (`Repository -> Service -> Controller`)",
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
      "title": "1. Functional Context Slices vs Class Constructor DI",
      "text": "RovixJS gives first-class support to both architectural styles on the same DI container (`ADR-029`, `ADR-033`):",
      "table": {
        "headers": [
          "Pattern",
          "When to Use",
          "Token & DI Wiring"
        ],
        "rows": [
          [
            "**Functional Feature (`context` + functions)**",
            "Lightweight microservices, stateless handlers, minimal class boilerplate",
            "Define `context: (container) => ({ db: container.get(DB_TOKEN) })` inside `defineFeature`, then read `ctx.context` inside handlers (`FeatureHandlerContext`)."
          ],
          [
            "**Class Repository + Service + Controller**",
            "Complex business logic, clear interface/test mocking, multi-dependency injection",
            "Declare `static readonly inject = [...] as const` or `defineProvider({ provide, useClass, inject })`."
          ]
        ]
      }
    },
    {
      "title": "2. Functional Pattern Example",
      "code": {
        "id": "crud-patterns-code-1",
        "language": "typescript",
        "filename": "crud-patterns-1.ts",
        "content": "import { defineFeature, type FeatureHandlerContext } from \"@rovixjs/core\";\nimport { getDrizzleToken, type DrizzleDatabaseLike } from \"@rovixjs/db-drizzle\";\nimport type { NodeHttpRequest } from \"@rovixjs/node\";\nimport type { RouteContext } from \"@rovixjs/router\";\n\nexport const DB_TOKEN = getDrizzleToken<DrizzleDatabaseLike>(\"primary\");\n\nexport const reportsFeature = defineFeature({\n  name: \"reports\",\n  context: (container) => ({\n    db: container.get(DB_TOKEN),\n  }),\n  routes: {\n    prefix: \"/api/reports\",\n    routes: {\n      \"GET /health\": async (\n        ctx: RouteContext<NodeHttpRequest> & FeatureHandlerContext<{ readonly db: DrizzleDatabaseLike }>,\n      ) => {\n        const { db } = ctx.context;\n        await db.execute?.(\"SELECT 1\");\n        return ctx.json({ ok: true });\n      },\n    },\n  },\n});",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "3. Class Layered Pattern Example (`Repository -> Service -> Controller`)",
      "text": "Use `getDrizzleToken()` and unified `defineProvider(...)` (`@rovixjs/core`):",
      "code": {
        "id": "crud-patterns-code-2",
        "language": "typescript",
        "filename": "crud-patterns-2.ts",
        "content": "import { createToken, defineFeature, defineProvider } from \"@rovixjs/core\";\nimport { getDrizzleToken, type DrizzleDatabaseLike } from \"@rovixjs/db-drizzle\";\nimport { NotFoundError } from \"@rovixjs/http\";\nimport type { NodeHttpRequest } from \"@rovixjs/node\";\nimport type { RouteContext } from \"@rovixjs/router\";\n\nconst DB_TOKEN = getDrizzleToken<DrizzleDatabaseLike>(\"primary\");\nexport const USER_REPOSITORY_TOKEN = createToken<UserRepository>(\"users.repository\");\nexport const USER_SERVICE_TOKEN = createToken<UserService>(\"users.service\");\n\nexport class UserRepository {\n  static readonly inject = [DB_TOKEN] as const;\n  constructor(private readonly db: DrizzleDatabaseLike) {}\n\n  async findAll() {\n    await this.db.execute?.(\"SELECT 1\");\n    return [];\n  }\n}\n\nexport class UserService {\n  static readonly inject = [USER_REPOSITORY_TOKEN] as const;\n  constructor(private readonly repo: UserRepository) {}\n\n  async listUsers() {\n    return this.repo.findAll();\n  }\n}\n\nexport class UserController {\n  static readonly inject = [USER_SERVICE_TOKEN] as const;\n  constructor(private readonly service: UserService) {}\n\n  async list(ctx: RouteContext<NodeHttpRequest>) {\n    const users = await this.service.listUsers();\n    return ctx.json({ users });\n  }\n\n  async missing(ctx: RouteContext<NodeHttpRequest>) {\n    throw new NotFoundError(`No record for '${ctx.params[\"id\"] ?? \"\"}'`);\n  }\n}\n\nexport const usersFeature = defineFeature({\n  name: \"users\",\n  providers: [\n    defineProvider<unknown>({ provide: USER_REPOSITORY_TOKEN, useClass: UserRepository }),\n    defineProvider<unknown>({ provide: USER_SERVICE_TOKEN, useClass: UserService }),\n    UserController,\n  ],\n  exports: [USER_SERVICE_TOKEN],\n  routes: {\n    prefix: \"/api/users\",\n    controller: UserController,\n    routes: {\n      \"GET /\": \"list\",\n    },\n  },\n});",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "4. Next Steps",
      "list": [
        "[Complete Users CRUD Tutorial](/docs/crud-tutorial)",
        "[Testing Guide](/docs/testing)"
      ]
    }
  ]
};

export default doc;
