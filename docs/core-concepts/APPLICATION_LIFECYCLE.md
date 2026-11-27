# Application Lifecycle & Node HTTP Server Lifecycle

**Framework Packages:** `@rovixjs-internal/core` (`packages/core/src/lifecycle.ts`, `application.ts`), `@rovixjs-internal/http`, `@rovixjs-internal/node`
**Audience:** Backend Developers, SREs, Platform Engineers
**Level:** Beginner to Intermediate
**Prerequisites:** [Getting Started](../getting-started/QUICKSTART.md)
**Related Guides:** [Configuration](./CONFIGURATION.md), [Core Concepts (DI & Features)](./DEPENDENCY_INJECTION.md), [Production Deployment](../operations/DEPLOYMENT.md)

---

## 1. Learn: Why RovixJS Separates Core and HTTP Lifecycles

Production services must start deterministically, validate configuration and dependencies before serving traffic, roll back partial startup if initialization fails, and drain active HTTP responses cleanly on shutdown.

RovixJS achieves this through `ADR-023` and `ADR-027` by **decoupling Core application orchestration from HTTP transport**:

- **Core Lifecycle (`@rovixjs-internal/core`)** manages configuration validation, DI initialization, provider hooks, registered resources, startup rollback, and reverse-order disposal — **without importing `node:http`**. Use Core directly for headless workers or CLI runners.
- **Node HTTP Server Lifecycle (`@rovixjs-internal/node` & `@rovixjs-internal/http`)** manages TCP socket creation, binding, listening, error containment, and socket connection draining on its own `HttpServerState` machine.

> [!IMPORTANT]
> **Critical State Facts**:
> 1. Core `ApplicationState` has **6 states**: `"created"`, `"initializing"`, `"ready"`, `"shuttingDown"`, `"stopped"`, `"failed"`.
> 2. Node HTTP `HttpServerState` has **6 separate states**: `"idle"`, `"starting"`, `"listening"`, `"closing"`, `"closed"`, `"failed"`.
> 3. Neither Core nor Node uses `"running"`, `"uninitialized"`, or `app.start()`.

---

## 2. Understand: State Machines & Transactional Rollback

### Core `ApplicationState` Machine

```text
   created ──► initializing ──► ready ──► shuttingDown ──► stopped
                    │                         ▲   │
                    ▼                         │   ▼
                  failed ─────────────────────┘ failed
```

| Current State | Allowed Next States | Meaning & Trigger |
| :--- | :--- | :--- |
| **`created`** | `initializing`, `shuttingDown` | Instance constructed; zero sockets open; can shut down cleanly even before starting. |
| **`initializing`** | `ready`, `failed` | Config validating, DI graph instantiating, custom `initialize()` hooks & resources registering. Concurrent `initialize()` calls coalesce. |
| **`ready`** | `shuttingDown`, `failed` | Providers and registered resources initialized cleanly (`"ready"` is Core's operational state). |
| **`shuttingDown`** | `stopped`, `failed` | Core disposes owned resources in **reverse registration order (LIFO)** bounded by `shutdownTimeoutMs` (default `10_000` ms). |
| **`failed`** | `shuttingDown` | Startup failed (rollback attempted) or shutdown errored (`app.failure` holds root diagnostic error). `shutdown()` cleans up remaining resources. |
| **`stopped`** | *(Terminal — none)* | Cleanup completed; calling `initialize()` again throws `LifecycleStateError` (`ROVIX_CORE_INVALID_LIFECYCLE_STATE`). |

### Node `HttpServerState` Machine

```text
     idle ──► starting ──► listening ──► closing ──► closed
                  │                         │
                  ▼                         ▼
                failed ─────────────────► closing / failed
```

### How `createNodeHttpApplication` Bridges Both Lifecycles

1. **Construction (`"created"` / `"idle"`)**: Zero side effects; no TCP port opened (`app.address === undefined`).
2. **Initialization (`app.listen(port, host)` or `app.initialize()`)**:
   - Builds the Core container and instantiates singleton providers & features (e.g., database pools).
   - Compiles method-specific radix routes and binds DI controllers.
   - Executes custom `options.initialize(context)`.
   - Registers `"http:node-server"` in Core `ResourceManager` **after** earlier resources so HTTP stops **first** during reverse shutdown.
   - Binds the TCP socket (`server.state` → `"listening"`, defaulting to `127.0.0.1:3000` unless `http: { port: 0 }` is configured—pass `port: 0` in tests that also exercise `app.handle(req)` to avoid `EADDRINUSE`) and only then transitions Core `app.state` → `"ready"`. Use Core `createApplication()` / `createRouter()` directly when you want zero TCP sockets.
3. **Graceful Shutdown (`app.shutdown()` or `app.close(signal)`)**:
   - Stops accepting new connections first, drains in-flight responses, and enforces `shutdownTimeoutMs` (`AbortSignal` calls `closeAllConnections()` on expiry).
   - Disposes database pools, telemetry, and loggers in reverse order, ending in `app.state === "stopped"` and `server.state === "closed"`.

---

## 3. Quick Start: Headless Core Worker Lifecycle

**File:** `src/lifecycle-quickstart.ts`

```ts
import { createApplication } from "@rovixjs-internal/core";

const events: string[] = [];

const app = createApplication({
  configuration: {
    input: { workerName: "email-dispatcher" },
    validate: (raw) => raw as { readonly workerName: string },
  },
  initialize(context) {
    events.push(`init:${context.configuration.get().workerName}`);
    context.registerResource({
      name: "queue-channel",
      dispose() {
        events.push("dispose:queue-channel");
      },
    });
  },
});

console.log("Initial state:", app.state); // "created"
await app.initialize();
console.log("Running state:", app.state); // "ready"
await app.shutdown();
console.log("Final state:", app.state); // "stopped"
console.log("Events:", events);
```

Expected output:

```text
Initial state: created
Running state: ready
Final state: stopped
Events: [ 'init:email-dispatcher', 'dispose:queue-channel' ]
```

---

## 4. Explore API: Lifecycle Functions & Application Contracts

### `createApplication` (`@rovixjs-internal/core`)

```ts
export function createApplication<T>(options: ApplicationOptions<T>): CoreApplication<T>;
```

- **`configuration`** (`ConfigurationDefinition<T>`, **required**): Validated before providers start.
- **`features`**, **`providers`**, **`overrides`**: Feature modules, top-level providers, and test replacements.
- **`initialize`** (`(context: ApplicationInitializationContext<T>) => Promise<void> | void`): Startup hook receiving `configuration`, `ApplicationContainer`, `registerResource`, and compiled `routes`.
- **`logger`** (`CoreLogger`, optional): Core diagnostic logger.
- **`rollbackTimeoutMs`** (`number`, default: `10_000`) & **`shutdownTimeoutMs`** (`number`, default: `10_000`): Must be finite non-negative numbers (`RangeError` otherwise).

### `isLifecycleTransitionAllowed` (`@rovixjs-internal/core`)

**File:** `src/check-transitions.ts`

```ts
import { isLifecycleTransitionAllowed } from "@rovixjs-internal/core";

console.log(isLifecycleTransitionAllowed("created", "initializing")); // true
console.log(isLifecycleTransitionAllowed("ready", "shuttingDown")); // true
console.log(isLifecycleTransitionAllowed("stopped", "initializing")); // false
```

### Properties & Methods on `CoreApplication<T>`

- `app.state`: `"created" | "initializing" | "ready" | "shuttingDown" | "stopped" | "failed"`.
- `app.configuration`: `ConfigurationSnapshot<T> | undefined`.
- `app.container`: `ApplicationContainer | undefined`.
- `app.routes`: `readonly CompiledFeatureRoute[]`.
- `app.failure`: `ApplicationInitializationError | ApplicationShutdownError | undefined`.
- `app.initialize(): Promise<void>`: Transitions `"created" -> "initializing" -> "ready"` (or rolls back into `"failed"`). Note: Internal `ResourceManager` enforces valid resource names (`1–128` chars, no ASCII control characters) and aborts cleanup with `AbortSignal` on timeout.
- `app.shutdown(): Promise<void>` (and `app.close(signal?)` on `NodeHttpApplication`): Coalesces concurrent shutdown callers, disposes in LIFO order, resolves cleanly if already `"stopped"`.

---

## 5. Practical Examples

### Example 1: Automatic Startup Rollback Proof

**File:** `src/rollback-demo.ts`

```ts
import { ApplicationInitializationError, createApplication } from "@rovixjs-internal/core";

const log: string[] = [];

const app = createApplication({
  configuration: { input: {}, validate: (v) => v },
  initialize(context) {
    context.registerResource({
      name: "primary-cache",
      dispose() {
        log.push("rolled-back:primary-cache");
      },
    });
    log.push("registered:primary-cache");
    throw new Error("Upstream license check failed");
  },
});

try {
  await app.initialize();
} catch (error) {
  console.log("Is init error:", error instanceof ApplicationInitializationError);
  console.log("App state:", app.state); // "failed"
  console.log("Rollback log:", log);
}
```

### Example 2: Explicit Signal Shutdown & Readiness Probe

**File:** `src/signal-shutdown.ts`

```ts
import { createApplication } from "@rovixjs-internal/node";

const app = createApplication({ shutdownTimeoutMs: 5_000 });

app.get("/health/live", (ctx) => ctx.json({ status: "ok" }));

app.get("/health/ready", (ctx) => {
  const ready = app.state === "ready" && app.server.state === "listening";
  return ctx.json({ ready, coreState: app.state, httpState: app.server.state }, ready ? 200 : 503);
});

const addr = await app.listen(0, "127.0.0.1");
console.log(`Listening on http://${addr.host}:${String(addr.port)} (${app.state})`);

const handleSignal = (): void => {
  void app.shutdown().then(() => {
    console.log("Shutdown complete:", app.state);
  });
};

process.once("SIGINT", handleSignal);
process.once("SIGTERM", handleSignal);
```

---

## 6. Practice: Progressive Exercises

### Exercise 1 (Beginner): Ordered Resource Cleanup

- **Objective**: Verify reverse disposal order for multiple registered resources.
- **Requirements**:
  1. Register `"first-resource"` and `"second-resource"` in `initialize(context)`.
  2. Push resource names into an array inside each `dispose()`.
  3. Call `initialize()` then `shutdown()` and verify `["second-resource", "first-resource"]`.
- **Suggested File**: `src/exercises/ex1-reverse-cleanup.ts`

### Exercise 2 (Intermediate): Cooperative `AbortSignal` Deadline

- **Objective**: Observe timeout cancellation when a slow resource refuses to close.
- **Requirements**:
  1. Set `shutdownTimeoutMs: 50`.
  2. Register a resource whose `dispose(signal)` resolves only when `signal.addEventListener("abort", ...)` fires.
  3. Verify `await app.shutdown()` rejects with `ApplicationShutdownError` and sets `app.state === "failed"`.
- **Suggested File**: `src/exercises/ex2-abort-timeout.ts`

<details>
<summary>Solutions for Exercises 1 and 2</summary>

**File:** `src/exercises/ex1-reverse-cleanup.ts`

```ts
import { createApplication } from "@rovixjs-internal/core";

const disposed: string[] = [];

const app = createApplication({
  configuration: { input: {}, validate: (v) => v },
  initialize(context) {
    context.registerResource({
      name: "first-resource",
      dispose() {
        disposed.push("first-resource");
      },
    });
    context.registerResource({
      name: "second-resource",
      dispose() {
        disposed.push("second-resource");
      },
    });
  },
});

await app.initialize();
await app.shutdown();
console.log("Dispose order:", disposed);
```

**File:** `src/exercises/ex2-abort-timeout.ts`

```ts
import { ApplicationShutdownError, createApplication } from "@rovixjs-internal/core";

const app = createApplication({
  configuration: { input: {}, validate: (v) => v },
  shutdownTimeoutMs: 50,
  initialize(context) {
    context.registerResource({
      name: "hanging-worker",
      dispose(signal) {
        return new Promise<void>((resolve) => {
          signal.addEventListener("abort", () => {
            console.log("AbortSignal received by hanging-worker");
            resolve();
          });
        });
      },
    });
  },
});

await app.initialize();
try {
  await app.shutdown();
} catch (error) {
  console.log("Shutdown error:", error instanceof ApplicationShutdownError);
  console.log("App state:", app.state);
}
```

</details>

---

## 7. Build: Worker and Graceful HTTP Drain Service Mini-Project

### Objective

Manage an interval worker via `context.registerResource` inside a Node HTTP API so both startup and graceful shutdown leave zero leaked timers or open sockets.

### Directory Structure

```text
graceful-service/
└── src/
    ├── telemetry-worker.ts
    └── server.ts
```

### Complete Source Files

**File:** `src/telemetry-worker.ts`

```ts
import type { DisposableResource } from "@rovixjs-internal/core";

export interface TelemetryWorker {
  readonly resource: DisposableResource;
  recordRequest(): void;
  snapshot(): { readonly totalRequests: number; readonly stopped: boolean };
}

export function createTelemetryWorker(): TelemetryWorker {
  let totalRequests = 0;
  let stopped = false;

  const timer = setInterval(() => {
    // Periodic flush simulation
  }, 30_000);
  timer.unref();

  return {
    resource: {
      name: "telemetry-flush-worker",
      dispose() {
        stopped = true;
        clearInterval(timer);
      },
    },
    recordRequest() {
      totalRequests += 1;
    },
    snapshot() {
      return { totalRequests, stopped };
    },
  };
}
```

**File:** `src/server.ts`

```ts
import { createApplication } from "@rovixjs-internal/node";
import { createTelemetryWorker } from "./telemetry-worker.js";

const worker = createTelemetryWorker();

const app = createApplication({
  shutdownTimeoutMs: 2_000,
  initialize(context) {
    context.registerResource(worker.resource);
  },
});

app.get("/work", (ctx) => {
  worker.recordRequest();
  return ctx.json({
    appState: app.state,
    metrics: worker.snapshot(),
  });
});

const address = await app.listen(0, "127.0.0.1");
const baseUrl = `http://${address.host}:${String(address.port)}`;

const res1 = await fetch(`${baseUrl}/work`);
const res2 = await fetch(`${baseUrl}/work`);
console.log("GET #1:", res1.status, await res1.json());
console.log("GET #2:", res2.status, await res2.json());

await app.shutdown();
console.log("After shutdown -> state:", app.state, "worker:", worker.snapshot());
```

Expected output:

```text
GET #1: 200 { appState: 'ready', metrics: { totalRequests: 1, stopped: false } }
GET #2: 200 { appState: 'ready', metrics: { totalRequests: 2, stopped: false } }
After shutdown -> state: stopped worker: { totalRequests: 2, stopped: true }
```

---

## 8. Common Mistakes & Troubleshooting

| Symptom | Likely Cause | Solution |
| :--- | :--- | :--- |
| Checking `app.state === "running"` or calling `app.start()` | Neither `"running"` nor `app.start()` exists | Use `app.state === "ready" && app.server.state === "listening"` and `app.listen()` / `app.initialize()`. |
| `ResourceRegistrationError` during shutdown | Calling `registerResource` inside a `dispose` callback or late task | Register all resources during `initialize` or provider startup. |
| `LifecycleStateError: Cannot initialize ... stopped` | Calling `app.initialize()` on an already stopped instance | Instantiate a fresh `createApplication(...)` when restarting across tests. |
| Process hangs after `await app.shutdown()` | Active `setInterval` not cleared on shutdown | Clear timers inside `resource.dispose()` (and call `.unref()`). |
| Mutating routes after startup fails | Calling `app.get(...)` or `app.use(...)` after `initialize()` | Declare all routes before `listen()` / `initialize()`. |

---

## 9. Next Steps

- [Configuration](./CONFIGURATION.md) — Validate and freeze application configuration before `"ready"`.
- [Production Deployment](../operations/DEPLOYMENT.md) — Configure `/health/live`, `/health/ready`, and container termination grace periods.
