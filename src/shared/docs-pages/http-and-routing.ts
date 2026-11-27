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
      "id": "1-learn-precompiled-radix-routing-&-guarded-middleware",
      "text": "1. Learn: Precompiled Radix Routing & Guarded Middleware",
      "level": 2
    },
    {
      "id": "2-understand-radix-precedence-&-middleware-order",
      "text": "2. Understand: Radix Precedence & Middleware Order",
      "level": 2
    },
    {
      "id": "radix-trie-precedence",
      "text": "Radix-Trie Precedence",
      "level": 3
    },
    {
      "id": "middleware-execution-order",
      "text": "Middleware Execution Order",
      "level": 3
    },
    {
      "id": "3-quick-start",
      "text": "3. Quick Start",
      "level": 2
    },
    {
      "id": "4-explore-api-router-controllers-&-middleware-composition",
      "text": "4. Explore API: Router, Controllers & Middleware Composition",
      "level": 2
    },
    {
      "id": "createrouter-@rovixjs-internalrouter-@rovixjs-internalnode",
      "text": "`createRouter` (`@rovixjs-internal/router` / `@rovixjs-internal/node`)",
      "level": 3
    },
    {
      "id": "definecontroller-&-registercontroller-@rovixjs-internalrouter-@rovixjs-internalnode",
      "text": "`defineController` & `registerController` (`@rovixjs-internal/router` / `@rovixjs-internal/node`)",
      "level": 3
    },
    {
      "id": "independent-class-controller-example",
      "text": "Independent Class Controller Example",
      "level": 3
    },
    {
      "id": "composemiddleware-@rovixjs-internalhttp",
      "text": "`composeMiddleware` (`@rovixjs-internal/http`)",
      "level": 3
    },
    {
      "id": "5-class-reference-routecontext-&-httprouter",
      "text": "5. Class Reference: `RouteContext` & `HttpRouter`",
      "level": 2
    },
    {
      "id": "httprouter-methods-createrouter-return-value",
      "text": "`HttpRouter` Methods (`createRouter` return value)",
      "level": 3
    },
    {
      "id": "6-practical-examples",
      "text": "6. Practical Examples",
      "level": 2
    },
    {
      "id": "example-1-guarding-a-route-group-with-middleware-short-circuiting",
      "text": "Example 1: Guarding a Route Group with Middleware Short-Circuiting",
      "level": 3
    },
    {
      "id": "example-2-inspecting-route-precedence-with-routermatch",
      "text": "Example 2: Inspecting Route Precedence with `router.match()`",
      "level": 3
    },
    {
      "id": "7-practice-progressive-exercises",
      "text": "7. Practice: Progressive Exercises",
      "level": 2
    },
    {
      "id": "exercise-1-beginner-query-multi-value-filtering",
      "text": "Exercise 1 (Beginner): Query Multi-Value Filtering",
      "level": 3
    },
    {
      "id": "exercise-2-intermediate-route-conflict-&-405-detection",
      "text": "Exercise 2 (Intermediate): Route Conflict & 405 Detection",
      "level": 3
    },
    {
      "id": "8-build-product-catalog-rest-api-mini-project",
      "text": "8. Build: Product Catalog REST API Mini-Project",
      "level": 2
    },
    {
      "id": "objective",
      "text": "Objective",
      "level": 3
    },
    {
      "id": "directory-structure",
      "text": "Directory Structure",
      "level": 3
    },
    {
      "id": "complete-source-files",
      "text": "Complete Source Files",
      "level": 3
    },
    {
      "id": "9-common-mistakes-&-troubleshooting",
      "text": "9. Common Mistakes & Troubleshooting",
      "level": 2
    },
    {
      "id": "10-next-steps",
      "text": "10. Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. Learn: Precompiled Radix Routing & Guarded Middleware",
      "text": "**RovixJS** resolves incoming URLs using **method-specific precompiled radix tries** (`@rovixjs-internal/router`) and executes **guarded middleware pipelines** (`composeMiddleware`, `ADR-028`). All route paths, parameter validators, structural conflicts, and middleware chains are compiled once at startup before traffic arrives — so request dispatch executes zero dynamic regex scanning or sorting on hot paths."
    },
    {
      "text": "Use this guide to master route registration, URL parameters and catch-alls, route groups, DI class controllers (`defineController` / `registerController`), middleware ordering, and automatic `405 Method Not Allowed`, `HEAD`, and `OPTIONS` handling."
    },
    {
      "title": "2. Understand: Radix Precedence & Middleware Order"
    },
    {
      "title": "Radix-Trie Precedence",
      "headingLevel": 3,
      "text": "When matching a request pathname for a given HTTP method, RovixJS evaluates segments in deterministic order:",
      "list": [
        "**Static segments** (`/users/profile`) — highest precedence",
        "**Named parameters** (`/users/:id`) — decoded cleanly (skipping `decodeURIComponent` when `%` is absent)",
        "**Catch-all wildcards** (`/assets/*filepath`) — lowest precedence, captures remaining path"
      ],
      "listOrdered": true
    },
    {
      "text": "Structural conflicts (for example registering both `GET /users/:id` and `GET /users/:userId`) fail eagerly at startup with `RouteConflictError` (`ROVIX_ROUTER_CONFLICT`)."
    },
    {
      "title": "Middleware Execution Order",
      "headingLevel": 3,
      "text": "Global middleware registered via `use(...)` wraps `group(...)` middleware, which wraps route-level `options.middleware`, which wraps the terminal handler:",
      "code": {
        "id": "http-and-routing-code-1",
        "language": "text",
        "content": "global mw ──► group mw ──► route mw ──► handler(ctx)\n   ▲              ▲           ▲            │\n   └──────────────┴───────────┴────────────┘  (async unwind / error catching)",
        "executable": false,
        "verificationType": "none",
        "skipReason": "non-code-artifact",
        "verificationNotes": "Configuration, template, diagram, or terminal output illustration"
      }
    },
    {
      "text": "Calling `next()` more than once or calling `next()` after the middleware function resolves throws `MiddlewareContinuationError`. Returning an `HttpResponse` without calling `next()` cleanly short-circuits downstream execution."
    },
    {
      "title": "3. Quick Start",
      "text": "**File:** `src/routing-quickstart.ts`",
      "code": {
        "id": "http-and-routing-code-2",
        "language": "typescript",
        "filename": "src/routing-quickstart.ts",
        "content": "import { createApplication } from \"@rovixjs-internal/node\";\n\nconst app = createApplication({\n  router: { methodNotAllowed: true },\n});\n\napp.use(async (_ctx, next) => {\n  const started = performance.now();\n  const response = await next();\n  const durationMs = (performance.now() - started).toFixed(2);\n  return {\n    ...response,\n    headers: {\n      ...(response.headers ?? {}),\n      \"x-response-time\": `${durationMs}ms`,\n    },\n  };\n});\n\napp.group(\"/api/v1\", (v1) => {\n  v1.get(\"/items/:category/*slug\", (ctx) => {\n    return ctx.json({\n      category: ctx.getParam(\"category\"),\n      slug: ctx.getParam(\"slug\"),\n      filter: ctx.getQuery(\"filter\") ?? null,\n    });\n  });\n});\n\nconst addr = await app.listen(0, \"127.0.0.1\");\nconst res = await fetch(\n  `http://${addr.host}:${String(addr.port)}/api/v1/items/books/ts/handbook?filter=new`,\n);\nconsole.log(res.status, res.headers.get(\"x-response-time\"), await res.json());\nawait app.shutdown();",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "title": "4. Explore API: Router, Controllers & Middleware Composition"
    },
    {
      "title": "`createRouter` (`@rovixjs-internal/router` / `@rovixjs-internal/node`)",
      "headingLevel": 3,
      "text": "Creates a standalone precompiled router without opening a network socket — ideal for custom adapters and ultra-fast unit tests.",
      "code": {
        "id": "http-and-routing-code-3",
        "language": "typescript",
        "filename": "http-and-routing-3.ts",
        "content": "export function createRouter<TRequest extends HttpRequest = HttpRequest>(\n  configure: (routes: RouteRegistry<TRequest>) => void,\n  options?: RouterOptions<TRequest>,\n): HttpRouter<TRequest>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "inline-fragment",
        "verificationNotes": "Partial inline TypeScript fragment without module imports"
      }
    },
    {
      "list": [
        "**Key Options (`RouterOptions<TRequest>`)**:",
        "`trailingSlash` (`\"ignore\" | \"strict\"`, default: `\"ignore\"`): Whether `/users` and `/users/` normalize to the same trie node.",
        "`autoHead` (`boolean`, default in `createRouter`: `false`; default in `createNodeHttpApplication`: `true`): Automatically maps `HEAD` to `GET` handlers while stripping body bytes at transport level.",
        "`autoOptions` (`boolean`, default: `false`): Responds `204 No Content` with `allow` header for `OPTIONS` requests matching known paths.",
        "`methodNotAllowed` (`boolean | RouteMethodNotAllowedHandler`, default: `false`): Returns `405` with `allow` header when path matches another method instead of `404`.",
        "`notFound` (`RouteHandler`, optional): Custom `404` handler (wrapped by global middleware).",
        "`container` (`unknown`, optional): DI container forwarded to `RouteContext.container` and controller instantiation.",
        "`logger` (`unknown`, optional): Logger forwarded onto `RouteContext.logger`.",
        "**Throws**: `RouteDefinitionError`, `RouteConflictError`."
      ],
      "listItems": [
        {
          "text": "**Key Options (`RouterOptions<TRequest>`)**:",
          "children": [
            "`trailingSlash` (`\"ignore\" | \"strict\"`, default: `\"ignore\"`): Whether `/users` and `/users/` normalize to the same trie node.",
            "`autoHead` (`boolean`, default in `createRouter`: `false`; default in `createNodeHttpApplication`: `true`): Automatically maps `HEAD` to `GET` handlers while stripping body bytes at transport level.",
            "`autoOptions` (`boolean`, default: `false`): Responds `204 No Content` with `allow` header for `OPTIONS` requests matching known paths.",
            "`methodNotAllowed` (`boolean | RouteMethodNotAllowedHandler`, default: `false`): Returns `405` with `allow` header when path matches another method instead of `404`.",
            "`notFound` (`RouteHandler`, optional): Custom `404` handler (wrapped by global middleware).",
            "`container` (`unknown`, optional): DI container forwarded to `RouteContext.container` and controller instantiation.",
            "`logger` (`unknown`, optional): Logger forwarded onto `RouteContext.logger`."
          ]
        },
        {
          "text": "**Throws**: `RouteDefinitionError`, `RouteConflictError`."
        }
      ]
    },
    {
      "title": "`defineController` & `registerController` (`@rovixjs-internal/router` / `@rovixjs-internal/node`)",
      "headingLevel": 3,
      "text": "`defineController` binds a plain/DI class controller or route callback into `RouteRegistry`; `registerController` mounts a `ControllerDefinition`, controller class, instance, or callback onto a registry (resolving class constructors from `options.container` when registered in DI, or via zero-arg `new controllerClass()` otherwise):",
      "code": {
        "id": "http-and-routing-code-4",
        "language": "typescript",
        "filename": "http-and-routing-4.ts",
        "content": "export function defineController<TRequest extends HttpRequest = HttpRequest>(\n  definition:\n    | {\n        readonly controller?: ClassConstructor | undefined;\n        readonly middleware?: readonly RouteMiddleware<TRequest>[] | undefined;\n        readonly name?: string | undefined;\n        readonly prefix?: string | undefined;\n        readonly routes:\n          ControllerActionMap<TRequest> | ((routes: RouteRegistry<TRequest>) => void);\n      }\n    | ((routes: RouteRegistry<TRequest>) => void),\n): ControllerDefinition<TRequest>;\n\nexport function registerController<TRequest extends HttpRequest = HttpRequest>(\n  routes: RouteRegistry<TRequest>,\n  controller:\n    | ControllerDefinition<TRequest>\n    | ClassConstructor\n    | object\n    | ((routes: RouteRegistry<TRequest>) => void),\n  options?: ControllerOptions<TRequest>,\n): void;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "inline-fragment",
        "verificationNotes": "Partial inline TypeScript fragment without module imports"
      }
    },
    {
      "list": [
        "**TypeScript & DI Wiring Notes**:",
        "`@rovixjs-internal/router` defines `ClassConstructor<T> = new (...args: readonly unknown[]) => T`, so classes whose constructors take typed DI parameters require `MyController as unknown as ClassConstructor` under strict `functionTypes`.",
        "Register DI-injected controllers via `providers` + `app.controller(def, { prefix })` (or `defineFeature({ routes: { controller, ... } })`). Calling `.controller()` inside `app.group(...)` does **not** forward `application.container` in nested group helpers.",
        "`@rovixjs-internal/router` does not re-export `HttpRequest`; import `HttpRequest` from `@rovixjs-internal/http` or `NodeHttpRequest` from `@rovixjs-internal/node`."
      ],
      "listItems": [
        {
          "text": "**TypeScript & DI Wiring Notes**:",
          "children": [
            "`@rovixjs-internal/router` defines `ClassConstructor<T> = new (...args: readonly unknown[]) => T`, so classes whose constructors take typed DI parameters require `MyController as unknown as ClassConstructor` under strict `functionTypes`.",
            "Register DI-injected controllers via `providers` + `app.controller(def, { prefix })` (or `defineFeature({ routes: { controller, ... } })`). Calling `.controller()` inside `app.group(...)` does **not** forward `application.container` in nested group helpers.",
            "`@rovixjs-internal/router` does not re-export `HttpRequest`; import `HttpRequest` from `@rovixjs-internal/http` or `NodeHttpRequest` from `@rovixjs-internal/node`."
          ]
        }
      ]
    },
    {
      "title": "Independent Class Controller Example",
      "headingLevel": 3,
      "text": "**File:** `src/controllers/health.controller.ts`",
      "code": {
        "id": "http-and-routing-code-5",
        "language": "typescript",
        "filename": "src/controllers/health.controller.ts",
        "content": "import { createToken } from \"@rovixjs-internal/core\";\nimport { defineController, type ClassConstructor, type RouteContext } from \"@rovixjs-internal/node\";\n\nexport interface HealthChecker {\n  check(): { readonly ok: boolean; readonly region: string };\n}\n\nexport const HEALTH_CHECKER_TOKEN = createToken<HealthChecker>(\"HealthChecker\");\n\nexport class HealthController {\n  static readonly inject = [HEALTH_CHECKER_TOKEN] as const;\n  private readonly checker: HealthChecker;\n\n  constructor(checker: HealthChecker) {\n    this.checker = checker;\n  }\n\n  live(ctx: RouteContext) {\n    return ctx.json(this.checker.check());\n  }\n}\n\nexport const healthController = defineController({\n  name: \"health\",\n  prefix: \"/health\",\n  controller: HealthController as unknown as ClassConstructor,\n  routes: {\n    \"GET /live\": \"live\",\n  },\n});",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "`composeMiddleware` (`@rovixjs-internal/http`)",
      "headingLevel": 3,
      "text": "Composes an ordered array of `HttpMiddleware<TContext, TResult>` around a terminal handler with single-call `next()` enforcement (`MiddlewareContinuationError`):",
      "code": {
        "id": "http-and-routing-code-6",
        "language": "typescript",
        "filename": "http-and-routing-6.ts",
        "content": "export function composeMiddleware<TContext, TResult = HttpResponse>(\n  middleware: readonly HttpMiddleware<TContext, TResult>[],\n  terminal: (context: TContext) => Promise<TResult> | TResult,\n): ComposedMiddleware<TContext, TResult>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "inline-fragment",
        "verificationNotes": "Partial inline TypeScript fragment without module imports"
      }
    },
    {
      "list": [
        "**File:** `src/compose-demo.ts`"
      ],
      "code": {
        "id": "http-and-routing-code-7",
        "language": "typescript",
        "filename": "http-and-routing-7.ts",
        "content": "import { composeMiddleware, textResponse, type HttpResponse } from \"@rovixjs-internal/http\";\n\ninterface MiniContext {\n  readonly path: string;\n}\n\nconst pipeline = composeMiddleware<MiniContext, HttpResponse>(\n  [\n    async (_ctx, next) => {\n      const res = await next();\n      return { ...res, headers: { ...(res.headers ?? {}), \"x-pipeline\": \"composed\" } };\n    },\n  ],\n  (ctx) => textResponse(`ok:${ctx.path}`),\n);\n\nconst output = await pipeline({ path: \"/demo\" });\nconsole.log(output.statusCode, output.headers?.[\"x-pipeline\"], output.body);",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "Calling `next()` more than once or after returning throws `MiddlewareContinuationError` (`reason: \"repeated\" | \"inactive\"`)."
    },
    {
      "title": "5. Class Reference: `RouteContext` & `HttpRouter`",
      "text": "Every route handler and middleware receives a frozen single-argument `RouteContext<TRequest, TParams>` backed by `DefaultHandlerContext`:",
      "table": {
        "headers": [
          "Property / Method",
          "Signature / Type",
          "Behavior & Purpose"
        ],
        "rows": [
          [
            "`method`, `pathname`, `url`",
            "`string`",
            "Normalized uppercase method, decoded pathname, and full request target URL."
          ],
          [
            "`params`",
            "`Readonly<TParams>`",
            "Frozen null-prototype route params extracted by the radix trie."
          ],
          [
            "`query`, `queryString`",
            "`Readonly<Record<string, string | readonly string[]>>`, `string`",
            "Parsed frozen query dictionary and raw query substring."
          ],
          [
            "`headers`",
            "`TRequest[\"headers\"]`",
            "Incoming request headers dictionary."
          ],
          [
            "`state`",
            "`Record<string, unknown>`",
            "Mutable per-request bag scoped cleanly to one request execution."
          ],
          [
            "`metadata`, `route`",
            "`RouteMetadata`, `RouteInfo | undefined`",
            "Frozen per-route metadata and descriptor (`id`, `methods`, `path`)."
          ],
          [
            "`signal`, `raw`, `container`",
            "`AbortSignal`, `unknown`, `unknown`",
            "Disconnect abort signal, underlying raw request, and DI container."
          ],
          [
            "`getHeader(name)`",
            "`(name: string) => string | undefined`",
            "Case-insensitive header lookup (joins array headers with `, `)."
          ],
          [
            "`getParam(name)`",
            "`<K>(name: K) => TParams[K]`",
            "Reads a decoded route parameter (`undefined` if missing)."
          ],
          [
            "`getQuery(name)`",
            "`(name: string) => string | undefined`",
            "Reads first/single value for a query key."
          ],
          [
            "`getQueryAll(name)`",
            "`(name: string) => readonly string[]`",
            "Always returns a readonly string array (empty array if absent)."
          ],
          [
            "`json`, `text`, `html`, `empty`, `redirect`",
            "`(data, init?) => HttpResponse`",
            "Response builders setting `content-type` and safe normalized headers."
          ],
          [
            "`readJson`, `readText`, `readMultipart`, `readUrlEncoded`, `readBody`, `parseBody`",
            "`Promise<...>`",
            "Streaming body readers respecting cache populated by `bodyParser: true`."
          ]
        ]
      }
    },
    {
      "title": "`HttpRouter` Methods (`createRouter` return value)",
      "headingLevel": 3,
      "list": [
        "`match(method, url)`: Pure lookup returning `RouteMatch | undefined` (params, pathname, queryString, route info) without running middleware.",
        "`findAllowedMethods(url)`: Returns sorted array of registered HTTP methods for the URL path.",
        "`handle(request)`: Executes middleware, `405` / `autoHead` / `autoOptions` / `404` negotiation, and returns `Promise<HttpResponse>`.",
        "`routes`: Readonly snapshot of compiled `RouteInfo[]` sorted deterministically."
      ]
    },
    {
      "title": "6. Practical Examples"
    },
    {
      "title": "Example 1: Guarding a Route Group with Middleware Short-Circuiting",
      "headingLevel": 3,
      "text": "**File:** `src/middleware-guard.ts`",
      "code": {
        "id": "http-and-routing-code-8",
        "language": "typescript",
        "filename": "src/middleware-guard.ts",
        "content": "import { UnauthorizedError, type RouteContext, type RouteMiddleware } from \"@rovixjs-internal/node\";\n\nexport const requireApiKey: RouteMiddleware = async (ctx: RouteContext, next) => {\n  const key = ctx.getHeader(\"x-api-key\");\n  if (key !== \"dev-secret\") {\n    throw new UnauthorizedError(\"Missing or invalid API key.\");\n  }\n  ctx.state[\"caller\"] = \"internal-tool\";\n  return next();\n};",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "Example 2: Inspecting Route Precedence with `router.match()`",
      "headingLevel": 3,
      "text": "**File:** `src/routing-precedence.ts`",
      "code": {
        "id": "http-and-routing-code-9",
        "language": "typescript",
        "filename": "src/routing-precedence.ts",
        "content": "import type { HttpRequest } from \"@rovixjs-internal/http\";\nimport { createRouter } from \"@rovixjs-internal/router\";\n\nconst router = createRouter<HttpRequest>((routes) => {\n  routes.get(\"/files/*rest\", (ctx) =>\n    ctx.json({ matched: \"catchAll\", rest: ctx.getParam(\"rest\") }),\n  );\n  routes.get(\"/files/:id\", (ctx) => ctx.json({ matched: \"param\", id: ctx.getParam(\"id\") }));\n  routes.get(\"/files/readme\", (ctx) => ctx.json({ matched: \"static\" }));\n});\n\nconsole.log(router.match(\"GET\", \"/files/readme\")?.route.path); // \"/files/readme\"\nconsole.log(router.match(\"GET\", \"/files/42\")?.route.path); // \"/files/:id\"\nconsole.log(router.match(\"GET\", \"/files/a/b.txt\")?.route.path); // \"/files/*rest\"",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "7. Practice: Progressive Exercises"
    },
    {
      "title": "Exercise 1 (Beginner): Query Multi-Value Filtering",
      "headingLevel": 3,
      "list": [
        "**Objective**: Use `ctx.getQueryAll` and `ctx.getQuery`.",
        "**Requirements**:",
        "Register `GET /search` returning `{ q: ctx.getQuery(\"q\") ?? \"\", tags: ctx.getQueryAll(\"tag\") }`.",
        "Call `router.handle(...)` with URL `\"/search?q=rovix&tag=node&tag=esm\"`.",
        "Confirm `tags` evaluates to `[\"node\", \"esm\"]`.",
        "**Suggested File**: `src/exercises/ex1-query.ts`"
      ],
      "listItems": [
        {
          "text": "**Objective**: Use `ctx.getQueryAll` and `ctx.getQuery`."
        },
        {
          "text": "**Requirements**:",
          "children": [
            "Register `GET /search` returning `{ q: ctx.getQuery(\"q\") ?? \"\", tags: ctx.getQueryAll(\"tag\") }`.",
            "Call `router.handle(...)` with URL `\"/search?q=rovix&tag=node&tag=esm\"`.",
            "Confirm `tags` evaluates to `[\"node\", \"esm\"]`."
          ],
          "childrenOrdered": true
        },
        {
          "text": "**Suggested File**: `src/exercises/ex1-query.ts`"
        }
      ]
    },
    {
      "title": "Exercise 2 (Intermediate): Route Conflict & 405 Detection",
      "headingLevel": 3,
      "list": [
        "**Objective**: Observe eager startup conflict detection and `405` negotiation.",
        "**Requirements**:",
        "Verify `createRouter` rejects `/users/:id` + `/users/:name` immediately with `RouteConflictError`.",
        "Create a router with `methodNotAllowed: true` and `GET /ping`, dispatch `POST /ping`, and inspect `405` + `allow: \"GET\"`.",
        "**Suggested File**: `src/exercises/ex2-conflicts-405.ts`"
      ],
      "listItems": [
        {
          "text": "**Objective**: Observe eager startup conflict detection and `405` negotiation."
        },
        {
          "text": "**Requirements**:",
          "children": [
            "Verify `createRouter` rejects `/users/:id` + `/users/:name` immediately with `RouteConflictError`.",
            "Create a router with `methodNotAllowed: true` and `GET /ping`, dispatch `POST /ping`, and inspect `405` + `allow: \"GET\"`."
          ],
          "childrenOrdered": true
        },
        {
          "text": "**Suggested File**: `src/exercises/ex2-conflicts-405.ts`"
        }
      ]
    },
    {
      "details": {
        "summary": "Solutions for Exercises 1 and 2",
        "sections": [
          {
            "text": "**File:** `src/exercises/ex1-query.ts`",
            "code": {
              "id": "http-and-routing-code-10",
              "language": "typescript",
              "filename": "src/exercises/ex1-query.ts",
              "content": "import type { HttpRequest } from \"@rovixjs-internal/http\";\nimport { createRouter } from \"@rovixjs-internal/router\";\n\nconst router = createRouter<HttpRequest>((routes) => {\n  routes.get(\"/search\", (ctx) =>\n    ctx.json({\n      q: ctx.getQuery(\"q\") ?? \"\",\n      tags: ctx.getQueryAll(\"tag\"),\n    }),\n  );\n});\n\nconst res = await router.handle({\n  body: (async function* () {})(),\n  headers: {},\n  method: \"GET\",\n  signal: new AbortController().signal,\n  url: \"/search?q=rovix&tag=node&tag=esm\",\n});\n\nconsole.log(res.statusCode, res.body);",
              "executable": false,
              "verificationType": "compile",
              "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
            }
          },
          {
            "text": "**File:** `src/exercises/ex2-conflicts-405.ts`",
            "code": {
              "id": "http-and-routing-code-11",
              "language": "typescript",
              "filename": "src/exercises/ex2-conflicts-405.ts",
              "content": "import { RouteConflictError, createRouter } from \"@rovixjs-internal/router\";\nimport type { HttpRequest } from \"@rovixjs-internal/http\";\n\ntry {\n  createRouter<HttpRequest>((routes) => {\n    routes.get(\"/users/:id\", (ctx) => ctx.text(\"a\"));\n    routes.get(\"/users/:name\", (ctx) => ctx.text(\"b\"));\n  });\n} catch (error) {\n  console.log(\"Conflict caught at startup:\", error instanceof RouteConflictError);\n}\n\nconst strictRouter = createRouter<HttpRequest>(\n  (routes) => {\n    routes.get(\"/ping\", (ctx) => ctx.text(\"pong\"));\n  },\n  { methodNotAllowed: true },\n);\n\nconst res405 = await strictRouter.handle({\n  body: (async function* () {})(),\n  headers: {},\n  method: \"POST\",\n  signal: new AbortController().signal,\n  url: \"/ping\",\n});\n\nconsole.log(res405.statusCode, res405.headers?.[\"allow\"]);",
              "executable": false,
              "verificationType": "compile",
              "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
            }
          }
        ]
      }
    },
    {
      "title": "8. Build: Product Catalog REST API Mini-Project"
    },
    {
      "title": "Objective",
      "headingLevel": 3,
      "text": "Combine global middleware header enrichment, a DI-injected `ProductsController` bound via `defineController` and `app.controller(..., { prefix })`, query filtering, JSON creation, and `methodNotAllowed: true`."
    },
    {
      "title": "Directory Structure",
      "headingLevel": 3,
      "code": {
        "id": "http-and-routing-code-12",
        "language": "text",
        "content": "product-catalog/\n└── src/\n    ├── products.controller.ts\n    └── server.ts",
        "executable": false,
        "verificationType": "none",
        "skipReason": "non-code-artifact",
        "verificationNotes": "Configuration, template, diagram, or terminal output illustration"
      }
    },
    {
      "title": "Complete Source Files",
      "headingLevel": 3,
      "text": "**File:** `src/products.controller.ts`",
      "code": {
        "id": "http-and-routing-code-13",
        "language": "typescript",
        "filename": "src/products.controller.ts",
        "content": "import { createToken } from \"@rovixjs-internal/core\";\nimport {\n  NotFoundError,\n  defineController,\n  type ClassConstructor,\n  type RouteContext,\n} from \"@rovixjs-internal/node\";\n\nexport interface Product {\n  readonly id: string;\n  readonly name: string;\n  readonly priceCents: number;\n}\n\nexport class ProductCatalog {\n  readonly #items = new Map<string, Product>([\n    [\"p-1\", { id: \"p-1\", name: \"Mechanical Keyboard\", priceCents: 12900 }],\n    [\"p-2\", { id: \"p-2\", name: \"USB-C Dock\", priceCents: 8900 }],\n  ]);\n\n  list(maxPriceCents?: number): readonly Product[] {\n    const all = Array.from(this.#items.values());\n    if (maxPriceCents === undefined) {\n      return all;\n    }\n    return all.filter((item) => item.priceCents <= maxPriceCents);\n  }\n\n  findById(id: string): Product {\n    const product = this.#items.get(id);\n    if (product === undefined) {\n      throw new NotFoundError(`Product \"${id}\" was not found.`);\n    }\n    return product;\n  }\n\n  create(name: string, priceCents: number): Product {\n    const id = `p-${String(this.#items.size + 1)}`;\n    const product: Product = { id, name, priceCents };\n    this.#items.set(id, product);\n    return product;\n  }\n}\n\nexport const PRODUCT_CATALOG_TOKEN = createToken<ProductCatalog>(\"ProductCatalog\");\n\nexport class ProductsController {\n  static readonly inject = [PRODUCT_CATALOG_TOKEN] as const;\n  private readonly catalog: ProductCatalog;\n\n  constructor(catalog: ProductCatalog) {\n    this.catalog = catalog;\n  }\n\n  list(ctx: RouteContext) {\n    const rawMax = ctx.getQuery(\"maxPriceCents\");\n    const max = rawMax !== undefined ? Number(rawMax) : undefined;\n    const validMax = max !== undefined && Number.isFinite(max) ? max : undefined;\n    return ctx.json({ items: this.catalog.list(validMax) });\n  }\n\n  getOne(ctx: RouteContext) {\n    const id = ctx.getParam(\"id\") ?? \"\";\n    return ctx.json(this.catalog.findById(id));\n  }\n\n  async create(ctx: RouteContext) {\n    const body = await ctx.readJson<{ name?: string; priceCents?: number }>();\n    const created = this.catalog.create(body?.name ?? \"Unnamed Item\", body?.priceCents ?? 0);\n    return ctx.json(created, 201);\n  }\n}\n\nexport const productsController = defineController({\n  name: \"products\",\n  prefix: \"/products\",\n  controller: ProductsController as unknown as ClassConstructor,\n  routes: {\n    \"GET /\": \"list\",\n    \"GET /:id\": \"getOne\",\n    \"POST /\": \"create\",\n  },\n});",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**File:** `src/server.ts`",
      "code": {
        "id": "http-and-routing-code-14",
        "language": "typescript",
        "filename": "src/server.ts",
        "content": "import { defineProvider, type ProviderDefinition } from \"@rovixjs-internal/core\";\nimport { createApplication } from \"@rovixjs-internal/node\";\nimport {\n  PRODUCT_CATALOG_TOKEN,\n  ProductCatalog,\n  ProductsController,\n  productsController,\n} from \"./products.controller.js\";\n\nconst app = createApplication({\n  bodyParser: true,\n  router: { methodNotAllowed: true },\n  providers: [\n    defineProvider({\n      provide: PRODUCT_CATALOG_TOKEN,\n      useClass: ProductCatalog,\n    }) as ProviderDefinition,\n    defineProvider({\n      provide: ProductsController,\n      useClass: ProductsController,\n      inject: [PRODUCT_CATALOG_TOKEN],\n    }) as ProviderDefinition,\n  ],\n});\n\napp.use(async (_ctx, next) => {\n  const res = await next();\n  return {\n    ...res,\n    headers: { ...(res.headers ?? {}), \"x-catalog-version\": \"v1\" },\n  };\n});\n\napp.controller(productsController, { prefix: \"/api\" });\n\nconst addr = await app.listen(0, \"127.0.0.1\");\nconst baseUrl = `http://${addr.host}:${String(addr.port)}`;\n\ntry {\n  const listRes = await fetch(`${baseUrl}/api/products?maxPriceCents=10000`);\n  const createRes = await fetch(`${baseUrl}/api/products`, {\n    method: \"POST\",\n    headers: { \"content-type\": \"application/json\" },\n    body: JSON.stringify({ name: \"Trackpad\", priceCents: 7500 }),\n  });\n  const badMethod = await fetch(`${baseUrl}/api/products`, { method: \"DELETE\" });\n\n  console.log(\n    \"Filtered list:\",\n    listRes.status,\n    listRes.headers.get(\"x-catalog-version\"),\n    await listRes.json(),\n  );\n  console.log(\"Created:\", createRes.status, await createRes.json());\n  console.log(\"DELETE /api/products ->\", badMethod.status, badMethod.headers.get(\"allow\"));\n} finally {\n  await app.shutdown();\n}",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "title": "9. Common Mistakes & Troubleshooting",
      "table": {
        "headers": [
          "Symptom",
          "Likely Cause",
          "Solution"
        ],
        "rows": [
          [
            "`MiddlewareContinuationError` during request",
            "Middleware called `await next()` more than once or in a background timer",
            "Invoke `next()` at most once inside the middleware execution span."
          ],
          [
            "Controller action `this` dependency is `undefined`",
            "Controller missing from `providers` or mounted via `group.controller()` without `container`",
            "Register controller class in `providers` and mount via `app.controller(def, { prefix })` or `defineFeature({ routes })`."
          ],
          [
            "Feature or app routes skipped when passing `handler`",
            "Passed custom `options.handler` alongside `app.get(...)` or `features`",
            "Omit `options.handler` when using the built-in router."
          ]
        ]
      }
    },
    {
      "title": "10. Next Steps",
      "list": [
        "[HTTP Contracts & Error Handling](/docs/http-and-error-handling) — Explore response builders and custom RFC 7807 errors.",
        "[Request Body Parsing](/docs/request-body-parsing) — Read JSON, text, URL-encoded, and multipart payloads with streaming limits.",
        "[Validation & Standard Schema](/docs/validation) — Validate `params`, `query`, `headers`, and `body` automatically."
      ]
    }
  ]
};

export default doc;
