// AUTO-GENERATED from docs/operations/TROUBLESHOOTING.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "troubleshooting",
  "title": "Troubleshooting Guide",
  "section": "Operations",
  "description": "Diagnose real RovixJS Core DI, lifecycle, routing, body parsing, validation, and private-package CLI issues quickly.",
  "keywords": [
    "troubleshooting",
    "errors",
    "ProviderCycleError",
    "LifecycleStateError",
    "EADDRINUSE"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-dependency-injection-&-feature-graph-errors-@rovixjscore",
      "text": "1. Dependency Injection & Feature Graph Errors (`@rovixjs/core`)",
      "level": 2
    },
    {
      "id": "providercycleerror-rovixcoreprovidercycle",
      "text": "`ProviderCycleError` (`ROVIX_CORE_PROVIDER_CYCLE`)",
      "level": 3
    },
    {
      "id": "providermetadataerror-rovixdimetadatamissing",
      "text": "`ProviderMetadataError` (`ROVIX_DI_METADATA_MISSING`)",
      "level": 3
    },
    {
      "id": "providerscopeerror-rovixdiscopeviolation",
      "text": "`ProviderScopeError` (`ROVIX_DI_SCOPE_VIOLATION`)",
      "level": 3
    },
    {
      "id": "featurevisibilityerror-rovixfeaturevisibilityerror",
      "text": "`FeatureVisibilityError` (`ROVIX_FEATURE_VISIBILITY_ERROR`)",
      "level": 3
    },
    {
      "id": "provideroverrideerror-rovixdioverrideforbidden",
      "text": "`ProviderOverrideError` (`ROVIX_DI_OVERRIDE_FORBIDDEN`)",
      "level": 3
    },
    {
      "id": "2-lifecycle-&-http-server-errors-@rovixjscore-@rovixjsnode",
      "text": "2. Lifecycle & HTTP Server Errors (`@rovixjs/core`, `@rovixjs/node`)",
      "level": 2
    },
    {
      "id": "lifecyclestateerror-rovixcoreinvalidlifecyclestate",
      "text": "`LifecycleStateError` (`ROVIX_CORE_INVALID_LIFECYCLE_STATE`)",
      "level": 3
    },
    {
      "id": "httpserverstartuperror-eaddrinuse",
      "text": "`HttpServerStartupError` / `EADDRINUSE`",
      "level": 3
    },
    {
      "id": "confused-about-missing-appstart-or-running-state",
      "text": "Confused About Missing `app.start()` or `\"running\"` State",
      "level": 3
    },
    {
      "id": "3-routing-body-parsing-&-validation-errors",
      "text": "3. Routing, Body Parsing & Validation Errors",
      "level": 2
    },
    {
      "id": "routedefinitionerror-catch-all-parameter-error",
      "text": "`RouteDefinitionError`: Catch-All Parameter Error",
      "level": 3
    },
    {
      "id": "handler-req-ctx-parameter-type-error",
      "text": "Handler `(req, ctx)` Parameter Type Error",
      "level": 3
    },
    {
      "id": "payloadtoolargeerror-413-or-validationerror-400",
      "text": "`PayloadTooLargeError` (`413`) or `ValidationError` (`400`)",
      "level": 3
    },
    {
      "id": "4-cli-&-local-package-installation",
      "text": "4. CLI & Local Package Installation",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. Dependency Injection & Feature Graph Errors (`@rovixjs/core`)"
    },
    {
      "title": "`ProviderCycleError` (`ROVIX_CORE_PROVIDER_CYCLE`)",
      "list": [
        "**Symptom:** Startup aborts inside `app.initialize()` with `ProviderCycleError` listing a cycle path (`TokenA -> TokenB -> TokenA`).",
        "**Fix:** Break circular constructor dependencies by extracting shared logic into a third service or introducing a lazy/event abstraction."
      ]
    },
    {
      "title": "`ProviderMetadataError` (`ROVIX_DI_METADATA_MISSING`)",
      "list": [
        "**Symptom:** Class takes constructor arguments without `static readonly inject` or explicit `inject: [...]` in `defineProvider`.",
        "**Fix:** Add `static readonly inject = [DEP_TOKEN] as const;` to the class or register it via `defineProvider({ provide, useClass, inject: [DEP_TOKEN] })`."
      ]
    },
    {
      "title": "`ProviderScopeError` (`ROVIX_DI_SCOPE_VIOLATION`)",
      "list": [
        "**Symptom:** A `\"singleton\"` provider depends on a `\"request\"`-scoped provider.",
        "**Fix:** Either mark the consumer provider `scope: \"request\"`, or resolve request-scoped dependencies inside request handlers via `RequestScopeContainer`."
      ]
    },
    {
      "title": "`FeatureVisibilityError` (`ROVIX_FEATURE_VISIBILITY_ERROR`)",
      "list": [
        "**Symptom:** One feature injects a token owned by another feature without permission.",
        "**Fix:** Add the token to the owning feature's `exports: [...]` array AND list the owning feature inside the consumer feature's `dependencies: [...]` (or mark the owning feature `global: true`)."
      ]
    },
    {
      "title": "`ProviderOverrideError` (`ROVIX_DI_OVERRIDE_FORBIDDEN`)",
      "list": [
        "**Symptom:** Attempted to replace or disable a provider marked `final: true`.",
        "**Fix:** Remove `final: true` from non-protected providers or avoid overriding final framework guards."
      ]
    },
    {
      "title": "2. Lifecycle & HTTP Server Errors (`@rovixjs/core`, `@rovixjs/node`)"
    },
    {
      "title": "`LifecycleStateError` (`ROVIX_CORE_INVALID_LIFECYCLE_STATE`)",
      "list": [
        "**Cause 1:** Calling `app.get()`, `app.post()`, or `app.use()` after `app.initialize()` / `app.listen()`.",
        "**Cause 2:** Calling `app.initialize()` or `app.listen()` after the app has reached `\"stopped\"`.",
        "**Fix:** Register all routes, middleware, and features before calling `app.listen()` / `app.initialize()`, and create a new app instance between isolated test suites instead of restarting a stopped instance."
      ]
    },
    {
      "title": "`HttpServerStartupError` / `EADDRINUSE`",
      "list": [
        "**Symptom:** `await app.listen(port)` fails because another process already occupies the port.",
        "**Fix:** Stop the conflicting process, configure a distinct `PORT`, or pass `port: 0` in tests so the OS allocates a free ephemeral port."
      ]
    },
    {
      "title": "Confused About Missing `app.start()` or `\"running\"` State",
      "list": [
        "RovixJS Core has **no** `app.start()` method and **no** `\"running\"` state. Call `await app.listen(port, host)` (or `await app.initialize()`) and check `app.state === \"ready\" && app.server.state === \"listening\"`."
      ]
    },
    {
      "title": "3. Routing, Body Parsing & Validation Errors"
    },
    {
      "title": "`RouteDefinitionError`: Catch-All Parameter Error",
      "list": [
        "**Symptom:** Registering `/static/*` throws `RouteDefinitionError`.",
        "**Fix:** Catch-all routes must name their parameter, e.g. `/static/*filepath`."
      ]
    },
    {
      "title": "Handler `(req, ctx)` Parameter Type Error",
      "list": [
        "**Symptom:** `req.json is not a function` or `ctx` is `undefined`.",
        "**Fix:** Route handlers receive **one** argument `(ctx) => HttpResponse`. Access the incoming request via `ctx.request` and parse JSON via `await ctx.readJson()`."
      ]
    },
    {
      "title": "`PayloadTooLargeError` (`413`) or `ValidationError` (`400`)",
      "list": [
        "Increase per-route or global limits carefully (`bodyParser: { limit: ... }` or `ctx.readJson({ maxBytes })`).",
        "Read validated input with `getValidatedData(ctx)` after attaching `createValidationMiddleware({ body, query, params, headers })` (there is no `validateBody` or `ctx.validatedBody`)."
      ]
    },
    {
      "title": "4. CLI & Local Package Installation",
      "list": [
        "**`create-rovixjs` rejects `--template`, `--db`, `--pm`**: Use `--starter`, `--database`, `--dialect`, and `--package-manager`. See [Installation & Setup](/docs/installation).",
        "**`npm install @rovixjs/core` returns 404**: Packages are currently private at `0.0.0` (`@rovixjs-internal/*`). See [Package Identity & Status](/docs/package-identity)."
      ]
    }
  ]
};

export default doc;
