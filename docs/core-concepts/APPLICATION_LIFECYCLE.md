# Application Lifecycle & Node HTTP Server Lifecycle

**Framework Packages:** `@rovixjs/core` (`packages/core/src/lifecycle.ts`, `application.ts`), `@rovixjs/http` (`packages/http/src/index.ts`), `@rovixjs/node` (`packages/node/src/index.ts`)  
**Audience:** Backend Developers, SREs, Platform Engineers  
**Level:** Beginner to Intermediate  
**Prerequisites:** [Getting Started](../getting-started/QUICKSTART.md)  
**Related Guides:** [Configuration](./CONFIGURATION.md), [Core Concepts](./DEPENDENCY_INJECTION.md), [Production Deployment](../operations/DEPLOYMENT.md)

---

## 1. What Is This & Why Does RovixJS Separate Core and HTTP Lifecycles?

RovixJS intentionally **decouples Core application orchestration from HTTP transport**. As defined in `ADR-027`:

- **Core Lifecycle (`@rovixjs/core`)** manages configuration validation, dependency injection graph initialization, provider hooks, registered resources (databases, loggers, HTTP servers), startup rollback, and bounded reverse-order disposal — **without importing `node:http`**.
- **Node HTTP Server Lifecycle (`@rovixjs/node` & `@rovixjs/http`)** manages TCP socket creation, binding, listening, error containment, and socket connection draining on its own independent `HttpServerState` machine.

> [!IMPORTANT]
> **Critical API Facts (Verified Against Source)**:
> 1. Core `ApplicationState` has **6 states**: `"created"`, `"initializing"`, `"ready"`, `"shuttingDown"`, `"stopped"`, `"failed"`.
> 2. Node HTTP `HttpServerState` has **6 separate states**: `"idle"`, `"starting"`, `"listening"`, `"closing"`, `"closed"`, `"failed"`.
> 3. **Neither Core nor Node has `"uninitialized"`, `"running"`, `"stopping"`, `"terminated"`, or `app.start()`.**

---

## 2. Core Application State Machine (`ApplicationState`)

Defined in `packages/core/src/lifecycle.ts`:

```typescript
export type ApplicationState =
  | "created"
  | "initializing"
  | "ready"
  | "shuttingDown"
  | "stopped"
  | "failed";
```

```mermaid
stateDiagram-v2
    [*] --> created
    created --> initializing : app.initialize()
    created --> shuttingDown : app.shutdown()
    initializing --> ready : Providers & resources initialized
    initializing --> failed : Startup error (+ reverse rollback)
    ready --> shuttingDown : app.shutdown() / app.close()
    ready --> failed : Fatal failure transition
    failed --> shuttingDown : app.shutdown() cleanup
    shuttingDown --> stopped : All resources disposed (LIFO)
    shuttingDown --> failed : Unrecoverable shutdown failure
    stopped --> [*]
```

### Exact Core Transitions (`isLifecycleTransitionAllowed`)

| Current State | Allowed Next States | Meaning & Trigger |
| :--- | :--- | :--- |
| **`created`** | `initializing`, `shuttingDown` | Instance constructed; configuration, DI graph, and resources not yet initialized. Can transition directly to `shuttingDown` if shut down before starting. |
| **`initializing`** | `ready`, `failed` | Providers instantiating in topological order; custom `initialize()` hooks and resource registrations running. Concurrent calls to `initialize()` coalesce onto the active startup promise. |
| **`ready`** | `shuttingDown`, `failed` | All providers and registered resources initialized cleanly. Note: Core has no `"running"` state — **`"ready"` IS the operational state**. |
| **`shuttingDown`** | `stopped`, `failed` | Core disposes resources in **reverse registration order (LIFO)** inside bounded `shutdownTimeoutMs` (default `10_000` ms). Concurrent `shutdown()` calls coalesce. |
| **`failed`** | `shuttingDown` | Startup failed (with reverse rollback already attempted) or runtime error flagged `app.failure`; `shutdown()` can still run idempotent cleanup. |
| **`stopped`** | *(Terminal — none)* | Cleanup finished; calling `initialize()` again throws `LifecycleStateError` (`ROVIX_CORE_INVALID_LIFECYCLE_STATE`). |

---

## 3. Node HTTP Server State Machine (`HttpServerState`)

Defined in `packages/http/src/index.ts` and implemented on `NodeHttpServerAdapter` (`packages/node/src/index.ts`):

```typescript
export type HttpServerState =
  | "idle"
  | "starting"
  | "listening"
  | "closing"
  | "closed"
  | "failed";
```

```mermaid
stateDiagram-v2
    [*] --> idle
    idle --> starting : server.listen()
    starting --> listening : Socket bound & accepting requests
    starting --> failed : Pre-listen error (e.g., EADDRINUSE)
    listening --> closing : server.close()
    closing --> closed : Connections drained
    closing --> failed : Error during close
    failed --> closing : Idempotent cleanup close()
    closed --> [*]
```

### How `createNodeHttpApplication` Bridges Both Lifecycles

When you use `createNodeHttpApplication()` (aliased as `createApplication()`):

1. **Construction (`"created"` / `"idle"`)**: Zero side effects; no TCP port is opened yet (`app.address` is `undefined`).
2. **Initialization (`app.initialize()` or `app.listen(port, host)`)**:
   - Calling `app.listen(port, host)` while `app.state === "created"` first runs `await app.initialize()`.
   - Inside `initialize()`:
     1. Core builds the container and instantiates singleton providers & features (such as database pools).
     2. Router compiles method-specific radix tries and binds controller instances from the container.
     3. Custom `options.initialize(context)` runs.
     4. Node adapter registers `http:node-server` in Core `ResourceManager` **after** earlier application resources (so HTTP stops **first** during reverse LIFO shutdown!).
     5. `await server.listen()` binds the socket (`server.state` -> `"listening"`).
     6. Only **after** the HTTP server is listening does Core transition to `"ready"`.
3. **Graceful Shutdown (`app.shutdown()` or `app.close(signal)`)**:
   - `app.close(signal)` delegates to `app.shutdown()`.
   - Core transitions to `"shuttingDown"` and invokes `http:node-server` disposal **first**: `server.close()` stops accepting new TCP connections, drains active responses, and if Core's `shutdownTimeoutMs` (`AbortSignal`) expires, calls `nativeServer.closeAllConnections()` so the application deadline stays authoritative (`ADR-027`).
   - Core then disposes remaining resources (e.g., database pools, observability processors, loggers) in reverse order, ending in Core `"stopped"` and `server.state === "closed"`.

---

## 4. Rollback, Timeouts, and Invalid Transitions

- **Startup Rollback**: If any provider, `initialize()` hook, or `server.listen()` fails (for example `EADDRINUSE`), Core wraps the root cause in `ApplicationInitializationError` (`ROVIX_CORE_INITIALIZATION_FAILED`), transitions to `"failed"`, and disposes any already-registered resources in reverse order bounded by `rollbackTimeoutMs` (default `10_000` ms).
- **Shutdown Timeouts**: `shutdownTimeoutMs` defaults to `10_000` ms. Exceeding a resource disposal deadline raises `ResourceCleanupTimeoutError` (`ROVIX_CORE_RESOURCE_CLEANUP_TIMEOUT`) aggregated into `ApplicationShutdownError` (`ROVIX_CORE_SHUTDOWN_FAILED`).
- **Invalid Transitions**: Calling `app.initialize()` after `"stopped"`, registering routes/middleware on a `NodeHttpApplication` when `app.state !== "created"`, or calling `listen()` on a closing/closed server throws `LifecycleStateError` (`ROVIX_CORE_INVALID_LIFECYCLE_STATE`) or `HttpServerStateError`.

---

## 5. Complete Runnable Example (Readiness Probe + Signal Shutdown)

> [!NOTE]
> RovixJS intentionally **does not** auto-register `SIGINT` or `SIGTERM` handlers or call `process.exit()` (`ADR-027`). Always attach signal handlers in your entry file so tests and multi-app processes remain isolated.

```typescript
import { createNodeHttpApplication } from "@rovixjs/node";
import { defineProvider, createToken } from "@rovixjs/core";

const DB_POOL = createToken<{ closed: boolean }>("db.pool");

const app = createNodeHttpApplication({
  rollbackTimeoutMs: 5_000,
  shutdownTimeoutMs: 10_000,
  http: {
    host: "127.0.0.1",
    port: 0, // Use OS ephemeral port in tests, or 3000 in prod
  },
  providers: [
    defineProvider<unknown>({
      provide: DB_POOL,
      factory: () => ({ closed: false }),
      dispose: async (pool) => {
        (pool as { closed: boolean }).closed = true;
      },
    }),
  ],
  routes: (r) => {
    r.get("/health/live", (ctx) => ctx.json({ status: "ok" }));

    // Accurate readiness check across BOTH Core and Node HTTP lifecycles
    r.get("/health/ready", (ctx) => {
      const ready = app.state === "ready" && app.server.state === "listening";
      return ctx.json(
        {
          ready,
          coreState: app.state,
          httpServerState: app.server.state,
        },
        ready ? 200 : 503,
      );
    });
  },
});

const addr = await app.listen();
console.log(`Listening on http://${addr.host}:${addr.port} | core=${app.state} | http=${app.server.state}`);

const handleSignal = async (signal: string) => {
  console.log(`Received ${signal}; draining HTTP before disposing providers...`);
  await app.shutdown();
  console.log(`Final states: core=${app.state} | http=${app.server.state}`);
};

process.once("SIGINT", () => void handleSignal("SIGINT"));
process.once("SIGTERM", () => void handleSignal("SIGTERM"));
```

---

## 6. Common Mistakes to Avoid

- **Checking `app.state === "running"`**: Never exists; check `app.state === "ready" && app.server.state === "listening"`.
- **Calling `app.start()`**: Never exists; call `await app.listen(port, host)` or `await app.initialize()`.
- **Mutating routes after startup**: Calling `app.get(...)` or `app.use(...)` after `initialize()` throws `LifecycleStateError`.
- **Assuming automatic `SIGTERM` handling**: Explicitly call `await app.shutdown()` on `SIGINT`/`SIGTERM` in `src/server.ts`.

---

## 7. Next Steps

- [Configuration](./CONFIGURATION.md) — Learn how `createConfigurationSnapshot` validates and freezes settings before `"ready"`.
- [Production Deployment](../operations/DEPLOYMENT.md) — Configure container health probes and shutdown grace periods.
