// AUTO-GENERATED from docs/api-reference/API_CORE.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "api-core",
  "title": "API Reference — Core Kernel & DI",
  "section": "API Reference",
  "description": "Complete AST-verified symbol reference for @rovixjs-internal/core: createApplication, tokens, providers, features, configuration, lifecycle errors.",
  "keywords": [
    "api",
    "@rovixjs-internal/core",
    "createApplication",
    "createToken",
    "defineFeature"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "packages-covered",
      "text": "Packages Covered",
      "level": 2
    },
    {
      "id": "@rovixjs-internalcore",
      "text": "`@rovixjs-internal/core`",
      "level": 2
    },
    {
      "id": "aliasprovider",
      "text": "`AliasProvider`",
      "level": 3
    },
    {
      "id": "applicationcontainer",
      "text": "`ApplicationContainer`",
      "level": 3
    },
    {
      "id": "applicationinitializationcontext",
      "text": "`ApplicationInitializationContext`",
      "level": 3
    },
    {
      "id": "applicationinitializationerror",
      "text": "`ApplicationInitializationError`",
      "level": 3
    },
    {
      "id": "applicationoptions",
      "text": "`ApplicationOptions`",
      "level": 3
    },
    {
      "id": "applicationoverride",
      "text": "`ApplicationOverride`",
      "level": 3
    },
    {
      "id": "applicationshutdownerror",
      "text": "`ApplicationShutdownError`",
      "level": 3
    },
    {
      "id": "applicationstate",
      "text": "`ApplicationState`",
      "level": 3
    },
    {
      "id": "classconstructor",
      "text": "`ClassConstructor`",
      "level": 3
    },
    {
      "id": "classprovider",
      "text": "`ClassProvider`",
      "level": 3
    },
    {
      "id": "cleanupfailure",
      "text": "`CleanupFailure`",
      "level": 3
    },
    {
      "id": "compiledfeatureroute",
      "text": "`CompiledFeatureRoute`",
      "level": 3
    },
    {
      "id": "compiledprovidergraph",
      "text": "`CompiledProviderGraph`",
      "level": 3
    },
    {
      "id": "compilefeatureroutes",
      "text": "`compileFeatureRoutes`",
      "level": 3
    },
    {
      "id": "configurationdefinition",
      "text": "`ConfigurationDefinition`",
      "level": 3
    },
    {
      "id": "configurationpath",
      "text": "`ConfigurationPath`",
      "level": 3
    },
    {
      "id": "configurationpathsegment",
      "text": "`ConfigurationPathSegment`",
      "level": 3
    },
    {
      "id": "configurationsnapshot",
      "text": "`ConfigurationSnapshot`",
      "level": 3
    },
    {
      "id": "configurationvalidationerror",
      "text": "`ConfigurationValidationError`",
      "level": 3
    },
    {
      "id": "configurationvalueerror",
      "text": "`ConfigurationValueError`",
      "level": 3
    },
    {
      "id": "container",
      "text": "`Container`",
      "level": 3
    },
    {
      "id": "coreapplication",
      "text": "`CoreApplication`",
      "level": 3
    },
    {
      "id": "corelogevent",
      "text": "`CoreLogEvent`",
      "level": 3
    },
    {
      "id": "corelogger",
      "text": "`CoreLogger`",
      "level": 3
    },
    {
      "id": "createapplication",
      "text": "`createApplication`",
      "level": 3
    },
    {
      "id": "createconfigurationsnapshot",
      "text": "`createConfigurationSnapshot`",
      "level": 3
    },
    {
      "id": "createtoken",
      "text": "`createToken`",
      "level": 3
    },
    {
      "id": "deepreadonly",
      "text": "`DeepReadonly`",
      "level": 3
    },
    {
      "id": "definealiasprovideroptions",
      "text": "`DefineAliasProviderOptions`",
      "level": 3
    },
    {
      "id": "defineclassprovideroptions",
      "text": "`DefineClassProviderOptions`",
      "level": 3
    },
    {
      "id": "definefactoryprovideroptions",
      "text": "`DefineFactoryProviderOptions`",
      "level": 3
    },
    {
      "id": "definefeature",
      "text": "`defineFeature`",
      "level": 3
    },
    {
      "id": "defineprovider",
      "text": "`defineProvider`",
      "level": 3
    },
    {
      "id": "defineprovideroptions",
      "text": "`DefineProviderOptions`",
      "level": 3
    },
    {
      "id": "definevalueprovideroptions",
      "text": "`DefineValueProviderOptions`",
      "level": 3
    },
    {
      "id": "diagnosticcontextvalue",
      "text": "`DiagnosticContextValue`",
      "level": 3
    },
    {
      "id": "disposableresource",
      "text": "`DisposableResource`",
      "level": 3
    },
    {
      "id": "factoryprovider",
      "text": "`FactoryProvider`",
      "level": 3
    },
    {
      "id": "featureactionerror",
      "text": "`FeatureActionError`",
      "level": 3
    },
    {
      "id": "featurecycleerror",
      "text": "`FeatureCycleError`",
      "level": 3
    },
    {
      "id": "featuredefinition",
      "text": "`FeatureDefinition`",
      "level": 3
    },
    {
      "id": "featureduplicateerror",
      "text": "`FeatureDuplicateError`",
      "level": 3
    },
    {
      "id": "featurehandlercontext",
      "text": "`FeatureHandlerContext`",
      "level": 3
    },
    {
      "id": "featureoverride",
      "text": "`FeatureOverride`",
      "level": 3
    },
    {
      "id": "featureoverrideerror",
      "text": "`FeatureOverrideError`",
      "level": 3
    },
    {
      "id": "featureroutesdefinition",
      "text": "`FeatureRoutesDefinition`",
      "level": 3
    },
    {
      "id": "featureroutesmap",
      "text": "`FeatureRoutesMap`",
      "level": 3
    },
    {
      "id": "featurevisibilityerror",
      "text": "`FeatureVisibilityError`",
      "level": 3
    },
    {
      "id": "graphbuilderoptions",
      "text": "`GraphBuilderOptions`",
      "level": 3
    },
    {
      "id": "islifecycletransitionallowed",
      "text": "`isLifecycleTransitionAllowed`",
      "level": 3
    },
    {
      "id": "istoken",
      "text": "`isToken`",
      "level": 3
    },
    {
      "id": "lifecyclestateerror",
      "text": "`LifecycleStateError`",
      "level": 3
    },
    {
      "id": "providerbase",
      "text": "`ProviderBase`",
      "level": 3
    },
    {
      "id": "providercycleerror",
      "text": "`ProviderCycleError`",
      "level": 3
    },
    {
      "id": "providerdefinition",
      "text": "`ProviderDefinition`",
      "level": 3
    },
    {
      "id": "providerduplicateerror",
      "text": "`ProviderDuplicateError`",
      "level": 3
    },
    {
      "id": "providergraphbuilder",
      "text": "`ProviderGraphBuilder`",
      "level": 3
    },
    {
      "id": "providerlifecycle",
      "text": "`ProviderLifecycle`",
      "level": 3
    },
    {
      "id": "providermetadataerror",
      "text": "`ProviderMetadataError`",
      "level": 3
    },
    {
      "id": "providermissingerror",
      "text": "`ProviderMissingError`",
      "level": 3
    },
    {
      "id": "provideroverride",
      "text": "`ProviderOverride`",
      "level": 3
    },
    {
      "id": "provideroverrideerror",
      "text": "`ProviderOverrideError`",
      "level": 3
    },
    {
      "id": "providerscope",
      "text": "`ProviderScope`",
      "level": 3
    },
    {
      "id": "providerscopeerror",
      "text": "`ProviderScopeError`",
      "level": 3
    },
    {
      "id": "providertoken",
      "text": "`ProviderToken`",
      "level": 3
    },
    {
      "id": "requestscopecontainer",
      "text": "`RequestScopeContainer`",
      "level": 3
    },
    {
      "id": "resourcecleanuptimeouterror",
      "text": "`ResourceCleanupTimeoutError`",
      "level": 3
    },
    {
      "id": "resourceregistrationerror",
      "text": "`ResourceRegistrationError`",
      "level": 3
    },
    {
      "id": "rovixdiagnostic",
      "text": "`RovixDiagnostic`",
      "level": 3
    },
    {
      "id": "rovixerror",
      "text": "`RovixError`",
      "level": 3
    },
    {
      "id": "rovixerrorcategory",
      "text": "`RovixErrorCategory`",
      "level": 3
    },
    {
      "id": "token",
      "text": "`Token`",
      "level": 3
    },
    {
      "id": "tokenname",
      "text": "`tokenName`",
      "level": 3
    },
    {
      "id": "valueprovider",
      "text": "`ValueProvider`",
      "level": 3
    }
  ],
  "sections": [
    {
      "title": "Packages Covered",
      "table": {
        "headers": [
          "Package",
          "Canonical",
          "Re-exports",
          "Total AST",
          "Status",
          "Role"
        ],
        "rows": [
          [
            "`@rovixjs-internal/core`",
            "74",
            "0",
            "74",
            "Implemented",
            "Application container, feature boundaries, configuration snapshots, provider lifecycle, and typed runtime errors."
          ]
        ]
      }
    },
    {
      "title": "`@rovixjs-internal/core`",
      "text": "Application container, feature boundaries, configuration snapshots, provider lifecycle, and typed runtime errors. Total AST-verified exports: **74** (**74** canonical, **0** re-exports).",
      "table": {
        "headers": [
          "Symbol",
          "Kind",
          "Stability",
          "Summary"
        ],
        "rows": [
          [
            "[`AliasProvider`](#aliasprovider)",
            "`interface`",
            "Public",
            "Normalized provider definition mapping one ProviderToken as an alias to another existing ProviderToken."
          ],
          [
            "[`ApplicationContainer`](#applicationcontainer)",
            "`interface`",
            "Public",
            "Root dependency injection container interface extending Container with per-request scope creation."
          ],
          [
            "[`ApplicationInitializationContext`](#applicationinitializationcontext)",
            "`interface`",
            "Public",
            "Context passed to ApplicationOptions.initialize after configuration, providers, compiled routes, and feature initialize hooks succeed."
          ],
          [
            "[`ApplicationInitializationError`](#applicationinitializationerror)",
            "`class`",
            "Public",
            "Lifecycle error thrown when application startup fails, capturing the primary cause and any rollback cleanup failures."
          ],
          [
            "[`ApplicationOptions`](#applicationoptions)",
            "`interface`",
            "Public",
            "Configuration and lifecycle options accepted by createApplication."
          ],
          [
            "[`ApplicationOverride`](#applicationoverride)",
            "`type`",
            "Public",
            "Union type of feature-level and provider-level overrides accepted by ApplicationOptions and GraphBuilderOptions."
          ],
          [
            "[`ApplicationShutdownError`](#applicationshutdownerror)",
            "`class`",
            "Public",
            "Lifecycle error thrown when one or more resources fail or time out during application shutdown."
          ],
          [
            "[`ApplicationState`](#applicationstate)",
            "`type`",
            "Public",
            "Union of valid states in the RovixJS core application lifecycle state machine."
          ],
          [
            "[`ClassConstructor`](#classconstructor)",
            "`type`",
            "Public",
            "Constructor type representing a class usable both as a DI token and instantiable target."
          ],
          [
            "[`ClassProvider`](#classprovider)",
            "`interface`",
            "Public",
            "Normalized provider definition instantiating a class constructor with injected dependencies."
          ],
          [
            "[`CleanupFailure`](#cleanupfailure)",
            "`interface`",
            "Public",
            "Frozen record describing a single resource disposal error or timeout during rollback or shutdown."
          ],
          [
            "[`CompiledFeatureRoute`](#compiledfeatureroute)",
            "`interface`",
            "Public",
            "Normalized, immutable route entry produced by compileFeatureRoutes for mounting into an HTTP router."
          ],
          [
            "[`CompiledProviderGraph`](#compiledprovidergraph)",
            "`class`",
            "Public",
            "Compiled dependency injection container executing topological singleton initialization, synchronous resolution, and per-request scoping."
          ],
          [
            "[`compileFeatureRoutes`](#compilefeatureroutes)",
            "`function`",
            "Internal / Plumbing",
            "Compiles declarative FeatureRoutesMap tables from active features into frozen CompiledFeatureRoute descriptors bound to a DI container."
          ],
          [
            "[`ConfigurationDefinition`](#configurationdefinition)",
            "`interface`",
            "Public",
            "Declarative specification describing configuration defaults, raw input, validation function, and secret redaction paths."
          ],
          [
            "[`ConfigurationPath`](#configurationpath)",
            "`type`",
            "Public",
            "Readonly path tuple/array of string keys and numeric indices locating a nested value in a configuration object."
          ],
          [
            "[`ConfigurationPathSegment`](#configurationpathsegment)",
            "`type`",
            "Public",
            "Single step (object property name or array index) within a ConfigurationPath."
          ],
          [
            "[`ConfigurationSnapshot`](#configurationsnapshot)",
            "`class`",
            "Public",
            "Immutable, deeply frozen configuration container that protects runtime reads via get() and redacts sensitive paths on serialization."
          ],
          [
            "[`ConfigurationValidationError`](#configurationvalidationerror)",
            "`class`",
            "Public",
            "Error thrown when ConfigurationDefinition.validate throws or rejects."
          ],
          [
            "[`ConfigurationValueError`](#configurationvalueerror)",
            "`class`",
            "Public",
            "Error thrown when configuration input, validated data, or secretPaths violate structural or safety constraints."
          ],
          [
            "[`Container`](#container)",
            "`interface`",
            "Public",
            "Minimal dependency lookup contract for resolving and checking registered provider tokens."
          ],
          [
            "[`CoreApplication`](#coreapplication)",
            "`interface`",
            "Public",
            "Engine-neutral application interface exposing lifecycle state, configuration snapshot, DI container, compiled feature routes, and initialize/shutdown controls."
          ],
          [
            "[`CoreLogEvent`](#corelogevent)",
            "`interface`",
            "Public",
            "Structured log payload emitted by CoreApplication during startup, rollback, and shutdown transitions."
          ],
          [
            "[`CoreLogger`](#corelogger)",
            "`interface`",
            "Public",
            "Minimal structured logger adapter interface accepted by ApplicationOptions.logger."
          ],
          [
            "[`createApplication`](#createapplication)",
            "`function`",
            "Public",
            "Creates an isolated CoreApplication instance managing configuration snapshots, DI graph, feature routes, and resource lifecycle."
          ],
          [
            "[`createConfigurationSnapshot`](#createconfigurationsnapshot)",
            "`function`",
            "Public",
            "Merges defaults with input, runs async or sync validation, and wraps the result in a frozen ConfigurationSnapshot."
          ],
          [
            "[`createToken`](#createtoken)",
            "`function`",
            "Public",
            "Creates a unique, frozen, branded DI token carrying static type T without string-key collisions."
          ],
          [
            "[`DeepReadonly`](#deepreadonly)",
            "`type`",
            "Public",
            "Recursive TypeScript utility type marking object properties and arrays readonly while leaving functions unchanged."
          ],
          [
            "[`DefineAliasProviderOptions`](#definealiasprovideroptions)",
            "`interface`",
            "Public",
            "Input options for creating an AliasProvider with defineProvider()."
          ],
          [
            "[`DefineClassProviderOptions`](#defineclassprovideroptions)",
            "`interface`",
            "Public",
            "Input options for creating a ClassProvider with defineProvider()."
          ],
          [
            "[`DefineFactoryProviderOptions`](#definefactoryprovideroptions)",
            "`interface`",
            "Public",
            "Input options for creating a FactoryProvider with defineProvider()."
          ],
          [
            "[`defineFeature`](#definefeature)",
            "`function`",
            "Public",
            "Validates and freezes a cohesive FeatureDefinition module declaring providers, exports, dependencies, middleware, routes, and lifecycle hooks."
          ],
          [
            "[`defineProvider`](#defineprovider)",
            "`function`",
            "Public",
            "Validates and freezes a typed ProviderDefinition from value, alias, factory, or class options."
          ],
          [
            "[`DefineProviderOptions`](#defineprovideroptions)",
            "`type`",
            "Public",
            "Discriminated union of all four option shapes accepted by defineProvider()."
          ],
          [
            "[`DefineValueProviderOptions`](#definevalueprovideroptions)",
            "`interface`",
            "Public",
            "Input options for creating a ValueProvider with defineProvider()."
          ],
          [
            "[`DiagnosticContextValue`](#diagnosticcontextvalue)",
            "`type`",
            "Public",
            "Union of primitive metadata types permitted inside RovixError diagnostic context records."
          ],
          [
            "[`DisposableResource`](#disposableresource)",
            "`interface`",
            "Public",
            "Named cleanup unit registered during initialization and disposed sequentially in reverse order during rollback or shutdown."
          ],
          [
            "[`FactoryProvider`](#factoryprovider)",
            "`interface`",
            "Public",
            "Normalized provider definition constructing an instance via a factory function."
          ],
          [
            "[`FeatureActionError`](#featureactionerror)",
            "`class`",
            "Public",
            "Feature compilation error thrown when a declarative route references a missing or non-callable controller method."
          ],
          [
            "[`FeatureCycleError`](#featurecycleerror)",
            "`class`",
            "Public",
            "Feature graph error thrown when features form a circular dependency chain."
          ],
          [
            "[`FeatureDefinition`](#featuredefinition)",
            "`interface`",
            "Public",
            "Module contract encapsulating feature providers, cross-feature exports/dependencies, middleware, routes, context builder, and lifecycle hooks."
          ],
          [
            "[`FeatureDuplicateError`](#featureduplicateerror)",
            "`class`",
            "Public",
            "Feature registration error thrown when two active features share the same name."
          ],
          [
            "[`FeatureHandlerContext`](#featurehandlercontext)",
            "`type`",
            "Public",
            "Helper type augmenting a root request context type with a typed readonly context slice from FeatureDefinition.context."
          ],
          [
            "[`FeatureOverride`](#featureoverride)",
            "`type`",
            "Public",
            "Override instruction to either disable a named feature or replace it with another FeatureDefinition."
          ],
          [
            "[`FeatureOverrideError`](#featureoverrideerror)",
            "`class`",
            "Public",
            "Feature error subclass representing missing feature override targets."
          ],
          [
            "[`FeatureRoutesDefinition`](#featureroutesdefinition)",
            "`type`",
            "Public",
            "Union of declarative FeatureRoutesMap objects or callback route configurators."
          ],
          [
            "[`FeatureRoutesMap`](#featureroutesmap)",
            "`type`",
            "Public",
            "Declarative route table object mapping 'METHOD /path' entries to handlers, action names, or route option objects."
          ],
          [
            "[`FeatureVisibilityError`](#featurevisibilityerror)",
            "`class`",
            "Public",
            "Feature encapsulation error thrown when a feature consumes an unexported or undeclared peer feature provider."
          ],
          [
            "[`GraphBuilderOptions`](#graphbuilderoptions)",
            "`interface`",
            "Public",
            "Input options accepted by ProviderGraphBuilder.build()."
          ],
          [
            "[`isLifecycleTransitionAllowed`](#islifecycletransitionallowed)",
            "`function`",
            "Public",
            "Checks whether transitioning an application between two ApplicationState values is valid."
          ],
          [
            "[`isToken`](#istoken)",
            "`function`",
            "Public",
            "Runtime type guard checking whether an unknown value is a branded Rovix Token object."
          ],
          [
            "[`LifecycleStateError`](#lifecyclestateerror)",
            "`class`",
            "Public",
            "Lifecycle error thrown when an invalid application operation or state transition is attempted."
          ],
          [
            "[`ProviderBase`](#providerbase)",
            "`interface`",
            "Public",
            "Shared base metadata interface for class and factory provider definitions."
          ],
          [
            "[`ProviderCycleError`](#providercycleerror)",
            "`class`",
            "Public",
            "DI graph error thrown when provider dependencies contain a cycle."
          ],
          [
            "[`ProviderDefinition`](#providerdefinition)",
            "`type`",
            "Public",
            "Union of all normalized provider definition shapes consumed by ProviderGraphBuilder and ApplicationOptions."
          ],
          [
            "[`ProviderDuplicateError`](#providerduplicateerror)",
            "`class`",
            "Public",
            "DI graph error thrown when multiple providers register the same token."
          ],
          [
            "[`ProviderGraphBuilder`](#providergraphbuilder)",
            "`class`",
            "Public",
            "Validates features, providers, overrides, visibility boundaries, cycles, and scope rules, producing a CompiledProviderGraph."
          ],
          [
            "[`ProviderLifecycle`](#providerlifecycle)",
            "`interface`",
            "Public",
            "Optional startup initialization and teardown disposal hooks attachable to value, class, and factory providers."
          ],
          [
            "[`ProviderMetadataError`](#providermetadataerror)",
            "`class`",
            "Public",
            "DI error thrown when a class provider with constructor parameters lacks dependency injection metadata."
          ],
          [
            "[`ProviderMissingError`](#providermissingerror)",
            "`class`",
            "Public",
            "DI error thrown when a requested or depended-upon provider token cannot be found or resolved."
          ],
          [
            "[`ProviderOverride`](#provideroverride)",
            "`type`",
            "Public",
            "Override instruction replacing a provider token with a new class, factory, or value binding."
          ],
          [
            "[`ProviderOverrideError`](#provideroverrideerror)",
            "`class`",
            "Public",
            "DI error thrown when an override attempts to replace a provider marked final: true."
          ],
          [
            "[`ProviderScope`](#providerscope)",
            "`type`",
            "Public",
            "Union of DI lifetime scopes supported by RovixJS providers."
          ],
          [
            "[`ProviderScopeError`](#providerscopeerror)",
            "`class`",
            "Public",
            "DI error thrown when provider scope rules are violated at compile time or resolution time."
          ],
          [
            "[`ProviderToken`](#providertoken)",
            "`type`",
            "Public",
            "Union of all valid DI lookup keys accepted by containers and provider definitions."
          ],
          [
            "[`RequestScopeContainer`](#requestscopecontainer)",
            "`interface`",
            "Public",
            "Scoped container created per request that caches request-scoped instances and disposes them when finished."
          ],
          [
            "[`ResourceCleanupTimeoutError`](#resourcecleanuptimeouterror)",
            "`class`",
            "Public",
            "Resource error recorded inside CleanupFailure when a resource disposer exceeds the rollback or shutdown deadline."
          ],
          [
            "[`ResourceRegistrationError`](#resourceregistrationerror)",
            "`class`",
            "Public",
            "Resource error thrown when registering an invalid resource name or registering after cleanup has started."
          ],
          [
            "[`RovixDiagnostic`](#rovixdiagnostic)",
            "`interface`",
            "Public",
            "Serializable diagnostic snapshot produced by RovixError.toDiagnostic(), toJSON(), and Node inspect."
          ],
          [
            "[`RovixError`](#rovixerror)",
            "`class`",
            "Public",
            "Common metadata-only base Error class for all core framework failures."
          ],
          [
            "[`RovixErrorCategory`](#rovixerrorcategory)",
            "`type`",
            "Public",
            "Union of error subsystem categories used by RovixError and RovixDiagnostic."
          ],
          [
            "[`Token`](#token)",
            "`interface`",
            "Public",
            "Branded opaque token record produced by createToken<T> carrying a phantom type parameter and readable description."
          ],
          [
            "[`tokenName`](#tokenname)",
            "`function`",
            "Public",
            "Formats any ProviderToken into a readable string for logs and diagnostic errors."
          ],
          [
            "[`ValueProvider`](#valueprovider)",
            "`interface`",
            "Public",
            "Normalized provider definition binding a precomputed constant or instance directly to a token."
          ]
        ]
      }
    },
    {
      "title": "`AliasProvider`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { AliasProvider } from \"@rovixjs-internal/core\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Normalized provider definition mapping one ProviderToken as an alias to another existing ProviderToken.",
        "**Behavior & Lifecycle:** Treated as 'singleton' scope in CompiledProviderGraph and ProviderGraphBuilder."
      ],
      "code": {
        "id": "api-core-code-1",
        "language": "typescript",
        "filename": "api-core-1.ts",
        "content": "export interface AliasProvider<T = unknown> {\n    readonly final?: boolean;\n    readonly kind: \"alias\";\n    readonly token: ProviderToken<T>;\n    readonly useExisting: ProviderToken<T>;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`final`",
            "Optional",
            "`boolean`",
            "Optional boolean preventing overrides."
          ],
          [
            "`kind`",
            "Required",
            "`\"alias\"`",
            "Literal 'alias'."
          ],
          [
            "`token`",
            "Required",
            "`ProviderToken<T>`",
            "Alias ProviderToken<T>."
          ],
          [
            "`useExisting`",
            "Required",
            "`ProviderToken<T>`",
            "Target ProviderToken<T> resolved as dependency."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`DefineAliasProviderOptions`](#definealiasprovideroptions) · [`ProviderDefinition`](#providerdefinition) · [`defineProvider`](#defineprovider)"
    },
    {
      "title": "`ApplicationContainer`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ApplicationContainer } from \"@rovixjs-internal/core\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Root dependency injection container interface extending Container with per-request scope creation.",
        "**Behavior & Lifecycle:** Implemented by CompiledProviderGraph and exposed as CoreApplication.container after graph compilation.",
        "**Errors & Edge Cases:** get() throws ProviderMissingError if uninitialized or unregistered, or ProviderScopeError for request-scoped tokens."
      ],
      "code": {
        "id": "api-core-code-2",
        "language": "typescript",
        "filename": "api-core-2.ts",
        "content": "export interface ApplicationContainer extends Container {\n    createRequestScope(): RequestScopeContainer;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`createRequestScope`",
            "Required",
            "`() => RequestScopeContainer`",
            "Creates an isolated child RequestScopeContainer for resolving request-scoped providers."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`Container`](#container) · [`RequestScopeContainer`](#requestscopecontainer) · [`CompiledProviderGraph`](#compiledprovidergraph)"
    },
    {
      "title": "`ApplicationInitializationContext`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ApplicationInitializationContext } from \"@rovixjs-internal/core\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Context passed to ApplicationOptions.initialize after configuration, providers, compiled routes, and feature initialize hooks succeed.",
        "**Behavior & Lifecycle:** Resources registered here are disposed in LIFO order by ResourceManager on startup failure rollback or shutdown.",
        "**Errors & Edge Cases:** Calling registerResource after cleanup begins or with an invalid name throws ResourceRegistrationError."
      ],
      "code": {
        "id": "api-core-code-3",
        "language": "typescript",
        "filename": "api-core-3.ts",
        "content": "export interface ApplicationInitializationContext<T> {\n    readonly configuration: ConfigurationSnapshot<T>;\n    readonly container: ApplicationContainer;\n    readonly registerResource: (resource: DisposableResource) => void;\n    readonly routes: readonly CompiledFeatureRoute[];\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`configuration`",
            "Required",
            "`ConfigurationSnapshot<T>`",
            "Readonly ConfigurationSnapshot<T> produced for the application."
          ],
          [
            "`container`",
            "Required",
            "`ApplicationContainer`",
            "Initialized ApplicationContainer (CompiledProviderGraph)."
          ],
          [
            "`registerResource`",
            "Required",
            "`(resource: DisposableResource) => void`",
            "Callback (resource: DisposableResource) => void registering cleanup hooks for rollback and shutdown."
          ],
          [
            "`routes`",
            "Required",
            "`readonly CompiledFeatureRoute[]`",
            "Readonly array of CompiledFeatureRoute entries compiled from active features."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`ApplicationOptions`](#applicationoptions) · [`createApplication`](#createapplication) · [`ConfigurationSnapshot`](#configurationsnapshot) · [`ApplicationContainer`](#applicationcontainer) · [`DisposableResource`](#disposableresource) · [`CompiledFeatureRoute`](#compiledfeatureroute)"
    },
    {
      "title": "`ApplicationInitializationError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { ApplicationInitializationError } from \"@rovixjs-internal/core\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Lifecycle error thrown when application startup fails, capturing the primary cause and any rollback cleanup failures.",
        "**Behavior & Lifecycle:** Sets code='ROVIX_CORE_INITIALIZATION_FAILED', category='lifecycle', context={ cleanupFailureCount }, and freezes cleanupFailures.",
        "**Errors & Edge Cases:** Constructed and thrown by CoreApplication.initialize() upon startup failure after rollback."
      ],
      "code": {
        "id": "api-core-code-4",
        "language": "typescript",
        "filename": "api-core-4.ts",
        "content": "export declare class ApplicationInitializationError extends RovixError {\n    readonly cleanupFailures: readonly CleanupFailure[];\n    constructor(cause: unknown, cleanupFailures: readonly CleanupFailure[]);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`cause`",
            "Required",
            "`unknown`",
            "Primary error thrown during initialization."
          ],
          [
            "`cleanupFailures`",
            "Required",
            "`readonly CleanupFailure[]`",
            "Readonly array of CleanupFailure entries recorded during startup rollback."
          ]
        ]
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Kind",
          "Type / Signature",
          "Description"
        ],
        "rows": [
          [
            "`cleanupFailures`",
            "readonly property (required)",
            "`readonly CleanupFailure[]`",
            "Readonly array of CleanupFailure entries recorded during startup rollback."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RovixError`](#rovixerror) · [`CleanupFailure`](#cleanupfailure) · [`CoreApplication`](#coreapplication) · [`ApplicationShutdownError`](#applicationshutdownerror)"
    },
    {
      "title": "`ApplicationOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ApplicationOptions } from \"@rovixjs-internal/core\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Configuration and lifecycle options accepted by createApplication.",
        "**Behavior & Lifecycle:** Shallow-copied and frozen by createApplication.",
        "**Errors & Edge Cases:** Non-finite or negative rollbackTimeoutMs or shutdownTimeoutMs causes createApplication to throw RangeError."
      ],
      "code": {
        "id": "api-core-code-5",
        "language": "typescript",
        "filename": "api-core-5.ts",
        "content": "export interface ApplicationOptions<T> {\n    readonly configuration: ConfigurationDefinition<T>;\n    readonly features?: readonly FeatureDefinition[] | undefined;\n    readonly initialize?: ((context: ApplicationInitializationContext<T>) => Promise<void> | void) | undefined;\n    readonly logger?: CoreLogger | undefined;\n    readonly overrides?: readonly ApplicationOverride[] | undefined;\n    readonly providers?: readonly (ClassConstructor | ProviderDefinition)[] | undefined;\n    readonly rollbackTimeoutMs?: number | undefined;\n    readonly shutdownTimeoutMs?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`configuration`",
            "Required",
            "`ConfigurationDefinition<T>`",
            "Required ConfigurationDefinition<T> used to merge, validate, and snapshot config."
          ],
          [
            "`features`",
            "Optional",
            "`readonly FeatureDefinition[] | undefined`",
            "Optional readonly FeatureDefinition[] modules."
          ],
          [
            "`initialize`",
            "Optional",
            "`((context: ApplicationInitializationContext<T>) => Promise<void> | void) | undefined`",
            "Optional (context: ApplicationInitializationContext<T>) => Promise<void> | void startup hook."
          ],
          [
            "`logger`",
            "Optional",
            "`CoreLogger | undefined`",
            "Optional CoreLogger receiving frozen lifecycle and cleanup failure events."
          ],
          [
            "`overrides`",
            "Optional",
            "`readonly ApplicationOverride[] | undefined`",
            "Optional readonly ApplicationOverride[] for disabling/replacing features or replacing providers."
          ],
          [
            "`providers`",
            "Optional",
            "`readonly (ClassConstructor | ProviderDefinition)[] | undefined`",
            "Optional readonly (ClassConstructor | ProviderDefinition)[] root DI bindings."
          ],
          [
            "`rollbackTimeoutMs`",
            "Optional",
            "`number | undefined`",
            "Optional finite non-negative cleanup deadline on failed initialize (default 10000)."
          ],
          [
            "`shutdownTimeoutMs`",
            "Optional",
            "`number | undefined`",
            "Optional finite non-negative cleanup deadline during shutdown (default 10000)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createApplication`](#createapplication) · [`CoreApplication`](#coreapplication) · [`ConfigurationDefinition`](#configurationdefinition) · [`FeatureDefinition`](#featuredefinition) · [`ApplicationOverride`](#applicationoverride) · [`ProviderDefinition`](#providerdefinition) · [`CoreLogger`](#corelogger)"
    },
    {
      "title": "`ApplicationOverride`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ApplicationOverride } from \"@rovixjs-internal/core\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Union type of feature-level and provider-level overrides accepted by ApplicationOptions and GraphBuilderOptions.",
        "**Behavior & Lifecycle:** Combines FeatureOverride and ProviderOverride."
      ],
      "code": {
        "id": "api-core-code-6",
        "language": "typescript",
        "filename": "api-core-6.ts",
        "content": "export type ApplicationOverride = FeatureOverride | ProviderOverride;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`FeatureOverride`](#featureoverride) · [`ProviderOverride`](#provideroverride) · [`ApplicationOptions`](#applicationoptions) · [`GraphBuilderOptions`](#graphbuilderoptions)"
    },
    {
      "title": "`ApplicationShutdownError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { ApplicationShutdownError } from \"@rovixjs-internal/core\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Lifecycle error thrown when one or more resources fail or time out during application shutdown.",
        "**Behavior & Lifecycle:** Sets code='ROVIX_CORE_SHUTDOWN_FAILED', category='lifecycle', cause=cleanupFailures[0]?.cause, context={ cleanupFailureCount }, and freezes cleanupFailures.",
        "**Errors & Edge Cases:** Constructed and thrown by CoreApplication.shutdown() when cleanupFailures.length > 0."
      ],
      "code": {
        "id": "api-core-code-7",
        "language": "typescript",
        "filename": "api-core-7.ts",
        "content": "export declare class ApplicationShutdownError extends RovixError {\n    readonly cleanupFailures: readonly CleanupFailure[];\n    constructor(cleanupFailures: readonly CleanupFailure[]);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`cleanupFailures`",
            "Required",
            "`readonly CleanupFailure[]`",
            "Non-empty readonly array of CleanupFailure entries from ResourceManager.disposeAll."
          ]
        ]
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Kind",
          "Type / Signature",
          "Description"
        ],
        "rows": [
          [
            "`cleanupFailures`",
            "readonly property (required)",
            "`readonly CleanupFailure[]`",
            "Non-empty readonly array of CleanupFailure entries from ResourceManager.disposeAll."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RovixError`](#rovixerror) · [`CleanupFailure`](#cleanupfailure) · [`CoreApplication`](#coreapplication) · [`ApplicationInitializationError`](#applicationinitializationerror)"
    },
    {
      "title": "`ApplicationState`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ApplicationState } from \"@rovixjs-internal/core\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Union of valid states in the RovixJS core application lifecycle state machine.",
        "**Behavior & Lifecycle:** Values are 'created' | 'initializing' | 'ready' | 'shuttingDown' | 'stopped' | 'failed'."
      ],
      "code": {
        "id": "api-core-code-8",
        "language": "typescript",
        "filename": "api-core-8.ts",
        "content": "export type ApplicationState = \"created\" | \"initializing\" | \"ready\" | \"shuttingDown\" | \"stopped\" | \"failed\";",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`isLifecycleTransitionAllowed`](#islifecycletransitionallowed) · [`CoreApplication`](#coreapplication) · [`LifecycleStateError`](#lifecyclestateerror)"
    },
    {
      "title": "`ClassConstructor`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ClassConstructor } from \"@rovixjs-internal/core\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Constructor type representing a class usable both as a DI token and instantiable target.",
        "**Behavior & Lifecycle:** Declared as new (...arguments_: never[]) => T."
      ],
      "code": {
        "id": "api-core-code-9",
        "language": "typescript",
        "filename": "api-core-9.ts",
        "content": "export type ClassConstructor<T = unknown> = new (...arguments_: never[]) => T;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`ProviderToken`](#providertoken) · [`ClassProvider`](#classprovider) · [`FeatureRoutesMap`](#featureroutesmap) · [`ApplicationOptions`](#applicationoptions)"
    },
    {
      "title": "`ClassProvider`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ClassProvider } from \"@rovixjs-internal/core\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Normalized provider definition instantiating a class constructor with injected dependencies.",
        "**Behavior & Lifecycle:** Extends ProviderBase<T>. Defaults scope to 'singleton'; falls back to static inject property on useClass if inject is omitted."
      ],
      "code": {
        "id": "api-core-code-10",
        "language": "typescript",
        "filename": "api-core-10.ts",
        "content": "export interface ClassProvider<T = unknown> extends ProviderBase<T> {\n    readonly kind: \"class\";\n    readonly useClass: ClassConstructor<T>;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`kind`",
            "Required",
            "`\"class\"`",
            "Literal 'class'."
          ],
          [
            "`useClass`",
            "Required",
            "`ClassConstructor<T>`",
            "ClassConstructor<T> instantiated via Reflect.construct."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`DefineClassProviderOptions`](#defineclassprovideroptions) · [`ProviderBase`](#providerbase) · [`ProviderDefinition`](#providerdefinition) · [`defineProvider`](#defineprovider)"
    },
    {
      "title": "`CleanupFailure`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { CleanupFailure } from \"@rovixjs-internal/core\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Frozen record describing a single resource disposal error or timeout during rollback or shutdown.",
        "**Behavior & Lifecycle:** Stored in frozen arrays on ApplicationInitializationError and ApplicationShutdownError."
      ],
      "code": {
        "id": "api-core-code-11",
        "language": "typescript",
        "filename": "api-core-11.ts",
        "content": "export interface CleanupFailure {\n    readonly cause: unknown;\n    readonly resource: string;\n    readonly timedOut: boolean;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`cause`",
            "Required",
            "`unknown`",
            "Error thrown by resource.dispose or ResourceCleanupTimeoutError."
          ],
          [
            "`resource`",
            "Required",
            "`string`",
            "Name of the DisposableResource that failed."
          ],
          [
            "`timedOut`",
            "Required",
            "`boolean`",
            "True if the failure resulted from exceeding the disposal deadline."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`ApplicationInitializationError`](#applicationinitializationerror) · [`ApplicationShutdownError`](#applicationshutdownerror) · [`ResourceCleanupTimeoutError`](#resourcecleanuptimeouterror) · [`DisposableResource`](#disposableresource)"
    },
    {
      "title": "`CompiledFeatureRoute`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { CompiledFeatureRoute } from \"@rovixjs-internal/core\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Normalized, immutable route entry produced by compileFeatureRoutes for mounting into an HTTP router.",
        "**Behavior & Lifecycle:** Returned as frozen objects inside a frozen array from compileFeatureRoutes and CoreApplication.routes."
      ],
      "code": {
        "id": "api-core-code-12",
        "language": "typescript",
        "filename": "api-core-12.ts",
        "content": "export interface CompiledFeatureRoute {\n    readonly action?: string;\n    readonly controller?: ClassConstructor;\n    readonly feature: string;\n    readonly handler: (context: unknown) => unknown;\n    readonly method: string;\n    readonly middleware: readonly unknown[];\n    readonly path: string;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`action`",
            "Optional",
            "`string`",
            "Optional controller method name when bound to a controller action."
          ],
          [
            "`controller`",
            "Optional",
            "`ClassConstructor`",
            "Optional controller ClassConstructor."
          ],
          [
            "`feature`",
            "Required",
            "`string`",
            "Declaring feature name."
          ],
          [
            "`handler`",
            "Required",
            "`(context: unknown) => unknown`",
            "Bound handler function (context: unknown) => unknown."
          ],
          [
            "`method`",
            "Required",
            "`string`",
            "Uppercased HTTP method string."
          ],
          [
            "`middleware`",
            "Required",
            "`readonly unknown[]`",
            "Frozen readonly unknown[] combining feature.middleware followed by route middleware."
          ],
          [
            "`path`",
            "Required",
            "`string`",
            "Normalized route path combining prefix and subpath."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`compileFeatureRoutes`](#compilefeatureroutes) · [`CoreApplication`](#coreapplication) · [`ApplicationInitializationContext`](#applicationinitializationcontext)"
    },
    {
      "title": "`CompiledProviderGraph`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { CompiledProviderGraph } from \"@rovixjs-internal/core\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Compiled dependency injection container executing topological singleton initialization, synchronous resolution, and per-request scoping.",
        "**Behavior & Lifecycle:** Implements ApplicationContainer. initialize(resources) takes the internal ResourceManager class (not exported from index.ts), awaits async singleton factories and initialize hooks in topological order, registers singleton dispose hooks on resources, and is idempotent. get() resolves cached singletons or constructs transients synchronously; createRequestScope() returns an isolated RequestScopeContainer whose get() constructs request-scoped providers synchronously.",
        "**Errors & Edge Cases:** Throws ProviderMissingError if initialize() encounters a missing definition, if get() is called before initialization completes or for an unknown token, or if RequestScopeContainer.get() is called after disposal; throws ProviderScopeError if resolving a request-scoped token from the root container."
      ],
      "code": {
        "id": "api-core-code-13",
        "language": "typescript",
        "filename": "api-core-13.ts",
        "content": "export declare class CompiledProviderGraph implements ApplicationContainer {\n    #private;\n    constructor(definitions: ReadonlyMap<ProviderToken, ProviderDefinition>, order: readonly ProviderToken[]);\n    get initializationOrder(): readonly string[];\n    initialize(resources: ResourceManager): Promise<void>;\n    has(token: ProviderToken): boolean;\n    get<T>(token: ProviderToken<T>): T;\n    createRequestScope(): RequestScopeContainer;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`definitions`",
            "Required",
            "`ReadonlyMap<ProviderToken, ProviderDefinition>`",
            "ReadonlyMap<ProviderToken, ProviderDefinition> of compiled providers."
          ],
          [
            "`order`",
            "Required",
            "`readonly ProviderToken[]`",
            "Topologically sorted readonly ProviderToken[] initialization order."
          ]
        ]
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Kind",
          "Type / Signature",
          "Description"
        ],
        "rows": [
          [
            "`initializationOrder`",
            "getter",
            "`readonly string[]`",
            "Frozen topological list of initialized provider names/identifiers."
          ],
          [
            "`initialize`",
            "method",
            "`initialize(resources: ResourceManager): Promise<void>`",
            "Initializes every singleton provider in dependency order and registers disposers onto ResourceManager."
          ],
          [
            "`has`",
            "method",
            "`has(token: ProviderToken): boolean`",
            "Checks whether a provider token is registered in this compiled container graph."
          ],
          [
            "`get`",
            "method",
            "`get<T>(token: ProviderToken<T>): T`",
            "Resolves an initialized singleton or transient provider synchronously by token."
          ],
          [
            "`createRequestScope`",
            "method",
            "`createRequestScope(): RequestScopeContainer`",
            "Creates a disposable child RequestScopeContainer for request-scoped providers."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`ProviderGraphBuilder`](#providergraphbuilder) · [`ApplicationContainer`](#applicationcontainer) · [`RequestScopeContainer`](#requestscopecontainer) · [`ProviderMissingError`](#providermissingerror) · [`ProviderScopeError`](#providerscopeerror)"
    },
    {
      "title": "`compileFeatureRoutes`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { compileFeatureRoutes } from \"@rovixjs-internal/core\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Compiles declarative FeatureRoutesMap tables from active features into frozen CompiledFeatureRoute descriptors bound to a DI container.",
        "**Behavior & Lifecycle:** Skips features with undefined or function-form routes. Evaluates feature.context(container) and resolves routes.controller once per feature. Parses 'METHOD /path' keys, normalizes prefix + subpath, prepends feature.middleware before route middleware, binds controller methods to the controller instance, or wraps functional handlers via Object.create(base) with { context: featureContext } plus spread featureContext properties when featureContext is defined.",
        "**Returns:** Frozen readonly CompiledFeatureRoute[] array ready for router registration.",
        "**Errors & Edge Cases:** Throws TypeError on malformed 'METHOD /path' keys or routes lacking both controller action and handler function; throws FeatureActionError if controller[action] is not a function; propagates container.get() errors."
      ],
      "code": {
        "id": "api-core-code-14",
        "language": "typescript",
        "filename": "api-core-14.ts",
        "content": "export declare function compileFeatureRoutes(features: readonly FeatureDefinition[], container: Container): readonly CompiledFeatureRoute[];",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`features`",
            "Required",
            "`readonly FeatureDefinition[]`",
            "Readonly array of FeatureDefinition instances."
          ],
          [
            "`container`",
            "Required",
            "`Container`",
            "Container used to evaluate feature.context and resolve route controllers."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`defineFeature`](#definefeature) · [`CompiledFeatureRoute`](#compiledfeatureroute) · [`FeatureDefinition`](#featuredefinition) · [`FeatureRoutesMap`](#featureroutesmap) · [`FeatureActionError`](#featureactionerror)"
    },
    {
      "title": "`ConfigurationDefinition`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ConfigurationDefinition } from \"@rovixjs-internal/core\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Declarative specification describing configuration defaults, raw input, validation function, and secret redaction paths.",
        "**Behavior & Lifecycle:** Consumed by createConfigurationSnapshot during application startup.",
        "**Errors & Edge Cases:** Errors from validate are wrapped in ConfigurationValidationError; invalid data shapes raise ConfigurationValueError."
      ],
      "code": {
        "id": "api-core-code-15",
        "language": "typescript",
        "filename": "api-core-15.ts",
        "content": "export interface ConfigurationDefinition<T> {\n    readonly defaults?: unknown;\n    readonly input?: unknown;\n    readonly secretPaths?: readonly ConfigurationPath[];\n    readonly validate: (input: unknown) => Promise<T> | T;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`defaults`",
            "Optional",
            "`unknown`",
            "Optional base value merged recursively when both defaults and input are plain records."
          ],
          [
            "`input`",
            "Optional",
            "`unknown`",
            "Optional overriding configuration input."
          ],
          [
            "`secretPaths`",
            "Optional",
            "`readonly ConfigurationPath[]`",
            "Optional readonly ConfigurationPath[] redacted in redacted() and toJSON()."
          ],
          [
            "`validate`",
            "Required",
            "`(input: unknown) => Promise<T> | T`",
            "Required (input: unknown) => Promise<T> | T function producing validated config."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createConfigurationSnapshot`](#createconfigurationsnapshot) · [`ConfigurationSnapshot`](#configurationsnapshot) · [`ConfigurationPath`](#configurationpath) · [`ApplicationOptions`](#applicationoptions)"
    },
    {
      "title": "`ConfigurationPath`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ConfigurationPath } from \"@rovixjs-internal/core\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Readonly path tuple/array of string keys and numeric indices locating a nested value in a configuration object.",
        "**Behavior & Lifecycle:** Used in ConfigurationDefinition.secretPaths; root path [] is disallowed.",
        "**Errors & Edge Cases:** Empty paths or invalid segments throw ConfigurationValueError in ConfigurationSnapshot."
      ],
      "code": {
        "id": "api-core-code-16",
        "language": "typescript",
        "filename": "api-core-16.ts",
        "content": "export type ConfigurationPath = readonly ConfigurationPathSegment[];",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`ConfigurationPathSegment`](#configurationpathsegment) · [`ConfigurationDefinition`](#configurationdefinition) · [`ConfigurationSnapshot`](#configurationsnapshot) · [`ConfigurationValueError`](#configurationvalueerror)"
    },
    {
      "title": "`ConfigurationPathSegment`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ConfigurationPathSegment } from \"@rovixjs-internal/core\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Single step (object property name or array index) within a ConfigurationPath.",
        "**Behavior & Lifecycle:** Number segments in secretPaths must be non-negative integers; string segments cannot be '__proto__', 'constructor', or 'prototype'.",
        "**Errors & Edge Cases:** Invalid segments in secretPaths throw ConfigurationValueError."
      ],
      "code": {
        "id": "api-core-code-17",
        "language": "typescript",
        "filename": "api-core-17.ts",
        "content": "export type ConfigurationPathSegment = number | string;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`ConfigurationPath`](#configurationpath) · [`ConfigurationSnapshot`](#configurationsnapshot)"
    },
    {
      "title": "`ConfigurationSnapshot`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { ConfigurationSnapshot } from \"@rovixjs-internal/core\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Immutable, deeply frozen configuration container that protects runtime reads via get() and redacts sensitive paths on serialization.",
        "**Behavior & Lifecycle:** Constructor deep-clones value, deep-freezes the clone, validates/freezes secretPaths, and freezes the snapshot instance. get() returns DeepReadonly<T>; redacted() returns a frozen deep clone with existing secretPaths overwritten to '[REDACTED]'; toJSON() calls redacted().",
        "**Errors & Edge Cases:** Throws ConfigurationValueError on cycles, non-plain objects, non-data properties (getters/setters), functions/symbols/bigints, forbidden keys ('__proto__', 'constructor', 'prototype'), empty secret paths, or invalid path segments."
      ],
      "code": {
        "id": "api-core-code-18",
        "language": "typescript",
        "filename": "api-core-18.ts",
        "content": "export declare class ConfigurationSnapshot<T> {\n    #private;\n    constructor(value: T, secretPaths?: readonly ConfigurationPath[]);\n    get(): DeepReadonly<T>;\n    redacted(): unknown;\n    toJSON(): unknown;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`value`",
            "Required",
            "`T`",
            "Validated configuration data containing only primitives (boolean, number, string, null, undefined), arrays, and plain objects without cycles or forbidden keys."
          ],
          [
            "`secretPaths`",
            "Optional",
            "`readonly ConfigurationPath[]`",
            "Optional readonly ConfigurationPath[] (default []) specifying non-empty paths redacted to '[REDACTED]' by redacted() and toJSON()."
          ]
        ]
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Kind",
          "Type / Signature",
          "Description"
        ],
        "rows": [
          [
            "`get`",
            "method",
            "`get(): DeepReadonly<T>`",
            "Returns the deeply frozen validated configuration value (DeepReadonly<T>)."
          ],
          [
            "`redacted`",
            "method",
            "`redacted(): unknown`",
            "Returns a deep clone with configured secretPaths masked as \"[REDACTED]\"."
          ],
          [
            "`toJSON`",
            "method",
            "`toJSON(): unknown`",
            "Delegates to redacted() so JSON.stringify(snapshot) never leaks configured secrets."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-core-code-19",
        "language": "typescript",
        "filename": "api-core-19.ts",
        "content": "import { ConfigurationSnapshot } from \"@rovixjs-internal/core\";\n\nconst snapshot = new ConfigurationSnapshot(\n  { port: 3000, apiKey: \"secret-key\" },\n  [[\"apiKey\"]],\n);\nconst port = snapshot.get().port;\nconst safeJson = JSON.stringify(snapshot);",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`createConfigurationSnapshot`](#createconfigurationsnapshot) · [`ConfigurationDefinition`](#configurationdefinition) · [`ConfigurationPath`](#configurationpath) · [`DeepReadonly`](#deepreadonly) · [`ConfigurationValueError`](#configurationvalueerror)"
    },
    {
      "title": "`ConfigurationValidationError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { ConfigurationValidationError } from \"@rovixjs-internal/core\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Error thrown when ConfigurationDefinition.validate throws or rejects.",
        "**Behavior & Lifecycle:** Sets code='ROVIX_CORE_CONFIGURATION_INVALID', category='configuration', message='Configuration validation failed.', and attaches cause without exposing configuration values.",
        "**Errors & Edge Cases:** Thrown by createConfigurationSnapshot when definition.validate fails."
      ],
      "code": {
        "id": "api-core-code-20",
        "language": "typescript",
        "filename": "api-core-20.ts",
        "content": "export declare class ConfigurationValidationError extends RovixError {\n    constructor(cause: unknown);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`cause`",
            "Required",
            "`unknown`",
            "Underlying validation error or rejection reason."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RovixError`](#rovixerror) · [`createConfigurationSnapshot`](#createconfigurationsnapshot) · [`ConfigurationDefinition`](#configurationdefinition) · [`ConfigurationValueError`](#configurationvalueerror)"
    },
    {
      "title": "`ConfigurationValueError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { ConfigurationValueError } from \"@rovixjs-internal/core\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Error thrown when configuration input, validated data, or secretPaths violate structural or safety constraints.",
        "**Behavior & Lifecycle:** Sets code='ROVIX_CORE_CONFIGURATION_VALUE_INVALID', category='configuration', and context={ path }.",
        "**Errors & Edge Cases:** Thrown by ConfigurationSnapshot and createConfigurationSnapshot on forbidden keys, cycles, non-plain objects, accessors, unsupported primitives, or invalid secretPaths."
      ],
      "code": {
        "id": "api-core-code-21",
        "language": "typescript",
        "filename": "api-core-21.ts",
        "content": "export declare class ConfigurationValueError extends RovixError {\n    constructor(path: string, reason: string, cause?: unknown);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`path`",
            "Required",
            "`string`",
            "Formatted configuration path (e.g. 'db.host', '[0]', '<root>', or '<secret path>')."
          ],
          [
            "`reason`",
            "Required",
            "`string`",
            "Metadata description of the violation without sensitive values."
          ],
          [
            "`cause`",
            "Optional",
            "`unknown`",
            "Optional underlying error when wrapping unexpected read/snapshot failures."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RovixError`](#rovixerror) · [`ConfigurationSnapshot`](#configurationsnapshot) · [`createConfigurationSnapshot`](#createconfigurationsnapshot) · [`ConfigurationValidationError`](#configurationvalidationerror)"
    },
    {
      "title": "`Container`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { Container } from \"@rovixjs-internal/core\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Minimal dependency lookup contract for resolving and checking registered provider tokens.",
        "**Behavior & Lifecycle:** Used across feature context builders, initialize/dispose hooks, ApplicationContainer, and RequestScopeContainer.",
        "**Errors & Edge Cases:** get() throws ProviderMissingError or ProviderScopeError when a token cannot be resolved in the current container."
      ],
      "code": {
        "id": "api-core-code-22",
        "language": "typescript",
        "filename": "api-core-22.ts",
        "content": "export interface Container {\n    get<T>(token: ProviderToken<T>): T;\n    has(token: ProviderToken): boolean;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`get`",
            "Required",
            "`<T>(token: ProviderToken<T>) => T`",
            "Resolves the registered value or instance for the given ProviderToken."
          ],
          [
            "`has`",
            "Required",
            "`(token: ProviderToken) => boolean`",
            "Returns true if a provider for token exists in this container."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`ApplicationContainer`](#applicationcontainer) · [`RequestScopeContainer`](#requestscopecontainer) · [`ProviderToken`](#providertoken) · [`CompiledProviderGraph`](#compiledprovidergraph)"
    },
    {
      "title": "`CoreApplication`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { CoreApplication } from \"@rovixjs-internal/core\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Engine-neutral application interface exposing lifecycle state, configuration snapshot, DI container, compiled feature routes, and initialize/shutdown controls.",
        "**Behavior & Lifecycle:** initialize() transitions created -> initializing -> ready (idempotent while initializing/ready) in order: config snapshot -> legacy internalProviders if present -> ProviderGraphBuilder.build -> graph.initialize -> compileFeatureRoutes -> feature initialize/dispose registration -> options.initialize. On error, disposes registered resources within rollbackTimeoutMs, sets failure, transitions to failed, and rethrows ApplicationInitializationError. shutdown() awaits in-flight initialization, skips disposal if already stopped or rolled back, transitions to shuttingDown, disposes resources within shutdownTimeoutMs, and transitions to stopped or failed.",
        "**Errors & Edge Cases:** initialize() rejects with LifecycleStateError if state is not created/initializing/ready, or ApplicationInitializationError on failure; shutdown() rejects with ApplicationShutdownError if any cleanup fails or times out."
      ],
      "code": {
        "id": "api-core-code-23",
        "language": "typescript",
        "filename": "api-core-23.ts",
        "content": "export interface CoreApplication<T> {\n    readonly configuration: ConfigurationSnapshot<T> | undefined;\n    readonly container: ApplicationContainer | undefined;\n    readonly failure: ApplicationInitializationError | ApplicationShutdownError | undefined;\n    readonly routes: readonly CompiledFeatureRoute[];\n    readonly state: ApplicationState;\n    initialize(): Promise<void>;\n    shutdown(): Promise<void>;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`configuration`",
            "Required",
            "`ConfigurationSnapshot<T> | undefined`",
            "Initialized ConfigurationSnapshot<T> once initialize() configures settings, or undefined beforehand."
          ],
          [
            "`container`",
            "Required",
            "`ApplicationContainer | undefined`",
            "Initialized ApplicationContainer once DI setup completes, or undefined."
          ],
          [
            "`failure`",
            "Required",
            "`ApplicationInitializationError | ApplicationShutdownError | undefined`",
            "Captured ApplicationInitializationError or ApplicationShutdownError when lifecycle enters \"failed\"."
          ],
          [
            "`routes`",
            "Required",
            "`readonly CompiledFeatureRoute[]`",
            "Frozen array of CompiledFeatureRoute definitions compiled during initialize()."
          ],
          [
            "`state`",
            "Required",
            "`ApplicationState`",
            "Current transactional lifecycle state (created | initializing | ready | shuttingDown | stopped | failed)."
          ],
          [
            "`initialize`",
            "Required",
            "`() => Promise<void>`",
            "Boots configuration, DI graph, feature routes, and initialize hook with rollback on failure."
          ],
          [
            "`shutdown`",
            "Required",
            "`() => Promise<void>`",
            "Transitions to shuttingDown and disposes registered resources in strict reverse LIFO order."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createApplication`](#createapplication) · [`ApplicationOptions`](#applicationoptions) · [`ApplicationState`](#applicationstate) · [`ApplicationInitializationError`](#applicationinitializationerror) · [`ApplicationShutdownError`](#applicationshutdownerror) · [`LifecycleStateError`](#lifecyclestateerror)"
    },
    {
      "title": "`CoreLogEvent`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { CoreLogEvent } from \"@rovixjs-internal/core\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Structured log payload emitted by CoreApplication during startup, rollback, and shutdown transitions.",
        "**Behavior & Lifecycle:** Shallow-copied and frozen before passing to CoreLogger methods."
      ],
      "code": {
        "id": "api-core-code-24",
        "language": "typescript",
        "filename": "api-core-24.ts",
        "content": "export interface CoreLogEvent {\n    readonly diagnostic?: RovixDiagnostic;\n    readonly event: string;\n    readonly resource?: string;\n    readonly state?: string;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`diagnostic`",
            "Optional",
            "`RovixDiagnostic`",
            "Optional RovixDiagnostic included on rollback/shutdown cleanup warnings and fatal lifecycle errors."
          ],
          [
            "`event`",
            "Required",
            "`string`",
            "Required dot-delimited event identifier string (e.g. 'core.lifecycle.initialization.ready')."
          ],
          [
            "`resource`",
            "Optional",
            "`string`",
            "Optional DisposableResource name associated with a cleanup failure."
          ],
          [
            "`state`",
            "Optional",
            "`string`",
            "Optional current ApplicationState string."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`CoreLogger`](#corelogger) · [`RovixDiagnostic`](#rovixdiagnostic) · [`ApplicationOptions`](#applicationoptions)"
    },
    {
      "title": "`CoreLogger`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { CoreLogger } from \"@rovixjs-internal/core\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Minimal structured logger adapter interface accepted by ApplicationOptions.logger.",
        "**Behavior & Lifecycle:** Errors thrown by logger methods are caught and ignored so logging cannot alter lifecycle correctness."
      ],
      "code": {
        "id": "api-core-code-25",
        "language": "typescript",
        "filename": "api-core-25.ts",
        "content": "export interface CoreLogger {\n    debug?(event: CoreLogEvent): void;\n    error?(event: CoreLogEvent): void;\n    info?(event: CoreLogEvent): void;\n    warn?(event: CoreLogEvent): void;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`debug`",
            "Optional",
            "`(event: CoreLogEvent) => void`",
            "Optional (event: CoreLogEvent) => void handler."
          ],
          [
            "`error`",
            "Optional",
            "`(event: CoreLogEvent) => void`",
            "Optional (event: CoreLogEvent) => void handler."
          ],
          [
            "`info`",
            "Optional",
            "`(event: CoreLogEvent) => void`",
            "Optional (event: CoreLogEvent) => void handler."
          ],
          [
            "`warn`",
            "Optional",
            "`(event: CoreLogEvent) => void`",
            "Optional (event: CoreLogEvent) => void handler."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`CoreLogEvent`](#corelogevent) · [`ApplicationOptions`](#applicationoptions)"
    },
    {
      "title": "`createApplication`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { createApplication } from \"@rovixjs-internal/core\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Creates an isolated CoreApplication instance managing configuration snapshots, DI graph, feature routes, and resource lifecycle.",
        "**Behavior & Lifecycle:** Freezes a shallow copy of options with defaulted timeouts; each application maintains private LifecycleMachine, ResourceManager, container, and configuration state.",
        "**Returns:** CoreApplication<T> initialized in the 'created' state.",
        "**Errors & Edge Cases:** Throws RangeError synchronously if rollbackTimeoutMs or shutdownTimeoutMs is negative or non-finite."
      ],
      "code": {
        "id": "api-core-code-26",
        "language": "typescript",
        "filename": "api-core-26.ts",
        "content": "export declare function createApplication<T>(options: ApplicationOptions<T>): CoreApplication<T>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`ApplicationOptions<T>`",
            "ApplicationOptions<T> with required configuration and optional features, providers, overrides, logger, initialize hook, rollbackTimeoutMs (default 10000, finite >= 0), and shutdownTimeoutMs (default 10000, finite >= 0)."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-core-code-27",
        "language": "typescript",
        "filename": "api-core-27.ts",
        "content": "import { createApplication, createToken, defineProvider, type ProviderDefinition } from \"@rovixjs-internal/core\";\n\nconst GREETING_TOKEN = createToken<string>(\"GREETING\");\nconst app = createApplication<{ readonly name: string }>({\n  configuration: { input: { name: \"Rovix\" }, validate: (raw) => raw as { readonly name: string } },\n  providers: [defineProvider<unknown>({ provide: GREETING_TOKEN, useValue: \"Hello\" }) as ProviderDefinition],\n});\n\nawait app.initialize();\nconsole.log(app.container?.get(GREETING_TOKEN), app.configuration?.get().name);\nawait app.shutdown();",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "text": "**Related APIs:** [`ApplicationOptions`](#applicationoptions) · [`CoreApplication`](#coreapplication) · [`ApplicationInitializationContext`](#applicationinitializationcontext) · [`LifecycleStateError`](#lifecyclestateerror)"
    },
    {
      "title": "`createConfigurationSnapshot`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { createConfigurationSnapshot } from \"@rovixjs-internal/core\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Merges defaults with input, runs async or sync validation, and wraps the result in a frozen ConfigurationSnapshot.",
        "**Behavior & Lifecycle:** Recursively deep-merges plain-object defaults and input (when input is undefined, clones defaults; when either is not a plain object, input replaces defaults), passes the clone to await definition.validate(merged), and constructs ConfigurationSnapshot(validated, definition.secretPaths).",
        "**Returns:** Promise<ConfigurationSnapshot<T>> holding the validated, deep-frozen configuration.",
        "**Errors & Edge Cases:** Throws ConfigurationValueError if defaults/input/validated/secretPaths contain unsafe structures or keys (wrapping non-ConfigurationValueError read/snapshot exceptions), and ConfigurationValidationError if definition.validate throws or rejects."
      ],
      "code": {
        "id": "api-core-code-28",
        "language": "typescript",
        "filename": "api-core-28.ts",
        "content": "export declare function createConfigurationSnapshot<T>(definition: ConfigurationDefinition<T>): Promise<ConfigurationSnapshot<T>>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`definition`",
            "Required",
            "`ConfigurationDefinition<T>`",
            "ConfigurationDefinition<T> with optional defaults, input, secretPaths, and required validate function."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-core-code-29",
        "language": "typescript",
        "filename": "api-core-29.ts",
        "content": "import { createConfigurationSnapshot } from \"@rovixjs-internal/core\";\n\nconst snapshot = await createConfigurationSnapshot({\n  defaults: { port: 3000 },\n  input: { port: 8080, apiKey: \"secret-key\" },\n  secretPaths: [[\"apiKey\"]],\n  validate: (v) => v as { readonly port: number; readonly apiKey: string },\n});\nconsole.log(snapshot.get().port, snapshot.redacted());",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`ConfigurationSnapshot`](#configurationsnapshot) · [`ConfigurationDefinition`](#configurationdefinition) · [`ConfigurationValidationError`](#configurationvalidationerror) · [`ConfigurationValueError`](#configurationvalueerror)"
    },
    {
      "title": "`createToken`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { createToken } from \"@rovixjs-internal/core\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Creates a unique, frozen, branded DI token carrying static type T without string-key collisions.",
        "**Behavior & Lifecycle:** Two calls with identical descriptions return distinct object identities.",
        "**Returns:** Frozen Token<T> branded with Symbol.for('rovix.token').",
        "**Errors & Edge Cases:** Throws TypeError ('Token description must be a non-empty string.') if description is not a string or trims to empty."
      ],
      "code": {
        "id": "api-core-code-30",
        "language": "typescript",
        "filename": "api-core-30.ts",
        "content": "export declare function createToken<T>(description: string): Token<T>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`description`",
            "Required",
            "`string`",
            "Non-empty string label used for diagnostics and tokenName()."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-core-code-31",
        "language": "typescript",
        "filename": "api-core-31.ts",
        "content": "import { createToken, isToken, tokenName } from \"@rovixjs-internal/core\";\n\nexport interface Mailer { send(to: string): Promise<void>; }\nexport const MAILER_TOKEN = createToken<Mailer>(\"Mailer\");\nconsole.log(isToken(MAILER_TOKEN), tokenName(MAILER_TOKEN));",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`Token`](#token) · [`isToken`](#istoken) · [`tokenName`](#tokenname) · [`ProviderToken`](#providertoken)"
    },
    {
      "title": "`DeepReadonly`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DeepReadonly } from \"@rovixjs-internal/core\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Recursive TypeScript utility type marking object properties and arrays readonly while leaving functions unchanged.",
        "**Behavior & Lifecycle:** Matches the runtime deep-freezing performed by ConfigurationSnapshot."
      ],
      "code": {
        "id": "api-core-code-32",
        "language": "typescript",
        "filename": "api-core-32.ts",
        "content": "export type DeepReadonly<T> = T extends (...arguments_: never[]) => unknown ? T : T extends readonly (infer Element)[] ? readonly DeepReadonly<Element>[] : T extends object ? {\n    readonly [Key in keyof T]: DeepReadonly<T[Key]>;\n} : T;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`ConfigurationSnapshot`](#configurationsnapshot) · [`createConfigurationSnapshot`](#createconfigurationsnapshot)"
    },
    {
      "title": "`DefineAliasProviderOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DefineAliasProviderOptions } from \"@rovixjs-internal/core\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Input options for creating an AliasProvider with defineProvider().",
        "**Behavior & Lifecycle:** Produces an AliasProvider with kind: 'alias'."
      ],
      "code": {
        "id": "api-core-code-33",
        "language": "typescript",
        "filename": "api-core-33.ts",
        "content": "export interface DefineAliasProviderOptions<T> {\n    readonly final?: boolean;\n    readonly provide: ProviderToken<T>;\n    readonly useExisting: ProviderToken<T>;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`final`",
            "Optional",
            "`boolean`",
            "Optional boolean blocking overrides."
          ],
          [
            "`provide`",
            "Required",
            "`ProviderToken<T>`",
            "Alias ProviderToken<T>."
          ],
          [
            "`useExisting`",
            "Required",
            "`ProviderToken<T>`",
            "Target ProviderToken<T> to forward to."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`defineProvider`](#defineprovider) · [`AliasProvider`](#aliasprovider) · [`DefineProviderOptions`](#defineprovideroptions)"
    },
    {
      "title": "`DefineClassProviderOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DefineClassProviderOptions } from \"@rovixjs-internal/core\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Input options for creating a ClassProvider with defineProvider().",
        "**Behavior & Lifecycle:** Produces a frozen ClassProvider."
      ],
      "code": {
        "id": "api-core-code-34",
        "language": "typescript",
        "filename": "api-core-34.ts",
        "content": "export interface DefineClassProviderOptions<T> extends ProviderLifecycle<T> {\n    readonly final?: boolean;\n    readonly inject?: readonly ProviderToken[];\n    readonly provide: ProviderToken<T>;\n    readonly scope?: ProviderScope;\n    readonly useClass: ClassConstructor<T>;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`final`",
            "Optional",
            "`boolean`",
            "Optional boolean blocking overrides."
          ],
          [
            "`inject`",
            "Optional",
            "`readonly ProviderToken[]`",
            "Optional readonly ProviderToken[] constructor dependencies."
          ],
          [
            "`provide`",
            "Required",
            "`ProviderToken<T>`",
            "ProviderToken<T> under which the class is registered."
          ],
          [
            "`scope`",
            "Optional",
            "`ProviderScope`",
            "Optional ProviderScope (defaults to 'singleton')."
          ],
          [
            "`useClass`",
            "Required",
            "`ClassConstructor<T>`",
            "ClassConstructor<T> to instantiate."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`defineProvider`](#defineprovider) · [`ClassProvider`](#classprovider) · [`DefineProviderOptions`](#defineprovideroptions) · [`ProviderLifecycle`](#providerlifecycle)"
    },
    {
      "title": "`DefineFactoryProviderOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DefineFactoryProviderOptions } from \"@rovixjs-internal/core\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Input options for creating a FactoryProvider with defineProvider().",
        "**Behavior & Lifecycle:** Produces a frozen FactoryProvider."
      ],
      "code": {
        "id": "api-core-code-35",
        "language": "typescript",
        "filename": "api-core-35.ts",
        "content": "export interface DefineFactoryProviderOptions<T> extends ProviderLifecycle<T> {\n    readonly factory: (...dependencies: readonly unknown[]) => Promise<T> | T;\n    readonly final?: boolean;\n    readonly inject?: readonly ProviderToken[];\n    readonly provide: ProviderToken<T>;\n    readonly scope?: ProviderScope;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`factory`",
            "Required",
            "`(...dependencies: readonly unknown[]) => Promise<T> | T`",
            "Factory callback receiving resolved inject dependencies and returning T or Promise<T>."
          ],
          [
            "`final`",
            "Optional",
            "`boolean`",
            "Optional boolean blocking overrides."
          ],
          [
            "`inject`",
            "Optional",
            "`readonly ProviderToken[]`",
            "Optional readonly ProviderToken[] dependencies passed as arguments to factory."
          ],
          [
            "`provide`",
            "Required",
            "`ProviderToken<T>`",
            "ProviderToken<T> under which the result is registered."
          ],
          [
            "`scope`",
            "Optional",
            "`ProviderScope`",
            "Optional ProviderScope (defaults to 'singleton')."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`defineProvider`](#defineprovider) · [`FactoryProvider`](#factoryprovider) · [`DefineProviderOptions`](#defineprovideroptions) · [`ProviderLifecycle`](#providerlifecycle)"
    },
    {
      "title": "`defineFeature`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { defineFeature } from \"@rovixjs-internal/core\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Validates and freezes a cohesive FeatureDefinition module declaring providers, exports, dependencies, middleware, routes, and lifecycle hooks.",
        "**Behavior & Lifecycle:** Exposes dependencies via a getter returning a frozen shallow copy so feature references are copied lazily on access.",
        "**Returns:** Frozen FeatureDefinition<TContext> with frozen shallow copies of exports, middleware, and providers.",
        "**Errors & Edge Cases:** Throws TypeError if definition.name is not a non-empty trimmed string."
      ],
      "code": {
        "id": "api-core-code-36",
        "language": "typescript",
        "filename": "api-core-36.ts",
        "content": "export declare function defineFeature<TContext = unknown>(definition: FeatureDefinition<TContext>): FeatureDefinition<TContext>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`definition`",
            "Required",
            "`FeatureDefinition<TContext>`",
            "FeatureDefinition<TContext> requiring a non-empty name string."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-core-code-37",
        "language": "typescript",
        "filename": "api-core-37.ts",
        "content": "import { createToken, defineFeature, defineProvider, type ProviderDefinition } from \"@rovixjs-internal/core\";\n\nconst CLOCK_TOKEN = createToken<() => number>(\"Clock\");\nexport const clockFeature = defineFeature({\n  name: \"clock\",\n  providers: [\n    defineProvider<unknown>({ provide: CLOCK_TOKEN, useValue: () => Date.now() }) as ProviderDefinition,\n  ],\n  exports: [CLOCK_TOKEN],\n});",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`FeatureDefinition`](#featuredefinition) · [`compileFeatureRoutes`](#compilefeatureroutes) · [`ProviderGraphBuilder`](#providergraphbuilder)"
    },
    {
      "title": "`defineProvider`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { defineProvider } from \"@rovixjs-internal/core\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Validates and freezes a typed ProviderDefinition from value, alias, factory, or class options.",
        "**Behavior & Lifecycle:** Inspects option keys in order: 'useValue' -> value, 'useExisting' -> alias, 'factory' -> factory, 'useClass' -> class.",
        "**Returns:** Frozen ProviderDefinition<T> object normalized with kind, token, optional frozen inject array, and default scope 'singleton' for factory/class forms.",
        "**Errors & Edge Cases:** Throws TypeError ('Invalid provider definition options.') if none of the four discriminant properties is present."
      ],
      "code": {
        "id": "api-core-code-38",
        "language": "typescript",
        "filename": "api-core-38.ts",
        "content": "export declare function defineProvider<T>(options: DefineProviderOptions<T>): ProviderDefinition<T>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`DefineProviderOptions<T>`",
            "DefineProviderOptions<T> in one of four mutually exclusive forms (useValue, useExisting, factory, or useClass)."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-core-code-39",
        "language": "typescript",
        "filename": "api-core-39.ts",
        "content": "import { createToken, defineProvider, type ProviderDefinition } from \"@rovixjs-internal/core\";\n\nconst PORT_TOKEN = createToken<number>(\"Port\");\nconst LABEL_TOKEN = createToken<string>(\"Label\");\nexport const providers: ProviderDefinition[] = [\n  defineProvider<unknown>({ provide: PORT_TOKEN, useValue: 3000 }) as ProviderDefinition,\n  defineProvider<unknown>({\n    provide: LABEL_TOKEN,\n    inject: [PORT_TOKEN],\n    factory: (port) => `http://127.0.0.1:${String(port)}`,\n  }) as ProviderDefinition,\n];",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`DefineProviderOptions`](#defineprovideroptions) · [`ProviderDefinition`](#providerdefinition) · [`ProviderGraphBuilder`](#providergraphbuilder) · [`createToken`](#createtoken)"
    },
    {
      "title": "`DefineProviderOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DefineProviderOptions } from \"@rovixjs-internal/core\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Discriminated union of all four option shapes accepted by defineProvider().",
        "**Behavior & Lifecycle:** Unifies DefineAliasProviderOptions<T>, DefineClassProviderOptions<T>, DefineFactoryProviderOptions<T>, and DefineValueProviderOptions<T>."
      ],
      "code": {
        "id": "api-core-code-40",
        "language": "typescript",
        "filename": "api-core-40.ts",
        "content": "export type DefineProviderOptions<T = unknown> = DefineAliasProviderOptions<T> | DefineClassProviderOptions<T> | DefineFactoryProviderOptions<T> | DefineValueProviderOptions<T>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`defineProvider`](#defineprovider) · [`ProviderDefinition`](#providerdefinition)"
    },
    {
      "title": "`DefineValueProviderOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DefineValueProviderOptions } from \"@rovixjs-internal/core\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Input options for creating a ValueProvider with defineProvider().",
        "**Behavior & Lifecycle:** Produces a frozen ValueProvider always scoped as 'singleton'."
      ],
      "code": {
        "id": "api-core-code-41",
        "language": "typescript",
        "filename": "api-core-41.ts",
        "content": "export interface DefineValueProviderOptions<T> extends ProviderLifecycle<T> {\n    readonly final?: boolean;\n    readonly provide: ProviderToken<T>;\n    readonly useValue: T;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`final`",
            "Optional",
            "`boolean`",
            "Optional boolean blocking overrides."
          ],
          [
            "`provide`",
            "Required",
            "`ProviderToken<T>`",
            "ProviderToken<T>."
          ],
          [
            "`useValue`",
            "Required",
            "`T`",
            "Pre-existing value T to bind."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`defineProvider`](#defineprovider) · [`ValueProvider`](#valueprovider) · [`DefineProviderOptions`](#defineprovideroptions)"
    },
    {
      "title": "`DiagnosticContextValue`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DiagnosticContextValue } from \"@rovixjs-internal/core\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Union of primitive metadata types permitted inside RovixError diagnostic context records.",
        "**Behavior & Lifecycle:** Allows only boolean, number, string, or null to avoid leaking arbitrary objects."
      ],
      "code": {
        "id": "api-core-code-42",
        "language": "typescript",
        "filename": "api-core-42.ts",
        "content": "export type DiagnosticContextValue = boolean | number | string | null;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`RovixDiagnostic`](#rovixdiagnostic) · [`RovixError`](#rovixerror)"
    },
    {
      "title": "`DisposableResource`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DisposableResource } from \"@rovixjs-internal/core\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Named cleanup unit registered during initialization and disposed sequentially in reverse order during rollback or shutdown.",
        "**Behavior & Lifecycle:** Registered via ApplicationInitializationContext.registerResource or automatically for providers and features with dispose hooks.",
        "**Errors & Edge Cases:** Invalid names or registration after cleanup begins throw ResourceRegistrationError; exceeding the deadline records ResourceCleanupTimeoutError."
      ],
      "code": {
        "id": "api-core-code-43",
        "language": "typescript",
        "filename": "api-core-43.ts",
        "content": "export interface DisposableResource {\n    readonly dispose: (signal: AbortSignal) => Promise<void> | void;\n    readonly name: string;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`dispose`",
            "Required",
            "`(signal: AbortSignal) => Promise<void> | void`",
            "(signal: AbortSignal) => Promise<void> | void callback invoked under a shared disposal deadline; signal aborts on timeout."
          ],
          [
            "`name`",
            "Required",
            "`string`",
            "Resource identifier string (1-128 characters, no ASCII control characters < 32 or 127)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`ApplicationInitializationContext`](#applicationinitializationcontext) · [`ResourceRegistrationError`](#resourceregistrationerror) · [`ResourceCleanupTimeoutError`](#resourcecleanuptimeouterror) · [`CleanupFailure`](#cleanupfailure)"
    },
    {
      "title": "`FactoryProvider`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { FactoryProvider } from \"@rovixjs-internal/core\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Normalized provider definition constructing an instance via a factory function.",
        "**Behavior & Lifecycle:** Extends ProviderBase<T>. Singleton factories are awaited during CompiledProviderGraph.initialize(); transient and request-scoped factories execute synchronously inside get() without awaiting."
      ],
      "code": {
        "id": "api-core-code-44",
        "language": "typescript",
        "filename": "api-core-44.ts",
        "content": "export interface FactoryProvider<T = unknown> extends ProviderBase<T> {\n    readonly factory: (...dependencies: readonly unknown[]) => Promise<T> | T;\n    readonly kind: \"factory\";\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`factory`",
            "Required",
            "`(...dependencies: readonly unknown[]) => Promise<T> | T`",
            "Callback (...dependencies: readonly unknown[]) => Promise<T> | T invoked via Reflect.apply."
          ],
          [
            "`kind`",
            "Required",
            "`\"factory\"`",
            "Literal 'factory'."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`DefineFactoryProviderOptions`](#definefactoryprovideroptions) · [`ProviderBase`](#providerbase) · [`ProviderDefinition`](#providerdefinition) · [`defineProvider`](#defineprovider)"
    },
    {
      "title": "`FeatureActionError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { FeatureActionError } from \"@rovixjs-internal/core\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Feature compilation error thrown when a declarative route references a missing or non-callable controller method.",
        "**Behavior & Lifecycle:** Sets code='ROVIX_FEATURE_ACTION_INVALID' and category='feature'.",
        "**Errors & Edge Cases:** Thrown by compileFeatureRoutes when controller[action] is not a function."
      ],
      "code": {
        "id": "api-core-code-45",
        "language": "typescript",
        "filename": "api-core-45.ts",
        "content": "export declare class FeatureActionError extends RovixError {\n    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Required",
            "`string`",
            "Diagnostic error message."
          ],
          [
            "`context`",
            "Required",
            "`Readonly<Record<string, DiagnosticContextValue>>`",
            "Diagnostic metadata record (typically { action, controller })."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RovixError`](#rovixerror) · [`compileFeatureRoutes`](#compilefeatureroutes) · [`FeatureRoutesMap`](#featureroutesmap)"
    },
    {
      "title": "`FeatureCycleError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { FeatureCycleError } from \"@rovixjs-internal/core\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Feature graph error thrown when features form a circular dependency chain.",
        "**Behavior & Lifecycle:** Sets code='ROVIX_FEATURE_CYCLE' and category='feature'.",
        "**Errors & Edge Cases:** Thrown by ProviderGraphBuilder.build during feature dependency DFS traversal."
      ],
      "code": {
        "id": "api-core-code-46",
        "language": "typescript",
        "filename": "api-core-46.ts",
        "content": "export declare class FeatureCycleError extends RovixError {\n    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Required",
            "`string`",
            "Diagnostic error message."
          ],
          [
            "`context`",
            "Required",
            "`Readonly<Record<string, DiagnosticContextValue>>`",
            "Diagnostic metadata record (typically { path })."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RovixError`](#rovixerror) · [`ProviderGraphBuilder`](#providergraphbuilder) · [`FeatureDefinition`](#featuredefinition) · [`ProviderCycleError`](#providercycleerror)"
    },
    {
      "title": "`FeatureDefinition`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { FeatureDefinition } from \"@rovixjs-internal/core\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Module contract encapsulating feature providers, cross-feature exports/dependencies, middleware, routes, context builder, and lifecycle hooks.",
        "**Behavior & Lifecycle:** Feature hooks initialize and dispose run in active feature order on startup and reverse resource order on shutdown."
      ],
      "code": {
        "id": "api-core-code-47",
        "language": "typescript",
        "filename": "api-core-47.ts",
        "content": "export interface FeatureDefinition<TContext = unknown> {\n    readonly context?: (container: Container) => TContext;\n    readonly dependencies?: readonly FeatureDefinition[];\n    readonly dispose?: (container: Container, signal: AbortSignal) => Promise<void> | void;\n    readonly exports?: readonly ProviderToken[];\n    readonly global?: boolean;\n    readonly initialize?: (container: Container) => Promise<void> | void;\n    readonly middleware?: readonly unknown[];\n    readonly name: string;\n    readonly providers?: readonly (ClassConstructor | ProviderDefinition)[];\n    readonly routes?: FeatureRoutesDefinition;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`context`",
            "Optional",
            "`(container: Container) => TContext`",
            "Optional (container: Container) => TContext evaluated once at route compilation."
          ],
          [
            "`dependencies`",
            "Optional",
            "`readonly FeatureDefinition[]`",
            "Optional readonly FeatureDefinition[] whose exports are visible to this feature."
          ],
          [
            "`dispose`",
            "Optional",
            "`(container: Container, signal: AbortSignal) => Promise<void> | void`",
            "Optional (container: Container, signal: AbortSignal) => Promise<void> | void registered on ResourceManager."
          ],
          [
            "`exports`",
            "Optional",
            "`readonly ProviderToken[]`",
            "Optional readonly ProviderToken[] exposed to dependent features (or all features when global is true)."
          ],
          [
            "`global`",
            "Optional",
            "`boolean`",
            "Optional boolean making exports visible to all features without explicit dependencies."
          ],
          [
            "`initialize`",
            "Optional",
            "`(container: Container) => Promise<void> | void`",
            "Optional (container: Container) => Promise<void> | void invoked during application startup."
          ],
          [
            "`middleware`",
            "Optional",
            "`readonly unknown[]`",
            "Optional readonly unknown[] prepended to feature routes."
          ],
          [
            "`name`",
            "Required",
            "`string`",
            "Required non-empty unique feature identifier."
          ],
          [
            "`providers`",
            "Optional",
            "`readonly (ClassConstructor | ProviderDefinition)[]`",
            "Optional readonly (ClassConstructor | ProviderDefinition)[] scoped to this feature unless exported."
          ],
          [
            "`routes`",
            "Optional",
            "`FeatureRoutesDefinition`",
            "Optional FeatureRoutesDefinition."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`defineFeature`](#definefeature) · [`compileFeatureRoutes`](#compilefeatureroutes) · [`FeatureRoutesDefinition`](#featureroutesdefinition) · [`FeatureOverride`](#featureoverride)"
    },
    {
      "title": "`FeatureDuplicateError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { FeatureDuplicateError } from \"@rovixjs-internal/core\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Feature registration error thrown when two active features share the same name.",
        "**Behavior & Lifecycle:** Sets code='ROVIX_FEATURE_DUPLICATE' and category='feature'.",
        "**Errors & Edge Cases:** Thrown by ProviderGraphBuilder.build after applying feature disable/replace overrides."
      ],
      "code": {
        "id": "api-core-code-48",
        "language": "typescript",
        "filename": "api-core-48.ts",
        "content": "export declare class FeatureDuplicateError extends RovixError {\n    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Required",
            "`string`",
            "Diagnostic error message."
          ],
          [
            "`context`",
            "Required",
            "`Readonly<Record<string, DiagnosticContextValue>>`",
            "Diagnostic metadata record (typically { feature })."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RovixError`](#rovixerror) · [`ProviderGraphBuilder`](#providergraphbuilder) · [`FeatureDefinition`](#featuredefinition) · [`ProviderDuplicateError`](#providerduplicateerror)"
    },
    {
      "title": "`FeatureHandlerContext`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { FeatureHandlerContext } from \"@rovixjs-internal/core\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Helper type augmenting a root request context type with a typed readonly context slice from FeatureDefinition.context.",
        "**Behavior & Lifecycle:** Matches the { context: featureContext } property added by compileFeatureRoutes when featureContext is defined."
      ],
      "code": {
        "id": "api-core-code-49",
        "language": "typescript",
        "filename": "api-core-49.ts",
        "content": "export type FeatureHandlerContext<TContext, TRoot = Record<string, unknown>> = TRoot & {\n    readonly context: TContext;\n};",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`FeatureDefinition`](#featuredefinition) · [`compileFeatureRoutes`](#compilefeatureroutes)"
    },
    {
      "title": "`FeatureOverride`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { FeatureOverride } from \"@rovixjs-internal/core\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Override instruction to either disable a named feature or replace it with another FeatureDefinition.",
        "**Behavior & Lifecycle:** Processed by ProviderGraphBuilder.build before validating the feature graph and registering providers; disabling drops the feature while replacing substitutes 'with' for the matching feature name."
      ],
      "code": {
        "id": "api-core-code-50",
        "language": "typescript",
        "filename": "api-core-50.ts",
        "content": "export type FeatureOverride = {\n    readonly action: \"disable\";\n    readonly feature: string;\n} | {\n    readonly action: \"replace\";\n    readonly feature: string;\n    readonly with: FeatureDefinition;\n};",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`ApplicationOverride`](#applicationoverride) · [`ProviderOverride`](#provideroverride) · [`ProviderGraphBuilder`](#providergraphbuilder) · [`FeatureOverrideError`](#featureoverrideerror)"
    },
    {
      "title": "`FeatureOverrideError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { FeatureOverrideError } from \"@rovixjs-internal/core\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Feature error subclass representing missing feature override targets.",
        "**Behavior & Lifecycle:** Sets code='ROVIX_FEATURE_OVERRIDE_TARGET_MISSING' and category='feature'; defined and exported in errors.ts with no current throw sites in packages/core/src/.",
        "**Errors & Edge Cases:** None thrown internally in core/src/; available for explicit feature override validation."
      ],
      "code": {
        "id": "api-core-code-51",
        "language": "typescript",
        "filename": "api-core-51.ts",
        "content": "export declare class FeatureOverrideError extends RovixError {\n    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Required",
            "`string`",
            "Diagnostic error message."
          ],
          [
            "`context`",
            "Required",
            "`Readonly<Record<string, DiagnosticContextValue>>`",
            "Diagnostic metadata record."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RovixError`](#rovixerror) · [`FeatureOverride`](#featureoverride) · [`ApplicationOverride`](#applicationoverride) · [`ProviderOverrideError`](#provideroverrideerror)"
    },
    {
      "title": "`FeatureRoutesDefinition`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { FeatureRoutesDefinition } from \"@rovixjs-internal/core\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Union of declarative FeatureRoutesMap objects or callback route configurators.",
        "**Behavior & Lifecycle:** Note that compileFeatureRoutes currently skips function-form routes and only compiles FeatureRoutesMap objects."
      ],
      "code": {
        "id": "api-core-code-52",
        "language": "typescript",
        "filename": "api-core-52.ts",
        "content": "export type FeatureRoutesDefinition = FeatureRoutesMap | ((routes: unknown) => void);",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`FeatureRoutesMap`](#featureroutesmap) · [`FeatureDefinition`](#featuredefinition) · [`compileFeatureRoutes`](#compilefeatureroutes)"
    },
    {
      "title": "`FeatureRoutesMap`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { FeatureRoutesMap } from \"@rovixjs-internal/core\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Declarative route table object mapping 'METHOD /path' entries to handlers, action names, or route option objects.",
        "**Behavior & Lifecycle:** Compiled by compileFeatureRoutes during application initialization."
      ],
      "code": {
        "id": "api-core-code-53",
        "language": "typescript",
        "filename": "api-core-53.ts",
        "content": "export type FeatureRoutesMap = {\n    readonly controller?: ClassConstructor;\n    readonly prefix?: string;\n    readonly routes: Readonly<Record<string, unknown>>;\n};",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`controller`",
            "Optional",
            "`ClassConstructor`",
            "Optional ClassConstructor resolved via container.get when routes reference action names."
          ],
          [
            "`prefix`",
            "Optional",
            "`string`",
            "Optional path prefix prepended to each route subpath."
          ],
          [
            "`routes`",
            "Required",
            "`Readonly<Record<string, unknown>>`",
            "Required readonly map from 'METHOD /path' keys to handler functions, action strings, or { action?, handler?, middleware? } objects."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`FeatureRoutesDefinition`](#featureroutesdefinition) · [`compileFeatureRoutes`](#compilefeatureroutes) · [`FeatureActionError`](#featureactionerror)"
    },
    {
      "title": "`FeatureVisibilityError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { FeatureVisibilityError } from \"@rovixjs-internal/core\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Feature encapsulation error thrown when a feature consumes an unexported or undeclared peer feature provider.",
        "**Behavior & Lifecycle:** Sets code='ROVIX_FEATURE_VISIBILITY_ERROR' and category='feature'.",
        "**Errors & Edge Cases:** Thrown by ProviderGraphBuilder.build when a provider depends on another feature's non-exported token or a non-global feature not listed in dependencies."
      ],
      "code": {
        "id": "api-core-code-54",
        "language": "typescript",
        "filename": "api-core-54.ts",
        "content": "export declare class FeatureVisibilityError extends RovixError {\n    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Required",
            "`string`",
            "Diagnostic error message."
          ],
          [
            "`context`",
            "Required",
            "`Readonly<Record<string, DiagnosticContextValue>>`",
            "Diagnostic metadata record (typically { feature, targetFeature, token })."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RovixError`](#rovixerror) · [`ProviderGraphBuilder`](#providergraphbuilder) · [`FeatureDefinition`](#featuredefinition)"
    },
    {
      "title": "`GraphBuilderOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { GraphBuilderOptions } from \"@rovixjs-internal/core\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Input options accepted by ProviderGraphBuilder.build().",
        "**Behavior & Lifecycle:** Defaults to empty arrays when omitted in ProviderGraphBuilder.build()."
      ],
      "code": {
        "id": "api-core-code-55",
        "language": "typescript",
        "filename": "api-core-55.ts",
        "content": "export interface GraphBuilderOptions {\n    readonly features?: readonly FeatureDefinition[] | undefined;\n    readonly overrides?: readonly ApplicationOverride[] | undefined;\n    readonly providers?: readonly (ClassConstructor | ProviderDefinition)[] | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`features`",
            "Optional",
            "`readonly FeatureDefinition[] | undefined`",
            "Optional readonly FeatureDefinition[] modules."
          ],
          [
            "`overrides`",
            "Optional",
            "`readonly ApplicationOverride[] | undefined`",
            "Optional readonly ApplicationOverride[] applied during compilation."
          ],
          [
            "`providers`",
            "Optional",
            "`readonly (ClassConstructor | ProviderDefinition)[] | undefined`",
            "Optional readonly (ClassConstructor | ProviderDefinition)[] root providers."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`ProviderGraphBuilder`](#providergraphbuilder) · [`CompiledProviderGraph`](#compiledprovidergraph) · [`ApplicationOptions`](#applicationoptions)"
    },
    {
      "title": "`isLifecycleTransitionAllowed`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { isLifecycleTransitionAllowed } from \"@rovixjs-internal/core\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Checks whether transitioning an application between two ApplicationState values is valid.",
        "**Behavior & Lifecycle:** Permits: created -> initializing|shuttingDown; initializing -> ready|failed; ready -> shuttingDown|failed; failed -> shuttingDown; shuttingDown -> failed|stopped; stopped allows no transitions.",
        "**Returns:** Boolean indicating whether the transition is allowed by the lifecycle state graph."
      ],
      "code": {
        "id": "api-core-code-56",
        "language": "typescript",
        "filename": "api-core-56.ts",
        "content": "export declare function isLifecycleTransitionAllowed(from: ApplicationState, to: ApplicationState): boolean;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`from`",
            "Required",
            "`ApplicationState`",
            "Current ApplicationState."
          ],
          [
            "`to`",
            "Required",
            "`ApplicationState`",
            "Target ApplicationState."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-core-code-57",
        "language": "typescript",
        "filename": "api-core-57.ts",
        "content": "import { isLifecycleTransitionAllowed } from \"@rovixjs-internal/core\";\n\nconst canBoot = isLifecycleTransitionAllowed(\"created\", \"initializing\");\nconst canRewind = isLifecycleTransitionAllowed(\"ready\", \"created\");",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`ApplicationState`](#applicationstate) · [`LifecycleStateError`](#lifecyclestateerror) · [`CoreApplication`](#coreapplication)"
    },
    {
      "title": "`isToken`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { isToken } from \"@rovixjs-internal/core\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Runtime type guard checking whether an unknown value is a branded Rovix Token object.",
        "**Returns:** True when value is a non-null object carrying [Symbol.for('rovix.token')] === true."
      ],
      "code": {
        "id": "api-core-code-58",
        "language": "typescript",
        "filename": "api-core-58.ts",
        "content": "export declare function isToken(value: unknown): value is Token;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`value`",
            "Required",
            "`unknown`",
            "Arbitrary value to test."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-core-code-59",
        "language": "typescript",
        "filename": "api-core-59.ts",
        "content": "import { createToken, isToken } from \"@rovixjs-internal/core\";\n\nconst LOGGER = createToken<string>(\"Logger\");\nconst valid = isToken(LOGGER);",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`Token`](#token) · [`createToken`](#createtoken) · [`tokenName`](#tokenname)"
    },
    {
      "title": "`LifecycleStateError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { LifecycleStateError } from \"@rovixjs-internal/core\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Lifecycle error thrown when an invalid application operation or state transition is attempted.",
        "**Behavior & Lifecycle:** Sets code='ROVIX_CORE_INVALID_LIFECYCLE_STATE', category='lifecycle', and context={ operation, state }.",
        "**Errors & Edge Cases:** Thrown by CoreApplication.initialize() when state is not created/initializing/ready and by internal LifecycleMachine.transition()."
      ],
      "code": {
        "id": "api-core-code-60",
        "language": "typescript",
        "filename": "api-core-60.ts",
        "content": "export declare class LifecycleStateError extends RovixError {\n    constructor(operation: string, state: string);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`operation`",
            "Required",
            "`string`",
            "Attempted operation or transition description."
          ],
          [
            "`state`",
            "Required",
            "`string`",
            "Current ApplicationState when the operation was rejected."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RovixError`](#rovixerror) · [`ApplicationState`](#applicationstate) · [`isLifecycleTransitionAllowed`](#islifecycletransitionallowed) · [`CoreApplication`](#coreapplication)"
    },
    {
      "title": "`ProviderBase`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ProviderBase } from \"@rovixjs-internal/core\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Shared base metadata interface for class and factory provider definitions.",
        "**Behavior & Lifecycle:** Extends ProviderLifecycle<T>."
      ],
      "code": {
        "id": "api-core-code-61",
        "language": "typescript",
        "filename": "api-core-61.ts",
        "content": "export interface ProviderBase<T> extends ProviderLifecycle<T> {\n    readonly final?: boolean;\n    readonly inject?: readonly ProviderToken[];\n    readonly scope?: ProviderScope;\n    readonly token: ProviderToken<T>;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`final`",
            "Optional",
            "`boolean`",
            "Optional boolean preventing overrides."
          ],
          [
            "`inject`",
            "Optional",
            "`readonly ProviderToken[]`",
            "Optional readonly ProviderToken[] dependencies."
          ],
          [
            "`scope`",
            "Optional",
            "`ProviderScope`",
            "Optional ProviderScope (defaults to 'singleton')."
          ],
          [
            "`token`",
            "Required",
            "`ProviderToken<T>`",
            "Required ProviderToken<T>."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`ProviderLifecycle`](#providerlifecycle) · [`ClassProvider`](#classprovider) · [`FactoryProvider`](#factoryprovider) · [`ProviderScope`](#providerscope)"
    },
    {
      "title": "`ProviderCycleError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { ProviderCycleError } from \"@rovixjs-internal/core\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** DI graph error thrown when provider dependencies contain a cycle.",
        "**Behavior & Lifecycle:** Sets code='ROVIX_CORE_PROVIDER_CYCLE' and category='provider'.",
        "**Errors & Edge Cases:** Thrown by ProviderGraphBuilder.build during topological sorting."
      ],
      "code": {
        "id": "api-core-code-62",
        "language": "typescript",
        "filename": "api-core-62.ts",
        "content": "export declare class ProviderCycleError extends RovixError {\n    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Required",
            "`string`",
            "Diagnostic error message."
          ],
          [
            "`context`",
            "Required",
            "`Readonly<Record<string, DiagnosticContextValue>>`",
            "Diagnostic metadata record (typically { path, token })."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RovixError`](#rovixerror) · [`ProviderGraphBuilder`](#providergraphbuilder) · [`ProviderMissingError`](#providermissingerror) · [`FeatureCycleError`](#featurecycleerror)"
    },
    {
      "title": "`ProviderDefinition`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ProviderDefinition } from \"@rovixjs-internal/core\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Union of all normalized provider definition shapes consumed by ProviderGraphBuilder and ApplicationOptions.",
        "**Behavior & Lifecycle:** Unifies AliasProvider<T>, ClassProvider<T>, FactoryProvider<T>, and ValueProvider<T>."
      ],
      "code": {
        "id": "api-core-code-63",
        "language": "typescript",
        "filename": "api-core-63.ts",
        "content": "export type ProviderDefinition<T = unknown> = AliasProvider<T> | ClassProvider<T> | FactoryProvider<T> | ValueProvider<T>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`defineProvider`](#defineprovider) · [`DefineProviderOptions`](#defineprovideroptions) · [`ApplicationOptions`](#applicationoptions) · [`FeatureDefinition`](#featuredefinition)"
    },
    {
      "title": "`ProviderDuplicateError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { ProviderDuplicateError } from \"@rovixjs-internal/core\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** DI graph error thrown when multiple providers register the same token.",
        "**Behavior & Lifecycle:** Sets code='ROVIX_CORE_PROVIDER_DUPLICATE' and category='provider'.",
        "**Errors & Edge Cases:** Thrown by ProviderGraphBuilder.build when registering root and feature providers."
      ],
      "code": {
        "id": "api-core-code-64",
        "language": "typescript",
        "filename": "api-core-64.ts",
        "content": "export declare class ProviderDuplicateError extends RovixError {\n    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Required",
            "`string`",
            "Diagnostic error message."
          ],
          [
            "`context`",
            "Required",
            "`Readonly<Record<string, DiagnosticContextValue>>`",
            "Diagnostic metadata record (typically { token })."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RovixError`](#rovixerror) · [`ProviderGraphBuilder`](#providergraphbuilder) · [`ProviderOverrideError`](#provideroverrideerror) · [`FeatureDuplicateError`](#featureduplicateerror)"
    },
    {
      "title": "`ProviderGraphBuilder`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { ProviderGraphBuilder } from \"@rovixjs-internal/core\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Validates features, providers, overrides, visibility boundaries, cycles, and scope rules, producing a CompiledProviderGraph.",
        "**Behavior & Lifecycle:** build(options: GraphBuilderOptions = {}) applies feature/provider overrides, rejects duplicate feature names and feature cycles, normalizes bare classes (requiring static inject when Function.length > 0) and providers, enforces final provider protections and cross-feature visibility (exports + dependencies or global: true), topologically sorts tokens, and verifies singletons never depend transitively on request-scoped providers.",
        "**Errors & Edge Cases:** Throws FeatureDuplicateError, FeatureCycleError, ProviderMetadataError, ProviderDuplicateError, ProviderOverrideError, FeatureVisibilityError, ProviderMissingError, ProviderCycleError, or ProviderScopeError."
      ],
      "code": {
        "id": "api-core-code-65",
        "language": "typescript",
        "filename": "api-core-65.ts",
        "content": "export declare class ProviderGraphBuilder {\n    #private;\n    build(options?: GraphBuilderOptions): {\n        features: readonly FeatureDefinition[];\n        graph: CompiledProviderGraph;\n    };\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Kind",
          "Type / Signature",
          "Description"
        ],
        "rows": [
          [
            "`build`",
            "method",
            "`build(options?: GraphBuilderOptions): { features: readonly FeatureDefinition[]; graph: CompiledProviderGraph; }`",
            "Compiles features, providers, and overrides into an acyclic topologically ordered CompiledProviderGraph."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-core-code-66",
        "language": "typescript",
        "filename": "api-core-66.ts",
        "content": "import { createToken, defineProvider, ProviderGraphBuilder, type ProviderDefinition } from \"@rovixjs-internal/core\";\n\nconst TOKEN = createToken<string>(\"Greeting\");\nconst { graph } = new ProviderGraphBuilder().build({\n  providers: [defineProvider<unknown>({ provide: TOKEN, useValue: \"hi\" }) as ProviderDefinition],\n});\nvoid graph;",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`CompiledProviderGraph`](#compiledprovidergraph) · [`GraphBuilderOptions`](#graphbuilderoptions) · [`defineProvider`](#defineprovider) · [`defineFeature`](#definefeature)"
    },
    {
      "title": "`ProviderLifecycle`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ProviderLifecycle } from \"@rovixjs-internal/core\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Optional startup initialization and teardown disposal hooks attachable to value, class, and factory providers.",
        "**Behavior & Lifecycle:** Note that transient providers do not register lifecycle hooks."
      ],
      "code": {
        "id": "api-core-code-67",
        "language": "typescript",
        "filename": "api-core-67.ts",
        "content": "export interface ProviderLifecycle<T> {\n    readonly dispose?: (instance: T, signal: AbortSignal) => Promise<void> | void;\n    readonly initialize?: (instance: T) => Promise<void> | void;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`dispose`",
            "Optional",
            "`(instance: T, signal: AbortSignal) => Promise<void> | void`",
            "Optional (instance: T, signal: AbortSignal) => Promise<void> | void called in reverse order on shutdown/rollback (singletons) or request-scope dispose() (request scope)."
          ],
          [
            "`initialize`",
            "Optional",
            "`(instance: T) => Promise<void> | void`",
            "Optional (instance: T) => Promise<void> | void awaited during singleton graph initialization after construction."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`ProviderBase`](#providerbase) · [`ValueProvider`](#valueprovider) · [`CompiledProviderGraph`](#compiledprovidergraph)"
    },
    {
      "title": "`ProviderMetadataError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { ProviderMetadataError } from \"@rovixjs-internal/core\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** DI error thrown when a class provider with constructor parameters lacks dependency injection metadata.",
        "**Behavior & Lifecycle:** Sets code='ROVIX_DI_METADATA_MISSING' and category='provider'.",
        "**Errors & Edge Cases:** Thrown by ProviderGraphBuilder.build when a class has Function.length > 0 without static inject or explicit inject array."
      ],
      "code": {
        "id": "api-core-code-68",
        "language": "typescript",
        "filename": "api-core-68.ts",
        "content": "export declare class ProviderMetadataError extends RovixError {\n    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Required",
            "`string`",
            "Diagnostic error message."
          ],
          [
            "`context`",
            "Required",
            "`Readonly<Record<string, DiagnosticContextValue>>`",
            "Diagnostic metadata record (typically { className, parameterCount })."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RovixError`](#rovixerror) · [`ProviderGraphBuilder`](#providergraphbuilder) · [`ClassProvider`](#classprovider) · [`defineProvider`](#defineprovider)"
    },
    {
      "title": "`ProviderMissingError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { ProviderMissingError } from \"@rovixjs-internal/core\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** DI error thrown when a requested or depended-upon provider token cannot be found or resolved.",
        "**Behavior & Lifecycle:** Sets code='ROVIX_CORE_PROVIDER_MISSING' and category='provider'.",
        "**Errors & Edge Cases:** Thrown by ProviderGraphBuilder.build on missing dependencies and by CompiledProviderGraph.get / RequestScopeContainer.get before initialization, on unknown tokens, or on disposed request scopes."
      ],
      "code": {
        "id": "api-core-code-69",
        "language": "typescript",
        "filename": "api-core-69.ts",
        "content": "export declare class ProviderMissingError extends RovixError {\n    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Required",
            "`string`",
            "Diagnostic error message."
          ],
          [
            "`context`",
            "Required",
            "`Readonly<Record<string, DiagnosticContextValue>>`",
            "Diagnostic metadata record (typically { token } and optionally { path })."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RovixError`](#rovixerror) · [`ProviderGraphBuilder`](#providergraphbuilder) · [`CompiledProviderGraph`](#compiledprovidergraph) · [`ProviderCycleError`](#providercycleerror)"
    },
    {
      "title": "`ProviderOverride`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ProviderOverride } from \"@rovixjs-internal/core\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Override instruction replacing a provider token with a new class, factory, or value binding.",
        "**Behavior & Lifecycle:** Applied by ProviderGraphBuilder.build; defaults scope to 'singleton' and inject to [] on class/factory overrides, and also adds the token if not previously registered. Does not support alias bindings or lifecycle hooks.",
        "**Errors & Edge Cases:** Triggers ProviderOverrideError if the original provider is marked final: true."
      ],
      "code": {
        "id": "api-core-code-70",
        "language": "typescript",
        "filename": "api-core-70.ts",
        "content": "export type ProviderOverride = {\n    readonly action: \"replace\";\n    readonly inject?: readonly ProviderToken[];\n    readonly scope?: ProviderScope;\n    readonly token: ProviderToken;\n    readonly useClass: ClassConstructor;\n} | {\n    readonly action: \"replace\";\n    readonly factory: (...dependencies: readonly unknown[]) => unknown;\n    readonly inject?: readonly ProviderToken[];\n    readonly scope?: ProviderScope;\n    readonly token: ProviderToken;\n} | {\n    readonly action: \"replace\";\n    readonly token: ProviderToken;\n    readonly useValue: unknown;\n};",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`ApplicationOverride`](#applicationoverride) · [`FeatureOverride`](#featureoverride) · [`ProviderGraphBuilder`](#providergraphbuilder) · [`ProviderOverrideError`](#provideroverrideerror)"
    },
    {
      "title": "`ProviderOverrideError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { ProviderOverrideError } from \"@rovixjs-internal/core\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** DI error thrown when an override attempts to replace a provider marked final: true.",
        "**Behavior & Lifecycle:** Sets code='ROVIX_DI_OVERRIDE_FORBIDDEN' and category='provider'.",
        "**Errors & Edge Cases:** Thrown by ProviderGraphBuilder.build when an override targets a final provider."
      ],
      "code": {
        "id": "api-core-code-71",
        "language": "typescript",
        "filename": "api-core-71.ts",
        "content": "export declare class ProviderOverrideError extends RovixError {\n    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Required",
            "`string`",
            "Diagnostic error message."
          ],
          [
            "`context`",
            "Required",
            "`Readonly<Record<string, DiagnosticContextValue>>`",
            "Diagnostic metadata record (typically { token })."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RovixError`](#rovixerror) · [`ProviderOverride`](#provideroverride) · [`ProviderGraphBuilder`](#providergraphbuilder) · [`ProviderBase`](#providerbase)"
    },
    {
      "title": "`ProviderScope`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ProviderScope } from \"@rovixjs-internal/core\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Union of DI lifetime scopes supported by RovixJS providers.",
        "**Behavior & Lifecycle:** 'singleton' is instantiated once at startup; 'transient' is constructed per resolution; 'request' is cached per RequestScopeContainer."
      ],
      "code": {
        "id": "api-core-code-72",
        "language": "typescript",
        "filename": "api-core-72.ts",
        "content": "export type ProviderScope = \"singleton\" | \"transient\" | \"request\";",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`ProviderBase`](#providerbase) · [`ProviderScopeError`](#providerscopeerror) · [`CompiledProviderGraph`](#compiledprovidergraph)"
    },
    {
      "title": "`ProviderScopeError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { ProviderScopeError } from \"@rovixjs-internal/core\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** DI error thrown when provider scope rules are violated at compile time or resolution time.",
        "**Behavior & Lifecycle:** Sets code='ROVIX_DI_SCOPE_VIOLATION' and category='provider'.",
        "**Errors & Edge Cases:** Thrown by ProviderGraphBuilder.build when a singleton depends on a request-scoped provider, and by CompiledProviderGraph.get when resolving a request-scoped provider directly."
      ],
      "code": {
        "id": "api-core-code-73",
        "language": "typescript",
        "filename": "api-core-73.ts",
        "content": "export declare class ProviderScopeError extends RovixError {\n    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Required",
            "`string`",
            "Diagnostic error message."
          ],
          [
            "`context`",
            "Required",
            "`Readonly<Record<string, DiagnosticContextValue>>`",
            "Diagnostic metadata record (typically { singletonToken } or { requestToken })."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RovixError`](#rovixerror) · [`ProviderScope`](#providerscope) · [`ProviderGraphBuilder`](#providergraphbuilder) · [`CompiledProviderGraph`](#compiledprovidergraph)"
    },
    {
      "title": "`ProviderToken`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ProviderToken } from \"@rovixjs-internal/core\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Union of all valid DI lookup keys accepted by containers and provider definitions.",
        "**Behavior & Lifecycle:** Accepts Token<T>, ClassConstructor<T>, string, or symbol."
      ],
      "code": {
        "id": "api-core-code-74",
        "language": "typescript",
        "filename": "api-core-74.ts",
        "content": "export type ProviderToken<T = unknown> = Token<T> | ClassConstructor<T> | string | symbol;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`Token`](#token) · [`ClassConstructor`](#classconstructor) · [`tokenName`](#tokenname) · [`Container`](#container)"
    },
    {
      "title": "`RequestScopeContainer`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { RequestScopeContainer } from \"@rovixjs-internal/core\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Scoped container created per request that caches request-scoped instances and disposes them when finished.",
        "**Behavior & Lifecycle:** Delegates singleton lookups to the parent application container, caches request-scoped instances once per scope, constructs transient providers on every get(), and dispose(signal?) runs registered disposers in reverse order before clearing the cache (idempotent).",
        "**Errors & Edge Cases:** get() throws ProviderMissingError if called after dispose() or for unregistered tokens; dispose() propagates errors thrown by provider dispose callbacks."
      ],
      "code": {
        "id": "api-core-code-75",
        "language": "typescript",
        "filename": "api-core-75.ts",
        "content": "export interface RequestScopeContainer extends Container {\n    dispose(signal?: AbortSignal): Promise<void>;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`dispose`",
            "Required",
            "`(signal?: AbortSignal) => Promise<void>`",
            "Disposes request-scoped instances and resources created within this request scope."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`ApplicationContainer`](#applicationcontainer) · [`Container`](#container) · [`CompiledProviderGraph`](#compiledprovidergraph)"
    },
    {
      "title": "`ResourceCleanupTimeoutError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { ResourceCleanupTimeoutError } from \"@rovixjs-internal/core\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Resource error recorded inside CleanupFailure when a resource disposer exceeds the rollback or shutdown deadline.",
        "**Behavior & Lifecycle:** Sets code='ROVIX_CORE_RESOURCE_CLEANUP_TIMEOUT', category='resource', and context={ resource, timeoutMs }.",
        "**Errors & Edge Cases:** Constructed by internal ResourceManager when remaining deadline reaches 0 or races past disposal."
      ],
      "code": {
        "id": "api-core-code-76",
        "language": "typescript",
        "filename": "api-core-76.ts",
        "content": "export declare class ResourceCleanupTimeoutError extends RovixError {\n    constructor(resource: string, timeoutMs: number);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`resource`",
            "Required",
            "`string`",
            "Name of the resource whose disposal timed out."
          ],
          [
            "`timeoutMs`",
            "Required",
            "`number`",
            "Configured timeout budget in milliseconds."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RovixError`](#rovixerror) · [`CleanupFailure`](#cleanupfailure) · [`ResourceRegistrationError`](#resourceregistrationerror) · [`DisposableResource`](#disposableresource)"
    },
    {
      "title": "`ResourceRegistrationError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { ResourceRegistrationError } from \"@rovixjs-internal/core\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Resource error thrown when registering an invalid resource name or registering after cleanup has started.",
        "**Behavior & Lifecycle:** Sets code='ROVIX_CORE_RESOURCE_REGISTRATION_INVALID' and category='resource'.",
        "**Errors & Edge Cases:** Thrown by internal ResourceManager.register (via ApplicationInitializationContext.registerResource) if closed or name length is outside 1-128 chars or contains ASCII control chars."
      ],
      "code": {
        "id": "api-core-code-77",
        "language": "typescript",
        "filename": "api-core-77.ts",
        "content": "export declare class ResourceRegistrationError extends RovixError {\n    constructor(message: string);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Required",
            "`string`",
            "Diagnostic error message."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RovixError`](#rovixerror) · [`DisposableResource`](#disposableresource) · [`ResourceCleanupTimeoutError`](#resourcecleanuptimeouterror) · [`ApplicationInitializationContext`](#applicationinitializationcontext)"
    },
    {
      "title": "`RovixDiagnostic`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { RovixDiagnostic } from \"@rovixjs-internal/core\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Serializable diagnostic snapshot produced by RovixError.toDiagnostic(), toJSON(), and Node inspect.",
        "**Behavior & Lifecycle:** Returned as a frozen object and attached to CoreLogEvent on initialization/shutdown failures."
      ],
      "code": {
        "id": "api-core-code-78",
        "language": "typescript",
        "filename": "api-core-78.ts",
        "content": "export interface RovixDiagnostic {\n    readonly category: RovixErrorCategory;\n    readonly code: string;\n    readonly context: Readonly<Record<string, DiagnosticContextValue>>;\n    readonly message: string;\n    readonly name: string;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`category`",
            "Required",
            "`RovixErrorCategory`",
            "RovixErrorCategory identifying the subsystem."
          ],
          [
            "`code`",
            "Required",
            "`string`",
            "Stable error code string."
          ],
          [
            "`context`",
            "Required",
            "`Readonly<Record<string, DiagnosticContextValue>>`",
            "Frozen record of primitive DiagnosticContextValue metadata."
          ],
          [
            "`message`",
            "Required",
            "`string`",
            "Error message string."
          ],
          [
            "`name`",
            "Required",
            "`string`",
            "Error subclass name."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RovixError`](#rovixerror) · [`RovixErrorCategory`](#rovixerrorcategory) · [`DiagnosticContextValue`](#diagnosticcontextvalue) · [`CoreLogEvent`](#corelogevent)"
    },
    {
      "title": "`RovixError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { RovixError } from \"@rovixjs-internal/core\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Common metadata-only base Error class for all core framework failures.",
        "**Behavior & Lifecycle:** Sets this.name = new.target.name, freezes this.context, forwards cause to Error, and implements toDiagnostic(), toJSON(), and [Symbol.for('nodejs.util.inspect.custom')]() returning frozen RovixDiagnostic records."
      ],
      "code": {
        "id": "api-core-code-79",
        "language": "typescript",
        "filename": "api-core-79.ts",
        "content": "export declare class RovixError extends Error {\n    readonly category: RovixErrorCategory;\n    readonly code: string;\n    readonly context: Readonly<Record<string, DiagnosticContextValue>>;\n    constructor(code: string, message: string, options: RovixErrorOptions);\n    toDiagnostic(): RovixDiagnostic;\n    toJSON(): RovixDiagnostic;\n    [nodeInspectSymbol](): RovixDiagnostic;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`code`",
            "Required",
            "`string`",
            "Stable string diagnostic error code."
          ],
          [
            "`message`",
            "Required",
            "`string`",
            "Metadata-safe human-readable error message."
          ],
          [
            "`options`",
            "Required",
            "`RovixErrorOptions`",
            "Internal RovixErrorOptions object with required category and optional cause and context."
          ]
        ]
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Kind",
          "Type / Signature",
          "Description"
        ],
        "rows": [
          [
            "`category`",
            "readonly property (required)",
            "`RovixErrorCategory`",
            "Machine-readable RovixErrorCategory (lifecycle | container | feature | configuration | resource)."
          ],
          [
            "`code`",
            "readonly property (required)",
            "`string`",
            "Stable string diagnostic error code."
          ],
          [
            "`context`",
            "readonly property (required)",
            "`Readonly<Record<string, DiagnosticContextValue>>`",
            "Sanitized contextual key-value diagnostic metadata attached at throw time."
          ],
          [
            "`toDiagnostic`",
            "method",
            "`toDiagnostic(): RovixDiagnostic`",
            "Serializes structured error code, category, message, and diagnostic context."
          ],
          [
            "`toJSON`",
            "method",
            "`toJSON(): RovixDiagnostic`",
            "Delegates to toDiagnostic() for safe structured logging and JSON serialization."
          ],
          [
            "`[nodeInspectSymbol]`",
            "method",
            "`[nodeInspectSymbol](): RovixDiagnostic`",
            "Custom Node.js util.inspect formatter returning structured diagnostic output."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-core-code-80",
        "language": "typescript",
        "filename": "api-core-80.ts",
        "content": "import { RovixError } from \"@rovixjs-internal/core\";\n\nconst err = new RovixError(\"APP_CUSTOM_FAIL\", \"Missing required setting.\", {\n  category: \"configuration\",\n  context: { key: \"PORT\" },\n});\nconsole.log(err.toDiagnostic());",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`RovixDiagnostic`](#rovixdiagnostic) · [`RovixErrorCategory`](#rovixerrorcategory) · [`DiagnosticContextValue`](#diagnosticcontextvalue)"
    },
    {
      "title": "`RovixErrorCategory`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { RovixErrorCategory } from \"@rovixjs-internal/core\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Union of error subsystem categories used by RovixError and RovixDiagnostic.",
        "**Behavior & Lifecycle:** Values are 'configuration' | 'feature' | 'lifecycle' | 'provider' | 'resource'."
      ],
      "code": {
        "id": "api-core-code-81",
        "language": "typescript",
        "filename": "api-core-81.ts",
        "content": "export type RovixErrorCategory = \"configuration\" | \"feature\" | \"lifecycle\" | \"provider\" | \"resource\";",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`RovixError`](#rovixerror) · [`RovixDiagnostic`](#rovixdiagnostic)"
    },
    {
      "title": "`Token`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { Token } from \"@rovixjs-internal/core\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Branded opaque token record produced by createToken<T> carrying a phantom type parameter and readable description.",
        "**Behavior & Lifecycle:** Carries an internal symbol brand key (Symbol.for('rovix.token')) and optional phantom __type?: T."
      ],
      "code": {
        "id": "api-core-code-82",
        "language": "typescript",
        "filename": "api-core-82.ts",
        "content": "export interface Token<T = unknown> {\n    readonly [tokenBrand]: true;\n    readonly description: string;\n    readonly __type?: T;\n    toString(): string;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`[tokenBrand]`",
            "Required",
            "`true`",
            "Nominal symbol brand identifying created Token<T> objects at compile and runtime."
          ],
          [
            "`description`",
            "Required",
            "`string`",
            "Human-readable token label."
          ],
          [
            "`__type`",
            "Optional",
            "`T`",
            "Phantom TypeScript property carrying static value type T with zero runtime allocation."
          ],
          [
            "`toString`",
            "Required",
            "`() => string`",
            "Method returning 'Token(<description>)'."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createToken`](#createtoken) · [`isToken`](#istoken) · [`ProviderToken`](#providertoken)"
    },
    {
      "title": "`tokenName`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { tokenName } from \"@rovixjs-internal/core\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Formats any ProviderToken into a readable string for logs and diagnostic errors.",
        "**Returns:** String representation: string directly, 'Symbol(<desc>)' or 'Symbol()' for symbols, class name or '<anonymous class>' for functions, token.description for Token objects, or String(token)."
      ],
      "code": {
        "id": "api-core-code-83",
        "language": "typescript",
        "filename": "api-core-83.ts",
        "content": "export declare function tokenName(token: ProviderToken): string;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`token`",
            "Required",
            "`ProviderToken`",
            "ProviderToken (Token, ClassConstructor, string, or symbol)."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-core-code-84",
        "language": "typescript",
        "filename": "api-core-84.ts",
        "content": "import { createToken, tokenName } from \"@rovixjs-internal/core\";\n\nconst PORT = createToken<number>(\"Port\");\nconst label = tokenName(PORT);",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`ProviderToken`](#providertoken) · [`Token`](#token) · [`createToken`](#createtoken) · [`isToken`](#istoken)"
    },
    {
      "title": "`ValueProvider`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { ValueProvider } from \"@rovixjs-internal/core\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Normalized provider definition binding a precomputed constant or instance directly to a token.",
        "**Behavior & Lifecycle:** Extends ProviderLifecycle<T> and is always treated as 'singleton' scope."
      ],
      "code": {
        "id": "api-core-code-85",
        "language": "typescript",
        "filename": "api-core-85.ts",
        "content": "export interface ValueProvider<T = unknown> extends ProviderLifecycle<T> {\n    readonly final?: boolean;\n    readonly kind: \"value\";\n    readonly token: ProviderToken<T>;\n    readonly useValue: T;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`final`",
            "Optional",
            "`boolean`",
            "Optional boolean preventing overrides."
          ],
          [
            "`kind`",
            "Required",
            "`\"value\"`",
            "Literal 'value'."
          ],
          [
            "`token`",
            "Required",
            "`ProviderToken<T>`",
            "ProviderToken<T>."
          ],
          [
            "`useValue`",
            "Required",
            "`T`",
            "Bound value T."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`DefineValueProviderOptions`](#definevalueprovideroptions) · [`ProviderDefinition`](#providerdefinition) · [`defineProvider`](#defineprovider)"
    }
  ]
};

export default doc;
