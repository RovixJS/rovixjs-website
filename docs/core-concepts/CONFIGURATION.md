# Configuration & Secret Safety

**Framework Package:** `@rovixjs-internal/core` (`packages/core/src/configuration.ts`)  
**Audience:** Backend Developers  
**Level:** Beginner  
**Prerequisites:** [Getting Started](../getting-started/QUICKSTART.md)  
**Related Guides:** [Application Lifecycle](./APPLICATION_LIFECYCLE.md), [Core Concepts (DI & Features)](./DEPENDENCY_INJECTION.md), [Production Deployment](../operations/DEPLOYMENT.md)

---

## 1. Learn: Why Configuration Snapshots Exist

Reading raw `process.env["PORT"]` strings scattered across route handlers causes silent coercion bugs, late production crashes, and accidental credential leaks in crash diagnostics or JSON dumps.

`@rovixjs-internal/core` handles configuration deterministically through `createConfigurationSnapshot` and `ConfigurationSnapshot<T>` (`ADR-024`): merging defaults safely, validating upfront before ports open, freezing nested objects, and redacting configured `secretPaths` automatically.

---

## 2. Understand: Four Snapshot Safety Guarantees

1. **Startup-Time Validation**: Configuration passes through `definition.validate(mergedInput)` at initialization. Errors throw `ConfigurationValidationError` (`ROVIX_CORE_CONFIGURATION_INVALID`) before opening sockets or pools.
2. **Prototype & Shape Safety**: Merging rejects dangerous keys (`__proto__`, `constructor`, `prototype`), circular structures, getters, or non-plain objects with `ConfigurationValueError` (`ROVIX_CORE_CONFIGURATION_VALUE_INVALID`).
3. **Immutable Snapshots**: `snapshot.get()` returns a deep-frozen read-only object tree (`DeepReadonly<T>`).
4. **Automatic Redaction on Serialization**: Listing paths in `secretPaths` guarantees `snapshot.redacted()` and `JSON.stringify(snapshot)` replace sensitive values with `"[REDACTED]"`.

---

## 3. Quick Start

**File:** `src/config-quickstart.ts`

```ts
import { createConfigurationSnapshot } from "@rovixjs-internal/core";

interface AppConfig {
  readonly port: number;
  readonly database: {
    readonly url: string;
  };
}

const snapshot = await createConfigurationSnapshot<AppConfig>({
  defaults: { port: 3000 },
  input: { port: 8080, database: { url: "postgres://admin:supersecret@db:5432/app" } },
  secretPaths: [["database", "url"]],
  validate(raw) {
    const obj = raw as Record<string, unknown>;
    const db = obj["database"] as Record<string, unknown> | undefined;
    if (typeof obj["port"] !== "number" || typeof db?.["url"] !== "string") {
      throw new Error("Invalid configuration shape");
    }
    return { port: obj["port"], database: { url: db["url"] } };
  },
});

console.log("Runtime port:", snapshot.get().port);
console.log("Safe log output:", JSON.stringify(snapshot));
```

Expected output:

```text
Runtime port: 8080
Safe log output: {"port":8080,"database":{"url":"[REDACTED]"}}
```

---

## 4. Explore API: Functions & `ConfigurationSnapshot<T>`

### `createConfigurationSnapshot` (`@rovixjs-internal/core`)

Single-argument async factory merging optional `defaults` and `input`, running `validate`, and returning an immutable `ConfigurationSnapshot<T>`.

```ts
export async function createConfigurationSnapshot<T>(
  definition: ConfigurationDefinition<T>,
): Promise<ConfigurationSnapshot<T>>;
```

- **Parameters (`ConfigurationDefinition<T>`)**:
  - `defaults` (`unknown`, optional): Base configuration object merged recursively with `input` (`input` overrides `defaults`).
  - `input` (`unknown`, optional): Explicit environment or loaded settings object.
  - `secretPaths` (`readonly ConfigurationPath[]`, optional): Paths of string/number segments (for example `["auth", "jwtSecret"]` or `["webhooks", 0, "secret"]`) redacted during `.redacted()` and `.toJSON()`.
  - `validate` (`(input: unknown) => Promise<T> | T`, **required**): Validation/coercion function returning typed `T`.
- **Throws**: `ConfigurationValueError` on unsafe input or non-plain objects; `ConfigurationValidationError` when `validate()` throws or rejects.

### `ConfigurationSnapshot<T>` (`@rovixjs-internal/core`)

```ts
export class ConfigurationSnapshot<T> {
  constructor(value: T, secretPaths?: readonly ConfigurationPath[]);
  get(): DeepReadonly<T>;
  redacted(): unknown;
  toJSON(): unknown;
}
```

- **`get()`**: Zero-argument accessor returning deeply frozen `DeepReadonly<T>`. Attempting mutation throws a runtime `TypeError`.
- **`redacted()`**: Clones the validated value and replaces every path listed in `secretPaths` with `"[REDACTED]"`, freezing the returned clone without mutating `get()`.
- **`toJSON()`**: Delegates directly to `redacted()`, making `JSON.stringify(snapshot)` safe by default (there is no separate `toRedactedJSON` helper).

---

## 5. Practical Example: Loading `process.env` into a Typed Schema

**File:** `src/config/load-config.ts`

```ts
import { type ConfigurationDefinition } from "@rovixjs-internal/core";

export interface ServiceConfig {
  readonly env: "development" | "production" | "test";
  readonly port: number;
  readonly apiKey: string;
}

export function loadServiceConfig(
  env: Readonly<Record<string, string | undefined>> = process.env,
): ConfigurationDefinition<ServiceConfig> {
  return {
    defaults: {
      env: "development",
      port: 3000,
    },
    input: {
      ...(env["NODE_ENV"] !== undefined ? { env: env["NODE_ENV"] } : {}),
      ...(env["PORT"] !== undefined ? { port: Number(env["PORT"]) } : {}),
      apiKey: env["API_KEY"] ?? "",
    },
    secretPaths: [["apiKey"]],
    validate(raw) {
      const record = raw as Record<string, unknown>;
      const port = record["port"];
      const apiKey = record["apiKey"];
      const nodeEnv = record["env"];

      if (
        (nodeEnv !== "development" && nodeEnv !== "production" && nodeEnv !== "test") ||
        typeof port !== "number" ||
        !Number.isInteger(port) ||
        port < 0 ||
        port > 65_535 ||
        typeof apiKey !== "string" ||
        apiKey.length < 8
      ) {
        throw new Error(
          "Configuration requires valid env, port (0-65535), and apiKey (>= 8 chars).",
        );
      }

      return { apiKey, env: nodeEnv, port };
    },
  };
}
```

---

## 6. Practice: Progressive Exercises

### Exercise 1 (Beginner): Redact Nested Array Credentials

- **Objective**: Redact sensitive entries inside nested arrays.
- **Requirements**:
  1. Construct a `ConfigurationSnapshot` with `{ service: "billing", webhooks: [{ secret: "whsec_123" }] }`.
  2. Pass `secretPaths: [["webhooks", 0, "secret"]]`.
  3. Confirm `snapshot.get().webhooks[0]?.secret` returns `"whsec_123"` while `JSON.stringify(snapshot)` replaces it with `"[REDACTED]"`.
- **Suggested File**: `src/exercises/ex1-redact-array.ts`

### Exercise 2 (Intermediate): Handle `ConfigurationValidationError` at Startup

- **Objective**: Confirm invalid configuration aborts `app.initialize()` before opening ports.
- **Requirements**:
  1. Pass invalid `port: -5` into `createApplication({ configuration: ... })`.
  2. Catch `ApplicationInitializationError`, verify `.cause instanceof ConfigurationValidationError`, and confirm `app.state === "failed"`.
- **Suggested File**: `src/exercises/ex2-invalid-config.ts`

<details>
<summary>Solutions for Exercises 1 and 2</summary>

**File:** `src/exercises/ex1-redact-array.ts`

```ts
import { ConfigurationSnapshot } from "@rovixjs-internal/core";

const snapshot = new ConfigurationSnapshot(
  { service: "billing", webhooks: [{ secret: "whsec_123" }] },
  [["webhooks", 0, "secret"]],
);

console.log("Internal read:", snapshot.get().webhooks[0]?.secret);
console.log("Serialized JSON:", JSON.stringify(snapshot));
```

**File:** `src/exercises/ex2-invalid-config.ts`

```ts
import {
  ApplicationInitializationError,
  ConfigurationValidationError,
  createApplication,
} from "@rovixjs-internal/core";

const app = createApplication({
  configuration: {
    input: { port: -5 },
    validate(raw) {
      const obj = raw as { port?: number };
      if (typeof obj.port !== "number" || obj.port < 1) {
        throw new Error("port must be >= 1");
      }
      return { port: obj.port };
    },
  },
});

try {
  await app.initialize();
} catch (error) {
  console.log("Init failed:", error instanceof ApplicationInitializationError);
  console.log(
    "Validation cause:",
    error instanceof ApplicationInitializationError &&
      error.cause instanceof ConfigurationValidationError,
  );
  console.log("State:", app.state);
}
```

</details>

---

## 7. Build: Secret-Safe Service Configuration Pipeline Mini-Project

### Objective

Integrate `ConfigurationDefinition` into a Node HTTP application exposing `GET /debug/config` safely with `app.configuration?.redacted()` while reading unredacted values internally.

### Directory Structure

```text
config-demo/
└── src/
    └── server.ts
```

**File:** `src/server.ts`

```ts
import {
  createToken,
  defineProvider,
  type ConfigurationDefinition,
  type ProviderDefinition,
} from "@rovixjs-internal/core";
import { createApplication } from "@rovixjs-internal/node";

interface RuntimeConfig {
  readonly serviceName: string;
  readonly signingKey: string;
}

const RUNTIME_CONFIG_TOKEN = createToken<RuntimeConfig>("RuntimeConfig");

const configDefinition: ConfigurationDefinition<RuntimeConfig> = {
  defaults: { serviceName: "orders-api" },
  input: { signingKey: "super-secret-hmac-key" },
  secretPaths: [["signingKey"]],
  validate(raw) {
    const record = raw as Record<string, unknown>;
    if (
      typeof record["serviceName"] !== "string" ||
      typeof record["signingKey"] !== "string" ||
      record["signingKey"].length === 0
    ) {
      throw new Error("serviceName and signingKey must be non-empty strings.");
    }
    return {
      serviceName: record["serviceName"],
      signingKey: record["signingKey"],
    };
  },
};

const app = createApplication<RuntimeConfig>({
  configuration: configDefinition,
  providers: [
    defineProvider({
      provide: RUNTIME_CONFIG_TOKEN,
      factory: () => ({
        serviceName: "orders-api",
        signingKey: "runtime-token-populated-after-init",
      }),
    }) as ProviderDefinition,
  ],
});

app.get("/debug/config", (ctx) => {
  return ctx.json({
    redactedSnapshot: app.configuration?.redacted(),
    liveServiceName: app.configuration?.get().serviceName,
  });
});

const addr = await app.listen(0, "127.0.0.1");
const res = await fetch(`http://${addr.host}:${String(addr.port)}/debug/config`);
console.log(res.status, await res.json());
await app.shutdown();
```

### Expected Result

```json
{
  "redactedSnapshot": {
    "serviceName": "orders-api",
    "signingKey": "[REDACTED]"
  },
  "liveServiceName": "orders-api"
}
```

---

## 8. Common Mistakes & Troubleshooting

| Symptom | Likely Cause | Solution |
| :--- | :--- | :--- |
| `ConfigurationValueError` on `input` object | Passed class instance or object containing `__proto__`/getters | Pass plain JSON-like objects constructed with `{ ... }`. |
| Mutating `app.configuration.get()` throws `TypeError` | Snapshots are deeply frozen intentionally | Store mutable runtime state inside providers, not config. |
| Secret field still visible in JSON logs | Missing path in `secretPaths` or wrong nesting depth | Add exact key/index tuple like `["database", "password"]` to `secretPaths`. |

---

## 9. Next Steps

- [Application Lifecycle](./APPLICATION_LIFECYCLE.md) — See when configuration initializes relative to providers and sockets.
- [Database Integration](../database/DATABASE_INTEGRATION.md) — Redact database connection strings safely with `redactDatabaseUrl`.
- [Security Suite](../security/SECURITY.md) — Apply environment-driven CORS, header, and rate-limit rules.
