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
      "id": "1-learn-why-rovixjs-separates-core-and-http-lifecycles",
      "text": "1. Learn: Why RovixJS Separates Core and HTTP Lifecycles",
      "level": 2
    },
    {
      "id": "2-understand-state-machines-&-transactional-rollback",
      "text": "2. Understand: State Machines & Transactional Rollback",
      "level": 2
    },
    {
      "id": "core-applicationstate-machine",
      "text": "Core `ApplicationState` Machine",
      "level": 3
    },
    {
      "id": "node-httpserverstate-machine",
      "text": "Node `HttpServerState` Machine",
      "level": 3
    },
    {
      "id": "how-createnodehttpapplication-bridges-both-lifecycles",
      "text": "How `createNodeHttpApplication` Bridges Both Lifecycles",
      "level": 3
    },
    {
      "id": "3-quick-start-headless-core-worker-lifecycle",
      "text": "3. Quick Start: Headless Core Worker Lifecycle",
      "level": 2
    },
    {
      "id": "4-explore-api-lifecycle-functions-&-application-contracts",
      "text": "4. Explore API: Lifecycle Functions & Application Contracts",
      "level": 2
    },
    {
      "id": "createapplication-@rovixjs-internalcore",
      "text": "`createApplication` (`@rovixjs-internal/core`)",
      "level": 3
    },
    {
      "id": "islifecycletransitionallowed-@rovixjs-internalcore",
      "text": "`isLifecycleTransitionAllowed` (`@rovixjs-internal/core`)",
      "level": 3
    },
    {
      "id": "properties-&-methods-on-coreapplicationt",
      "text": "Properties & Methods on `CoreApplication<T>`",
      "level": 3
    },
    {
      "id": "5-practical-examples",
      "text": "5. Practical Examples",
      "level": 2
    },
    {
      "id": "example-1-automatic-startup-rollback-proof",
      "text": "Example 1: Automatic Startup Rollback Proof",
      "level": 3
    },
    {
      "id": "example-2-explicit-signal-shutdown-&-readiness-probe",
      "text": "Example 2: Explicit Signal Shutdown & Readiness Probe",
      "level": 3
    },
    {
      "id": "6-practice-progressive-exercises",
      "text": "6. Practice: Progressive Exercises",
      "level": 2
    },
    {
      "id": "exercise-1-beginner-ordered-resource-cleanup",
      "text": "Exercise 1 (Beginner): Ordered Resource Cleanup",
      "level": 3
    },
    {
      "id": "exercise-2-intermediate-cooperative-abortsignal-deadline",
      "text": "Exercise 2 (Intermediate): Cooperative `AbortSignal` Deadline",
      "level": 3
    },
    {
      "id": "7-build-worker-and-graceful-http-drain-service-mini-project",
      "text": "7. Build: Worker and Graceful HTTP Drain Service Mini-Project",
      "level": 2
    },
    {
      "id": "objective",
      "text": "Objective",
      "level": 3
    },
    {
      "id": "directory-structure",
      "text": "Directory Structure",
      "level": 3
    },
    {
      "id": "complete-source-files",
      "text": "Complete Source Files",
      "level": 3
    },
    {
      "id": "8-common-mistakes-&-troubleshooting",
      "text": "8. Common Mistakes & Troubleshooting",
      "level": 2
    },
    {
      "id": "9-next-steps",
      "text": "9. Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. Learn: Why RovixJS Separates Core and HTTP Lifecycles",
      "text": "Production services must start deterministically, validate configuration and dependencies before serving traffic, roll back partial startup if initialization fails, and drain active HTTP responses cleanly on shutdown."
    },
    {
      "text": "RovixJS achieves this through `ADR-023` and `ADR-027` by **decoupling Core application orchestration from HTTP transport**:",
      "list": [
        "**Core Lifecycle (`@rovixjs-internal/core`)** manages configuration validation, DI initialization, provider hooks, registered resources, startup rollback, and reverse-order disposal — **without importing `node:http`**. Use Core directly for headless workers or CLI runners.",
        "**Node HTTP Server Lifecycle (`@rovixjs-internal/node` & `@rovixjs-internal/http`)** manages TCP socket creation, binding, listening, error containment, and socket connection draining on its own `HttpServerState` machine."
      ]
    },
    {
      "callout": {
        "type": "important",
        "text": "**Critical State Facts**: 1. Core `ApplicationState` has **6 states**: `\"created\"`, `\"initializing\"`, `\"ready\"`, `\"shuttingDown\"`, `\"stopped\"`, `\"failed\"`. 2. Node HTTP `HttpServerState` has **6 separate states**: `\"idle\"`, `\"starting\"`, `\"listening\"`, `\"closing\"`, `\"closed\"`, `\"failed\"`. 3. Neither Core nor Node uses `\"running\"`, `\"uninitialized\"`, or `app.start()`."
      }
    },
    {
      "title": "2. Understand: State Machines & Transactional Rollback"
    },
    {
      "title": "Core `ApplicationState` Machine",
      "headingLevel": 3,
      "code": {
        "id": "application-lifecycle-code-1",
        "language": "text",
        "content": "   created ──► initializing ──► ready ──► shuttingDown ──► stopped\n                    │                         ▲   │\n                    ▼                         │   ▼\n                  failed ─────────────────────┘ failed",
        "executable": false,
        "verificationType": "none",
        "skipReason": "non-code-artifact",
        "verificationNotes": "Configuration, template, diagram, or terminal output illustration"
      },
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
            "Instance constructed; zero sockets open; can shut down cleanly even before starting."
          ],
          [
            "**`initializing`**",
            "`ready`, `failed`",
            "Config validating, DI graph instantiating, custom `initialize()` hooks & resources registering. Concurrent `initialize()` calls coalesce."
          ],
          [
            "**`ready`**",
            "`shuttingDown`, `failed`",
            "Providers and registered resources initialized cleanly (`\"ready\"` is Core's operational state)."
          ],
          [
            "**`shuttingDown`**",
            "`stopped`, `failed`",
            "Core disposes owned resources in **reverse registration order (LIFO)** bounded by `shutdownTimeoutMs` (default `10_000` ms)."
          ],
          [
            "**`failed`**",
            "`shuttingDown`",
            "Startup failed (rollback attempted) or shutdown errored (`app.failure` holds root diagnostic error). `shutdown()` cleans up remaining resources."
          ],
          [
            "**`stopped`**",
            "*(Terminal — none)*",
            "Cleanup completed; calling `initialize()` again throws `LifecycleStateError` (`ROVIX_CORE_INVALID_LIFECYCLE_STATE`)."
          ]
        ]
      }
    },
    {
      "title": "Node `HttpServerState` Machine",
      "headingLevel": 3,
      "code": {
        "id": "application-lifecycle-code-2",
        "language": "text",
        "content": "     idle ──► starting ──► listening ──► closing ──► closed\n                  │                         │\n                  ▼                         ▼\n                failed ─────────────────► closing / failed",
        "executable": false,
        "verificationType": "none",
        "skipReason": "non-code-artifact",
        "verificationNotes": "Configuration, template, diagram, or terminal output illustration"
      }
    },
    {
      "title": "How `createNodeHttpApplication` Bridges Both Lifecycles",
      "headingLevel": 3,
      "list": [
        "**Construction (`\"created\"` / `\"idle\"`)**: Zero side effects; no TCP port opened (`app.address === undefined`).",
        "**Initialization (`app.listen(port, host)` or `app.initialize()`)**:",
        "Builds the Core container and instantiates singleton providers & features (e.g., database pools).",
        "Compiles method-specific radix routes and binds DI controllers.",
        "Executes custom `options.initialize(context)`.",
        "Registers `\"http:node-server\"` in Core `ResourceManager` **after** earlier resources so HTTP stops **first** during reverse shutdown.",
        "Binds the TCP socket (`server.state` → `\"listening\"`, defaulting to `127.0.0.1:3000` unless `http: { port: 0 }` is configured—pass `port: 0` in tests that also exercise `app.handle(req)` to avoid `EADDRINUSE`) and only then transitions Core `app.state` → `\"ready\"`. Use Core `createApplication()` / `createRouter()` directly when you want zero TCP sockets.",
        "**Graceful Shutdown (`app.shutdown()` or `app.close(signal)`)**:",
        "Stops accepting new connections first, drains in-flight responses, and enforces `shutdownTimeoutMs` (`AbortSignal` calls `closeAllConnections()` on expiry).",
        "Disposes database pools, telemetry, and loggers in reverse order, ending in `app.state === \"stopped\"` and `server.state === \"closed\"`."
      ],
      "listItems": [
        {
          "text": "**Construction (`\"created\"` / `\"idle\"`)**: Zero side effects; no TCP port opened (`app.address === undefined`)."
        },
        {
          "text": "**Initialization (`app.listen(port, host)` or `app.initialize()`)**:",
          "children": [
            "Builds the Core container and instantiates singleton providers & features (e.g., database pools).",
            "Compiles method-specific radix routes and binds DI controllers.",
            "Executes custom `options.initialize(context)`.",
            "Registers `\"http:node-server\"` in Core `ResourceManager` **after** earlier resources so HTTP stops **first** during reverse shutdown.",
            "Binds the TCP socket (`server.state` → `\"listening\"`, defaulting to `127.0.0.1:3000` unless `http: { port: 0 }` is configured—pass `port: 0` in tests that also exercise `app.handle(req)` to avoid `EADDRINUSE`) and only then transitions Core `app.state` → `\"ready\"`. Use Core `createApplication()` / `createRouter()` directly when you want zero TCP sockets."
          ]
        },
        {
          "text": "**Graceful Shutdown (`app.shutdown()` or `app.close(signal)`)**:",
          "children": [
            "Stops accepting new connections first, drains in-flight responses, and enforces `shutdownTimeoutMs` (`AbortSignal` calls `closeAllConnections()` on expiry).",
            "Disposes database pools, telemetry, and loggers in reverse order, ending in `app.state === \"stopped\"` and `server.state === \"closed\"`."
          ]
        }
      ],
      "listOrdered": true
    },
    {
      "title": "3. Quick Start: Headless Core Worker Lifecycle",
      "text": "**File:** `src/lifecycle-quickstart.ts`",
      "code": {
        "id": "application-lifecycle-code-3",
        "language": "typescript",
        "filename": "src/lifecycle-quickstart.ts",
        "content": "import { createApplication } from \"@rovixjs-internal/core\";\n\nconst events: string[] = [];\n\nconst app = createApplication({\n  configuration: {\n    input: { workerName: \"email-dispatcher\" },\n    validate: (raw) => raw as { readonly workerName: string },\n  },\n  initialize(context) {\n    events.push(`init:${context.configuration.get().workerName}`);\n    context.registerResource({\n      name: \"queue-channel\",\n      dispose() {\n        events.push(\"dispose:queue-channel\");\n      },\n    });\n  },\n});\n\nconsole.log(\"Initial state:\", app.state); // \"created\"\nawait app.initialize();\nconsole.log(\"Running state:\", app.state); // \"ready\"\nawait app.shutdown();\nconsole.log(\"Final state:\", app.state); // \"stopped\"\nconsole.log(\"Events:\", events);",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "text": "Expected output:",
      "code": {
        "id": "application-lifecycle-code-4",
        "language": "text",
        "content": "Initial state: created\nRunning state: ready\nFinal state: stopped\nEvents: [ 'init:email-dispatcher', 'dispose:queue-channel' ]",
        "executable": false,
        "verificationType": "none",
        "skipReason": "non-code-artifact",
        "verificationNotes": "Configuration, template, diagram, or terminal output illustration"
      }
    },
    {
      "title": "4. Explore API: Lifecycle Functions & Application Contracts"
    },
    {
      "title": "`createApplication` (`@rovixjs-internal/core`)",
      "headingLevel": 3,
      "code": {
        "id": "application-lifecycle-code-5",
        "language": "typescript",
        "filename": "application-lifecycle-5.ts",
        "content": "export function createApplication<T>(options: ApplicationOptions<T>): CoreApplication<T>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "inline-fragment",
        "verificationNotes": "Partial inline TypeScript fragment without module imports"
      }
    },
    {
      "list": [
        "**`configuration`** (`ConfigurationDefinition<T>`, **required**): Validated before providers start.",
        "**`features`**, **`providers`**, **`overrides`**: Feature modules, top-level providers, and test replacements.",
        "**`initialize`** (`(context: ApplicationInitializationContext<T>) => Promise<void> | void`): Startup hook receiving `configuration`, `ApplicationContainer`, `registerResource`, and compiled `routes`.",
        "**`logger`** (`CoreLogger`, optional): Core diagnostic logger.",
        "**`rollbackTimeoutMs`** (`number`, default: `10_000`) & **`shutdownTimeoutMs`** (`number`, default: `10_000`): Must be finite non-negative numbers (`RangeError` otherwise)."
      ]
    },
    {
      "title": "`isLifecycleTransitionAllowed` (`@rovixjs-internal/core`)",
      "headingLevel": 3,
      "text": "**File:** `src/check-transitions.ts`",
      "code": {
        "id": "application-lifecycle-code-6",
        "language": "typescript",
        "filename": "src/check-transitions.ts",
        "content": "import { isLifecycleTransitionAllowed } from \"@rovixjs-internal/core\";\n\nconsole.log(isLifecycleTransitionAllowed(\"created\", \"initializing\")); // true\nconsole.log(isLifecycleTransitionAllowed(\"ready\", \"shuttingDown\")); // true\nconsole.log(isLifecycleTransitionAllowed(\"stopped\", \"initializing\")); // false",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "Properties & Methods on `CoreApplication<T>`",
      "headingLevel": 3,
      "list": [
        "`app.state`: `\"created\" | \"initializing\" | \"ready\" | \"shuttingDown\" | \"stopped\" | \"failed\"`.",
        "`app.configuration`: `ConfigurationSnapshot<T> | undefined`.",
        "`app.container`: `ApplicationContainer | undefined`.",
        "`app.routes`: `readonly CompiledFeatureRoute[]`.",
        "`app.failure`: `ApplicationInitializationError | ApplicationShutdownError | undefined`.",
        "`app.initialize(): Promise<void>`: Transitions `\"created\" -> \"initializing\" -> \"ready\"` (or rolls back into `\"failed\"`). Note: Internal `ResourceManager` enforces valid resource names (`1–128` chars, no ASCII control characters) and aborts cleanup with `AbortSignal` on timeout.",
        "`app.shutdown(): Promise<void>` (and `app.close(signal?)` on `NodeHttpApplication`): Coalesces concurrent shutdown callers, disposes in LIFO order, resolves cleanly if already `\"stopped\"`."
      ]
    },
    {
      "title": "5. Practical Examples"
    },
    {
      "title": "Example 1: Automatic Startup Rollback Proof",
      "headingLevel": 3,
      "text": "**File:** `src/rollback-demo.ts`",
      "code": {
        "id": "application-lifecycle-code-7",
        "language": "typescript",
        "filename": "src/rollback-demo.ts",
        "content": "import { ApplicationInitializationError, createApplication } from \"@rovixjs-internal/core\";\n\nconst log: string[] = [];\n\nconst app = createApplication({\n  configuration: { input: {}, validate: (v) => v },\n  initialize(context) {\n    context.registerResource({\n      name: \"primary-cache\",\n      dispose() {\n        log.push(\"rolled-back:primary-cache\");\n      },\n    });\n    log.push(\"registered:primary-cache\");\n    throw new Error(\"Upstream license check failed\");\n  },\n});\n\ntry {\n  await app.initialize();\n} catch (error) {\n  console.log(\"Is init error:\", error instanceof ApplicationInitializationError);\n  console.log(\"App state:\", app.state); // \"failed\"\n  console.log(\"Rollback log:\", log);\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "Example 2: Explicit Signal Shutdown & Readiness Probe",
      "headingLevel": 3,
      "text": "**File:** `src/signal-shutdown.ts`",
      "code": {
        "id": "application-lifecycle-code-8",
        "language": "typescript",
        "filename": "src/signal-shutdown.ts",
        "content": "import { createApplication } from \"@rovixjs-internal/node\";\n\nconst app = createApplication({ shutdownTimeoutMs: 5_000 });\n\napp.get(\"/health/live\", (ctx) => ctx.json({ status: \"ok\" }));\n\napp.get(\"/health/ready\", (ctx) => {\n  const ready = app.state === \"ready\" && app.server.state === \"listening\";\n  return ctx.json({ ready, coreState: app.state, httpState: app.server.state }, ready ? 200 : 503);\n});\n\nconst addr = await app.listen(0, \"127.0.0.1\");\nconsole.log(`Listening on http://${addr.host}:${String(addr.port)} (${app.state})`);\n\nconst handleSignal = (): void => {\n  void app.shutdown().then(() => {\n    console.log(\"Shutdown complete:\", app.state);\n  });\n};\n\nprocess.once(\"SIGINT\", handleSignal);\nprocess.once(\"SIGTERM\", handleSignal);",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "6. Practice: Progressive Exercises"
    },
    {
      "title": "Exercise 1 (Beginner): Ordered Resource Cleanup",
      "headingLevel": 3,
      "list": [
        "**Objective**: Verify reverse disposal order for multiple registered resources.",
        "**Requirements**:",
        "Register `\"first-resource\"` and `\"second-resource\"` in `initialize(context)`.",
        "Push resource names into an array inside each `dispose()`.",
        "Call `initialize()` then `shutdown()` and verify `[\"second-resource\", \"first-resource\"]`.",
        "**Suggested File**: `src/exercises/ex1-reverse-cleanup.ts`"
      ],
      "listItems": [
        {
          "text": "**Objective**: Verify reverse disposal order for multiple registered resources."
        },
        {
          "text": "**Requirements**:",
          "children": [
            "Register `\"first-resource\"` and `\"second-resource\"` in `initialize(context)`.",
            "Push resource names into an array inside each `dispose()`.",
            "Call `initialize()` then `shutdown()` and verify `[\"second-resource\", \"first-resource\"]`."
          ],
          "childrenOrdered": true
        },
        {
          "text": "**Suggested File**: `src/exercises/ex1-reverse-cleanup.ts`"
        }
      ]
    },
    {
      "title": "Exercise 2 (Intermediate): Cooperative `AbortSignal` Deadline",
      "headingLevel": 3,
      "list": [
        "**Objective**: Observe timeout cancellation when a slow resource refuses to close.",
        "**Requirements**:",
        "Set `shutdownTimeoutMs: 50`.",
        "Register a resource whose `dispose(signal)` resolves only when `signal.addEventListener(\"abort\", ...)` fires.",
        "Verify `await app.shutdown()` rejects with `ApplicationShutdownError` and sets `app.state === \"failed\"`.",
        "**Suggested File**: `src/exercises/ex2-abort-timeout.ts`"
      ],
      "listItems": [
        {
          "text": "**Objective**: Observe timeout cancellation when a slow resource refuses to close."
        },
        {
          "text": "**Requirements**:",
          "children": [
            "Set `shutdownTimeoutMs: 50`.",
            "Register a resource whose `dispose(signal)` resolves only when `signal.addEventListener(\"abort\", ...)` fires.",
            "Verify `await app.shutdown()` rejects with `ApplicationShutdownError` and sets `app.state === \"failed\"`."
          ],
          "childrenOrdered": true
        },
        {
          "text": "**Suggested File**: `src/exercises/ex2-abort-timeout.ts`"
        }
      ]
    },
    {
      "details": {
        "summary": "Solutions for Exercises 1 and 2",
        "sections": [
          {
            "text": "**File:** `src/exercises/ex1-reverse-cleanup.ts`",
            "code": {
              "id": "application-lifecycle-code-9",
              "language": "typescript",
              "filename": "src/exercises/ex1-reverse-cleanup.ts",
              "content": "import { createApplication } from \"@rovixjs-internal/core\";\n\nconst disposed: string[] = [];\n\nconst app = createApplication({\n  configuration: { input: {}, validate: (v) => v },\n  initialize(context) {\n    context.registerResource({\n      name: \"first-resource\",\n      dispose() {\n        disposed.push(\"first-resource\");\n      },\n    });\n    context.registerResource({\n      name: \"second-resource\",\n      dispose() {\n        disposed.push(\"second-resource\");\n      },\n    });\n  },\n});\n\nawait app.initialize();\nawait app.shutdown();\nconsole.log(\"Dispose order:\", disposed);",
              "executable": true,
              "verificationType": "execute",
              "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
            }
          },
          {
            "text": "**File:** `src/exercises/ex2-abort-timeout.ts`",
            "code": {
              "id": "application-lifecycle-code-10",
              "language": "typescript",
              "filename": "src/exercises/ex2-abort-timeout.ts",
              "content": "import { ApplicationShutdownError, createApplication } from \"@rovixjs-internal/core\";\n\nconst app = createApplication({\n  configuration: { input: {}, validate: (v) => v },\n  shutdownTimeoutMs: 50,\n  initialize(context) {\n    context.registerResource({\n      name: \"hanging-worker\",\n      dispose(signal) {\n        return new Promise<void>((resolve) => {\n          signal.addEventListener(\"abort\", () => {\n            console.log(\"AbortSignal received by hanging-worker\");\n            resolve();\n          });\n        });\n      },\n    });\n  },\n});\n\nawait app.initialize();\ntry {\n  await app.shutdown();\n} catch (error) {\n  console.log(\"Shutdown error:\", error instanceof ApplicationShutdownError);\n  console.log(\"App state:\", app.state);\n}",
              "executable": true,
              "verificationType": "execute",
              "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
            }
          }
        ]
      }
    },
    {
      "title": "7. Build: Worker and Graceful HTTP Drain Service Mini-Project"
    },
    {
      "title": "Objective",
      "headingLevel": 3,
      "text": "Manage an interval worker via `context.registerResource` inside a Node HTTP API so both startup and graceful shutdown leave zero leaked timers or open sockets."
    },
    {
      "title": "Directory Structure",
      "headingLevel": 3,
      "code": {
        "id": "application-lifecycle-code-11",
        "language": "text",
        "content": "graceful-service/\n└── src/\n    ├── telemetry-worker.ts\n    └── server.ts",
        "executable": false,
        "verificationType": "none",
        "skipReason": "non-code-artifact",
        "verificationNotes": "Configuration, template, diagram, or terminal output illustration"
      }
    },
    {
      "title": "Complete Source Files",
      "headingLevel": 3,
      "text": "**File:** `src/telemetry-worker.ts`",
      "code": {
        "id": "application-lifecycle-code-12",
        "language": "typescript",
        "filename": "src/telemetry-worker.ts",
        "content": "import type { DisposableResource } from \"@rovixjs-internal/core\";\n\nexport interface TelemetryWorker {\n  readonly resource: DisposableResource;\n  recordRequest(): void;\n  snapshot(): { readonly totalRequests: number; readonly stopped: boolean };\n}\n\nexport function createTelemetryWorker(): TelemetryWorker {\n  let totalRequests = 0;\n  let stopped = false;\n\n  const timer = setInterval(() => {\n    // Periodic flush simulation\n  }, 30_000);\n  timer.unref();\n\n  return {\n    resource: {\n      name: \"telemetry-flush-worker\",\n      dispose() {\n        stopped = true;\n        clearInterval(timer);\n      },\n    },\n    recordRequest() {\n      totalRequests += 1;\n    },\n    snapshot() {\n      return { totalRequests, stopped };\n    },\n  };\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**File:** `src/server.ts`",
      "code": {
        "id": "application-lifecycle-code-13",
        "language": "typescript",
        "filename": "src/server.ts",
        "content": "import { createApplication } from \"@rovixjs-internal/node\";\nimport { createTelemetryWorker } from \"./telemetry-worker.js\";\n\nconst worker = createTelemetryWorker();\n\nconst app = createApplication({\n  shutdownTimeoutMs: 2_000,\n  initialize(context) {\n    context.registerResource(worker.resource);\n  },\n});\n\napp.get(\"/work\", (ctx) => {\n  worker.recordRequest();\n  return ctx.json({\n    appState: app.state,\n    metrics: worker.snapshot(),\n  });\n});\n\nconst address = await app.listen(0, \"127.0.0.1\");\nconst baseUrl = `http://${address.host}:${String(address.port)}`;\n\nconst res1 = await fetch(`${baseUrl}/work`);\nconst res2 = await fetch(`${baseUrl}/work`);\nconsole.log(\"GET #1:\", res1.status, await res1.json());\nconsole.log(\"GET #2:\", res2.status, await res2.json());\n\nawait app.shutdown();\nconsole.log(\"After shutdown -> state:\", app.state, \"worker:\", worker.snapshot());",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "text": "Expected output:",
      "code": {
        "id": "application-lifecycle-code-14",
        "language": "text",
        "content": "GET #1: 200 { appState: 'ready', metrics: { totalRequests: 1, stopped: false } }\nGET #2: 200 { appState: 'ready', metrics: { totalRequests: 2, stopped: false } }\nAfter shutdown -> state: stopped worker: { totalRequests: 2, stopped: true }",
        "executable": false,
        "verificationType": "none",
        "skipReason": "non-code-artifact",
        "verificationNotes": "Configuration, template, diagram, or terminal output illustration"
      }
    },
    {
      "title": "8. Common Mistakes & Troubleshooting",
      "table": {
        "headers": [
          "Symptom",
          "Likely Cause",
          "Solution"
        ],
        "rows": [
          [
            "Checking `app.state === \"running\"` or calling `app.start()`",
            "Neither `\"running\"` nor `app.start()` exists",
            "Use `app.state === \"ready\" && app.server.state === \"listening\"` and `app.listen()` / `app.initialize()`."
          ],
          [
            "`ResourceRegistrationError` during shutdown",
            "Calling `registerResource` inside a `dispose` callback or late task",
            "Register all resources during `initialize` or provider startup."
          ],
          [
            "`LifecycleStateError: Cannot initialize ... stopped`",
            "Calling `app.initialize()` on an already stopped instance",
            "Instantiate a fresh `createApplication(...)` when restarting across tests."
          ],
          [
            "Process hangs after `await app.shutdown()`",
            "Active `setInterval` not cleared on shutdown",
            "Clear timers inside `resource.dispose()` (and call `.unref()`)."
          ],
          [
            "Mutating routes after startup fails",
            "Calling `app.get(...)` or `app.use(...)` after `initialize()`",
            "Declare all routes before `listen()` / `initialize()`."
          ]
        ]
      }
    },
    {
      "title": "9. Next Steps",
      "list": [
        "[Configuration](/docs/configuration) — Validate and freeze application configuration before `\"ready\"`.",
        "[Production Deployment](/docs/deployment) — Configure `/health/live`, `/health/ready`, and container termination grace periods."
      ]
    }
  ]
};

export default doc;
