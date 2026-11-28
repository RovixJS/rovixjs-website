// AUTO-GENERATED from docs/getting-started/QUICKSTART.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "getting-started",
  "title": "Getting Started",
  "section": "Getting Started",
  "description": "Quick start guide to scaffolding a RovixJS service, defining routes with single-argument HandlerContext, starting with app.listen(), and verifying endpoints.",
  "keywords": [
    "quickstart",
    "getting started",
    "hello world",
    "createNodeHttpApplication",
    "listen"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-learn-introduction-to-rovixjs",
      "text": "1. Learn: Introduction to RovixJS",
      "level": 2
    },
    {
      "id": "2-understand-core-mental-model-&-request-flow",
      "text": "2. Understand: Core Mental Model & Request Flow",
      "level": 2
    },
    {
      "id": "internal-initialization-order",
      "text": "Internal Initialization Order",
      "level": 3
    },
    {
      "id": "3-quick-start",
      "text": "3. Quick Start",
      "level": 2
    },
    {
      "id": "quick-start-via-cli",
      "text": "Quick Start via CLI",
      "level": 3
    },
    {
      "id": "minimal-http-server-in-typescript",
      "text": "Minimal HTTP Server in TypeScript",
      "level": 3
    },
    {
      "id": "run-&-verify",
      "text": "Run & Verify",
      "level": 3
    },
    {
      "id": "expected-output",
      "text": "Expected Output",
      "level": 3
    },
    {
      "id": "4-explore-api-choosing-createapplication-&-key-options",
      "text": "4. Explore API: Choosing `createApplication` & Key Options",
      "level": 2
    },
    {
      "id": "createapplication-@rovixjs-internalnode",
      "text": "`createApplication` (`@rovixjs-internal/node`)",
      "level": 3
    },
    {
      "id": "5-practical-example-params-queries-bodies-&-rfc-7807-errors",
      "text": "5. Practical Example: Params, Queries, Bodies & RFC 7807 Errors",
      "level": 2
    },
    {
      "id": "6-practice-progressive-exercises",
      "text": "6. Practice: Progressive Exercises",
      "level": 2
    },
    {
      "id": "exercise-1-beginner-status-&-uptime-endpoint",
      "text": "Exercise 1 (Beginner): Status & Uptime Endpoint",
      "level": 3
    },
    {
      "id": "exercise-2-intermediate-in-memory-note-lookup-with-404-errors",
      "text": "Exercise 2 (Intermediate): In-Memory Note Lookup with 404 Errors",
      "level": 3
    },
    {
      "id": "7-build-greeting-and-health-api-mini-project",
      "text": "7. Build: Greeting and Health API Mini-Project",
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
      "id": "design-decisions-&-verify",
      "text": "Design Decisions & Verify",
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
    },
    {
      "id": "understanding-generated-files-scripts-and-common-beginner-mistakes",
      "text": "Understanding Generated Files, Scripts, and Common Beginner Mistakes",
      "level": 2
    },
    {
      "id": "what-create-rovixjs-generates-in-the-minimal-starter",
      "text": "What `create-rovixjs` Generates in the Minimal Starter",
      "level": 3
    },
    {
      "id": "using-when-forwarding-flags-through-npm-create",
      "text": "Using `--` When Forwarding Flags Through `npm create`",
      "level": 3
    },
    {
      "id": "typescript-vs-javascript-usage",
      "text": "TypeScript vs. JavaScript Usage",
      "level": 3
    },
    {
      "id": "five-common-beginner-mistakes",
      "text": "Five Common Beginner Mistakes",
      "level": 3
    }
  ],
  "sections": [
    {
      "title": "1. Learn: Introduction to RovixJS",
      "text": "**RovixJS** is a strict TypeScript backend framework designed directly for **Node.js**. Instead of hiding HTTP and lifecycle mechanics behind decorators (`@Controller`, `@Injectable`) or runtime reflection (`reflect-metadata`), RovixJS precompiles your routes and dependency graph at startup and exposes clean functional and class-based APIs over standard Node.js streams."
    },
    {
      "text": "Use this guide when you are:",
      "list": [
        "Creating your first HTTP server in RovixJS.",
        "Learning how requests, routes, responses, and shutdown work together.",
        "Deciding between scaffolding via `create-rovixjs` or assembling a server manually from workspace packages."
      ]
    },
    {
      "callout": {
        "type": "note",
        "text": "**Workspace Package Imports**: Runnable examples on this documentation site use `@rovixjs-internal/*` imports (matching local workspace packages and the default `create-rovixjs` scope). See [Package Identity & Status](/docs/package-identity) for how `@rovixjs-internal/*` maps to the planned public `@rovixjs/*` scope."
      }
    },
    {
      "title": "2. Understand: Core Mental Model & Request Flow",
      "text": "A RovixJS HTTP service connects three layers cleanly:",
      "code": {
        "id": "getting-started-code-1",
        "language": "text",
        "content": "  Node.js Socket (IncomingMessage / ServerResponse)\n         │\n         ▼\n  @rovixjs-internal/node   ──  Normalizes HTTP requests, manages listen/close, catches errors as RFC 7807 JSON\n         │\n         ▼\n  @rovixjs-internal/router ──  Matches routes in a precompiled radix trie and builds frozen RouteContext\n         │\n         ▼\n  Your Handler / Feature   ──  Reads params/query/body and returns HttpResponse (ctx.json, ctx.text, etc.)",
        "executable": false,
        "verificationType": "none",
        "skipReason": "non-code-artifact",
        "verificationNotes": "Configuration, template, diagram, or terminal output illustration"
      }
    },
    {
      "text": "Key beginner takeaways:",
      "list": [
        "**Handlers return `HttpResponse` objects**: Rather than mutating an Express `res` object with `res.send()`, you return `ctx.json(...)`, `ctx.text(...)`, or `HttpResponse.json(...)`.",
        "**Lifecycles are explicit**: Calling `await app.listen(port, host)` initializes configuration, compiles routes, and starts the socket server. Calling `await app.shutdown()` drains active HTTP connections and closes resources cleanly in reverse registration order.",
        "**Zero magic globals**: All configuration, providers, routes, and sockets belong to the `app` instance returned by `createApplication()`."
      ],
      "listOrdered": true
    },
    {
      "title": "Internal Initialization Order",
      "headingLevel": 3,
      "list": [
        "**Before `listen()` or `initialize()`**: `createApplication(...)` constructs the Core application, route registry, and Node HTTP server adapter **without opening a socket**. `app.state` is `\"created\"`, and `app.server.state` is `\"idle\"`.",
        "**`await app.listen(port, host)`**: Because `app.state === \"created\"`, `listen()` automatically runs `app.initialize()`. Inside `initialize()`, Core validates configuration, builds the DI provider graph, compiles routes into method-indexed radix tries, runs custom `initialize` hooks, binds the TCP socket, and only then transitions `app.state` to `\"ready\"`.",
        "**Request dispatch**: Each incoming Node `IncomingMessage` is wrapped into a read-only `NodeHttpRequest` with a client disconnect `AbortSignal` and routed through global middleware and precompiled handlers. Uncaught `HttpError` instances are automatically serialized as RFC 7807 `application/problem+json`.",
        "**Graceful shutdown**: Calling `await app.shutdown()` transitions Core to `\"shuttingDown\"`, stops accepting new TCP connections, drains active responses, disposes registered resources in reverse order, and transitions Core to `\"stopped\"` (`app.server.state === \"closed\"`)."
      ],
      "listOrdered": true
    },
    {
      "title": "3. Quick Start"
    },
    {
      "title": "Quick Start via CLI",
      "headingLevel": 3,
      "text": "The fastest way to bootstrap a full starter project (including configuration snapshots, health probes `/health/live` and `/health/ready`, `observability()`, and Vitest tests) is with `create-rovixjs`:",
      "code": {
        "id": "getting-started-code-2",
        "language": "bash",
        "content": "node /path/to/rovixjs/packages/create-rovixjs/bin/create-rovixjs.js hello-rovix \\\n  --starter minimal \\\n  --skip-install \\\n  --package-scope @rovixjs-internal \\\n  --yes",
        "executable": false,
        "verificationType": "cli",
        "verificationNotes": "Verified against live CLI parser, execution, and help output"
      }
    },
    {
      "text": "See [Installation & Setup](/docs/installation) and [CLI & Generators](/docs/cli) for full starter trees, database options, and tarball linking."
    },
    {
      "title": "Minimal HTTP Server in TypeScript",
      "headingLevel": 3,
      "text": "You can also create a standalone server in one TypeScript file using `createApplication` (an alias of `createNodeHttpApplication`) from `@rovixjs-internal/node`:"
    },
    {
      "text": "**File:** `src/quick-start.ts`",
      "code": {
        "id": "getting-started-code-3",
        "language": "typescript",
        "filename": "src/quick-start.ts",
        "content": "import { createApplication } from \"@rovixjs-internal/node\";\n\nconst app = createApplication({\n  bodyParser: true,\n});\n\napp.get(\"/hello\", (ctx) => {\n  return ctx.json({\n    framework: \"RovixJS\",\n    message: \"Hello from your first RovixJS endpoint!\",\n  });\n});\n\napp.get(\"/users/:id\", (ctx) => {\n  const userId = ctx.getParam(\"id\");\n  const role = ctx.getQuery(\"role\") ?? \"member\";\n  return ctx.json({ userId, role });\n});\n\nconst address = await app.listen(3000, \"127.0.0.1\");\nconsole.log(`Server running at http://${address.host}:${String(address.port)}`);\n\n// Attach explicit OS shutdown handlers in server entry points\nconst shutdown = async (): Promise<void> => {\n  await app.shutdown();\n};\nprocess.once(\"SIGINT\", () => void shutdown());\nprocess.once(\"SIGTERM\", () => void shutdown());",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "Run & Verify",
      "headingLevel": 3,
      "text": "Compile with TypeScript (`NodeNext` ESM) and execute with Node.js:",
      "code": {
        "id": "getting-started-code-4",
        "language": "bash",
        "content": "npx tsc --module NodeNext --moduleResolution NodeNext --target ES2022 src/quick-start.ts\nnode src/quick-start.js",
        "executable": false,
        "verificationType": "none",
        "skipReason": "shell-workflow",
        "verificationNotes": "Shell/curl/container workflow reference command"
      }
    },
    {
      "text": "In a second terminal, query both routes:",
      "code": {
        "id": "getting-started-code-5",
        "language": "bash",
        "content": "curl -s http://127.0.0.1:3000/hello\ncurl -s \"http://127.0.0.1:3000/users/42?role=admin\"",
        "executable": false,
        "verificationType": "none",
        "skipReason": "shell-workflow",
        "verificationNotes": "Shell/curl/container workflow reference command"
      }
    },
    {
      "title": "Expected Output",
      "headingLevel": 3,
      "code": {
        "id": "getting-started-code-6",
        "language": "text",
        "content": "{\"framework\":\"RovixJS\",\"message\":\"Hello from your first RovixJS endpoint!\"}\n{\"userId\":\"42\",\"role\":\"admin\"}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "non-code-artifact",
        "verificationNotes": "Configuration, template, diagram, or terminal output illustration"
      }
    },
    {
      "title": "4. Explore API: Choosing `createApplication` & Key Options",
      "text": "Two functions share the name `createApplication` in RovixJS — picking the right package entry point matters:",
      "table": {
        "headers": [
          "Package",
          "Exported Function",
          "Starts HTTP Server?",
          "Configuration Required?"
        ],
        "rows": [
          [
            "`@rovixjs-internal/node`",
            "`createApplication` (`createNodeHttpApplication`)",
            "**Yes** (`listen`)",
            "No (defaults provided)"
          ],
          [
            "`@rovixjs-internal/core`",
            "`createApplication`",
            "No (engine-free)",
            "**Yes**"
          ]
        ]
      }
    },
    {
      "text": "For HTTP web APIs and REST services, import `createApplication` from `@rovixjs-internal/node`."
    },
    {
      "title": "`createApplication` (`@rovixjs-internal/node`)",
      "headingLevel": 3,
      "text": "Creates a Node.js HTTP application combining Core lifecycle/DI ownership, precompiled routing, RFC 7807 error handling, and graceful socket drain.",
      "code": {
        "id": "getting-started-code-7",
        "language": "typescript",
        "filename": "getting-started-7.ts",
        "content": "export function createNodeHttpApplication<T = unknown>(\n  options?: NodeHttpApplicationOptions<T>,\n): NodeHttpApplication<T>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "inline-fragment",
        "verificationNotes": "Partial inline TypeScript fragment without module imports"
      }
    },
    {
      "list": [
        "**Key Options (`NodeHttpApplicationOptions<T>`)**:",
        "`bodyParser` (`boolean | BodyParserOptions`, default: `false`): Enables lazy caching body parsing middleware globally when set to `true` or an options object.",
        "`configuration` (`ConfigurationDefinition<T>`, optional): Validated configuration snapshot schema (defaults to `{ validate: () => ({}) }`).",
        "`features` (`readonly FeatureDefinition[]`, optional): Feature modules providing scoped DI services and feature routes.",
        "`providers` (`readonly (ClassConstructor | ProviderDefinition)[]`, optional): Top-level DI providers.",
        "`routes` (`(routes: RouteRegistry<NodeHttpRequest>) => void`, optional): Declarative route callback executed prior to compilation.",
        "`observability` (`RouteMiddleware | HttpMiddleware`, optional): Telemetry middleware returned by `observability()` from `@rovixjs-internal/observability`.",
        "`rollbackTimeoutMs` (`number`, default: `10_000`): Bounded startup failure rollback timeout in milliseconds.",
        "`shutdownTimeoutMs` (`number`, default: `10_000`): Graceful shutdown deadline in milliseconds.",
        "**Returns**: Frozen `NodeHttpApplication<T>` instance exposing fluent route registration (`get`, `post`, `put`, `patch`, `delete`, `group`, `use`, `controller`), lifecycle methods (`initialize`, `listen`, `shutdown`, `close`), state accessors (`app.state`, `app.server.state`), and in-memory request dispatch (`app.handle`)."
      ],
      "listItems": [
        {
          "text": "**Key Options (`NodeHttpApplicationOptions<T>`)**:",
          "children": [
            "`bodyParser` (`boolean | BodyParserOptions`, default: `false`): Enables lazy caching body parsing middleware globally when set to `true` or an options object.",
            "`configuration` (`ConfigurationDefinition<T>`, optional): Validated configuration snapshot schema (defaults to `{ validate: () => ({}) }`).",
            "`features` (`readonly FeatureDefinition[]`, optional): Feature modules providing scoped DI services and feature routes.",
            "`providers` (`readonly (ClassConstructor | ProviderDefinition)[]`, optional): Top-level DI providers.",
            "`routes` (`(routes: RouteRegistry<NodeHttpRequest>) => void`, optional): Declarative route callback executed prior to compilation.",
            "`observability` (`RouteMiddleware | HttpMiddleware`, optional): Telemetry middleware returned by `observability()` from `@rovixjs-internal/observability`.",
            "`rollbackTimeoutMs` (`number`, default: `10_000`): Bounded startup failure rollback timeout in milliseconds.",
            "`shutdownTimeoutMs` (`number`, default: `10_000`): Graceful shutdown deadline in milliseconds."
          ]
        },
        {
          "text": "**Returns**: Frozen `NodeHttpApplication<T>` instance exposing fluent route registration (`get`, `post`, `put`, `patch`, `delete`, `group`, `use`, `controller`), lifecycle methods (`initialize`, `listen`, `shutdown`, `close`), state accessors (`app.state`, `app.server.state`), and in-memory request dispatch (`app.handle`)."
        }
      ]
    },
    {
      "callout": {
        "type": "important",
        "text": "If you pass a custom raw `options.handler` function to `createNodeHttpApplication`, incoming requests bypass the internal router completely — `options.observability`, `options.bodyParser`, `app.use(...)`, `app.get(...)`, and `features[].routes` do **not** run automatically in custom-handler mode."
      }
    },
    {
      "title": "5. Practical Example: Params, Queries, Bodies & RFC 7807 Errors",
      "text": "This helper builds an echo application demonstrating single-argument `ctx` inspection, JSON parsing, plain-text vs JSON negotiation, and typed `BadRequestError` serialization:"
    },
    {
      "text": "**File:** `src/echo-app.ts`",
      "code": {
        "id": "getting-started-code-8",
        "language": "typescript",
        "filename": "src/echo-app.ts",
        "content": "import { BadRequestError, createApplication } from \"@rovixjs-internal/node\";\n\ninterface GreetingInput {\n  readonly name?: unknown;\n  readonly uppercase?: unknown;\n}\n\nexport function buildEchoApp() {\n  const app = createApplication({ bodyParser: true });\n\n  app.post(\"/api/echo/:channel\", async (ctx) => {\n    const channel = ctx.getParam(\"channel\") ?? \"general\";\n    const format = ctx.getQuery(\"format\") ?? \"json\";\n    const payload = await ctx.readJson<GreetingInput>();\n\n    if (typeof payload?.name !== \"string\" || payload.name.trim().length === 0) {\n      throw new BadRequestError(\"Field 'name' must be a non-empty string.\");\n    }\n\n    const rawGreeting = `Hello, ${payload.name.trim()} on #${channel}!`;\n    const message = payload.uppercase === true ? rawGreeting.toUpperCase() : rawGreeting;\n\n    if (format === \"text\") {\n      return ctx.text(message, 200);\n    }\n\n    return ctx.json({ channel, message }, 201);\n  });\n\n  return app;\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "Throwing `BadRequestError` is automatically caught by `@rovixjs-internal/node`'s default `createHttpErrorHandler` and formatted as RFC 7807 `application/problem+json` with status `400`."
    },
    {
      "title": "6. Practice: Progressive Exercises",
      "text": "Complete both exercises before opening the solutions below."
    },
    {
      "title": "Exercise 1 (Beginner): Status & Uptime Endpoint",
      "headingLevel": 3,
      "list": [
        "**Objective**: Create an application exposing `GET /ping` and `GET /status`.",
        "**Requirements**:",
        "`GET /ping` returns plain text `\"pong\"` with HTTP `200` via `ctx.text(...)`.",
        "`GET /status` returns JSON `{ service: \"starter-api\", status: \"healthy\" }` with header `x-service-mode: learning`.",
        "**Suggested File**: `src/exercises/ex1-status.ts`",
        "**Verification**: Start on ephemeral port `0` (`await app.listen(0, \"127.0.0.1\")`), call `fetch`, assert status, body, and header, then call `await app.shutdown()`."
      ],
      "listItems": [
        {
          "text": "**Objective**: Create an application exposing `GET /ping` and `GET /status`."
        },
        {
          "text": "**Requirements**:",
          "children": [
            "`GET /ping` returns plain text `\"pong\"` with HTTP `200` via `ctx.text(...)`.",
            "`GET /status` returns JSON `{ service: \"starter-api\", status: \"healthy\" }` with header `x-service-mode: learning`."
          ],
          "childrenOrdered": true
        },
        {
          "text": "**Suggested File**: `src/exercises/ex1-status.ts`"
        },
        {
          "text": "**Verification**: Start on ephemeral port `0` (`await app.listen(0, \"127.0.0.1\")`), call `fetch`, assert status, body, and header, then call `await app.shutdown()`."
        }
      ]
    },
    {
      "title": "Exercise 2 (Intermediate): In-Memory Note Lookup with 404 Errors",
      "headingLevel": 3,
      "list": [
        "**Objective**: Build `GET /notes/:id` returning a note or throwing `NotFoundError`.",
        "**Requirements**:",
        "Store at least two hardcoded notes in a `Map<string, { id: string; title: string }>`.",
        "Look up `ctx.getParam(\"id\")`.",
        "Throw `new NotFoundError(\\`Note \"\\${id}\" was not found.\\`)` when absent.",
        "Verify both existing (`200`) and missing (`404`) IDs over HTTP or `app.handle(...)`.",
        "**Suggested File**: `src/exercises/ex2-notes.ts`"
      ],
      "listItems": [
        {
          "text": "**Objective**: Build `GET /notes/:id` returning a note or throwing `NotFoundError`."
        },
        {
          "text": "**Requirements**:",
          "children": [
            "Store at least two hardcoded notes in a `Map<string, { id: string; title: string }>`.",
            "Look up `ctx.getParam(\"id\")`.",
            "Throw `new NotFoundError(\\`Note \"\\${id}\" was not found.\\`)` when absent.",
            "Verify both existing (`200`) and missing (`404`) IDs over HTTP or `app.handle(...)`."
          ],
          "childrenOrdered": true
        },
        {
          "text": "**Suggested File**: `src/exercises/ex2-notes.ts`"
        }
      ]
    },
    {
      "details": {
        "summary": "Solutions for Exercises 1 and 2",
        "sections": [
          {
            "text": "**File:** `src/exercises/ex1-status.ts`",
            "code": {
              "id": "getting-started-code-9",
              "language": "typescript",
              "filename": "src/exercises/ex1-status.ts",
              "content": "import { createApplication } from \"@rovixjs-internal/node\";\n\nconst app = createApplication();\n\napp.get(\"/ping\", (ctx) => ctx.text(\"pong\"));\n\napp.get(\"/status\", (ctx) =>\n  ctx.json(\n    { service: \"starter-api\", status: \"healthy\" },\n    { statusCode: 200, headers: { \"x-service-mode\": \"learning\" } },\n  ),\n);\n\nconst address = await app.listen(0, \"127.0.0.1\");\nconst baseUrl = `http://${address.host}:${String(address.port)}`;\nconst pingRes = await fetch(`${baseUrl}/ping`);\nconst statusRes = await fetch(`${baseUrl}/status`);\n\nconsole.log(pingRes.status, await pingRes.text());\nconsole.log(statusRes.headers.get(\"x-service-mode\"), await statusRes.json());\n\nawait app.shutdown();",
              "executable": true,
              "verificationType": "execute",
              "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
            }
          },
          {
            "text": "**File:** `src/exercises/ex2-notes.ts`",
            "code": {
              "id": "getting-started-code-10",
              "language": "typescript",
              "filename": "src/exercises/ex2-notes.ts",
              "content": "import { NotFoundError, createApplication } from \"@rovixjs-internal/node\";\n\nconst notes = new Map([\n  [\"1\", { id: \"1\", title: \"Read Getting Started\" }],\n  [\"2\", { id: \"2\", title: \"Build Greeting API\" }],\n]);\n\nconst app = createApplication();\n\napp.get(\"/notes/:id\", (ctx) => {\n  const id = ctx.getParam(\"id\") ?? \"\";\n  const note = notes.get(id);\n  if (note === undefined) {\n    throw new NotFoundError(`Note \"${id}\" was not found.`);\n  }\n  return ctx.json(note);\n});\n\nconst address = await app.listen(0, \"127.0.0.1\");\nconst baseUrl = `http://${address.host}:${String(address.port)}`;\nconsole.log(\"Found:\", (await fetch(`${baseUrl}/notes/1`)).status);\nconsole.log(\"Missing:\", (await fetch(`${baseUrl}/notes/999`)).status);\nawait app.shutdown();",
              "executable": true,
              "verificationType": "execute",
              "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
            }
          }
        ]
      }
    },
    {
      "title": "7. Build: Greeting and Health API Mini-Project"
    },
    {
      "title": "Objective",
      "headingLevel": 3,
      "text": "Build a cohesive two-file HTTP API supporting:",
      "list": [
        "`GET /health` — Service health probe returning service status.",
        "`GET /greet/:name` — Personalized greeting supporting `?tone=formal|casual`.",
        "`POST /greet` — JSON greeting creator validating `name`, mapping `language`, and returning `201 Created` (or RFC 7807 `400` on invalid input).",
        "Automated end-to-end verification using an OS-assigned ephemeral port (`0`) and clean `app.shutdown()`."
      ]
    },
    {
      "title": "Directory Structure",
      "headingLevel": 3,
      "code": {
        "id": "getting-started-code-11",
        "language": "text",
        "content": "greeting-api/\n└── src/\n    ├── greeting.routes.ts\n    └── main.ts",
        "executable": false,
        "verificationType": "none",
        "skipReason": "non-code-artifact",
        "verificationNotes": "Configuration, template, diagram, or terminal output illustration"
      }
    },
    {
      "title": "Complete Source Files",
      "headingLevel": 3,
      "text": "**File:** `src/greeting.routes.ts`",
      "code": {
        "id": "getting-started-code-12",
        "language": "typescript",
        "filename": "src/greeting.routes.ts",
        "content": "import { BadRequestError, type RouteRegistry } from \"@rovixjs-internal/node\";\n\ninterface CreateGreetingPayload {\n  readonly name?: unknown;\n  readonly language?: unknown;\n}\n\nconst greetingsByLanguage: Readonly<Record<string, string>> = Object.freeze({\n  en: \"Hello\",\n  es: \"Hola\",\n  fr: \"Bonjour\",\n});\n\nexport function registerGreetingRoutes(routes: RouteRegistry): void {\n  routes.get(\"/health\", (ctx) => {\n    return ctx.json({\n      service: \"greeting-api\",\n      status: \"ok\",\n    });\n  });\n\n  routes.get(\"/greet/:name\", (ctx) => {\n    const name = ctx.getParam(\"name\");\n    if (name === undefined || name.trim().length === 0) {\n      throw new BadRequestError(\"Route parameter 'name' is required.\");\n    }\n\n    const tone = ctx.getQuery(\"tone\") ?? \"casual\";\n    const message = tone === \"formal\" ? `Good day, ${name}.` : `Hey ${name}!`;\n\n    return ctx.json({ message, tone });\n  });\n\n  routes.post(\"/greet\", async (ctx) => {\n    const body = await ctx.readJson<CreateGreetingPayload>();\n    if (typeof body?.name !== \"string\" || body.name.trim().length === 0) {\n      throw new BadRequestError(\"JSON body field 'name' must be a non-empty string.\");\n    }\n\n    const lang = typeof body.language === \"string\" ? body.language : \"en\";\n    const prefix = greetingsByLanguage[lang] ?? greetingsByLanguage[\"en\"] ?? \"Hello\";\n\n    return ctx.json(\n      {\n        greeting: `${prefix}, ${body.name.trim()}!`,\n        language: lang in greetingsByLanguage ? lang : \"en\",\n      },\n      201,\n    );\n  });\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**File:** `src/main.ts`",
      "code": {
        "id": "getting-started-code-13",
        "language": "typescript",
        "filename": "src/main.ts",
        "content": "import { createApplication } from \"@rovixjs-internal/node\";\nimport { registerGreetingRoutes } from \"./greeting.routes.js\";\n\nconst app = createApplication({\n  bodyParser: true,\n  routes: registerGreetingRoutes,\n});\n\nconst address = await app.listen(0, \"127.0.0.1\");\nconst baseUrl = `http://${address.host}:${String(address.port)}`;\n\ntry {\n  const healthRes = await fetch(`${baseUrl}/health`);\n  const formalRes = await fetch(`${baseUrl}/greet/Ada?tone=formal`);\n  const createRes = await fetch(`${baseUrl}/greet`, {\n    method: \"POST\",\n    headers: { \"content-type\": \"application/json\" },\n    body: JSON.stringify({ name: \"Grace\", language: \"fr\" }),\n  });\n  const invalidRes = await fetch(`${baseUrl}/greet`, {\n    method: \"POST\",\n    headers: { \"content-type\": \"application/json\" },\n    body: JSON.stringify({ name: \"\" }),\n  });\n\n  console.log(\"HEALTH:\", healthRes.status, await healthRes.json());\n  console.log(\"GET /greet/Ada:\", formalRes.status, await formalRes.json());\n  console.log(\"POST /greet:\", createRes.status, await createRes.json());\n  console.log(\"POST /greet (invalid):\", invalidRes.status, await invalidRes.json());\n} finally {\n  await app.shutdown();\n}",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "title": "Design Decisions & Verify",
      "headingLevel": 3,
      "list": [
        "Extracting `registerGreetingRoutes(routes)` allows unit tests (`app.handle`) and live servers to share exact route definitions cleanly.",
        "Passing port `0` during self-tests allocates a free OS ephemeral port automatically, eliminating `EADDRINUSE` races.",
        "Including `.js` on `\"./greeting.routes.js\"` satisfies strict `NodeNext` ESM resolution."
      ]
    },
    {
      "text": "Expected responses:",
      "list": [
        "`GET /health` → `200`, `{ \"service\": \"greeting-api\", \"status\": \"ok\" }`",
        "`GET /greet/Ada?tone=formal` → `200`, `{ \"message\": \"Good day, Ada.\", \"tone\": \"formal\" }`",
        "`POST /greet` (`{ \"name\": \"Grace\", \"language\": \"fr\" }`) → `201`, `{ \"greeting\": \"Bonjour, Grace!\", \"language\": \"fr\" }`",
        "`POST /greet` (`{ \"name\": \"\" }`) → `400`, Problem Details JSON with `\"code\": \"ROVIX_HTTP_BAD_REQUEST\"`"
      ]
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
            "Calling `app.start()` fails TypeScript compilation",
            "`app.start()` does not exist in RovixJS",
            "Use `await app.listen(port, host)` or `await app.initialize()`."
          ],
          [
            "Writing `(req, ctx) => ...` or checking `app.state === \"running\"`",
            "Handlers accept one `(ctx)` argument; `\"running\"` is not a Core state",
            "Read `ctx.request` on the single `ctx` argument and check `app.state === \"ready\" && app.server.state === \"listening\"`."
          ],
          [
            "`LifecycleStateError` when adding a route",
            "Calling `app.get(...)` after `await app.listen(...)` or `initialize()`",
            "Register all routes and middleware before calling `listen()` or `initialize()`."
          ],
          [
            "`ctx.readJson()` throws or `ctx.body` is undefined",
            "`ctx.readJson()` fails on non-JSON `Content-Type`, invalid JSON, oversized payload, or wrapped `feature.context` routes; `ctx.body` stays `undefined` without `bodyParser: true`",
            "Send `content-type: application/json` with valid JSON (`ctx.readJson()` reads the raw stream without `bodyParser: true`), use `readJsonBody(ctx.request)` in `feature.context` routes, or enable `bodyParser: true` when reading `ctx.body`."
          ],
          [
            "Node `ERR_MODULE_NOT_FOUND` on relative imports",
            "Missing `.js` suffix on TypeScript ESM import (`\"./greeting.routes\"`)",
            "Always append `.js` in relative TypeScript imports (`\"./greeting.routes.js\"`)."
          ],
          [
            "`createApplication` complains `configuration` missing",
            "Imported `createApplication` from `@rovixjs-internal/core` by mistake",
            "Import `createApplication` from `@rovixjs-internal/node` for HTTP servers."
          ]
        ]
      }
    },
    {
      "title": "9. Next Steps",
      "list": [
        "[Project Structure](/docs/project-structure) — Organize larger applications into config, features, controllers, and tests.",
        "[Application Lifecycle](/docs/application-lifecycle) — Understand Core states vs Node HTTP server states and shutdown draining.",
        "[HTTP Contracts & Error Handling](/docs/http-and-error-handling) — Explore `HttpResponse` helpers and custom RFC 7807 errors.",
        "[CLI & Generators](/docs/cli) — Scaffold production starters and domain modules automatically."
      ]
    },
    {
      "title": "Understanding Generated Files, Scripts, and Common Beginner Mistakes"
    },
    {
      "title": "What `create-rovixjs` Generates in the Minimal Starter",
      "headingLevel": 3,
      "table": {
        "headers": [
          "File",
          "Purpose"
        ],
        "rows": [
          [
            "`src/config.ts`",
            "Loads environment variables (`PORT`, `HOST`, `NODE_ENV`, `CORS_ORIGIN`) and validates them upfront"
          ],
          [
            "`src/app.ts`",
            "Pure factory constructing `createNodeHttpApplication` (no listening socket opened at import time)"
          ],
          [
            "`src/server.ts`",
            "Process bootstrap calling `await app.listen()` and registering `SIGINT`/`SIGTERM` shutdown hooks"
          ],
          [
            "`src/features/health/`",
            "`/health/live` and `/health/ready` endpoints plus isolated health tests"
          ],
          [
            "`src/features/greeting/`",
            "Starter `/api/greeting` feature demonstrating service injection + tests"
          ],
          [
            "`vitest.config.ts`, `tsconfig.json`",
            "Strict ESM TypeScript configuration (`NodeNext`, `strict: true`, `rootDir: \"./\"`) and test runner defaults"
          ]
        ]
      }
    },
    {
      "title": "Using `--` When Forwarding Flags Through `npm create`",
      "headingLevel": 3,
      "text": "With `npm`, flags meant for `create-rovixjs` require an explicit `--` separator; `pnpm` and `yarn` accept flags directly:",
      "code": {
        "id": "getting-started-code-14",
        "language": "bash",
        "content": "npm create rovixjs@latest my-api -- --starter minimal --skip-install\npnpm create rovixjs my-api --starter minimal --skip-install\nyarn create rovixjs my-api --starter minimal --skip-install",
        "executable": false,
        "verificationType": "none",
        "skipReason": "shell-workflow",
        "verificationNotes": "Shell/curl/container workflow reference command"
      }
    },
    {
      "text": "*(Note: `--no-install` is also accepted as an alias for `--skip-install`.)*"
    },
    {
      "title": "TypeScript vs. JavaScript Usage",
      "headingLevel": 3,
      "text": "RovixJS framework packages are compiled under strict settings (`strict: true`, `exactOptionalPropertyTypes: true`, `erasableSyntaxOnly: true`), and starter templates configure `\"strict\": true` with `\"module\": \"NodeNext\"` (you can also enable `\"erasableSyntaxOnly\": true` for native Node.js type stripping). While plain Node.js ESM JavaScript can import built `.js` entry points from `@rovixjs-internal/*`, you lose compile-time `Token<T>` checking and validated context inference, and generator templates (`create-rovixjs`, `rovix generate`) emit `.ts` files exclusively."
    },
    {
      "title": "Five Common Beginner Mistakes",
      "headingLevel": 3,
      "list": [
        "**Omitting `.js` in relative ESM TypeScript imports**: Under `\"moduleResolution\": \"NodeNext\"`, write `import { createApp } from \"./app.js\"`, even though the source file on disk is `src/app.ts`.",
        "**Opening sockets inside `src/app.ts`**: Keep `app.listen()` strictly inside `src/server.ts` so Vitest and `app.handle(req)` can boot `createApp()` cleanly on `port: 0`.",
        "**Mixing `options.handler` with `app.get()`**: Passing a custom `handler` to `createNodeHttpApplication({ handler })` replaces the internal router (`options.observability`, `options.bodyParser`, and `app.get(...)` are bypassed unless wired manually).",
        "**Calling `ctx.readJson()` inside a `feature.context` route**: Use `readJsonBody(ctx.request)` from `@rovixjs-internal/http` when `feature.context` is attached (see [Functional Development](/docs/functional-development)).",
        "**Checking `\"running\"` or calling nonexistent start helpers**: Use `await app.listen()` / `await app.initialize()` and check `app.state === \"ready\"` plus `app.server.state === \"listening\"`."
      ],
      "listOrdered": true
    }
  ]
};

export default doc;
