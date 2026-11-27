# Core Concepts: Dependency Injection & Feature System

**Framework Package:** `@rovixjs-internal/core` (`packages/core/src/tokens.ts`, `providers.ts`, `features.ts`, `graph.ts`, `errors.ts`)
**Audience:** Backend Developers & Architects
**Level:** Beginner to Intermediate
**Prerequisites:** [Getting Started](../getting-started/QUICKSTART.md)
**Related Guides:** [Application Lifecycle](./APPLICATION_LIFECYCLE.md), [Configuration](./CONFIGURATION.md), [HTTP & Routing](../http-routing/HTTP_AND_ROUTING.md)

---

## 1. Learn: Why Dependency Injection Without Decorators Exists

**RovixJS** solves modularity and testability without decorator magic (`@Injectable`, `@Module`) or runtime reflection (`reflect-metadata`). Instead, dependencies are declared explicitly using typed tokens (`createToken`), provider definitions (`defineProvider`), constructor injection metadata (`static readonly inject`), and encapsulated features (`defineFeature`).

At application startup — never during request handling — RovixJS builds the entire dependency graph, detects cycles, catches singleton-depending-on-request scope bugs, verifies feature export visibility, and compiles all feature routes (`ADR-029`).

Key benefits:

- **Zero compiler transforms or global reflection polyfills**: Classes remain plain ESM TypeScript (`erasableSyntaxOnly` safe).
- **Fail-fast graph compilation**: Missing providers, cycles, and visibility leaks throw structured errors before TCP ports open.
- **True instance isolation**: Each application owns an isolated `ApplicationContainer` (`app.container`), enabling parallel test suites with zero shared globals.

---

## 2. Understand: Parity, Tokens, Scopes & Encapsulation

### Functional & Class Parity

Both styles compile to the exact same internal graph and execute with equal runtime guarantees:

- **Class constructor DI**: Declare `static readonly inject = [TOKEN_A, TOKEN_B] as const;` on a service or controller class, and receive resolved dependencies as constructor arguments.
- **Factory / Functional providers**: Use `defineProvider({ provide, inject, factory })` and read dependencies cleanly inside `defineFeature({ context, routes })`.

### Branded Tokens & Class Tokens (`ProviderToken<T>`)

Every provider is keyed by a `ProviderToken<T>`:

1. **Branded `Token<T>`**: `const CLOCK_TOKEN = createToken<Clock>("Clock")` — unique by symbol/object identity even if two tokens share the same description string. Helpers `isToken()` and `tokenName()` inspect tokens cleanly.
2. **Class constructor**: Any plain class `MailerService` can act directly as its own `ProviderToken<MailerService>`.

### Provider Scopes

| Scope | Lifetime & Container Caching | Can Depend On |
| :--- | :--- | :--- |
| **`"singleton"`** *(default)* | Created once per `app.initialize()`, cached on `ApplicationContainer`, disposed at shutdown | `singleton`, `transient` (never `request`) |
| **`"transient"`** | Created fresh on every `.get(token)` call | `singleton`, `transient`, `request` |
| **`"request"`** | Created once per `RequestScopeContainer` (`container.createRequestScope()`), disposed when request ends | `singleton`, `transient`, `request` |

If a `"singleton"` attempts to inject a `"request"`-scoped provider, RovixJS rejects startup with `ProviderScopeError` (`ROVIX_DI_SCOPE_VIOLATION`).

### Feature Encapsulation Boundaries

Providers declared inside a `defineFeature(...)` module are **private to that feature** unless:

1. Listed in the feature's `exports: [...]` array **and** imported via `dependencies: [peerFeature]` by the consumer feature, **or**
2. The exporting feature sets `global: true`.

---

## 3. Quick Start: Complete Feature + Functional Route Slice

**File:** `src/di-quickstart.ts`

```ts
import {
  createToken,
  defineFeature,
  defineProvider,
  type FeatureHandlerContext,
  type ProviderDefinition,
} from "@rovixjs-internal/core";
import { createApplication, type NodeHttpRequest, type RouteContext } from "@rovixjs-internal/node";

interface Clock {
  nowIso(): string;
}

const CLOCK_TOKEN = createToken<Clock>("Clock");

class GreetingService {
  static readonly inject = [CLOCK_TOKEN] as const;
  private readonly clock: Clock;

  constructor(clock: Clock) {
    this.clock = clock;
  }

  greet(name: string) {
    return { message: `Hello, ${name}!`, at: this.clock.nowIso() };
  }
}

const GREETING_SERVICE_TOKEN = createToken<GreetingService>("GreetingService");

interface GreetingContext {
  readonly greetings: GreetingService;
}

const greetingFeature = defineFeature<GreetingContext>({
  name: "greeting",
  providers: [
    defineProvider({
      provide: CLOCK_TOKEN,
      useValue: { nowIso: () => new Date().toISOString() },
    }) as ProviderDefinition,
    defineProvider({
      provide: GREETING_SERVICE_TOKEN,
      useClass: GreetingService,
      inject: [CLOCK_TOKEN],
    }) as ProviderDefinition,
  ],
  context: (container) => ({
    greetings: container.get(GREETING_SERVICE_TOKEN),
  }),
  routes: {
    prefix: "/api",
    routes: {
      "GET /hello/:name": (
        ctx: FeatureHandlerContext<GreetingContext, RouteContext<NodeHttpRequest>>,
      ) => {
        const name = ctx.getParam("name") ?? "world";
        return ctx.json(ctx.context.greetings.greet(name));
      },
    },
  },
});

const app = createApplication({ features: [greetingFeature], http: { port: 0 } });
await app.initialize();

const response = await app.handle({
  body: (async function* () {})(),
  headers: {},
  method: "GET",
  raw: {} as never,
  signal: new AbortController().signal,
  url: "/api/hello/Rovix",
});

console.log(response.statusCode, response.body);
await app.shutdown();
```

---

## 4. Explore API: Core DI & Feature Primitives

### `createToken` (`@rovixjs-internal/core`)

Creates a unique, branded DI token carrying TypeScript type `T`. Two `createToken("Clock")` calls produce distinct tokens.

```ts
export function createToken<T>(description: string): Token<T>;
```

- **Parameters**: `description` (`string`, must be non-empty; throws `TypeError` otherwise).
- **Returns**: Frozen `Token<T>` object with unique `symbol` identity and readable description.

### `defineProvider` (`@rovixjs-internal/core`)

Unified factory declaring a frozen provider definition (never `defineClassProvider` or separate per-strategy helpers).

```ts
export function defineProvider<T>(options: DefineProviderOptions<T>): ProviderDefinition<T>;
```

Four mutually exclusive strategies:

1. **Value provider**: `{ provide, useValue, final?, initialize?, dispose? }`
2. **Alias provider**: `{ provide, useExisting, final? }`
3. **Factory provider**: `{ provide, factory, inject?, scope?, final?, initialize?, dispose? }`
4. **Class provider**: `{ provide, useClass, inject?, scope?, final?, initialize?, dispose? }`

Defaults: `scope` defaults to `"singleton"`. Lifecycle hooks `initialize(instance)` and `dispose(instance, signal)` run automatically on startup and shutdown. Setting `final: true` prevents test overrides (`ProviderOverrideError`).

> [!NOTE]
> **TypeScript Variance Note**: Because `initialize` and `dispose` accept `instance: T` contravariantly, concrete `ProviderDefinition<MyService>` values do not implicitly widen to `ProviderDefinition<unknown>` when placed in heterogeneous `providers` arrays. Either pass `defineProvider<unknown>({ ... })` or cast concrete definitions with `as ProviderDefinition`.

### `defineFeature` (`@rovixjs-internal/core`)

Defines a cohesive domain module (`name` string — not `id`) with private providers, explicit dependencies, exported tokens, middleware, and routes.

```ts
export function defineFeature<TContext = unknown>(
  definition: FeatureDefinition<TContext>,
): FeatureDefinition<TContext>;
```

- **Key Properties**:
  - `name` (`string`, required non-empty)
  - `dependencies` (`readonly FeatureDefinition[]`): Imported peer features whose `exports` become visible here.
  - `providers` (`readonly (ClassConstructor | ProviderDefinition)[]`)
  - `exports` (`readonly ProviderToken[]`): Subset of this feature's tokens exposed to dependents.
  - `global` (`boolean`): Makes `exports` visible to all features without listing `dependencies`.
  - `context` (`(container: Container) => TContext`): Builds `ctx.context` **once at startup** during `compileFeatureRoutes` using the application `Container`. Resolving `"request"`-scoped tokens inside `feature.context` throws `ProviderScopeError`; resolve `"singleton"`/`"transient"` services here and resolve `"request"`-scoped services per request inside handlers or middleware.
  - `middleware` (`readonly unknown[]`): Middleware prepended to routes inside this feature.
  - `routes`: Object route map (`{ prefix?, controller?, routes: { "GET /path": handler | { handler, middleware } | "actionName" } }`) compiled automatically by `compileFeatureRoutes` at startup. *(Note: callback-form functions on `feature.routes` are skipped by `compileFeatureRoutes`; pass builder callbacks via `createApplication({ routes })` or mount `app.controller(...)` instead.)*
  - `initialize` / `dispose`: Feature-level lifecycle hooks.

> [!WARNING]
> **Functional Feature Routes & Prototype-Wrapped `RouteContext`**: When a feature defines both `context` and functional `routes`, `compileFeatureRoutes` wraps incoming `RouteContext` via `Object.create(base)` to attach `ctx.context`. In JavaScript, methods on `RouteContext` that read or write private ES fields (`ctx.readJson()`, `ctx.query`, `ctx.getQuery()`, `ctx.state`, `ctx.logger`, `ctx.container`) throw a `TypeError` on `Object.create`-wrapped contexts. Inside functional `feature.routes` handlers with `feature.context`, read JSON payloads with `readJsonBody(ctx.request)` (exported from `@rovixjs-internal/node`, `@rovixjs-internal/router`, and `@rovixjs-internal/http`), or use `app.post(...)` / class controllers.

### `compileFeatureRoutes` (`@rovixjs-internal/core`)

Low-level compiler converting `FeatureDefinition[]` into `CompiledFeatureRoute[]` bound to a `Container`. Used internally by `@rovixjs-internal/node`; direct callers can inspect compiled routes in custom runners.

---

## 5. Class and Container Contracts

- **`Container`**: `.get<T>(token)` resolves a provider synchronously (throwing `ProviderMissingError` if unregistered or non-visible across feature boundaries) and `.has(token)` checks existence.
- **`ApplicationContainer`**: Extends `Container` with `.createRequestScope(): RequestScopeContainer`.
- **`RequestScopeContainer`**: Caches `request`-scoped instances for a single HTTP request and disposes them via `.dispose(signal?)` when the request completes.

### Independent Class DI Example

**File:** `src/services/mailer.service.ts`

```ts
import { createToken } from "@rovixjs-internal/core";

export interface MailConfig {
  readonly fromAddress: string;
}

export const MAIL_CONFIG_TOKEN = createToken<MailConfig>("MailConfig");

export class MailerService {
  static readonly inject = [MAIL_CONFIG_TOKEN] as const;
  readonly sent: Array<{ readonly to: string; readonly from: string }> = [];
  private readonly config: MailConfig;

  constructor(config: MailConfig) {
    this.config = config;
  }

  sendWelcome(to: string): void {
    this.sent.push({ from: this.config.fromAddress, to });
  }
}
```

Passing `[defineProvider({ provide: MAIL_CONFIG_TOKEN, useValue: { fromAddress: "noreply@rovixjs.dev" } }), MailerService]` in `providers` allows `container.get(MailerService)` directly — no extra token required unless you want interface abstraction.

---

## 6. Practical Examples

### Example 1: Cross-Feature Exports and Encapsulation

**File:** `src/features/shared-audit.ts`

```ts
import {
  createToken,
  defineFeature,
  defineProvider,
  type ProviderDefinition,
} from "@rovixjs-internal/core";

export const AUDIT_LOG_TOKEN = createToken<string[]>("AuditLog");

export const sharedAuditFeature = defineFeature({
  name: "audit",
  providers: [defineProvider({ provide: AUDIT_LOG_TOKEN, useValue: [] }) as ProviderDefinition],
  exports: [AUDIT_LOG_TOKEN],
});
```

Another feature lists `dependencies: [sharedAuditFeature]` and can resolve `AUDIT_LOG_TOKEN`, while unexported providers remain private (`FeatureVisibilityError` if referenced across boundaries).

### Example 2: Replacing Providers with `overrides` in Tests

Tests can replace or disable features or individual providers using `overrides` on `createApplication` or `createNodeHttpApplication`, unless a provider sets `final: true` (`ProviderOverrideError`):

**File:** `src/features/overrides-demo.ts`

```ts
import { createToken, defineFeature, defineProvider } from "@rovixjs-internal/core";
import { createApplication } from "@rovixjs-internal/node";

const CLOCK_TOKEN = createToken<() => string>("clock");

const clockFeature = defineFeature({
  name: "clock",
  providers: [
    defineProvider<unknown>({
      provide: CLOCK_TOKEN,
      useValue: () => new Date().toISOString(),
    }),
  ],
  exports: [CLOCK_TOKEN],
});

export const testApp = createApplication({
  features: [clockFeature],
  overrides: [
    {
      action: "replace",
      token: CLOCK_TOKEN,
      useValue: () => "2026-01-01T00:00:00.000Z",
    },
  ],
});
```

---

## 7. Practice: Progressive Exercises

### Exercise 1 (Beginner): Per-Request Counter (`"request"` Scope)

- **Objective**: Observe lifetime isolation between `"singleton"` and `"request"` scopes.
- **Requirements**:
  1. Define `REQUEST_ID = createToken<string>("RequestId")` using a factory with `scope: "request"` generating a UUID (`randomUUID()`).
  2. Resolve the token twice inside the **same** `RequestScopeContainer` (confirm identical IDs) and once inside a **second** `RequestScopeContainer` (confirm distinct IDs).
- **Suggested File**: `src/exercises/ex1-request-scope.ts`

### Exercise 2 (Intermediate): Feature Boundary Protection

- **Objective**: Verify RovixJS blocks unexported provider access between features.
- **Requirements**:
  1. Create a `billingFeature` registering `INTERNAL_KEY` **with** `exports: [INTERNAL_KEY]`.
  2. Create a `reportingFeature` with `dependencies: [billingFeature]` consuming `INTERNAL_KEY`.
  3. Boot Core `createApplication`, confirm startup succeeds, then test removing `INTERNAL_KEY` from `exports` locally to observe `ApplicationInitializationError` caused by `FeatureVisibilityError`.
- **Suggested File**: `src/exercises/ex2-visibility.ts`

<details>
<summary>Solutions for Exercises 1 and 2</summary>

**File:** `src/exercises/ex1-request-scope.ts`

```ts
import { randomUUID } from "node:crypto";
import {
  createApplication,
  createToken,
  defineProvider,
  type ProviderDefinition,
} from "@rovixjs-internal/core";

const REQUEST_ID = createToken<string>("RequestId");

const app = createApplication({
  configuration: { input: {}, validate: (v) => v },
  providers: [
    defineProvider({
      provide: REQUEST_ID,
      scope: "request",
      factory: () => randomUUID(),
    }) as ProviderDefinition,
  ],
});

await app.initialize();
const scopeA = app.container!.createRequestScope();
const scopeB = app.container!.createRequestScope();

console.log("Same scope matches:", scopeA.get(REQUEST_ID) === scopeA.get(REQUEST_ID));
console.log("Different scopes differ:", scopeA.get(REQUEST_ID) !== scopeB.get(REQUEST_ID));

await scopeA.dispose();
await scopeB.dispose();
await app.shutdown();
```

**File:** `src/exercises/ex2-visibility.ts`

```ts
import {
  createApplication,
  createToken,
  defineFeature,
  defineProvider,
  type ProviderDefinition,
} from "@rovixjs-internal/core";

const INTERNAL_KEY = createToken<string>("InternalKey");
const REPORT = createToken<string>("Report");

const billingFeature = defineFeature({
  name: "billing",
  providers: [defineProvider({ provide: INTERNAL_KEY, useValue: "v1" }) as ProviderDefinition],
  exports: [INTERNAL_KEY],
});

const reportingFeature = defineFeature({
  name: "reporting",
  dependencies: [billingFeature],
  providers: [
    defineProvider({
      provide: REPORT,
      inject: [INTERNAL_KEY],
      factory: (key) => `report-${String(key)}`,
    }) as ProviderDefinition,
  ],
});

const app = createApplication({
  configuration: { input: {}, validate: (v) => v },
  features: [billingFeature, reportingFeature],
});

await app.initialize();
console.log("Compiled cleanly; features encapsulated.");
await app.shutdown();
```

</details>

---

## 8. Build: Notification and Billing Feature Suite Mini-Project

### Objective

Combine an exported `NotificationService` feature with a consuming `billingFeature` using class constructor DI (`static readonly inject`) and functional feature route context (`readJsonBody(ctx.request)`).

### Directory Structure

```text
di-suite/
└── src/
    ├── notifications.feature.ts
    ├── billing.feature.ts
    └── main.ts
```

### Complete Source Files

**File:** `src/notifications.feature.ts`

```ts
import {
  createToken,
  defineFeature,
  defineProvider,
  type ProviderDefinition,
} from "@rovixjs-internal/core";

export interface DeliveryRecord {
  readonly recipient: string;
  readonly message: string;
}

export class NotificationService {
  readonly sent: DeliveryRecord[] = [];

  notify(recipient: string, message: string): DeliveryRecord {
    const entry = { recipient, message };
    this.sent.push(entry);
    return entry;
  }
}

export const NOTIFICATION_TOKEN = createToken<NotificationService>("NotificationService");

export const notificationsFeature = defineFeature({
  name: "notifications",
  providers: [
    defineProvider({
      provide: NOTIFICATION_TOKEN,
      useClass: NotificationService,
    }) as ProviderDefinition,
  ],
  exports: [NOTIFICATION_TOKEN],
});
```

**File:** `src/billing.feature.ts`

```ts
import {
  createToken,
  defineFeature,
  defineProvider,
  type FeatureHandlerContext,
  type ProviderDefinition,
} from "@rovixjs-internal/core";
import { readJsonBody, type NodeHttpRequest, type RouteContext } from "@rovixjs-internal/node";
import {
  NOTIFICATION_TOKEN,
  NotificationService,
  notificationsFeature,
} from "./notifications.feature.js";

export class BillingService {
  static readonly inject = [NOTIFICATION_TOKEN] as const;
  private readonly notifications: NotificationService;

  constructor(notifications: NotificationService) {
    this.notifications = notifications;
  }

  charge(customerEmail: string, amountCents: number) {
    const receipt = this.notifications.notify(
      customerEmail,
      `Charged $${(amountCents / 100).toFixed(2)}`,
    );
    return { paid: true, amountCents, receipt };
  }
}

export const BILLING_SERVICE_TOKEN = createToken<BillingService>("BillingService");

interface BillingContext {
  readonly billing: BillingService;
}

export const billingFeature = defineFeature<BillingContext>({
  name: "billing",
  dependencies: [notificationsFeature],
  providers: [
    defineProvider({
      provide: BILLING_SERVICE_TOKEN,
      useClass: BillingService,
      inject: [NOTIFICATION_TOKEN],
    }) as ProviderDefinition,
  ],
  context: (container) => ({
    billing: container.get(BILLING_SERVICE_TOKEN),
  }),
  routes: {
    prefix: "/billing",
    routes: {
      "POST /charge": async (
        ctx: FeatureHandlerContext<BillingContext, RouteContext<NodeHttpRequest>>,
      ) => {
        const body = await readJsonBody<{ email?: string; amountCents?: number }>(ctx.request);
        const result = ctx.context.billing.charge(
          body?.email ?? "unknown@example.com",
          body?.amountCents ?? 0,
        );
        return ctx.json(result, 201);
      },
    },
  },
});
```

**File:** `src/main.ts`

```ts
import { createApplication } from "@rovixjs-internal/node";
import { billingFeature } from "./billing.feature.js";
import { NOTIFICATION_TOKEN, notificationsFeature } from "./notifications.feature.js";

const app = createApplication({
  bodyParser: true,
  features: [notificationsFeature, billingFeature],
});

const address = await app.listen(0, "127.0.0.1");
const baseUrl = `http://${address.host}:${String(address.port)}`;

const res = await fetch(`${baseUrl}/billing/charge`, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ email: "alex@example.com", amountCents: 2500 }),
});

console.log("HTTP response:", res.status, await res.json());
console.log("Stored notifications:", app.container?.get(NOTIFICATION_TOKEN).sent.length);

await app.shutdown();
```

---

## 9. Real Core DI & Feature Error Reference

Every error class below is exported directly from `@rovixjs-internal/core`:

| Error Class | Code | Trigger | Remediation |
| :--- | :--- | :--- | :--- |
| `ProviderCycleError` | `ROVIX_CORE_PROVIDER_CYCLE` | Circular token dependency graph detected at startup. | Extract shared collaborator into a third provider. |
| `ProviderScopeError` | `ROVIX_DI_SCOPE_VIOLATION` | Singleton (or `feature.context`) depends on a `"request"`-scoped provider. | Change dependent to `"request"` scope or resolve per request. |
| `ProviderMissingError` | `ROVIX_CORE_PROVIDER_MISSING` | Required dependency token is not registered or visible. | Register provider or export + declare `dependencies`. |
| `ProviderDuplicateError` | `ROVIX_CORE_PROVIDER_DUPLICATE` | Same token registered multiple times incompatibly. | Use distinct tokens or `overrides`. |
| `ProviderMetadataError` | `ROVIX_DI_METADATA_MISSING` | Class with constructor params lacks `static readonly inject` / `inject: [...]`. | Add `static readonly inject = [...] as const`. |
| `ProviderOverrideError` | `ROVIX_DI_OVERRIDE_FORBIDDEN` | Attempted to override a provider marked `final: true`. | Remove `final: true` or test through public ports. |
| `FeatureVisibilityError` | `ROVIX_FEATURE_VISIBILITY_ERROR` | Feature consumes unexported/unimported provider from another feature. | Add token to owner's `exports` and consumer's `dependencies`. |
| `FeatureCycleError` | `ROVIX_FEATURE_CYCLE` | Circular `dependencies` chain between features. | Break cycle with a shared domain feature. |

---

## 10. Next Steps

- [Application Lifecycle](./APPLICATION_LIFECYCLE.md) — Learn how Core and Node HTTP states interact during startup and shutdown.
- [HTTP & Routing](../http-routing/HTTP_AND_ROUTING.md) — Wire class controllers (`defineController`) and radix routes cleanly.
- [Testing Guide](../operations/TESTING.md) — Replace real services with test doubles via `overrides`.
