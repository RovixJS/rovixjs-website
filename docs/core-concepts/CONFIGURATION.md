# RovixJS Configuration Management & Secret Redaction

**Framework:** RovixJS (`@rovixjs/core`)  
**Audience:** All backend developers and security engineers  
**Prerequisites:** JavaScript Objects, Environment Variables  
**Verification:** Verified against `tests/core-configuration.test.ts` (6 tests)  

---

## 1. Overview — Why Immutable Configuration?

In many Node.js applications, configuration values are accessed directly from `process.env` throughout the codebase, leading to:
1. **Silent Fallbacks & Missing Values**: Missing environment variables are discovered late at runtime when an endpoint crashes.
2. **Accidental Mutation**: Code accidentally mutates global config objects, introducing subtle cross-request bugs.
3. **Accidental Credential Leakage**: Printing `process.env` or config objects to logs exposes API keys, database passwords, and JWT secrets to centralized log aggregation systems.

RovixJS resolves these security and stability challenges with **Immutable Configuration Snapshots** (`ConfigurationSnapshot<T>`).

---

## 2. Core Capabilities

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                   CONFIGURATION SNAPSHOT CAPABILITIES                            │
├─────────────────────┬────────────────────────────┬───────────────────────────────┤
│ Deep Immutability   │ Schema Validation          │ Automatic Secret Redaction    │
│ • Object.freeze     │ • Synchronous or async     │ • Explicit secretPaths        │
│ • Throws on mutate  │ • Throws Configuration-    │ • toRedactedJSON() replaces   │
│ • Safe cloning      │   ValidationError on bad   │   sensitive values with       │
│                     │   inputs                   │   "[REDACTED]"                │
└─────────────────────┴────────────────────────────┴───────────────────────────────┘
```

---

## 3. How to Define and Load Configuration

### 3.1. Defining the Configuration Contract

Create `src/config/index.ts`:

```typescript
import { 
  createConfigurationSnapshot, 
  type ConfigurationDefinition, 
  type ConfigurationSnapshot 
} from "@rovixjs/core";

// 1. Declare the strongly-typed configuration interface
export interface AppConfig {
  server: {
    host: string;
    port: number;
    environment: "development" | "production" | "test";
  };
  database: {
    url: string;
    maxConnections: number;
  };
  security: {
    jwtSecret: string;
    rateLimitMax: number;
  };
}

// 2. Define schema parser and sensitive secret paths
export const configDefinition: ConfigurationDefinition<AppConfig> = {
  // Schema validator converts raw environment variables into typed values
  schema: (raw: any) => {
    const port = Number(raw.PORT || 3000);
    if (isNaN(port) || port < 1 || port > 65535) {
      throw new Error(`Invalid port: ${raw.PORT}`);
    }

    if (!raw.DATABASE_URL) {
      throw new Error("DATABASE_URL is required but was not provided");
    }

    return {
      server: {
        host: raw.HOST || "127.0.0.1",
        port,
        environment: (raw.NODE_ENV as any) || "development",
      },
      database: {
        url: raw.DATABASE_URL,
        maxConnections: Number(raw.DB_MAX_CONNECTIONS || 20),
      },
      security: {
        jwtSecret: raw.JWT_SECRET || "insecure-dev-secret-do-not-use-in-prod",
        rateLimitMax: Number(raw.RATE_LIMIT_MAX || 100),
      },
    };
  },

  // Declare paths containing credentials, passwords, or keys
  secretPaths: [
    ["database", "url"],
    ["security", "jwtSecret"],
  ],
};

// 3. Export loader function
export async function loadConfig(): Promise<ConfigurationSnapshot<AppConfig>> {
  return createConfigurationSnapshot(configDefinition, process.env);
}
```

---

## 4. Path-Safe Navigation & Immutability

Once loaded, access nested properties using `config.get(path)`:

```typescript
const config = await loadConfig();

// Retrieve values via typed path arrays
const port = config.get(["server", "port"]); // Type: number
const dbUrl = config.get(["database", "url"]); // Type: string

// Immutability Defense:
const rawConfig = config.snapshot;
// Attempting to mutate throws a runtime TypeError!
// @ts-expect-error
rawConfig.server.port = 8080; // Throws: TypeError: Cannot assign to read-only property 'port'
```

---

## 5. Secret Redaction in Logs

When debugging or writing application telemetry, you can serialize the configuration without risking credential leaks:

```typescript
const config = await loadConfig();

// Safe logging
console.log("Active Application Configuration:");
console.log(JSON.stringify(config.toRedactedJSON(), null, 2));
```

Output:
```json
{
  "server": {
    "host": "127.0.0.1",
    "port": 3000,
    "environment": "production"
  },
  "database": {
    "url": "[REDACTED]",
    "maxConnections": 20
  },
  "security": {
    "jwtSecret": "[REDACTED]",
    "rateLimitMax": 100
  }
}
```

Notice that `database.url` and `security.jwtSecret` were automatically replaced with `"[REDACTED]"`.

---

## 6. Injecting Configuration into Services

To inject configuration into services using constructor DI, register the snapshot as a Value Provider:

```typescript
import { createToken, defineValueProvider } from "@rovixjs/core";
import type { ConfigurationSnapshot } from "@rovixjs/core";
import type { AppConfig } from "./config/index.js";

export const CONFIG_TOKEN = createToken<ConfigurationSnapshot<AppConfig>>("CONFIG");

// In your application bootstrap:
export const configProvider = defineValueProvider(CONFIG_TOKEN, configSnapshot);

// In your service:
export class EmailDeliveryService {
  static readonly inject = [CONFIG_TOKEN] as const;

  constructor(private readonly config: ConfigurationSnapshot<AppConfig>) {}

  async sendMail() {
    const isProd = this.config.get(["server", "environment"]) === "production";
    // ...
  }
}
```

---

## 7. Next Steps

- Explore the [HTTP Engine & Radix Routing](../http-routing/HTTP_AND_ROUTING.md).
- Learn about [Request Body Parsing & Multipart Forms](../http-routing/REQUEST_BODY_PARSING.md).
