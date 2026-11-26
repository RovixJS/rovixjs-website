# Troubleshooting Guide

**Audience:** Backend Developers  
**Level:** Beginner to Intermediate  
**Related Guides:** [Core Concepts](../core-concepts/DEPENDENCY_INJECTION.md), [Application Lifecycle](../core-concepts/APPLICATION_LIFECYCLE.md), [HTTP & Routing](../http-routing/HTTP_AND_ROUTING.md), [CLI & Generators](../cli/CLI_AND_GENERATORS.md)

---

## 1. Dependency Injection & Feature Graph Errors (`@rovixjs-internal/core`)

### `ProviderCycleError` (`ROVIX_CORE_PROVIDER_CYCLE`)

- **Symptom**: Startup aborts inside `app.initialize()` listing a dependency loop (`TokenA -> TokenB -> TokenA`).
- **Fix**: Break circular constructor dependencies by extracting shared collaboration logic into a third service.

### `ProviderMetadataError` (`ROVIX_DI_METADATA_MISSING`)

- **Symptom**: Class takes constructor arguments without `static readonly inject` or explicit `inject: [...]` in `defineProvider`.
- **Fix**: Add `static readonly inject = [DEP_TOKEN] as const;` to the class or pass `inject: [DEP_TOKEN]` inside `defineProvider`.

### `ProviderScopeError` (`ROVIX_DI_SCOPE_VIOLATION`)

- **Symptom**: Either a `"singleton"` provider depends on a `"request"`-scoped provider, **or** `feature.context(container)` resolves a `"request"`-scoped token (because `feature.context` runs once at startup inside `compileFeatureRoutes`).
- **Fix**: Change the dependent provider to `scope: "request"`, or resolve `"request"`-scoped services inside per-request handlers via `RequestScopeContainer`.

### `FeatureVisibilityError` (`ROVIX_FEATURE_VISIBILITY_ERROR`)

- **Symptom**: One feature consumes a token owned by another feature without exporting/importing it.
- **Fix**: Add the token to the owning feature's `exports: [...]` array AND list the owning feature inside the consumer's `dependencies: [...]` (or mark the owner `global: true`).

### `ProviderOverrideError` (`ROVIX_DI_OVERRIDE_FORBIDDEN`)

- **Symptom**: Attempted to override a provider marked `final: true`.
- **Fix**: Remove `final: true` from replaceable test bindings.

---

## 2. Lifecycle & HTTP Server Errors (`@rovixjs-internal/core`, `@rovixjs-internal/node`)

### `LifecycleStateError` (`ROVIX_CORE_INVALID_LIFECYCLE_STATE`)

- **Cause 1**: Calling `app.get()`, `app.post()`, or `app.use()` after `app.initialize()` / `app.listen()`.
- **Cause 2**: Calling `app.initialize()` or `app.listen()` again after `"stopped"`.
- **Fix**: Register routes and middleware before calling `app.listen()`, and construct a fresh `createApplication(...)` instance between isolated tests.

### `HttpServerStartupError` / `EADDRINUSE`

- **Symptom**: `await app.listen(port)` fails because another process holds the port.
- **Fix**: Stop the conflicting process, adjust `PORT`, or pass `port: 0` in test suites so the OS picks a free ephemeral port.

### Why `app.start()` and `"running"` State Do Not Exist

- RovixJS Core has **no** `app.start()` method and **no** `"running"` state. Call `await app.listen(port, host)` (or `await app.initialize()`) and verify `app.state === "ready" && app.server.state === "listening"`.

### Routes Ignored When Passing `options.handler`

- **Symptom**: `app.get()`, `app.use()`, `options.bodyParser`, `options.observability`, or `features[].routes` never run.
- **Fix**: Omit `options.handler` on `createNodeHttpApplication` whenever you want the built-in router and feature routes to run. Passing a custom `options.handler` intentionally bypasses `compileAppRouter()`.

---

## 3. Feature Contexts, Controllers & Routing Quirks

### `TypeError` Calling `ctx.readJson()` Inside Functional `feature.context` Routes

- **Symptom**: Calling `ctx.readJson()`, `ctx.getQuery()`, `ctx.state`, `ctx.logger`, or `ctx.container` throws a `TypeError` inside a functional handler under `defineFeature({ context, routes })`.
- **Cause**: `compileFeatureRoutes` wraps incoming `RouteContext` in `Object.create(base)` to attach `ctx.context`, which breaks JS private ES field access (`#body`, `#query`, `#state`, `#extra`).
- **Fix**: Inside functional `feature.context` handlers, read JSON via `readJsonBody(ctx.request)` (imported from `@rovixjs-internal/node` or `@rovixjs-internal/http`), or switch the route group to a class controller / `app.post(...)`.

### Controller Dependencies `undefined` When Mounted Under `app.group()`

- **Symptom**: Controller action runs with missing injected service (`this.service === undefined`) when registered inside `app.group("/api", (g) => g.controller(...))`.
- **Fix**: Register DI controllers in `providers` and mount at top level via `app.controller(controllerDef, { prefix: "/api" })` or inside `defineFeature({ routes: { controller, ... } })`, because `group.controller()` does not forward `application.container`.

### Callback `feature.routes` Functions Not Registered

- **Symptom**: Passing `routes: (r) => { r.get(...) }` inside `defineFeature(...)` mounts zero routes.
- **Fix**: `compileFeatureRoutes` compiles declarative `FeatureRoutesMap` objects (`{ prefix?, controller?, routes: { "METHOD /path": ... } }`) and skips callback functions. Pass builder callbacks to `createApplication({ routes })` or `app.controller(...)`.

### `RouteDefinitionError`: Catch-All Parameter Missing Name

- **Symptom**: Registering `/static/*` fails startup.
- **Fix**: Name catch-all wildcards explicitly, e.g., `/static/*filepath`.

---

## 4. Strict TypeScript Diagnostics & Fixes

| Diagnostic / Symptom | Root Cause | Solution |
| :--- | :--- | :--- |
| `TS2322` assigning `ProviderDefinition<T>` into `providers` array | `ProviderLifecycle<T>.dispose` makes `ProviderDefinition<T>` contravariant under `strictFunctionTypes` | Use `defineProvider<unknown>({ ... })` or append `as ProviderDefinition`. |
| `TS2345` passing typed class constructor to `defineController` | Router expects `new (...args: readonly unknown[]) => unknown` | Narrow with `MyController as unknown as ClassConstructor`. |
| `TS2322` assigning `observability(manager)` under `exactOptionalPropertyTypes` | Default `TContext` omits `| undefined` on optional route fields | Type parameterize `observability<{ readonly request: HttpRequest }>(manager)`. |
| Parameter property error under `erasableSyntaxOnly` | `constructor(private readonly x: T)` requires TS emit transform | Declare explicit `private readonly x: T;` field and assign in constructor body. |
| `Cannot import HttpRequest from @rovixjs-internal/router` | `@rovixjs-internal/router` does not re-export `HttpRequest` | Import `HttpRequest` from `@rovixjs-internal/http` or `NodeHttpRequest` from `@rovixjs-internal/node`. |

---

## 5. CLI & Local Package Installation

- **`create-rovixjs` rejects `--template`, `--db`, `--pm`**: Use `--starter`, `--database`, `--dialect`, and `--package-manager`. See [Installation & Setup](../getting-started/INSTALLATION.md).
- **`npm install @rovixjs/core` returns 404**: Packages are currently private at `0.0.0` under `@rovixjs-internal/*`. See [Package Identity & Status](../getting-started/PACKAGE_IDENTITY.md).
- **`rovix doctor --strict` fails**: `rovix doctor` only supports `--cwd` and `--json` (there is no `--strict` flag).
