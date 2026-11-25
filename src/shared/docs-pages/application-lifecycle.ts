// AUTO-GENERATED from docs/core-concepts/APPLICATION_LIFECYCLE.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "application-lifecycle",
  "title": "Application Lifecycle",
  "section": "Core Concepts",
  "description": "Separate Core ApplicationState (created/initializing/ready/shuttingDown/stopped/failed) and Node HttpServerState (idle/starting/listening/closing/closed/failed), rollback, and probes.",
  "keywords": [
    "lifecycle",
    "ApplicationState",
    "HttpServerState",
    "initialize",
    "shutdown",
    "listen",
    "health"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-what-is-this-&-why-does-rovixjs-separate-core-and-http-lifecycles",
      "text": "1. What Is This & Why Does RovixJS Separate Core and HTTP Lifecycles?",
      "level": 2
    },
    {
      "id": "2-core-application-state-machine-applicationstate",
      "text": "2. Core Application State Machine (`ApplicationState`)",
      "level": 2
    },
    {
      "id": "exact-core-transitions-islifecycletransitionallowed",
      "text": "Exact Core Transitions (`isLifecycleTransitionAllowed`)",
      "level": 3
    },
    {
      "id": "3-node-http-server-state-machine-httpserverstate",
      "text": "3. Node HTTP Server State Machine (`HttpServerState`)",
      "level": 2
    },
    {
      "id": "how-createnodehttpapplication-bridges-both-lifecycles",
      "text": "How `createNodeHttpApplication` Bridges Both Lifecycles",
      "level": 3
    },
    {
      "id": "4-rollback-timeouts-and-invalid-transitions",
      "text": "4. Rollback, Timeouts, and Invalid Transitions",
      "level": 2
    },
    {
      "id": "5-complete-runnable-example-readiness-probe-+-signal-shutdown",
      "text": "5. Complete Runnable Example (Readiness Probe + Signal Shutdown)",
      "level": 2
    },
    {
      "id": "6-common-mistakes-to-avoid",
      "text": "6. Common Mistakes to Avoid",
      "level": 2
    },
    {
      "id": "7-next-steps",
      "text": "7. Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. What Is This & Why Does RovixJS Separate Core and HTTP Lifecycles?",
      "text": "RovixJS intentionally **decouples Core application orchestration from HTTP transport**. As defined in `ADR-027`:",
      "list": [
        "**Core Lifecycle (`@rovixjs/core`)** manages configuration validation, dependency injection graph initialization, provider hooks, registered resources (databases, loggers, HTTP servers), startup rollback, and bounded reverse-order disposal — **without importing `node:http`**.",
        "**Node HTTP Server Lifecycle (`@rovixjs/node` & `@rovixjs/http`)** manages TCP socket creation, binding, listening, error containment, and socket connection draining on its own independent `HttpServerState` machine."
      ],
      "callout": {
        "type": "important",
        "text": "**Critical API Facts (Verified Against Source)**: 1. Core `ApplicationState` has **6 states**: `\"created\"`, `\"initializing\"`, `\"ready\"`, `\"shuttingDown\"`, `\"stopped\"`, `\"failed\"`. 2. Node HTTP `HttpServerState` has **6 separate states**: `\"idle\"`, `\"starting\"`, `\"listening\"`, `\"closing\"`, `\"closed\"`, `\"failed\"`. 3. **Neither Core nor Node has `\"uninitialized\"`, `\"running\"`, `\"stopping\"`, `\"terminated\"`, or `app.start()`.**"
      }
    },
    {
      "title": "2. Core Application State Machine (`ApplicationState`)",
      "text": "Defined in `packages/core/src/lifecycle.ts`:",
      "code": {
        "id": "application-lifecycle-code-1",
        "language": "typescript",
        "filename": "application-lifecycle-1.ts",
        "content": "export type ApplicationState =\n  | \"created\"\n  | \"initializing\"\n  | \"ready\"\n  | \"shuttingDown\"\n  | \"stopped\"\n  | \"failed\";",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition or structural TypeScript snippet"
      }
    },
    {
      "code": {
        "id": "application-lifecycle-code-2",
        "language": "mermaid",
        "content": "stateDiagram-v2\n    [*] --> created\n    created --> initializing : app.initialize()\n    created --> shuttingDown : app.shutdown()\n    initializing --> ready : Providers & resources initialized\n    initializing --> failed : Startup error (+ reverse rollback)\n    ready --> shuttingDown : app.shutdown() / app.close()\n    ready --> failed : Fatal failure transition\n    failed --> shuttingDown : app.shutdown() cleanup\n    shuttingDown --> stopped : All resources disposed (LIFO)\n    shuttingDown --> failed : Unrecoverable shutdown failure\n    stopped --> [*]",
        "executable": false,
        "verificationType": "none"
      }
    },
    {
      "title": "Exact Core Transitions (`isLifecycleTransitionAllowed`)",
      "table": {
        "headers": [
          "Current State",
          "Allowed Next States",
          "Meaning & Trigger"
        ],
        "rows": [
          [
            "**`created`**",
            "`initializing`, `shuttingDown`",
            "Instance constructed; configuration, DI graph, and resources not yet initialized. Can transition directly to `shuttingDown` if shut down before starting."
          ],
          [
            "**`initializing`**",
            "`ready`, `failed`",
            "Providers instantiating in topological order; custom `initialize()` hooks and resource registrations running. Concurrent calls to `initialize()` coalesce onto the active startup promise."
          ],
          [
            "**`ready`**",
            "`shuttingDown`, `failed`",
            "All providers and registered resources initialized cleanly. Note: Core has no `\"running\"` state — **`\"ready\"` IS the operational state**."
          ],
          [
            "**`shuttingDown`**",
            "`stopped`, `failed`",
            "Core disposes resources in **reverse registration order (LIFO)** inside bounded `shutdownTimeoutMs` (default `10_000` ms). Concurrent `shutdown()` calls coalesce."
          ],
          [
            "**`failed`**",
            "`shuttingDown`",
            "Startup failed (with reverse rollback already attempted) or runtime error flagged `app.failure`; `shutdown()` can still run idempotent cleanup."
          ],
          [
            "**`stopped`**",
            "*(Terminal — none)*",
            "Cleanup finished; calling `initialize()` again throws `LifecycleStateError` (`ROVIX_CORE_INVALID_LIFECYCLE_STATE`)."
          ]
        ]
      }
    },
    {
      "title": "3. Node HTTP Server State Machine (`HttpServerState`)",
      "text": "Defined in `packages/http/src/index.ts` and implemented on `NodeHttpServerAdapter` (`packages/node/src/index.ts`):",
      "code": {
        "id": "application-lifecycle-code-3",
        "language": "typescript",
        "filename": "application-lifecycle-3.ts",
        "content": "export type HttpServerState =\n  | \"idle\"\n  | \"starting\"\n  | \"listening\"\n  | \"closing\"\n  | \"closed\"\n  | \"failed\";",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition or structural TypeScript snippet"
      }
    },
    {
      "code": {
        "id": "application-lifecycle-code-4",
        "language": "mermaid",
        "content": "stateDiagram-v2\n    [*] --> idle\n    idle --> starting : server.listen()\n    starting --> listening : Socket bound & accepting requests\n    starting --> failed : Pre-listen error (e.g., EADDRINUSE)\n    listening --> closing : server.close()\n    closing --> closed : Connections drained\n    closing --> failed : Error during close\n    failed --> closing : Idempotent cleanup close()\n    closed --> [*]",
        "executable": false,
        "verificationType": "none"
      }
    },
    {
      "title": "How `createNodeHttpApplication` Bridges Both Lifecycles",
      "text": "When you use `createNodeHttpApplication()` (aliased as `createApplication()`):",
      "list": [
        "**Construction (`\"created\"` / `\"idle\"`)**: Zero side effects; no TCP port is opened yet (`app.address` is `undefined`).",
        "**Initialization (`app.initialize()` or `app.listen(port, host)`)**:",
        "Calling `app.listen(port, host)` while `app.state === \"created\"` first runs `await app.initialize()`.",
        "Inside `initialize()`:",
        "Core builds the container and instantiates singleton providers & features (such as database pools).",
        "Router compiles method-specific radix tries and binds controller instances from the container.",
        "Custom `options.initialize(context)` runs.",
        "Node adapter registers `http:node-server` in Core `ResourceManager` **after** earlier application resources (so HTTP stops **first** during reverse LIFO shutdown!).",
        "`await server.listen()` binds the socket (`server.state` -> `\"listening\"`).",
        "Only **after** the HTTP server is listening does Core transition to `\"ready\"`.",
        "**Graceful Shutdown (`app.shutdown()` or `app.close(signal)`)**:",
        "`app.close(signal)` delegates to `app.shutdown()`.",
        "Core transitions to `\"shuttingDown\"` and invokes `http:node-server` disposal **first**: `server.close()` stops accepting new TCP connections, drains active responses, and if Core's `shutdownTimeoutMs` (`AbortSignal`) expires, calls `nativeServer.closeAllConnections()` so the application deadline stays authoritative (`ADR-027`).",
        "Core then disposes remaining resources (e.g., database pools, observability processors, loggers) in reverse order, ending in Core `\"stopped\"` and `server.state === \"closed\"`."
      ]
    },
    {
      "title": "4. Rollback, Timeouts, and Invalid Transitions",
      "list": [
        "**Startup Rollback**: If any provider, `initialize()` hook, or `server.listen()` fails (for example `EADDRINUSE`), Core wraps the root cause in `ApplicationInitializationError` (`ROVIX_CORE_INITIALIZATION_FAILED`), transitions to `\"failed\"`, and disposes any already-registered resources in reverse order bounded by `rollbackTimeoutMs` (default `10_000` ms).",
        "**Shutdown Timeouts**: `shutdownTimeoutMs` defaults to `10_000` ms. Exceeding a resource disposal deadline raises `ResourceCleanupTimeoutError` (`ROVIX_CORE_RESOURCE_CLEANUP_TIMEOUT`) aggregated into `ApplicationShutdownError` (`ROVIX_CORE_SHUTDOWN_FAILED`).",
        "**Invalid Transitions**: Calling `app.initialize()` after `\"stopped\"`, registering routes/middleware on a `NodeHttpApplication` when `app.state !== \"created\"`, or calling `listen()` on a closing/closed server throws `LifecycleStateError` (`ROVIX_CORE_INVALID_LIFECYCLE_STATE`) or `HttpServerStateError`."
      ]
    },
    {
      "title": "5. Complete Runnable Example (Readiness Probe + Signal Shutdown)",
      "callout": {
        "type": "note",
        "text": "RovixJS intentionally **does not** auto-register `SIGINT` or `SIGTERM` handlers or call `process.exit()` (`ADR-027`). Always attach signal handlers in your entry file so tests and multi-app processes remain isolated."
      },
      "code": {
        "id": "application-lifecycle-code-5",
        "language": "typescript",
        "filename": "application-lifecycle-5.ts",
        "content": "import { createNodeHttpApplication } from \"@rovixjs/node\";\nimport { defineProvider, createToken } from \"@rovixjs/core\";\n\nconst DB_POOL = createToken<{ closed: boolean }>(\"db.pool\");\n\nconst app = createNodeHttpApplication({\n  rollbackTimeoutMs: 5_000,\n  shutdownTimeoutMs: 10_000,\n  http: {\n    host: \"127.0.0.1\",\n    port: 0, // Use OS ephemeral port in tests, or 3000 in prod\n  },\n  providers: [\n    defineProvider<unknown>({\n      provide: DB_POOL,\n      factory: () => ({ closed: false }),\n      dispose: async (pool) => {\n        (pool as { closed: boolean }).closed = true;\n      },\n    }),\n  ],\n  routes: (r) => {\n    r.get(\"/health/live\", (ctx) => ctx.json({ status: \"ok\" }));\n\n    // Accurate readiness check across BOTH Core and Node HTTP lifecycles\n    r.get(\"/health/ready\", (ctx) => {\n      const ready = app.state === \"ready\" && app.server.state === \"listening\";\n      return ctx.json(\n        {\n          ready,\n          coreState: app.state,\n          httpServerState: app.server.state,\n        },\n        ready ? 200 : 503,\n      );\n    });\n  },\n});\n\nconst addr = await app.listen();\nconsole.log(`Listening on http://${addr.host}:${addr.port} | core=${app.state} | http=${app.server.state}`);\n\nconst handleSignal = async (signal: string) => {\n  console.log(`Received ${signal}; draining HTTP before disposing providers...`);\n  await app.shutdown();\n  console.log(`Final states: core=${app.state} | http=${app.server.state}`);\n};\n\nprocess.once(\"SIGINT\", () => void handleSignal(\"SIGINT\"));\nprocess.once(\"SIGTERM\", () => void handleSignal(\"SIGTERM\"));",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "6. Common Mistakes to Avoid",
      "list": [
        "**Checking `app.state === \"running\"`**: Never exists; check `app.state === \"ready\" && app.server.state === \"listening\"`.",
        "**Calling `app.start()`**: Never exists; call `await app.listen(port, host)` or `await app.initialize()`.",
        "**Mutating routes after startup**: Calling `app.get(...)` or `app.use(...)` after `initialize()` throws `LifecycleStateError`.",
        "**Assuming automatic `SIGTERM` handling**: Explicitly call `await app.shutdown()` on `SIGINT`/`SIGTERM` in `src/server.ts`."
      ]
    },
    {
      "title": "7. Next Steps",
      "list": [
        "[Configuration](/docs/configuration) — Learn how `createConfigurationSnapshot` validates and freezes settings before `\"ready\"`.",
        "[Production Deployment](/docs/deployment) — Configure container health probes and shutdown grace periods."
      ]
    }
  ]
};

export default doc;
