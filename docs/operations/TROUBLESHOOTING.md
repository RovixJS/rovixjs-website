# Troubleshooting Guide

**Audience:** Backend Developers  
**Level:** Beginner to Intermediate  
**Related Guides:** [Core Concepts](../core-concepts/DEPENDENCY_INJECTION.md), [Application Lifecycle](../core-concepts/APPLICATION_LIFECYCLE.md), [CLI & Generators](../cli/CLI_AND_GENERATORS.md)

---

## 1. Dependency Injection & Feature Graph Errors (`@rovixjs/core`)

### `ProviderCycleError` (`ROVIX_CORE_PROVIDER_CYCLE`)
- **Symptom:** Startup aborts inside `app.initialize()` with `ProviderCycleError` listing a cycle path (`TokenA -> TokenB -> TokenA`).
- **Fix:** Break circular constructor dependencies by extracting shared logic into a third service or introducing a lazy/event abstraction.

### `ProviderMetadataError` (`ROVIX_DI_METADATA_MISSING`)
- **Symptom:** Class takes constructor arguments without `static readonly inject` or explicit `inject: [...]` in `defineProvider`.
- **Fix:** Add `static readonly inject = [DEP_TOKEN] as const;` to the class or register it via `defineProvider({ provide, useClass, inject: [DEP_TOKEN] })`.

### `ProviderScopeError` (`ROVIX_DI_SCOPE_VIOLATION`)
- **Symptom:** A `"singleton"` provider depends on a `"request"`-scoped provider.
- **Fix:** Either mark the consumer provider `scope: "request"`, or resolve request-scoped dependencies inside request handlers via `RequestScopeContainer`.

### `FeatureVisibilityError` (`ROVIX_FEATURE_VISIBILITY_ERROR`)
- **Symptom:** One feature injects a token owned by another feature without permission.
- **Fix:** Add the token to the owning feature's `exports: [...]` array AND list the owning feature inside the consumer feature's `dependencies: [...]` (or mark the owning feature `global: true`).

### `ProviderOverrideError` (`ROVIX_DI_OVERRIDE_FORBIDDEN`)
- **Symptom:** Attempted to replace or disable a provider marked `final: true`.
- **Fix:** Remove `final: true` from non-protected providers or avoid overriding final framework guards.

---

## 2. Lifecycle & HTTP Server Errors (`@rovixjs/core`, `@rovixjs/node`)

### `LifecycleStateError` (`ROVIX_CORE_INVALID_LIFECYCLE_STATE`)
- **Cause 1:** Calling `app.get()`, `app.post()`, or `app.use()` after `app.initialize()` / `app.listen()`.
- **Cause 2:** Calling `app.initialize()` or `app.listen()` after the app has reached `"stopped"`.
- **Fix:** Register all routes, middleware, and features before calling `app.listen()` / `app.initialize()`, and create a new app instance between isolated test suites instead of restarting a stopped instance.

### `HttpServerStartupError` / `EADDRINUSE`
- **Symptom:** `await app.listen(port)` fails because another process already occupies the port.
- **Fix:** Stop the conflicting process, configure a distinct `PORT`, or pass `port: 0` in tests so the OS allocates a free ephemeral port.

### Confused About Missing `app.start()` or `"running"` State
- RovixJS Core has **no** `app.start()` method and **no** `"running"` state. Call `await app.listen(port, host)` (or `await app.initialize()`) and check `app.state === "ready" && app.server.state === "listening"`.

---

## 3. Routing, Body Parsing & Validation Errors

### `RouteDefinitionError`: Catch-All Parameter Error
- **Symptom:** Registering `/static/*` throws `RouteDefinitionError`.
- **Fix:** Catch-all routes must name their parameter, e.g. `/static/*filepath`.

### Handler `(req, ctx)` Parameter Type Error
- **Symptom:** `req.json is not a function` or `ctx` is `undefined`.
- **Fix:** Route handlers receive **one** argument `(ctx) => HttpResponse`. Access the incoming request via `ctx.request` and parse JSON via `await ctx.readJson()`.

### `PayloadTooLargeError` (`413`) or `ValidationError` (`400`)
- Increase per-route or global limits carefully (`bodyParser: { limit: ... }` or `ctx.readJson({ maxBytes })`).
- Read validated input with `getValidatedData(ctx)` after attaching `createValidationMiddleware({ body, query, params, headers })` (there is no `validateBody` or `ctx.validatedBody`).

---

## 4. CLI & Local Package Installation

- **`create-rovixjs` rejects `--template`, `--db`, `--pm`**: Use `--starter`, `--database`, `--dialect`, and `--package-manager`. See [Installation & Setup](../getting-started/INSTALLATION.md).
- **`npm install @rovixjs/core` returns 404**: Packages are currently private at `0.0.0` (`@rovixjs-internal/*`). See [Package Identity & Status](../getting-started/PACKAGE_IDENTITY.md).
