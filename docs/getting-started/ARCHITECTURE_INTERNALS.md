# How RovixJS Works Internally

**Section:** 01 — Introduction
**Applies to:** `@rovixjs-internal/core`, `@rovixjs-internal/http`, `@rovixjs-internal/router`, `@rovixjs-internal/node`, `@rovixjs-internal/observability`

Understanding how RovixJS boots, compiles routes, wires dependency injection, and executes HTTP requests removes guesswork when debugging startup failures, request middleware ordering, or graceful shutdowns.

---

## Architecture Overview

RovixJS is intentionally split into focused layers where **core** knows nothing about Node.js sockets and **router/http** know nothing about your database or DI tokens unless wired together by `createNodeHttpApplication`:

```text
Incoming TCP Socket (node:http.IncomingMessage / ServerResponse)
  │
  ▼
[@rovixjs-internal/node] NodeHttpServerImplementation
  ├─ Freezes immutable HttpRequest (headers, method, url, signal, body stream)
  ├─ Wraps request in AbortController (aborts on premature close / client disconnect)
  └─ Invokes single compiled handler -> catches unhandled errors -> HTTP error boundary
  │
  ▼
Global Pipeline (compiled once during app.initialize())
  ├─ 1. Observability middleware (if options.observability provided)
  ├─ 2. Global bodyParser middleware (if options.bodyParser enabled)
  ├─ 3. Global app.use(...) middleware (securityPreset, logger, CORS, custom)
  │
  ▼
[@rovixjs-internal/router] Compiled Radix Trie Router
  ├─ Resolves route table built from app.* + feature.routes (static > param > wildcard)
  ├─ Wraps matched route handler in feature + route middleware chain (composeMiddleware)
  ├─ Dispatches DefaultHandlerContext or Controller instance method
  │
  ▼
Error Boundary & Response Writer
  ├─ If handler or middleware throws -> handleRequestError(cause, request) -> RFC 7807 JSON
  └─ Writes immutable HttpResponse (headers + status + body; omits body on HEAD)
```

---

## Phase 1: Application Boot & Feature Initialization

When `await app.initialize()` is called on `createNodeHttpApplication(...)`:

1. **Configuration Validation (`core`)**: Validates `configuration.input` using `configuration.validate`. Failure aborts initialization immediately before any providers or sockets start.
2. **State Transition**: Transitions `app.state` from `"created"` to `"initializing"`. (Calling `app.initialize()` when already `"ready"` or `"stopped"` throws an explicit lifecycle error unless returning an in-flight promise.)
3. **Feature Dependency Graph & Provider Registration (`core`)**:
   - Validates feature dependencies and ensures exported tokens obey explicit `exports` visibility (unless `global: true`).
   - Registers all providers and detects duplicate tokens or unresolvable cycles deterministically.
   - Applies explicit `overrides` for testing or environment specialization.
4. **Singleton Eager Initialization & Hook Ordering**:
   - Resolves singletons in topological dependency order and runs provider `initialize` hooks followed by feature `initialize` hooks.
   - **Rollback Guarantee**: If any provider or feature `initialize` hook throws during startup, RovixJS runs `dispose` in reverse registration order within `rollbackTimeoutMs` and sets `app.state = "failed"`.
5. **Router Compilation (`node` + `router`)**:
   - Unless a custom `options.handler` is provided, `compileAppRouter(container)` collects routes registered via `app.get/post/...`, `app.controller(...)`, `app.group(...)`, and object-form `feature.routes`.
   - Builds an immutable static + parametric radix trie **once** so incoming requests avoid per-request route scanning.
6. **Listening Transition (`node`)**:
   - When started via `app.listen(port, host)`, binds the underlying `node:http` server after core readiness succeeds (or waits/initializes first) and sets `app.server.state = "listening"`.

> [!WARNING]
> **Critical Bypass Behavior (`options.handler`)**
> Passing a custom `handler` function to `createNodeHttpApplication({ handler })` **replaces** internal `compileAppRouter()`. When you pass custom `handler`, `options.observability`, `options.bodyParser`, `app.use()`, `app.get()`, and `feature.routes` are **bypassed** unless your custom router wires them explicitly (which `create-rovixjs` Drizzle/Prisma/Mongoose templates do manually when creating their standalone `createRouter(...)`).

---

## Phase 2: Route Compilation & Feature Context Rules

Understanding two internal subtleties saves hours of debugging:

### 1. Functional `feature.routes` vs Callback Form

In `@rovixjs-internal/core` (`features.ts`), `compileFeatureRoutes` processes object-form route definitions:

- **Supported**: Object definitions (`{ prefix, middleware, controller, routes: [...] }`).
- **Not Auto-Compiled**: Callback-style `feature.routes` functions when passed through core's generic route collector. Register functional feature routes via object definitions (`routes: { routes: [...] }`), top-level `app.get(...)` / `app.group(...)`, or a `registerXRoutes(routes)` helper called during router setup.

### 2. Why `feature.context` Mutates Prototype Lookup (`#private` Fields)

When a functional `feature` defines `context(container)` **and** `routes` using object-form definitions, the router wraps the incoming `DefaultHandlerContext` using `Object.create(baseContext)` to attach your feature context properties.

Because `DefaultHandlerContext` uses JavaScript private `#fields` (`#body`, `#query`, `#state`, `#extra`), calling prototype methods directly on an `Object.create(base)` wrapper throws a runtime `TypeError` (`Cannot read private member from an object whose class did not declare it`) for methods like `ctx.readJson()`, `ctx.getQuery()`, `ctx.state`, `ctx.logger`, and `ctx.container`.

**Safe solutions:**
- Inside `feature.context` POST/PUT/PATCH handlers, read raw JSON payloads using `readJsonBody(ctx.request)` from `@rovixjs-internal/http` (since `ctx.request` is an own frozen property chainable without `#private` field access), OR
- Read query parameters from `new URL(ctx.request.url, "http://localhost").searchParams`, OR
- Register routes via `app.get/post(...)` or class-based `defineController(...)` where the authentic `DefaultHandlerContext` instance is passed directly without `Object.create` wrapping.

---

## Phase 3: Request Execution Pipeline

For every HTTP request hitting a listening RovixJS server:

1. **Socket & Request Freezing (`node`)**: `NodeHttpServerImplementation` constructs a frozen `NodeHttpRequest` (`method`, `url`, `headers`, `body` stream, `signal`, `raw` `IncomingMessage`).
2. **Router Lookup (`router`)**: Matches exact static paths in an `O(1)` lookup table before falling back to parametric (`:id`) and wildcard (`/*path`) radix trie traversal.
3. **Method Not Allowed / 404 Handling**:
   - If the path matches another HTTP method and `autoHead` is enabled, `HEAD` automatically maps to `GET` with response body stripped.
   - Otherwise, triggers `405 Method Not Allowed` (with `Allow` header when enabled) or `404 Not Found`.
4. **Onion Middleware Composition (`composeMiddleware`)**:
   - Middleware runs sequentially from outermost (`observability`, `bodyParser`, `app.use(...)`) -> feature middleware -> controller middleware -> route middleware -> handler -> back out in reverse order.
   - Throwing an `HttpError` (or any unhandled exception) unwinds immediately through middleware `catch` blocks (so `cors` and `securityHeaders` attach security/CORS headers even on errors) into `createHttpErrorHandler`.
5. **RFC 7807 Problem Details Boundary (`http`)**:
   - Serializes errors into `application/problem+json; charset=utf-8` with correlation IDs, status codes, and environment-aware message/stack redaction.

---

## Phase 4: Graceful Shutdown & Reverse Disposal

When `app.shutdown()` or `app.close(signal)` runs:

1. **HTTP Drain First (`node`)**: `server.close(...)` stops accepting new TCP connections while allowing in-flight requests to complete cleanly (force-closing connections only if the shutdown `AbortSignal` fires).
2. **Core Resource Disposal (`core`)**: Disposes features and singleton providers in **reverse initialization order**, closing database pools, loggers, and telemetry exporters before transitioning `app.state` to `"stopped"`.

---

## Next Steps

- Compare RovixJS architectural trade-offs against Express, Fastify, and NestJS in [Framework Comparison](./FRAMEWORK_COMPARISON.md).
- Explore both [Functional Development](../programming-styles/FUNCTIONAL_DEVELOPMENT.md) and [Class-Based Development](../programming-styles/CLASS_BASED_DEVELOPMENT.md) to see how these internals surface in your daily code.
