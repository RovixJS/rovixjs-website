# Getting Started

**Framework Packages:** `@rovixjs/node`, `@rovixjs/http`, `@rovixjs/router`, `@rovixjs/core`, `@rovixjs/observability`  
**Audience:** Backend Developers  
**Level:** Beginner  
**Prerequisites:** Node.js (verified on `v24.20.0`), ESM (`"type": "module"`), local monorepo or packed `.packages/*.tgz` tarballs ([Package Identity](./PACKAGE_IDENTITY.md))  
**Related Guides:** [Installation & Setup](./INSTALLATION.md), [Application Lifecycle](../core-concepts/APPLICATION_LIFECYCLE.md), [HTTP & Routing](../http-routing/HTTP_AND_ROUTING.md)

---

## 1. Quick Start via CLI

Scaffold a minimal project from a local RovixJS monorepo checkout (using `--skip-install` while packages are private at `0.0.0`, then linking local tarballs or workspace deps):

```bash
node /path/to/rovixjs/packages/create-rovixjs/bin/create-rovixjs.js hello-rovix \
  --starter minimal \
  --skip-install \
  --package-scope @rovixjs-internal \
  --yes
```

A minimal starter generates a clean feature-oriented application with configuration validation, `createNodeHttpApplication`, health probes (`/health/live`, `/health/ready`), `bodyParser: true`, and `observability: observability()`.

---

## 2. Minimal Server Example (Verified Contracts)

Every handler in RovixJS takes a **single** `context` argument (`HandlerContext` / `RouteContext`) and returns an `HttpResponse` (either via `ctx.json(...)` or `jsonResponse(...)` from `@rovixjs/http`).

> [!NOTE]
> The snippet below uses the public `@rovixjs/*` import names. Inside the local monorepo or against local `.tgz` tarballs, replace `@rovixjs/` with `@rovixjs-internal/`.

```typescript
import { createNodeHttpApplication } from "@rovixjs/node";
import { BadRequestError } from "@rovixjs/http";

export const app = createNodeHttpApplication({
  bodyParser: true,
  configuration: {
    input: process.env,
    validate: (raw) => {
      const env = raw as Record<string, string | undefined>;
      return {
        port: Number(env["PORT"] ?? 3000),
        host: env["HOST"] ?? "127.0.0.1",
      };
    },
  },
  routes: (r) => {
    // 1. Liveness probe (event-loop responsiveness; does not ping DB)
    r.get("/health/live", (ctx) => ctx.json({ status: "ok" }));

    // 2. Readiness probe (checks real Core and HTTP server states)
    r.get("/health/ready", (ctx) => {
      const isReady = app.state === "ready" && app.server.state === "listening";
      return ctx.json(
        { status: isReady ? "ready" : "not-ready", coreState: app.state, httpState: app.server.state },
        isReady ? 200 : 503,
      );
    });

    // 3. Parametric route (single ctx argument)
    r.get("/api/greeting/:name", (ctx) => {
      const name = ctx.getParam("name");
      return ctx.json({ message: `Hello, ${name}!` });
    });

    // 4. POST route with parsed body & typed HttpError
    r.post("/api/echo", async (ctx) => {
      const payload = await ctx.readJson<Record<string, unknown>>();
      if (!payload || typeof payload["text"] !== "string") {
        throw new BadRequestError("Field 'text' must be a string.");
      }
      return ctx.json({ received: payload["text"] }, 201);
    });
  },
});

// Listen starts Core initialization ("created" -> "initializing" -> "ready")
// and binds the Node HTTP server ("idle" -> "starting" -> "listening").
const port = Number(process.env["PORT"] ?? 3000);
const host = process.env["HOST"] ?? "127.0.0.1";
const address = await app.listen(port, host);
console.log(`RovixJS listening on http://${address.host}:${address.port}`);

// Wire process shutdown signals explicitly (ADR-027)
const shutdown = async (): Promise<void> => {
  await app.shutdown();
};
process.once("SIGINT", () => void shutdown());
process.once("SIGTERM", () => void shutdown());
```

---

## 3. How It Works Internally

1. **Before `listen()` or `initialize()`**: `createNodeHttpApplication(...)` constructs the `CoreApplication`, `RouteRegistry`, and `NodeHttpServerAdapter` **without opening a socket**. `app.state` is `"created"`, and `app.server.state` is `"idle"`.
2. **`await app.listen(port, host)`**: Because `app.state === "created"`, `listen()` invokes `app.initialize()`. Inside `initialize()`, Core validates configuration, builds the DI provider graph, compiles routes into method-indexed radix tries, runs custom `initialize` hooks, registers the HTTP server in Core's `ResourceManager`, binds the TCP socket, and only then transitions `app.state` to `"ready"`.
3. **Request Dispatch**: Incoming Node `IncomingMessage` requests are wrapped into a read-only `NodeHttpRequest` with a client disconnect `AbortSignal` and dispatched through global middleware and precompiled route handlers. Uncaught `HttpError` instances are serialized as `application/problem+json` (RFC 7807).
4. **Graceful Shutdown**: Calling `await app.shutdown()` (or `await app.close()`) transitions Core to `"shuttingDown"`, stops accepting new TCP connections, drains active responses, disposes registered resources in reverse registration order, and transitions Core to `"stopped"` and `app.server.state` to `"closed"`.

---

## 4. Verifying With `curl`

```bash
curl -i http://127.0.0.1:3000/health/live
curl -i http://127.0.0.1:3000/health/ready
curl -i http://127.0.0.1:3000/api/greeting/Ada
curl -i -X POST http://127.0.0.1:3000/api/echo \
  -H "content-type: application/json" \
  -d '{"text":"Hello RovixJS"}'
```

---

## 5. Common Mistakes to Avoid

- **Calling `app.start()`**: Does not exist. Use `await app.listen(port, host)` or `await app.initialize()`.
- **Writing `(req, ctx) => ...`**: Route handlers receive **one** argument `(ctx) => ...`. The raw Node/HTTP request lives at `ctx.request` (and raw Node `IncomingMessage` at `ctx.request.raw`).
- **Checking `app.state === "running"`**: `"running"` is not a Core `ApplicationState`. Check `app.state === "ready" && app.server.state === "listening"`.

---

## 6. Next Steps

- [Application Lifecycle](../core-concepts/APPLICATION_LIFECYCLE.md) — Understand Core states vs Node HTTP server states in detail.
- [Core Concepts (DI & Features)](../core-concepts/DEPENDENCY_INJECTION.md) — Organize larger applications into features with constructor DI.
- [Complete Users CRUD Tutorial](../tutorials/CRUD_TUTORIAL.md) — Build a typed database-backed feature end to end.
