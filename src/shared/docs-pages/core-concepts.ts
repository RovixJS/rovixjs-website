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
      "id": "1-what-is-this-&-why-does-it-exist",
      "text": "1. What Is This & Why Does It Exist?",
      "level": 2
    },
    {
      "id": "2-tokens-createtoken-&-class-constructors",
      "text": "2. Tokens (`createToken` & Class Constructors)",
      "level": 2
    },
    {
      "id": "3-registering-providers-with-defineprovider",
      "text": "3. Registering Providers with `defineProvider`",
      "level": 2
    },
    {
      "id": "class-constructor-metadata-static-readonly-inject",
      "text": "Class Constructor Metadata (`static readonly inject`)",
      "level": 3
    },
    {
      "id": "4-provider-scopes-singleton-request-transient",
      "text": "4. Provider Scopes (`singleton`, `request`, `transient`)",
      "level": 2
    },
    {
      "id": "scope-safety-invariant-providerscopeerror",
      "text": "Scope Safety Invariant (`ProviderScopeError`)",
      "level": 3
    },
    {
      "id": "5-modular-boundaries-with-definefeature",
      "text": "5. Modular Boundaries with `defineFeature`",
      "level": 2
    },
    {
      "id": "6-testability-&-overrides",
      "text": "6. Testability & `overrides`",
      "level": 2
    },
    {
      "id": "7-real-core-di-&-feature-error-reference",
      "text": "7. Real Core DI & Feature Error Reference",
      "level": 2
    },
    {
      "id": "8-next-steps",
      "text": "8. Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. What Is This & Why Does It Exist?",
      "text": "RovixJS provides a built-in dependency injection (DI) container and modular `defineFeature()` boundary system **without NestJS-style decorators or `reflect-metadata`**."
    },
    {
      "text": "Why?",
      "list": [
        "**Zero compiler transforms or global reflection polyfills**: Classes remain plain TypeScript.",
        "**Deterministic startup verification**: Missing providers, circular dependencies, unexported cross-feature dependencies, and scope leaks fail during `app.initialize()` before the HTTP socket binds.",
        "**True instance isolation**: Each application owns an isolated `ApplicationContainer` (`app.container`), allowing multiple independent apps in parallel tests with zero shared global state.",
        "**Dual programming parity**: Functional features (`context: (container) => ...`) and class services (`static readonly inject = [...] as const`) run on the exact same precompiled dependency graph."
      ]
    },
    {
      "title": "2. Tokens (`createToken` & Class Constructors)",
      "text": "Every provider is keyed by a `ProviderToken<T>`:",
      "list": [
        "**Branded `Token<T>`**: `const DB_TOKEN = createToken<Database>(\"app.database\")` (unique by object reference even with identical descriptions; check with `isToken()` and `tokenName()`).",
        "**Class constructor**: Any plain class `UserService` acts directly as its own `ProviderToken<UserService>`.",
        "**Strings or Symbols**: Supported by `ProviderToken`, though `createToken<T>()` or class references provide stronger TypeScript safety."
      ]
    },
    {
      "title": "3. Registering Providers with `defineProvider`",
      "text": "`@rovixjs/core` exports **one** unified factory function, `defineProvider(options)` (never `defineClassProvider`, `defineValueProvider`, `defineFactoryProvider`, or `defineAliasProvider`):",
      "table": {
        "headers": [
          "Provider Strategy",
          "`defineProvider` Shape",
          "Use Case"
        ],
        "rows": [
          [
            "**Class**",
            "`defineProvider({ provide: TOKEN, useClass: MyClass, inject?: [...], scope?, final?, initialize?, dispose? })`",
            "Plain classes or classes lacking `static readonly inject` (or pass `MyClass` directly to `providers: [MyClass]` if it declares `static readonly inject`)."
          ],
          [
            "**Value**",
            "`defineProvider({ provide: TOKEN, useValue: instance, scope?, final? })`",
            "Prebuilt constants, config snapshots, external objects."
          ],
          [
            "**Factory**",
            "`defineProvider({ provide: TOKEN, factory: (depA, depB) => ..., inject?: [TOKEN_A, TOKEN_B], scope?, final?, initialize?, dispose? })`",
            "Async initialization (DB connections, pools, dynamic wiring)."
          ],
          [
            "**Alias**",
            "`defineProvider({ provide: ALIAS_TOKEN, useExisting: TARGET_TOKEN, scope?, final? })`",
            "Expose an existing provider under another token interface."
          ]
        ]
      }
    },
    {
      "title": "Class Constructor Metadata (`static readonly inject`)",
      "text": "Classes with zero constructor parameters need no metadata. Classes with constructor parameters either:",
      "list": [
        "Declare `static readonly inject = [DEP_1, DEP_2] as const;` directly on the class, **or**",
        "Specify `inject: [DEP_1, DEP_2]` inside `defineProvider({ provide, useClass, inject })`."
      ]
    },
    {
      "text": "Missing dependency metadata on a class taking constructor arguments throws `ProviderMetadataError` (`ROVIX_DI_METADATA_MISSING`) at startup."
    },
    {
      "title": "4. Provider Scopes (`singleton`, `request`, `transient`)",
      "table": {
        "headers": [
          "Scope",
          "Lifetime",
          "Container Caching",
          "Disposal"
        ],
        "rows": [
          [
            "**`\"singleton\"`** *(default)*",
            "One instance per `ApplicationContainer`",
            "Pre-instantiated in topological order during `app.initialize()`",
            "Disposed on shutdown in reverse order via `dispose(instance, signal)`"
          ],
          [
            "**`\"request\"`**",
            "One instance per `RequestScopeContainer` (`container.createRequestScope()`)",
            "Created lazily once per request scope",
            "Disposed when `requestScope.dispose(signal)` completes"
          ],
          [
            "**`\"transient\"`**",
            "Fresh instance on every `container.get()` resolution",
            "Never cached",
            "N/A"
          ]
        ]
      }
    },
    {
      "title": "Scope Safety Invariant (`ProviderScopeError`)",
      "text": "A `\"singleton\"` provider **cannot** depend on a `\"request\"`-scoped provider (that would leak request state across unrelated users). Core detects this during graph compilation and throws `ProviderScopeError` (`ROVIX_DI_SCOPE_VIOLATION`)."
    },
    {
      "title": "5. Modular Boundaries with `defineFeature`",
      "text": "Group cohesive providers and routes into features using `defineFeature(...)`. Features use **`name: string`** (not `id`).",
      "list": [
        "**Encapsulation**: Providers are **private** to their feature unless listed in `exports: [...]`.",
        "**Explicit Imports**: A consumer feature accesses another feature's exported token only when listing the target feature in `dependencies: [...]` (or when the target sets `global: true`).",
        "**Lifecycle & Routes**: Features support `initialize`, `dispose`, `middleware`, `context`, and declarative `routes`."
      ],
      "code": {
        "id": "core-concepts-code-1",
        "language": "typescript",
        "filename": "core-concepts-1.ts",
        "content": "import {\n  createApplication,\n  createToken,\n  defineFeature,\n  defineProvider,\n} from \"@rovixjs/core\";\n\nexport interface GreetingConfig {\n  readonly prefix: string;\n}\n\nexport const GREETING_CONFIG = createToken<GreetingConfig>(\"greeting.config\");\nexport const GREETER_SERVICE = createToken<GreeterService>(\"greeter.service\");\n\nexport class GreeterService {\n  static readonly inject = [GREETING_CONFIG] as const;\n  constructor(private readonly config: GreetingConfig) {}\n\n  greet(name: string): string {\n    return `${this.config.prefix}, ${name}!`;\n  }\n}\n\nconst configFeature = defineFeature({\n  name: \"greeting-config\",\n  providers: [\n    defineProvider<unknown>({\n      provide: GREETING_CONFIG,\n      useValue: { prefix: \"Welcome\" },\n      final: true, // Protected against ApplicationOverride\n    }),\n  ],\n  exports: [GREETING_CONFIG],\n});\n\nconst greeterFeature = defineFeature({\n  name: \"greeter\",\n  dependencies: [configFeature],\n  providers: [\n    defineProvider<unknown>({\n      provide: GREETER_SERVICE,\n      useClass: GreeterService,\n    }),\n  ],\n  exports: [GREETER_SERVICE],\n});\n\nconst app = createApplication({\n  configuration: { input: {}, validate: (raw) => raw },\n  features: [configFeature, greeterFeature],\n});\n\nawait app.initialize();\nconst greeter = app.container?.get(GREETER_SERVICE);\nconsole.log(greeter?.greet(\"RovixJS\")); // \"Welcome, RovixJS!\"\nawait app.shutdown();",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      },
      "callout": {
        "type": "note",
        "text": "Under TypeScript `strict: true`, `FeatureDefinition.providers` accepts `ProviderDefinition<unknown>`, and `ProviderLifecycle<T>` has contravariant `dispose?: (instance: T) => ...` parameters. Passing `defineProvider<unknown>({ ... })` keeps heterogeneous `providers` arrays strictly type-safe without type casts."
      }
    },
    {
      "title": "6. Testability & `overrides`",
      "text": "Tests can replace or disable features or individual providers using `overrides` on `createApplication` / `createNodeHttpApplication`, unless a provider is marked `final: true` (attempting to override a final provider throws `ProviderOverrideError`, code `ROVIX_DI_OVERRIDE_FORBIDDEN`)."
    },
    {
      "title": "7. Real Core DI & Feature Error Reference",
      "text": "Every error class below is exported directly from `@rovixjs/core`:",
      "table": {
        "headers": [
          "Error Class",
          "Code",
          "Trigger"
        ],
        "rows": [
          [
            "`ProviderCycleError`",
            "`ROVIX_CORE_PROVIDER_CYCLE`",
            "Circular token dependency graph detected at startup."
          ],
          [
            "`ProviderScopeError`",
            "`ROVIX_DI_SCOPE_VIOLATION`",
            "Singleton depends on a request-scoped provider."
          ],
          [
            "`ProviderMissingError`",
            "`ROVIX_CORE_PROVIDER_MISSING`",
            "Required dependency token is not registered or visible."
          ],
          [
            "`ProviderDuplicateError`",
            "`ROVIX_CORE_PROVIDER_DUPLICATE`",
            "Same token registered multiple times in an incompatible scope/feature."
          ],
          [
            "`ProviderMetadataError`",
            "`ROVIX_DI_METADATA_MISSING`",
            "Class with constructor arguments lacks `static readonly inject` or `inject: [...]`."
          ],
          [
            "`ProviderOverrideError`",
            "`ROVIX_DI_OVERRIDE_FORBIDDEN`",
            "Attempted to override a provider marked `final: true`."
          ],
          [
            "`FeatureVisibilityError`",
            "`ROVIX_FEATURE_VISIBILITY_ERROR`",
            "Feature consumes unexported/unimported provider from another feature."
          ],
          [
            "`FeatureCycleError`",
            "`ROVIX_FEATURE_CYCLE`",
            "Circular `dependencies` chain between features."
          ]
        ]
      }
    },
    {
      "title": "8. Next Steps",
      "list": [
        "[Application Lifecycle](/docs/application-lifecycle) — Learn how Core and Node HTTP states interact during startup and shutdown.",
        "[HTTP & Routing](/docs/http-and-routing) — Wire functional features and class controllers to radix routes."
      ]
    }
  ]
};

export default doc;
