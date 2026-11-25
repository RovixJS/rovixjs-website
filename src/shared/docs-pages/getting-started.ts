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
      "id": "1-quick-start-via-cli",
      "text": "1. Quick Start via CLI",
      "level": 2
    },
    {
      "id": "2-minimal-server-example-verified-contracts",
      "text": "2. Minimal Server Example (Verified Contracts)",
      "level": 2
    },
    {
      "id": "3-how-it-works-internally",
      "text": "3. How It Works Internally",
      "level": 2
    },
    {
      "id": "4-verifying-with-curl",
      "text": "4. Verifying With `curl`",
      "level": 2
    },
    {
      "id": "5-common-mistakes-to-avoid",
      "text": "5. Common Mistakes to Avoid",
      "level": 2
    },
    {
      "id": "6-next-steps",
      "text": "6. Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. Quick Start via CLI",
      "text": "Scaffold a minimal project from a local RovixJS monorepo checkout (using `--skip-install` while packages are private at `0.0.0`, then linking local tarballs or workspace deps):",
      "code": {
        "id": "getting-started-code-1",
        "language": "bash",
        "content": "node /path/to/rovixjs/packages/create-rovixjs/bin/create-rovixjs.js hello-rovix \\\n  --starter minimal \\\n  --skip-install \\\n  --package-scope @rovixjs-internal \\\n  --yes",
        "executable": false,
        "verificationType": "cli",
        "verificationNotes": "Verified against live CLI parser and help output"
      }
    },
    {
      "text": "A minimal starter generates a clean feature-oriented application with configuration validation, `createNodeHttpApplication`, health probes (`/health/live`, `/health/ready`), `bodyParser: true`, and `observability: observability()`."
    },
    {
      "title": "2. Minimal Server Example (Verified Contracts)",
      "text": "Every handler in RovixJS takes a **single** `context` argument (`HandlerContext` / `RouteContext`) and returns an `HttpResponse` (either via `ctx.json(...)` or `jsonResponse(...)` from `@rovixjs/http`).",
      "callout": {
        "type": "note",
        "text": "The snippet below uses the public `@rovixjs/*` import names. Inside the local monorepo or against local `.tgz` tarballs, replace `@rovixjs/` with `@rovixjs-internal/`."
      },
      "code": {
        "id": "getting-started-code-2",
        "language": "typescript",
        "filename": "getting-started-2.ts",
        "content": "import { createNodeHttpApplication } from \"@rovixjs/node\";\nimport { BadRequestError } from \"@rovixjs/http\";\n\nexport const app = createNodeHttpApplication({\n  bodyParser: true,\n  configuration: {\n    input: process.env,\n    validate: (raw) => {\n      const env = raw as Record<string, string | undefined>;\n      return {\n        port: Number(env[\"PORT\"] ?? 3000),\n        host: env[\"HOST\"] ?? \"127.0.0.1\",\n      };\n    },\n  },\n  routes: (r) => {\n    // 1. Liveness probe (event-loop responsiveness; does not ping DB)\n    r.get(\"/health/live\", (ctx) => ctx.json({ status: \"ok\" }));\n\n    // 2. Readiness probe (checks real Core and HTTP server states)\n    r.get(\"/health/ready\", (ctx) => {\n      const isReady = app.state === \"ready\" && app.server.state === \"listening\";\n      return ctx.json(\n        { status: isReady ? \"ready\" : \"not-ready\", coreState: app.state, httpState: app.server.state },\n        isReady ? 200 : 503,\n      );\n    });\n\n    // 3. Parametric route (single ctx argument)\n    r.get(\"/api/greeting/:name\", (ctx) => {\n      const name = ctx.getParam(\"name\");\n      return ctx.json({ message: `Hello, ${name}!` });\n    });\n\n    // 4. POST route with parsed body & typed HttpError\n    r.post(\"/api/echo\", async (ctx) => {\n      const payload = await ctx.readJson<Record<string, unknown>>();\n      if (!payload || typeof payload[\"text\"] !== \"string\") {\n        throw new BadRequestError(\"Field 'text' must be a string.\");\n      }\n      return ctx.json({ received: payload[\"text\"] }, 201);\n    });\n  },\n});\n\n// Listen starts Core initialization (\"created\" -> \"initializing\" -> \"ready\")\n// and binds the Node HTTP server (\"idle\" -> \"starting\" -> \"listening\").\nconst port = Number(process.env[\"PORT\"] ?? 3000);\nconst host = process.env[\"HOST\"] ?? \"127.0.0.1\";\nconst address = await app.listen(port, host);\nconsole.log(`RovixJS listening on http://${address.host}:${address.port}`);\n\n// Wire process shutdown signals explicitly (ADR-027)\nconst shutdown = async (): Promise<void> => {\n  await app.shutdown();\n};\nprocess.once(\"SIGINT\", () => void shutdown());\nprocess.once(\"SIGTERM\", () => void shutdown());",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "3. How It Works Internally",
      "list": [
        "**Before `listen()` or `initialize()`**: `createNodeHttpApplication(...)` constructs the `CoreApplication`, `RouteRegistry`, and `NodeHttpServerAdapter` **without opening a socket**. `app.state` is `\"created\"`, and `app.server.state` is `\"idle\"`.",
        "**`await app.listen(port, host)`**: Because `app.state === \"created\"`, `listen()` invokes `app.initialize()`. Inside `initialize()`, Core validates configuration, builds the DI provider graph, compiles routes into method-indexed radix tries, runs custom `initialize` hooks, registers the HTTP server in Core's `ResourceManager`, binds the TCP socket, and only then transitions `app.state` to `\"ready\"`.",
        "**Request Dispatch**: Incoming Node `IncomingMessage` requests are wrapped into a read-only `NodeHttpRequest` with a client disconnect `AbortSignal` and dispatched through global middleware and precompiled route handlers. Uncaught `HttpError` instances are serialized as `application/problem+json` (RFC 7807).",
        "**Graceful Shutdown**: Calling `await app.shutdown()` (or `await app.close()`) transitions Core to `\"shuttingDown\"`, stops accepting new TCP connections, drains active responses, disposes registered resources in reverse registration order, and transitions Core to `\"stopped\"` and `app.server.state` to `\"closed\"`."
      ]
    },
    {
      "title": "4. Verifying With `curl`",
      "code": {
        "id": "getting-started-code-3",
        "language": "bash",
        "content": "curl -i http://127.0.0.1:3000/health/live\ncurl -i http://127.0.0.1:3000/health/ready\ncurl -i http://127.0.0.1:3000/api/greeting/Ada\ncurl -i -X POST http://127.0.0.1:3000/api/echo \\\n  -H \"content-type: application/json\" \\\n  -d '{\"text\":\"Hello RovixJS\"}'",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Shell/curl workflow command"
      }
    },
    {
      "title": "5. Common Mistakes to Avoid",
      "list": [
        "**Calling `app.start()`**: Does not exist. Use `await app.listen(port, host)` or `await app.initialize()`.",
        "**Writing `(req, ctx) => ...`**: Route handlers receive **one** argument `(ctx) => ...`. The raw Node/HTTP request lives at `ctx.request` (and raw Node `IncomingMessage` at `ctx.request.raw`).",
        "**Checking `app.state === \"running\"`**: `\"running\"` is not a Core `ApplicationState`. Check `app.state === \"ready\" && app.server.state === \"listening\"`."
      ]
    },
    {
      "title": "6. Next Steps",
      "list": [
        "[Application Lifecycle](/docs/application-lifecycle) — Understand Core states vs Node HTTP server states in detail.",
        "[Core Concepts (DI & Features)](/docs/core-concepts) — Organize larger applications into features with constructor DI.",
        "[Complete Users CRUD Tutorial](/docs/crud-tutorial) — Build a typed database-backed feature end to end."
      ]
    }
  ]
};

export default doc;
