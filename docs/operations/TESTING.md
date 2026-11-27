# Testing Guide

**Framework Packages:** `@rovixjs-internal/node`, `@rovixjs-internal/core`, `@rovixjs-internal/http`, `@rovixjs-internal/router`, `@rovixjs-internal/database`, `@rovixjs-internal/observability`
**Audience:** Backend Developers, QA Engineers
**Level:** Beginner to Intermediate
**Prerequisites:** [Getting Started](../getting-started/QUICKSTART.md), [Application Lifecycle](../core-concepts/APPLICATION_LIFECYCLE.md)
**Related Guides:** [Complete Users CRUD Tutorial](../tutorials/CRUD_TUTORIAL.md), [Troubleshooting Guide](./TROUBLESHOOTING.md)

---

## 1. Learn: Isolation Tiers Without Decorator Hacks

Because RovixJS avoids mutable global singletons, multiple independent applications can execute concurrently inside the same Vitest or `node:test` worker without port collisions or leaking database pools.

> [!NOTE]
> `@rovixjs/testing` (`TEST-004`) is **Planned / Deferred** and does not exist today. Instead, RovixJS supports four layered testing patterns out of the box using standard Vitest or Node `assert`.

| Layer Under Test | Recommended Harness | Network Socket? |
| :--- | :--- | :--- |
| **Services & sanitizers** | Direct `new MyService(...)` or plain function call | No |
| **Core DI, features & config** | Core `createApplication` + `initialize()` + `overrides` + `shutdown()` | No |
| **Router paths, 405 & validation** | `createRouter((r) => ...)` + `router.handle(mockHttpRequest)` | No |
| **Full HTTP API + body/auth/errors** | Node `createApplication` + `listen(0, "127.0.0.1")` + `fetch()` | Yes (ephemeral) |
| **Database repos & health probes** | `createMockDatabaseAdapter` + `createDatabaseHealthChecker` | No |
| **Tracing spans & metrics** | `createObservabilityManager({ spanExporters: [inMemoryExporter] })` | Optional |

---

## 2. Quick Start: Ephemeral Port HTTP Test (`port: 0`)

Passing port `0` asks the operating system for a free ephemeral port so parallel tests never fail with `EADDRINUSE`:

**File:** `tests/health-endpoint.test.ts`

```ts
import assert from "node:assert/strict";
import { createApplication } from "@rovixjs-internal/node";

const app = createApplication();
app.get("/health", (ctx) => ctx.json({ ok: true }));

const addr = await app.listen(0, "127.0.0.1");
try {
  const response = await fetch(`http://${addr.host}:${String(addr.port)}/health`);
  assert.equal(response.status, 200);
  const body = (await response.json()) as { ok: boolean };
  assert.equal(body.ok, true);
} finally {
  await app.shutdown();
}
```

---

## 3. Understand & Explore Patterns

### Pattern A: Pure Unit Testing Constructor-Injected Services

Because `static readonly inject` adds zero runtime reflection hooks, instantiate services directly with inline doubles:

**File:** `src/orders.service.ts`

```ts
import { createToken } from "@rovixjs-internal/core";

export interface PaymentClient {
  charge(amount: number): Promise<boolean>;
}

export const PAYMENT_TOKEN = createToken<PaymentClient>("PaymentClient");

export class OrdersService {
  static readonly inject = [PAYMENT_TOKEN] as const;
  private readonly payments: PaymentClient;

  constructor(payments: PaymentClient) {
    this.payments = payments;
  }

  async submit(amount: number): Promise<{ readonly approved: boolean }> {
    if (amount <= 0) {
      return { approved: false };
    }
    const approved = await this.payments.charge(amount);
    return { approved };
  }
}
```

**File:** `src/orders.unit.test.ts`

```ts
import assert from "node:assert/strict";
import { OrdersService } from "./orders.service.js";

const service = new OrdersService({
  charge: async () => true,
});

assert.deepEqual(await service.submit(0), { approved: false });
assert.deepEqual(await service.submit(50), { approved: true });
```

### Pattern B: Swapping Providers with `overrides`

**File:** `src/orders.overrides.test.ts`

```ts
import {
  createApplication,
  createToken,
  defineFeature,
  defineProvider,
  type ProviderDefinition,
} from "@rovixjs-internal/core";
import { OrdersService, PAYMENT_TOKEN } from "./orders.service.js";

const ORDERS_SERVICE_TOKEN = createToken<OrdersService>("OrdersService");

const ordersFeature = defineFeature({
  name: "orders",
  providers: [
    defineProvider({
      provide: PAYMENT_TOKEN,
      useValue: { charge: async () => true },
    }) as ProviderDefinition,
    defineProvider({
      provide: ORDERS_SERVICE_TOKEN,
      useClass: OrdersService,
      inject: [PAYMENT_TOKEN],
    }) as ProviderDefinition,
  ],
  exports: [ORDERS_SERVICE_TOKEN],
});

const testApp = createApplication({
  configuration: { input: {}, validate: (v) => v },
  features: [ordersFeature],
  overrides: [
    {
      action: "replace",
      token: PAYMENT_TOKEN,
      useValue: { charge: async () => false },
    },
  ],
});

await testApp.initialize();
console.log(await testApp.container?.get(ORDERS_SERVICE_TOKEN).submit(50)); // { approved: false }
await testApp.shutdown();
```

Disable unrelated background modules in tests with `{ action: "disable", feature: "metrics-cron" }`.

### Pattern C: Socket-Free `createRouter` & `app.handle` Dispatch

Build synthetic `HttpRequest` payloads directly without binding sockets:

**File:** `src/test-router-helper.ts`

```ts
import type { HttpRequest } from "@rovixjs-internal/http";
import { createRouter } from "@rovixjs-internal/router";

export function buildRequest(method: string, url: string, jsonPayload?: unknown): HttpRequest {
  const bytes =
    jsonPayload === undefined ? undefined : Buffer.from(JSON.stringify(jsonPayload), "utf8");

  return {
    body: (async function* () {
      if (bytes !== undefined) {
        yield bytes;
      }
    })(),
    headers: jsonPayload === undefined ? {} : { "content-type": "application/json" },
    method,
    signal: new AbortController().signal,
    url,
  };
}

const router = createRouter((routes) => {
  routes.post("/echo", async (ctx) => ctx.json({ received: await ctx.readJson() }, 201));
});

const res = await router.handle(buildRequest("POST", "/echo", { hello: "test" }));
console.log(res.statusCode, res.body);
```

And with Vitest `app.handle(...)` (`tests/in-memory-vitest.test.ts`):

**File:** `tests/in-memory-vitest.test.ts`

```ts
import { Readable } from "node:stream";
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createNodeHttpApplication } from "@rovixjs-internal/node";

describe("In-memory route dispatch", () => {
  const app = createNodeHttpApplication({
    http: { port: 0 },
    routes: (r) => {
      r.get("/api/users/:id", (ctx) => ctx.json({ id: ctx.getParam("id") }));
    },
  });

  beforeAll(async () => {
    await app.initialize();
  });

  afterAll(async () => {
    await app.shutdown();
  });

  it("dispatches GET /api/users/:id cleanly", async () => {
    const res = await app.handle({
      url: "/api/users/42",
      method: "GET",
      headers: {},
      body: Readable.from([]),
      raw: {} as never,
      signal: new AbortController().signal,
    });
    expect(res.statusCode).toBe(200);
    expect(JSON.parse(String(res.body))).toEqual({ id: "42" });
  });
});
```

---

## 4. Practice: Progressive Exercises

### Exercise 1 (Beginner): Test Startup Rollback When Config Validation Fails

- **Objective**: Confirm invalid configuration puts Core `app.state === "failed"` and rejects `initialize()` with `ApplicationInitializationError`.
- **Suggested File**: `src/exercises/ex1-config-failure.test.ts`

### Exercise 2 (Intermediate): Verify Spans & Mock DB Unhealthy Readiness

- **Objective**: Pair `createMockDatabaseAdapter({ shouldFailPing: true })` and `InMemorySpanExporter`, call `GET /health`, and assert HTTP `503` plus `exporter.getFinishedSpans().length >= 1`.
- **Suggested File**: `src/exercises/ex2-db-spans.test.ts`

<details>
<summary>Solutions for Exercises 1 and 2</summary>

**File:** `src/exercises/ex1-config-failure.test.ts`

```ts
import assert from "node:assert/strict";
import { ApplicationInitializationError, createApplication } from "@rovixjs-internal/core";

const app = createApplication({
  configuration: {
    input: { port: "bad" },
    validate(raw) {
      const port = (raw as { port?: unknown }).port;
      if (typeof port !== "number") {
        throw new Error("port must be numeric");
      }
      return { port };
    },
  },
});

await assert.rejects(() => app.initialize(), ApplicationInitializationError);
assert.equal(app.state, "failed");
```

**File:** `src/exercises/ex2-db-spans.test.ts`

```ts
import assert from "node:assert/strict";
import { createDatabaseHealthCheck, createMockDatabaseAdapter } from "@rovixjs-internal/database";
import type { HttpRequest } from "@rovixjs-internal/http";
import { createApplication } from "@rovixjs-internal/node";
import {
  InMemorySpanExporter,
  createObservabilityManager,
  observability,
} from "@rovixjs-internal/observability";

const adapter = createMockDatabaseAdapter({ name: "test-db", shouldFailPing: true });
const conn = await adapter.connect({});
const exporter = new InMemorySpanExporter();
const manager = createObservabilityManager({ serviceName: "test-svc", spanExporters: [exporter] });

const app = createApplication({
  observability: observability<{ readonly request: HttpRequest }>(manager),
});
app.get("/health", async (ctx) => {
  const status = await createDatabaseHealthCheck(conn).check();
  return ctx.json(status, status.status === "healthy" ? 200 : 503);
});

const addr = await app.listen(0, "127.0.0.1");
try {
  const res = await fetch(`http://${addr.host}:${String(addr.port)}/health`);
  assert.equal(res.status, 503);
  assert.ok(exporter.getFinishedSpans().length >= 1);
} finally {
  await conn.close();
  await app.shutdown();
  await manager.shutdown();
}
```

</details>

---

## 5. Build: Tested Task API Suite Mini-Project

### Objective

Build a `tasksFeature` with validation and RFC 7807 `404` handling alongside an integration test suite verifying unit service timestamps, deterministic `CLOCK_TOKEN` overrides, and live `POST` / `GET` / `400` / `404` responses.

### Complete Source Files

**File:** `src/app.ts`

```ts
import {
  createToken,
  defineFeature,
  defineProvider,
  type ApplicationOverride,
  type FeatureHandlerContext,
  type ProviderDefinition,
} from "@rovixjs-internal/core";
import {
  NotFoundError,
  createApplication,
  type NodeHttpRequest,
  type RouteContext,
} from "@rovixjs-internal/node";
import {
  createValidationMiddleware,
  getValidatedData,
  type ValidatedRequestData,
  type ValidationSchema,
} from "@rovixjs-internal/validation";

export interface Task {
  readonly id: string;
  readonly title: string;
  readonly createdAt: string;
}

export interface Clock {
  now(): string;
}

export const CLOCK_TOKEN = createToken<Clock>("Clock");

export class TaskService {
  static readonly inject = [CLOCK_TOKEN] as const;
  readonly #tasks = new Map<string, Task>();
  private readonly clock: Clock;

  constructor(clock: Clock) {
    this.clock = clock;
  }

  create(title: string): Task {
    const task: Task = {
      createdAt: this.clock.now(),
      id: `task-${String(this.#tasks.size + 1)}`,
      title,
    };
    this.#tasks.set(task.id, task);
    return task;
  }

  get(id: string): Task {
    const found = this.#tasks.get(id);
    if (found === undefined) {
      throw new NotFoundError(`Task "${id}" not found.`);
    }
    return found;
  }
}

export const TASK_SERVICE_TOKEN = createToken<TaskService>("TaskService");

const createTaskSchema: ValidationSchema<unknown, { readonly title: string }> = {
  validate(raw) {
    const title =
      typeof raw === "object" &&
      raw !== null &&
      typeof (raw as Record<string, unknown>)["title"] === "string"
        ? ((raw as Record<string, unknown>)["title"] as string).trim()
        : "";
    if (title.length < 3) {
      return { success: false, issues: [{ path: ["title"], message: "Minimum 3 chars." }] };
    }
    return { success: true, data: { title } };
  },
};

export const tasksFeature = defineFeature<{ readonly tasks: TaskService }>({
  name: "tasks",
  providers: [
    defineProvider({
      provide: CLOCK_TOKEN,
      useValue: { now: () => new Date().toISOString() },
    }) as ProviderDefinition,
    defineProvider({
      provide: TASK_SERVICE_TOKEN,
      useClass: TaskService,
      inject: [CLOCK_TOKEN],
    }) as ProviderDefinition,
  ],
  context: (c) => ({ tasks: c.get(TASK_SERVICE_TOKEN) }),
  routes: {
    routes: {
      "POST /tasks": {
        middleware: [createValidationMiddleware({ body: createTaskSchema })],
        handler: (
          ctx: FeatureHandlerContext<
            { readonly tasks: TaskService },
            RouteContext<NodeHttpRequest>
          >,
        ) => {
          const { body } = getValidatedData<ValidatedRequestData<{ readonly title: string }>>(ctx);
          return ctx.json(ctx.context.tasks.create(body.title), 201);
        },
      },
      "GET /tasks/:id": (
        ctx: FeatureHandlerContext<{ readonly tasks: TaskService }, RouteContext<NodeHttpRequest>>,
      ) => {
        return ctx.json(ctx.context.tasks.get(ctx.getParam("id") ?? ""));
      },
    },
  },
});

export function buildTasksApp(overrides: readonly ApplicationOverride[] = []) {
  return createApplication({
    bodyParser: true,
    features: [tasksFeature],
    overrides,
  });
}
```

**File:** `tests/tasks.test.ts`

```ts
import assert from "node:assert/strict";
import { CLOCK_TOKEN, TaskService, buildTasksApp, type Task } from "../src/app.js";

const svc = new TaskService({ now: () => "2026-01-01T00:00:00.000Z" });
assert.equal(svc.create("Write tests").createdAt, "2026-01-01T00:00:00.000Z");

const app = buildTasksApp([
  {
    action: "replace",
    token: CLOCK_TOKEN,
    useValue: { now: () => "2026-11-25T12:00:00.000Z" },
  },
]);

const addr = await app.listen(0, "127.0.0.1");
const baseUrl = `http://${addr.host}:${String(addr.port)}`;

try {
  const bad = await fetch(`${baseUrl}/tasks`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ title: "No" }),
  });
  assert.equal(bad.status, 400);

  const created = await fetch(`${baseUrl}/tasks`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ title: "Deploy service" }),
  });
  assert.equal(created.status, 201);
  const task = (await created.json()) as Task;
  assert.equal(task.createdAt, "2026-11-25T12:00:00.000Z");

  const fetched = await fetch(`${baseUrl}/tasks/${task.id}`);
  assert.equal(fetched.status, 200);

  const missing = await fetch(`${baseUrl}/tasks/unknown`);
  assert.equal(missing.status, 404);
} finally {
  await app.shutdown();
}

console.log("All Task API unit and HTTP tests passed.");
```

---

## 6. Framework Verification Benchmark & Common Mistakes

- Inside the framework monorepo (`rovixjs`), suites verify **561 tests across 39 test files** (`pnpm test`) alongside ESM consumer verification (`pnpm validate:packages`).

| Symptom | Likely Cause | Solution |
| :--- | :--- | :--- |
| `EADDRINUSE` during parallel test runs | Hardcoded `app.listen(3000)` in multiple test files | Always use `await app.listen(0, "127.0.0.1")` for ephemeral OS ports. |
| Test process hangs after assertions pass | Omitted `await app.shutdown()` or undisposed `MemoryRateLimitStore` | Wrap tests in `try { ... } finally { await app.shutdown(); }` or `afterAll`. |
| Feature routes return 404 on bare `app.handle(req)` | Called `app.handle()` before `app.initialize()` compiled features | Call `await app.initialize()` before `app.handle()` or use `createRouter(...)` directly. |

---

## 7. Next Steps

- [Production Deployment](./DEPLOYMENT.md) — Configure readiness probes and graceful teardown.
- [Troubleshooting Guide](./TROUBLESHOOTING.md) — Diagnose test lifecycle or DI failures fast.
