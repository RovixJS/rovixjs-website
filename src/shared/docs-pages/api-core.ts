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
          "AST Exports",
          "Status",
          "Role"
        ],
        "rows": [
          [
            "`@rovixjs-internal/core`",
            "74",
            "Implemented",
            "Application container, feature boundaries, configuration snapshots, provider lifecycle, and typed runtime errors."
          ]
        ]
      }
    },
    {
      "title": "`@rovixjs-internal/core`",
      "text": "Application container, feature boundaries, configuration snapshots, provider lifecycle, and typed runtime errors. Total AST-verified exports: **74**.",
      "table": {
        "headers": [
          "Symbol",
          "Kind",
          "Summary"
        ],
        "rows": [
          [
            "`AliasProvider`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/core`."
          ],
          [
            "`ApplicationContainer`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/core`."
          ],
          [
            "`ApplicationInitializationContext`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/core`."
          ],
          [
            "`ApplicationInitializationError`",
            "`class`",
            "Exported class from `@rovixjs-internal/core`."
          ],
          [
            "`ApplicationOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/core`."
          ],
          [
            "`ApplicationOverride`",
            "`type`",
            "Exported type from `@rovixjs-internal/core`."
          ],
          [
            "`ApplicationShutdownError`",
            "`class`",
            "Exported class from `@rovixjs-internal/core`."
          ],
          [
            "`ApplicationState`",
            "`type`",
            "Exported type from `@rovixjs-internal/core`."
          ],
          [
            "`ClassConstructor`",
            "`type`",
            "Exported type from `@rovixjs-internal/core`."
          ],
          [
            "`ClassProvider`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/core`."
          ],
          [
            "`CleanupFailure`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/core`."
          ],
          [
            "`CompiledFeatureRoute`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/core`."
          ],
          [
            "`CompiledProviderGraph`",
            "`class`",
            "Exported class from `@rovixjs-internal/core`."
          ],
          [
            "`compileFeatureRoutes`",
            "`function`",
            "Exported function from `@rovixjs-internal/core`."
          ],
          [
            "`ConfigurationDefinition`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/core`."
          ],
          [
            "`ConfigurationPath`",
            "`type`",
            "Exported type from `@rovixjs-internal/core`."
          ],
          [
            "`ConfigurationPathSegment`",
            "`type`",
            "Exported type from `@rovixjs-internal/core`."
          ],
          [
            "`ConfigurationSnapshot`",
            "`class`",
            "Exported class from `@rovixjs-internal/core`."
          ],
          [
            "`ConfigurationValidationError`",
            "`class`",
            "Exported class from `@rovixjs-internal/core`."
          ],
          [
            "`ConfigurationValueError`",
            "`class`",
            "Exported class from `@rovixjs-internal/core`."
          ],
          [
            "`Container`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/core`."
          ],
          [
            "`CoreApplication`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/core`."
          ],
          [
            "`CoreLogEvent`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/core`."
          ],
          [
            "`CoreLogger`",
            "`interface`",
            "Minimal structured boundary implemented by Pino or another logger adapter. It intentionally does not define a full logging API."
          ],
          [
            "`createApplication`",
            "`function`",
            "Create an isolated RovixJS application with feature and provider support."
          ],
          [
            "`createConfigurationSnapshot`",
            "`function`",
            "Exported function from `@rovixjs-internal/core`."
          ],
          [
            "`createToken`",
            "`function`",
            "Exported function from `@rovixjs-internal/core`."
          ],
          [
            "`DeepReadonly`",
            "`type`",
            "Exported type from `@rovixjs-internal/core`."
          ],
          [
            "`DefineAliasProviderOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/core`."
          ],
          [
            "`DefineClassProviderOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/core`."
          ],
          [
            "`DefineFactoryProviderOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/core`."
          ],
          [
            "`defineFeature`",
            "`function`",
            "Exported function from `@rovixjs-internal/core`."
          ],
          [
            "`defineProvider`",
            "`function`",
            "Exported function from `@rovixjs-internal/core`."
          ],
          [
            "`DefineProviderOptions`",
            "`type`",
            "Exported type from `@rovixjs-internal/core`."
          ],
          [
            "`DefineValueProviderOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/core`."
          ],
          [
            "`DiagnosticContextValue`",
            "`type`",
            "Exported type from `@rovixjs-internal/core`."
          ],
          [
            "`DisposableResource`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/core`."
          ],
          [
            "`FactoryProvider`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/core`."
          ],
          [
            "`FeatureActionError`",
            "`class`",
            "Exported class from `@rovixjs-internal/core`."
          ],
          [
            "`FeatureCycleError`",
            "`class`",
            "Exported class from `@rovixjs-internal/core`."
          ],
          [
            "`FeatureDefinition`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/core`."
          ],
          [
            "`FeatureDuplicateError`",
            "`class`",
            "Exported class from `@rovixjs-internal/core`."
          ],
          [
            "`FeatureHandlerContext`",
            "`type`",
            "Exported type from `@rovixjs-internal/core`."
          ],
          [
            "`FeatureOverride`",
            "`type`",
            "Exported type from `@rovixjs-internal/core`."
          ],
          [
            "`FeatureOverrideError`",
            "`class`",
            "Exported class from `@rovixjs-internal/core`."
          ],
          [
            "`FeatureRoutesDefinition`",
            "`type`",
            "Exported type from `@rovixjs-internal/core`."
          ],
          [
            "`FeatureRoutesMap`",
            "`type`",
            "Exported type from `@rovixjs-internal/core`."
          ],
          [
            "`FeatureVisibilityError`",
            "`class`",
            "Exported class from `@rovixjs-internal/core`."
          ],
          [
            "`GraphBuilderOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/core`."
          ],
          [
            "`isLifecycleTransitionAllowed`",
            "`function`",
            "Exported function from `@rovixjs-internal/core`."
          ],
          [
            "`isToken`",
            "`function`",
            "Exported function from `@rovixjs-internal/core`."
          ],
          [
            "`LifecycleStateError`",
            "`class`",
            "Exported class from `@rovixjs-internal/core`."
          ],
          [
            "`ProviderBase`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/core`."
          ],
          [
            "`ProviderCycleError`",
            "`class`",
            "Exported class from `@rovixjs-internal/core`."
          ],
          [
            "`ProviderDefinition`",
            "`type`",
            "Exported type from `@rovixjs-internal/core`."
          ],
          [
            "`ProviderDuplicateError`",
            "`class`",
            "Exported class from `@rovixjs-internal/core`."
          ],
          [
            "`ProviderGraphBuilder`",
            "`class`",
            "Exported class from `@rovixjs-internal/core`."
          ],
          [
            "`ProviderLifecycle`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/core`."
          ],
          [
            "`ProviderMetadataError`",
            "`class`",
            "Exported class from `@rovixjs-internal/core`."
          ],
          [
            "`ProviderMissingError`",
            "`class`",
            "Exported class from `@rovixjs-internal/core`."
          ],
          [
            "`ProviderOverride`",
            "`type`",
            "Exported type from `@rovixjs-internal/core`."
          ],
          [
            "`ProviderOverrideError`",
            "`class`",
            "Exported class from `@rovixjs-internal/core`."
          ],
          [
            "`ProviderScope`",
            "`type`",
            "Exported type from `@rovixjs-internal/core`."
          ],
          [
            "`ProviderScopeError`",
            "`class`",
            "Exported class from `@rovixjs-internal/core`."
          ],
          [
            "`ProviderToken`",
            "`type`",
            "Exported type from `@rovixjs-internal/core`."
          ],
          [
            "`RequestScopeContainer`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/core`."
          ],
          [
            "`ResourceCleanupTimeoutError`",
            "`class`",
            "Exported class from `@rovixjs-internal/core`."
          ],
          [
            "`ResourceRegistrationError`",
            "`class`",
            "Exported class from `@rovixjs-internal/core`."
          ],
          [
            "`RovixDiagnostic`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/core`."
          ],
          [
            "`RovixError`",
            "`class`",
            "The small common base for core failures. Error messages and diagnostic context must contain metadata only, never configuration values."
          ],
          [
            "`RovixErrorCategory`",
            "`type`",
            "Exported type from `@rovixjs-internal/core`."
          ],
          [
            "`Token`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/core`."
          ],
          [
            "`tokenName`",
            "`function`",
            "Exported function from `@rovixjs-internal/core`."
          ],
          [
            "`ValueProvider`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/core`."
          ]
        ]
      }
    },
    {
      "title": "`AliasProvider`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-1",
        "language": "typescript",
        "filename": "api-core-1.ts",
        "content": "export interface AliasProvider<T = unknown> {\n    readonly final?: boolean;\n    readonly kind: \"alias\";\n    readonly token: ProviderToken<T>;\n    readonly useExisting: ProviderToken<T>;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`final`",
            "Optional",
            "`boolean`"
          ],
          [
            "`kind`",
            "Required",
            "`\"alias\"`"
          ],
          [
            "`token`",
            "Required",
            "`ProviderToken<T>`"
          ],
          [
            "`useExisting`",
            "Required",
            "`ProviderToken<T>`"
          ]
        ]
      }
    },
    {
      "title": "`ApplicationContainer`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-2",
        "language": "typescript",
        "filename": "api-core-2.ts",
        "content": "export interface ApplicationContainer extends Container {\n    createRequestScope(): RequestScopeContainer;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`createRequestScope`",
            "Required",
            "`RequestScopeContainer`"
          ]
        ]
      }
    },
    {
      "title": "`ApplicationInitializationContext`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-3",
        "language": "typescript",
        "filename": "api-core-3.ts",
        "content": "export interface ApplicationInitializationContext<T> {\n    readonly configuration: ConfigurationSnapshot<T>;\n    readonly container: ApplicationContainer;\n    readonly registerResource: (resource: DisposableResource) => void;\n    readonly routes: readonly CompiledFeatureRoute[];\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`configuration`",
            "Required",
            "`ConfigurationSnapshot<T>`"
          ],
          [
            "`container`",
            "Required",
            "`ApplicationContainer`"
          ],
          [
            "`registerResource`",
            "Required",
            "`(resource: DisposableResource) => void`"
          ],
          [
            "`routes`",
            "Required",
            "`readonly CompiledFeatureRoute[]`"
          ]
        ]
      }
    },
    {
      "title": "`ApplicationInitializationError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-4",
        "language": "typescript",
        "filename": "api-core-4.ts",
        "content": "export declare class ApplicationInitializationError extends RovixError {\n    readonly cleanupFailures: readonly CleanupFailure[];\n    constructor(cause: unknown, cleanupFailures: readonly CleanupFailure[]);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ApplicationOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-5",
        "language": "typescript",
        "filename": "api-core-5.ts",
        "content": "export interface ApplicationOptions<T> {\n    readonly configuration: ConfigurationDefinition<T>;\n    readonly features?: readonly FeatureDefinition[] | undefined;\n    readonly initialize?: ((context: ApplicationInitializationContext<T>) => Promise<void> | void) | undefined;\n    readonly logger?: CoreLogger | undefined;\n    readonly overrides?: readonly ApplicationOverride[] | undefined;\n    readonly providers?: readonly (ClassConstructor | ProviderDefinition)[] | undefined;\n    readonly rollbackTimeoutMs?: number | undefined;\n    readonly shutdownTimeoutMs?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`configuration`",
            "Required",
            "`ConfigurationDefinition<T>`"
          ],
          [
            "`features`",
            "Optional",
            "`readonly FeatureDefinition[] | undefined`"
          ],
          [
            "`initialize`",
            "Optional",
            "`((context: ApplicationInitializationContext<T>) => Promise<void> | void) | undefined`"
          ],
          [
            "`logger`",
            "Optional",
            "`CoreLogger | undefined`"
          ],
          [
            "`overrides`",
            "Optional",
            "`readonly ApplicationOverride[] | undefined`"
          ],
          [
            "`providers`",
            "Optional",
            "`readonly (ClassConstructor | ProviderDefinition)[] | undefined`"
          ],
          [
            "`rollbackTimeoutMs`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`shutdownTimeoutMs`",
            "Optional",
            "`number | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`ApplicationOverride`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-6",
        "language": "typescript",
        "filename": "api-core-6.ts",
        "content": "export type ApplicationOverride = FeatureOverride | ProviderOverride;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ApplicationShutdownError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-7",
        "language": "typescript",
        "filename": "api-core-7.ts",
        "content": "export declare class ApplicationShutdownError extends RovixError {\n    readonly cleanupFailures: readonly CleanupFailure[];\n    constructor(cleanupFailures: readonly CleanupFailure[]);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ApplicationState`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-8",
        "language": "typescript",
        "filename": "api-core-8.ts",
        "content": "export type ApplicationState = \"created\" | \"initializing\" | \"ready\" | \"shuttingDown\" | \"stopped\" | \"failed\";",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ClassConstructor`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-9",
        "language": "typescript",
        "filename": "api-core-9.ts",
        "content": "export type ClassConstructor<T = unknown> = new (...arguments_: never[]) => T;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ClassProvider`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-10",
        "language": "typescript",
        "filename": "api-core-10.ts",
        "content": "export interface ClassProvider<T = unknown> extends ProviderBase<T> {\n    readonly kind: \"class\";\n    readonly useClass: ClassConstructor<T>;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`kind`",
            "Required",
            "`\"class\"`"
          ],
          [
            "`useClass`",
            "Required",
            "`ClassConstructor<T>`"
          ]
        ]
      }
    },
    {
      "title": "`CleanupFailure`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-11",
        "language": "typescript",
        "filename": "api-core-11.ts",
        "content": "export interface CleanupFailure {\n    readonly cause: unknown;\n    readonly resource: string;\n    readonly timedOut: boolean;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`cause`",
            "Required",
            "`unknown`"
          ],
          [
            "`resource`",
            "Required",
            "`string`"
          ],
          [
            "`timedOut`",
            "Required",
            "`boolean`"
          ]
        ]
      }
    },
    {
      "title": "`CompiledFeatureRoute`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-12",
        "language": "typescript",
        "filename": "api-core-12.ts",
        "content": "export interface CompiledFeatureRoute {\n    readonly action?: string;\n    readonly controller?: ClassConstructor;\n    readonly feature: string;\n    readonly handler: (context: unknown) => unknown;\n    readonly method: string;\n    readonly middleware: readonly unknown[];\n    readonly path: string;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`action`",
            "Optional",
            "`string`"
          ],
          [
            "`controller`",
            "Optional",
            "`ClassConstructor`"
          ],
          [
            "`feature`",
            "Required",
            "`string`"
          ],
          [
            "`handler`",
            "Required",
            "`(context: unknown) => unknown`"
          ],
          [
            "`method`",
            "Required",
            "`string`"
          ],
          [
            "`middleware`",
            "Required",
            "`readonly unknown[]`"
          ],
          [
            "`path`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`CompiledProviderGraph`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-13",
        "language": "typescript",
        "filename": "api-core-13.ts",
        "content": "export declare class CompiledProviderGraph implements ApplicationContainer {\n    #private;\n    constructor(definitions: ReadonlyMap<ProviderToken, ProviderDefinition>, order: readonly ProviderToken[]);\n    get initializationOrder(): readonly string[];\n    initialize(resources: ResourceManager): Promise<void>;\n    has(token: ProviderToken): boolean;\n    get<T>(token: ProviderToken<T>): T;\n    createRequestScope(): RequestScopeContainer;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`compileFeatureRoutes`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-14",
        "language": "typescript",
        "filename": "api-core-14.ts",
        "content": "export declare function compileFeatureRoutes(features: readonly FeatureDefinition[], container: Container): readonly CompiledFeatureRoute[];",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`features`",
            "Required",
            "`readonly FeatureDefinition[]`"
          ],
          [
            "`container`",
            "Required",
            "`Container`"
          ]
        ]
      }
    },
    {
      "title": "`ConfigurationDefinition`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-15",
        "language": "typescript",
        "filename": "api-core-15.ts",
        "content": "export interface ConfigurationDefinition<T> {\n    readonly defaults?: unknown;\n    readonly input?: unknown;\n    readonly secretPaths?: readonly ConfigurationPath[];\n    readonly validate: (input: unknown) => Promise<T> | T;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`defaults`",
            "Optional",
            "`unknown`"
          ],
          [
            "`input`",
            "Optional",
            "`unknown`"
          ],
          [
            "`secretPaths`",
            "Optional",
            "`readonly ConfigurationPath[]`"
          ],
          [
            "`validate`",
            "Required",
            "`(input: unknown) => Promise<T> | T`"
          ]
        ]
      }
    },
    {
      "title": "`ConfigurationPath`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-16",
        "language": "typescript",
        "filename": "api-core-16.ts",
        "content": "export type ConfigurationPath = readonly ConfigurationPathSegment[];",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ConfigurationPathSegment`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-17",
        "language": "typescript",
        "filename": "api-core-17.ts",
        "content": "export type ConfigurationPathSegment = number | string;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ConfigurationSnapshot`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-18",
        "language": "typescript",
        "filename": "api-core-18.ts",
        "content": "export declare class ConfigurationSnapshot<T> {\n    #private;\n    constructor(value: T, secretPaths?: readonly ConfigurationPath[]);\n    get(): DeepReadonly<T>;\n    redacted(): unknown;\n    toJSON(): unknown;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ConfigurationValidationError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-19",
        "language": "typescript",
        "filename": "api-core-19.ts",
        "content": "export declare class ConfigurationValidationError extends RovixError {\n    constructor(cause: unknown);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ConfigurationValueError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-20",
        "language": "typescript",
        "filename": "api-core-20.ts",
        "content": "export declare class ConfigurationValueError extends RovixError {\n    constructor(path: string, reason: string, cause?: unknown);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`Container`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-21",
        "language": "typescript",
        "filename": "api-core-21.ts",
        "content": "export interface Container {\n    get<T>(token: ProviderToken<T>): T;\n    has(token: ProviderToken): boolean;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`get`",
            "Required",
            "`T`"
          ],
          [
            "`has`",
            "Required",
            "`boolean`"
          ]
        ]
      }
    },
    {
      "title": "`CoreApplication`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-22",
        "language": "typescript",
        "filename": "api-core-22.ts",
        "content": "export interface CoreApplication<T> {\n    readonly configuration: ConfigurationSnapshot<T> | undefined;\n    readonly container: ApplicationContainer | undefined;\n    readonly failure: ApplicationInitializationError | ApplicationShutdownError | undefined;\n    readonly routes: readonly CompiledFeatureRoute[];\n    readonly state: ApplicationState;\n    initialize(): Promise<void>;\n    shutdown(): Promise<void>;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`configuration`",
            "Required",
            "`ConfigurationSnapshot<T> | undefined`"
          ],
          [
            "`container`",
            "Required",
            "`ApplicationContainer | undefined`"
          ],
          [
            "`failure`",
            "Required",
            "`ApplicationInitializationError | ApplicationShutdownError | undefined`"
          ],
          [
            "`routes`",
            "Required",
            "`readonly CompiledFeatureRoute[]`"
          ],
          [
            "`state`",
            "Required",
            "`ApplicationState`"
          ],
          [
            "`initialize`",
            "Required",
            "`Promise<void>`"
          ],
          [
            "`shutdown`",
            "Required",
            "`Promise<void>`"
          ]
        ]
      }
    },
    {
      "title": "`CoreLogEvent`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-23",
        "language": "typescript",
        "filename": "api-core-23.ts",
        "content": "export interface CoreLogEvent {\n    readonly diagnostic?: RovixDiagnostic;\n    readonly event: string;\n    readonly resource?: string;\n    readonly state?: string;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`diagnostic`",
            "Optional",
            "`RovixDiagnostic`"
          ],
          [
            "`event`",
            "Required",
            "`string`"
          ],
          [
            "`resource`",
            "Optional",
            "`string`"
          ],
          [
            "`state`",
            "Optional",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`CoreLogger`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented",
        "**Description:** Minimal structured boundary implemented by Pino or another logger adapter. It intentionally does not define a full logging API."
      ],
      "code": {
        "id": "api-core-code-24",
        "language": "typescript",
        "filename": "api-core-24.ts",
        "content": "export interface CoreLogger {\n    debug?(event: CoreLogEvent): void;\n    error?(event: CoreLogEvent): void;\n    info?(event: CoreLogEvent): void;\n    warn?(event: CoreLogEvent): void;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`debug`",
            "Optional",
            "`void`"
          ],
          [
            "`error`",
            "Optional",
            "`void`"
          ],
          [
            "`info`",
            "Optional",
            "`void`"
          ],
          [
            "`warn`",
            "Optional",
            "`void`"
          ]
        ]
      }
    },
    {
      "title": "`createApplication`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `function` · **Status:** Implemented",
        "**Description:** Create an isolated RovixJS application with feature and provider support."
      ],
      "code": {
        "id": "api-core-code-25",
        "language": "typescript",
        "filename": "api-core-25.ts",
        "content": "export declare function createApplication<T>(options: ApplicationOptions<T>): CoreApplication<T>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`ApplicationOptions<T>`"
          ]
        ]
      }
    },
    {
      "title": "`createConfigurationSnapshot`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-26",
        "language": "typescript",
        "filename": "api-core-26.ts",
        "content": "export declare function createConfigurationSnapshot<T>(definition: ConfigurationDefinition<T>): Promise<ConfigurationSnapshot<T>>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`definition`",
            "Required",
            "`ConfigurationDefinition<T>`"
          ]
        ]
      }
    },
    {
      "title": "`createToken`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-27",
        "language": "typescript",
        "filename": "api-core-27.ts",
        "content": "export declare function createToken<T>(description: string): Token<T>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`description`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`DeepReadonly`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-28",
        "language": "typescript",
        "filename": "api-core-28.ts",
        "content": "export type DeepReadonly<T> = T extends (...arguments_: never[]) => unknown ? T : T extends readonly (infer Element)[] ? readonly DeepReadonly<Element>[] : T extends object ? {\n    readonly [Key in keyof T]: DeepReadonly<T[Key]>;\n} : T;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DefineAliasProviderOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-29",
        "language": "typescript",
        "filename": "api-core-29.ts",
        "content": "export interface DefineAliasProviderOptions<T> {\n    readonly final?: boolean;\n    readonly provide: ProviderToken<T>;\n    readonly useExisting: ProviderToken<T>;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`final`",
            "Optional",
            "`boolean`"
          ],
          [
            "`provide`",
            "Required",
            "`ProviderToken<T>`"
          ],
          [
            "`useExisting`",
            "Required",
            "`ProviderToken<T>`"
          ]
        ]
      }
    },
    {
      "title": "`DefineClassProviderOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-30",
        "language": "typescript",
        "filename": "api-core-30.ts",
        "content": "export interface DefineClassProviderOptions<T> extends ProviderLifecycle<T> {\n    readonly final?: boolean;\n    readonly inject?: readonly ProviderToken[];\n    readonly provide: ProviderToken<T>;\n    readonly scope?: ProviderScope;\n    readonly useClass: ClassConstructor<T>;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`final`",
            "Optional",
            "`boolean`"
          ],
          [
            "`inject`",
            "Optional",
            "`readonly ProviderToken[]`"
          ],
          [
            "`provide`",
            "Required",
            "`ProviderToken<T>`"
          ],
          [
            "`scope`",
            "Optional",
            "`ProviderScope`"
          ],
          [
            "`useClass`",
            "Required",
            "`ClassConstructor<T>`"
          ]
        ]
      }
    },
    {
      "title": "`DefineFactoryProviderOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-31",
        "language": "typescript",
        "filename": "api-core-31.ts",
        "content": "export interface DefineFactoryProviderOptions<T> extends ProviderLifecycle<T> {\n    readonly factory: (...dependencies: readonly unknown[]) => Promise<T> | T;\n    readonly final?: boolean;\n    readonly inject?: readonly ProviderToken[];\n    readonly provide: ProviderToken<T>;\n    readonly scope?: ProviderScope;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`factory`",
            "Required",
            "`(...dependencies: readonly unknown[]) => Promise<T> | T`"
          ],
          [
            "`final`",
            "Optional",
            "`boolean`"
          ],
          [
            "`inject`",
            "Optional",
            "`readonly ProviderToken[]`"
          ],
          [
            "`provide`",
            "Required",
            "`ProviderToken<T>`"
          ],
          [
            "`scope`",
            "Optional",
            "`ProviderScope`"
          ]
        ]
      }
    },
    {
      "title": "`defineFeature`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-32",
        "language": "typescript",
        "filename": "api-core-32.ts",
        "content": "export declare function defineFeature<TContext = unknown>(definition: FeatureDefinition<TContext>): FeatureDefinition<TContext>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`definition`",
            "Required",
            "`FeatureDefinition<TContext>`"
          ]
        ]
      }
    },
    {
      "title": "`defineProvider`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-33",
        "language": "typescript",
        "filename": "api-core-33.ts",
        "content": "export declare function defineProvider<T>(options: DefineProviderOptions<T>): ProviderDefinition<T>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`DefineProviderOptions<T>`"
          ]
        ]
      }
    },
    {
      "title": "`DefineProviderOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-34",
        "language": "typescript",
        "filename": "api-core-34.ts",
        "content": "export type DefineProviderOptions<T = unknown> = DefineAliasProviderOptions<T> | DefineClassProviderOptions<T> | DefineFactoryProviderOptions<T> | DefineValueProviderOptions<T>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DefineValueProviderOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-35",
        "language": "typescript",
        "filename": "api-core-35.ts",
        "content": "export interface DefineValueProviderOptions<T> extends ProviderLifecycle<T> {\n    readonly final?: boolean;\n    readonly provide: ProviderToken<T>;\n    readonly useValue: T;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`final`",
            "Optional",
            "`boolean`"
          ],
          [
            "`provide`",
            "Required",
            "`ProviderToken<T>`"
          ],
          [
            "`useValue`",
            "Required",
            "`T`"
          ]
        ]
      }
    },
    {
      "title": "`DiagnosticContextValue`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-36",
        "language": "typescript",
        "filename": "api-core-36.ts",
        "content": "export type DiagnosticContextValue = boolean | number | string | null;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DisposableResource`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-37",
        "language": "typescript",
        "filename": "api-core-37.ts",
        "content": "export interface DisposableResource {\n    readonly dispose: (signal: AbortSignal) => Promise<void> | void;\n    readonly name: string;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`dispose`",
            "Required",
            "`(signal: AbortSignal) => Promise<void> | void`"
          ],
          [
            "`name`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`FactoryProvider`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-38",
        "language": "typescript",
        "filename": "api-core-38.ts",
        "content": "export interface FactoryProvider<T = unknown> extends ProviderBase<T> {\n    readonly factory: (...dependencies: readonly unknown[]) => Promise<T> | T;\n    readonly kind: \"factory\";\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`factory`",
            "Required",
            "`(...dependencies: readonly unknown[]) => Promise<T> | T`"
          ],
          [
            "`kind`",
            "Required",
            "`\"factory\"`"
          ]
        ]
      }
    },
    {
      "title": "`FeatureActionError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-39",
        "language": "typescript",
        "filename": "api-core-39.ts",
        "content": "export declare class FeatureActionError extends RovixError {\n    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`FeatureCycleError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-40",
        "language": "typescript",
        "filename": "api-core-40.ts",
        "content": "export declare class FeatureCycleError extends RovixError {\n    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`FeatureDefinition`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-41",
        "language": "typescript",
        "filename": "api-core-41.ts",
        "content": "export interface FeatureDefinition<TContext = unknown> {\n    readonly context?: (container: Container) => TContext;\n    readonly dependencies?: readonly FeatureDefinition[];\n    readonly dispose?: (container: Container, signal: AbortSignal) => Promise<void> | void;\n    readonly exports?: readonly ProviderToken[];\n    readonly global?: boolean;\n    readonly initialize?: (container: Container) => Promise<void> | void;\n    readonly middleware?: readonly unknown[];\n    readonly name: string;\n    readonly providers?: readonly (ClassConstructor | ProviderDefinition)[];\n    readonly routes?: FeatureRoutesDefinition;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`context`",
            "Optional",
            "`(container: Container) => TContext`"
          ],
          [
            "`dependencies`",
            "Optional",
            "`readonly FeatureDefinition[]`"
          ],
          [
            "`dispose`",
            "Optional",
            "`(container: Container, signal: AbortSignal) => Promise<void> | void`"
          ],
          [
            "`exports`",
            "Optional",
            "`readonly ProviderToken[]`"
          ],
          [
            "`global`",
            "Optional",
            "`boolean`"
          ],
          [
            "`initialize`",
            "Optional",
            "`(container: Container) => Promise<void> | void`"
          ],
          [
            "`middleware`",
            "Optional",
            "`readonly unknown[]`"
          ],
          [
            "`name`",
            "Required",
            "`string`"
          ],
          [
            "`providers`",
            "Optional",
            "`readonly (ClassConstructor | ProviderDefinition)[]`"
          ],
          [
            "`routes`",
            "Optional",
            "`FeatureRoutesDefinition`"
          ]
        ]
      }
    },
    {
      "title": "`FeatureDuplicateError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-42",
        "language": "typescript",
        "filename": "api-core-42.ts",
        "content": "export declare class FeatureDuplicateError extends RovixError {\n    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`FeatureHandlerContext`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-43",
        "language": "typescript",
        "filename": "api-core-43.ts",
        "content": "export type FeatureHandlerContext<TContext, TRoot = Record<string, unknown>> = TRoot & {\n    readonly context: TContext;\n};",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`FeatureOverride`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-44",
        "language": "typescript",
        "filename": "api-core-44.ts",
        "content": "export type FeatureOverride = {\n    readonly action: \"disable\";\n    readonly feature: string;\n} | {\n    readonly action: \"replace\";\n    readonly feature: string;\n    readonly with: FeatureDefinition;\n};",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`FeatureOverrideError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-45",
        "language": "typescript",
        "filename": "api-core-45.ts",
        "content": "export declare class FeatureOverrideError extends RovixError {\n    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`FeatureRoutesDefinition`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-46",
        "language": "typescript",
        "filename": "api-core-46.ts",
        "content": "export type FeatureRoutesDefinition = FeatureRoutesMap | ((routes: unknown) => void);",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`FeatureRoutesMap`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-47",
        "language": "typescript",
        "filename": "api-core-47.ts",
        "content": "export type FeatureRoutesMap = {\n    readonly controller?: ClassConstructor;\n    readonly prefix?: string;\n    readonly routes: Readonly<Record<string, unknown>>;\n};",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`FeatureVisibilityError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-48",
        "language": "typescript",
        "filename": "api-core-48.ts",
        "content": "export declare class FeatureVisibilityError extends RovixError {\n    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`GraphBuilderOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-49",
        "language": "typescript",
        "filename": "api-core-49.ts",
        "content": "export interface GraphBuilderOptions {\n    readonly features?: readonly FeatureDefinition[] | undefined;\n    readonly overrides?: readonly ApplicationOverride[] | undefined;\n    readonly providers?: readonly (ClassConstructor | ProviderDefinition)[] | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`features`",
            "Optional",
            "`readonly FeatureDefinition[] | undefined`"
          ],
          [
            "`overrides`",
            "Optional",
            "`readonly ApplicationOverride[] | undefined`"
          ],
          [
            "`providers`",
            "Optional",
            "`readonly (ClassConstructor | ProviderDefinition)[] | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`isLifecycleTransitionAllowed`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-50",
        "language": "typescript",
        "filename": "api-core-50.ts",
        "content": "export declare function isLifecycleTransitionAllowed(from: ApplicationState, to: ApplicationState): boolean;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`from`",
            "Required",
            "`ApplicationState`"
          ],
          [
            "`to`",
            "Required",
            "`ApplicationState`"
          ]
        ]
      }
    },
    {
      "title": "`isToken`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-51",
        "language": "typescript",
        "filename": "api-core-51.ts",
        "content": "export declare function isToken(value: unknown): value is Token;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`value`",
            "Required",
            "`unknown`"
          ]
        ]
      }
    },
    {
      "title": "`LifecycleStateError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-52",
        "language": "typescript",
        "filename": "api-core-52.ts",
        "content": "export declare class LifecycleStateError extends RovixError {\n    constructor(operation: string, state: string);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ProviderBase`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-53",
        "language": "typescript",
        "filename": "api-core-53.ts",
        "content": "export interface ProviderBase<T> extends ProviderLifecycle<T> {\n    readonly final?: boolean;\n    readonly inject?: readonly ProviderToken[];\n    readonly scope?: ProviderScope;\n    readonly token: ProviderToken<T>;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`final`",
            "Optional",
            "`boolean`"
          ],
          [
            "`inject`",
            "Optional",
            "`readonly ProviderToken[]`"
          ],
          [
            "`scope`",
            "Optional",
            "`ProviderScope`"
          ],
          [
            "`token`",
            "Required",
            "`ProviderToken<T>`"
          ]
        ]
      }
    },
    {
      "title": "`ProviderCycleError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-54",
        "language": "typescript",
        "filename": "api-core-54.ts",
        "content": "export declare class ProviderCycleError extends RovixError {\n    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ProviderDefinition`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-55",
        "language": "typescript",
        "filename": "api-core-55.ts",
        "content": "export type ProviderDefinition<T = unknown> = AliasProvider<T> | ClassProvider<T> | FactoryProvider<T> | ValueProvider<T>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ProviderDuplicateError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-56",
        "language": "typescript",
        "filename": "api-core-56.ts",
        "content": "export declare class ProviderDuplicateError extends RovixError {\n    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ProviderGraphBuilder`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-57",
        "language": "typescript",
        "filename": "api-core-57.ts",
        "content": "export declare class ProviderGraphBuilder {\n    #private;\n    build(options?: GraphBuilderOptions): {\n        features: readonly FeatureDefinition[];\n        graph: CompiledProviderGraph;\n    };\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ProviderLifecycle`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-58",
        "language": "typescript",
        "filename": "api-core-58.ts",
        "content": "export interface ProviderLifecycle<T> {\n    readonly dispose?: (instance: T, signal: AbortSignal) => Promise<void> | void;\n    readonly initialize?: (instance: T) => Promise<void> | void;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`dispose`",
            "Optional",
            "`(instance: T, signal: AbortSignal) => Promise<void> | void`"
          ],
          [
            "`initialize`",
            "Optional",
            "`(instance: T) => Promise<void> | void`"
          ]
        ]
      }
    },
    {
      "title": "`ProviderMetadataError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-59",
        "language": "typescript",
        "filename": "api-core-59.ts",
        "content": "export declare class ProviderMetadataError extends RovixError {\n    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ProviderMissingError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-60",
        "language": "typescript",
        "filename": "api-core-60.ts",
        "content": "export declare class ProviderMissingError extends RovixError {\n    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ProviderOverride`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-61",
        "language": "typescript",
        "filename": "api-core-61.ts",
        "content": "export type ProviderOverride = {\n    readonly action: \"replace\";\n    readonly inject?: readonly ProviderToken[];\n    readonly scope?: ProviderScope;\n    readonly token: ProviderToken;\n    readonly useClass: ClassConstructor;\n} | {\n    readonly action: \"replace\";\n    readonly factory: (...dependencies: readonly unknown[]) => unknown;\n    readonly inject?: readonly ProviderToken[];\n    readonly scope?: ProviderScope;\n    readonly token: ProviderToken;\n} | {\n    readonly action: \"replace\";\n    readonly token: ProviderToken;\n    readonly useValue: unknown;\n};",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ProviderOverrideError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-62",
        "language": "typescript",
        "filename": "api-core-62.ts",
        "content": "export declare class ProviderOverrideError extends RovixError {\n    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ProviderScope`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-63",
        "language": "typescript",
        "filename": "api-core-63.ts",
        "content": "export type ProviderScope = \"singleton\" | \"transient\" | \"request\";",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ProviderScopeError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-64",
        "language": "typescript",
        "filename": "api-core-64.ts",
        "content": "export declare class ProviderScopeError extends RovixError {\n    constructor(message: string, context: Readonly<Record<string, DiagnosticContextValue>>);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ProviderToken`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-65",
        "language": "typescript",
        "filename": "api-core-65.ts",
        "content": "export type ProviderToken<T = unknown> = Token<T> | ClassConstructor<T> | string | symbol;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`RequestScopeContainer`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-66",
        "language": "typescript",
        "filename": "api-core-66.ts",
        "content": "export interface RequestScopeContainer extends Container {\n    dispose(signal?: AbortSignal): Promise<void>;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`dispose`",
            "Required",
            "`Promise<void>`"
          ]
        ]
      }
    },
    {
      "title": "`ResourceCleanupTimeoutError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-67",
        "language": "typescript",
        "filename": "api-core-67.ts",
        "content": "export declare class ResourceCleanupTimeoutError extends RovixError {\n    constructor(resource: string, timeoutMs: number);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ResourceRegistrationError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-68",
        "language": "typescript",
        "filename": "api-core-68.ts",
        "content": "export declare class ResourceRegistrationError extends RovixError {\n    constructor(message: string);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`RovixDiagnostic`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-69",
        "language": "typescript",
        "filename": "api-core-69.ts",
        "content": "export interface RovixDiagnostic {\n    readonly category: RovixErrorCategory;\n    readonly code: string;\n    readonly context: Readonly<Record<string, DiagnosticContextValue>>;\n    readonly message: string;\n    readonly name: string;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`category`",
            "Required",
            "`RovixErrorCategory`"
          ],
          [
            "`code`",
            "Required",
            "`string`"
          ],
          [
            "`context`",
            "Required",
            "`Readonly<Record<string, DiagnosticContextValue>>`"
          ],
          [
            "`message`",
            "Required",
            "`string`"
          ],
          [
            "`name`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`RovixError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `class` · **Status:** Implemented",
        "**Description:** The small common base for core failures. Error messages and diagnostic context must contain metadata only, never configuration values."
      ],
      "code": {
        "id": "api-core-code-70",
        "language": "typescript",
        "filename": "api-core-70.ts",
        "content": "export declare class RovixError extends Error {\n    readonly category: RovixErrorCategory;\n    readonly code: string;\n    readonly context: Readonly<Record<string, DiagnosticContextValue>>;\n    constructor(code: string, message: string, options: RovixErrorOptions);\n    toDiagnostic(): RovixDiagnostic;\n    toJSON(): RovixDiagnostic;\n    [nodeInspectSymbol](): RovixDiagnostic;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`RovixErrorCategory`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-71",
        "language": "typescript",
        "filename": "api-core-71.ts",
        "content": "export type RovixErrorCategory = \"configuration\" | \"feature\" | \"lifecycle\" | \"provider\" | \"resource\";",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`Token`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-72",
        "language": "typescript",
        "filename": "api-core-72.ts",
        "content": "export interface Token<T = unknown> {\n    readonly [tokenBrand]: true;\n    readonly description: string;\n    readonly __type?: T;\n    toString(): string;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`[tokenBrand]`",
            "Required",
            "`true`"
          ],
          [
            "`description`",
            "Required",
            "`string`"
          ],
          [
            "`__type`",
            "Optional",
            "`T`"
          ],
          [
            "`toString`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`tokenName`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-73",
        "language": "typescript",
        "filename": "api-core-73.ts",
        "content": "export declare function tokenName(token: ProviderToken): string;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`token`",
            "Required",
            "`ProviderToken`"
          ]
        ]
      }
    },
    {
      "title": "`ValueProvider`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/core` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-core-code-74",
        "language": "typescript",
        "filename": "api-core-74.ts",
        "content": "export interface ValueProvider<T = unknown> extends ProviderLifecycle<T> {\n    readonly final?: boolean;\n    readonly kind: \"value\";\n    readonly token: ProviderToken<T>;\n    readonly useValue: T;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`final`",
            "Optional",
            "`boolean`"
          ],
          [
            "`kind`",
            "Required",
            "`\"value\"`"
          ],
          [
            "`token`",
            "Required",
            "`ProviderToken<T>`"
          ],
          [
            "`useValue`",
            "Required",
            "`T`"
          ]
        ]
      }
    }
  ]
};

export default doc;
