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
      "id": "1-what-is-this-&-why-does-it-exist",
      "text": "1. What Is This & Why Does It Exist?",
      "level": 2
    },
    {
      "id": "2-actual-api-contract-packagescoresrcconfigurationts",
      "text": "2. Actual API Contract (`packages/core/src/configuration.ts`)",
      "level": 2
    },
    {
      "id": "3-complete-configuration-example",
      "text": "3. Complete Configuration Example",
      "level": 2
    },
    {
      "id": "4-error-diagnostics-&-validation-guarantees",
      "text": "4. Error Diagnostics & Validation Guarantees",
      "level": 2
    },
    {
      "id": "5-next-steps",
      "text": "5. Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. What Is This & Why Does It Exist?",
      "text": "Reading raw `process.env[\"PORT\"]` strings scattered across route handlers causes silent type bugs, missing-variable crashes late in production, and accidental secret leaks in error logs."
    },
    {
      "text": "`@rovixjs/core` validates application configuration **once during initialization** and freezes the result inside an immutable `ConfigurationSnapshot<T>` with built-in secret path redaction."
    },
    {
      "title": "2. Actual API Contract (`packages/core/src/configuration.ts`)",
      "table": {
        "headers": [
          "Exported Symbol",
          "Signature",
          "Behavior"
        ],
        "rows": [
          [
            "`ConfigurationDefinition<T>`",
            "`{ defaults?: unknown; input?: unknown; secretPaths?: readonly ConfigurationPath[]; validate: (input: unknown) => Promise<T> | T }`",
            "Merges `defaults` and `input`, runs `validate(merged)`, deep-freezes result, and tracks `secretPaths`."
          ],
          [
            "`createConfigurationSnapshot<T>(definition)`",
            "`(definition: ConfigurationDefinition<T>) => Promise<ConfigurationSnapshot<T>>`",
            "**Single-argument** async factory returning an immutable `ConfigurationSnapshot<T>`."
          ],
          [
            "`snapshot.get()`",
            "`() => DeepReadonly<T>`",
            "**Zero-argument** accessor returning the deeply frozen configuration object."
          ],
          [
            "`snapshot.redacted()`",
            "`() => unknown`",
            "Returns a sanitized copy with configured `secretPaths` replaced by `\"[REDACTED]\"`."
          ],
          [
            "`snapshot.toJSON()`",
            "`() => unknown`",
            "Automatically delegates to `snapshot.redacted()`, making `JSON.stringify(snapshot)` safe by default."
          ]
        ]
      },
      "callout": {
        "type": "warning",
        "text": "**Verified Contract Corrections**: - `createConfigurationSnapshot` takes **one** argument `{ defaults?, input?, secretPaths?, validate }` (never two arguments and never a `schema` key). - Read values via `snapshot.get().server.port` (zero args on `.get()`), **not** `snapshot.get([\"server\", \"port\"])`. - Redact via `snapshot.redacted()` or `JSON.stringify(snapshot)` (there is **no** `.toRedactedJSON()` method)."
      }
    },
    {
      "title": "3. Complete Configuration Example",
      "code": {
        "id": "configuration-code-1",
        "language": "typescript",
        "filename": "configuration-1.ts",
        "content": "import {\n  createConfigurationSnapshot,\n  createToken,\n  defineProvider,\n  ConfigurationValidationError,\n  type ConfigurationSnapshot,\n} from \"@rovixjs/core\";\nimport { createNodeHttpApplication } from \"@rovixjs/node\";\n\nexport interface AppConfig {\n  readonly server: {\n    readonly port: number;\n    readonly host: string;\n    readonly environment: \"development\" | \"production\" | \"test\";\n  };\n  readonly database: {\n    readonly url: string;\n  };\n}\n\nexport const CONFIG_TOKEN = createToken<ConfigurationSnapshot<AppConfig>>(\"app.config\");\n\nconst configDefinition = {\n  defaults: {\n    HOST: \"127.0.0.1\",\n    PORT: \"3000\",\n    NODE_ENV: \"development\",\n  },\n  input: process.env,\n  secretPaths: [[\"database\", \"url\"]] as const,\n  validate: (rawInput: unknown): AppConfig => {\n    const raw = rawInput as Record<string, string | undefined>;\n    const port = Number(raw[\"PORT\"]);\n    if (!Number.isInteger(port) || port < 0 || port > 65535) {\n      throw new Error(\"PORT must be an integer between 0 and 65535\");\n    }\n    const dbUrl = raw[\"DATABASE_URL\"];\n    if (typeof dbUrl !== \"string\" || dbUrl.length === 0) {\n      throw new Error(\"DATABASE_URL is required\");\n    }\n    const env = raw[\"NODE_ENV\"] === \"production\" ? \"production\" : \"development\";\n    return {\n      server: {\n        port,\n        host: String(raw[\"HOST\"] ?? \"127.0.0.1\"),\n        environment: env,\n      },\n      database: { url: dbUrl },\n    };\n  },\n};\n\n// 1. Standalone snapshot usage\nconst snapshot = await createConfigurationSnapshot(configDefinition);\nconst cfg = snapshot.get(); // DeepReadonly<AppConfig>\nconsole.log(\"Server port:\", cfg.server.port);\nconsole.log(\"Safe redacted log:\", JSON.stringify(snapshot.redacted()));\n// => { \"server\": { \"port\": 3000, ... }, \"database\": { \"url\": \"[REDACTED]\" } }\n\n// 2. Application integration (Core calls createConfigurationSnapshot automatically)\nexport const app = createNodeHttpApplication({\n  configuration: configDefinition,\n  providers: [\n    defineProvider<unknown>({\n      provide: CONFIG_TOKEN,\n      useValue: snapshot,\n    }),\n  ],\n  routes: (r) => {\n    r.get(\"/info\", (ctx) => {\n      const current = app.configuration?.get() ?? cfg;\n      return ctx.json({ environment: current.server.environment });\n    });\n  },\n});",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "4. Error Diagnostics & Validation Guarantees",
      "list": [
        "**Validation Failures**: If `validate()` throws or returns an invalid/cyclic/function/symbol value (`ConfigurationValueError`, code `ROVIX_CORE_CONFIGURATION_VALUE_INVALID`), Core converts validation failures into `ConfigurationValidationError` (`ROVIX_CORE_CONFIGURATION_INVALID`) and aborts startup before listening.",
        "**Immutability**: `snapshot.get()` is recursively frozen in strict mode; attempting `(snapshot.get() as { server: { port: number } }).server.port = 8080` throws a runtime `TypeError`."
      ]
    },
    {
      "title": "5. Next Steps",
      "list": [
        "[Application Lifecycle](/docs/application-lifecycle) — See when configuration initializes during startup.",
        "[Core Concepts (DI & Features)](/docs/core-concepts) — Inject configuration into services via `defineProvider`."
      ]
    }
  ]
};

export default doc;
