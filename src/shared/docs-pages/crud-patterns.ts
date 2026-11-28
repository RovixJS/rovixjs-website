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
      "id": "functional-vs-class-crud-wiring-summary",
      "text": "Functional vs. Class CRUD Wiring Summary",
      "level": 2
    },
    {
      "id": "1-functional-repository-+-factory-route-group-appgroup",
      "text": "1. Functional Repository + Factory Route Group (`app.group`)",
      "level": 3
    },
    {
      "id": "2-class-based-controller-+-definecontroller",
      "text": "2. Class-Based Controller + `defineController`",
      "level": 3
    },
    {
      "id": "key-rules-to-remember-across-both-patterns",
      "text": "Key Rules to Remember Across Both Patterns",
      "level": 2
    },
    {
      "id": "continue-learning",
      "text": "Continue Learning",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "Functional vs. Class CRUD Wiring Summary"
    },
    {
      "title": "1. Functional Repository + Factory Route Group (`app.group`)",
      "headingLevel": 3,
      "code": {
        "id": "crud-patterns-code-1",
        "language": "typescript",
        "filename": "crud-patterns-1.ts",
        "content": "import { createNodeHttpApplication } from \"@rovixjs-internal/node\";\nimport { NotFoundError, createHttpErrorHandler } from \"@rovixjs-internal/http\";\n\nexport function createNotesApp() {\n  const notes = new Map<string, { id: string; title: string }>();\n  const app = createNodeHttpApplication({\n    http: { handleRequestError: createHttpErrorHandler({ environment: \"test\" }) },\n  });\n\n  app.group(\"/api/notes\", (routes) => {\n    routes.get(\"/\", (ctx) => ctx.json({ data: [...notes.values()] }));\n    routes.get(\"/:id\", (ctx) => {\n      const id = ctx.getParam(\"id\") ?? \"\";\n      const item = notes.get(id);\n      if (!item) throw new NotFoundError(`Note '${id}' not found.`);\n      return ctx.json({ data: item });\n    });\n    routes.post(\"/\", async (ctx) => {\n      const body = await ctx.readJson<{ readonly title?: string }>();\n      const id = crypto.randomUUID();\n      const created = { id, title: body.title ?? \"Untitled\" };\n      notes.set(id, created);\n      return ctx.json({ data: created }, 201);\n    });\n  });\n\n  return app;\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "2. Class-Based Controller + `defineController`",
      "headingLevel": 3,
      "code": {
        "id": "crud-patterns-code-2",
        "language": "typescript",
        "filename": "crud-patterns-2.ts",
        "content": "import { NotFoundError } from \"@rovixjs-internal/http\";\nimport {\n  defineController,\n  type ClassConstructor,\n  type RouteContext,\n} from \"@rovixjs-internal/router\";\n\nexport class NotesService {\n  readonly #notes = new Map<string, { id: string; title: string }>();\n\n  list() {\n    return [...this.#notes.values()];\n  }\n\n  getById(id: string) {\n    const note = this.#notes.get(id);\n    if (!note) throw new NotFoundError(`Note '${id}' not found.`);\n    return note;\n  }\n\n  create(title: string) {\n    const created = { id: crypto.randomUUID(), title };\n    this.#notes.set(created.id, created);\n    return created;\n  }\n}\n\nexport class NotesController {\n  static readonly inject = [NotesService] as const;\n  readonly #service: NotesService;\n\n  constructor(service: NotesService) {\n    this.#service = service;\n  }\n\n  list(ctx: RouteContext) {\n    return ctx.json({ data: this.#service.list() });\n  }\n\n  getOne(ctx: RouteContext) {\n    return ctx.json({ data: this.#service.getById(ctx.getParam(\"id\") ?? \"\") });\n  }\n\n  async create(ctx: RouteContext) {\n    const body = await ctx.readJson<{ readonly title?: string }>();\n    return ctx.json({ data: this.#service.create(body.title ?? \"Untitled\") }, 201);\n  }\n}\n\nexport const notesControllerDef = defineController({\n  controller: NotesController as unknown as ClassConstructor,\n  prefix: \"/api/notes\",\n  routes: {\n    \"GET /\": \"list\",\n    \"GET /:id\": \"getOne\",\n    \"POST /\": \"create\",\n  },\n});",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "Key Rules to Remember Across Both Patterns",
      "list": [
        "**Always handle DI controller mounting cleanly**: Register controllers using `app.controller(def)` or `feature.routes` rather than inside `app.group(...)`.",
        "**Never trust unvalidated payloads**: Pair JSON reading with `@rovixjs-internal/validation` (`validateRequest` or `createValidationMiddleware`).",
        "**Throw typed `HttpError`s**: Throw `NotFoundError` (404), `ConflictError` (409), or `ValidationError` (400) and let `createHttpErrorHandler` produce consistent RFC 7807 Problem Details."
      ],
      "listOrdered": true
    },
    {
      "title": "Continue Learning",
      "list": [
        "[Complete Functional Track (with Users CRUD + Tests)](/docs/functional-development)",
        "[Complete Class-Based Track (with Users CRUD + Tests)](/docs/class-based-development)",
        "[Complete Users CRUD Master Tutorial (Zero-Setup In-Memory + Vitest)](/docs/crud-tutorial)"
      ]
    }
  ]
};

export default doc;
