# Configuration Management

**Framework Package:** `@rovixjs/core` (`packages/core/src/configuration.ts`)  
**Audience:** Backend Developers  
**Level:** Beginner  
**Prerequisites:** [Getting Started](../getting-started/QUICKSTART.md)  
**Related Guides:** [Application Lifecycle](./APPLICATION_LIFECYCLE.md), [Core Concepts](./DEPENDENCY_INJECTION.md), [Production Deployment](../operations/DEPLOYMENT.md)

---

## 1. What Is This & Why Does It Exist?

Reading raw `process.env["PORT"]` strings scattered across route handlers causes silent type bugs, missing-variable crashes late in production, and accidental secret leaks in error logs.

`@rovixjs/core` validates application configuration **once during initialization** and freezes the result inside an immutable `ConfigurationSnapshot<T>` with built-in secret path redaction.

---

## 2. Actual API Contract (`packages/core/src/configuration.ts`)

| Exported Symbol | Signature | Behavior |
| :--- | :--- | :--- |
| `ConfigurationDefinition<T>` | `{ defaults?: unknown; input?: unknown; secretPaths?: readonly ConfigurationPath[]; validate: (input: unknown) => Promise<T> \| T }` | Merges `defaults` and `input`, runs `validate(merged)`, deep-freezes result, and tracks `secretPaths`. |
| `createConfigurationSnapshot<T>(definition)` | `(definition: ConfigurationDefinition<T>) => Promise<ConfigurationSnapshot<T>>` | **Single-argument** async factory returning an immutable `ConfigurationSnapshot<T>`. |
| `snapshot.get()` | `() => DeepReadonly<T>` | **Zero-argument** accessor returning the deeply frozen configuration object. |
| `snapshot.redacted()` | `() => unknown` | Returns a sanitized copy with configured `secretPaths` replaced by `"[REDACTED]"`. |
| `snapshot.toJSON()` | `() => unknown` | Automatically delegates to `snapshot.redacted()`, making `JSON.stringify(snapshot)` safe by default. |

> [!WARNING]
> **Verified Contract Corrections**:
> - `createConfigurationSnapshot` takes **one** argument `{ defaults?, input?, secretPaths?, validate }` (never two arguments and never a `schema` key).
> - Read values via `snapshot.get().server.port` (zero args on `.get()`), **not** `snapshot.get(["server", "port"])`.
> - Redact via `snapshot.redacted()` or `JSON.stringify(snapshot)` (there is **no** `.toRedactedJSON()` method).

---

## 3. Complete Configuration Example

```typescript
import {
  createConfigurationSnapshot,
  createToken,
  defineProvider,
  ConfigurationValidationError,
  type ConfigurationSnapshot,
} from "@rovixjs/core";
import { createNodeHttpApplication } from "@rovixjs/node";

export interface AppConfig {
  readonly server: {
    readonly port: number;
    readonly host: string;
    readonly environment: "development" | "production" | "test";
  };
  readonly database: {
    readonly url: string;
  };
}

export const CONFIG_TOKEN = createToken<ConfigurationSnapshot<AppConfig>>("app.config");

const configDefinition = {
  defaults: {
    HOST: "127.0.0.1",
    PORT: "3000",
    NODE_ENV: "development",
  },
  input: process.env,
  secretPaths: [["database", "url"]] as const,
  validate: (rawInput: unknown): AppConfig => {
    const raw = rawInput as Record<string, string | undefined>;
    const port = Number(raw["PORT"]);
    if (!Number.isInteger(port) || port < 0 || port > 65535) {
      throw new Error("PORT must be an integer between 0 and 65535");
    }
    const dbUrl = raw["DATABASE_URL"];
    if (typeof dbUrl !== "string" || dbUrl.length === 0) {
      throw new Error("DATABASE_URL is required");
    }
    const env = raw["NODE_ENV"] === "production" ? "production" : "development";
    return {
      server: {
        port,
        host: String(raw["HOST"] ?? "127.0.0.1"),
        environment: env,
      },
      database: { url: dbUrl },
    };
  },
};

// 1. Standalone snapshot usage
const snapshot = await createConfigurationSnapshot(configDefinition);
const cfg = snapshot.get(); // DeepReadonly<AppConfig>
console.log("Server port:", cfg.server.port);
console.log("Safe redacted log:", JSON.stringify(snapshot.redacted()));
// => { "server": { "port": 3000, ... }, "database": { "url": "[REDACTED]" } }

// 2. Application integration (Core calls createConfigurationSnapshot automatically)
export const app = createNodeHttpApplication({
  configuration: configDefinition,
  providers: [
    defineProvider<unknown>({
      provide: CONFIG_TOKEN,
      useValue: snapshot,
    }),
  ],
  routes: (r) => {
    r.get("/info", (ctx) => {
      const current = app.configuration?.get() ?? cfg;
      return ctx.json({ environment: current.server.environment });
    });
  },
});
```

---

## 4. Error Diagnostics & Validation Guarantees

- **Validation Failures**: If `validate()` throws or returns an invalid/cyclic/function/symbol value (`ConfigurationValueError`, code `ROVIX_CORE_CONFIGURATION_VALUE_INVALID`), Core converts validation failures into `ConfigurationValidationError` (`ROVIX_CORE_CONFIGURATION_INVALID`) and aborts startup before listening.
- **Immutability**: `snapshot.get()` is recursively frozen in strict mode; attempting `(snapshot.get() as { server: { port: number } }).server.port = 8080` throws a runtime `TypeError`.

---

## 5. Next Steps

- [Application Lifecycle](./APPLICATION_LIFECYCLE.md) — See when configuration initializes during startup.
- [Core Concepts (DI & Features)](./DEPENDENCY_INJECTION.md) — Inject configuration into services via `defineProvider`.
