// AUTO-GENERATED from docs/operations/TESTING.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "testing",
  "title": "Testing Guide",
  "section": "Operations",
  "description": "In-memory route dispatch with app.handle(), live ephemeral port: 0 server testing with app.listen()/app.shutdown(), DI overrides, and mock DB adapters.",
  "keywords": [
    "testing",
    "vitest",
    "app.handle",
    "ephemeral port",
    "overrides",
    "mock adapter"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-learn-isolation-tiers-without-decorator-hacks",
      "text": "1. Learn: Isolation Tiers Without Decorator Hacks",
      "level": 2
    },
    {
      "id": "2-quick-start-ephemeral-port-http-test-port-0",
      "text": "2. Quick Start: Ephemeral Port HTTP Test (`port: 0`)",
      "level": 2
    },
    {
      "id": "3-understand-&-explore-patterns",
      "text": "3. Understand & Explore Patterns",
      "level": 2
    },
    {
      "id": "pattern-a-pure-unit-testing-constructor-injected-services",
      "text": "Pattern A: Pure Unit Testing Constructor-Injected Services",
      "level": 3
    },
    {
      "id": "pattern-b-swapping-providers-with-overrides",
      "text": "Pattern B: Swapping Providers with `overrides`",
      "level": 3
    },
    {
      "id": "pattern-c-socket-free-createrouter-&-apphandle-dispatch",
      "text": "Pattern C: Socket-Free `createRouter` & `app.handle` Dispatch",
      "level": 3
    },
    {
      "id": "4-practice-progressive-exercises",
      "text": "4. Practice: Progressive Exercises",
      "level": 2
    },
    {
      "id": "exercise-1-beginner-test-startup-rollback-when-config-validation-fails",
      "text": "Exercise 1 (Beginner): Test Startup Rollback When Config Validation Fails",
      "level": 3
    },
    {
      "id": "exercise-2-intermediate-verify-spans-&-mock-db-unhealthy-readiness",
      "text": "Exercise 2 (Intermediate): Verify Spans & Mock DB Unhealthy Readiness",
      "level": 3
    },
    {
      "id": "5-build-tested-task-api-suite-mini-project",
      "text": "5. Build: Tested Task API Suite Mini-Project",
      "level": 2
    },
    {
      "id": "objective",
      "text": "Objective",
      "level": 3
    },
    {
      "id": "complete-source-files",
      "text": "Complete Source Files",
      "level": 3
    },
    {
      "id": "6-framework-verification-benchmark-&-common-mistakes",
      "text": "6. Framework Verification Benchmark & Common Mistakes",
      "level": 2
    },
    {
      "id": "7-next-steps",
      "text": "7. Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. Learn: Isolation Tiers Without Decorator Hacks",
      "text": "Because RovixJS avoids mutable global singletons, multiple independent applications can execute concurrently inside the same Vitest or `node:test` worker without port collisions or leaking database pools."
    },
    {
      "callout": {
        "type": "note",
        "text": "`@rovixjs/testing` (`TEST-004`) is **Planned / Deferred** and does not exist today. Instead, RovixJS supports four layered testing patterns out of the box using standard Vitest or Node `assert`."
      },
      "table": {
        "headers": [
          "Layer Under Test",
          "Recommended Harness",
          "Network Socket?"
        ],
        "rows": [
          [
            "**Services & sanitizers**",
            "Direct `new MyService(...)` or plain function call",
            "No"
          ],
          [
            "**Core DI, features & config**",
            "Core `createApplication` + `initialize()` + `overrides` + `shutdown()`",
            "No"
          ],
          [
            "**Router paths, 405 & validation**",
            "`createRouter((r) => ...)` + `router.handle(mockHttpRequest)`",
            "No"
          ],
          [
            "**Full HTTP API + body/auth/errors**",
            "Node `createApplication` + `listen(0, \"127.0.0.1\")` + `fetch()`",
            "Yes (ephemeral)"
          ],
          [
            "**Database repos & health probes**",
            "`createMockDatabaseAdapter` + `createDatabaseHealthChecker`",
            "No"
          ],
          [
            "**Tracing spans & metrics**",
            "`createObservabilityManager({ spanExporters: [inMemoryExporter] })`",
            "Optional"
          ]
        ]
      }
    },
    {
      "title": "2. Quick Start: Ephemeral Port HTTP Test (`port: 0`)",
      "text": "Passing port `0` asks the operating system for a free ephemeral port so parallel tests never fail with `EADDRINUSE`:"
    },
    {
      "text": "**File:** `tests/health-endpoint.test.ts`",
      "code": {
        "id": "testing-code-1",
        "language": "typescript",
        "filename": "tests/health-endpoint.test.ts",
        "content": "import assert from \"node:assert/strict\";\nimport { createApplication } from \"@rovixjs-internal/node\";\n\nconst app = createApplication();\napp.get(\"/health\", (ctx) => ctx.json({ ok: true }));\n\nconst addr = await app.listen(0, \"127.0.0.1\");\ntry {\n  const response = await fetch(`http://${addr.host}:${String(addr.port)}/health`);\n  assert.equal(response.status, 200);\n  const body = (await response.json()) as { ok: boolean };\n  assert.equal(body.ok, true);\n} finally {\n  await app.shutdown();\n}",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "title": "3. Understand & Explore Patterns"
    },
    {
      "title": "Pattern A: Pure Unit Testing Constructor-Injected Services",
      "headingLevel": 3,
      "text": "Because `static readonly inject` adds zero runtime reflection hooks, instantiate services directly with inline doubles:"
    },
    {
      "text": "**File:** `src/orders.service.ts`",
      "code": {
        "id": "testing-code-2",
        "language": "typescript",
        "filename": "src/orders.service.ts",
        "content": "import { createToken } from \"@rovixjs-internal/core\";\n\nexport interface PaymentClient {\n  charge(amount: number): Promise<boolean>;\n}\n\nexport const PAYMENT_TOKEN = createToken<PaymentClient>(\"PaymentClient\");\n\nexport class OrdersService {\n  static readonly inject = [PAYMENT_TOKEN] as const;\n  private readonly payments: PaymentClient;\n\n  constructor(payments: PaymentClient) {\n    this.payments = payments;\n  }\n\n  async submit(amount: number): Promise<{ readonly approved: boolean }> {\n    if (amount <= 0) {\n      return { approved: false };\n    }\n    const approved = await this.payments.charge(amount);\n    return { approved };\n  }\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**File:** `src/orders.unit.test.ts`",
      "code": {
        "id": "testing-code-3",
        "language": "typescript",
        "filename": "src/orders.unit.test.ts",
        "content": "import assert from \"node:assert/strict\";\nimport { OrdersService } from \"./orders.service.js\";\n\nconst service = new OrdersService({\n  charge: async () => true,\n});\n\nassert.deepEqual(await service.submit(0), { approved: false });\nassert.deepEqual(await service.submit(50), { approved: true });",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "title": "Pattern B: Swapping Providers with `overrides`",
      "headingLevel": 3,
      "text": "**File:** `src/orders.overrides.test.ts`",
      "code": {
        "id": "testing-code-4",
        "language": "typescript",
        "filename": "src/orders.overrides.test.ts",
        "content": "import {\n  createApplication,\n  createToken,\n  defineFeature,\n  defineProvider,\n  type ProviderDefinition,\n} from \"@rovixjs-internal/core\";\nimport { OrdersService, PAYMENT_TOKEN } from \"./orders.service.js\";\n\nconst ORDERS_SERVICE_TOKEN = createToken<OrdersService>(\"OrdersService\");\n\nconst ordersFeature = defineFeature({\n  name: \"orders\",\n  providers: [\n    defineProvider({\n      provide: PAYMENT_TOKEN,\n      useValue: { charge: async () => true },\n    }) as ProviderDefinition,\n    defineProvider({\n      provide: ORDERS_SERVICE_TOKEN,\n      useClass: OrdersService,\n      inject: [PAYMENT_TOKEN],\n    }) as ProviderDefinition,\n  ],\n  exports: [ORDERS_SERVICE_TOKEN],\n});\n\nconst testApp = createApplication({\n  configuration: { input: {}, validate: (v) => v },\n  features: [ordersFeature],\n  overrides: [\n    {\n      action: \"replace\",\n      token: PAYMENT_TOKEN,\n      useValue: { charge: async () => false },\n    },\n  ],\n});\n\nawait testApp.initialize();\nconsole.log(await testApp.container?.get(ORDERS_SERVICE_TOKEN).submit(50)); // { approved: false }\nawait testApp.shutdown();",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "text": "Disable unrelated background modules in tests with `{ action: \"disable\", feature: \"metrics-cron\" }`."
    },
    {
      "title": "Pattern C: Socket-Free `createRouter` & `app.handle` Dispatch",
      "headingLevel": 3,
      "text": "Build synthetic `HttpRequest` payloads directly without binding sockets:"
    },
    {
      "text": "**File:** `src/test-router-helper.ts`",
      "code": {
        "id": "testing-code-5",
        "language": "typescript",
        "filename": "src/test-router-helper.ts",
        "content": "import type { HttpRequest } from \"@rovixjs-internal/http\";\nimport { createRouter } from \"@rovixjs-internal/router\";\n\nexport function buildRequest(method: string, url: string, jsonPayload?: unknown): HttpRequest {\n  const bytes =\n    jsonPayload === undefined ? undefined : Buffer.from(JSON.stringify(jsonPayload), \"utf8\");\n\n  return {\n    body: (async function* () {\n      if (bytes !== undefined) {\n        yield bytes;\n      }\n    })(),\n    headers: jsonPayload === undefined ? {} : { \"content-type\": \"application/json\" },\n    method,\n    signal: new AbortController().signal,\n    url,\n  };\n}\n\nconst router = createRouter((routes) => {\n  routes.post(\"/echo\", async (ctx) => ctx.json({ received: await ctx.readJson() }, 201));\n});\n\nconst res = await router.handle(buildRequest(\"POST\", \"/echo\", { hello: \"test\" }));\nconsole.log(res.statusCode, res.body);",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "And with Vitest `app.handle(...)` (`tests/in-memory-vitest.test.ts`):"
    },
    {
      "text": "**File:** `tests/in-memory-vitest.test.ts`",
      "code": {
        "id": "testing-code-6",
        "language": "typescript",
        "filename": "tests/in-memory-vitest.test.ts",
        "content": "import { Readable } from \"node:stream\";\nimport { describe, it, expect, beforeAll, afterAll } from \"vitest\";\nimport { createNodeHttpApplication } from \"@rovixjs-internal/node\";\n\ndescribe(\"In-memory route dispatch\", () => {\n  const app = createNodeHttpApplication({\n    http: { port: 0 },\n    routes: (r) => {\n      r.get(\"/api/users/:id\", (ctx) => ctx.json({ id: ctx.getParam(\"id\") }));\n    },\n  });\n\n  beforeAll(async () => {\n    await app.initialize();\n  });\n\n  afterAll(async () => {\n    await app.shutdown();\n  });\n\n  it(\"dispatches GET /api/users/:id cleanly\", async () => {\n    const res = await app.handle({\n      url: \"/api/users/42\",\n      method: \"GET\",\n      headers: {},\n      body: Readable.from([]),\n      raw: {} as never,\n      signal: new AbortController().signal,\n    });\n    expect(res.statusCode).toBe(200);\n    expect(JSON.parse(String(res.body))).toEqual({ id: \"42\" });\n  });\n});",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "title": "4. Practice: Progressive Exercises"
    },
    {
      "title": "Exercise 1 (Beginner): Test Startup Rollback When Config Validation Fails",
      "headingLevel": 3,
      "list": [
        "**Objective**: Confirm invalid configuration puts Core `app.state === \"failed\"` and rejects `initialize()` with `ApplicationInitializationError`.",
        "**Suggested File**: `src/exercises/ex1-config-failure.test.ts`"
      ]
    },
    {
      "title": "Exercise 2 (Intermediate): Verify Spans & Mock DB Unhealthy Readiness",
      "headingLevel": 3,
      "list": [
        "**Objective**: Pair `createMockDatabaseAdapter({ shouldFailPing: true })` and `InMemorySpanExporter`, call `GET /health`, and assert HTTP `503` plus `exporter.getFinishedSpans().length >= 1`.",
        "**Suggested File**: `src/exercises/ex2-db-spans.test.ts`"
      ]
    },
    {
      "details": {
        "summary": "Solutions for Exercises 1 and 2",
        "sections": [
          {
            "text": "**File:** `src/exercises/ex1-config-failure.test.ts`",
            "code": {
              "id": "testing-code-7",
              "language": "typescript",
              "filename": "src/exercises/ex1-config-failure.test.ts",
              "content": "import assert from \"node:assert/strict\";\nimport { ApplicationInitializationError, createApplication } from \"@rovixjs-internal/core\";\n\nconst app = createApplication({\n  configuration: {\n    input: { port: \"bad\" },\n    validate(raw) {\n      const port = (raw as { port?: unknown }).port;\n      if (typeof port !== \"number\") {\n        throw new Error(\"port must be numeric\");\n      }\n      return { port };\n    },\n  },\n});\n\nawait assert.rejects(() => app.initialize(), ApplicationInitializationError);\nassert.equal(app.state, \"failed\");",
              "executable": true,
              "verificationType": "execute",
              "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
            }
          },
          {
            "text": "**File:** `src/exercises/ex2-db-spans.test.ts`",
            "code": {
              "id": "testing-code-8",
              "language": "typescript",
              "filename": "src/exercises/ex2-db-spans.test.ts",
              "content": "import assert from \"node:assert/strict\";\nimport { createDatabaseHealthCheck, createMockDatabaseAdapter } from \"@rovixjs-internal/database\";\nimport type { HttpRequest } from \"@rovixjs-internal/http\";\nimport { createApplication } from \"@rovixjs-internal/node\";\nimport {\n  InMemorySpanExporter,\n  createObservabilityManager,\n  observability,\n} from \"@rovixjs-internal/observability\";\n\nconst adapter = createMockDatabaseAdapter({ name: \"test-db\", shouldFailPing: true });\nconst conn = await adapter.connect({});\nconst exporter = new InMemorySpanExporter();\nconst manager = createObservabilityManager({ serviceName: \"test-svc\", spanExporters: [exporter] });\n\nconst app = createApplication({\n  observability: observability<{ readonly request: HttpRequest }>(manager),\n});\napp.get(\"/health\", async (ctx) => {\n  const status = await createDatabaseHealthCheck(conn).check();\n  return ctx.json(status, status.status === \"healthy\" ? 200 : 503);\n});\n\nconst addr = await app.listen(0, \"127.0.0.1\");\ntry {\n  const res = await fetch(`http://${addr.host}:${String(addr.port)}/health`);\n  assert.equal(res.status, 503);\n  assert.ok(exporter.getFinishedSpans().length >= 1);\n} finally {\n  await conn.close();\n  await app.shutdown();\n  await manager.shutdown();\n}",
              "executable": true,
              "verificationType": "execute",
              "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
            }
          }
        ]
      }
    },
    {
      "title": "5. Build: Tested Task API Suite Mini-Project"
    },
    {
      "title": "Objective",
      "headingLevel": 3,
      "text": "Build a `tasksFeature` with validation and RFC 7807 `404` handling alongside an integration test suite verifying unit service timestamps, deterministic `CLOCK_TOKEN` overrides, and live `POST` / `GET` / `400` / `404` responses."
    },
    {
      "title": "Complete Source Files",
      "headingLevel": 3,
      "text": "**File:** `src/app.ts`",
      "code": {
        "id": "testing-code-9",
        "language": "typescript",
        "filename": "src/app.ts",
        "content": "import {\n  createToken,\n  defineFeature,\n  defineProvider,\n  type ApplicationOverride,\n  type FeatureHandlerContext,\n  type ProviderDefinition,\n} from \"@rovixjs-internal/core\";\nimport {\n  NotFoundError,\n  createApplication,\n  type NodeHttpRequest,\n  type RouteContext,\n} from \"@rovixjs-internal/node\";\nimport {\n  createValidationMiddleware,\n  getValidatedData,\n  type ValidatedRequestData,\n  type ValidationSchema,\n} from \"@rovixjs-internal/validation\";\n\nexport interface Task {\n  readonly id: string;\n  readonly title: string;\n  readonly createdAt: string;\n}\n\nexport interface Clock {\n  now(): string;\n}\n\nexport const CLOCK_TOKEN = createToken<Clock>(\"Clock\");\n\nexport class TaskService {\n  static readonly inject = [CLOCK_TOKEN] as const;\n  readonly #tasks = new Map<string, Task>();\n  private readonly clock: Clock;\n\n  constructor(clock: Clock) {\n    this.clock = clock;\n  }\n\n  create(title: string): Task {\n    const task: Task = {\n      createdAt: this.clock.now(),\n      id: `task-${String(this.#tasks.size + 1)}`,\n      title,\n    };\n    this.#tasks.set(task.id, task);\n    return task;\n  }\n\n  get(id: string): Task {\n    const found = this.#tasks.get(id);\n    if (found === undefined) {\n      throw new NotFoundError(`Task \"${id}\" not found.`);\n    }\n    return found;\n  }\n}\n\nexport const TASK_SERVICE_TOKEN = createToken<TaskService>(\"TaskService\");\n\nconst createTaskSchema: ValidationSchema<unknown, { readonly title: string }> = {\n  validate(raw) {\n    const title =\n      typeof raw === \"object\" &&\n      raw !== null &&\n      typeof (raw as Record<string, unknown>)[\"title\"] === \"string\"\n        ? ((raw as Record<string, unknown>)[\"title\"] as string).trim()\n        : \"\";\n    if (title.length < 3) {\n      return { success: false, issues: [{ path: [\"title\"], message: \"Minimum 3 chars.\" }] };\n    }\n    return { success: true, data: { title } };\n  },\n};\n\nexport const tasksFeature = defineFeature<{ readonly tasks: TaskService }>({\n  name: \"tasks\",\n  providers: [\n    defineProvider({\n      provide: CLOCK_TOKEN,\n      useValue: { now: () => new Date().toISOString() },\n    }) as ProviderDefinition,\n    defineProvider({\n      provide: TASK_SERVICE_TOKEN,\n      useClass: TaskService,\n      inject: [CLOCK_TOKEN],\n    }) as ProviderDefinition,\n  ],\n  context: (c) => ({ tasks: c.get(TASK_SERVICE_TOKEN) }),\n  routes: {\n    routes: {\n      \"POST /tasks\": {\n        middleware: [createValidationMiddleware({ body: createTaskSchema })],\n        handler: (\n          ctx: FeatureHandlerContext<\n            { readonly tasks: TaskService },\n            RouteContext<NodeHttpRequest>\n          >,\n        ) => {\n          const { body } = getValidatedData<ValidatedRequestData<{ readonly title: string }>>(ctx);\n          return ctx.json(ctx.context.tasks.create(body.title), 201);\n        },\n      },\n      \"GET /tasks/:id\": (\n        ctx: FeatureHandlerContext<{ readonly tasks: TaskService }, RouteContext<NodeHttpRequest>>,\n      ) => {\n        return ctx.json(ctx.context.tasks.get(ctx.getParam(\"id\") ?? \"\"));\n      },\n    },\n  },\n});\n\nexport function buildTasksApp(overrides: readonly ApplicationOverride[] = []) {\n  return createApplication({\n    bodyParser: true,\n    features: [tasksFeature],\n    overrides,\n  });\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**File:** `tests/tasks.test.ts`",
      "code": {
        "id": "testing-code-10",
        "language": "typescript",
        "filename": "tests/tasks.test.ts",
        "content": "import assert from \"node:assert/strict\";\nimport { CLOCK_TOKEN, TaskService, buildTasksApp, type Task } from \"../src/app.js\";\n\nconst svc = new TaskService({ now: () => \"2026-01-01T00:00:00.000Z\" });\nassert.equal(svc.create(\"Write tests\").createdAt, \"2026-01-01T00:00:00.000Z\");\n\nconst app = buildTasksApp([\n  {\n    action: \"replace\",\n    token: CLOCK_TOKEN,\n    useValue: { now: () => \"2026-11-25T12:00:00.000Z\" },\n  },\n]);\n\nconst addr = await app.listen(0, \"127.0.0.1\");\nconst baseUrl = `http://${addr.host}:${String(addr.port)}`;\n\ntry {\n  const bad = await fetch(`${baseUrl}/tasks`, {\n    method: \"POST\",\n    headers: { \"content-type\": \"application/json\" },\n    body: JSON.stringify({ title: \"No\" }),\n  });\n  assert.equal(bad.status, 400);\n\n  const created = await fetch(`${baseUrl}/tasks`, {\n    method: \"POST\",\n    headers: { \"content-type\": \"application/json\" },\n    body: JSON.stringify({ title: \"Deploy service\" }),\n  });\n  assert.equal(created.status, 201);\n  const task = (await created.json()) as Task;\n  assert.equal(task.createdAt, \"2026-11-25T12:00:00.000Z\");\n\n  const fetched = await fetch(`${baseUrl}/tasks/${task.id}`);\n  assert.equal(fetched.status, 200);\n\n  const missing = await fetch(`${baseUrl}/tasks/unknown`);\n  assert.equal(missing.status, 404);\n} finally {\n  await app.shutdown();\n}\n\nconsole.log(\"All Task API unit and HTTP tests passed.\");",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "title": "6. Framework Verification Benchmark & Common Mistakes",
      "list": [
        "Inside the framework monorepo (`rovixjs`), suites verify **561 tests across 39 test files** (`pnpm test`) alongside ESM consumer verification (`pnpm validate:packages`)."
      ],
      "table": {
        "headers": [
          "Symptom",
          "Likely Cause",
          "Solution"
        ],
        "rows": [
          [
            "`EADDRINUSE` during parallel test runs",
            "Hardcoded `app.listen(3000)` in multiple test files",
            "Always use `await app.listen(0, \"127.0.0.1\")` for ephemeral OS ports."
          ],
          [
            "Test process hangs after assertions pass",
            "Omitted `await app.shutdown()` or undisposed `MemoryRateLimitStore`",
            "Wrap tests in `try { ... } finally { await app.shutdown(); }` or `afterAll`."
          ],
          [
            "Feature routes return 404 on bare `app.handle(req)`",
            "Called `app.handle()` before `app.initialize()` compiled features",
            "Call `await app.initialize()` before `app.handle()` or use `createRouter(...)` directly."
          ]
        ]
      }
    },
    {
      "title": "7. Next Steps",
      "list": [
        "[Production Deployment](/docs/deployment) — Configure readiness probes and graceful teardown.",
        "[Troubleshooting Guide](/docs/troubleshooting) — Diagnose test lifecycle or DI failures fast."
      ]
    }
  ]
};

export default doc;
