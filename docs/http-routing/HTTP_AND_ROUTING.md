# HTTP Server & Dual Radix Routing

**Framework Packages:** `@rovixjs/http`, `@rovixjs/router`, `@rovixjs/node`  
**Audience:** Backend Developers  
**Level:** Beginner to Intermediate  
**Prerequisites:** [Getting Started](../getting-started/QUICKSTART.md), [Application Lifecycle](../core-concepts/APPLICATION_LIFECYCLE.md)  
**Related Guides:** [Request Body Parsing](./REQUEST_BODY_PARSING.md), [Validation](../validation/VALIDATION.md), [Security Suite](../security/SECURITY.md)

---

## 1. What Is This & Why Does It Exist?

HTTP transport, request routing, and middleware pipelines form the request hot path of every backend service. RovixJS splits them across three focused packages:

- `@rovixjs/http`: Transport-neutral `HttpRequest`, `HttpResponse`, `composeMiddleware()`, response builders (`jsonResponse`, `textResponse`, `htmlResponse`, `emptyResponse`, `redirectResponse`), body parsers, and `createHttpErrorHandler()`.
- `@rovixjs/router`: Precompiled method-specific radix-tree router (`createRouter`), parameter inference (`ExtractRouteParams`), `defineController` / `registerController`, and `DefaultHandlerContext`.
- `@rovixjs/node`: Dependency-free `node:http` server adapter (`createNodeHttpServer`) and unified application builder (`createNodeHttpApplication` / `createApplication`).

---

## 2. How Routing Works Internally

When `createRouter(configure, options)` or `createNodeHttpApplication()` initializes, routes are compiled into **method-specific tries** (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS`) with strict deterministic precedence (independent of registration order):

```text
Incoming Request URL (normalized once, % decoding validated)
  │
  ├──▶ 1. Static segment match (/api/health)          [Highest priority]
  ├──▶ 2. Single dynamic parameter (/api/users/:id)   [Secondary priority]
  └──▶ 3. Terminal catch-all (/static/*filepath)      [Fallback priority]
```

### Measured Router Benchmark Evidence (`benchmarks/results/optimized.json`)

In isolated in-memory microbenchmarks (excluding TCP/socket I/O, recorded on Node.js Windows x64), compiled trie lookup measured:
- Static route lookup (`/api/v1/static/resource-10`): `457,966.18 ops/s` (`0.002 ms` / ~`2.0 µs` mean).
- Single-parameter lookup (`/api/v1/entities-5/item_999`): `222,266.16 ops/s` (`0.0043 ms` / ~`4.3 µs` mean).
- Full live TCP HTTP `GET /api/health` roundtrip (20 concurrent connections): `4,141.24 req/s` (`4.81 ms` mean latency).

---

## 3. Handler Signatures & `HandlerContext` (`RouteContext`)

Every route handler in RovixJS takes a **single** `context` argument (`ctx`) and returns an `HttpResponse` (or `Promise<HttpResponse>`). Middleware takes **two** arguments `(ctx, next)`:

```typescript
import { createNodeHttpApplication } from "@rovixjs/node";
import { NotFoundError, type HttpMiddleware } from "@rovixjs/http";
import type { NodeHttpRequest } from "@rovixjs/node";
import type { RouteContext } from "@rovixjs/router";

const timingMiddleware: HttpMiddleware<RouteContext<NodeHttpRequest>> = async (ctx, next) => {
  const start = performance.now();
  const response = await next();
  const durationMs = (performance.now() - start).toFixed(2);
  return {
    ...response,
    headers: {
      ...(response.headers ?? {}),
      "x-response-time": `${durationMs}ms`,
    },
  };
};

export const app = createNodeHttpApplication({
  routes: (r) => {
    // App-level middleware wraps matched, 405, and 404 handlers
    r.use(timingMiddleware);

    // 1. Static route
    r.get("/api/health", (ctx) => ctx.json({ status: "ok" }));

    // 2. Dynamic route parameter + query accessors
    r.get("/api/users/:userId", (ctx) => {
      const userId = ctx.getParam("userId"); // Type-safe inferred key "userId"
      const includeRoles = ctx.getQuery("include") === "roles";
      const tags = ctx.getQueryAll("tag");
      return ctx.json({ userId, includeRoles, tags });
    });

    // 3. Catch-all parameter (MUST have a parameter name, e.g. *filepath)
    r.get("/files/*filepath", (ctx) => {
      const filepath = ctx.getParam("filepath") ?? "";
      return ctx.text(`Requested path: ${filepath}`);
    });

    // 4. Nested Route Groups: r.group(prefix, options?, configure)
    r.group("/api/v1", { middleware: [timingMiddleware] }, (v1) => {
      v1.post("/items", async (ctx) => {
        const body = await ctx.readJson<Record<string, unknown>>();
        return ctx.json({ created: true, body }, 201);
      });

      v1.get("/items/:id", (ctx) => {
        const id = ctx.params["id"];
        if (id === "missing") {
          throw new NotFoundError("Item not found.");
        }
        return ctx.json({ id });
      });
    });
  },
});
```

### Important Path & Router Options (`RouterOptions`)

- **Catch-all syntax**: Always name wildcard parameters (`*path`, `*filepath`, `*rest`) matching `/^[A-Za-z_][A-Za-z0-9_]*$/u`. A bare `*` throws `RouteDefinitionError`.
- **`autoHead`**: `createNodeHttpApplication` sets `autoHead: options.router?.autoHead ?? true` by default (answering `HEAD` requests by invoking matching `GET` routes with response body stripped). Standalone `createRouter()` defaults `autoHead` to `false` unless `{ autoHead: true }` is passed.
- **`autoOptions`**: Opt-in `{ autoOptions: true }` automatically responds `204 No Content` with a sorted `Allow` header when methods exist on a path. Explicit `OPTIONS` routes always take precedence.
- **`methodNotAllowed`**: `{ methodNotAllowed: true }` (or a custom handler `(ctx, allowedMethods) => HttpResponse`) returns `405 Method Not Allowed` with `Allow` header instead of `404` when a path matches another HTTP verb.
- **`trailingSlash`**: `"ignore"` (default, `/users` and `/users/` match equivalently without redirect) or `"strict"`.

---

## 4. Context & Response Reference

### Context Properties & Helpers (`DefaultHandlerContext`)

- `ctx.request` — Underlying `NodeHttpRequest` (`method`, `url`, `headers`, `body`, `signal`, `raw`).
- `ctx.params` — Frozen null-prototype parameter dictionary (single percent-decoding).
- `ctx.query` / `ctx.queryString` — Parsed query dictionary and raw percent-encoded query string.
- `ctx.getParam(name)`, `ctx.getQuery(name)`, `ctx.getQueryAll(name)`, `ctx.getHeader(name)`.
- `ctx.state` — Per-request null-prototype mutable dictionary (`Record<string, unknown>`).
- `ctx.container` / `ctx.logger` — Application DI container and request logger (when configured).
- `ctx.json(data, init?)`, `ctx.text(text, init?)`, `ctx.html(html, init?)`, `ctx.empty(init?)`, `ctx.redirect(location, init?)`. *(Standalone equivalents `jsonResponse`, `textResponse`, `htmlResponse`, `emptyResponse`, `redirectResponse`, plus short aliases `json`, `text`, `html`, `empty`, `redirect` are exported from `@rovixjs/http` and re-exported by `@rovixjs/node`.)*

---

## 5. Class Controllers (`defineController` & `registerController`)

```typescript
import { createNodeHttpApplication, defineController } from "@rovixjs/node";
import type { NodeHttpRequest } from "@rovixjs/node";
import type { RouteContext } from "@rovixjs/router";

export class OrdersController {
  static readonly prefix = "/api/orders";
  static readonly routes = {
    "GET /": "list",
    "GET /:orderId": "getOne",
  } as const;

  async list(ctx: RouteContext<NodeHttpRequest>) {
    return ctx.json({ orders: [], page: ctx.getQuery("page") ?? "1" });
  }

  async getOne(ctx: RouteContext<NodeHttpRequest>) {
    return ctx.json({ orderId: ctx.params["orderId"] });
  }
}

export const ordersDef = defineController({
  prefix: "/api/reports",
  routes: (r) => {
    r.get("/daily", (ctx) => ctx.json({ ok: true }));
  },
});

const app = createNodeHttpApplication();
app.controller(OrdersController);
app.controller(ordersDef);
```

---

## 6. Common Mistakes to Avoid

- **Two-argument handlers `(req, ctx)`**: Handlers receive **only** `(ctx)`.
- **Bare `*` catch-all**: Write `/static/*filepath`, not `/static/*`.
- **Passing an object to `r.group`**: `r.group(prefix, optionsOrCallback, callback?)` expects a string `prefix` as its first argument.
- **Unvalidated URL percent-encoding**: Malformed percent sequences (`%ZZ`), encoded path separators (`%2F`), fragments (`#`), and control characters are rejected with `400 Bad Request` before entering your handlers.

---

## 7. Next Steps

- [Request Body Parsing](./REQUEST_BODY_PARSING.md) — Stream, cache, and limit JSON, text, URL-encoded, and multipart payloads.
- [Validation & Standard Schema](../validation/VALIDATION.md) — Validate bodies, queries, params, and headers safely.
