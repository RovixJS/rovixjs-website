// AUTO-GENERATED from docs/core-concepts/DEPENDENCY_INJECTION.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "core-concepts",
  "title": "Core Concepts",
  "section": "Core Concepts",
  "description": "Zero-decorator constructor DI, branded tokens, unified defineProvider(), singleton/request/transient scopes, feature boundaries, and core error codes.",
  "keywords": [
    "dependency injection",
    "di",
    "tokens",
    "defineProvider",
    "defineFeature",
    "scopes"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-learn-why-dependency-injection-without-decorators-exists",
      "text": "1. Learn: Why Dependency Injection Without Decorators Exists",
      "level": 2
    },
    {
      "id": "2-understand-parity-tokens-scopes-&-encapsulation",
      "text": "2. Understand: Parity, Tokens, Scopes & Encapsulation",
      "level": 2
    },
    {
      "id": "functional-&-class-parity",
      "text": "Functional & Class Parity",
      "level": 3
    },
    {
      "id": "branded-tokens-&-class-tokens-providertokent",
      "text": "Branded Tokens & Class Tokens (`ProviderToken<T>`)",
      "level": 3
    },
    {
      "id": "provider-scopes",
      "text": "Provider Scopes",
      "level": 3
    },
    {
      "id": "feature-encapsulation-boundaries",
      "text": "Feature Encapsulation Boundaries",
      "level": 3
    },
    {
      "id": "3-quick-start-complete-feature-+-functional-route-slice",
      "text": "3. Quick Start: Complete Feature + Functional Route Slice",
      "level": 2
    },
    {
      "id": "4-explore-api-core-di-&-feature-primitives",
      "text": "4. Explore API: Core DI & Feature Primitives",
      "level": 2
    },
    {
      "id": "createtoken-@rovixjs-internalcore",
      "text": "`createToken` (`@rovixjs-internal/core`)",
      "level": 3
    },
    {
      "id": "defineprovider-@rovixjs-internalcore",
      "text": "`defineProvider` (`@rovixjs-internal/core`)",
      "level": 3
    },
    {
      "id": "definefeature-@rovixjs-internalcore",
      "text": "`defineFeature` (`@rovixjs-internal/core`)",
      "level": 3
    },
    {
      "id": "compilefeatureroutes-@rovixjs-internalcore",
      "text": "`compileFeatureRoutes` (`@rovixjs-internal/core`)",
      "level": 3
    },
    {
      "id": "5-class-and-container-contracts",
      "text": "5. Class and Container Contracts",
      "level": 2
    },
    {
      "id": "independent-class-di-example",
      "text": "Independent Class DI Example",
      "level": 3
    },
    {
      "id": "6-practical-examples",
      "text": "6. Practical Examples",
      "level": 2
    },
    {
      "id": "example-1-cross-feature-exports-and-encapsulation",
      "text": "Example 1: Cross-Feature Exports and Encapsulation",
      "level": 3
    },
    {
      "id": "example-2-replacing-providers-with-overrides-in-tests",
      "text": "Example 2: Replacing Providers with `overrides` in Tests",
      "level": 3
    },
    {
      "id": "7-practice-progressive-exercises",
      "text": "7. Practice: Progressive Exercises",
      "level": 2
    },
    {
      "id": "exercise-1-beginner-per-request-counter-request-scope",
      "text": "Exercise 1 (Beginner): Per-Request Counter (`\"request\"` Scope)",
      "level": 3
    },
    {
      "id": "exercise-2-intermediate-feature-boundary-protection",
      "text": "Exercise 2 (Intermediate): Feature Boundary Protection",
      "level": 3
    },
    {
      "id": "8-build-notification-and-billing-feature-suite-mini-project",
      "text": "8. Build: Notification and Billing Feature Suite Mini-Project",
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
      "id": "9-real-core-di-&-feature-error-reference",
      "text": "9. Real Core DI & Feature Error Reference",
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
      "title": "1. Learn: Why Dependency Injection Without Decorators Exists",
      "text": "**RovixJS** solves modularity and testability without decorator magic (`@Injectable`, `@Module`) or runtime reflection (`reflect-metadata`). Instead, dependencies are declared explicitly using typed tokens (`createToken`), provider definitions (`defineProvider`), constructor injection metadata (`static readonly inject`), and encapsulated features (`defineFeature`)."
    },
    {
      "text": "At application startup — never during request handling — RovixJS builds the entire dependency graph, detects cycles, catches singleton-depending-on-request scope bugs, verifies feature export visibility, and compiles all feature routes (`ADR-029`)."
    },
    {
      "text": "Key benefits:",
      "list": [
        "**Zero compiler transforms or global reflection polyfills**: Classes remain plain ESM TypeScript (`erasableSyntaxOnly` safe).",
        "**Fail-fast graph compilation**: Missing providers, cycles, and visibility leaks throw structured errors before TCP ports open.",
        "**True instance isolation**: Each application owns an isolated `ApplicationContainer` (`app.container`), enabling parallel test suites with zero shared globals."
      ]
    },
    {
      "title": "2. Understand: Parity, Tokens, Scopes & Encapsulation"
    },
    {
      "title": "Functional & Class Parity",
      "headingLevel": 3,
      "text": "Both styles compile to the exact same internal graph and execute with equal runtime guarantees:",
      "list": [
        "**Class constructor DI**: Declare `static readonly inject = [TOKEN_A, TOKEN_B] as const;` on a service or controller class, and receive resolved dependencies as constructor arguments.",
        "**Factory / Functional providers**: Use `defineProvider({ provide, inject, factory })` and read dependencies cleanly inside `defineFeature({ context, routes })`."
      ]
    },
    {
      "title": "Branded Tokens & Class Tokens (`ProviderToken<T>`)",
      "headingLevel": 3,
      "text": "Every provider is keyed by a `ProviderToken<T>`:",
      "list": [
        "**Branded `Token<T>`**: `const CLOCK_TOKEN = createToken<Clock>(\"Clock\")` — unique by symbol/object identity even if two tokens share the same description string. Helpers `isToken()` and `tokenName()` inspect tokens cleanly.",
        "**Class constructor**: Any plain class `MailerService` can act directly as its own `ProviderToken<MailerService>`."
      ],
      "listOrdered": true
    },
    {
      "title": "Provider Scopes",
      "headingLevel": 3,
      "table": {
        "headers": [
          "Scope",
          "Lifetime & Container Caching",
          "Can Depend On"
        ],
        "rows": [
          [
            "**`\"singleton\"`** *(default)*",
            "Created once per `app.initialize()`, cached on `ApplicationContainer`, disposed at shutdown",
            "`singleton`, `transient` (never `request`)"
          ],
          [
            "**`\"transient\"`**",
            "Created fresh on every `.get(token)` call",
            "`singleton`, `transient`, `request`"
          ],
          [
            "**`\"request\"`**",
            "Created once per `RequestScopeContainer` (`container.createRequestScope()`), disposed when request ends",
            "`singleton`, `transient`, `request`"
          ]
        ]
      }
    },
    {
      "text": "If a `\"singleton\"` attempts to inject a `\"request\"`-scoped provider, RovixJS rejects startup with `ProviderScopeError` (`ROVIX_DI_SCOPE_VIOLATION`)."
    },
    {
      "title": "Feature Encapsulation Boundaries",
      "headingLevel": 3,
      "text": "Providers declared inside a `defineFeature(...)` module are **private to that feature** unless:",
      "list": [
        "Listed in the feature's `exports: [...]` array **and** imported via `dependencies: [peerFeature]` by the consumer feature, **or**",
        "The exporting feature sets `global: true`."
      ],
      "listOrdered": true
    },
    {
      "title": "3. Quick Start: Complete Feature + Functional Route Slice",
      "text": "**File:** `src/di-quickstart.ts`",
      "code": {
        "id": "core-concepts-code-1",
        "language": "typescript",
        "filename": "src/di-quickstart.ts",
        "content": "import {\n  createToken,\n  defineFeature,\n  defineProvider,\n  type FeatureHandlerContext,\n  type ProviderDefinition,\n} from \"@rovixjs-internal/core\";\nimport { createApplication, type NodeHttpRequest, type RouteContext } from \"@rovixjs-internal/node\";\n\ninterface Clock {\n  nowIso(): string;\n}\n\nconst CLOCK_TOKEN = createToken<Clock>(\"Clock\");\n\nclass GreetingService {\n  static readonly inject = [CLOCK_TOKEN] as const;\n  private readonly clock: Clock;\n\n  constructor(clock: Clock) {\n    this.clock = clock;\n  }\n\n  greet(name: string) {\n    return { message: `Hello, ${name}!`, at: this.clock.nowIso() };\n  }\n}\n\nconst GREETING_SERVICE_TOKEN = createToken<GreetingService>(\"GreetingService\");\n\ninterface GreetingContext {\n  readonly greetings: GreetingService;\n}\n\nconst greetingFeature = defineFeature<GreetingContext>({\n  name: \"greeting\",\n  providers: [\n    defineProvider({\n      provide: CLOCK_TOKEN,\n      useValue: { nowIso: () => new Date().toISOString() },\n    }) as ProviderDefinition,\n    defineProvider({\n      provide: GREETING_SERVICE_TOKEN,\n      useClass: GreetingService,\n      inject: [CLOCK_TOKEN],\n    }) as ProviderDefinition,\n  ],\n  context: (container) => ({\n    greetings: container.get(GREETING_SERVICE_TOKEN),\n  }),\n  routes: {\n    prefix: \"/api\",\n    routes: {\n      \"GET /hello/:name\": (\n        ctx: FeatureHandlerContext<GreetingContext, RouteContext<NodeHttpRequest>>,\n      ) => {\n        const name = ctx.getParam(\"name\") ?? \"world\";\n        return ctx.json(ctx.context.greetings.greet(name));\n      },\n    },\n  },\n});\n\nconst app = createApplication({ features: [greetingFeature], http: { port: 0 } });\nawait app.initialize();\n\nconst response = await app.handle({\n  body: (async function* () {})(),\n  headers: {},\n  method: \"GET\",\n  raw: {} as never,\n  signal: new AbortController().signal,\n  url: \"/api/hello/Rovix\",\n});\n\nconsole.log(response.statusCode, response.body);\nawait app.shutdown();",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "title": "4. Explore API: Core DI & Feature Primitives"
    },
    {
      "title": "`createToken` (`@rovixjs-internal/core`)",
      "headingLevel": 3,
      "text": "Creates a unique, branded DI token carrying TypeScript type `T`. Two `createToken(\"Clock\")` calls produce distinct tokens.",
      "code": {
        "id": "core-concepts-code-2",
        "language": "typescript",
        "filename": "core-concepts-2.ts",
        "content": "export function createToken<T>(description: string): Token<T>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "inline-fragment",
        "verificationNotes": "Partial inline TypeScript fragment without module imports"
      }
    },
    {
      "list": [
        "**Parameters**: `description` (`string`, must be non-empty; throws `TypeError` otherwise).",
        "**Returns**: Frozen `Token<T>` object with unique `symbol` identity and readable description."
      ]
    },
    {
      "title": "`defineProvider` (`@rovixjs-internal/core`)",
      "headingLevel": 3,
      "text": "Unified factory declaring a frozen provider definition (never `defineClassProvider` or separate per-strategy helpers).",
      "code": {
        "id": "core-concepts-code-3",
        "language": "typescript",
        "filename": "core-concepts-3.ts",
        "content": "export function defineProvider<T>(options: DefineProviderOptions<T>): ProviderDefinition<T>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "inline-fragment",
        "verificationNotes": "Partial inline TypeScript fragment without module imports"
      }
    },
    {
      "text": "Four mutually exclusive strategies:",
      "list": [
        "**Value provider**: `{ provide, useValue, final?, initialize?, dispose? }`",
        "**Alias provider**: `{ provide, useExisting, final? }`",
        "**Factory provider**: `{ provide, factory, inject?, scope?, final?, initialize?, dispose? }`",
        "**Class provider**: `{ provide, useClass, inject?, scope?, final?, initialize?, dispose? }`"
      ],
      "listOrdered": true
    },
    {
      "text": "Defaults: `scope` defaults to `\"singleton\"`. Lifecycle hooks `initialize(instance)` and `dispose(instance, signal)` run automatically on startup and shutdown. Setting `final: true` prevents test overrides (`ProviderOverrideError`)."
    },
    {
      "callout": {
        "type": "note",
        "text": "**TypeScript Variance Note**: Because `initialize` and `dispose` accept `instance: T` contravariantly, concrete `ProviderDefinition<MyService>` values do not implicitly widen to `ProviderDefinition<unknown>` when placed in heterogeneous `providers` arrays. Either pass `defineProvider<unknown>({ ... })` or cast concrete definitions with `as ProviderDefinition`."
      }
    },
    {
      "title": "`defineFeature` (`@rovixjs-internal/core`)",
      "headingLevel": 3,
      "text": "Defines a cohesive domain module (`name` string — not `id`) with private providers, explicit dependencies, exported tokens, middleware, and routes.",
      "code": {
        "id": "core-concepts-code-4",
        "language": "typescript",
        "filename": "core-concepts-4.ts",
        "content": "export function defineFeature<TContext = unknown>(\n  definition: FeatureDefinition<TContext>,\n): FeatureDefinition<TContext>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "inline-fragment",
        "verificationNotes": "Partial inline TypeScript fragment without module imports"
      }
    },
    {
      "list": [
        "**Key Properties**:",
        "`name` (`string`, required non-empty)",
        "`dependencies` (`readonly FeatureDefinition[]`): Imported peer features whose `exports` become visible here.",
        "`providers` (`readonly (ClassConstructor | ProviderDefinition)[]`)",
        "`exports` (`readonly ProviderToken[]`): Subset of this feature's tokens exposed to dependents.",
        "`global` (`boolean`): Makes `exports` visible to all features without listing `dependencies`.",
        "`context` (`(container: Container) => TContext`): Builds `ctx.context` **once at startup** during `compileFeatureRoutes` using the application `Container`. Resolving `\"request\"`-scoped tokens inside `feature.context` throws `ProviderScopeError`; resolve `\"singleton\"`/`\"transient\"` services here and resolve `\"request\"`-scoped services per request inside handlers or middleware.",
        "`middleware` (`readonly unknown[]`): Middleware prepended to routes inside this feature.",
        "`routes`: Object route map (`{ prefix?, controller?, routes: { \"GET /path\": handler | { handler, middleware } | \"actionName\" } }`) compiled automatically by `compileFeatureRoutes` at startup. *(Note: callback-form functions on `feature.routes` are skipped by `compileFeatureRoutes`; pass builder callbacks via `createApplication({ routes })` or mount `app.controller(...)` instead.)*",
        "`initialize` / `dispose`: Feature-level lifecycle hooks."
      ],
      "listItems": [
        {
          "text": "**Key Properties**:",
          "children": [
            "`name` (`string`, required non-empty)",
            "`dependencies` (`readonly FeatureDefinition[]`): Imported peer features whose `exports` become visible here.",
            "`providers` (`readonly (ClassConstructor | ProviderDefinition)[]`)",
            "`exports` (`readonly ProviderToken[]`): Subset of this feature's tokens exposed to dependents.",
            "`global` (`boolean`): Makes `exports` visible to all features without listing `dependencies`.",
            "`context` (`(container: Container) => TContext`): Builds `ctx.context` **once at startup** during `compileFeatureRoutes` using the application `Container`. Resolving `\"request\"`-scoped tokens inside `feature.context` throws `ProviderScopeError`; resolve `\"singleton\"`/`\"transient\"` services here and resolve `\"request\"`-scoped services per request inside handlers or middleware.",
            "`middleware` (`readonly unknown[]`): Middleware prepended to routes inside this feature.",
            "`routes`: Object route map (`{ prefix?, controller?, routes: { \"GET /path\": handler | { handler, middleware } | \"actionName\" } }`) compiled automatically by `compileFeatureRoutes` at startup. *(Note: callback-form functions on `feature.routes` are skipped by `compileFeatureRoutes`; pass builder callbacks via `createApplication({ routes })` or mount `app.controller(...)` instead.)*",
            "`initialize` / `dispose`: Feature-level lifecycle hooks."
          ]
        }
      ]
    },
    {
      "callout": {
        "type": "warning",
        "text": "**Functional Feature Routes & Prototype-Wrapped `RouteContext`**: When a feature defines both `context` and functional `routes`, `compileFeatureRoutes` wraps incoming `RouteContext` via `Object.create(base)` to attach `ctx.context`. In JavaScript, methods on `RouteContext` that read or write private ES fields (`ctx.readJson()`, `ctx.query`, `ctx.getQuery()`, `ctx.state`, `ctx.logger`, `ctx.container`) throw a `TypeError` on `Object.create`-wrapped contexts. Inside functional `feature.routes` handlers with `feature.context`, read JSON payloads with `readJsonBody(ctx.request)` (exported from `@rovixjs-internal/node`, `@rovixjs-internal/router`, and `@rovixjs-internal/http`), or use `app.post(...)` / class controllers."
      }
    },
    {
      "title": "`compileFeatureRoutes` (`@rovixjs-internal/core`)",
      "headingLevel": 3,
      "text": "Low-level compiler converting `FeatureDefinition[]` into `CompiledFeatureRoute[]` bound to a `Container`. Used internally by `@rovixjs-internal/node`; direct callers can inspect compiled routes in custom runners."
    },
    {
      "title": "5. Class and Container Contracts",
      "list": [
        "**`Container`**: `.get<T>(token)` resolves a provider synchronously (throwing `ProviderMissingError` if unregistered or non-visible across feature boundaries) and `.has(token)` checks existence.",
        "**`ApplicationContainer`**: Extends `Container` with `.createRequestScope(): RequestScopeContainer`.",
        "**`RequestScopeContainer`**: Caches `request`-scoped instances for a single HTTP request and disposes them via `.dispose(signal?)` when the request completes."
      ]
    },
    {
      "title": "Independent Class DI Example",
      "headingLevel": 3,
      "text": "**File:** `src/services/mailer.service.ts`",
      "code": {
        "id": "core-concepts-code-5",
        "language": "typescript",
        "filename": "src/services/mailer.service.ts",
        "content": "import { createToken } from \"@rovixjs-internal/core\";\n\nexport interface MailConfig {\n  readonly fromAddress: string;\n}\n\nexport const MAIL_CONFIG_TOKEN = createToken<MailConfig>(\"MailConfig\");\n\nexport class MailerService {\n  static readonly inject = [MAIL_CONFIG_TOKEN] as const;\n  readonly sent: Array<{ readonly to: string; readonly from: string }> = [];\n  private readonly config: MailConfig;\n\n  constructor(config: MailConfig) {\n    this.config = config;\n  }\n\n  sendWelcome(to: string): void {\n    this.sent.push({ from: this.config.fromAddress, to });\n  }\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "Passing `[defineProvider({ provide: MAIL_CONFIG_TOKEN, useValue: { fromAddress: \"noreply@rovixjs.dev\" } }), MailerService]` in `providers` allows `container.get(MailerService)` directly — no extra token required unless you want interface abstraction."
    },
    {
      "title": "6. Practical Examples"
    },
    {
      "title": "Example 1: Cross-Feature Exports and Encapsulation",
      "headingLevel": 3,
      "text": "**File:** `src/features/shared-audit.ts`",
      "code": {
        "id": "core-concepts-code-6",
        "language": "typescript",
        "filename": "src/features/shared-audit.ts",
        "content": "import {\n  createToken,\n  defineFeature,\n  defineProvider,\n  type ProviderDefinition,\n} from \"@rovixjs-internal/core\";\n\nexport const AUDIT_LOG_TOKEN = createToken<string[]>(\"AuditLog\");\n\nexport const sharedAuditFeature = defineFeature({\n  name: \"audit\",\n  providers: [defineProvider({ provide: AUDIT_LOG_TOKEN, useValue: [] }) as ProviderDefinition],\n  exports: [AUDIT_LOG_TOKEN],\n});",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "Another feature lists `dependencies: [sharedAuditFeature]` and can resolve `AUDIT_LOG_TOKEN`, while unexported providers remain private (`FeatureVisibilityError` if referenced across boundaries)."
    },
    {
      "title": "Example 2: Replacing Providers with `overrides` in Tests",
      "headingLevel": 3,
      "text": "Tests can replace or disable features or individual providers using `overrides` on `createApplication` or `createNodeHttpApplication`, unless a provider sets `final: true` (`ProviderOverrideError`):"
    },
    {
      "text": "**File:** `src/features/overrides-demo.ts`",
      "code": {
        "id": "core-concepts-code-7",
        "language": "typescript",
        "filename": "src/features/overrides-demo.ts",
        "content": "import { createToken, defineFeature, defineProvider } from \"@rovixjs-internal/core\";\nimport { createApplication } from \"@rovixjs-internal/node\";\n\nconst CLOCK_TOKEN = createToken<() => string>(\"clock\");\n\nconst clockFeature = defineFeature({\n  name: \"clock\",\n  providers: [\n    defineProvider<unknown>({\n      provide: CLOCK_TOKEN,\n      useValue: () => new Date().toISOString(),\n    }),\n  ],\n  exports: [CLOCK_TOKEN],\n});\n\nexport const testApp = createApplication({\n  features: [clockFeature],\n  overrides: [\n    {\n      action: \"replace\",\n      token: CLOCK_TOKEN,\n      useValue: () => \"2026-01-01T00:00:00.000Z\",\n    },\n  ],\n});",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "7. Practice: Progressive Exercises"
    },
    {
      "title": "Exercise 1 (Beginner): Per-Request Counter (`\"request\"` Scope)",
      "headingLevel": 3,
      "list": [
        "**Objective**: Observe lifetime isolation between `\"singleton\"` and `\"request\"` scopes.",
        "**Requirements**:",
        "Define `REQUEST_ID = createToken<string>(\"RequestId\")` using a factory with `scope: \"request\"` generating a UUID (`randomUUID()`).",
        "Resolve the token twice inside the **same** `RequestScopeContainer` (confirm identical IDs) and once inside a **second** `RequestScopeContainer` (confirm distinct IDs).",
        "**Suggested File**: `src/exercises/ex1-request-scope.ts`"
      ],
      "listItems": [
        {
          "text": "**Objective**: Observe lifetime isolation between `\"singleton\"` and `\"request\"` scopes."
        },
        {
          "text": "**Requirements**:",
          "children": [
            "Define `REQUEST_ID = createToken<string>(\"RequestId\")` using a factory with `scope: \"request\"` generating a UUID (`randomUUID()`).",
            "Resolve the token twice inside the **same** `RequestScopeContainer` (confirm identical IDs) and once inside a **second** `RequestScopeContainer` (confirm distinct IDs)."
          ],
          "childrenOrdered": true
        },
        {
          "text": "**Suggested File**: `src/exercises/ex1-request-scope.ts`"
        }
      ]
    },
    {
      "title": "Exercise 2 (Intermediate): Feature Boundary Protection",
      "headingLevel": 3,
      "list": [
        "**Objective**: Verify RovixJS blocks unexported provider access between features.",
        "**Requirements**:",
        "Create a `billingFeature` registering `INTERNAL_KEY` **with** `exports: [INTERNAL_KEY]`.",
        "Create a `reportingFeature` with `dependencies: [billingFeature]` consuming `INTERNAL_KEY`.",
        "Boot Core `createApplication`, confirm startup succeeds, then test removing `INTERNAL_KEY` from `exports` locally to observe `ApplicationInitializationError` caused by `FeatureVisibilityError`.",
        "**Suggested File**: `src/exercises/ex2-visibility.ts`"
      ],
      "listItems": [
        {
          "text": "**Objective**: Verify RovixJS blocks unexported provider access between features."
        },
        {
          "text": "**Requirements**:",
          "children": [
            "Create a `billingFeature` registering `INTERNAL_KEY` **with** `exports: [INTERNAL_KEY]`.",
            "Create a `reportingFeature` with `dependencies: [billingFeature]` consuming `INTERNAL_KEY`.",
            "Boot Core `createApplication`, confirm startup succeeds, then test removing `INTERNAL_KEY` from `exports` locally to observe `ApplicationInitializationError` caused by `FeatureVisibilityError`."
          ],
          "childrenOrdered": true
        },
        {
          "text": "**Suggested File**: `src/exercises/ex2-visibility.ts`"
        }
      ]
    },
    {
      "details": {
        "summary": "Solutions for Exercises 1 and 2",
        "sections": [
          {
            "text": "**File:** `src/exercises/ex1-request-scope.ts`",
            "code": {
              "id": "core-concepts-code-8",
              "language": "typescript",
              "filename": "src/exercises/ex1-request-scope.ts",
              "content": "import { randomUUID } from \"node:crypto\";\nimport {\n  createApplication,\n  createToken,\n  defineProvider,\n  type ProviderDefinition,\n} from \"@rovixjs-internal/core\";\n\nconst REQUEST_ID = createToken<string>(\"RequestId\");\n\nconst app = createApplication({\n  configuration: { input: {}, validate: (v) => v },\n  providers: [\n    defineProvider({\n      provide: REQUEST_ID,\n      scope: \"request\",\n      factory: () => randomUUID(),\n    }) as ProviderDefinition,\n  ],\n});\n\nawait app.initialize();\nconst scopeA = app.container!.createRequestScope();\nconst scopeB = app.container!.createRequestScope();\n\nconsole.log(\"Same scope matches:\", scopeA.get(REQUEST_ID) === scopeA.get(REQUEST_ID));\nconsole.log(\"Different scopes differ:\", scopeA.get(REQUEST_ID) !== scopeB.get(REQUEST_ID));\n\nawait scopeA.dispose();\nawait scopeB.dispose();\nawait app.shutdown();",
              "executable": true,
              "verificationType": "execute",
              "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
            }
          },
          {
            "text": "**File:** `src/exercises/ex2-visibility.ts`",
            "code": {
              "id": "core-concepts-code-9",
              "language": "typescript",
              "filename": "src/exercises/ex2-visibility.ts",
              "content": "import {\n  createApplication,\n  createToken,\n  defineFeature,\n  defineProvider,\n  type ProviderDefinition,\n} from \"@rovixjs-internal/core\";\n\nconst INTERNAL_KEY = createToken<string>(\"InternalKey\");\nconst REPORT = createToken<string>(\"Report\");\n\nconst billingFeature = defineFeature({\n  name: \"billing\",\n  providers: [defineProvider({ provide: INTERNAL_KEY, useValue: \"v1\" }) as ProviderDefinition],\n  exports: [INTERNAL_KEY],\n});\n\nconst reportingFeature = defineFeature({\n  name: \"reporting\",\n  dependencies: [billingFeature],\n  providers: [\n    defineProvider({\n      provide: REPORT,\n      inject: [INTERNAL_KEY],\n      factory: (key) => `report-${String(key)}`,\n    }) as ProviderDefinition,\n  ],\n});\n\nconst app = createApplication({\n  configuration: { input: {}, validate: (v) => v },\n  features: [billingFeature, reportingFeature],\n});\n\nawait app.initialize();\nconsole.log(\"Compiled cleanly; features encapsulated.\");\nawait app.shutdown();",
              "executable": true,
              "verificationType": "execute",
              "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
            }
          }
        ]
      }
    },
    {
      "title": "8. Build: Notification and Billing Feature Suite Mini-Project"
    },
    {
      "title": "Objective",
      "headingLevel": 3,
      "text": "Combine an exported `NotificationService` feature with a consuming `billingFeature` using class constructor DI (`static readonly inject`) and functional feature route context (`readJsonBody(ctx.request)`)."
    },
    {
      "title": "Directory Structure",
      "headingLevel": 3,
      "code": {
        "id": "core-concepts-code-10",
        "language": "text",
        "content": "di-suite/\n└── src/\n    ├── notifications.feature.ts\n    ├── billing.feature.ts\n    └── main.ts",
        "executable": false,
        "verificationType": "none",
        "skipReason": "non-code-artifact",
        "verificationNotes": "Configuration, template, diagram, or terminal output illustration"
      }
    },
    {
      "title": "Complete Source Files",
      "headingLevel": 3,
      "text": "**File:** `src/notifications.feature.ts`",
      "code": {
        "id": "core-concepts-code-11",
        "language": "typescript",
        "filename": "src/notifications.feature.ts",
        "content": "import {\n  createToken,\n  defineFeature,\n  defineProvider,\n  type ProviderDefinition,\n} from \"@rovixjs-internal/core\";\n\nexport interface DeliveryRecord {\n  readonly recipient: string;\n  readonly message: string;\n}\n\nexport class NotificationService {\n  readonly sent: DeliveryRecord[] = [];\n\n  notify(recipient: string, message: string): DeliveryRecord {\n    const entry = { recipient, message };\n    this.sent.push(entry);\n    return entry;\n  }\n}\n\nexport const NOTIFICATION_TOKEN = createToken<NotificationService>(\"NotificationService\");\n\nexport const notificationsFeature = defineFeature({\n  name: \"notifications\",\n  providers: [\n    defineProvider({\n      provide: NOTIFICATION_TOKEN,\n      useClass: NotificationService,\n    }) as ProviderDefinition,\n  ],\n  exports: [NOTIFICATION_TOKEN],\n});",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**File:** `src/billing.feature.ts`",
      "code": {
        "id": "core-concepts-code-12",
        "language": "typescript",
        "filename": "src/billing.feature.ts",
        "content": "import {\n  createToken,\n  defineFeature,\n  defineProvider,\n  type FeatureHandlerContext,\n  type ProviderDefinition,\n} from \"@rovixjs-internal/core\";\nimport { readJsonBody, type NodeHttpRequest, type RouteContext } from \"@rovixjs-internal/node\";\nimport {\n  NOTIFICATION_TOKEN,\n  NotificationService,\n  notificationsFeature,\n} from \"./notifications.feature.js\";\n\nexport class BillingService {\n  static readonly inject = [NOTIFICATION_TOKEN] as const;\n  private readonly notifications: NotificationService;\n\n  constructor(notifications: NotificationService) {\n    this.notifications = notifications;\n  }\n\n  charge(customerEmail: string, amountCents: number) {\n    const receipt = this.notifications.notify(\n      customerEmail,\n      `Charged $${(amountCents / 100).toFixed(2)}`,\n    );\n    return { paid: true, amountCents, receipt };\n  }\n}\n\nexport const BILLING_SERVICE_TOKEN = createToken<BillingService>(\"BillingService\");\n\ninterface BillingContext {\n  readonly billing: BillingService;\n}\n\nexport const billingFeature = defineFeature<BillingContext>({\n  name: \"billing\",\n  dependencies: [notificationsFeature],\n  providers: [\n    defineProvider({\n      provide: BILLING_SERVICE_TOKEN,\n      useClass: BillingService,\n      inject: [NOTIFICATION_TOKEN],\n    }) as ProviderDefinition,\n  ],\n  context: (container) => ({\n    billing: container.get(BILLING_SERVICE_TOKEN),\n  }),\n  routes: {\n    prefix: \"/billing\",\n    routes: {\n      \"POST /charge\": async (\n        ctx: FeatureHandlerContext<BillingContext, RouteContext<NodeHttpRequest>>,\n      ) => {\n        const body = await readJsonBody<{ email?: string; amountCents?: number }>(ctx.request);\n        const result = ctx.context.billing.charge(\n          body?.email ?? \"unknown@example.com\",\n          body?.amountCents ?? 0,\n        );\n        return ctx.json(result, 201);\n      },\n    },\n  },\n});",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**File:** `src/main.ts`",
      "code": {
        "id": "core-concepts-code-13",
        "language": "typescript",
        "filename": "src/main.ts",
        "content": "import { createApplication } from \"@rovixjs-internal/node\";\nimport { billingFeature } from \"./billing.feature.js\";\nimport { NOTIFICATION_TOKEN, notificationsFeature } from \"./notifications.feature.js\";\n\nconst app = createApplication({\n  bodyParser: true,\n  features: [notificationsFeature, billingFeature],\n});\n\nconst address = await app.listen(0, \"127.0.0.1\");\nconst baseUrl = `http://${address.host}:${String(address.port)}`;\n\nconst res = await fetch(`${baseUrl}/billing/charge`, {\n  method: \"POST\",\n  headers: { \"content-type\": \"application/json\" },\n  body: JSON.stringify({ email: \"alex@example.com\", amountCents: 2500 }),\n});\n\nconsole.log(\"HTTP response:\", res.status, await res.json());\nconsole.log(\"Stored notifications:\", app.container?.get(NOTIFICATION_TOKEN).sent.length);\n\nawait app.shutdown();",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "title": "9. Real Core DI & Feature Error Reference",
      "text": "Every error class below is exported directly from `@rovixjs-internal/core`:",
      "table": {
        "headers": [
          "Error Class",
          "Code",
          "Trigger",
          "Remediation"
        ],
        "rows": [
          [
            "`ProviderCycleError`",
            "`ROVIX_CORE_PROVIDER_CYCLE`",
            "Circular token dependency graph detected at startup.",
            "Extract shared collaborator into a third provider."
          ],
          [
            "`ProviderScopeError`",
            "`ROVIX_DI_SCOPE_VIOLATION`",
            "Singleton (or `feature.context`) depends on a `\"request\"`-scoped provider.",
            "Change dependent to `\"request\"` scope or resolve per request."
          ],
          [
            "`ProviderMissingError`",
            "`ROVIX_CORE_PROVIDER_MISSING`",
            "Required dependency token is not registered or visible.",
            "Register provider or export + declare `dependencies`."
          ],
          [
            "`ProviderDuplicateError`",
            "`ROVIX_CORE_PROVIDER_DUPLICATE`",
            "Same token registered multiple times incompatibly.",
            "Use distinct tokens or `overrides`."
          ],
          [
            "`ProviderMetadataError`",
            "`ROVIX_DI_METADATA_MISSING`",
            "Class with constructor params lacks `static readonly inject` / `inject: [...]`.",
            "Add `static readonly inject = [...] as const`."
          ],
          [
            "`ProviderOverrideError`",
            "`ROVIX_DI_OVERRIDE_FORBIDDEN`",
            "Attempted to override a provider marked `final: true`.",
            "Remove `final: true` or test through public ports."
          ],
          [
            "`FeatureVisibilityError`",
            "`ROVIX_FEATURE_VISIBILITY_ERROR`",
            "Feature consumes unexported/unimported provider from another feature.",
            "Add token to owner's `exports` and consumer's `dependencies`."
          ],
          [
            "`FeatureCycleError`",
            "`ROVIX_FEATURE_CYCLE`",
            "Circular `dependencies` chain between features.",
            "Break cycle with a shared domain feature."
          ]
        ]
      }
    },
    {
      "title": "10. Next Steps",
      "list": [
        "[Application Lifecycle](/docs/application-lifecycle) — Learn how Core and Node HTTP states interact during startup and shutdown.",
        "[HTTP & Routing](/docs/http-and-routing) — Wire class controllers (`defineController`) and radix routes cleanly.",
        "[Testing Guide](/docs/testing) — Replace real services with test doubles via `overrides`."
      ]
    }
  ]
};

export default doc;
