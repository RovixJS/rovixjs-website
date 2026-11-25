# Core Concepts: Dependency Injection & Feature System

**Framework Package:** `@rovixjs/core` (`packages/core/src/tokens.ts`, `providers.ts`, `features.ts`, `graph.ts`, `errors.ts`)  
**Audience:** Backend Developers, Architects  
**Level:** Beginner to Intermediate  
**Prerequisites:** [Getting Started](../getting-started/QUICKSTART.md)  
**Related Guides:** [Application Lifecycle](./APPLICATION_LIFECYCLE.md), [Configuration](./CONFIGURATION.md), [HTTP & Routing](../http-routing/HTTP_AND_ROUTING.md)

---

## 1. What Is This & Why Does It Exist?

RovixJS provides a built-in dependency injection (DI) container and modular `defineFeature()` boundary system **without NestJS-style decorators or `reflect-metadata`**.

Why?

- **Zero compiler transforms or global reflection polyfills**: Classes remain plain TypeScript.
- **Deterministic startup verification**: Missing providers, circular dependencies, unexported cross-feature dependencies, and scope leaks fail during `app.initialize()` before the HTTP socket binds.
- **True instance isolation**: Each application owns an isolated `ApplicationContainer` (`app.container`), allowing multiple independent apps in parallel tests with zero shared global state.
- **Dual programming parity**: Functional features (`context: (container) => ...`) and class services (`static readonly inject = [...] as const`) run on the exact same precompiled dependency graph.

---

## 2. Tokens (`createToken` & Class Constructors)

Every provider is keyed by a `ProviderToken<T>`:

1. **Branded `Token<T>`**: `const DB_TOKEN = createToken<Database>("app.database")` (unique by object reference even with identical descriptions; check with `isToken()` and `tokenName()`).
2. **Class constructor**: Any plain class `UserService` acts directly as its own `ProviderToken<UserService>`.
3. **Strings or Symbols**: Supported by `ProviderToken`, though `createToken<T>()` or class references provide stronger TypeScript safety.

---

## 3. Registering Providers with `defineProvider`

`@rovixjs/core` exports **one** unified factory function, `defineProvider(options)` (never `defineClassProvider`, `defineValueProvider`, `defineFactoryProvider`, or `defineAliasProvider`):

| Provider Strategy | `defineProvider` Shape | Use Case |
| :--- | :--- | :--- |
| **Class** | `defineProvider({ provide: TOKEN, useClass: MyClass, inject?: [...], scope?, final?, initialize?, dispose? })` | Plain classes or classes lacking `static readonly inject` (or pass `MyClass` directly to `providers: [MyClass]` if it declares `static readonly inject`). |
| **Value** | `defineProvider({ provide: TOKEN, useValue: instance, scope?, final? })` | Prebuilt constants, config snapshots, external objects. |
| **Factory** | `defineProvider({ provide: TOKEN, factory: (depA, depB) => ..., inject?: [TOKEN_A, TOKEN_B], scope?, final?, initialize?, dispose? })` | Async initialization (DB connections, pools, dynamic wiring). |
| **Alias** | `defineProvider({ provide: ALIAS_TOKEN, useExisting: TARGET_TOKEN, scope?, final? })` | Expose an existing provider under another token interface. |

### Class Constructor Metadata (`static readonly inject`)

Classes with zero constructor parameters need no metadata. Classes with constructor parameters either:

- Declare `static readonly inject = [DEP_1, DEP_2] as const;` directly on the class, **or**
- Specify `inject: [DEP_1, DEP_2]` inside `defineProvider({ provide, useClass, inject })`.

Missing dependency metadata on a class taking constructor arguments throws `ProviderMetadataError` (`ROVIX_DI_METADATA_MISSING`) at startup.

---

## 4. Provider Scopes (`singleton`, `request`, `transient`)

| Scope | Lifetime | Container Caching | Disposal |
| :--- | :--- | :--- | :--- |
| **`"singleton"`** *(default)* | One instance per `ApplicationContainer` | Pre-instantiated in topological order during `app.initialize()` | Disposed on shutdown in reverse order via `dispose(instance, signal)` |
| **`"request"`** | One instance per `RequestScopeContainer` (`container.createRequestScope()`) | Created lazily once per request scope | Disposed when `requestScope.dispose(signal)` completes |
| **`"transient"`** | Fresh instance on every `container.get()` resolution | Never cached | N/A |

### Scope Safety Invariant (`ProviderScopeError`)

A `"singleton"` provider **cannot** depend on a `"request"`-scoped provider (that would leak request state across unrelated users). Core detects this during graph compilation and throws `ProviderScopeError` (`ROVIX_DI_SCOPE_VIOLATION`).

---

## 5. Modular Boundaries with `defineFeature`

Group cohesive providers and routes into features using `defineFeature(...)`. Features use **`name: string`** (not `id`).

- **Encapsulation**: Providers are **private** to their feature unless listed in `exports: [...]`.
- **Explicit Imports**: A consumer feature accesses another feature's exported token only when listing the target feature in `dependencies: [...]` (or when the target sets `global: true`).
- **Lifecycle & Routes**: Features support `initialize`, `dispose`, `middleware`, `context`, and declarative `routes`.

```typescript
import {
  createApplication,
  createToken,
  defineFeature,
  defineProvider,
} from "@rovixjs/core";

export interface GreetingConfig {
  readonly prefix: string;
}

export const GREETING_CONFIG = createToken<GreetingConfig>("greeting.config");
export const GREETER_SERVICE = createToken<GreeterService>("greeter.service");

export class GreeterService {
  static readonly inject = [GREETING_CONFIG] as const;
  constructor(private readonly config: GreetingConfig) {}

  greet(name: string): string {
    return `${this.config.prefix}, ${name}!`;
  }
}

const configFeature = defineFeature({
  name: "greeting-config",
  providers: [
    defineProvider<unknown>({
      provide: GREETING_CONFIG,
      useValue: { prefix: "Welcome" },
      final: true, // Protected against ApplicationOverride
    }),
  ],
  exports: [GREETING_CONFIG],
});

const greeterFeature = defineFeature({
  name: "greeter",
  dependencies: [configFeature],
  providers: [
    defineProvider<unknown>({
      provide: GREETER_SERVICE,
      useClass: GreeterService,
    }),
  ],
  exports: [GREETER_SERVICE],
});

const app = createApplication({
  configuration: { input: {}, validate: (raw) => raw },
  features: [configFeature, greeterFeature],
});

await app.initialize();
const greeter = app.container?.get(GREETER_SERVICE);
console.log(greeter?.greet("RovixJS")); // "Welcome, RovixJS!"
await app.shutdown();
```

> [!NOTE]
> Under TypeScript `strict: true`, `FeatureDefinition.providers` accepts `ProviderDefinition<unknown>`, and `ProviderLifecycle<T>` has contravariant `dispose?: (instance: T) => ...` parameters. Passing `defineProvider<unknown>({ ... })` keeps heterogeneous `providers` arrays strictly type-safe without type casts.

---

## 6. Testability & `overrides`

Tests can replace or disable features or individual providers using `overrides` on `createApplication` / `createNodeHttpApplication`, unless a provider is marked `final: true` (attempting to override a final provider throws `ProviderOverrideError`, code `ROVIX_DI_OVERRIDE_FORBIDDEN`).

---

## 7. Real Core DI & Feature Error Reference

Every error class below is exported directly from `@rovixjs/core`:

| Error Class | Code | Trigger |
| :--- | :--- | :--- |
| `ProviderCycleError` | `ROVIX_CORE_PROVIDER_CYCLE` | Circular token dependency graph detected at startup. |
| `ProviderScopeError` | `ROVIX_DI_SCOPE_VIOLATION` | Singleton depends on a request-scoped provider. |
| `ProviderMissingError` | `ROVIX_CORE_PROVIDER_MISSING` | Required dependency token is not registered or visible. |
| `ProviderDuplicateError` | `ROVIX_CORE_PROVIDER_DUPLICATE` | Same token registered multiple times in an incompatible scope/feature. |
| `ProviderMetadataError` | `ROVIX_DI_METADATA_MISSING` | Class with constructor arguments lacks `static readonly inject` or `inject: [...]`. |
| `ProviderOverrideError` | `ROVIX_DI_OVERRIDE_FORBIDDEN` | Attempted to override a provider marked `final: true`. |
| `FeatureVisibilityError` | `ROVIX_FEATURE_VISIBILITY_ERROR` | Feature consumes unexported/unimported provider from another feature. |
| `FeatureCycleError` | `ROVIX_FEATURE_CYCLE` | Circular `dependencies` chain between features. |

---

## 8. Next Steps

- [Application Lifecycle](./APPLICATION_LIFECYCLE.md) — Learn how Core and Node HTTP states interact during startup and shutdown.
- [HTTP & Routing](../http-routing/HTTP_AND_ROUTING.md) — Wire functional features and class controllers to radix routes.
