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
      "id": "1-what-is-this-&-why-does-it-exist",
      "text": "1. What Is This & Why Does It Exist?",
      "level": 2
    },
    {
      "id": "2-two-recommended-testing-strategies",
      "text": "2. Two Recommended Testing Strategies",
      "level": 2
    },
    {
      "id": "pattern-a-fast-in-memory-handler-tests-apphandle",
      "text": "Pattern A: Fast In-Memory Handler Tests (`app.handle`)",
      "level": 3
    },
    {
      "id": "pattern-b-ephemeral-tcp-socket-integration-tests-port-0",
      "text": "Pattern B: Ephemeral TCP Socket Integration Tests (`port: 0`)",
      "level": 3
    },
    {
      "id": "3-database-mocking-&-credential-safety",
      "text": "3. Database Mocking & Credential Safety",
      "level": 2
    },
    {
      "id": "4-framework-monorepo-verification-commands",
      "text": "4. Framework Monorepo Verification Commands",
      "level": 2
    },
    {
      "id": "5-next-steps",
      "text": "5. Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. What Is This & Why Does It Exist?",
      "text": "Because RovixJS avoids mutable global singletons, multiple independent applications can execute concurrently inside the same Vitest worker without port collisions or leaking database pools.",
      "callout": {
        "type": "note",
        "text": "`@rovixjs/testing` (`TEST-004`) is **Planned / Deferred** and does not exist today. Instead, RovixJS provides two tested patterns out of the box: **socketless in-memory dispatch** via `app.handle(req)` and **isolated ephemeral TCP sockets** via `app.listen(0, \"127.0.0.1\")`."
      }
    },
    {
      "title": "2. Two Recommended Testing Strategies"
    },
    {
      "title": "Pattern A: Fast In-Memory Handler Tests (`app.handle`)",
      "text": "Test routes, middleware, validation, and Problem Details error responses **without opening a TCP port** by initializing the app and calling `app.handle(...)` (notice `createHttpErrorHandler` catches route/middleware errors at the Node server boundary, or catch `HttpError` directly in unit tests):",
      "code": {
        "id": "testing-code-1",
        "language": "typescript",
        "filename": "testing-1.ts",
        "content": "import { Readable } from \"node:stream\";\nimport { describe, it, expect, beforeAll, afterAll } from \"vitest\";\nimport { createNodeHttpApplication } from \"@rovixjs/node\";\n\ndescribe(\"In-memory route dispatch\", () => {\n  const app = createNodeHttpApplication({\n    routes: (r) => {\n      r.get(\"/api/users/:id\", (ctx) => ctx.json({ id: ctx.getParam(\"id\") }));\n    },\n  });\n\n  beforeAll(async () => {\n    await app.initialize();\n  });\n\n  afterAll(async () => {\n    await app.shutdown();\n  });\n\n  it(\"dispatches GET /api/users/:id cleanly\", async () => {\n    const res = await app.handle({\n      url: \"/api/users/42\",\n      method: \"GET\",\n      headers: {},\n      body: Readable.from([]),\n      raw: {} as never,\n      signal: new AbortController().signal,\n    });\n    expect(res.statusCode).toBe(200);\n    expect(JSON.parse(String(res.body))).toEqual({ id: \"42\" });\n  });\n});",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "Pattern B: Ephemeral TCP Socket Integration Tests (`port: 0`)",
      "text": "Test full HTTP headers, streaming body parsing, RFC 7807 error handler serialization, `securityHeaders`, `rateLimit`, and graceful shutdown over real sockets using **`await app.listen(0, \"127.0.0.1\")`** and **`await app.shutdown()`** (never `app.start()`):",
      "code": {
        "id": "testing-code-2",
        "language": "typescript",
        "filename": "testing-2.ts",
        "content": "import { describe, it, expect, beforeAll, afterAll } from \"vitest\";\nimport { createNodeHttpApplication } from \"@rovixjs/node\";\nimport { createToken, defineProvider } from \"@rovixjs/core\";\n\nconst PAYMENT_GATEWAY = createToken<{ charge: (n: number) => Promise<boolean> }>(\"payment.gateway\");\n\ndescribe(\"Orders live HTTP integration with DI override\", () => {\n  const app = createNodeHttpApplication({\n    bodyParser: true,\n    providers: [\n      defineProvider<unknown>({\n        provide: PAYMENT_GATEWAY,\n        useValue: { charge: async () => true },\n      }),\n    ],\n    // Override providers deterministically in tests without touching production modules\n    overrides: [\n      {\n        action: \"replace\",\n        token: PAYMENT_GATEWAY,\n        useValue: { charge: async () => false },\n      },\n    ],\n    routes: (r) => {\n      r.post(\"/api/charge\", async (ctx) => {\n        const gateway = app.container?.get(PAYMENT_GATEWAY);\n        const ok = await gateway?.charge(100);\n        return ctx.json({ ok: Boolean(ok) }, ok ? 200 : 402);\n      });\n    },\n  });\n\n  let baseUrl = \"\";\n\n  beforeAll(async () => {\n    const addr = await app.listen(0, \"127.0.0.1\");\n    baseUrl = `http://${addr.host}:${addr.port}`;\n  });\n\n  afterAll(async () => {\n    await app.shutdown();\n  });\n\n  it(\"uses overridden test provider over live HTTP socket\", async () => {\n    const response = await fetch(`${baseUrl}/api/charge`, { method: \"POST\" });\n    expect(response.status).toBe(402);\n    expect(await response.json()).toEqual({ ok: false });\n  });\n});",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "3. Database Mocking & Credential Safety",
      "text": "Use `createMockDatabaseAdapter` from `@rovixjs/database` (or factory mocks with `createDrizzleFeature` / `createPrismaFeature`) when running offline integration suites without external PostgreSQL/MongoDB instances."
    },
    {
      "title": "4. Framework Monorepo Verification Commands",
      "text": "Inside the RovixJS framework repository (`C:/Users/TONMOY/Documents/rovixjs`), tests currently run **561 passing unit/integration tests across 39 test files** (`pnpm test`), plus package ESM consumer verification (`pnpm validate:packages`)."
    },
    {
      "title": "5. Next Steps",
      "list": [
        "[Production Deployment](/docs/deployment) — Configure readiness probes and graceful teardown.",
        "[Troubleshooting Guide](/docs/troubleshooting) — Diagnose test lifecycle or DI failures fast."
      ]
    }
  ]
};

export default doc;
