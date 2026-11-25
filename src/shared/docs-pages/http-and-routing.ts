// AUTO-GENERATED from docs/http-routing/HTTP_AND_ROUTING.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "http-and-routing",
  "title": "HTTP and Routing",
  "section": "HTTP & Routing",
  "description": "Dual radix-tree routing, single-argument HandlerContext, route groups, named catch-all wildcards, class controllers, and autoHead/autoOptions/405 negotiation.",
  "keywords": [
    "http",
    "router",
    "radix",
    "routes",
    "controller",
    "middleware",
    "context"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-what-is-this-&-why-does-it-exist",
      "text": "1. What Is This & Why Does It Exist?",
      "level": 2
    },
    {
      "id": "2-how-routing-works-internally",
      "text": "2. How Routing Works Internally",
      "level": 2
    },
    {
      "id": "measured-router-benchmark-evidence-benchmarksresultsoptimizedjson",
      "text": "Measured Router Benchmark Evidence (`benchmarks/results/optimized.json`)",
      "level": 3
    },
    {
      "id": "3-handler-signatures-&-handlercontext-routecontext",
      "text": "3. Handler Signatures & `HandlerContext` (`RouteContext`)",
      "level": 2
    },
    {
      "id": "important-path-&-router-options-routeroptions",
      "text": "Important Path & Router Options (`RouterOptions`)",
      "level": 3
    },
    {
      "id": "4-context-&-response-reference",
      "text": "4. Context & Response Reference",
      "level": 2
    },
    {
      "id": "context-properties-&-helpers-defaulthandlercontext",
      "text": "Context Properties & Helpers (`DefaultHandlerContext`)",
      "level": 3
    },
    {
      "id": "5-class-controllers-definecontroller-&-registercontroller",
      "text": "5. Class Controllers (`defineController` & `registerController`)",
      "level": 2
    },
    {
      "id": "6-common-mistakes-to-avoid",
      "text": "6. Common Mistakes to Avoid",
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
      "title": "1. What Is This & Why Does It Exist?",
      "text": "HTTP transport, request routing, and middleware pipelines form the request hot path of every backend service. RovixJS splits them across three focused packages:",
      "list": [
        "`@rovixjs/http`: Transport-neutral `HttpRequest`, `HttpResponse`, `composeMiddleware()`, response builders (`jsonResponse`, `textResponse`, `htmlResponse`, `emptyResponse`, `redirectResponse`), body parsers, and `createHttpErrorHandler()`.",
        "`@rovixjs/router`: Precompiled method-specific radix-tree router (`createRouter`), parameter inference (`ExtractRouteParams`), `defineController` / `registerController`, and `DefaultHandlerContext`.",
        "`@rovixjs/node`: Dependency-free `node:http` server adapter (`createNodeHttpServer`) and unified application builder (`createNodeHttpApplication` / `createApplication`)."
      ]
    },
    {
      "title": "2. How Routing Works Internally",
      "text": "When `createRouter(configure, options)` or `createNodeHttpApplication()` initializes, routes are compiled into **method-specific tries** (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS`) with strict deterministic precedence (independent of registration order):",
      "code": {
        "id": "http-and-routing-code-1",
        "language": "text",
        "content": "Incoming Request URL (normalized once, % decoding validated)\n  │\n  ├──▶ 1. Static segment match (/api/health)          [Highest priority]\n  ├──▶ 2. Single dynamic parameter (/api/users/:id)   [Secondary priority]\n  └──▶ 3. Terminal catch-all (/static/*filepath)      [Fallback priority]",
        "executable": false,
        "verificationType": "none"
      }
    },
    {
      "title": "Measured Router Benchmark Evidence (`benchmarks/results/optimized.json`)",
      "text": "In isolated in-memory microbenchmarks (excluding TCP/socket I/O, recorded on Node.js Windows x64), compiled trie lookup measured:",
      "list": [
        "Static route lookup (`/api/v1/static/resource-10`): `457,966.18 ops/s` (`0.002 ms` / ~`2.0 µs` mean).",
        "Single-parameter lookup (`/api/v1/entities-5/item_999`): `222,266.16 ops/s` (`0.0043 ms` / ~`4.3 µs` mean).",
        "Full live TCP HTTP `GET /api/health` roundtrip (20 concurrent connections): `4,141.24 req/s` (`4.81 ms` mean latency)."
      ]
    },
    {
      "title": "3. Handler Signatures & `HandlerContext` (`RouteContext`)",
      "text": "Every route handler in RovixJS takes a **single** `context` argument (`ctx`) and returns an `HttpResponse` (or `Promise<HttpResponse>`). Middleware takes **two** arguments `(ctx, next)`:",
      "code": {
        "id": "http-and-routing-code-2",
        "language": "typescript",
        "filename": "http-and-routing-2.ts",
        "content": "import { createNodeHttpApplication } from \"@rovixjs/node\";\nimport { NotFoundError, type HttpMiddleware } from \"@rovixjs/http\";\nimport type { NodeHttpRequest } from \"@rovixjs/node\";\nimport type { RouteContext } from \"@rovixjs/router\";\n\nconst timingMiddleware: HttpMiddleware<RouteContext<NodeHttpRequest>> = async (ctx, next) => {\n  const start = performance.now();\n  const response = await next();\n  const durationMs = (performance.now() - start).toFixed(2);\n  return {\n    ...response,\n    headers: {\n      ...(response.headers ?? {}),\n      \"x-response-time\": `${durationMs}ms`,\n    },\n  };\n};\n\nexport const app = createNodeHttpApplication({\n  routes: (r) => {\n    // App-level middleware wraps matched, 405, and 404 handlers\n    r.use(timingMiddleware);\n\n    // 1. Static route\n    r.get(\"/api/health\", (ctx) => ctx.json({ status: \"ok\" }));\n\n    // 2. Dynamic route parameter + query accessors\n    r.get(\"/api/users/:userId\", (ctx) => {\n      const userId = ctx.getParam(\"userId\"); // Type-safe inferred key \"userId\"\n      const includeRoles = ctx.getQuery(\"include\") === \"roles\";\n      const tags = ctx.getQueryAll(\"tag\");\n      return ctx.json({ userId, includeRoles, tags });\n    });\n\n    // 3. Catch-all parameter (MUST have a parameter name, e.g. *filepath)\n    r.get(\"/files/*filepath\", (ctx) => {\n      const filepath = ctx.getParam(\"filepath\") ?? \"\";\n      return ctx.text(`Requested path: ${filepath}`);\n    });\n\n    // 4. Nested Route Groups: r.group(prefix, options?, configure)\n    r.group(\"/api/v1\", { middleware: [timingMiddleware] }, (v1) => {\n      v1.post(\"/items\", async (ctx) => {\n        const body = await ctx.readJson<Record<string, unknown>>();\n        return ctx.json({ created: true, body }, 201);\n      });\n\n      v1.get(\"/items/:id\", (ctx) => {\n        const id = ctx.params[\"id\"];\n        if (id === \"missing\") {\n          throw new NotFoundError(\"Item not found.\");\n        }\n        return ctx.json({ id });\n      });\n    });\n  },\n});",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "Important Path & Router Options (`RouterOptions`)",
      "list": [
        "**Catch-all syntax**: Always name wildcard parameters (`*path`, `*filepath`, `*rest`) matching `/^[A-Za-z_][A-Za-z0-9_]*$/u`. A bare `*` throws `RouteDefinitionError`.",
        "**`autoHead`**: `createNodeHttpApplication` sets `autoHead: options.router?.autoHead ?? true` by default (answering `HEAD` requests by invoking matching `GET` routes with response body stripped). Standalone `createRouter()` defaults `autoHead` to `false` unless `{ autoHead: true }` is passed.",
        "**`autoOptions`**: Opt-in `{ autoOptions: true }` automatically responds `204 No Content` with a sorted `Allow` header when methods exist on a path. Explicit `OPTIONS` routes always take precedence.",
        "**`methodNotAllowed`**: `{ methodNotAllowed: true }` (or a custom handler `(ctx, allowedMethods) => HttpResponse`) returns `405 Method Not Allowed` with `Allow` header instead of `404` when a path matches another HTTP verb.",
        "**`trailingSlash`**: `\"ignore\"` (default, `/users` and `/users/` match equivalently without redirect) or `\"strict\"`."
      ]
    },
    {
      "title": "4. Context & Response Reference"
    },
    {
      "title": "Context Properties & Helpers (`DefaultHandlerContext`)",
      "list": [
        "`ctx.request` — Underlying `NodeHttpRequest` (`method`, `url`, `headers`, `body`, `signal`, `raw`).",
        "`ctx.params` — Frozen null-prototype parameter dictionary (single percent-decoding).",
        "`ctx.query` / `ctx.queryString` — Parsed query dictionary and raw percent-encoded query string.",
        "`ctx.getParam(name)`, `ctx.getQuery(name)`, `ctx.getQueryAll(name)`, `ctx.getHeader(name)`.",
        "`ctx.state` — Per-request null-prototype mutable dictionary (`Record<string, unknown>`).",
        "`ctx.container` / `ctx.logger` — Application DI container and request logger (when configured).",
        "`ctx.json(data, init?)`, `ctx.text(text, init?)`, `ctx.html(html, init?)`, `ctx.empty(init?)`, `ctx.redirect(location, init?)`. *(Standalone equivalents `jsonResponse`, `textResponse`, `htmlResponse`, `emptyResponse`, `redirectResponse`, plus short aliases `json`, `text`, `html`, `empty`, `redirect` are exported from `@rovixjs/http` and re-exported by `@rovixjs/node`.)*"
      ]
    },
    {
      "title": "5. Class Controllers (`defineController` & `registerController`)",
      "code": {
        "id": "http-and-routing-code-3",
        "language": "typescript",
        "filename": "http-and-routing-3.ts",
        "content": "import { createNodeHttpApplication, defineController } from \"@rovixjs/node\";\nimport type { NodeHttpRequest } from \"@rovixjs/node\";\nimport type { RouteContext } from \"@rovixjs/router\";\n\nexport class OrdersController {\n  static readonly prefix = \"/api/orders\";\n  static readonly routes = {\n    \"GET /\": \"list\",\n    \"GET /:orderId\": \"getOne\",\n  } as const;\n\n  async list(ctx: RouteContext<NodeHttpRequest>) {\n    return ctx.json({ orders: [], page: ctx.getQuery(\"page\") ?? \"1\" });\n  }\n\n  async getOne(ctx: RouteContext<NodeHttpRequest>) {\n    return ctx.json({ orderId: ctx.params[\"orderId\"] });\n  }\n}\n\nexport const ordersDef = defineController({\n  prefix: \"/api/reports\",\n  routes: (r) => {\n    r.get(\"/daily\", (ctx) => ctx.json({ ok: true }));\n  },\n});\n\nconst app = createNodeHttpApplication();\napp.controller(OrdersController);\napp.controller(ordersDef);",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "6. Common Mistakes to Avoid",
      "list": [
        "**Two-argument handlers `(req, ctx)`**: Handlers receive **only** `(ctx)`.",
        "**Bare `*` catch-all**: Write `/static/*filepath`, not `/static/*`.",
        "**Passing an object to `r.group`**: `r.group(prefix, optionsOrCallback, callback?)` expects a string `prefix` as its first argument.",
        "**Unvalidated URL percent-encoding**: Malformed percent sequences (`%ZZ`), encoded path separators (`%2F`), fragments (`#`), and control characters are rejected with `400 Bad Request` before entering your handlers."
      ]
    },
    {
      "title": "7. Next Steps",
      "list": [
        "[Request Body Parsing](/docs/request-body-parsing) — Stream, cache, and limit JSON, text, URL-encoded, and multipart payloads.",
        "[Validation & Standard Schema](/docs/validation) — Validate bodies, queries, params, and headers safely."
      ]
    }
  ]
};

export default doc;
