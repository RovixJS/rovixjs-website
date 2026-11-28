# Beginner Progressive Projects

**Section:** 14 — Tutorials & Guides (Level 1 — Beginner)
**Estimated Time:** 30–45 minutes
**Prerequisites:** [Installation](../getting-started/INSTALLATION.md), [Quickstart](../getting-started/QUICKSTART.md)

This guided progression takes you from a zero-dependency **Hello World server** to a validated **Task Management REST API** with RFC 7807 error handling and in-memory HTTP assertions.

---

## Project 1: Hello World & Route Parameters (10 min)

### Project 1: Learning Objectives
- Create a `createNodeHttpApplication` server bound to an ephemeral port (`0`).
- Read path parameters (`ctx.getParam`) and query parameters (`ctx.getQuery`).
- Return JSON payloads with explicit status codes and shut down gracefully.

### Complete Runnable File (`src/hello-api.ts`)

```ts
import assert from "node:assert/strict";
import { createNodeHttpApplication } from "@rovixjs-internal/node";

const app = createNodeHttpApplication();

app.get("/health", (ctx) => ctx.json({ status: "ok" }));

app.get("/hello/:name", (ctx) => {
  const name = ctx.getParam("name") ?? "world";
  const excited = ctx.getQuery("excited") === "true";
  const greeting = excited ? `HELLO, ${name.toUpperCase()}!` : `Hello, ${name}!`;
  return ctx.json({ greeting });
});

const addr = await app.listen(0, "127.0.0.1");
const baseUrl = `http://${addr.host}:${String(addr.port)}`;

try {
  const res = await fetch(`${baseUrl}/hello/rovix?excited=true`);
  assert.equal(res.status, 200);
  const body = (await res.json()) as { greeting: string };
  assert.equal(body.greeting, "HELLO, ROVIX!");
  console.log("Verified greeting:", body);
} finally {
  await app.shutdown();
}
```

### Expected Console & API Response
- `GET /hello/rovix?excited=true` -> `200 OK` `{ "greeting": "HELLO, ROVIX!" }`

---

## Project 2: Middleware & Validated Tasks API (25 min)

### Project 2: Learning Objectives
- Build an end-to-end **Task Management API** supporting create, list, toggle completion, and delete.
- Enforce request validation using `@rovixjs-internal/validation` (`validateRequest`).
- Return standards-compliant RFC 7807 `400 Bad Request` and `404 Not Found` errors via `createHttpErrorHandler`.
- Add request correlation logging middleware (`x-request-id`).

### Project Directory Layout

```text
task-manager-beginner/
└── src/
    ├── tasks.store.ts       # In-memory store with NotFoundError domain guards
    ├── tasks.validator.ts   # Input schema rules
    └── server.ts            # Application assembly, middleware & verification requests
```

### Complete Source Files

**File:** `src/tasks.store.ts`

```ts
import { NotFoundError } from "@rovixjs-internal/http";

export interface TaskRecord {
  readonly id: string;
  readonly title: string;
  readonly completed: boolean;
  readonly createdAt: string;
}

export function createTaskStore() {
  const items = new Map<string, TaskRecord>();
  let nextSeq = 1;

  return Object.freeze({
    list(): readonly TaskRecord[] {
      return [...items.values()];
    },
    get(id: string): TaskRecord {
      const task = items.get(id);
      if (!task) throw new NotFoundError(`Task '${id}' not found.`);
      return task;
    },
    create(title: string): TaskRecord {
      const task: TaskRecord = Object.freeze({
        id: `task_${String(nextSeq++)}`,
        title,
        completed: false,
        createdAt: new Date().toISOString(),
      });
      items.set(task.id, task);
      return task;
    },
    toggle(id: string): TaskRecord {
      const existing = this.get(id);
      const updated = Object.freeze({ ...existing, completed: !existing.completed });
      items.set(id, updated);
      return updated;
    },
    remove(id: string): void {
      if (!items.delete(id)) throw new NotFoundError(`Task '${id}' not found.`);
    },
  });
}
```

**File:** `src/tasks.validator.ts`

```ts
import { ValidationError } from "@rovixjs-internal/validation";

export interface CreateTaskPayload {
  readonly title: string;
}

export function validateCreateTask(raw: unknown): CreateTaskPayload {
  if (typeof raw !== "object" || raw === null || !("title" in raw)) {
    throw new ValidationError([{ message: "Expected JSON object with 'title'.", path: ["title"] }]);
  }
  const title = typeof (raw as { title: unknown }).title === "string"
    ? (raw as { title: string }).title.trim()
    : "";
  if (title.length < 3) {
    throw new ValidationError([
      { message: "Task title must be at least 3 characters.", path: ["title"] },
    ]);
  }
  return { title };
}
```

**File:** `src/server.ts`

```ts
import assert from "node:assert/strict";
import { createHttpErrorHandler, type HttpMiddleware } from "@rovixjs-internal/http";
import { createNodeHttpApplication } from "@rovixjs-internal/node";
import type { RouteContext } from "@rovixjs-internal/router";
import { validateRequest } from "@rovixjs-internal/validation";
import { createTaskStore } from "./tasks.store.js";
import { validateCreateTask } from "./tasks.validator.js";

const store = createTaskStore();
const errorHandler = createHttpErrorHandler({ environment: "test" });

const attachRequestId: HttpMiddleware<RouteContext> = async (ctx, next) => {
  const reqId = ctx.getHeader("x-request-id") ?? crypto.randomUUID();
  const res = await next();
  return Object.freeze({
    ...res,
    headers: Object.freeze({ ...(res.headers ?? {}), "x-request-id": reqId }),
  });
};

const app = createNodeHttpApplication({
  http: { handleRequestError: errorHandler },
});

app.use(attachRequestId);

app.group("/api/tasks", (routes) => {
  routes.get("/", (ctx) => ctx.json({ data: store.list() }));

  routes.post("/", async (ctx) => {
    const body = await ctx.readJson();
    const input = await validateRequest(body, validateCreateTask);
    return ctx.json({ data: store.create(input.title) }, 201);
  });

  routes.patch("/:id/toggle", (ctx) => {
    const updated = store.toggle(ctx.getParam("id") ?? "");
    return ctx.json({ data: updated });
  });

  routes.delete("/:id", (ctx) => {
    store.remove(ctx.getParam("id") ?? "");
    return ctx.empty(204);
  });
});

const addr = await app.listen(0, "127.0.0.1");
const baseUrl = `http://${addr.host}:${String(addr.port)}`;

try {
  // 1) Invalid payload -> 400 RFC 7807 Problem Details
  const invalid = await fetch(`${baseUrl}/api/tasks`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ title: "Hi" }),
  });
  assert.equal(invalid.status, 400);

  // 2) Create -> Toggle -> Delete
  const created = await fetch(`${baseUrl}/api/tasks`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-request-id": "req-101" },
    body: JSON.stringify({ title: "Write beginner tutorial" }),
  });
  assert.equal(created.status, 201);
  assert.equal(created.headers.get("x-request-id"), "req-101");
  const createdJson = (await created.json()) as { data: { id: string } };

  const toggled = await fetch(`${baseUrl}/api/tasks/${createdJson.data.id}/toggle`, {
    method: "PATCH",
  });
  assert.equal(toggled.status, 200);

  const deleted = await fetch(`${baseUrl}/api/tasks/${createdJson.data.id}`, {
    method: "DELETE",
  });
  assert.equal(deleted.status, 204);
  console.log("Beginner Tasks API flow verified!");
} finally {
  await app.shutdown();
}
```

### Common Beginner Mistakes to Avoid
1. Calling `ctx.readJson()` inside `POST` routes without error handling? When `http: { handleRequestError }` is wired, invalid JSON throws `BadRequestError` automatically (`400`, `ROVIX_INVALID_JSON`).
2. Mutating frozen `res.headers` in place—always clone (`Object.freeze({ ...(res.headers ?? {}), ... })`) inside middleware.

---

## Next Steps

- Compare how the same CRUD resource scales with Dependency Injection in [Functional Development](../programming-styles/FUNCTIONAL_DEVELOPMENT.md) and [Class-Based Development](../programming-styles/CLASS_BASED_DEVELOPMENT.md).
- Continue to [Level 2: Complete Users CRUD Tutorial](./CRUD_TUTORIAL.md).
