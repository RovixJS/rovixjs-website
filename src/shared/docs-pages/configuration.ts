// AUTO-GENERATED from docs/core-concepts/CONFIGURATION.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "configuration",
  "title": "Configuration",
  "section": "Core Concepts",
  "description": "Async configuration validation via createConfigurationSnapshot(), deep-frozen config.get(), and automatic secretPaths redaction via config.redacted().",
  "keywords": [
    "configuration",
    "config",
    "createConfigurationSnapshot",
    "secretPaths",
    "redacted"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-learn-why-configuration-snapshots-exist",
      "text": "1. Learn: Why Configuration Snapshots Exist",
      "level": 2
    },
    {
      "id": "2-understand-four-snapshot-safety-guarantees",
      "text": "2. Understand: Four Snapshot Safety Guarantees",
      "level": 2
    },
    {
      "id": "3-quick-start",
      "text": "3. Quick Start",
      "level": 2
    },
    {
      "id": "4-explore-api-functions-&-configurationsnapshott",
      "text": "4. Explore API: Functions & `ConfigurationSnapshot<T>`",
      "level": 2
    },
    {
      "id": "createconfigurationsnapshot-@rovixjs-internalcore",
      "text": "`createConfigurationSnapshot` (`@rovixjs-internal/core`)",
      "level": 3
    },
    {
      "id": "configurationsnapshott-@rovixjs-internalcore",
      "text": "`ConfigurationSnapshot<T>` (`@rovixjs-internal/core`)",
      "level": 3
    },
    {
      "id": "5-practical-example-loading-processenv-into-a-typed-schema",
      "text": "5. Practical Example: Loading `process.env` into a Typed Schema",
      "level": 2
    },
    {
      "id": "6-practice-progressive-exercises",
      "text": "6. Practice: Progressive Exercises",
      "level": 2
    },
    {
      "id": "exercise-1-beginner-redact-nested-array-credentials",
      "text": "Exercise 1 (Beginner): Redact Nested Array Credentials",
      "level": 3
    },
    {
      "id": "exercise-2-intermediate-handle-configurationvalidationerror-at-startup",
      "text": "Exercise 2 (Intermediate): Handle `ConfigurationValidationError` at Startup",
      "level": 3
    },
    {
      "id": "7-build-secret-safe-service-configuration-pipeline-mini-project",
      "text": "7. Build: Secret-Safe Service Configuration Pipeline Mini-Project",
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
      "id": "expected-result",
      "text": "Expected Result",
      "level": 3
    },
    {
      "id": "8-common-mistakes-&-troubleshooting",
      "text": "8. Common Mistakes & Troubleshooting",
      "level": 2
    },
    {
      "id": "9-next-steps",
      "text": "9. Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. Learn: Why Configuration Snapshots Exist",
      "text": "Reading raw `process.env[\"PORT\"]` strings scattered across route handlers causes silent coercion bugs, late production crashes, and accidental credential leaks in crash diagnostics or JSON dumps."
    },
    {
      "text": "`@rovixjs-internal/core` handles configuration deterministically through `createConfigurationSnapshot` and `ConfigurationSnapshot<T>` (`ADR-024`): merging defaults safely, validating upfront before ports open, freezing nested objects, and redacting configured `secretPaths` automatically."
    },
    {
      "title": "2. Understand: Four Snapshot Safety Guarantees",
      "list": [
        "**Startup-Time Validation**: Configuration passes through `definition.validate(mergedInput)` at initialization. Errors throw `ConfigurationValidationError` (`ROVIX_CORE_CONFIGURATION_INVALID`) before opening sockets or pools.",
        "**Prototype & Shape Safety**: Merging rejects dangerous keys (`__proto__`, `constructor`, `prototype`), circular structures, getters, or non-plain objects with `ConfigurationValueError` (`ROVIX_CORE_CONFIGURATION_VALUE_INVALID`).",
        "**Immutable Snapshots**: `snapshot.get()` returns a deep-frozen read-only object tree (`DeepReadonly<T>`).",
        "**Automatic Redaction on Serialization**: Listing paths in `secretPaths` guarantees `snapshot.redacted()` and `JSON.stringify(snapshot)` replace sensitive values with `\"[REDACTED]\"`."
      ],
      "listOrdered": true
    },
    {
      "title": "3. Quick Start",
      "text": "**File:** `src/config-quickstart.ts`",
      "code": {
        "id": "configuration-code-1",
        "language": "typescript",
        "filename": "src/config-quickstart.ts",
        "content": "import { createConfigurationSnapshot } from \"@rovixjs-internal/core\";\n\ninterface AppConfig {\n  readonly port: number;\n  readonly database: {\n    readonly url: string;\n  };\n}\n\nconst snapshot = await createConfigurationSnapshot<AppConfig>({\n  defaults: { port: 3000 },\n  input: { port: 8080, database: { url: \"postgres://admin:supersecret@db:5432/app\" } },\n  secretPaths: [[\"database\", \"url\"]],\n  validate(raw) {\n    const obj = raw as Record<string, unknown>;\n    const db = obj[\"database\"] as Record<string, unknown> | undefined;\n    if (typeof obj[\"port\"] !== \"number\" || typeof db?.[\"url\"] !== \"string\") {\n      throw new Error(\"Invalid configuration shape\");\n    }\n    return { port: obj[\"port\"], database: { url: db[\"url\"] } };\n  },\n});\n\nconsole.log(\"Runtime port:\", snapshot.get().port);\nconsole.log(\"Safe log output:\", JSON.stringify(snapshot));",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "Expected output:",
      "code": {
        "id": "configuration-code-2",
        "language": "text",
        "content": "Runtime port: 8080\nSafe log output: {\"port\":8080,\"database\":{\"url\":\"[REDACTED]\"}}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "non-code-artifact",
        "verificationNotes": "Configuration, template, diagram, or terminal output illustration"
      }
    },
    {
      "title": "4. Explore API: Functions & `ConfigurationSnapshot<T>`"
    },
    {
      "title": "`createConfigurationSnapshot` (`@rovixjs-internal/core`)",
      "headingLevel": 3,
      "text": "Single-argument async factory merging optional `defaults` and `input`, running `validate`, and returning an immutable `ConfigurationSnapshot<T>`.",
      "code": {
        "id": "configuration-code-3",
        "language": "typescript",
        "filename": "configuration-3.ts",
        "content": "export async function createConfigurationSnapshot<T>(\n  definition: ConfigurationDefinition<T>,\n): Promise<ConfigurationSnapshot<T>>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "inline-fragment",
        "verificationNotes": "Partial inline TypeScript fragment without module imports"
      }
    },
    {
      "list": [
        "**Parameters (`ConfigurationDefinition<T>`)**:",
        "`defaults` (`unknown`, optional): Base configuration object merged recursively with `input` (`input` overrides `defaults`).",
        "`input` (`unknown`, optional): Explicit environment or loaded settings object.",
        "`secretPaths` (`readonly ConfigurationPath[]`, optional): Paths of string/number segments (for example `[\"auth\", \"jwtSecret\"]` or `[\"webhooks\", 0, \"secret\"]`) redacted during `.redacted()` and `.toJSON()`.",
        "`validate` (`(input: unknown) => Promise<T> | T`, **required**): Validation/coercion function returning typed `T`.",
        "**Throws**: `ConfigurationValueError` on unsafe input or non-plain objects; `ConfigurationValidationError` when `validate()` throws or rejects."
      ],
      "listItems": [
        {
          "text": "**Parameters (`ConfigurationDefinition<T>`)**:",
          "children": [
            "`defaults` (`unknown`, optional): Base configuration object merged recursively with `input` (`input` overrides `defaults`).",
            "`input` (`unknown`, optional): Explicit environment or loaded settings object.",
            "`secretPaths` (`readonly ConfigurationPath[]`, optional): Paths of string/number segments (for example `[\"auth\", \"jwtSecret\"]` or `[\"webhooks\", 0, \"secret\"]`) redacted during `.redacted()` and `.toJSON()`.",
            "`validate` (`(input: unknown) => Promise<T> | T`, **required**): Validation/coercion function returning typed `T`."
          ]
        },
        {
          "text": "**Throws**: `ConfigurationValueError` on unsafe input or non-plain objects; `ConfigurationValidationError` when `validate()` throws or rejects."
        }
      ]
    },
    {
      "title": "`ConfigurationSnapshot<T>` (`@rovixjs-internal/core`)",
      "headingLevel": 3,
      "code": {
        "id": "configuration-code-4",
        "language": "typescript",
        "filename": "configuration-4.ts",
        "content": "export class ConfigurationSnapshot<T> {\n  constructor(value: T, secretPaths?: readonly ConfigurationPath[]);\n  get(): DeepReadonly<T>;\n  redacted(): unknown;\n  toJSON(): unknown;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "inline-fragment",
        "verificationNotes": "Partial inline TypeScript fragment without module imports"
      }
    },
    {
      "list": [
        "**`get()`**: Zero-argument accessor returning deeply frozen `DeepReadonly<T>`. Attempting mutation throws a runtime `TypeError`.",
        "**`redacted()`**: Clones the validated value and replaces every path listed in `secretPaths` with `\"[REDACTED]\"`, freezing the returned clone without mutating `get()`.",
        "**`toJSON()`**: Delegates directly to `redacted()`, making `JSON.stringify(snapshot)` safe by default (there is no separate `toRedactedJSON` helper)."
      ]
    },
    {
      "title": "5. Practical Example: Loading `process.env` into a Typed Schema",
      "text": "**File:** `src/config/load-config.ts`",
      "code": {
        "id": "configuration-code-5",
        "language": "typescript",
        "filename": "src/config/load-config.ts",
        "content": "import { type ConfigurationDefinition } from \"@rovixjs-internal/core\";\n\nexport interface ServiceConfig {\n  readonly env: \"development\" | \"production\" | \"test\";\n  readonly port: number;\n  readonly apiKey: string;\n}\n\nexport function loadServiceConfig(\n  env: Readonly<Record<string, string | undefined>> = process.env,\n): ConfigurationDefinition<ServiceConfig> {\n  return {\n    defaults: {\n      env: \"development\",\n      port: 3000,\n    },\n    input: {\n      ...(env[\"NODE_ENV\"] !== undefined ? { env: env[\"NODE_ENV\"] } : {}),\n      ...(env[\"PORT\"] !== undefined ? { port: Number(env[\"PORT\"]) } : {}),\n      apiKey: env[\"API_KEY\"] ?? \"\",\n    },\n    secretPaths: [[\"apiKey\"]],\n    validate(raw) {\n      const record = raw as Record<string, unknown>;\n      const port = record[\"port\"];\n      const apiKey = record[\"apiKey\"];\n      const nodeEnv = record[\"env\"];\n\n      if (\n        (nodeEnv !== \"development\" && nodeEnv !== \"production\" && nodeEnv !== \"test\") ||\n        typeof port !== \"number\" ||\n        !Number.isInteger(port) ||\n        port < 0 ||\n        port > 65_535 ||\n        typeof apiKey !== \"string\" ||\n        apiKey.length < 8\n      ) {\n        throw new Error(\n          \"Configuration requires valid env, port (0-65535), and apiKey (>= 8 chars).\",\n        );\n      }\n\n      return { apiKey, env: nodeEnv, port };\n    },\n  };\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "6. Practice: Progressive Exercises"
    },
    {
      "title": "Exercise 1 (Beginner): Redact Nested Array Credentials",
      "headingLevel": 3,
      "list": [
        "**Objective**: Redact sensitive entries inside nested arrays.",
        "**Requirements**:",
        "Construct a `ConfigurationSnapshot` with `{ service: \"billing\", webhooks: [{ secret: \"whsec_123\" }] }`.",
        "Pass `secretPaths: [[\"webhooks\", 0, \"secret\"]]`.",
        "Confirm `snapshot.get().webhooks[0]?.secret` returns `\"whsec_123\"` while `JSON.stringify(snapshot)` replaces it with `\"[REDACTED]\"`.",
        "**Suggested File**: `src/exercises/ex1-redact-array.ts`"
      ],
      "listItems": [
        {
          "text": "**Objective**: Redact sensitive entries inside nested arrays."
        },
        {
          "text": "**Requirements**:",
          "children": [
            "Construct a `ConfigurationSnapshot` with `{ service: \"billing\", webhooks: [{ secret: \"whsec_123\" }] }`.",
            "Pass `secretPaths: [[\"webhooks\", 0, \"secret\"]]`.",
            "Confirm `snapshot.get().webhooks[0]?.secret` returns `\"whsec_123\"` while `JSON.stringify(snapshot)` replaces it with `\"[REDACTED]\"`."
          ],
          "childrenOrdered": true
        },
        {
          "text": "**Suggested File**: `src/exercises/ex1-redact-array.ts`"
        }
      ]
    },
    {
      "title": "Exercise 2 (Intermediate): Handle `ConfigurationValidationError` at Startup",
      "headingLevel": 3,
      "list": [
        "**Objective**: Confirm invalid configuration aborts `app.initialize()` before opening ports.",
        "**Requirements**:",
        "Pass invalid `port: -5` into `createApplication({ configuration: ... })`.",
        "Catch `ApplicationInitializationError`, verify `.cause instanceof ConfigurationValidationError`, and confirm `app.state === \"failed\"`.",
        "**Suggested File**: `src/exercises/ex2-invalid-config.ts`"
      ],
      "listItems": [
        {
          "text": "**Objective**: Confirm invalid configuration aborts `app.initialize()` before opening ports."
        },
        {
          "text": "**Requirements**:",
          "children": [
            "Pass invalid `port: -5` into `createApplication({ configuration: ... })`.",
            "Catch `ApplicationInitializationError`, verify `.cause instanceof ConfigurationValidationError`, and confirm `app.state === \"failed\"`."
          ],
          "childrenOrdered": true
        },
        {
          "text": "**Suggested File**: `src/exercises/ex2-invalid-config.ts`"
        }
      ]
    },
    {
      "details": {
        "summary": "Solutions for Exercises 1 and 2",
        "sections": [
          {
            "text": "**File:** `src/exercises/ex1-redact-array.ts`",
            "code": {
              "id": "configuration-code-6",
              "language": "typescript",
              "filename": "src/exercises/ex1-redact-array.ts",
              "content": "import { ConfigurationSnapshot } from \"@rovixjs-internal/core\";\n\nconst snapshot = new ConfigurationSnapshot(\n  { service: \"billing\", webhooks: [{ secret: \"whsec_123\" }] },\n  [[\"webhooks\", 0, \"secret\"]],\n);\n\nconsole.log(\"Internal read:\", snapshot.get().webhooks[0]?.secret);\nconsole.log(\"Serialized JSON:\", JSON.stringify(snapshot));",
              "executable": false,
              "verificationType": "compile",
              "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
            }
          },
          {
            "text": "**File:** `src/exercises/ex2-invalid-config.ts`",
            "code": {
              "id": "configuration-code-7",
              "language": "typescript",
              "filename": "src/exercises/ex2-invalid-config.ts",
              "content": "import {\n  ApplicationInitializationError,\n  ConfigurationValidationError,\n  createApplication,\n} from \"@rovixjs-internal/core\";\n\nconst app = createApplication({\n  configuration: {\n    input: { port: -5 },\n    validate(raw) {\n      const obj = raw as { port?: number };\n      if (typeof obj.port !== \"number\" || obj.port < 1) {\n        throw new Error(\"port must be >= 1\");\n      }\n      return { port: obj.port };\n    },\n  },\n});\n\ntry {\n  await app.initialize();\n} catch (error) {\n  console.log(\"Init failed:\", error instanceof ApplicationInitializationError);\n  console.log(\n    \"Validation cause:\",\n    error instanceof ApplicationInitializationError &&\n      error.cause instanceof ConfigurationValidationError,\n  );\n  console.log(\"State:\", app.state);\n}",
              "executable": false,
              "verificationType": "compile",
              "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
            }
          }
        ]
      }
    },
    {
      "title": "7. Build: Secret-Safe Service Configuration Pipeline Mini-Project"
    },
    {
      "title": "Objective",
      "headingLevel": 3,
      "text": "Integrate `ConfigurationDefinition` into a Node HTTP application exposing `GET /debug/config` safely with `app.configuration?.redacted()` while reading unredacted values internally."
    },
    {
      "title": "Directory Structure",
      "headingLevel": 3,
      "code": {
        "id": "configuration-code-8",
        "language": "text",
        "content": "config-demo/\n└── src/\n    └── server.ts",
        "executable": false,
        "verificationType": "none",
        "skipReason": "non-code-artifact",
        "verificationNotes": "Configuration, template, diagram, or terminal output illustration"
      }
    },
    {
      "text": "**File:** `src/server.ts`",
      "code": {
        "id": "configuration-code-9",
        "language": "typescript",
        "filename": "src/server.ts",
        "content": "import {\n  createToken,\n  defineProvider,\n  type ConfigurationDefinition,\n  type ProviderDefinition,\n} from \"@rovixjs-internal/core\";\nimport { createApplication } from \"@rovixjs-internal/node\";\n\ninterface RuntimeConfig {\n  readonly serviceName: string;\n  readonly signingKey: string;\n}\n\nconst RUNTIME_CONFIG_TOKEN = createToken<RuntimeConfig>(\"RuntimeConfig\");\n\nconst configDefinition: ConfigurationDefinition<RuntimeConfig> = {\n  defaults: { serviceName: \"orders-api\" },\n  input: { signingKey: \"super-secret-hmac-key\" },\n  secretPaths: [[\"signingKey\"]],\n  validate(raw) {\n    const record = raw as Record<string, unknown>;\n    if (\n      typeof record[\"serviceName\"] !== \"string\" ||\n      typeof record[\"signingKey\"] !== \"string\" ||\n      record[\"signingKey\"].length === 0\n    ) {\n      throw new Error(\"serviceName and signingKey must be non-empty strings.\");\n    }\n    return {\n      serviceName: record[\"serviceName\"],\n      signingKey: record[\"signingKey\"],\n    };\n  },\n};\n\nconst app = createApplication<RuntimeConfig>({\n  configuration: configDefinition,\n  providers: [\n    defineProvider({\n      provide: RUNTIME_CONFIG_TOKEN,\n      factory: () => ({\n        serviceName: \"orders-api\",\n        signingKey: \"runtime-token-populated-after-init\",\n      }),\n    }) as ProviderDefinition,\n  ],\n});\n\napp.get(\"/debug/config\", (ctx) => {\n  return ctx.json({\n    redactedSnapshot: app.configuration?.redacted(),\n    liveServiceName: app.configuration?.get().serviceName,\n  });\n});\n\nconst addr = await app.listen(0, \"127.0.0.1\");\nconst res = await fetch(`http://${addr.host}:${String(addr.port)}/debug/config`);\nconsole.log(res.status, await res.json());\nawait app.shutdown();",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "title": "Expected Result",
      "headingLevel": 3,
      "code": {
        "id": "configuration-code-10",
        "language": "json",
        "content": "{\n  \"redactedSnapshot\": {\n    \"serviceName\": \"orders-api\",\n    \"signingKey\": \"[REDACTED]\"\n  },\n  \"liveServiceName\": \"orders-api\"\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "json-config",
        "verificationNotes": "JSON configuration validated via JSON.parse"
      }
    },
    {
      "title": "8. Common Mistakes & Troubleshooting",
      "table": {
        "headers": [
          "Symptom",
          "Likely Cause",
          "Solution"
        ],
        "rows": [
          [
            "`ConfigurationValueError` on `input` object",
            "Passed class instance or object containing `__proto__`/getters",
            "Pass plain JSON-like objects constructed with `{ ... }`."
          ],
          [
            "Mutating `app.configuration.get()` throws `TypeError`",
            "Snapshots are deeply frozen intentionally",
            "Store mutable runtime state inside providers, not config."
          ],
          [
            "Secret field still visible in JSON logs",
            "Missing path in `secretPaths` or wrong nesting depth",
            "Add exact key/index tuple like `[\"database\", \"password\"]` to `secretPaths`."
          ]
        ]
      }
    },
    {
      "title": "9. Next Steps",
      "list": [
        "[Application Lifecycle](/docs/application-lifecycle) — See when configuration initializes relative to providers and sockets.",
        "[Database Integration](/docs/database-integration) — Redact database connection strings safely with `redactDatabaseUrl`.",
        "[Security Suite](/docs/security) — Apply environment-driven CORS, header, and rate-limit rules."
      ]
    }
  ]
};

export default doc;
