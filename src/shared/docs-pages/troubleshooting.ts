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
      "id": "1-dependency-injection-&-feature-graph-errors-@rovixjs-internalcore",
      "text": "1. Dependency Injection & Feature Graph Errors (`@rovixjs-internal/core`)",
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
      "id": "2-lifecycle-&-http-server-errors-@rovixjs-internalcore-@rovixjs-internalnode",
      "text": "2. Lifecycle & HTTP Server Errors (`@rovixjs-internal/core`, `@rovixjs-internal/node`)",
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
      "id": "why-appstart-and-running-state-do-not-exist",
      "text": "Why `app.start()` and `\"running\"` State Do Not Exist",
      "level": 3
    },
    {
      "id": "routes-ignored-when-passing-optionshandler",
      "text": "Routes Ignored When Passing `options.handler`",
      "level": 3
    },
    {
      "id": "3-feature-contexts-controllers-&-routing-quirks",
      "text": "3. Feature Contexts, Controllers & Routing Quirks",
      "level": 2
    },
    {
      "id": "typeerror-calling-ctxreadjson-inside-functional-featurecontext-routes",
      "text": "`TypeError` Calling `ctx.readJson()` Inside Functional `feature.context` Routes",
      "level": 3
    },
    {
      "id": "controller-dependencies-undefined-when-mounted-under-appgroup",
      "text": "Controller Dependencies `undefined` When Mounted Under `app.group()`",
      "level": 3
    },
    {
      "id": "callback-featureroutes-functions-not-registered",
      "text": "Callback `feature.routes` Functions Not Registered",
      "level": 3
    },
    {
      "id": "routedefinitionerror-catch-all-parameter-missing-name",
      "text": "`RouteDefinitionError`: Catch-All Parameter Missing Name",
      "level": 3
    },
    {
      "id": "4-strict-typescript-diagnostics-&-fixes",
      "text": "4. Strict TypeScript Diagnostics & Fixes",
      "level": 2
    },
    {
      "id": "5-cli-&-local-package-installation",
      "text": "5. CLI & Local Package Installation",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. Dependency Injection & Feature Graph Errors (`@rovixjs-internal/core`)"
    },
    {
      "title": "`ProviderCycleError` (`ROVIX_CORE_PROVIDER_CYCLE`)",
      "headingLevel": 3,
      "list": [
        "**Symptom**: Startup aborts inside `app.initialize()` listing a dependency loop (`TokenA -> TokenB -> TokenA`).",
        "**Fix**: Break circular constructor dependencies by extracting shared collaboration logic into a third service."
      ]
    },
    {
      "title": "`ProviderMetadataError` (`ROVIX_DI_METADATA_MISSING`)",
      "headingLevel": 3,
      "list": [
        "**Symptom**: Class takes constructor arguments without `static readonly inject` or explicit `inject: [...]` in `defineProvider`.",
        "**Fix**: Add `static readonly inject = [DEP_TOKEN] as const;` to the class or pass `inject: [DEP_TOKEN]` inside `defineProvider`."
      ]
    },
    {
      "title": "`ProviderScopeError` (`ROVIX_DI_SCOPE_VIOLATION`)",
      "headingLevel": 3,
      "list": [
        "**Symptom**: Either a `\"singleton\"` provider depends on a `\"request\"`-scoped provider, **or** `feature.context(container)` resolves a `\"request\"`-scoped token (because `feature.context` runs once at startup inside `compileFeatureRoutes`).",
        "**Fix**: Change the dependent provider to `scope: \"request\"`, or resolve `\"request\"`-scoped services inside per-request handlers via `RequestScopeContainer`."
      ]
    },
    {
      "title": "`FeatureVisibilityError` (`ROVIX_FEATURE_VISIBILITY_ERROR`)",
      "headingLevel": 3,
      "list": [
        "**Symptom**: One feature consumes a token owned by another feature without exporting/importing it.",
        "**Fix**: Add the token to the owning feature's `exports: [...]` array AND list the owning feature inside the consumer's `dependencies: [...]` (or mark the owner `global: true`)."
      ]
    },
    {
      "title": "`ProviderOverrideError` (`ROVIX_DI_OVERRIDE_FORBIDDEN`)",
      "headingLevel": 3,
      "list": [
        "**Symptom**: Attempted to override a provider marked `final: true`.",
        "**Fix**: Remove `final: true` from replaceable test bindings."
      ]
    },
    {
      "title": "2. Lifecycle & HTTP Server Errors (`@rovixjs-internal/core`, `@rovixjs-internal/node`)"
    },
    {
      "title": "`LifecycleStateError` (`ROVIX_CORE_INVALID_LIFECYCLE_STATE`)",
      "headingLevel": 3,
      "list": [
        "**Cause 1**: Calling `app.get()`, `app.post()`, or `app.use()` after `app.initialize()` / `app.listen()`.",
        "**Cause 2**: Calling `app.initialize()` or `app.listen()` again after `\"stopped\"`.",
        "**Fix**: Register routes and middleware before calling `app.listen()`, and construct a fresh `createApplication(...)` instance between isolated tests."
      ]
    },
    {
      "title": "`HttpServerStartupError` / `EADDRINUSE`",
      "headingLevel": 3,
      "list": [
        "**Symptom**: `await app.listen(port)` fails because another process holds the port.",
        "**Fix**: Stop the conflicting process, adjust `PORT`, or pass `port: 0` in test suites so the OS picks a free ephemeral port."
      ]
    },
    {
      "title": "Why `app.start()` and `\"running\"` State Do Not Exist",
      "headingLevel": 3,
      "list": [
        "RovixJS Core has **no** `app.start()` method and **no** `\"running\"` state. Call `await app.listen(port, host)` (or `await app.initialize()`) and verify `app.state === \"ready\" && app.server.state === \"listening\"`."
      ]
    },
    {
      "title": "Routes Ignored When Passing `options.handler`",
      "headingLevel": 3,
      "list": [
        "**Symptom**: `app.get()`, `app.use()`, `options.bodyParser`, `options.observability`, or `features[].routes` never run.",
        "**Fix**: Omit `options.handler` on `createNodeHttpApplication` whenever you want the built-in router and feature routes to run. Passing a custom `options.handler` intentionally bypasses `compileAppRouter()`."
      ]
    },
    {
      "title": "3. Feature Contexts, Controllers & Routing Quirks"
    },
    {
      "title": "`TypeError` Calling `ctx.readJson()` Inside Functional `feature.context` Routes",
      "headingLevel": 3,
      "list": [
        "**Symptom**: Calling `ctx.readJson()`, `ctx.getQuery()`, `ctx.state`, `ctx.logger`, or `ctx.container` throws a `TypeError` inside a functional handler under `defineFeature({ context, routes })`.",
        "**Cause**: `compileFeatureRoutes` wraps incoming `RouteContext` in `Object.create(base)` to attach `ctx.context`, which breaks JS private ES field access (`#body`, `#query`, `#state`, `#extra`).",
        "**Fix**: Inside functional `feature.context` handlers, read JSON via `readJsonBody(ctx.request)` (imported from `@rovixjs-internal/node` or `@rovixjs-internal/http`), or switch the route group to a class controller / `app.post(...)`."
      ]
    },
    {
      "title": "Controller Dependencies `undefined` When Mounted Under `app.group()`",
      "headingLevel": 3,
      "list": [
        "**Symptom**: Controller action runs with missing injected service (`this.service === undefined`) when registered inside `app.group(\"/api\", (g) => g.controller(...))`.",
        "**Fix**: Register DI controllers in `providers` and mount at top level via `app.controller(controllerDef, { prefix: \"/api\" })` or inside `defineFeature({ routes: { controller, ... } })`, because `group.controller()` does not forward `application.container`."
      ]
    },
    {
      "title": "Callback `feature.routes` Functions Not Registered",
      "headingLevel": 3,
      "list": [
        "**Symptom**: Passing `routes: (r) => { r.get(...) }` inside `defineFeature(...)` mounts zero routes.",
        "**Fix**: `compileFeatureRoutes` compiles declarative `FeatureRoutesMap` objects (`{ prefix?, controller?, routes: { \"METHOD /path\": ... } }`) and skips callback functions. Pass builder callbacks to `createApplication({ routes })` or `app.controller(...)`."
      ]
    },
    {
      "title": "`RouteDefinitionError`: Catch-All Parameter Missing Name",
      "headingLevel": 3,
      "list": [
        "**Symptom**: Registering `/static/*` fails startup.",
        "**Fix**: Name catch-all wildcards explicitly, e.g., `/static/*filepath`."
      ]
    },
    {
      "title": "4. Strict TypeScript Diagnostics & Fixes",
      "table": {
        "headers": [
          "Diagnostic / Symptom",
          "Root Cause",
          "Solution"
        ],
        "rows": [
          [
            "`TS2322` assigning `ProviderDefinition<T>` into `providers` array",
            "`ProviderLifecycle<T>.dispose` makes `ProviderDefinition<T>` contravariant under `strictFunctionTypes`",
            "Use `defineProvider<unknown>({ ... })` or append `as ProviderDefinition`."
          ],
          [
            "`TS2345` passing typed class constructor to `defineController`",
            "Router expects `new (...args: readonly unknown[]) => unknown`",
            "Narrow with `MyController as unknown as ClassConstructor`."
          ],
          [
            "`TS2322` assigning `observability(manager)` under `exactOptionalPropertyTypes`",
            "Default `TContext` omits `",
            "undefined` on optional route fields",
            "Type parameterize `observability<{ readonly request: HttpRequest }>(manager)`."
          ],
          [
            "Parameter property error under `erasableSyntaxOnly`",
            "`constructor(private readonly x: T)` requires TS emit transform",
            "Declare explicit `private readonly x: T;` field and assign in constructor body."
          ],
          [
            "`Cannot import HttpRequest from @rovixjs-internal/router`",
            "`@rovixjs-internal/router` does not re-export `HttpRequest`",
            "Import `HttpRequest` from `@rovixjs-internal/http` or `NodeHttpRequest` from `@rovixjs-internal/node`."
          ]
        ]
      }
    },
    {
      "title": "5. CLI & Local Package Installation",
      "list": [
        "**`create-rovixjs` rejects `--template`, `--db`, `--pm`**: Use `--starter`, `--database`, `--dialect`, and `--package-manager`. See [Installation & Setup](/docs/installation).",
        "**`npm install @rovixjs/core` returns 404**: Packages are currently private at `0.0.0` under `@rovixjs-internal/*`. See [Package Identity & Status](/docs/package-identity).",
        "**`rovix doctor --strict` fails**: `rovix doctor` only supports `--cwd` and `--json` (there is no `--strict` flag)."
      ]
    }
  ]
};

export default doc;
