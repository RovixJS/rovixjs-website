# API Reference — Core Kernel & DI

- **Section:** 15 — API Reference
- **Verified Scope:** `@rovixjs-internal/*` `0.0.0` (Private pre-release) · **AST Exports:** 74 (74 canonical, 0 re-exports) · **Documented:** 74/74
- **Companion Guide:** [Core Concepts & DI](../core-concepts/DEPENDENCY_INJECTION.md) · [All Packages Portal](./API_REFERENCE.md)

Complete AST-verified API reference for @rovixjs-internal/core: application lifecycle, DI container, tokens, providers, features, configuration snapshots, resource cleanup, and typed core errors.

---

## Packages Covered

| Package | Canonical | Re-exports | Total AST | Status | Role |
| --- | ---: | ---: | ---: | --- | --- |
| `@rovixjs-internal/core` | 74 | 0 | 74 | Implemented | Application container, feature boundaries, configuration snapshots, provider lifecycle, and typed runtime errors. |

---

## `@rovixjs-internal/core`

Application container, feature boundaries, configuration snapshots, provider lifecycle, and typed runtime errors. Total AST-verified exports: **74** (**74** canonical, **0** re-exports).

| Symbol | Kind | Stability | Summary |
| --- | --- | --- | --- |
| [`AliasProvider`](#aliasprovider) | `interface` | Public | Normalized provider definition mapping one ProviderToken as an alias to another existing ProviderToken. |
| [`ApplicationContainer`](#applicationcontainer) | `interface` | Public | Root dependency injection container interface extending Container with per-request scope creation. |
| [`ApplicationInitializationContext`](#applicationinitializationcontext) | `interface` | Public | Context passed to ApplicationOptions.initialize after configuration, providers, compiled routes, and feature initialize hooks succeed. |
| [`ApplicationInitializationError`](#applicationinitializationerror) | `class` | Public | Lifecycle error thrown when application startup fails, capturing the primary cause and any rollback cleanup failures. |
| [`ApplicationOptions`](#applicationoptions) | `interface` | Public | Configuration and lifecycle options accepted by createApplication. |
| [`ApplicationOverride`](#applicationoverride) | `type` | Public | Union type of feature-level and provider-level overrides accepted by ApplicationOptions and GraphBuilderOptions. |
| [`ApplicationShutdownError`](#applicationshutdownerror) | `class` | Public | Lifecycle error thrown when one or more resources fail or time out during application shutdown. |
| [`ApplicationState`](#applicationstate) | `type` | Public | Union of valid states in the RovixJS core application lifecycle state machine. |
| [`ClassConstructor`](#classconstructor) | `type` | Public | Constructor type representing a class usable both as a DI token and instantiable target. |
| [`ClassProvider`](#classprovider) | `interface` | Public | Normalized provider definition instantiating a class constructor with injected dependencies. |
| [`CleanupFailure`](#cleanupfailure) | `interface` | Public | Frozen record describing a single resource disposal error or timeout during rollback or shutdown. |
| [`CompiledFeatureRoute`](#compiledfeatureroute) | `interface` | Public | Normalized, immutable route entry produced by compileFeatureRoutes for mounting into an HTTP router. |
| [`CompiledProviderGraph`](#compiledprovidergraph) | `class` | Public | Compiled dependency injection container executing topological singleton initialization, synchronous resolution, and per-request scoping. |
| [`compileFeatureRoutes`](#compilefeatureroutes) | `function` | Internal / Plumbing | Compiles declarative FeatureRoutesMap tables from active features into frozen CompiledFeatureRoute descriptors bound to a DI container. |
| [`ConfigurationDefinition`](#configurationdefinition) | `interface` | Public | Declarative specification describing configuration defaults, raw input, validation function, and secret redaction paths. |
| [`ConfigurationPath`](#configurationpath) | `type` | Public | Readonly path tuple/array of string keys and numeric indices locating a nested value in a configuration object. |
| [`ConfigurationPathSegment`](#configurationpathsegment) | `type` | Public | Single step (object property name or array index) within a ConfigurationPath. |
| [`ConfigurationSnapshot`](#configurationsnapshot) | `class` | Public | Immutable, deeply frozen configuration container that protects runtime reads via get() and redacts sensitive paths on serialization. |
| [`ConfigurationValidationError`](#configurationvalidationerror) | `class` | Public | Error thrown when ConfigurationDefinition.validate throws or rejects. |
| [`ConfigurationValueError`](#configurationvalueerror) | `class` | Public | Error thrown when configuration input, validated data, or secretPaths violate structural or safety constraints. |
| [`Container`](#container) | `interface` | Public | Minimal dependency lookup contract for resolving and checking registered provider tokens. |
| [`CoreApplication`](#coreapplication) | `interface` | Public | Engine-neutral application interface exposing lifecycle state, configuration snapshot, DI container, compiled feature routes, and initialize/shutdown controls. |
| [`CoreLogEvent`](#corelogevent) | `interface` | Public | Structured log payload emitted by CoreApplication during startup, rollback, and shutdown transitions. |
| [`CoreLogger`](#corelogger) | `interface` | Public | Minimal structured logger adapter interface accepted by ApplicationOptions.logger. |
| [`createApplication`](#createapplication) | `function` | Public | Creates an isolated CoreApplication instance managing configuration snapshots, DI graph, feature routes, and resource lifecycle. |
| [`createConfigurationSnapshot`](#createconfigurationsnapshot) | `function` | Public | Merges defaults with input, runs async or sync validation, and wraps the result in a frozen ConfigurationSnapshot. |
| [`createToken`](#createtoken) | `function` | Public | Creates a unique, frozen, branded DI token carrying static type T without string-key collisions. |
| [`DeepReadonly`](#deepreadonly) | `type` | Public | Recursive TypeScript utility type marking object properties and arrays readonly while leaving functions unchanged. |
| [`DefineAliasProviderOptions`](#definealiasprovideroptions) | `interface` | Public | Input options for creating an AliasProvider with defineProvider(). |
| [`DefineClassProviderOptions`](#defineclassprovideroptions) | `interface` | Public | Input options for creating a ClassProvider with defineProvider(). |
| [`DefineFactoryProviderOptions`](#definefactoryprovideroptions) | `interface` | Public | Input options for creating a FactoryProvider with defineProvider(). |
| [`defineFeature`](#definefeature) | `function` | Public | Validates and freezes a cohesive FeatureDefinition module declaring providers, exports, dependencies, middleware, routes, and lifecycle hooks. |
| [`defineProvider`](#defineprovider) | `function` | Public | Validates and freezes a typed ProviderDefinition from value, alias, factory, or class options. |
| [`DefineProviderOptions`](#defineprovideroptions) | `type` | Public | Discriminated union of all four option shapes accepted by defineProvider(). |
| [`DefineValueProviderOptions`](#definevalueprovideroptions) | `interface` | Public | Input options for creating a ValueProvider with defineProvider(). |
| [`DiagnosticContextValue`](#diagnosticcontextvalue) | `type` | Public | Union of primitive metadata types permitted inside RovixError diagnostic context records. |
| [`DisposableResource`](#disposableresource) | `interface` | Public | Named cleanup unit registered during initialization and disposed sequentially in reverse order during rollback or shutdown. |
| [`FactoryProvider`](#factoryprovider) | `interface` | Public | Normalized provider definition constructing an instance via a factory function. |
| [`FeatureActionError`](#featureactionerror) | `class` | Public | Feature compilation error thrown when a declarative route references a missing or non-callable controller method. |
| [`FeatureCycleError`](#featurecycleerror) | `class` | Public | Feature graph error thrown when features form a circular dependency chain. |
| [`FeatureDefinition`](#featuredefinition) | `interface` | Public | Module contract encapsulating feature providers, cross-feature exports/dependencies, middleware, routes, context builder, and lifecycle hooks. |
| [`FeatureDuplicateError`](#featureduplicateerror) | `class` | Public | Feature registration error thrown when two active features share the same name. |
| [`FeatureHandlerContext`](#featurehandlercontext) | `type` | Public | Helper type augmenting a root request context type with a typed readonly context slice from FeatureDefinition.context. |
| [`FeatureOverride`](#featureoverride) | `type` | Public | Override instruction to either disable a named feature or replace it with another FeatureDefinition. |
| [`FeatureOverrideError`](#featureoverrideerror) | `class` | Public | Feature error subclass representing missing feature override targets. |
| [`FeatureRoutesDefinition`](#featureroutesdefinition) | `type` | Public | Union of declarative FeatureRoutesMap objects or callback route configurators. |
| [`FeatureRoutesMap`](#featureroutesmap) | `type` | Public | Declarative route table object mapping 'METHOD /path' entries to handlers, action names, or route option objects. |
| [`FeatureVisibilityError`](#featurevisibilityerror) | `class` | Public | Feature encapsulation error thrown when a feature consumes an unexported or undeclared peer feature provider. |
| [`GraphBuilderOptions`](#graphbuilderoptions) | `interface` | Public | Input options accepted by ProviderGraphBuilder.build(). |
| [`isLifecycleTransitionAllowed`](#islifecycletransitionallowed) | `function` | Public | Checks whether transitioning an application between two ApplicationState values is valid. |
| [`isToken`](#istoken) | `function` | Public | Runtime type guard checking whether an unknown value is a branded Rovix Token object. |
| [`LifecycleStateError`](#lifecyclestateerror) | `class` | Public | Lifecycle error thrown when an invalid application operation or state transition is attempted. |
| [`ProviderBase`](#providerbase) | `interface` | Public | Shared base metadata interface for class and factory provider definitions. |
| [`ProviderCycleError`](#providercycleerror) | `class` | Public | DI graph error thrown when provider dependencies contain a cycle. |
| [`ProviderDefinition`](#providerdefinition) | `type` | Public | Union of all normalized provider definition shapes consumed by ProviderGraphBuilder and ApplicationOptions. |
| [`ProviderDuplicateError`](#providerduplicateerror) | `class` | Public | DI graph error thrown when multiple providers register the same token. |
| [`ProviderGraphBuilder`](#providergraphbuilder) | `class` | Public | Validates features, providers, overrides, visibility boundaries, cycles, and scope rules, producing a CompiledProviderGraph. |
| [`ProviderLifecycle`](#providerlifecycle) | `interface` | Public | Optional startup initialization and teardown disposal hooks attachable to value, class, and factory providers. |
| [`ProviderMetadataError`](#providermetadataerror) | `class` | Public | DI error thrown when a class provider with constructor parameters lacks dependency injection metadata. |
| [`ProviderMissingError`](#providermissingerror) | `class` | Public | DI error thrown when a requested or depended-upon provider token cannot be found or resolved. |
| [`ProviderOverride`](#provideroverride) | `type` | Public | Override instruction replacing a provider token with a new class, factory, or value binding. |
| [`ProviderOverrideError`](#provideroverrideerror) | `class` | Public | DI error thrown when an override attempts to replace a provider marked final: true. |
| [`ProviderScope`](#providerscope) | `type` | Public | Union of DI lifetime scopes supported by RovixJS providers. |
| [`ProviderScopeError`](#providerscopeerror) | `class` | Public | DI error thrown when provider scope rules are violated at compile time or resolution time. |
| [`ProviderToken`](#providertoken) | `type` | Public | Union of all valid DI lookup keys accepted by containers and provider definitions. |
| [`RequestScopeContainer`](#requestscopecontainer) | `interface` | Public | Scoped container created per request that caches request-scoped instances and disposes them when finished. |
| [`ResourceCleanupTimeoutError`](#resourcecleanuptimeouterror) | `class` | Public | Resource error recorded inside CleanupFailure when a resource disposer exceeds the rollback or shutdown deadline. |
| [`ResourceRegistrationError`](#resourceregistrationerror) | `class` | Public | Resource error thrown when registering an invalid resource name or registering after cleanup has started. |
| [`RovixDiagnostic`](#rovixdiagnostic) | `interface` | Public | Serializable diagnostic snapshot produced by RovixError.toDiagnostic(), toJSON(), and Node inspect. |
| [`RovixError`](#rovixerror) | `class` | Public | Common metadata-only base Error class for all core framework failures. |
| [`RovixErrorCategory`](#rovixerrorcategory) | `type` | Public | Union of error subsystem categories used by RovixError and RovixDiagnostic. |
| [`Token`](#token) | `interface` | Public | Branded opaque token record produced by createToken<T> carrying a phantom type parameter and readable description. |
| [`tokenName`](#tokenname) | `function` | Public | Formats any ProviderToken into a readable string for logs and diagnostic errors. |
| [`ValueProvider`](#valueprovider) | `interface` | Public | Normalized provider definition binding a precomputed constant or instance directly to a token. |

### `AliasProvider`

- **Import:** `import type { AliasProvider } from "@rovixjs-internal/core";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Normalized provider definition mapping one ProviderToken as an alias to another existing ProviderToken.
- **Behavior & Lifecycle:** Treated as 'singleton' scope in CompiledProviderGraph and ProviderGraphBuilder.

```ts
export interface AliasProvider<T = unknown> {
    readonly final?: boolean;
    readonly kind: "alias";
    readonly token: ProviderToken<T>;
    readonly useExisting: ProviderToken<T>;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `final` | Optional | `boolean` | Optional boolean preventing overrides. |
| `kind` | Required | `"alias"` | Literal 'alias'. |
| `token` | Required | `ProviderToken<T>` | Alias ProviderToken<T>. |
| `useExisting` | Required | `ProviderToken<T>` | Target ProviderToken<T> resolved as dependency. |

**Related APIs:** [`DefineAliasProviderOptions`](#definealiasprovideroptions) · [`ProviderDefinition`](#providerdefinition) · [`defineProvider`](#defineprovider)

### `ApplicationContainer`

- **Import:** `import type { ApplicationContainer } from "@rovixjs-internal/core";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Root dependency injection container interface extending Container with per-request scope creation.
- **Behavior & Lifecycle:** Implemented by CompiledProviderGraph and exposed as CoreApplication.container after graph compilation.
- **Errors & Edge Cases:** get() throws ProviderMissingError if uninitialized or unregistered, or ProviderScopeError for request-scoped tokens.

```ts
export interface ApplicationContainer extends Container {
    createRequestScope(): RequestScopeContainer;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `createRequestScope` | Required | `() => RequestScopeContainer` | Creates an isolated child RequestScopeContainer for resolving request-scoped providers. |

**Related APIs:** [`Container`](#container) · [`RequestScopeContainer`](#requestscopecontainer) · [`CompiledProviderGraph`](#compiledprovidergraph)

### `ApplicationInitializationContext`

- **Import:** `import type { ApplicationInitializationContext } from "@rovixjs-internal/core";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Context passed to ApplicationOptions.initialize after configuration, providers, compiled routes, and feature initialize hooks succeed.
- **Behavior & Lifecycle:** Resources registered here are disposed in LIFO order by ResourceManager on startup failure rollback or shutdown.
- **Errors & Edge Cases:** Calling registerResource after cleanup begins or with an invalid name throws ResourceRegistrationError.

```ts
export interface ApplicationInitializationContext<T> {
    readonly configuration: ConfigurationSnapshot<T>;
    readonly container: ApplicationContainer;
    readonly registerResource: (resource: DisposableResource) => void;
    readonly routes: readonly CompiledFeatureRoute[];
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `configuration` | Required | `ConfigurationSnapshot<T>` | Readonly ConfigurationSnapshot<T> produced for the application. |
| `container` | Required | `ApplicationContainer` | Initialized ApplicationContainer (CompiledProviderGraph). |
| `registerResource` | Required | `(resource: DisposableResource) => void` | Callback (resource: DisposableResource) => void registering cleanup hooks for rollback and shutdown. |
| `routes` | Required | `readonly CompiledFeatureRoute[]` | Readonly array of CompiledFeatureRoute entries compiled from active features. |

**Related APIs:** [`ApplicationOptions`](#applicationoptions) · [`createApplication`](#createapplication) · [`ConfigurationSnapshot`](#configurationsnapshot) · [`ApplicationContainer`](#applicationcontainer) · [`DisposableResource`](#disposableresource) · [`CompiledFeatureRoute`](#compiledfeatureroute)

### `ApplicationInitializationError`

- **Import:** `import { ApplicationInitializationError } from "@rovixjs-internal/core";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Lifecycle error thrown when application startup fails, capturing the primary cause and any rollback cleanup failures.
- **Behavior & Lifecycle:** Sets code='ROVIX_CORE_INITIALIZATION_FAILED', category='lifecycle', context={ cleanupFailureCount }, and freezes cleanupFailures.
- **Errors & Edge Cases:** Constructed and thrown by CoreApplication.initialize() upon startup failure after rollback.

```ts
export declare class ApplicationInitializationError extends RovixError {
    readonly cleanupFailures: readonly CleanupFailure[];
    constructor(cause: unknown, cleanupFailures: readonly CleanupFailure[]);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `cause` | Required | `unknown` | Primary error thrown during initialization. |
| `cleanupFailures` | Required | `readonly CleanupFailure[]` | Readonly array of CleanupFailure entries recorded during startup rollback. |

**Members:**

| Member | Kind | Type / Signature | Description |
| --- | --- | --- | --- |
| `cleanupFailures` | readonly property (required) | `readonly CleanupFailure[]` | Readonly array of CleanupFailure entries recorded during startup rollback. |

**Related APIs:** [`RovixError`](#rovixerror) · [`CleanupFailure`](#cleanupfailure) · [`CoreApplication`](#coreapplication) · [`ApplicationShutdownError`](#applicationshutdownerror)

### `ApplicationOptions`

- **Import:** `import type { ApplicationOptions } from "@rovixjs-internal/core";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Configuration and lifecycle options accepted by createApplication.
- **Behavior & Lifecycle:** Shallow-copied and frozen by createApplication.
- **Errors & Edge Cases:** Non-finite or negative rollbackTimeoutMs or shutdownTimeoutMs causes createApplication to throw RangeError.

```ts
export interface ApplicationOptions<T> {
    readonly configuration: ConfigurationDefinition<T>;
    readonly features?: readonly FeatureDefinition[] | undefined;
    readonly initialize?: ((context: ApplicationInitializationContext<T>) => Promise<void> | void) | undefined;
    readonly logger?: CoreLogger | undefined;
    readonly overrides?: readonly ApplicationOverride[] | undefined;
    readonly providers?: readonly (ClassConstructor | ProviderDefinition)[] | undefined;
    readonly rollbackTimeoutMs?: number | undefined;
    readonly shutdownTimeoutMs?: number | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `configuration` | Required | `ConfigurationDefinition<T>` | Required ConfigurationDefinition<T> used to merge, validate, and snapshot config. |
| `features` | Optional | `readonly FeatureDefinition[] \| undefined` | Optional readonly FeatureDefinition[] modules. |
| `initialize` | Optional | `((context: ApplicationInitializationContext<T>) => Promise<void> \| void) \| undefined` | Optional (context: ApplicationInitializationContext<T>) => Promise<void> \| void startup hook. |
| `logger` | Optional | `CoreLogger \| undefined` | Optional CoreLogger receiving frozen lifecycle and cleanup failure events. |
| `overrides` | Optional | `readonly ApplicationOverride[] \| undefined` | Optional readonly ApplicationOverride[] for disabling/replacing features or replacing providers. |
| `providers` | Optional | `readonly (ClassConstructor \| ProviderDefinition)[] \| undefined` | Optional readonly (ClassConstructor \| ProviderDefinition)[] root DI bindings. |
| `rollbackTimeoutMs` | Optional | `number \| undefined` | Optional finite non-negative cleanup deadline on failed initialize (default 10000). |
| `shutdownTimeoutMs` | Optional | `number \| undefined` | Optional finite non-negative cleanup deadline during shutdown (default 10000). |

**Related APIs:** [`createApplication`](#createapplication) · [`CoreApplication`](#coreapplication) · [`ConfigurationDefinition`](#configurationdefinition) · [`FeatureDefinition`](#featuredefinition) · [`ApplicationOverride`](#applicationoverride) · [`ProviderDefinition`](#providerdefinition) · [`CoreLogger`](#corelogger)

### `ApplicationOverride`

- **Import:** `import type { ApplicationOverride } from "@rovixjs-internal/core";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Union type of feature-level and provider-level overrides accepted by ApplicationOptions and GraphBuilderOptions.
- **Behavior & Lifecycle:** Combines FeatureOverride and ProviderOverride.

```ts
export type ApplicationOverride = FeatureOverride | ProviderOverride;
```

**Related APIs:** [`FeatureOverride`](#featureoverride) · [`ProviderOverride`](#provideroverride) · [`ApplicationOptions`](#applicationoptions) · [`GraphBuilderOptions`](#graphbuilderoptions)

### `ApplicationShutdownError`

- **Import:** `import { ApplicationShutdownError } from "@rovixjs-internal/core";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Lifecycle error thrown when one or more resources fail or time out during application shutdown.
- **Behavior & Lifecycle:** Sets code='ROVIX_CORE_SHUTDOWN_FAILED', category='lifecycle', cause=cleanupFailures[0]?.cause, context={ cleanupFailureCount }, and freezes cleanupFailures.
- **Errors & Edge Cases:** Constructed and thrown by CoreApplication.shutdown() when cleanupFailures.length > 0.

```ts
export declare class ApplicationShutdownError extends RovixError {
    readonly cleanupFailures: readonly CleanupFailure[];
    constructor(cleanupFailures: readonly CleanupFailure[]);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `cleanupFailures` | Required | `readonly CleanupFailure[]` | Non-empty readonly array of CleanupFailure entries from ResourceManager.disposeAll. |

**Members:**

| Member | Kind | Type / Signature | Description |
| --- | --- | --- | --- |
| `cleanupFailures` | readonly property (required) | `readonly CleanupFailure[]` | Non-empty readonly array of CleanupFailure entries from ResourceManager.disposeAll. |

**Related APIs:** [`RovixError`](#rovixerror) · [`CleanupFailure`](#cleanupfailure) · [`CoreApplication`](#coreapplication) · [`ApplicationInitializationError`](#applicationinitializationerror)

### `ApplicationState`

- **Import:** `import type { ApplicationState } from "@rovixjs-internal/core";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Union of valid states in the RovixJS core application lifecycle state machine.
- **Behavior & Lifecycle:** Values are 'created' | 'initializing' | 'ready' | 'shuttingDown' | 'stopped' | 'failed'.

```ts
export type ApplicationState = "created" | "initializing" | "ready" | "shuttingDown" | "stopped" | "failed";
```

**Related APIs:** [`isLifecycleTransitionAllowed`](#islifecycletransitionallowed) · [`CoreApplication`](#coreapplication) · [`LifecycleStateError`](#lifecyclestateerror)

### `ClassConstructor`

- **Import:** `import type { ClassConstructor } from "@rovixjs-internal/core";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Constructor type representing a class usable both as a DI token and instantiable target.
- **Behavior & Lifecycle:** Declared as new (...arguments_: never[]) => T.

```ts
export type ClassConstructor<T = unknown> = new (...arguments_: never[]) => T;
```

**Related APIs:** [`ProviderToken`](#providertoken) · [`ClassProvider`](#classprovider) · [`FeatureRoutesMap`](#featureroutesmap) · [`ApplicationOptions`](#applicationoptions)

### `ClassProvider`

- **Import:** `import type { ClassProvider } from "@rovixjs-internal/core";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Normalized provider definition instantiating a class constructor with injected dependencies.
- **Behavior & Lifecycle:** Extends ProviderBase<T>. Defaults scope to 'singleton'; falls back to static inject property on useClass if inject is omitted.

```ts
export interface ClassProvider<T = unknown> extends ProviderBase<T> {
    readonly kind: "class";
    readonly useClass: ClassConstructor<T>;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `kind` | Required | `"class"` | Literal 'class'. |
| `useClass` | Required | `ClassConstructor<T>` | ClassConstructor<T> instantiated via Reflect.construct. |

**Related APIs:** [`DefineClassProviderOptions`](#defineclassprovideroptions) · [`ProviderBase`](#providerbase) · [`ProviderDefinition`](#providerdefinition) · [`defineProvider`](#defineprovider)

### `CleanupFailure`

- **Import:** `import type { CleanupFailure } from "@rovixjs-internal/core";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Frozen record describing a single resource disposal error or timeout during rollback or shutdown.
- **Behavior & Lifecycle:** Stored in frozen arrays on ApplicationInitializationError and ApplicationShutdownError.

```ts
export interface CleanupFailure {
    readonly cause: unknown;
    readonly resource: string;
    readonly timedOut: boolean;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `cause` | Required | `unknown` | Error thrown by resource.dispose or ResourceCleanupTimeoutError. |
| `resource` | Required | `string` | Name of the DisposableResource that failed. |
| `timedOut` | Required | `boolean` | True if the failure resulted from exceeding the disposal deadline. |

**Related APIs:** [`ApplicationInitializationError`](#applicationinitializationerror) · [`ApplicationShutdownError`](#applicationshutdownerror) · [`ResourceCleanupTimeoutError`](#resourcecleanuptimeouterror) · [`DisposableResource`](#disposableresource)

### `CompiledFeatureRoute`

- **Import:** `import type { CompiledFeatureRoute } from "@rovixjs-internal/core";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Normalized, immutable route entry produced by compileFeatureRoutes for mounting into an HTTP router.
- **Behavior & Lifecycle:** Returned as frozen objects inside a frozen array from compileFeatureRoutes and CoreApplication.routes.

```ts
export interface CompiledFeatureRoute {
    readonly action?: string;
    readonly controller?: ClassConstructor;
    readonly feature: string;
    readonly handler: (context: unknown) => unknown;
    readonly method: string;
    readonly middleware: readonly unknown[];
    readonly path: string;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `action` | Optional | `string` | Optional controller method name when bound to a controller action. |
| `controller` | Optional | `ClassConstructor` | Optional controller ClassConstructor. |
| `feature` | Required | `string` | Declaring feature name. |
| `handler` | Required | `(context: unknown) => unknown` | Bound handler function (context: unknown) => unknown. |
| `method` | Required | `string` | Uppercased HTTP method string. |
| `middleware` | Required | `readonly unknown[]` | Frozen readonly unknown[] combining feature.middleware followed by route middleware. |
| `path` | Required | `string` | Normalized route path combining prefix and subpath. |

**Related APIs:** [`compileFeatureRoutes`](#compilefeatureroutes) · [`CoreApplication`](#coreapplication) · [`ApplicationInitializationContext`](#applicationinitializationcontext)

### `CompiledProviderGraph`

- **Import:** `import { CompiledProviderGraph } from "@rovixjs-internal/core";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Compiled dependency injection container executing topological singleton initialization, synchronous resolution, and per-request scoping.
- **Behavior & Lifecycle:** Implements ApplicationContainer. initialize(resources) takes the internal ResourceManager class (not exported from index.ts), awaits async singleton factories and initialize hooks in topological order, registers singleton dispose hooks on resources, and is idempotent. get() resolves cached singletons or constructs transients synchronously; createRequestScope() returns an isolated RequestScopeContainer whose get() constructs request-scoped providers synchronously.
- **Errors & Edge Cases:** Throws ProviderMissingError if initialize() encounters a missing definition, if get() is called before initialization completes or for an unknown token, or if RequestScopeContainer.get() is called after disposal; throws ProviderScopeError if resolving a request-scoped token from the root container.

```ts
export declare class CompiledProviderGraph implements ApplicationContainer {
    #private;
    constructor(definitions: ReadonlyMap<ProviderToken, ProviderDefinition>, order: readonly ProviderToken[]);
    get initializationOrder(): readonly string[];
    initialize(resources: ResourceManager): Promise<void>;
    has(token: ProviderToken): boolean;
    get<T>(token: ProviderToken<T>): T;
    createRequestScope(): RequestScopeContainer;
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `definitions` | Required | `ReadonlyMap<ProviderToken, ProviderDefinition>` | ReadonlyMap<ProviderToken, ProviderDefinition> of compiled providers. |
| `order` | Required | `readonly ProviderToken[]` | Topologically sorted readonly ProviderToken[] initialization order. |

**Members:**

| Member | Kind | Type / Signature | Description |
| --- | --- | --- | --- |
| `initializationOrder` | getter | `readonly string[]` | Frozen topological list of initialized provider names/identifiers. |
| `initialize` | method | `initialize(resources: ResourceManager): Promise<void>` | Initializes every singleton provider in dependency order and registers disposers onto ResourceManager. |
| `has` | method | `has(token: ProviderToken): boolean` | Checks whether a provider token is registered in this compiled container graph. |
| `get` | method | `get<T>(token: ProviderToken<T>): T` | Resolves an initialized singleton or transient provider synchronously by token. |
| `createRequestScope` | method | `createRequestScope(): RequestScopeContainer` | Creates a disposable child RequestScopeContainer for request-scoped providers. |

**Related APIs:** [`ProviderGraphBuilder`](#providergraphbuilder) · [`ApplicationContainer`](#applicationcontainer) · [`RequestScopeContainer`](#requestscopecontainer) · [`ProviderMissingError`](#providermissingerror) · [`ProviderScopeError`](#providerscopeerror)

### `compileFeatureRoutes`

- **Import:** `import { compileFeatureRoutes } from "@rovixjs-internal/core";`
- **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented
- **Purpose:** Compiles declarative FeatureRoutesMap tables from active features into frozen CompiledFeatureRoute descriptors bound to a DI container.
- **Behavior & Lifecycle:** Skips features with undefined or function-form routes. Evaluates feature.context(container) and resolves routes.controller once per feature. Parses 'METHOD /path' keys, normalizes prefix + subpath, prepends feature.middleware before route middleware, binds controller methods to the controller instance, or wraps functional handlers via Object.create(base) with { context: featureContext } plus spread featureContext properties when featureContext is defined.
- **Returns:** Frozen readonly CompiledFeatureRoute[] array ready for router registration.
- **Errors & Edge Cases:** Throws TypeError on malformed 'METHOD /path' keys or routes lacking both controller action and handler function; throws FeatureActionError if controller[action] is not a function; propagates container.get() errors.

```ts
export declare function compileFeatureRoutes(features: readonly FeatureDefinition[], container: Container): readonly CompiledFeatureRoute[];
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `features` | Required | `readonly FeatureDefinition[]` | Readonly array of FeatureDefinition instances. |
| `container` | Required | `Container` | Container used to evaluate feature.context and resolve route controllers. |

**Related APIs:** [`defineFeature`](#definefeature) · [`CompiledFeatureRoute`](#compiledfeatureroute) · [`FeatureDefinition`](#featuredefinition) · [`FeatureRoutesMap`](#featureroutesmap) · [`FeatureActionError`](#featureactionerror)

### `ConfigurationDefinition`

- **Import:** `import type { ConfigurationDefinition } from "@rovixjs-internal/core";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Declarative specification describing configuration defaults, raw input, validation function, and secret redaction paths.
- **Behavior & Lifecycle:** Consumed by createConfigurationSnapshot during application startup.
- **Errors & Edge Cases:** Errors from validate are wrapped in ConfigurationValidationError; invalid data shapes raise ConfigurationValueError.

```ts
export interface ConfigurationDefinition<T> {
    readonly defaults?: unknown;
    readonly input?: unknown;
    readonly secretPaths?: readonly ConfigurationPath[];
    readonly validate: (input: unknown) => Promise<T> | T;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `defaults` | Optional | `unknown` | Optional base value merged recursively when both defaults and input are plain records. |
| `input` | Optional | `unknown` | Optional overriding configuration input. |
| `secretPaths` | Optional | `readonly ConfigurationPath[]` | Optional readonly ConfigurationPath[] redacted in redacted() and toJSON(). |
| `validate` | Required | `(input: unknown) => Promise<T> \| T` | Required (input: unknown) => Promise<T> \| T function producing validated config. |

**Related APIs:** [`createConfigurationSnapshot`](#createconfigurationsnapshot) · [`ConfigurationSnapshot`](#configurationsnapshot) · [`ConfigurationPath`](#configurationpath) · [`ApplicationOptions`](#applicationoptions)

### `ConfigurationPath`

- **Import:** `import type { ConfigurationPath } from "@rovixjs-internal/core";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Readonly path tuple/array of string keys and numeric indices locating a nested value in a configuration object.
- **Behavior & Lifecycle:** Used in ConfigurationDefinition.secretPaths; root path [] is disallowed.
- **Errors & Edge Cases:** Empty paths or invalid segments throw ConfigurationValueError in ConfigurationSnapshot.

```ts
export type ConfigurationPath = readonly ConfigurationPathSegment[];
```

**Related APIs:** [`ConfigurationPathSegment`](#configurationpathsegment) · [`ConfigurationDefinition`](#configurationdefinition) · [`ConfigurationSnapshot`](#configurationsnapshot) · [`ConfigurationValueError`](#configurationvalueerror)

### `ConfigurationPathSegment`

- **Import:** `import type { ConfigurationPathSegment } from "@rovixjs-internal/core";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Single step (object property name or array index) within a ConfigurationPath.
- **Behavior & Lifecycle:** Number segments in secretPaths must be non-negative integers; string segments cannot be '__proto__', 'constructor', or 'prototype'.
- **Errors & Edge Cases:** Invalid segments in secretPaths throw ConfigurationValueError.

```ts
export type ConfigurationPathSegment = number | string;
```

**Related APIs:** [`ConfigurationPath`](#configurationpath) · [`ConfigurationSnapshot`](#configurationsnapshot)

### `ConfigurationSnapshot`

- **Import:** `import { ConfigurationSnapshot } from "@rovixjs-internal/core";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Immutable, deeply frozen configuration container that protects runtime reads via get() and redacts sensitive paths on serialization.
- **Behavior & Lifecycle:** Constructor deep-clones value, deep-freezes the clone, validates/freezes secretPaths, and freezes the snapshot instance. get() returns DeepReadonly<T>; redacted() returns a frozen deep clone with existing secretPaths overwritten to '[REDACTED]'; toJSON() calls redacted().
- **Errors & Edge Cases:** Throws ConfigurationValueError on cycles, non-plain objects, non-data properties (getters/setters), functions/symbols/bigints, forbidden keys ('__proto__', 'constructor', 'prototype'), empty secret paths, or invalid path segments.

```ts
export declare class ConfigurationSnapshot<T> {
    #private;
    constructor(value: T, secretPaths?: readonly ConfigurationPath[]);
    get(): DeepReadonly<T>;
    redacted(): unknown;
    toJSON(): unknown;
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `value` | Required | `T` | Validated configuration data containing only primitives (boolean, number, string, null, undefined), arrays, and plain objects without cycles or forbidden keys. |
| `secretPaths` | Optional | `readonly ConfigurationPath[]` | Optional readonly ConfigurationPath[] (default []) specifying non-empty paths redacted to '[REDACTED]' by redacted() and toJSON(). |

**Members:**

| Member | Kind | Type / Signature | Description |
| --- | --- | --- | --- |
| `get` | method | `get(): DeepReadonly<T>` | Returns the deeply frozen validated configuration value (DeepReadonly<T>). |
| `redacted` | method | `redacted(): unknown` | Returns a deep clone with configured secretPaths masked as "[REDACTED]". |
| `toJSON` | method | `toJSON(): unknown` | Delegates to redacted() so JSON.stringify(snapshot) never leaks configured secrets. |

**Example:**

```ts
import { ConfigurationSnapshot } from "@rovixjs-internal/core";

const snapshot = new ConfigurationSnapshot(
  { port: 3000, apiKey: "secret-key" },
  [["apiKey"]],
);
const port = snapshot.get().port;
const safeJson = JSON.stringify(snapshot);
```

**Related APIs:** [`createConfigurationSnapshot`](#createconfigurationsnapshot) · [`ConfigurationDefinition`](#configurationdefinition) · [`ConfigurationPath`](#configurationpath) · [`DeepReadonly`](#deepreadonly) · [`ConfigurationValueError`](#configurationvalueerror)

### `ConfigurationValidationError`

- **Import:** `import { ConfigurationValidationError } from "@rovixjs-internal/core";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Error thrown when ConfigurationDefinition.validate throws or rejects.
- **Behavior & Lifecycle:** Sets code='ROVIX_CORE_CONFIGURATION_INVALID', category='configuration', message='Configuration validation failed.', and attaches cause without exposing configuration values.
- **Errors & Edge Cases:** Thrown by createConfigurationSnapshot when definition.validate fails.

```ts
export declare class ConfigurationValidationError extends RovixError {
    constructor(cause: unknown);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `cause` | Required | `unknown` | Underlying validation error or rejection reason. |

**Related APIs:** [`RovixError`](#rovixerror) · [`createConfigurationSnapshot`](#createconfigurationsnapshot) · [`ConfigurationDefinition`](#configurationdefinition) · [`ConfigurationValueError`](#configurationvalueerror)

### `ConfigurationValueError`

- **Import:** `import { ConfigurationValueError } from "@rovixjs-internal/core";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Error thrown when configuration input, validated data, or secretPaths violate structural or safety constraints.
- **Behavior & Lifecycle:** Sets code='ROVIX_CORE_CONFIGURATION_VALUE_INVALID', category='configuration', and context={ path }.
- **Errors & Edge Cases:** Thrown by ConfigurationSnapshot and createConfigurationSnapshot on forbidden keys, cycles, non-plain objects, accessors, unsupported primitives, or invalid secretPaths.

```ts
export declare class ConfigurationValueError extends RovixError {
    constructor(path: string, reason: string, cause?: unknown);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `path` | Required | `string` | Formatted configuration path (e.g. 'db.host', '[0]', '<root>', or '<secret path>'). |
| `reason` | Required | `string` | Metadata description of the violation without sensitive values. |
| `cause` | Optional | `unknown` | Optional underlying error when wrapping unexpected read/snapshot failures. |

**Related APIs:** [`RovixError`](#rovixerror) · [`ConfigurationSnapshot`](#configurationsnapshot) · [`createConfigurationSnapshot`](#createconfigurationsnapshot) · [`ConfigurationValidationError`](#configurationvalidationerror)

### `Container`

- **Import:** `import type { Container } from "@rovixjs-internal/core";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Minimal dependency lookup contract for resolving and checking registered provider tokens.
- **Behavior & Lifecycle:** Used across feature context builders, initialize/dispose hooks, ApplicationContainer, and RequestScopeContainer.
- **Errors & Edge Cases:** get() throws ProviderMissingError or ProviderScopeError when a token cannot be resolved in the current container.

```ts
export interface Container {
    get<T>(token: ProviderToken<T>): T;
    has(token: ProviderToken): boolean;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `get` | Required | `<T>(token: ProviderToken<T>) => T` | Resolves the registered value or instance for the given ProviderToken. |
| `has` | Required | `(token: ProviderToken) => boolean` | Returns true if a provider for token exists in this container. |

**Related APIs:** [`ApplicationContainer`](#applicationcontainer) · [`RequestScopeContainer`](#requestscopecontainer) · [`ProviderToken`](#providertoken) · [`CompiledProviderGraph`](#compiledprovidergraph)

### `CoreApplication`

- **Import:** `import type { CoreApplication } from "@rovixjs-internal/core";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Engine-neutral application interface exposing lifecycle state, configuration snapshot, DI container, compiled feature routes, and initialize/shutdown controls.
- **Behavior & Lifecycle:** initialize() transitions created -> initializing -> ready (idempotent while initializing/ready) in order: config snapshot -> legacy internalProviders if present -> ProviderGraphBuilder.build -> graph.initialize -> compileFeatureRoutes -> feature initialize/dispose registration -> options.initialize. On error, disposes registered resources within rollbackTimeoutMs, sets failure, transitions to failed, and rethrows ApplicationInitializationError. shutdown() awaits in-flight initialization, skips disposal if already stopped or rolled back, transitions to shuttingDown, disposes resources within shutdownTimeoutMs, and transitions to stopped or failed.
- **Errors & Edge Cases:** initialize() rejects with LifecycleStateError if state is not created/initializing/ready, or ApplicationInitializationError on failure; shutdown() rejects with ApplicationShutdownError if any cleanup fails or times out.

```ts
export interface CoreApplication<T> {
    readonly configuration: ConfigurationSnapshot<T> | undefined;
    readonly container: ApplicationContainer | undefined;
    readonly failure: ApplicationInitializationError | ApplicationShutdownError | undefined;
    readonly routes: readonly CompiledFeatureRoute[];
    readonly state: ApplicationState;
    initialize(): Promise<void>;
    shutdown(): Promise<void>;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `configuration` | Required | `ConfigurationSnapshot<T> \| undefined` | Initialized ConfigurationSnapshot<T> once initialize() configures settings, or undefined beforehand. |
| `container` | Required | `ApplicationContainer \| undefined` | Initialized ApplicationContainer once DI setup completes, or undefined. |
| `failure` | Required | `ApplicationInitializationError \| ApplicationShutdownError \| undefined` | Captured ApplicationInitializationError or ApplicationShutdownError when lifecycle enters "failed". |
| `routes` | Required | `readonly CompiledFeatureRoute[]` | Frozen array of CompiledFeatureRoute definitions compiled during initialize(). |
| `state` | Required | `ApplicationState` | Current transactional lifecycle state (created \| initializing \| ready \| shuttingDown \| stopped \| failed). |
| `initialize` | Required | `() => Promise<void>` | Boots configuration, DI graph, feature routes, and initialize hook with rollback on failure. |
| `shutdown` | Required | `() => Promise<void>` | Transitions to shuttingDown and disposes registered resources in strict reverse LIFO order. |

**Related APIs:** [`createApplication`](#createapplication) · [`ApplicationOptions`](#applicationoptions) · [`ApplicationState`](#applicationstate) · [`ApplicationInitializationError`](#applicationinitializationerror) · [`ApplicationShutdownError`](#applicationshutdownerror) · [`LifecycleStateError`](#lifecyclestateerror)

### `CoreLogEvent`

- **Import:** `import type { CoreLogEvent } from "@rovixjs-internal/core";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Structured log payload emitted by CoreApplication during startup, rollback, and shutdown transitions.
- **Behavior & Lifecycle:** Shallow-copied and frozen before passing to CoreLogger methods.

```ts
export interface CoreLogEvent {
    readonly diagnostic?: RovixDiagnostic;
    readonly event: string;
    readonly resource?: string;
    readonly state?: string;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `diagnostic` | Optional | `RovixDiagnostic` | Optional RovixDiagnostic included on rollback/shutdown cleanup warnings and fatal lifecycle errors. |
| `event` | Required | `string` | Required dot-delimited event identifier string (e.g. 'core.lifecycle.initialization.ready'). |
| `resource` | Optional | `string` | Optional DisposableResource name associated with a cleanup failure. |
| `state` | Optional | `string` | Optional current ApplicationState string. |

**Related APIs:** [`CoreLogger`](#corelogger) · [`RovixDiagnostic`](#rovixdiagnostic) · [`ApplicationOptions`](#applicationoptions)

### `CoreLogger`

- **Import:** `import type { CoreLogger } from "@rovixjs-internal/core";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Minimal structured logger adapter interface accepted by ApplicationOptions.logger.
- **Behavior & Lifecycle:** Errors thrown by logger methods are caught and ignored so logging cannot alter lifecycle correctness.

```ts
export interface CoreLogger {
    debug?(event: CoreLogEvent): void;
    error?(event: CoreLogEvent): void;
    info?(event: CoreLogEvent): void;
    warn?(event: CoreLogEvent): void;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `debug` | Optional | `(event: CoreLogEvent) => void` | Optional (event: CoreLogEvent) => void handler. |
| `error` | Optional | `(event: CoreLogEvent) => void` | Optional (event: CoreLogEvent) => void handler. |
| `info` | Optional | `(event: CoreLogEvent) => void` | Optional (event: CoreLogEvent) => void handler. |
| `warn` | Optional | `(event: CoreLogEvent) => void` | Optional (event: CoreLogEvent) => void handler. |

**Related APIs:** [`CoreLogEvent`](#corelogevent) · [`ApplicationOptions`](#applicationoptions)

### `createApplication`

- **Import:** `import { createApplication } from "@rovixjs-internal/core";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Creates an isolated CoreApplication instance managing configuration snapshots, DI graph, feature routes, and resource lifecycle.
- **Behavior & Lifecycle:** Freezes a shallow copy of options with defaulted timeouts; each application maintains private LifecycleMachine, ResourceManager, container, and configuration state.
- **Returns:** CoreApplication<T> initialized in the 'created' state.
- **Errors & Edge Cases:** Throws RangeError synchronously if rollbackTimeoutMs or shutdownTimeoutMs is negative or non-finite.

```ts
export declare function createApplication<T>(options: ApplicationOptions<T>): CoreApplication<T>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `options` | Required | `ApplicationOptions<T>` | ApplicationOptions<T> with required configuration and optional features, providers, overrides, logger, initialize hook, rollbackTimeoutMs (default 10000, finite >= 0), and shutdownTimeoutMs (default 10000, finite >= 0). |

**Example:**

```ts
import { createApplication, createToken, defineProvider, type ProviderDefinition } from "@rovixjs-internal/core";

const GREETING_TOKEN = createToken<string>("GREETING");
const app = createApplication<{ readonly name: string }>({
  configuration: { input: { name: "Rovix" }, validate: (raw) => raw as { readonly name: string } },
  providers: [defineProvider<unknown>({ provide: GREETING_TOKEN, useValue: "Hello" }) as ProviderDefinition],
});

await app.initialize();
console.log(app.container?.get(GREETING_TOKEN), app.configuration?.get().name);
await app.shutdown();
```

**Related APIs:** [`ApplicationOptions`](#applicationoptions) · [`CoreApplication`](#coreapplication) · [`ApplicationInitializationContext`](#applicationinitializationcontext) · [`LifecycleStateError`](#lifecyclestateerror)

### `createConfigurationSnapshot`

- **Import:** `import { createConfigurationSnapshot } from "@rovixjs-internal/core";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Merges defaults with input, runs async or sync validation, and wraps the result in a frozen ConfigurationSnapshot.
- **Behavior & Lifecycle:** Recursively deep-merges plain-object defaults and input (when input is undefined, clones defaults; when either is not a plain object, input replaces defaults), passes the clone to await definition.validate(merged), and constructs ConfigurationSnapshot(validated, definition.secretPaths).
- **Returns:** Promise<ConfigurationSnapshot<T>> holding the validated, deep-frozen configuration.
- **Errors & Edge Cases:** Throws ConfigurationValueError if defaults/input/validated/secretPaths contain unsafe structures or keys (wrapping non-ConfigurationValueError read/snapshot exceptions), and ConfigurationValidationError if definition.validate throws or rejects.

```ts
export declare function createConfigurationSnapshot<T>(definition: ConfigurationDefinition<T>): Promise<ConfigurationSnapshot<T>>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `definition` | Required | `ConfigurationDefinition<T>` | ConfigurationDefinition<T> with optional defaults, input, secretPaths, and required validate function. |

**Example:**

```ts
import { createConfigurationSnapshot } from "@rovixjs-internal/core";

const snapshot = await createConfigurationSnapshot({
  defaults: { port: 3000 },
  input: { port: 8080, apiKey: "secret-key" },
  secretPaths: [["apiKey"]],
  validate: (v) => v as { readonly port: number; readonly apiKey: string },
});
console.log(snapshot.get().port, snapshot.redacted());
```

**Related APIs:** [`ConfigurationSnapshot`](#configurationsnapshot) · [`ConfigurationDefinition`](#configurationdefinition) · [`ConfigurationValidationError`](#configurationvalidationerror) · [`ConfigurationValueError`](#configurationvalueerror)

### `createToken`

- **Import:** `import { createToken } from "@rovixjs-internal/core";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Creates a unique, frozen, branded DI token carrying static type T without string-key collisions.
- **Behavior & Lifecycle:** Two calls with identical descriptions return distinct object identities.
- **Returns:** Frozen Token<T> branded with Symbol.for('rovix.token').
- **Errors & Edge Cases:** Throws TypeError ('Token description must be a non-empty string.') if description is not a string or trims to empty.

```ts
export declare function createToken<T>(description: string): Token<T>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `description` | Required | `string` | Non-empty string label used for diagnostics and tokenName(). |

**Example:**

```ts
import { createToken, isToken, tokenName } from "@rovixjs-internal/core";

export interface Mailer { send(to: string): Promise<void>; }
export const MAILER_TOKEN = createToken<Mailer>("Mailer");
console.log(isToken(MAILER_TOKEN), tokenName(MAILER_TOKEN));
```

**Related APIs:** [`Token`](#token) · [`isToken`](#istoken) · [`tokenName`](#tokenname) · [`ProviderToken`](#providertoken)

### `DeepReadonly`

- **Import:** `import type { DeepReadonly } from "@rovixjs-internal/core";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Recursive TypeScript utility type marking object properties and arrays readonly while leaving functions unchanged.
- **Behavior & Lifecycle:** Matches the runtime deep-freezing performed by ConfigurationSnapshot.

```ts
export type DeepReadonly<T> = T extends (...arguments_: never[]) => unknown ? T : T extends readonly (infer Element)[] ? readonly DeepReadonly<Element>[] : T extends object ? {
    readonly [Key in keyof T]: DeepReadonly<T[Key]>;
} : T;
```

**Related APIs:** [`ConfigurationSnapshot`](#configurationsnapshot) · [`createConfigurationSnapshot`](#createconfigurationsnapshot)

### `DefineAliasProviderOptions`

- **Import:** `import type { DefineAliasProviderOptions } from "@rovixjs-internal/core";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Input options for creating an AliasProvider with defineProvider().
- **Behavior & Lifecycle:** Produces an AliasProvider with kind: 'alias'.

```ts
export interface DefineAliasProviderOptions<T> {
    readonly final?: boolean;
    readonly provide: ProviderToken<T>;
    readonly useExisting: ProviderToken<T>;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `final` | Optional | `boolean` | Optional boolean blocking overrides. |
| `provide` | Required | `ProviderToken<T>` | Alias ProviderToken<T>. |
| `useExisting` | Required | `ProviderToken<T>` | Target ProviderToken<T> to forward to. |

**Related APIs:** [`defineProvider`](#defineprovider) · [`AliasProvider`](#aliasprovider) · [`DefineProviderOptions`](#defineprovideroptions)

### `DefineClassProviderOptions`

- **Import:** `import type { DefineClassProviderOptions } from "@rovixjs-internal/core";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Input options for creating a ClassProvider with defineProvider().
- **Behavior & Lifecycle:** Produces a frozen ClassProvider.

```ts
export interface DefineClassProviderOptions<T> extends ProviderLifecycle<T> {
    readonly final?: boolean;
    readonly inject?: readonly ProviderToken[];
    readonly provide: ProviderToken<T>;
    readonly scope?: ProviderScope;
    readonly useClass: ClassConstructor<T>;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `final` | Optional | `boolean` | Optional boolean blocking overrides. |
| `inject` | Optional | `readonly ProviderToken[]` | Optional readonly ProviderToken[] constructor dependencies. |
| `provide` | Required | `ProviderToken<T>` | ProviderToken<T> under which the class is registered. |
| `scope` | Optional | `ProviderScope` | Optional ProviderScope (defaults to 'singleton'). |
| `useClass` | Required | `ClassConstructor<T>` | ClassConstructor<T> to instantiate. |

**Related APIs:** [`defineProvider`](#defineprovider) · [`ClassProvider`](#classprovider) · [`DefineProviderOptions`](#defineprovideroptions) · [`ProviderLifecycle`](#providerlifecycle)

### `DefineFactoryProviderOptions`

- **Import:** `import type { DefineFactoryProviderOptions } from "@rovixjs-internal/core";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Input options for creating a FactoryProvider with defineProvider().
- **Behavior & Lifecycle:** Produces a frozen FactoryProvider.

```ts
export interface DefineFactoryProviderOptions<T> extends ProviderLifecycle<T> {
    readonly factory: (...dependencies: readonly unknown[]) => Promise<T> | T;
    readonly final?: boolean;
    readonly inject?: readonly ProviderToken[];
    readonly provide: ProviderToken<T>;
    readonly scope?: ProviderScope;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `factory` | Required | `(...dependencies: readonly unknown[]) => Promise<T> \| T` | Factory callback receiving resolved inject dependencies and returning T or Promise<T>. |
| `final` | Optional | `boolean` | Optional boolean blocking overrides. |
| `inject` | Optional | `readonly ProviderToken[]` | Optional readonly ProviderToken[] dependencies passed as arguments to factory. |
| `provide` | Required | `ProviderToken<T>` | ProviderToken<T> under which the result is registered. |
| `scope` | Optional | `ProviderScope` | Optional ProviderScope (defaults to 'singleton'). |

**Related APIs:** [`defineProvider`](#defineprovider) · [`FactoryProvider`](#factoryprovider) · [`DefineProviderOptions`](#defineprovideroptions) · [`ProviderLifecycle`](#providerlifecycle)

### `defineFeature`

- **Import:** `import { defineFeature } from "@rovixjs-internal/core";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Validates and freezes a cohesive FeatureDefinition module declaring providers, exports, dependencies, middleware, routes, and lifecycle hooks.
- **Behavior & Lifecycle:** Exposes dependencies via a getter returning a frozen shallow copy so feature references are copied lazily on access.
- **Returns:** Frozen FeatureDefinition<TContext> with frozen shallow copies of exports, middleware, and providers.
- **Errors & Edge Cases:** Throws TypeError if definition.name is not a non-empty trimmed string.

```ts
export declare function defineFeature<TContext = unknown>(definition: FeatureDefinition<TContext>): FeatureDefinition<TContext>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `definition` | Required | `FeatureDefinition<TContext>` | FeatureDefinition<TContext> requiring a non-empty name string. |

**Example:**

```ts
import { createToken, defineFeature, defineProvider, type ProviderDefinition } from "@rovixjs-internal/core";

const CLOCK_TOKEN = createToken<() => number>("Clock");
export const clockFeature = defineFeature({
  name: "clock",
  providers: [
    defineProvider<unknown>({ provide: CLOCK_TOKEN, useValue: () => Date.now() }) as ProviderDefinition,
  ],
  exports: [CLOCK_TOKEN],
});
```

**Related APIs:** [`FeatureDefinition`](#featuredefinition) · [`compileFeatureRoutes`](#compilefeatureroutes) · [`ProviderGraphBuilder`](#providergraphbuilder)

### `defineProvider`

- **Import:** `import { defineProvider } from "@rovixjs-internal/core";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Validates and freezes a typed ProviderDefinition from value, alias, factory, or class options.
- **Behavior & Lifecycle:** Inspects option keys in order: 'useValue' -> value, 'useExisting' -> alias, 'factory' -> factory, 'useClass' -> class.
- **Returns:** Frozen ProviderDefinition<T> object normalized with kind, token, optional frozen inject array, and default scope 'singleton' for factory/class forms.
- **Errors & Edge Cases:** Throws TypeError ('Invalid provider definition options.') if none of the four discriminant properties is present.

```ts
export declare function defineProvider<T>(options: DefineProviderOptions<T>): ProviderDefinition<T>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `options` | Required | `DefineProviderOptions<T>` | DefineProviderOptions<T> in one of four mutually exclusive forms (useValue, useExisting, factory, or useClass). |

**Example:**

```ts
import { createToken, defineProvider, type ProviderDefinition } from "@rovixjs-internal/core";

const PORT_TOKEN = createToken<number>("Port");
const LABEL_TOKEN = createToken<string>("Label");
export const providers: ProviderDefinition[] = [
  defineProvider<unknown>({ provide: PORT_TOKEN, useValue: 3000 }) as ProviderDefinition,
  defineProvider<unknown>({
    provide: LABEL_TOKEN,
    inject: [PORT_TOKEN],
    factory: (port) => `http://127.0.0.1:${String(port)}`,
  }) as ProviderDefinition,
];
```

**Related APIs:** [`DefineProviderOptions`](#defineprovideroptions) · [`ProviderDefinition`](#providerdefinition) · [`ProviderGraphBuilder`](#providergraphbuilder) · [`createToken`](#createtoken)

### `DefineProviderOptions`

- **Import:** `import type { DefineProviderOptions } from "@rovixjs-internal/core";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Discriminated union of all four option shapes accepted by defineProvider().
- **Behavior & Lifecycle:** Unifies DefineAliasProviderOptions<T>, DefineClassProviderOptions<T>, DefineFactoryProviderOptions<T>, and DefineValueProviderOptions<T>.

```ts
export type DefineProviderOptions<T = unknown> = DefineAliasProviderOptions<T> | DefineClassProviderOptions<T> | DefineFactoryProviderOptions<T> | DefineValueProviderOptions<T>;
```

**Related APIs:** [`defineProvider`](#defineprovider) · [`ProviderDefinition`](#providerdefinition)

### `DefineValueProviderOptions`

- **Import:** `import type { DefineValueProviderOptions } from "@rovixjs-internal/core";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Input options for creating a ValueProvider with defineProvider().
- **Behavior & Lifecycle:** Produces a frozen ValueProvider always scoped as 'singleton'.

```ts
export interface DefineValueProviderOptions<T> extends ProviderLifecycle<T> {
    readonly final?: boolean;
    readonly provide: ProviderToken<T>;
    readonly useValue: T;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `final` | Optional | `boolean` | Optional boolean blocking overrides. |
| `provide` | Required | `ProviderToken<T>` | ProviderToken<T>. |
| `useValue` | Required | `T` | Pre-existing value T to bind. |

**Related APIs:** [`defineProvider`](#defineprovider) · [`ValueProvider`](#valueprovider) · [`DefineProviderOptions`](#defineprovideroptions)

### `DiagnosticContextValue`

- **Import:** `import type { DiagnosticContextValue } from "@rovixjs-internal/core";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Union of primitive metadata types permitted inside RovixError diagnostic context records.
- **Behavior & Lifecycle:** Allows only boolean, number, string, or null to avoid leaking arbitrary objects.

```ts
export type DiagnosticContextValue = boolean | number | string | null;
```

**Related APIs:** [`RovixDiagnostic`](#rovixdiagnostic) · [`RovixError`](#rovixerror)

### `DisposableResource`

- **Import:** `import type { DisposableResource } from "@rovixjs-internal/core";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Named cleanup unit registered during initialization and disposed sequentially in reverse order during rollback or shutdown.
- **Behavior & Lifecycle:** Registered via ApplicationInitializationContext.registerResource or automatically for providers and features with dispose hooks.
- **Errors & Edge Cases:** Invalid names or registration after cleanup begins throw ResourceRegistrationError; exceeding the deadline records ResourceCleanupTimeoutError.

```ts
export interface DisposableResource {
    readonly dispose: (signal: AbortSignal) => Promise<void> | void;
    readonly name: string;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `dispose` | Required | `(signal: AbortSignal) => Promise<void> \| void` | (signal: AbortSignal) => Promise<void> \| void callback invoked under a shared disposal deadline; signal aborts on timeout. |
| `name` | Required | `string` | Resource identifier string (1-128 characters, no ASCII control characters < 32 or 127). |

**Related APIs:** [`ApplicationInitializationContext`](#applicationinitializationcontext) · [`ResourceRegistrationError`](#resourceregistrationerror) · [`ResourceCleanupTimeoutError`](#resourcecleanuptimeouterror) · [`CleanupFailure`](#cleanupfailure)

### `FactoryProvider`

- **Import:** `import type { FactoryProvider } from "@rovixjs-internal/core";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Normalized provider definition constructing an instance via a factory function.
- **Behavior & Lifecycle:** Extends ProviderBase<T>. Singleton factories are awaited during CompiledProviderGraph.initialize(); transient and request-scoped factories execute synchronously inside get() without awaiting.

```ts
export interface FactoryProvider<T = unknown> extends ProviderBase<T> {
    readonly factory: (...dependencies: readonly unknown[]) => Promise<T> | T;
    readonly kind: "factory";
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `factory` | Required | `(...dependencies: readonly unknown[]) => Promise<T> \| T` | Callback (...dependencies: readonly unknown[]) => Promise<T> \| T invoked via Reflect.apply. |
| `kind` | Required | `"factory"` | Literal 'factory'. |

**Related APIs:** [`DefineFactoryProviderOptions`](#definefactoryprovideroptions) · [`ProviderBase`](#providerbase) · [`ProviderDefinition`](#providerdefinition) · [`defineProvider`](#defineprovider)

### `FeatureActionError`

- **Import:** `import { FeatureActionError } from "@rovixjs-internal/core";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Feature compilation error thrown when a declarative route references a missing or non-callable controller method.
- **Behavior & Lifecycle:** Sets code='ROVIX_FEATURE_ACTION_INVALID' and category='feature'.
- **Errors & Edge Cases:** Thrown by compileFeatureRoutes when controller[action] is not a function.

```ts
export declare class FeatureActionError extends RovixError {
    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Required | `string` | Diagnostic error message. |
| `context` | Required | `Readonly<Record<string, DiagnosticContextValue>>` | Diagnostic metadata record (typically { action, controller }). |

**Related APIs:** [`RovixError`](#rovixerror) · [`compileFeatureRoutes`](#compilefeatureroutes) · [`FeatureRoutesMap`](#featureroutesmap)

### `FeatureCycleError`

- **Import:** `import { FeatureCycleError } from "@rovixjs-internal/core";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Feature graph error thrown when features form a circular dependency chain.
- **Behavior & Lifecycle:** Sets code='ROVIX_FEATURE_CYCLE' and category='feature'.
- **Errors & Edge Cases:** Thrown by ProviderGraphBuilder.build during feature dependency DFS traversal.

```ts
export declare class FeatureCycleError extends RovixError {
    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Required | `string` | Diagnostic error message. |
| `context` | Required | `Readonly<Record<string, DiagnosticContextValue>>` | Diagnostic metadata record (typically { path }). |

**Related APIs:** [`RovixError`](#rovixerror) · [`ProviderGraphBuilder`](#providergraphbuilder) · [`FeatureDefinition`](#featuredefinition) · [`ProviderCycleError`](#providercycleerror)

### `FeatureDefinition`

- **Import:** `import type { FeatureDefinition } from "@rovixjs-internal/core";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Module contract encapsulating feature providers, cross-feature exports/dependencies, middleware, routes, context builder, and lifecycle hooks.
- **Behavior & Lifecycle:** Feature hooks initialize and dispose run in active feature order on startup and reverse resource order on shutdown.

```ts
export interface FeatureDefinition<TContext = unknown> {
    readonly context?: (container: Container) => TContext;
    readonly dependencies?: readonly FeatureDefinition[];
    readonly dispose?: (container: Container, signal: AbortSignal) => Promise<void> | void;
    readonly exports?: readonly ProviderToken[];
    readonly global?: boolean;
    readonly initialize?: (container: Container) => Promise<void> | void;
    readonly middleware?: readonly unknown[];
    readonly name: string;
    readonly providers?: readonly (ClassConstructor | ProviderDefinition)[];
    readonly routes?: FeatureRoutesDefinition;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `context` | Optional | `(container: Container) => TContext` | Optional (container: Container) => TContext evaluated once at route compilation. |
| `dependencies` | Optional | `readonly FeatureDefinition[]` | Optional readonly FeatureDefinition[] whose exports are visible to this feature. |
| `dispose` | Optional | `(container: Container, signal: AbortSignal) => Promise<void> \| void` | Optional (container: Container, signal: AbortSignal) => Promise<void> \| void registered on ResourceManager. |
| `exports` | Optional | `readonly ProviderToken[]` | Optional readonly ProviderToken[] exposed to dependent features (or all features when global is true). |
| `global` | Optional | `boolean` | Optional boolean making exports visible to all features without explicit dependencies. |
| `initialize` | Optional | `(container: Container) => Promise<void> \| void` | Optional (container: Container) => Promise<void> \| void invoked during application startup. |
| `middleware` | Optional | `readonly unknown[]` | Optional readonly unknown[] prepended to feature routes. |
| `name` | Required | `string` | Required non-empty unique feature identifier. |
| `providers` | Optional | `readonly (ClassConstructor \| ProviderDefinition)[]` | Optional readonly (ClassConstructor \| ProviderDefinition)[] scoped to this feature unless exported. |
| `routes` | Optional | `FeatureRoutesDefinition` | Optional FeatureRoutesDefinition. |

**Related APIs:** [`defineFeature`](#definefeature) · [`compileFeatureRoutes`](#compilefeatureroutes) · [`FeatureRoutesDefinition`](#featureroutesdefinition) · [`FeatureOverride`](#featureoverride)

### `FeatureDuplicateError`

- **Import:** `import { FeatureDuplicateError } from "@rovixjs-internal/core";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Feature registration error thrown when two active features share the same name.
- **Behavior & Lifecycle:** Sets code='ROVIX_FEATURE_DUPLICATE' and category='feature'.
- **Errors & Edge Cases:** Thrown by ProviderGraphBuilder.build after applying feature disable/replace overrides.

```ts
export declare class FeatureDuplicateError extends RovixError {
    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Required | `string` | Diagnostic error message. |
| `context` | Required | `Readonly<Record<string, DiagnosticContextValue>>` | Diagnostic metadata record (typically { feature }). |

**Related APIs:** [`RovixError`](#rovixerror) · [`ProviderGraphBuilder`](#providergraphbuilder) · [`FeatureDefinition`](#featuredefinition) · [`ProviderDuplicateError`](#providerduplicateerror)

### `FeatureHandlerContext`

- **Import:** `import type { FeatureHandlerContext } from "@rovixjs-internal/core";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Helper type augmenting a root request context type with a typed readonly context slice from FeatureDefinition.context.
- **Behavior & Lifecycle:** Matches the { context: featureContext } property added by compileFeatureRoutes when featureContext is defined.

```ts
export type FeatureHandlerContext<TContext, TRoot = Record<string, unknown>> = TRoot & {
    readonly context: TContext;
};
```

**Related APIs:** [`FeatureDefinition`](#featuredefinition) · [`compileFeatureRoutes`](#compilefeatureroutes)

### `FeatureOverride`

- **Import:** `import type { FeatureOverride } from "@rovixjs-internal/core";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Override instruction to either disable a named feature or replace it with another FeatureDefinition.
- **Behavior & Lifecycle:** Processed by ProviderGraphBuilder.build before validating the feature graph and registering providers; disabling drops the feature while replacing substitutes 'with' for the matching feature name.

```ts
export type FeatureOverride = {
    readonly action: "disable";
    readonly feature: string;
} | {
    readonly action: "replace";
    readonly feature: string;
    readonly with: FeatureDefinition;
};
```

**Related APIs:** [`ApplicationOverride`](#applicationoverride) · [`ProviderOverride`](#provideroverride) · [`ProviderGraphBuilder`](#providergraphbuilder) · [`FeatureOverrideError`](#featureoverrideerror)

### `FeatureOverrideError`

- **Import:** `import { FeatureOverrideError } from "@rovixjs-internal/core";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Feature error subclass representing missing feature override targets.
- **Behavior & Lifecycle:** Sets code='ROVIX_FEATURE_OVERRIDE_TARGET_MISSING' and category='feature'; defined and exported in errors.ts with no current throw sites in packages/core/src/.
- **Errors & Edge Cases:** None thrown internally in core/src/; available for explicit feature override validation.

```ts
export declare class FeatureOverrideError extends RovixError {
    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Required | `string` | Diagnostic error message. |
| `context` | Required | `Readonly<Record<string, DiagnosticContextValue>>` | Diagnostic metadata record. |

**Related APIs:** [`RovixError`](#rovixerror) · [`FeatureOverride`](#featureoverride) · [`ApplicationOverride`](#applicationoverride) · [`ProviderOverrideError`](#provideroverrideerror)

### `FeatureRoutesDefinition`

- **Import:** `import type { FeatureRoutesDefinition } from "@rovixjs-internal/core";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Union of declarative FeatureRoutesMap objects or callback route configurators.
- **Behavior & Lifecycle:** Note that compileFeatureRoutes currently skips function-form routes and only compiles FeatureRoutesMap objects.

```ts
export type FeatureRoutesDefinition = FeatureRoutesMap | ((routes: unknown) => void);
```

**Related APIs:** [`FeatureRoutesMap`](#featureroutesmap) · [`FeatureDefinition`](#featuredefinition) · [`compileFeatureRoutes`](#compilefeatureroutes)

### `FeatureRoutesMap`

- **Import:** `import type { FeatureRoutesMap } from "@rovixjs-internal/core";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Declarative route table object mapping 'METHOD /path' entries to handlers, action names, or route option objects.
- **Behavior & Lifecycle:** Compiled by compileFeatureRoutes during application initialization.

```ts
export type FeatureRoutesMap = {
    readonly controller?: ClassConstructor;
    readonly prefix?: string;
    readonly routes: Readonly<Record<string, unknown>>;
};
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `controller` | Optional | `ClassConstructor` | Optional ClassConstructor resolved via container.get when routes reference action names. |
| `prefix` | Optional | `string` | Optional path prefix prepended to each route subpath. |
| `routes` | Required | `Readonly<Record<string, unknown>>` | Required readonly map from 'METHOD /path' keys to handler functions, action strings, or { action?, handler?, middleware? } objects. |

**Related APIs:** [`FeatureRoutesDefinition`](#featureroutesdefinition) · [`compileFeatureRoutes`](#compilefeatureroutes) · [`FeatureActionError`](#featureactionerror)

### `FeatureVisibilityError`

- **Import:** `import { FeatureVisibilityError } from "@rovixjs-internal/core";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Feature encapsulation error thrown when a feature consumes an unexported or undeclared peer feature provider.
- **Behavior & Lifecycle:** Sets code='ROVIX_FEATURE_VISIBILITY_ERROR' and category='feature'.
- **Errors & Edge Cases:** Thrown by ProviderGraphBuilder.build when a provider depends on another feature's non-exported token or a non-global feature not listed in dependencies.

```ts
export declare class FeatureVisibilityError extends RovixError {
    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Required | `string` | Diagnostic error message. |
| `context` | Required | `Readonly<Record<string, DiagnosticContextValue>>` | Diagnostic metadata record (typically { feature, targetFeature, token }). |

**Related APIs:** [`RovixError`](#rovixerror) · [`ProviderGraphBuilder`](#providergraphbuilder) · [`FeatureDefinition`](#featuredefinition)

### `GraphBuilderOptions`

- **Import:** `import type { GraphBuilderOptions } from "@rovixjs-internal/core";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Input options accepted by ProviderGraphBuilder.build().
- **Behavior & Lifecycle:** Defaults to empty arrays when omitted in ProviderGraphBuilder.build().

```ts
export interface GraphBuilderOptions {
    readonly features?: readonly FeatureDefinition[] | undefined;
    readonly overrides?: readonly ApplicationOverride[] | undefined;
    readonly providers?: readonly (ClassConstructor | ProviderDefinition)[] | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `features` | Optional | `readonly FeatureDefinition[] \| undefined` | Optional readonly FeatureDefinition[] modules. |
| `overrides` | Optional | `readonly ApplicationOverride[] \| undefined` | Optional readonly ApplicationOverride[] applied during compilation. |
| `providers` | Optional | `readonly (ClassConstructor \| ProviderDefinition)[] \| undefined` | Optional readonly (ClassConstructor \| ProviderDefinition)[] root providers. |

**Related APIs:** [`ProviderGraphBuilder`](#providergraphbuilder) · [`CompiledProviderGraph`](#compiledprovidergraph) · [`ApplicationOptions`](#applicationoptions)

### `isLifecycleTransitionAllowed`

- **Import:** `import { isLifecycleTransitionAllowed } from "@rovixjs-internal/core";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Checks whether transitioning an application between two ApplicationState values is valid.
- **Behavior & Lifecycle:** Permits: created -> initializing|shuttingDown; initializing -> ready|failed; ready -> shuttingDown|failed; failed -> shuttingDown; shuttingDown -> failed|stopped; stopped allows no transitions.
- **Returns:** Boolean indicating whether the transition is allowed by the lifecycle state graph.

```ts
export declare function isLifecycleTransitionAllowed(from: ApplicationState, to: ApplicationState): boolean;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `from` | Required | `ApplicationState` | Current ApplicationState. |
| `to` | Required | `ApplicationState` | Target ApplicationState. |

**Example:**

```ts
import { isLifecycleTransitionAllowed } from "@rovixjs-internal/core";

const canBoot = isLifecycleTransitionAllowed("created", "initializing");
const canRewind = isLifecycleTransitionAllowed("ready", "created");
```

**Related APIs:** [`ApplicationState`](#applicationstate) · [`LifecycleStateError`](#lifecyclestateerror) · [`CoreApplication`](#coreapplication)

### `isToken`

- **Import:** `import { isToken } from "@rovixjs-internal/core";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Runtime type guard checking whether an unknown value is a branded Rovix Token object.
- **Returns:** True when value is a non-null object carrying [Symbol.for('rovix.token')] === true.

```ts
export declare function isToken(value: unknown): value is Token;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `value` | Required | `unknown` | Arbitrary value to test. |

**Example:**

```ts
import { createToken, isToken } from "@rovixjs-internal/core";

const LOGGER = createToken<string>("Logger");
const valid = isToken(LOGGER);
```

**Related APIs:** [`Token`](#token) · [`createToken`](#createtoken) · [`tokenName`](#tokenname)

### `LifecycleStateError`

- **Import:** `import { LifecycleStateError } from "@rovixjs-internal/core";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Lifecycle error thrown when an invalid application operation or state transition is attempted.
- **Behavior & Lifecycle:** Sets code='ROVIX_CORE_INVALID_LIFECYCLE_STATE', category='lifecycle', and context={ operation, state }.
- **Errors & Edge Cases:** Thrown by CoreApplication.initialize() when state is not created/initializing/ready and by internal LifecycleMachine.transition().

```ts
export declare class LifecycleStateError extends RovixError {
    constructor(operation: string, state: string);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `operation` | Required | `string` | Attempted operation or transition description. |
| `state` | Required | `string` | Current ApplicationState when the operation was rejected. |

**Related APIs:** [`RovixError`](#rovixerror) · [`ApplicationState`](#applicationstate) · [`isLifecycleTransitionAllowed`](#islifecycletransitionallowed) · [`CoreApplication`](#coreapplication)

### `ProviderBase`

- **Import:** `import type { ProviderBase } from "@rovixjs-internal/core";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Shared base metadata interface for class and factory provider definitions.
- **Behavior & Lifecycle:** Extends ProviderLifecycle<T>.

```ts
export interface ProviderBase<T> extends ProviderLifecycle<T> {
    readonly final?: boolean;
    readonly inject?: readonly ProviderToken[];
    readonly scope?: ProviderScope;
    readonly token: ProviderToken<T>;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `final` | Optional | `boolean` | Optional boolean preventing overrides. |
| `inject` | Optional | `readonly ProviderToken[]` | Optional readonly ProviderToken[] dependencies. |
| `scope` | Optional | `ProviderScope` | Optional ProviderScope (defaults to 'singleton'). |
| `token` | Required | `ProviderToken<T>` | Required ProviderToken<T>. |

**Related APIs:** [`ProviderLifecycle`](#providerlifecycle) · [`ClassProvider`](#classprovider) · [`FactoryProvider`](#factoryprovider) · [`ProviderScope`](#providerscope)

### `ProviderCycleError`

- **Import:** `import { ProviderCycleError } from "@rovixjs-internal/core";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** DI graph error thrown when provider dependencies contain a cycle.
- **Behavior & Lifecycle:** Sets code='ROVIX_CORE_PROVIDER_CYCLE' and category='provider'.
- **Errors & Edge Cases:** Thrown by ProviderGraphBuilder.build during topological sorting.

```ts
export declare class ProviderCycleError extends RovixError {
    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Required | `string` | Diagnostic error message. |
| `context` | Required | `Readonly<Record<string, DiagnosticContextValue>>` | Diagnostic metadata record (typically { path, token }). |

**Related APIs:** [`RovixError`](#rovixerror) · [`ProviderGraphBuilder`](#providergraphbuilder) · [`ProviderMissingError`](#providermissingerror) · [`FeatureCycleError`](#featurecycleerror)

### `ProviderDefinition`

- **Import:** `import type { ProviderDefinition } from "@rovixjs-internal/core";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Union of all normalized provider definition shapes consumed by ProviderGraphBuilder and ApplicationOptions.
- **Behavior & Lifecycle:** Unifies AliasProvider<T>, ClassProvider<T>, FactoryProvider<T>, and ValueProvider<T>.

```ts
export type ProviderDefinition<T = unknown> = AliasProvider<T> | ClassProvider<T> | FactoryProvider<T> | ValueProvider<T>;
```

**Related APIs:** [`defineProvider`](#defineprovider) · [`DefineProviderOptions`](#defineprovideroptions) · [`ApplicationOptions`](#applicationoptions) · [`FeatureDefinition`](#featuredefinition)

### `ProviderDuplicateError`

- **Import:** `import { ProviderDuplicateError } from "@rovixjs-internal/core";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** DI graph error thrown when multiple providers register the same token.
- **Behavior & Lifecycle:** Sets code='ROVIX_CORE_PROVIDER_DUPLICATE' and category='provider'.
- **Errors & Edge Cases:** Thrown by ProviderGraphBuilder.build when registering root and feature providers.

```ts
export declare class ProviderDuplicateError extends RovixError {
    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Required | `string` | Diagnostic error message. |
| `context` | Required | `Readonly<Record<string, DiagnosticContextValue>>` | Diagnostic metadata record (typically { token }). |

**Related APIs:** [`RovixError`](#rovixerror) · [`ProviderGraphBuilder`](#providergraphbuilder) · [`ProviderOverrideError`](#provideroverrideerror) · [`FeatureDuplicateError`](#featureduplicateerror)

### `ProviderGraphBuilder`

- **Import:** `import { ProviderGraphBuilder } from "@rovixjs-internal/core";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Validates features, providers, overrides, visibility boundaries, cycles, and scope rules, producing a CompiledProviderGraph.
- **Behavior & Lifecycle:** build(options: GraphBuilderOptions = {}) applies feature/provider overrides, rejects duplicate feature names and feature cycles, normalizes bare classes (requiring static inject when Function.length > 0) and providers, enforces final provider protections and cross-feature visibility (exports + dependencies or global: true), topologically sorts tokens, and verifies singletons never depend transitively on request-scoped providers.
- **Errors & Edge Cases:** Throws FeatureDuplicateError, FeatureCycleError, ProviderMetadataError, ProviderDuplicateError, ProviderOverrideError, FeatureVisibilityError, ProviderMissingError, ProviderCycleError, or ProviderScopeError.

```ts
export declare class ProviderGraphBuilder {
    #private;
    build(options?: GraphBuilderOptions): {
        features: readonly FeatureDefinition[];
        graph: CompiledProviderGraph;
    };
}
```

**Members:**

| Member | Kind | Type / Signature | Description |
| --- | --- | --- | --- |
| `build` | method | `build(options?: GraphBuilderOptions): { features: readonly FeatureDefinition[]; graph: CompiledProviderGraph; }` | Compiles features, providers, and overrides into an acyclic topologically ordered CompiledProviderGraph. |

**Example:**

```ts
import { createToken, defineProvider, ProviderGraphBuilder, type ProviderDefinition } from "@rovixjs-internal/core";

const TOKEN = createToken<string>("Greeting");
const { graph } = new ProviderGraphBuilder().build({
  providers: [defineProvider<unknown>({ provide: TOKEN, useValue: "hi" }) as ProviderDefinition],
});
void graph;
```

**Related APIs:** [`CompiledProviderGraph`](#compiledprovidergraph) · [`GraphBuilderOptions`](#graphbuilderoptions) · [`defineProvider`](#defineprovider) · [`defineFeature`](#definefeature)

### `ProviderLifecycle`

- **Import:** `import type { ProviderLifecycle } from "@rovixjs-internal/core";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Optional startup initialization and teardown disposal hooks attachable to value, class, and factory providers.
- **Behavior & Lifecycle:** Note that transient providers do not register lifecycle hooks.

```ts
export interface ProviderLifecycle<T> {
    readonly dispose?: (instance: T, signal: AbortSignal) => Promise<void> | void;
    readonly initialize?: (instance: T) => Promise<void> | void;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `dispose` | Optional | `(instance: T, signal: AbortSignal) => Promise<void> \| void` | Optional (instance: T, signal: AbortSignal) => Promise<void> \| void called in reverse order on shutdown/rollback (singletons) or request-scope dispose() (request scope). |
| `initialize` | Optional | `(instance: T) => Promise<void> \| void` | Optional (instance: T) => Promise<void> \| void awaited during singleton graph initialization after construction. |

**Related APIs:** [`ProviderBase`](#providerbase) · [`ValueProvider`](#valueprovider) · [`CompiledProviderGraph`](#compiledprovidergraph)

### `ProviderMetadataError`

- **Import:** `import { ProviderMetadataError } from "@rovixjs-internal/core";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** DI error thrown when a class provider with constructor parameters lacks dependency injection metadata.
- **Behavior & Lifecycle:** Sets code='ROVIX_DI_METADATA_MISSING' and category='provider'.
- **Errors & Edge Cases:** Thrown by ProviderGraphBuilder.build when a class has Function.length > 0 without static inject or explicit inject array.

```ts
export declare class ProviderMetadataError extends RovixError {
    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Required | `string` | Diagnostic error message. |
| `context` | Required | `Readonly<Record<string, DiagnosticContextValue>>` | Diagnostic metadata record (typically { className, parameterCount }). |

**Related APIs:** [`RovixError`](#rovixerror) · [`ProviderGraphBuilder`](#providergraphbuilder) · [`ClassProvider`](#classprovider) · [`defineProvider`](#defineprovider)

### `ProviderMissingError`

- **Import:** `import { ProviderMissingError } from "@rovixjs-internal/core";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** DI error thrown when a requested or depended-upon provider token cannot be found or resolved.
- **Behavior & Lifecycle:** Sets code='ROVIX_CORE_PROVIDER_MISSING' and category='provider'.
- **Errors & Edge Cases:** Thrown by ProviderGraphBuilder.build on missing dependencies and by CompiledProviderGraph.get / RequestScopeContainer.get before initialization, on unknown tokens, or on disposed request scopes.

```ts
export declare class ProviderMissingError extends RovixError {
    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Required | `string` | Diagnostic error message. |
| `context` | Required | `Readonly<Record<string, DiagnosticContextValue>>` | Diagnostic metadata record (typically { token } and optionally { path }). |

**Related APIs:** [`RovixError`](#rovixerror) · [`ProviderGraphBuilder`](#providergraphbuilder) · [`CompiledProviderGraph`](#compiledprovidergraph) · [`ProviderCycleError`](#providercycleerror)

### `ProviderOverride`

- **Import:** `import type { ProviderOverride } from "@rovixjs-internal/core";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Override instruction replacing a provider token with a new class, factory, or value binding.
- **Behavior & Lifecycle:** Applied by ProviderGraphBuilder.build; defaults scope to 'singleton' and inject to [] on class/factory overrides, and also adds the token if not previously registered. Does not support alias bindings or lifecycle hooks.
- **Errors & Edge Cases:** Triggers ProviderOverrideError if the original provider is marked final: true.

```ts
export type ProviderOverride = {
    readonly action: "replace";
    readonly inject?: readonly ProviderToken[];
    readonly scope?: ProviderScope;
    readonly token: ProviderToken;
    readonly useClass: ClassConstructor;
} | {
    readonly action: "replace";
    readonly factory: (...dependencies: readonly unknown[]) => unknown;
    readonly inject?: readonly ProviderToken[];
    readonly scope?: ProviderScope;
    readonly token: ProviderToken;
} | {
    readonly action: "replace";
    readonly token: ProviderToken;
    readonly useValue: unknown;
};
```

**Related APIs:** [`ApplicationOverride`](#applicationoverride) · [`FeatureOverride`](#featureoverride) · [`ProviderGraphBuilder`](#providergraphbuilder) · [`ProviderOverrideError`](#provideroverrideerror)

### `ProviderOverrideError`

- **Import:** `import { ProviderOverrideError } from "@rovixjs-internal/core";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** DI error thrown when an override attempts to replace a provider marked final: true.
- **Behavior & Lifecycle:** Sets code='ROVIX_DI_OVERRIDE_FORBIDDEN' and category='provider'.
- **Errors & Edge Cases:** Thrown by ProviderGraphBuilder.build when an override targets a final provider.

```ts
export declare class ProviderOverrideError extends RovixError {
    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Required | `string` | Diagnostic error message. |
| `context` | Required | `Readonly<Record<string, DiagnosticContextValue>>` | Diagnostic metadata record (typically { token }). |

**Related APIs:** [`RovixError`](#rovixerror) · [`ProviderOverride`](#provideroverride) · [`ProviderGraphBuilder`](#providergraphbuilder) · [`ProviderBase`](#providerbase)

### `ProviderScope`

- **Import:** `import type { ProviderScope } from "@rovixjs-internal/core";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Union of DI lifetime scopes supported by RovixJS providers.
- **Behavior & Lifecycle:** 'singleton' is instantiated once at startup; 'transient' is constructed per resolution; 'request' is cached per RequestScopeContainer.

```ts
export type ProviderScope = "singleton" | "transient" | "request";
```

**Related APIs:** [`ProviderBase`](#providerbase) · [`ProviderScopeError`](#providerscopeerror) · [`CompiledProviderGraph`](#compiledprovidergraph)

### `ProviderScopeError`

- **Import:** `import { ProviderScopeError } from "@rovixjs-internal/core";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** DI error thrown when provider scope rules are violated at compile time or resolution time.
- **Behavior & Lifecycle:** Sets code='ROVIX_DI_SCOPE_VIOLATION' and category='provider'.
- **Errors & Edge Cases:** Thrown by ProviderGraphBuilder.build when a singleton depends on a request-scoped provider, and by CompiledProviderGraph.get when resolving a request-scoped provider directly.

```ts
export declare class ProviderScopeError extends RovixError {
    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Required | `string` | Diagnostic error message. |
| `context` | Required | `Readonly<Record<string, DiagnosticContextValue>>` | Diagnostic metadata record (typically { singletonToken } or { requestToken }). |

**Related APIs:** [`RovixError`](#rovixerror) · [`ProviderScope`](#providerscope) · [`ProviderGraphBuilder`](#providergraphbuilder) · [`CompiledProviderGraph`](#compiledprovidergraph)

### `ProviderToken`

- **Import:** `import type { ProviderToken } from "@rovixjs-internal/core";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Union of all valid DI lookup keys accepted by containers and provider definitions.
- **Behavior & Lifecycle:** Accepts Token<T>, ClassConstructor<T>, string, or symbol.

```ts
export type ProviderToken<T = unknown> = Token<T> | ClassConstructor<T> | string | symbol;
```

**Related APIs:** [`Token`](#token) · [`ClassConstructor`](#classconstructor) · [`tokenName`](#tokenname) · [`Container`](#container)

### `RequestScopeContainer`

- **Import:** `import type { RequestScopeContainer } from "@rovixjs-internal/core";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Scoped container created per request that caches request-scoped instances and disposes them when finished.
- **Behavior & Lifecycle:** Delegates singleton lookups to the parent application container, caches request-scoped instances once per scope, constructs transient providers on every get(), and dispose(signal?) runs registered disposers in reverse order before clearing the cache (idempotent).
- **Errors & Edge Cases:** get() throws ProviderMissingError if called after dispose() or for unregistered tokens; dispose() propagates errors thrown by provider dispose callbacks.

```ts
export interface RequestScopeContainer extends Container {
    dispose(signal?: AbortSignal): Promise<void>;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `dispose` | Required | `(signal?: AbortSignal) => Promise<void>` | Disposes request-scoped instances and resources created within this request scope. |

**Related APIs:** [`ApplicationContainer`](#applicationcontainer) · [`Container`](#container) · [`CompiledProviderGraph`](#compiledprovidergraph)

### `ResourceCleanupTimeoutError`

- **Import:** `import { ResourceCleanupTimeoutError } from "@rovixjs-internal/core";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Resource error recorded inside CleanupFailure when a resource disposer exceeds the rollback or shutdown deadline.
- **Behavior & Lifecycle:** Sets code='ROVIX_CORE_RESOURCE_CLEANUP_TIMEOUT', category='resource', and context={ resource, timeoutMs }.
- **Errors & Edge Cases:** Constructed by internal ResourceManager when remaining deadline reaches 0 or races past disposal.

```ts
export declare class ResourceCleanupTimeoutError extends RovixError {
    constructor(resource: string, timeoutMs: number);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `resource` | Required | `string` | Name of the resource whose disposal timed out. |
| `timeoutMs` | Required | `number` | Configured timeout budget in milliseconds. |

**Related APIs:** [`RovixError`](#rovixerror) · [`CleanupFailure`](#cleanupfailure) · [`ResourceRegistrationError`](#resourceregistrationerror) · [`DisposableResource`](#disposableresource)

### `ResourceRegistrationError`

- **Import:** `import { ResourceRegistrationError } from "@rovixjs-internal/core";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Resource error thrown when registering an invalid resource name or registering after cleanup has started.
- **Behavior & Lifecycle:** Sets code='ROVIX_CORE_RESOURCE_REGISTRATION_INVALID' and category='resource'.
- **Errors & Edge Cases:** Thrown by internal ResourceManager.register (via ApplicationInitializationContext.registerResource) if closed or name length is outside 1-128 chars or contains ASCII control chars.

```ts
export declare class ResourceRegistrationError extends RovixError {
    constructor(message: string);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Required | `string` | Diagnostic error message. |

**Related APIs:** [`RovixError`](#rovixerror) · [`DisposableResource`](#disposableresource) · [`ResourceCleanupTimeoutError`](#resourcecleanuptimeouterror) · [`ApplicationInitializationContext`](#applicationinitializationcontext)

### `RovixDiagnostic`

- **Import:** `import type { RovixDiagnostic } from "@rovixjs-internal/core";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Serializable diagnostic snapshot produced by RovixError.toDiagnostic(), toJSON(), and Node inspect.
- **Behavior & Lifecycle:** Returned as a frozen object and attached to CoreLogEvent on initialization/shutdown failures.

```ts
export interface RovixDiagnostic {
    readonly category: RovixErrorCategory;
    readonly code: string;
    readonly context: Readonly<Record<string, DiagnosticContextValue>>;
    readonly message: string;
    readonly name: string;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `category` | Required | `RovixErrorCategory` | RovixErrorCategory identifying the subsystem. |
| `code` | Required | `string` | Stable error code string. |
| `context` | Required | `Readonly<Record<string, DiagnosticContextValue>>` | Frozen record of primitive DiagnosticContextValue metadata. |
| `message` | Required | `string` | Error message string. |
| `name` | Required | `string` | Error subclass name. |

**Related APIs:** [`RovixError`](#rovixerror) · [`RovixErrorCategory`](#rovixerrorcategory) · [`DiagnosticContextValue`](#diagnosticcontextvalue) · [`CoreLogEvent`](#corelogevent)

### `RovixError`

- **Import:** `import { RovixError } from "@rovixjs-internal/core";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Common metadata-only base Error class for all core framework failures.
- **Behavior & Lifecycle:** Sets this.name = new.target.name, freezes this.context, forwards cause to Error, and implements toDiagnostic(), toJSON(), and [Symbol.for('nodejs.util.inspect.custom')]() returning frozen RovixDiagnostic records.

```ts
export declare class RovixError extends Error {
    readonly category: RovixErrorCategory;
    readonly code: string;
    readonly context: Readonly<Record<string, DiagnosticContextValue>>;
    constructor(code: string, message: string, options: RovixErrorOptions);
    toDiagnostic(): RovixDiagnostic;
    toJSON(): RovixDiagnostic;
    [nodeInspectSymbol](): RovixDiagnostic;
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `code` | Required | `string` | Stable string diagnostic error code. |
| `message` | Required | `string` | Metadata-safe human-readable error message. |
| `options` | Required | `RovixErrorOptions` | Internal RovixErrorOptions object with required category and optional cause and context. |

**Members:**

| Member | Kind | Type / Signature | Description |
| --- | --- | --- | --- |
| `category` | readonly property (required) | `RovixErrorCategory` | Machine-readable RovixErrorCategory (lifecycle \| container \| feature \| configuration \| resource). |
| `code` | readonly property (required) | `string` | Stable string diagnostic error code. |
| `context` | readonly property (required) | `Readonly<Record<string, DiagnosticContextValue>>` | Sanitized contextual key-value diagnostic metadata attached at throw time. |
| `toDiagnostic` | method | `toDiagnostic(): RovixDiagnostic` | Serializes structured error code, category, message, and diagnostic context. |
| `toJSON` | method | `toJSON(): RovixDiagnostic` | Delegates to toDiagnostic() for safe structured logging and JSON serialization. |
| `[nodeInspectSymbol]` | method | `[nodeInspectSymbol](): RovixDiagnostic` | Custom Node.js util.inspect formatter returning structured diagnostic output. |

**Example:**

```ts
import { RovixError } from "@rovixjs-internal/core";

const err = new RovixError("APP_CUSTOM_FAIL", "Missing required setting.", {
  category: "configuration",
  context: { key: "PORT" },
});
console.log(err.toDiagnostic());
```

**Related APIs:** [`RovixDiagnostic`](#rovixdiagnostic) · [`RovixErrorCategory`](#rovixerrorcategory) · [`DiagnosticContextValue`](#diagnosticcontextvalue)

### `RovixErrorCategory`

- **Import:** `import type { RovixErrorCategory } from "@rovixjs-internal/core";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Union of error subsystem categories used by RovixError and RovixDiagnostic.
- **Behavior & Lifecycle:** Values are 'configuration' | 'feature' | 'lifecycle' | 'provider' | 'resource'.

```ts
export type RovixErrorCategory = "configuration" | "feature" | "lifecycle" | "provider" | "resource";
```

**Related APIs:** [`RovixError`](#rovixerror) · [`RovixDiagnostic`](#rovixdiagnostic)

### `Token`

- **Import:** `import type { Token } from "@rovixjs-internal/core";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Branded opaque token record produced by createToken<T> carrying a phantom type parameter and readable description.
- **Behavior & Lifecycle:** Carries an internal symbol brand key (Symbol.for('rovix.token')) and optional phantom __type?: T.

```ts
export interface Token<T = unknown> {
    readonly [tokenBrand]: true;
    readonly description: string;
    readonly __type?: T;
    toString(): string;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `[tokenBrand]` | Required | `true` | Nominal symbol brand identifying created Token<T> objects at compile and runtime. |
| `description` | Required | `string` | Human-readable token label. |
| `__type` | Optional | `T` | Phantom TypeScript property carrying static value type T with zero runtime allocation. |
| `toString` | Required | `() => string` | Method returning 'Token(<description>)'. |

**Related APIs:** [`createToken`](#createtoken) · [`isToken`](#istoken) · [`ProviderToken`](#providertoken)

### `tokenName`

- **Import:** `import { tokenName } from "@rovixjs-internal/core";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Formats any ProviderToken into a readable string for logs and diagnostic errors.
- **Returns:** String representation: string directly, 'Symbol(<desc>)' or 'Symbol()' for symbols, class name or '<anonymous class>' for functions, token.description for Token objects, or String(token).

```ts
export declare function tokenName(token: ProviderToken): string;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `token` | Required | `ProviderToken` | ProviderToken (Token, ClassConstructor, string, or symbol). |

**Example:**

```ts
import { createToken, tokenName } from "@rovixjs-internal/core";

const PORT = createToken<number>("Port");
const label = tokenName(PORT);
```

**Related APIs:** [`ProviderToken`](#providertoken) · [`Token`](#token) · [`createToken`](#createtoken) · [`isToken`](#istoken)

### `ValueProvider`

- **Import:** `import type { ValueProvider } from "@rovixjs-internal/core";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Normalized provider definition binding a precomputed constant or instance directly to a token.
- **Behavior & Lifecycle:** Extends ProviderLifecycle<T> and is always treated as 'singleton' scope.

```ts
export interface ValueProvider<T = unknown> extends ProviderLifecycle<T> {
    readonly final?: boolean;
    readonly kind: "value";
    readonly token: ProviderToken<T>;
    readonly useValue: T;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `final` | Optional | `boolean` | Optional boolean preventing overrides. |
| `kind` | Required | `"value"` | Literal 'value'. |
| `token` | Required | `ProviderToken<T>` | ProviderToken<T>. |
| `useValue` | Required | `T` | Bound value T. |

**Related APIs:** [`DefineValueProviderOptions`](#definevalueprovideroptions) · [`ProviderDefinition`](#providerdefinition) · [`defineProvider`](#defineprovider)
