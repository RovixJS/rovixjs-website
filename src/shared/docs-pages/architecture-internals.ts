// AUTO-GENERATED from docs/getting-started/ARCHITECTURE_INTERNALS.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "architecture-internals",
  "title": "How RovixJS Works Internally",
  "section": "Introduction",
  "description": "Boot phases, DI graph compilation, radix trie construction, onion middleware composition, feature.context rules, and reverse disposal.",
  "keywords": [
    "internals",
    "architecture",
    "lifecycle",
    "radix",
    "compileAppRouter",
    "feature.context"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "architecture-overview",
      "text": "Architecture Overview",
      "level": 2
    },
    {
      "id": "phase-1-application-boot-&-feature-initialization",
      "text": "Phase 1: Application Boot & Feature Initialization",
      "level": 2
    },
    {
      "id": "phase-2-route-compilation-&-feature-context-rules",
      "text": "Phase 2: Route Compilation & Feature Context Rules",
      "level": 2
    },
    {
      "id": "1-functional-featureroutes-vs-callback-form",
      "text": "1. Functional `feature.routes` vs Callback Form",
      "level": 3
    },
    {
      "id": "2-why-featurecontext-mutates-prototype-lookup-#private-fields",
      "text": "2. Why `feature.context` Mutates Prototype Lookup (`#private` Fields)",
      "level": 3
    },
    {
      "id": "phase-3-request-execution-pipeline",
      "text": "Phase 3: Request Execution Pipeline",
      "level": 2
    },
    {
      "id": "phase-4-graceful-shutdown-&-reverse-disposal",
      "text": "Phase 4: Graceful Shutdown & Reverse Disposal",
      "level": 2
    },
    {
      "id": "next-steps",
      "text": "Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "Architecture Overview",
      "text": "RovixJS is intentionally split into focused layers where **core** knows nothing about Node.js sockets and **router/http** know nothing about your database or DI tokens unless wired together by `createNodeHttpApplication`:",
      "code": {
        "id": "architecture-internals-code-1",
        "language": "text",
        "content": "Incoming TCP Socket (node:http.IncomingMessage / ServerResponse)\n  │\n  ▼\n[@rovixjs-internal/node] NodeHttpServerImplementation\n  ├─ Freezes immutable HttpRequest (headers, method, url, signal, body stream)\n  ├─ Wraps request in AbortController (aborts on premature close / client disconnect)\n  └─ Invokes single compiled handler -> catches unhandled errors -> HTTP error boundary\n  │\n  ▼\nGlobal Pipeline (compiled once during app.initialize())\n  ├─ 1. Observability middleware (if options.observability provided)\n  ├─ 2. Global bodyParser middleware (if options.bodyParser enabled)\n  ├─ 3. Global app.use(...) middleware (securityPreset, logger, CORS, custom)\n  │\n  ▼\n[@rovixjs-internal/router] Compiled Radix Trie Router\n  ├─ Resolves route table built from app.* + feature.routes (static > param > wildcard)\n  ├─ Wraps matched route handler in feature + route middleware chain (composeMiddleware)\n  ├─ Dispatches DefaultHandlerContext or Controller instance method\n  │\n  ▼\nError Boundary & Response Writer\n  ├─ If handler or middleware throws -> handleRequestError(cause, request) -> RFC 7807 JSON\n  └─ Writes immutable HttpResponse (headers + status + body; omits body on HEAD)",
        "executable": false,
        "verificationType": "none",
        "skipReason": "non-code-artifact",
        "verificationNotes": "Configuration, template, diagram, or terminal output illustration"
      }
    },
    {
      "title": "Phase 1: Application Boot & Feature Initialization",
      "text": "When `await app.initialize()` is called on `createNodeHttpApplication(...)`:",
      "list": [
        "**Configuration Validation (`core`)**: Validates `configuration.input` using `configuration.validate`. Failure aborts initialization immediately before any providers or sockets start.",
        "**State Transition**: Transitions `app.state` from `\"created\"` to `\"initializing\"`. (Calling `app.initialize()` when already `\"ready\"` or `\"stopped\"` throws an explicit lifecycle error unless returning an in-flight promise.)",
        "**Feature Dependency Graph & Provider Registration (`core`)**:",
        "Validates feature dependencies and ensures exported tokens obey explicit `exports` visibility (unless `global: true`).",
        "Registers all providers and detects duplicate tokens or unresolvable cycles deterministically.",
        "Applies explicit `overrides` for testing or environment specialization.",
        "**Singleton Eager Initialization & Hook Ordering**:",
        "Resolves singletons in topological dependency order and runs provider `initialize` hooks followed by feature `initialize` hooks.",
        "**Rollback Guarantee**: If any provider or feature `initialize` hook throws during startup, RovixJS runs `dispose` in reverse registration order within `rollbackTimeoutMs` and sets `app.state = \"failed\"`.",
        "**Router Compilation (`node` + `router`)**:",
        "Unless a custom `options.handler` is provided, `compileAppRouter(container)` collects routes registered via `app.get/post/...`, `app.controller(...)`, `app.group(...)`, and object-form `feature.routes`.",
        "Builds an immutable static + parametric radix trie **once** so incoming requests avoid per-request route scanning.",
        "**Listening Transition (`node`)**:",
        "When started via `app.listen(port, host)`, binds the underlying `node:http` server after core readiness succeeds (or waits/initializes first) and sets `app.server.state = \"listening\"`."
      ],
      "listItems": [
        {
          "text": "**Configuration Validation (`core`)**: Validates `configuration.input` using `configuration.validate`. Failure aborts initialization immediately before any providers or sockets start."
        },
        {
          "text": "**State Transition**: Transitions `app.state` from `\"created\"` to `\"initializing\"`. (Calling `app.initialize()` when already `\"ready\"` or `\"stopped\"` throws an explicit lifecycle error unless returning an in-flight promise.)"
        },
        {
          "text": "**Feature Dependency Graph & Provider Registration (`core`)**:",
          "children": [
            "Validates feature dependencies and ensures exported tokens obey explicit `exports` visibility (unless `global: true`).",
            "Registers all providers and detects duplicate tokens or unresolvable cycles deterministically.",
            "Applies explicit `overrides` for testing or environment specialization."
          ]
        },
        {
          "text": "**Singleton Eager Initialization & Hook Ordering**:",
          "children": [
            "Resolves singletons in topological dependency order and runs provider `initialize` hooks followed by feature `initialize` hooks.",
            "**Rollback Guarantee**: If any provider or feature `initialize` hook throws during startup, RovixJS runs `dispose` in reverse registration order within `rollbackTimeoutMs` and sets `app.state = \"failed\"`."
          ]
        },
        {
          "text": "**Router Compilation (`node` + `router`)**:",
          "children": [
            "Unless a custom `options.handler` is provided, `compileAppRouter(container)` collects routes registered via `app.get/post/...`, `app.controller(...)`, `app.group(...)`, and object-form `feature.routes`.",
            "Builds an immutable static + parametric radix trie **once** so incoming requests avoid per-request route scanning."
          ]
        },
        {
          "text": "**Listening Transition (`node`)**:",
          "children": [
            "When started via `app.listen(port, host)`, binds the underlying `node:http` server after core readiness succeeds (or waits/initializes first) and sets `app.server.state = \"listening\"`."
          ]
        }
      ],
      "listOrdered": true
    },
    {
      "callout": {
        "type": "warning",
        "text": "**Critical Bypass Behavior (`options.handler`)** Passing a custom `handler` function to `createNodeHttpApplication({ handler })` **replaces** internal `compileAppRouter()`. When you pass custom `handler`, `options.observability`, `options.bodyParser`, `app.use()`, `app.get()`, and `feature.routes` are **bypassed** unless your custom router wires them explicitly (which `create-rovixjs` Drizzle/Prisma/Mongoose templates do manually when creating their standalone `createRouter(...)`)."
      }
    },
    {
      "title": "Phase 2: Route Compilation & Feature Context Rules",
      "text": "Understanding two internal subtleties saves hours of debugging:"
    },
    {
      "title": "1. Functional `feature.routes` vs Callback Form",
      "headingLevel": 3,
      "text": "In `@rovixjs-internal/core` (`features.ts`), `compileFeatureRoutes` processes object-form route definitions:",
      "list": [
        "**Supported**: Object definitions (`{ prefix, middleware, controller, routes: [...] }`).",
        "**Not Auto-Compiled**: Callback-style `feature.routes` functions when passed through core's generic route collector. Register functional feature routes via object definitions (`routes: { routes: [...] }`), top-level `app.get(...)` / `app.group(...)`, or a `registerXRoutes(routes)` helper called during router setup."
      ]
    },
    {
      "title": "2. Why `feature.context` Mutates Prototype Lookup (`#private` Fields)",
      "headingLevel": 3,
      "text": "When a functional `feature` defines `context(container)` **and** `routes` using object-form definitions, the router wraps the incoming `DefaultHandlerContext` using `Object.create(baseContext)` to attach your feature context properties."
    },
    {
      "text": "Because `DefaultHandlerContext` uses JavaScript private `#fields` (`#body`, `#query`, `#state`, `#extra`), calling prototype methods directly on an `Object.create(base)` wrapper throws a runtime `TypeError` (`Cannot read private member from an object whose class did not declare it`) for methods like `ctx.readJson()`, `ctx.getQuery()`, `ctx.state`, `ctx.logger`, and `ctx.container`."
    },
    {
      "text": "**Safe solutions:**",
      "list": [
        "Inside `feature.context` POST/PUT/PATCH handlers, read raw JSON payloads using `readJsonBody(ctx.request)` from `@rovixjs-internal/http` (since `ctx.request` is an own frozen property chainable without `#private` field access), OR",
        "Read query parameters from `new URL(ctx.request.url, \"http://localhost\").searchParams`, OR",
        "Register routes via `app.get/post(...)` or class-based `defineController(...)` where the authentic `DefaultHandlerContext` instance is passed directly without `Object.create` wrapping."
      ]
    },
    {
      "title": "Phase 3: Request Execution Pipeline",
      "text": "For every HTTP request hitting a listening RovixJS server:",
      "list": [
        "**Socket & Request Freezing (`node`)**: `NodeHttpServerImplementation` constructs a frozen `NodeHttpRequest` (`method`, `url`, `headers`, `body` stream, `signal`, `raw` `IncomingMessage`).",
        "**Router Lookup (`router`)**: Matches exact static paths in an `O(1)` lookup table before falling back to parametric (`:id`) and wildcard (`/*path`) radix trie traversal.",
        "**Method Not Allowed / 404 Handling**:",
        "If the path matches another HTTP method and `autoHead` is enabled, `HEAD` automatically maps to `GET` with response body stripped.",
        "Otherwise, triggers `405 Method Not Allowed` (with `Allow` header when enabled) or `404 Not Found`.",
        "**Onion Middleware Composition (`composeMiddleware`)**:",
        "Middleware runs sequentially from outermost (`observability`, `bodyParser`, `app.use(...)`) -> feature middleware -> controller middleware -> route middleware -> handler -> back out in reverse order.",
        "Throwing an `HttpError` (or any unhandled exception) unwinds immediately through middleware `catch` blocks (so `cors` and `securityHeaders` attach security/CORS headers even on errors) into `createHttpErrorHandler`.",
        "**RFC 7807 Problem Details Boundary (`http`)**:",
        "Serializes errors into `application/problem+json; charset=utf-8` with correlation IDs, status codes, and environment-aware message/stack redaction."
      ],
      "listItems": [
        {
          "text": "**Socket & Request Freezing (`node`)**: `NodeHttpServerImplementation` constructs a frozen `NodeHttpRequest` (`method`, `url`, `headers`, `body` stream, `signal`, `raw` `IncomingMessage`)."
        },
        {
          "text": "**Router Lookup (`router`)**: Matches exact static paths in an `O(1)` lookup table before falling back to parametric (`:id`) and wildcard (`/*path`) radix trie traversal."
        },
        {
          "text": "**Method Not Allowed / 404 Handling**:",
          "children": [
            "If the path matches another HTTP method and `autoHead` is enabled, `HEAD` automatically maps to `GET` with response body stripped.",
            "Otherwise, triggers `405 Method Not Allowed` (with `Allow` header when enabled) or `404 Not Found`."
          ]
        },
        {
          "text": "**Onion Middleware Composition (`composeMiddleware`)**:",
          "children": [
            "Middleware runs sequentially from outermost (`observability`, `bodyParser`, `app.use(...)`) -> feature middleware -> controller middleware -> route middleware -> handler -> back out in reverse order.",
            "Throwing an `HttpError` (or any unhandled exception) unwinds immediately through middleware `catch` blocks (so `cors` and `securityHeaders` attach security/CORS headers even on errors) into `createHttpErrorHandler`."
          ]
        },
        {
          "text": "**RFC 7807 Problem Details Boundary (`http`)**:",
          "children": [
            "Serializes errors into `application/problem+json; charset=utf-8` with correlation IDs, status codes, and environment-aware message/stack redaction."
          ]
        }
      ],
      "listOrdered": true
    },
    {
      "title": "Phase 4: Graceful Shutdown & Reverse Disposal",
      "text": "When `app.shutdown()` or `app.close(signal)` runs:",
      "list": [
        "**HTTP Drain First (`node`)**: `server.close(...)` stops accepting new TCP connections while allowing in-flight requests to complete cleanly (force-closing connections only if the shutdown `AbortSignal` fires).",
        "**Core Resource Disposal (`core`)**: Disposes features and singleton providers in **reverse initialization order**, closing database pools, loggers, and telemetry exporters before transitioning `app.state` to `\"stopped\"`."
      ],
      "listOrdered": true
    },
    {
      "title": "Next Steps",
      "list": [
        "Compare RovixJS architectural trade-offs against Express, Fastify, and NestJS in [Framework Comparison](/docs/framework-comparison).",
        "Explore both [Functional Development](/docs/functional-development) and [Class-Based Development](/docs/class-based-development) to see how these internals surface in your daily code."
      ]
    }
  ]
};

export default doc;
