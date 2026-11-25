# Testing Guide

**Framework Packages:** `@rovixjs/node`, `@rovixjs/core`, `@rovixjs/http`, `@rovixjs/database`  
**Audience:** Backend Developers, QA Engineers  
**Level:** Beginner to Intermediate  
**Prerequisites:** [Getting Started](../getting-started/QUICKSTART.md), [Application Lifecycle](../core-concepts/APPLICATION_LIFECYCLE.md)  
**Related Guides:** [Complete Users CRUD Tutorial](../tutorials/CRUD_TUTORIAL.md), [Troubleshooting Guide](./TROUBLESHOOTING.md)

---

## 1. What Is This & Why Does It Exist?

Because RovixJS avoids mutable global singletons, multiple independent applications can execute concurrently inside the same Vitest worker without port collisions or leaking database pools.

> [!NOTE]
> `@rovixjs/testing` (`TEST-004`) is **Planned / Deferred** and does not exist today. Instead, RovixJS provides two tested patterns out of the box: **socketless in-memory dispatch** via `app.handle(req)` and **isolated ephemeral TCP sockets** via `app.listen(0, "127.0.0.1")`.

---

## 2. Two Recommended Testing Strategies

### Pattern A: Fast In-Memory Handler Tests (`app.handle`)

Test routes, middleware, validation, and Problem Details error responses **without opening a TCP port** by initializing the app and calling `app.handle(...)` (notice `createHttpErrorHandler` catches route/middleware errors at the Node server boundary, or catch `HttpError` directly in unit tests):

```typescript
import { Readable } from "node:stream";
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createNodeHttpApplication } from "@rovixjs/node";

describe("In-memory route dispatch", () => {
  const app = createNodeHttpApplication({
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

### Pattern B: Ephemeral TCP Socket Integration Tests (`port: 0`)

Test full HTTP headers, streaming body parsing, RFC 7807 error handler serialization, `securityHeaders`, `rateLimit`, and graceful shutdown over real sockets using **`await app.listen(0, "127.0.0.1")`** and **`await app.shutdown()`** (never `app.start()`):

```typescript
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createNodeHttpApplication } from "@rovixjs/node";
import { createToken, defineProvider } from "@rovixjs/core";

const PAYMENT_GATEWAY = createToken<{ charge: (n: number) => Promise<boolean> }>("payment.gateway");

describe("Orders live HTTP integration with DI override", () => {
  const app = createNodeHttpApplication({
    bodyParser: true,
    providers: [
      defineProvider<unknown>({
        provide: PAYMENT_GATEWAY,
        useValue: { charge: async () => true },
      }),
    ],
    // Override providers deterministically in tests without touching production modules
    overrides: [
      {
        action: "replace",
        token: PAYMENT_GATEWAY,
        useValue: { charge: async () => false },
      },
    ],
    routes: (r) => {
      r.post("/api/charge", async (ctx) => {
        const gateway = app.container?.get(PAYMENT_GATEWAY);
        const ok = await gateway?.charge(100);
        return ctx.json({ ok: Boolean(ok) }, ok ? 200 : 402);
      });
    },
  });

  let baseUrl = "";

  beforeAll(async () => {
    const addr = await app.listen(0, "127.0.0.1");
    baseUrl = `http://${addr.host}:${addr.port}`;
  });

  afterAll(async () => {
    await app.shutdown();
  });

  it("uses overridden test provider over live HTTP socket", async () => {
    const response = await fetch(`${baseUrl}/api/charge`, { method: "POST" });
    expect(response.status).toBe(402);
    expect(await response.json()).toEqual({ ok: false });
  });
});
```

---

## 3. Database Mocking & Credential Safety

Use `createMockDatabaseAdapter` from `@rovixjs/database` (or factory mocks with `createDrizzleFeature` / `createPrismaFeature`) when running offline integration suites without external PostgreSQL/MongoDB instances.

---

## 4. Framework Monorepo Verification Commands

Inside the RovixJS framework repository (`C:/Users/TONMOY/Documents/rovixjs`), tests currently run **561 passing unit/integration tests across 39 test files** (`pnpm test`), plus package ESM consumer verification (`pnpm validate:packages`).

---

## 5. Next Steps

- [Production Deployment](./DEPLOYMENT.md) — Configure readiness probes and graceful teardown.
- [Troubleshooting Guide](./TROUBLESHOOTING.md) — Diagnose test lifecycle or DI failures fast.
