# RovixJS Application Lifecycle & State Engine

**Framework:** RovixJS (`@rovixjs/core`, `@rovixjs/node`)  
**Audience:** Backend engineers, DevOps, and production systems architects  
**Prerequisites:** [Core Concepts & DI](./DEPENDENCY_INJECTION.md)  
**Verification:** Verified against `tests/core-lifecycle.test.ts` (12 tests) and `tests/core-resource-manager.test.ts` (5 tests)  

---

## 1. Overview — What is the Application Lifecycle?

The **Application Lifecycle** is the deterministic sequence of states a backend server traverses from the moment the Node.js process boots until it safely halts. A robust lifecycle engine guarantees that:
- Dependencies, database pools, and caches are completely initialized before traffic arrives.
- Readiness and liveness probes accurately report application availability.
- When shutting down (e.g., during deployments or container termination), active HTTP connections finish cleanly, and database pools disconnect in safe reverse order without dropped requests.

---

## 2. The Six-State State Machine

RovixJS enforces a strict, unidirectional state machine governing application execution:

```mermaid
stateDiagram-v2
    [*] --> uninitialized
    uninitialized --> initializing : app.initialize()
    initializing --> ready : Graph compiled & providers initialized
    ready --> running : app.start() (Socket listening)
    running --> stopping : app.shutdown() (Drain connections)
    stopping --> terminated : Resources disposed (LIFO)
    terminated --> [*]
```

### Operational States Explained

| State | Status Description | Permitted Next Actions |
|---|---|---|
| `uninitialized` | Application instance created; configuration loaded; container graph uncompiled. | `initialize()` |
| `initializing` | Asynchronous provider hooks running; feature dependency trees compiling. | Internal transition to `ready` |
| `ready` | DI graph fully resolved; database connections verified; socket not yet listening. | `start()` or `shutdown()` |
| `running` | Node.js HTTP server actively listening on host/port; serving client requests. | `shutdown()` |
| `stopping` | HTTP server stops accepting new connections; in-flight requests draining; resources closing. | Internal transition to `terminated` |
| `terminated` | All network sockets closed; all database connections released; container disposed. | Final state (no further transitions) |

### Transition Safety:
Attempting an illegal transition (such as calling `app.start()` while `uninitialized`, or calling `app.initialize()` while `terminated`) immediately throws `LifecycleStateError` with diagnostic context.

---

## 3. Promise Coalescing: Race Condition Elimination

In high-concurrency environments or complex microservices, multiple independent subsystems or tests might invoke `app.initialize()` or `app.shutdown()` concurrently.

RovixJS implements **Promise Coalescing**:
```typescript
// If multiple callers invoke initialize() concurrently:
const [init1, init2, init3] = await Promise.all([
  app.initialize(),
  app.initialize(),
  app.initialize(),
]);

// Both init1, init2, and init3 resolve to the EXACT SAME internal promise!
// The initialization routine executes exactly once.
```
This eliminates duplicate database connection handshakes, double-port binding errors, and teardown race conditions.

---

## 4. Reverse-Order Resource Cleanup (LIFO)

When an application starts, components depend on one another hierarchically:
```
1. Configuration (Base)
   └── 2. Database Connection Pool
       └── 3. Cache Client
           └── 4. HTTP Server Listener
```

When shutting down, resources must be closed in **reverse order of registration (LIFO - Last-In, First-Out)**:
1. Stop accepting HTTP traffic (`HTTP Server Listener` closed).
2. Drain in-flight cache operations (`Cache Client` closed).
3. Flush remaining database writes (`Database Connection Pool` closed).
4. Dispose base resources.

### The Aggregated Failure Guarantee:
If a resource throws an error during cleanup, RovixJS **does not abort remaining disposers**. It records the failure in a `CleanupFailure` accumulator and continues disposing all subsequent resources under a unified deadline timeout.

---

## 5. Graceful Shutdown & Process Signal Wiring

To maintain strict modularity, `@rovixjs/core` and `@rovixjs/node` **do not automatically attach global process event listeners**. This allows testing frameworks to instantiate multiple isolated applications without process conflicts.

In your production `src/server.ts`, wire process signals explicitly:

```typescript
import { createApplication } from "@rovixjs/node";

const app = createApplication({ /* options */ });

async function main() {
  await app.initialize();
  const address = await app.start();
  console.log(`Server listening on ${address.port}`);

  // Canonical Graceful Shutdown Handler
  const handleShutdown = async (signal: string) => {
    console.log(`\nReceived ${signal}. Initiating graceful shutdown...`);
    
    // Set a process-level safety force-exit timeout
    const forceExitTimer = setTimeout(() => {
      console.error("Graceful shutdown timed out. Forcing process termination.");
      process.exit(1);
    }, 15000); // 15 seconds deadline

    try {
      await app.shutdown();
      clearTimeout(forceExitTimer);
      console.log("Application shutdown completed cleanly.");
      process.exit(0);
    } catch (err) {
      clearTimeout(forceExitTimer);
      console.error("Error during application shutdown:", err);
      process.exit(1);
    }
  };

  // Intercept standard POSIX termination signals
  process.on("SIGINT", () => handleShutdown("SIGINT"));
  process.on("SIGTERM", () => handleShutdown("SIGTERM"));
}

main().catch(console.error);
```

---

## 6. Liveness vs. Readiness Probes (Kubernetes / Cloud)

For production orchestration (Kubernetes, AWS ECS, Google Cloud Run), separate liveness from readiness:

```typescript
import { createRouter } from "@rovixjs/router";
import { jsonResponse } from "@rovixjs/http";

export function registerHealthRoutes(r: any, app: any, dbHealthCheck: any) {
  // Liveness Probe: Verifies the process is alive and event loop is responsive
  r.get("/health/live", async () => {
    return jsonResponse({
      status: "ok",
      state: app.state,
      uptime: process.uptime(),
    });
  });

  // Readiness Probe: Verifies dependencies (database, redis) are ready for traffic
  r.get("/health/ready", async () => {
    // Only accept traffic if state is 'running'
    if (app.state !== "running") {
      return jsonResponse({ status: "not_ready", state: app.state }, 503);
    }

    const dbHealth = await dbHealthCheck();
    if (dbHealth.status !== "healthy") {
      return jsonResponse({ status: "degraded", database: dbHealth }, 503);
    }

    return jsonResponse({ status: "ready", database: dbHealth });
  });
}
```

---

## 7. Next Steps

- Learn about [Configuration Management & Secret Redaction](./CONFIGURATION.md).
- Dive into [HTTP Engine & Radix Routing](../http-routing/HTTP_AND_ROUTING.md).
