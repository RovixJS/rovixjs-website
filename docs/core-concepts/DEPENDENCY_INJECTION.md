# RovixJS Core Concepts: Dependency Injection

**Framework:** RovixJS (`@rovixjs/core`)  
**Audience:** Backend engineers, software architects, and TypeScript developers  
**Prerequisites:** Familiarity with TypeScript classes, interfaces, and Object-Oriented Programming (OOP)  
**Verification:** Verified against runtime test fixture (`project:core-concepts-providers`, 6/6 assertions) and `tests/core-features-di.test.ts` (35 tests)  

---

## 1. Overview — What is Zero-Decorator Dependency Injection?

**Dependency Injection (DI)** is a software engineering design pattern where a component receives its dependencies from an external assembler (the DI container) rather than instantiating them directly. This decouples business logic from persistence or infrastructure concerns, drastically improving testability and code reuse.

Unlike traditional Node.js enterprise frameworks that require experimental TypeScript decorators (`@Injectable()`, `@Inject()`) and runtime metadata reflection (`reflect-metadata`), RovixJS implements **Zero-Decorator Constructor Dependency Injection**:

```typescript
import { createToken } from "@rovixjs/core";

// 1. Define a branded compile-time token
export interface IEmailService {
  sendWelcomeEmail(to: string): Promise<void>;
}
export const EMAIL_SERVICE_TOKEN = createToken<IEmailService>("EMAIL_SERVICE");

// 2. Class declares dependencies via static constructor metadata
export class UserService {
  static readonly inject = [EMAIL_SERVICE_TOKEN] as const;

  constructor(private readonly emailService: IEmailService) {}

  async registerUser(email: string) {
    await this.emailService.sendWelcomeEmail(email);
  }
}
```

---

## 2. Why Zero-Decorator DI? The Architectural Rationale

| Dimension | Legacy Reflection Frameworks (e.g. NestJS) | RovixJS Zero-Decorator Architecture |
|---|---|---|
| **TypeScript Compiler Flags** | Requires `experimentalDecorators: true` and `emitDecoratorMetadata: true`. | Uses standard TypeScript settings (`experimentalDecorators: false`). |
| **Runtime Dependency** | Depends on `reflect-metadata` shim mutating global prototypes. | **Zero external dependencies** (0 bytes reflection runtime). |
| **Cold-Start Performance** | Significant evaluation delay parsing class metadata at boot. | **Sub-microsecond resolution** (< 1.0 µs precompiled graph). |
| **TC39 Standards Alignment** | Diverges from official TC39 Stage 3 Decorator standards. | 100% compliant with standard JavaScript and modern ECMAScript. |
| **Interface Injection** | Cannot inject pure TypeScript interfaces directly (requires abstract class workaround). | **Branded Tokens (`createToken<T>`)** natively support interface contracts. |
| **Compile-Time Type Safety** | Runtime string/symbol lookups prone to typos and silent `undefined` injections. | Strict compile-time type verification between token and constructor parameter. |

---

## 3. How It Works Internally — The Provider Graph

```mermaid
flowchart TD
    subgraph ContainerCompile[Container Graph Compilation]
        P1[Provider Definitions] --> GBuilder[ProviderGraphBuilder]
        GBuilder --> CycleCheck{Cycle Detection}
        CycleCheck -->|Cycle Found| ErrCycle[Throw DI_CIRCULAR_DEPENDENCY]
        CycleCheck -->|Valid DAG| ScopeCheck{Scope Verification}
        ScopeCheck -->|Singleton -> Request Scope| ErrScope[Throw DI_SCOPE_VIOLATION]
        ScopeCheck -->|Valid Scopes| CompiledG[CompiledProviderGraph]
    end

    subgraph RuntimeResolve[Runtime Resolution]
        Req([Resolve Token]) --> CompiledG
        CompiledG --> ScopeType{Scope Strategy}
        ScopeType -->|Singleton| Cache[(Singleton Instance Cache)]
        ScopeType -->|Transient| Fresh[Instantiate New Instance]
        ScopeType -->|Request| ReqScope[(Request Container Scope)]
    end
```

1. **Topological Graph Sorting**: At application initialization (`app.initialize()`), RovixJS compiles all registered providers into a Directed Acyclic Graph (DAG).
2. **Deterministic Cycle Detection**: If Provider A depends on Provider B, and Provider B depends on Provider A, the container halts immediately at startup, printing the exact dependency cycle path.
3. **Strict Scope Validation**: The graph compiler verifies that a longer-lived provider (such as a `singleton`) never injects a shorter-lived provider (such as a `request`-scoped provider), preventing critical memory leaks.

---

## 4. Branded Injection Tokens (`createToken<T>`)

TypeScript interfaces are completely erased during compilation to JavaScript. To inject interface-based abstractions, RovixJS uses **Branded Tokens**:

```typescript
import { createToken, type Token } from "@rovixjs/core";

export interface DatabaseConnection {
  query(sql: string): Promise<any>;
}

// createToken<T> binds the compile-time type T to a unique runtime Symbol
export const DB_CONNECTION_TOKEN: Token<DatabaseConnection> = 
  createToken<DatabaseConnection>("DATABASE_CONNECTION");
```

### Key Guarantees:
- **Symbol Uniqueness**: Even if two tokens share the description `"DATABASE_CONNECTION"`, each call to `createToken` returns a unique symbol brand, preventing collisions between libraries.
- **Type Checking**: When used in `defineProvider` or `static readonly inject`, the compiler ensures that the assigned implementation matches `DatabaseConnection`.

---

## 5. Provider Types & Registration

RovixJS supports four distinct provider strategies:

### 5.1. Class Providers (`defineClassProvider`)
Instantiates a class via its constructor:

```typescript
import { defineClassProvider } from "@rovixjs/core";
import { USER_SERVICE_TOKEN, DB_CONNECTION_TOKEN } from "./tokens.js";

export class UserService {
  // Ordered tuple matching constructor parameters
  static readonly inject = [DB_CONNECTION_TOKEN] as const;

  constructor(private readonly db: DatabaseConnection) {}
}

export const userServiceProvider = defineClassProvider(
  USER_SERVICE_TOKEN,
  UserService,
  { scope: "singleton" }
);
```

> [!TIP]
> If you are integrating third-party classes whose source code you cannot modify to add `static readonly inject`, you can provide dependencies explicitly via the `inject` option:
> ```typescript
> defineClassProvider(USER_SERVICE_TOKEN, ThirdPartyService, {
>   inject: [DB_CONNECTION_TOKEN],
>   scope: "singleton",
> });
> ```

### 5.2. Value Providers (`defineValueProvider`)
Registers static constants, configuration objects, or external clients:

```typescript
import { defineValueProvider } from "@rovixjs/core";
import { API_KEY_TOKEN } from "./tokens.js";

export const apiKeyProvider = defineValueProvider(
  API_KEY_TOKEN,
  process.env.API_KEY || "development-secret-key"
);
```

### 5.3. Factory Providers (`defineFactoryProvider`)
Asynchronously or dynamically constructs an instance using injected dependencies:

```typescript
import { defineFactoryProvider } from "@rovixjs/core";
import { CLIENT_TOKEN, CONFIG_TOKEN } from "./tokens.js";

export const clientProvider = defineFactoryProvider(
  CLIENT_TOKEN,
  async (config) => {
    const client = new ExternalServiceClient({ apiKey: config.apiKey });
    await client.connect();
    return client;
  },
  {
    inject: [CONFIG_TOKEN],
    scope: "singleton",
    dispose: async (client) => {
      await client.disconnect();
    },
  }
);
```

### 5.4. Alias Providers (`defineAliasProvider`)
Maps an existing token to an alternative token without re-instantiation:

```typescript
import { defineAliasProvider } from "@rovixjs/core";
import { PRIMARY_DB_TOKEN, READ_REPLICA_TOKEN } from "./tokens.js";

// Queries for READ_REPLICA_TOKEN will resolve the instance at PRIMARY_DB_TOKEN
export const replicaAliasProvider = defineAliasProvider(
  READ_REPLICA_TOKEN,
  PRIMARY_DB_TOKEN
);
```

---

## 6. Provider Scopes Explained

RovixJS provides three lifecycle scopes:

| Scope | Lifetime | Memory Overhead | Typical Use Cases |
|---|---|---|---|
| `"singleton"` *(Default)* | Created once during application boot; shared across all requests. | Lowest (single instance retained). | Database connection pools, HTTP clients, stateless services, logger instances. |
| `"transient"` | Created fresh each time the token is resolved by the container. | Moderate (garbage collected when consumer is released). | Stateful utility helpers, crypto nonce generators, request builders. |
| `"request"` | Created once per incoming HTTP request; destroyed when response finishes. | Scoped to active HTTP request socket. | Current authenticated user context, request correlation IDs, transaction sessions. |

### The Scope Violation Rule:
```
❌ Singleton Provider  ──(INJECTS)──>  Request-Scoped Provider  ===> THROW DI_SCOPE_VIOLATION!
```
A singleton service cannot inject a request-scoped dependency because doing so would capture the first request's data permanently, leaking state across subsequent requests.

---

## 7. Lifecycle Hooks: `initialize` and `dispose`

Providers can participate directly in application startup and shutdown by declaring lifecycle hooks:

```typescript
export const databaseProvider = defineFactoryProvider(
  DB_TOKEN,
  async () => new DatabasePool(),
  {
    // Executed during app.initialize()
    initialize: async (pool) => {
      await pool.connect();
      console.log("Database pool connected.");
    },
    // Executed during app.shutdown() in reverse registration order
    dispose: async (pool) => {
      await pool.close();
      console.log("Database pool cleanly drained.");
    },
  }
);
```

---

## 8. Modular Feature Encapsulation

Providers are packaged inside features using `defineFeature`. By default, **providers are private to the declaring feature**:

```typescript
import { defineFeature, defineClassProvider } from "@rovixjs/core";
import { REPOSITORY_TOKEN, SERVICE_TOKEN } from "./tokens.js";

export const ordersFeature = defineFeature({
  id: "orders",
  providers: [
    defineClassProvider(REPOSITORY_TOKEN, OrderRepository),
    defineClassProvider(SERVICE_TOKEN, OrderService),
  ],
  // Only SERVICE_TOKEN is accessible to other features!
  // REPOSITORY_TOKEN is completely hidden from external features.
  exports: [SERVICE_TOKEN],
});
```

---

## 9. Testing & Overrides

For unit and integration testing, you can override any provider in the container:

```typescript
import { createApplication } from "@rovixjs/node";
import { USER_REPOSITORY_TOKEN } from "./tokens.js";

const mockRepository = {
  findById: async (id: string) => ({ id, name: "Test User", email: "test@example.com" }),
};

const app = createApplication({
  features: [usersFeature],
  overrides: [
    { token: USER_REPOSITORY_TOKEN, useValue: mockRepository },
  ],
});
```

> [!NOTE]
> Providers marked with `final: true` cannot be overridden. Attempting to override a final provider throws `OVERRIDE_FINAL_ERROR` at startup.

---

## 10. Common Mistakes & Troubleshooting

### 1. `DI_CIRCULAR_DEPENDENCY`
- **Error:** `RovixError [DI_CIRCULAR_DEPENDENCY]: Circular dependency detected: [TOKEN_A -> TOKEN_B -> TOKEN_A]`.
- **Cause:** Service A injects Service B, and Service B injects Service A.
- **Solution:** Refactor shared logic into a separate Service C, or use an event-driven pattern.

### 2. `DI_SCOPE_VIOLATION`
- **Error:** `RovixError [DI_SCOPE_VIOLATION]: Cannot inject request-scoped token into singleton provider`.
- **Cause:** A singleton service attempted to inject a request-scoped provider.
- **Solution:** Pass the request-scoped context as a method argument rather than a constructor dependency.

### 3. Missing Export in Feature
- **Error:** `RovixError [TOKEN_NOT_FOUND]: Token USER_SERVICE_TOKEN is not exported by feature 'users'`.
- **Cause:** Feature B depends on Feature A, but Feature A forgot to add the token to its `exports: [...]` array.
- **Solution:** Add the required token to the declaring feature's `exports` array.

---

## 11. Next Steps

- Learn how providers integrate into the [Application Lifecycle & State Engine](./APPLICATION_LIFECYCLE.md).
- See practical usage in the [Complete Users CRUD Master Tutorial](../tutorials/CRUD_TUTORIAL.md).
