# API Reference — Core Kernel & DI

- **Section:** 15 — API Reference
- **Verified Scope:** `@rovixjs-internal/*` `0.0.0` (Private pre-release) · **AST Exports:** 74
- **Companion Guide:** [Core Concepts & DI](../core-concepts/DEPENDENCY_INJECTION.md) · [All Packages Portal](./API_REFERENCE.md)

Complete AST-verified API reference for @rovixjs-internal/core: application lifecycle, DI container, tokens, providers, features, configuration snapshots, resource cleanup, and typed core errors.

---

## Packages Covered

| Package | AST Exports | Status | Role |
| --- | ---: | --- | --- |
| `@rovixjs-internal/core` | 74 | Implemented | Application container, feature boundaries, configuration snapshots, provider lifecycle, and typed runtime errors. |

---

## `@rovixjs-internal/core`

Application container, feature boundaries, configuration snapshots, provider lifecycle, and typed runtime errors. Total AST-verified exports: **74**.

| Symbol | Kind | Summary |
| --- | --- | --- |
| `AliasProvider` | `interface` | Exported interface from `@rovixjs-internal/core`. |
| `ApplicationContainer` | `interface` | Exported interface from `@rovixjs-internal/core`. |
| `ApplicationInitializationContext` | `interface` | Exported interface from `@rovixjs-internal/core`. |
| `ApplicationInitializationError` | `class` | Exported class from `@rovixjs-internal/core`. |
| `ApplicationOptions` | `interface` | Exported interface from `@rovixjs-internal/core`. |
| `ApplicationOverride` | `type` | Exported type from `@rovixjs-internal/core`. |
| `ApplicationShutdownError` | `class` | Exported class from `@rovixjs-internal/core`. |
| `ApplicationState` | `type` | Exported type from `@rovixjs-internal/core`. |
| `ClassConstructor` | `type` | Exported type from `@rovixjs-internal/core`. |
| `ClassProvider` | `interface` | Exported interface from `@rovixjs-internal/core`. |
| `CleanupFailure` | `interface` | Exported interface from `@rovixjs-internal/core`. |
| `CompiledFeatureRoute` | `interface` | Exported interface from `@rovixjs-internal/core`. |
| `CompiledProviderGraph` | `class` | Exported class from `@rovixjs-internal/core`. |
| `compileFeatureRoutes` | `function` | Exported function from `@rovixjs-internal/core`. |
| `ConfigurationDefinition` | `interface` | Exported interface from `@rovixjs-internal/core`. |
| `ConfigurationPath` | `type` | Exported type from `@rovixjs-internal/core`. |
| `ConfigurationPathSegment` | `type` | Exported type from `@rovixjs-internal/core`. |
| `ConfigurationSnapshot` | `class` | Exported class from `@rovixjs-internal/core`. |
| `ConfigurationValidationError` | `class` | Exported class from `@rovixjs-internal/core`. |
| `ConfigurationValueError` | `class` | Exported class from `@rovixjs-internal/core`. |
| `Container` | `interface` | Exported interface from `@rovixjs-internal/core`. |
| `CoreApplication` | `interface` | Exported interface from `@rovixjs-internal/core`. |
| `CoreLogEvent` | `interface` | Exported interface from `@rovixjs-internal/core`. |
| `CoreLogger` | `interface` | Minimal structured boundary implemented by Pino or another logger adapter. It intentionally does not define a full logging API. |
| `createApplication` | `function` | Create an isolated RovixJS application with feature and provider support. |
| `createConfigurationSnapshot` | `function` | Exported function from `@rovixjs-internal/core`. |
| `createToken` | `function` | Exported function from `@rovixjs-internal/core`. |
| `DeepReadonly` | `type` | Exported type from `@rovixjs-internal/core`. |
| `DefineAliasProviderOptions` | `interface` | Exported interface from `@rovixjs-internal/core`. |
| `DefineClassProviderOptions` | `interface` | Exported interface from `@rovixjs-internal/core`. |
| `DefineFactoryProviderOptions` | `interface` | Exported interface from `@rovixjs-internal/core`. |
| `defineFeature` | `function` | Exported function from `@rovixjs-internal/core`. |
| `defineProvider` | `function` | Exported function from `@rovixjs-internal/core`. |
| `DefineProviderOptions` | `type` | Exported type from `@rovixjs-internal/core`. |
| `DefineValueProviderOptions` | `interface` | Exported interface from `@rovixjs-internal/core`. |
| `DiagnosticContextValue` | `type` | Exported type from `@rovixjs-internal/core`. |
| `DisposableResource` | `interface` | Exported interface from `@rovixjs-internal/core`. |
| `FactoryProvider` | `interface` | Exported interface from `@rovixjs-internal/core`. |
| `FeatureActionError` | `class` | Exported class from `@rovixjs-internal/core`. |
| `FeatureCycleError` | `class` | Exported class from `@rovixjs-internal/core`. |
| `FeatureDefinition` | `interface` | Exported interface from `@rovixjs-internal/core`. |
| `FeatureDuplicateError` | `class` | Exported class from `@rovixjs-internal/core`. |
| `FeatureHandlerContext` | `type` | Exported type from `@rovixjs-internal/core`. |
| `FeatureOverride` | `type` | Exported type from `@rovixjs-internal/core`. |
| `FeatureOverrideError` | `class` | Exported class from `@rovixjs-internal/core`. |
| `FeatureRoutesDefinition` | `type` | Exported type from `@rovixjs-internal/core`. |
| `FeatureRoutesMap` | `type` | Exported type from `@rovixjs-internal/core`. |
| `FeatureVisibilityError` | `class` | Exported class from `@rovixjs-internal/core`. |
| `GraphBuilderOptions` | `interface` | Exported interface from `@rovixjs-internal/core`. |
| `isLifecycleTransitionAllowed` | `function` | Exported function from `@rovixjs-internal/core`. |
| `isToken` | `function` | Exported function from `@rovixjs-internal/core`. |
| `LifecycleStateError` | `class` | Exported class from `@rovixjs-internal/core`. |
| `ProviderBase` | `interface` | Exported interface from `@rovixjs-internal/core`. |
| `ProviderCycleError` | `class` | Exported class from `@rovixjs-internal/core`. |
| `ProviderDefinition` | `type` | Exported type from `@rovixjs-internal/core`. |
| `ProviderDuplicateError` | `class` | Exported class from `@rovixjs-internal/core`. |
| `ProviderGraphBuilder` | `class` | Exported class from `@rovixjs-internal/core`. |
| `ProviderLifecycle` | `interface` | Exported interface from `@rovixjs-internal/core`. |
| `ProviderMetadataError` | `class` | Exported class from `@rovixjs-internal/core`. |
| `ProviderMissingError` | `class` | Exported class from `@rovixjs-internal/core`. |
| `ProviderOverride` | `type` | Exported type from `@rovixjs-internal/core`. |
| `ProviderOverrideError` | `class` | Exported class from `@rovixjs-internal/core`. |
| `ProviderScope` | `type` | Exported type from `@rovixjs-internal/core`. |
| `ProviderScopeError` | `class` | Exported class from `@rovixjs-internal/core`. |
| `ProviderToken` | `type` | Exported type from `@rovixjs-internal/core`. |
| `RequestScopeContainer` | `interface` | Exported interface from `@rovixjs-internal/core`. |
| `ResourceCleanupTimeoutError` | `class` | Exported class from `@rovixjs-internal/core`. |
| `ResourceRegistrationError` | `class` | Exported class from `@rovixjs-internal/core`. |
| `RovixDiagnostic` | `interface` | Exported interface from `@rovixjs-internal/core`. |
| `RovixError` | `class` | The small common base for core failures. Error messages and diagnostic context must contain metadata only, never configuration values. |
| `RovixErrorCategory` | `type` | Exported type from `@rovixjs-internal/core`. |
| `Token` | `interface` | Exported interface from `@rovixjs-internal/core`. |
| `tokenName` | `function` | Exported function from `@rovixjs-internal/core`. |
| `ValueProvider` | `interface` | Exported interface from `@rovixjs-internal/core`. |

### `AliasProvider`

- **Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface AliasProvider<T = unknown> {
    readonly final?: boolean;
    readonly kind: "alias";
    readonly token: ProviderToken<T>;
    readonly useExisting: ProviderToken<T>;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `final` | Optional | `boolean` |
| `kind` | Required | `"alias"` |
| `token` | Required | `ProviderToken<T>` |
| `useExisting` | Required | `ProviderToken<T>` |

### `ApplicationContainer`

- **Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface ApplicationContainer extends Container {
    createRequestScope(): RequestScopeContainer;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `createRequestScope` | Required | `RequestScopeContainer` |

### `ApplicationInitializationContext`

- **Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface ApplicationInitializationContext<T> {
    readonly configuration: ConfigurationSnapshot<T>;
    readonly container: ApplicationContainer;
    readonly registerResource: (resource: DisposableResource) => void;
    readonly routes: readonly CompiledFeatureRoute[];
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `configuration` | Required | `ConfigurationSnapshot<T>` |
| `container` | Required | `ApplicationContainer` |
| `registerResource` | Required | `(resource: DisposableResource) => void` |
| `routes` | Required | `readonly CompiledFeatureRoute[]` |

### `ApplicationInitializationError`

- **Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class ApplicationInitializationError extends RovixError {
    readonly cleanupFailures: readonly CleanupFailure[];
    constructor(cause: unknown, cleanupFailures: readonly CleanupFailure[]);
}
```

### `ApplicationOptions`

- **Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `configuration` | Required | `ConfigurationDefinition<T>` |
| `features` | Optional | `readonly FeatureDefinition[] \| undefined` |
| `initialize` | Optional | `((context: ApplicationInitializationContext<T>) => Promise<void> \| void) \| undefined` |
| `logger` | Optional | `CoreLogger \| undefined` |
| `overrides` | Optional | `readonly ApplicationOverride[] \| undefined` |
| `providers` | Optional | `readonly (ClassConstructor \| ProviderDefinition)[] \| undefined` |
| `rollbackTimeoutMs` | Optional | `number \| undefined` |
| `shutdownTimeoutMs` | Optional | `number \| undefined` |

### `ApplicationOverride`

- **Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented

```ts
export type ApplicationOverride = FeatureOverride | ProviderOverride;
```

### `ApplicationShutdownError`

- **Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class ApplicationShutdownError extends RovixError {
    readonly cleanupFailures: readonly CleanupFailure[];
    constructor(cleanupFailures: readonly CleanupFailure[]);
}
```

### `ApplicationState`

- **Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented

```ts
export type ApplicationState = "created" | "initializing" | "ready" | "shuttingDown" | "stopped" | "failed";
```

### `ClassConstructor`

- **Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented

```ts
export type ClassConstructor<T = unknown> = new (...arguments_: never[]) => T;
```

### `ClassProvider`

- **Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface ClassProvider<T = unknown> extends ProviderBase<T> {
    readonly kind: "class";
    readonly useClass: ClassConstructor<T>;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `kind` | Required | `"class"` |
| `useClass` | Required | `ClassConstructor<T>` |

### `CleanupFailure`

- **Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface CleanupFailure {
    readonly cause: unknown;
    readonly resource: string;
    readonly timedOut: boolean;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `cause` | Required | `unknown` |
| `resource` | Required | `string` |
| `timedOut` | Required | `boolean` |

### `CompiledFeatureRoute`

- **Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `action` | Optional | `string` |
| `controller` | Optional | `ClassConstructor` |
| `feature` | Required | `string` |
| `handler` | Required | `(context: unknown) => unknown` |
| `method` | Required | `string` |
| `middleware` | Required | `readonly unknown[]` |
| `path` | Required | `string` |

### `CompiledProviderGraph`

- **Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented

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

### `compileFeatureRoutes`

- **Package:** `@rovixjs-internal/core` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function compileFeatureRoutes(features: readonly FeatureDefinition[], container: Container): readonly CompiledFeatureRoute[];
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `features` | Required | `readonly FeatureDefinition[]` |
| `container` | Required | `Container` |

### `ConfigurationDefinition`

- **Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface ConfigurationDefinition<T> {
    readonly defaults?: unknown;
    readonly input?: unknown;
    readonly secretPaths?: readonly ConfigurationPath[];
    readonly validate: (input: unknown) => Promise<T> | T;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `defaults` | Optional | `unknown` |
| `input` | Optional | `unknown` |
| `secretPaths` | Optional | `readonly ConfigurationPath[]` |
| `validate` | Required | `(input: unknown) => Promise<T> \| T` |

### `ConfigurationPath`

- **Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented

```ts
export type ConfigurationPath = readonly ConfigurationPathSegment[];
```

### `ConfigurationPathSegment`

- **Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented

```ts
export type ConfigurationPathSegment = number | string;
```

### `ConfigurationSnapshot`

- **Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class ConfigurationSnapshot<T> {
    #private;
    constructor(value: T, secretPaths?: readonly ConfigurationPath[]);
    get(): DeepReadonly<T>;
    redacted(): unknown;
    toJSON(): unknown;
}
```

### `ConfigurationValidationError`

- **Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class ConfigurationValidationError extends RovixError {
    constructor(cause: unknown);
}
```

### `ConfigurationValueError`

- **Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class ConfigurationValueError extends RovixError {
    constructor(path: string, reason: string, cause?: unknown);
}
```

### `Container`

- **Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface Container {
    get<T>(token: ProviderToken<T>): T;
    has(token: ProviderToken): boolean;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `get` | Required | `T` |
| `has` | Required | `boolean` |

### `CoreApplication`

- **Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `configuration` | Required | `ConfigurationSnapshot<T> \| undefined` |
| `container` | Required | `ApplicationContainer \| undefined` |
| `failure` | Required | `ApplicationInitializationError \| ApplicationShutdownError \| undefined` |
| `routes` | Required | `readonly CompiledFeatureRoute[]` |
| `state` | Required | `ApplicationState` |
| `initialize` | Required | `Promise<void>` |
| `shutdown` | Required | `Promise<void>` |

### `CoreLogEvent`

- **Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface CoreLogEvent {
    readonly diagnostic?: RovixDiagnostic;
    readonly event: string;
    readonly resource?: string;
    readonly state?: string;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `diagnostic` | Optional | `RovixDiagnostic` |
| `event` | Required | `string` |
| `resource` | Optional | `string` |
| `state` | Optional | `string` |

### `CoreLogger`

- **Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented
- **Description:** Minimal structured boundary implemented by Pino or another logger adapter. It intentionally does not define a full logging API.

```ts
export interface CoreLogger {
    debug?(event: CoreLogEvent): void;
    error?(event: CoreLogEvent): void;
    info?(event: CoreLogEvent): void;
    warn?(event: CoreLogEvent): void;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `debug` | Optional | `void` |
| `error` | Optional | `void` |
| `info` | Optional | `void` |
| `warn` | Optional | `void` |

### `createApplication`

- **Package:** `@rovixjs-internal/core` · **Kind:** `function` · **Status:** Implemented
- **Description:** Create an isolated RovixJS application with feature and provider support.

```ts
export declare function createApplication<T>(options: ApplicationOptions<T>): CoreApplication<T>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Required | `ApplicationOptions<T>` |

### `createConfigurationSnapshot`

- **Package:** `@rovixjs-internal/core` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createConfigurationSnapshot<T>(definition: ConfigurationDefinition<T>): Promise<ConfigurationSnapshot<T>>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `definition` | Required | `ConfigurationDefinition<T>` |

### `createToken`

- **Package:** `@rovixjs-internal/core` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createToken<T>(description: string): Token<T>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `description` | Required | `string` |

### `DeepReadonly`

- **Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented

```ts
export type DeepReadonly<T> = T extends (...arguments_: never[]) => unknown ? T : T extends readonly (infer Element)[] ? readonly DeepReadonly<Element>[] : T extends object ? {
    readonly [Key in keyof T]: DeepReadonly<T[Key]>;
} : T;
```

### `DefineAliasProviderOptions`

- **Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface DefineAliasProviderOptions<T> {
    readonly final?: boolean;
    readonly provide: ProviderToken<T>;
    readonly useExisting: ProviderToken<T>;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `final` | Optional | `boolean` |
| `provide` | Required | `ProviderToken<T>` |
| `useExisting` | Required | `ProviderToken<T>` |

### `DefineClassProviderOptions`

- **Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `final` | Optional | `boolean` |
| `inject` | Optional | `readonly ProviderToken[]` |
| `provide` | Required | `ProviderToken<T>` |
| `scope` | Optional | `ProviderScope` |
| `useClass` | Required | `ClassConstructor<T>` |

### `DefineFactoryProviderOptions`

- **Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `factory` | Required | `(...dependencies: readonly unknown[]) => Promise<T> \| T` |
| `final` | Optional | `boolean` |
| `inject` | Optional | `readonly ProviderToken[]` |
| `provide` | Required | `ProviderToken<T>` |
| `scope` | Optional | `ProviderScope` |

### `defineFeature`

- **Package:** `@rovixjs-internal/core` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function defineFeature<TContext = unknown>(definition: FeatureDefinition<TContext>): FeatureDefinition<TContext>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `definition` | Required | `FeatureDefinition<TContext>` |

### `defineProvider`

- **Package:** `@rovixjs-internal/core` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function defineProvider<T>(options: DefineProviderOptions<T>): ProviderDefinition<T>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Required | `DefineProviderOptions<T>` |

### `DefineProviderOptions`

- **Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented

```ts
export type DefineProviderOptions<T = unknown> = DefineAliasProviderOptions<T> | DefineClassProviderOptions<T> | DefineFactoryProviderOptions<T> | DefineValueProviderOptions<T>;
```

### `DefineValueProviderOptions`

- **Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface DefineValueProviderOptions<T> extends ProviderLifecycle<T> {
    readonly final?: boolean;
    readonly provide: ProviderToken<T>;
    readonly useValue: T;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `final` | Optional | `boolean` |
| `provide` | Required | `ProviderToken<T>` |
| `useValue` | Required | `T` |

### `DiagnosticContextValue`

- **Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented

```ts
export type DiagnosticContextValue = boolean | number | string | null;
```

### `DisposableResource`

- **Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface DisposableResource {
    readonly dispose: (signal: AbortSignal) => Promise<void> | void;
    readonly name: string;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `dispose` | Required | `(signal: AbortSignal) => Promise<void> \| void` |
| `name` | Required | `string` |

### `FactoryProvider`

- **Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface FactoryProvider<T = unknown> extends ProviderBase<T> {
    readonly factory: (...dependencies: readonly unknown[]) => Promise<T> | T;
    readonly kind: "factory";
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `factory` | Required | `(...dependencies: readonly unknown[]) => Promise<T> \| T` |
| `kind` | Required | `"factory"` |

### `FeatureActionError`

- **Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class FeatureActionError extends RovixError {
    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);
}
```

### `FeatureCycleError`

- **Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class FeatureCycleError extends RovixError {
    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);
}
```

### `FeatureDefinition`

- **Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `context` | Optional | `(container: Container) => TContext` |
| `dependencies` | Optional | `readonly FeatureDefinition[]` |
| `dispose` | Optional | `(container: Container, signal: AbortSignal) => Promise<void> \| void` |
| `exports` | Optional | `readonly ProviderToken[]` |
| `global` | Optional | `boolean` |
| `initialize` | Optional | `(container: Container) => Promise<void> \| void` |
| `middleware` | Optional | `readonly unknown[]` |
| `name` | Required | `string` |
| `providers` | Optional | `readonly (ClassConstructor \| ProviderDefinition)[]` |
| `routes` | Optional | `FeatureRoutesDefinition` |

### `FeatureDuplicateError`

- **Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class FeatureDuplicateError extends RovixError {
    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);
}
```

### `FeatureHandlerContext`

- **Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented

```ts
export type FeatureHandlerContext<TContext, TRoot = Record<string, unknown>> = TRoot & {
    readonly context: TContext;
};
```

### `FeatureOverride`

- **Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented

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

### `FeatureOverrideError`

- **Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class FeatureOverrideError extends RovixError {
    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);
}
```

### `FeatureRoutesDefinition`

- **Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented

```ts
export type FeatureRoutesDefinition = FeatureRoutesMap | ((routes: unknown) => void);
```

### `FeatureRoutesMap`

- **Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented

```ts
export type FeatureRoutesMap = {
    readonly controller?: ClassConstructor;
    readonly prefix?: string;
    readonly routes: Readonly<Record<string, unknown>>;
};
```

### `FeatureVisibilityError`

- **Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class FeatureVisibilityError extends RovixError {
    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);
}
```

### `GraphBuilderOptions`

- **Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface GraphBuilderOptions {
    readonly features?: readonly FeatureDefinition[] | undefined;
    readonly overrides?: readonly ApplicationOverride[] | undefined;
    readonly providers?: readonly (ClassConstructor | ProviderDefinition)[] | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `features` | Optional | `readonly FeatureDefinition[] \| undefined` |
| `overrides` | Optional | `readonly ApplicationOverride[] \| undefined` |
| `providers` | Optional | `readonly (ClassConstructor \| ProviderDefinition)[] \| undefined` |

### `isLifecycleTransitionAllowed`

- **Package:** `@rovixjs-internal/core` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function isLifecycleTransitionAllowed(from: ApplicationState, to: ApplicationState): boolean;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `from` | Required | `ApplicationState` |
| `to` | Required | `ApplicationState` |

### `isToken`

- **Package:** `@rovixjs-internal/core` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function isToken(value: unknown): value is Token;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `value` | Required | `unknown` |

### `LifecycleStateError`

- **Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class LifecycleStateError extends RovixError {
    constructor(operation: string, state: string);
}
```

### `ProviderBase`

- **Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface ProviderBase<T> extends ProviderLifecycle<T> {
    readonly final?: boolean;
    readonly inject?: readonly ProviderToken[];
    readonly scope?: ProviderScope;
    readonly token: ProviderToken<T>;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `final` | Optional | `boolean` |
| `inject` | Optional | `readonly ProviderToken[]` |
| `scope` | Optional | `ProviderScope` |
| `token` | Required | `ProviderToken<T>` |

### `ProviderCycleError`

- **Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class ProviderCycleError extends RovixError {
    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);
}
```

### `ProviderDefinition`

- **Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented

```ts
export type ProviderDefinition<T = unknown> = AliasProvider<T> | ClassProvider<T> | FactoryProvider<T> | ValueProvider<T>;
```

### `ProviderDuplicateError`

- **Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class ProviderDuplicateError extends RovixError {
    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);
}
```

### `ProviderGraphBuilder`

- **Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class ProviderGraphBuilder {
    #private;
    build(options?: GraphBuilderOptions): {
        features: readonly FeatureDefinition[];
        graph: CompiledProviderGraph;
    };
}
```

### `ProviderLifecycle`

- **Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface ProviderLifecycle<T> {
    readonly dispose?: (instance: T, signal: AbortSignal) => Promise<void> | void;
    readonly initialize?: (instance: T) => Promise<void> | void;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `dispose` | Optional | `(instance: T, signal: AbortSignal) => Promise<void> \| void` |
| `initialize` | Optional | `(instance: T) => Promise<void> \| void` |

### `ProviderMetadataError`

- **Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class ProviderMetadataError extends RovixError {
    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);
}
```

### `ProviderMissingError`

- **Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class ProviderMissingError extends RovixError {
    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);
}
```

### `ProviderOverride`

- **Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented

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

### `ProviderOverrideError`

- **Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class ProviderOverrideError extends RovixError {
    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);
}
```

### `ProviderScope`

- **Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented

```ts
export type ProviderScope = "singleton" | "transient" | "request";
```

### `ProviderScopeError`

- **Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class ProviderScopeError extends RovixError {
    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);
}
```

### `ProviderToken`

- **Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented

```ts
export type ProviderToken<T = unknown> = Token<T> | ClassConstructor<T> | string | symbol;
```

### `RequestScopeContainer`

- **Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface RequestScopeContainer extends Container {
    dispose(signal?: AbortSignal): Promise<void>;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `dispose` | Required | `Promise<void>` |

### `ResourceCleanupTimeoutError`

- **Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class ResourceCleanupTimeoutError extends RovixError {
    constructor(resource: string, timeoutMs: number);
}
```

### `ResourceRegistrationError`

- **Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class ResourceRegistrationError extends RovixError {
    constructor(message: string);
}
```

### `RovixDiagnostic`

- **Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `category` | Required | `RovixErrorCategory` |
| `code` | Required | `string` |
| `context` | Required | `Readonly<Record<string, DiagnosticContextValue>>` |
| `message` | Required | `string` |
| `name` | Required | `string` |

### `RovixError`

- **Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented
- **Description:** The small common base for core failures. Error messages and diagnostic context must contain metadata only, never configuration values.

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

### `RovixErrorCategory`

- **Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented

```ts
export type RovixErrorCategory = "configuration" | "feature" | "lifecycle" | "provider" | "resource";
```

### `Token`

- **Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface Token<T = unknown> {
    readonly [tokenBrand]: true;
    readonly description: string;
    readonly __type?: T;
    toString(): string;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `[tokenBrand]` | Required | `true` |
| `description` | Required | `string` |
| `__type` | Optional | `T` |
| `toString` | Required | `string` |

### `tokenName`

- **Package:** `@rovixjs-internal/core` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function tokenName(token: ProviderToken): string;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `token` | Required | `ProviderToken` |

### `ValueProvider`

- **Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface ValueProvider<T = unknown> extends ProviderLifecycle<T> {
    readonly final?: boolean;
    readonly kind: "value";
    readonly token: ProviderToken<T>;
    readonly useValue: T;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `final` | Optional | `boolean` |
| `kind` | Required | `"value"` |
| `token` | Required | `ProviderToken<T>` |
| `useValue` | Required | `T` |
