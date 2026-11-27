// AUTO-GENERATED from docs/tutorials/BEGINNER_PROJECTS.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "beginner-projects",
  "title": "Beginner Progressive Projects",
  "section": "Tutorials",
  "description": "Step-by-step beginner projects: Hello World parameters endpoint and validated Task Management API with middleware and assertions.",
  "keywords": [
    "beginner",
    "hello world",
    "tasks api",
    "middleware",
    "validation",
    "tutorial"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "project-1-hello-world-&-route-parameters-10-min",
      "text": "Project 1: Hello World & Route Parameters (10 min)",
      "level": 2
    },
    {
      "id": "project-1-learning-objectives",
      "text": "Project 1: Learning Objectives",
      "level": 3
    },
    {
      "id": "complete-runnable-file-srchello-apits",
      "text": "Complete Runnable File (`src/hello-api.ts`)",
      "level": 3
    },
    {
      "id": "expected-console-&-api-response",
      "text": "Expected Console & API Response",
      "level": 3
    },
    {
      "id": "project-2-middleware-&-validated-tasks-api-25-min",
      "text": "Project 2: Middleware & Validated Tasks API (25 min)",
      "level": 2
    },
    {
      "id": "project-2-learning-objectives",
      "text": "Project 2: Learning Objectives",
      "level": 3
    },
    {
      "id": "project-directory-layout",
      "text": "Project Directory Layout",
      "level": 3
    },
    {
      "id": "complete-source-files",
      "text": "Complete Source Files",
      "level": 3
    },
    {
      "id": "common-beginner-mistakes-to-avoid",
      "text": "Common Beginner Mistakes to Avoid",
      "level": 3
    },
    {
      "id": "next-steps",
      "text": "Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "Project 1: Hello World & Route Parameters (10 min)"
    },
    {
      "title": "Project 1: Learning Objectives",
      "headingLevel": 3,
      "list": [
        "Create a `createNodeHttpApplication` server bound to an ephemeral port (`0`).",
        "Read path parameters (`ctx.getParam`) and query parameters (`ctx.getQuery`).",
        "Return JSON payloads with explicit status codes and shut down gracefully."
      ]
    },
    {
      "title": "Complete Runnable File (`src/hello-api.ts`)",
      "headingLevel": 3,
      "code": {
        "id": "beginner-projects-code-1",
        "language": "typescript",
        "filename": "src/hello-api.ts",
        "content": "import assert from \"node:assert/strict\";\nimport { createNodeHttpApplication } from \"@rovixjs-internal/node\";\n\nconst app = createNodeHttpApplication();\n\napp.get(\"/health\", (ctx) => ctx.json({ status: \"ok\" }));\n\napp.get(\"/hello/:name\", (ctx) => {\n  const name = ctx.getParam(\"name\") ?? \"world\";\n  const excited = ctx.getQuery(\"excited\") === \"true\";\n  const greeting = excited ? `HELLO, ${name.toUpperCase()}!` : `Hello, ${name}!`;\n  return ctx.json({ greeting });\n});\n\nconst addr = await app.listen(0, \"127.0.0.1\");\nconst baseUrl = `http://${addr.host}:${String(addr.port)}`;\n\ntry {\n  const res = await fetch(`${baseUrl}/hello/rovix?excited=true`);\n  assert.equal(res.status, 200);\n  const body = (await res.json()) as { greeting: string };\n  assert.equal(body.greeting, \"HELLO, ROVIX!\");\n  console.log(\"Verified greeting:\", body);\n} finally {\n  await app.shutdown();\n}",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "title": "Expected Console & API Response",
      "headingLevel": 3,
      "list": [
        "`GET /hello/rovix?excited=true` -> `200 OK` `{ \"greeting\": \"HELLO, ROVIX!\" }`"
      ]
    },
    {
      "title": "Project 2: Middleware & Validated Tasks API (25 min)"
    },
    {
      "title": "Project 2: Learning Objectives",
      "headingLevel": 3,
      "list": [
        "Build an end-to-end **Task Management API** supporting create, list, toggle completion, and delete.",
        "Enforce request validation using `@rovixjs-internal/validation` (`validateRequest`).",
        "Return standards-compliant RFC 7807 `400 Bad Request` and `404 Not Found` errors via `createHttpErrorHandler`.",
        "Add request correlation logging middleware (`x-request-id`)."
      ]
    },
    {
      "title": "Project Directory Layout",
      "headingLevel": 3,
      "code": {
        "id": "beginner-projects-code-2",
        "language": "text",
        "content": "task-manager-beginner/\n└── src/\n    ├── tasks.store.ts       # In-memory store with NotFoundError domain guards\n    ├── tasks.validator.ts   # Input schema rules\n    └── server.ts            # Application assembly, middleware & verification requests",
        "executable": false,
        "verificationType": "none",
        "skipReason": "non-code-artifact",
        "verificationNotes": "Configuration, template, diagram, or terminal output illustration"
      }
    },
    {
      "title": "Complete Source Files",
      "headingLevel": 3,
      "text": "**File:** `src/tasks.store.ts`",
      "code": {
        "id": "beginner-projects-code-3",
        "language": "typescript",
        "filename": "src/tasks.store.ts",
        "content": "import { NotFoundError } from \"@rovixjs-internal/http\";\n\nexport interface TaskRecord {\n  readonly id: string;\n  readonly title: string;\n  readonly completed: boolean;\n  readonly createdAt: string;\n}\n\nexport function createTaskStore() {\n  const items = new Map<string, TaskRecord>();\n  let nextSeq = 1;\n\n  return Object.freeze({\n    list(): readonly TaskRecord[] {\n      return [...items.values()];\n    },\n    get(id: string): TaskRecord {\n      const task = items.get(id);\n      if (!task) throw new NotFoundError(`Task '${id}' not found.`);\n      return task;\n    },\n    create(title: string): TaskRecord {\n      const task: TaskRecord = Object.freeze({\n        id: `task_${String(nextSeq++)}`,\n        title,\n        completed: false,\n        createdAt: new Date().toISOString(),\n      });\n      items.set(task.id, task);\n      return task;\n    },\n    toggle(id: string): TaskRecord {\n      const existing = this.get(id);\n      const updated = Object.freeze({ ...existing, completed: !existing.completed });\n      items.set(id, updated);\n      return updated;\n    },\n    remove(id: string): void {\n      if (!items.delete(id)) throw new NotFoundError(`Task '${id}' not found.`);\n    },\n  });\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**File:** `src/tasks.validator.ts`",
      "code": {
        "id": "beginner-projects-code-4",
        "language": "typescript",
        "filename": "src/tasks.validator.ts",
        "content": "import { ValidationError } from \"@rovixjs-internal/validation\";\n\nexport interface CreateTaskPayload {\n  readonly title: string;\n}\n\nexport function validateCreateTask(raw: unknown): CreateTaskPayload {\n  if (typeof raw !== \"object\" || raw === null || !(\"title\" in raw)) {\n    throw new ValidationError([{ message: \"Expected JSON object with 'title'.\", path: [\"title\"] }]);\n  }\n  const title = typeof (raw as { title: unknown }).title === \"string\"\n    ? (raw as { title: string }).title.trim()\n    : \"\";\n  if (title.length < 3) {\n    throw new ValidationError([\n      { message: \"Task title must be at least 3 characters.\", path: [\"title\"] },\n    ]);\n  }\n  return { title };\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**File:** `src/server.ts`",
      "code": {
        "id": "beginner-projects-code-5",
        "language": "typescript",
        "filename": "src/server.ts",
        "content": "import assert from \"node:assert/strict\";\nimport { createHttpErrorHandler, type HttpMiddleware } from \"@rovixjs-internal/http\";\nimport { createNodeHttpApplication } from \"@rovixjs-internal/node\";\nimport type { RouteContext } from \"@rovixjs-internal/router\";\nimport { validateRequest } from \"@rovixjs-internal/validation\";\nimport { createTaskStore } from \"./tasks.store.js\";\nimport { validateCreateTask } from \"./tasks.validator.js\";\n\nconst store = createTaskStore();\nconst errorHandler = createHttpErrorHandler({ environment: \"test\" });\n\nconst attachRequestId: HttpMiddleware<RouteContext> = async (ctx, next) => {\n  const reqId = ctx.getHeader(\"x-request-id\") ?? crypto.randomUUID();\n  const res = await next();\n  return Object.freeze({\n    ...res,\n    headers: Object.freeze({ ...(res.headers ?? {}), \"x-request-id\": reqId }),\n  });\n};\n\nconst app = createNodeHttpApplication({\n  http: { handleRequestError: errorHandler },\n});\n\napp.use(attachRequestId);\n\napp.group(\"/api/tasks\", (routes) => {\n  routes.get(\"/\", (ctx) => ctx.json({ data: store.list() }));\n\n  routes.post(\"/\", async (ctx) => {\n    const body = await ctx.readJson();\n    const input = await validateRequest(body, validateCreateTask);\n    return ctx.json({ data: store.create(input.title) }, 201);\n  });\n\n  routes.patch(\"/:id/toggle\", (ctx) => {\n    const updated = store.toggle(ctx.getParam(\"id\") ?? \"\");\n    return ctx.json({ data: updated });\n  });\n\n  routes.delete(\"/:id\", (ctx) => {\n    store.remove(ctx.getParam(\"id\") ?? \"\");\n    return ctx.empty(204);\n  });\n});\n\nconst addr = await app.listen(0, \"127.0.0.1\");\nconst baseUrl = `http://${addr.host}:${String(addr.port)}`;\n\ntry {\n  // 1) Invalid payload -> 400 RFC 7807 Problem Details\n  const invalid = await fetch(`${baseUrl}/api/tasks`, {\n    method: \"POST\",\n    headers: { \"content-type\": \"application/json\" },\n    body: JSON.stringify({ title: \"Hi\" }),\n  });\n  assert.equal(invalid.status, 400);\n\n  // 2) Create -> Toggle -> Delete\n  const created = await fetch(`${baseUrl}/api/tasks`, {\n    method: \"POST\",\n    headers: { \"content-type\": \"application/json\", \"x-request-id\": \"req-101\" },\n    body: JSON.stringify({ title: \"Write beginner tutorial\" }),\n  });\n  assert.equal(created.status, 201);\n  assert.equal(created.headers.get(\"x-request-id\"), \"req-101\");\n  const createdJson = (await created.json()) as { data: { id: string } };\n\n  const toggled = await fetch(`${baseUrl}/api/tasks/${createdJson.data.id}/toggle`, {\n    method: \"PATCH\",\n  });\n  assert.equal(toggled.status, 200);\n\n  const deleted = await fetch(`${baseUrl}/api/tasks/${createdJson.data.id}`, {\n    method: \"DELETE\",\n  });\n  assert.equal(deleted.status, 204);\n  console.log(\"Beginner Tasks API flow verified!\");\n} finally {\n  await app.shutdown();\n}",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "title": "Common Beginner Mistakes to Avoid",
      "headingLevel": 3,
      "list": [
        "Calling `ctx.readJson()` inside `POST` routes without error handling? When `http: { handleRequestError }` is wired, invalid JSON throws `BadRequestError` automatically (`400`, `ROVIX_INVALID_JSON`).",
        "Mutating frozen `res.headers` in place—always clone (`Object.freeze({ ...(res.headers ?? {}), ... })`) inside middleware."
      ],
      "listOrdered": true
    },
    {
      "title": "Next Steps",
      "list": [
        "Compare how the same CRUD resource scales with Dependency Injection in [Functional Development](/docs/functional-development) and [Class-Based Development](/docs/class-based-development).",
        "Continue to [Level 2: Complete Users CRUD Tutorial](/docs/crud-tutorial)."
      ]
    }
  ]
};

export default doc;
