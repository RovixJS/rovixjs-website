# Getting Started with RovixJS

**Framework Packages:** `@rovixjs-internal/node`, `@rovixjs-internal/http`, `@rovixjs-internal/router`, `@rovixjs-internal/core`
**Audience:** Complete Beginners & Backend Developers
**Level:** Beginner
**Prerequisites:** Node.js `>= 18.3.0` (verified on `v20`–`v24`), TypeScript 5+ (`ESM`, `"type": "module"`), local workspace packages or packed `.packages/*.tgz` tarballs ([Package Identity](./PACKAGE_IDENTITY.md))
**Related Guides:** [Installation & Setup](./INSTALLATION.md), [Application Lifecycle](../core-concepts/APPLICATION_LIFECYCLE.md), [HTTP & Routing](../http-routing/HTTP_AND_ROUTING.md)

---

## 1. Learn: Introduction to RovixJS

**RovixJS** is a strict TypeScript backend framework designed directly for **Node.js**. Instead of hiding HTTP and lifecycle mechanics behind decorators (`@Controller`, `@Injectable`) or runtime reflection (`reflect-metadata`), RovixJS precompiles your routes and dependency graph at startup and exposes clean functional and class-based APIs over standard Node.js streams.

Use this guide when you are:

- Creating your first HTTP server in RovixJS.
- Learning how requests, routes, responses, and shutdown work together.
- Deciding between scaffolding via `create-rovixjs` or assembling a server manually from workspace packages.

> [!NOTE]
> **Workspace Package Imports**: Runnable examples on this documentation site use `@rovixjs-internal/*` imports (matching local workspace packages and the default `create-rovixjs` scope). See [Package Identity & Status](./PACKAGE_IDENTITY.md) for how `@rovixjs-internal/*` maps to the planned public `@rovixjs/*` scope.

---

## 2. Understand: Core Mental Model & Request Flow

A RovixJS HTTP service connects three layers cleanly:

```text
  Node.js Socket (IncomingMessage / ServerResponse)
         │
         ▼
  @rovixjs-internal/node   ──  Normalizes HTTP requests, manages listen/close, catches errors as RFC 7807 JSON
         │
         ▼
  @rovixjs-internal/router ──  Matches routes in a precompiled radix trie and builds frozen RouteContext
         │
         ▼
  Your Handler / Feature   ──  Reads params/query/body and returns HttpResponse (ctx.json, ctx.text, etc.)
```

Key beginner takeaways:

1. **Handlers return `HttpResponse` objects**: Rather than mutating an Express `res` object with `res.send()`, you return `ctx.json(...)`, `ctx.text(...)`, or `HttpResponse.json(...)`.
2. **Lifecycles are explicit**: Calling `await app.listen(port, host)` initializes configuration, compiles routes, and starts the socket server. Calling `await app.shutdown()` drains active HTTP connections and closes resources cleanly in reverse registration order.
3. **Zero magic globals**: All configuration, providers, routes, and sockets belong to the `app` instance returned by `createApplication()`.

### Internal Initialization Order

1. **Before `listen()` or `initialize()`**: `createApplication(...)` constructs the Core application, route registry, and Node HTTP server adapter **without opening a socket**. `app.state` is `"created"`, and `app.server.state` is `"idle"`.
2. **`await app.listen(port, host)`**: Because `app.state === "created"`, `listen()` automatically runs `app.initialize()`. Inside `initialize()`, Core validates configuration, builds the DI provider graph, compiles routes into method-indexed radix tries, runs custom `initialize` hooks, binds the TCP socket, and only then transitions `app.state` to `"ready"`.
3. **Request dispatch**: Each incoming Node `IncomingMessage` is wrapped into a read-only `NodeHttpRequest` with a client disconnect `AbortSignal` and routed through global middleware and precompiled handlers. Uncaught `HttpError` instances are automatically serialized as RFC 7807 `application/problem+json`.
4. **Graceful shutdown**: Calling `await app.shutdown()` transitions Core to `"shuttingDown"`, stops accepting new TCP connections, drains active responses, disposes registered resources in reverse order, and transitions Core to `"stopped"` (`app.server.state === "closed"`).

---

## 3. Quick Start

### Quick Start via CLI

The fastest way to bootstrap a full starter project (including configuration snapshots, health probes `/health/live` and `/health/ready`, `observability()`, and Vitest tests) is with `create-rovixjs`:

```bash
node /path/to/rovixjs/packages/create-rovixjs/bin/create-rovixjs.js hello-rovix \
  --starter minimal \
  --skip-install \
  --package-scope @rovixjs-internal \
  --yes
```

See [Installation & Setup](./INSTALLATION.md) and [CLI & Generators](../cli/CLI_AND_GENERATORS.md) for full starter trees, database options, and tarball linking.

### Minimal HTTP Server in TypeScript

You can also create a standalone server in one TypeScript file using `createApplication` (an alias of `createNodeHttpApplication`) from `@rovixjs-internal/node`:

**File:** `src/quick-start.ts`

```ts
import { createApplication } from "@rovixjs-internal/node";

const app = createApplication({
  bodyParser: true,
});

app.get("/hello", (ctx) => {
  return ctx.json({
    framework: "RovixJS",
    message: "Hello from your first RovixJS endpoint!",
  });
});

app.get("/users/:id", (ctx) => {
  const userId = ctx.getParam("id");
  const role = ctx.getQuery("role") ?? "member";
  return ctx.json({ userId, role });
});

const address = await app.listen(3000, "127.0.0.1");
console.log(`Server running at http://${address.host}:${String(address.port)}`);

// Attach explicit OS shutdown handlers in server entry points
const shutdown = async (): Promise<void> => {
  await app.shutdown();
};
process.once("SIGINT", () => void shutdown());
process.once("SIGTERM", () => void shutdown());
```

### Run & Verify

Compile with TypeScript (`NodeNext` ESM) and execute with Node.js:

```bash
npx tsc --module NodeNext --moduleResolution NodeNext --target ES2022 src/quick-start.ts
node src/quick-start.js
```

In a second terminal, query both routes:

```bash
curl -s http://127.0.0.1:3000/hello
curl -s "http://127.0.0.1:3000/users/42?role=admin"
```

### Expected Output

```text
{"framework":"RovixJS","message":"Hello from your first RovixJS endpoint!"}
{"userId":"42","role":"admin"}
```

---

## 4. Explore API: Choosing `createApplication` & Key Options

Two functions share the name `createApplication` in RovixJS — picking the right package entry point matters:

| Package | Exported Function | Starts HTTP Server? | Configuration Required? |
| :--- | :--- | :--- | :--- |
| `@rovixjs-internal/node` | `createApplication` (`createNodeHttpApplication`) | **Yes** (`listen`) | No (defaults provided) |
| `@rovixjs-internal/core` | `createApplication` | No (engine-free) | **Yes** |

For HTTP web APIs and REST services, import `createApplication` from `@rovixjs-internal/node`.

### `createApplication` (`@rovixjs-internal/node`)

Creates a Node.js HTTP application combining Core lifecycle/DI ownership, precompiled routing, RFC 7807 error handling, and graceful socket drain.

```ts
export function createNodeHttpApplication<T = unknown>(
  options?: NodeHttpApplicationOptions<T>,
): NodeHttpApplication<T>;
```

- **Key Options (`NodeHttpApplicationOptions<T>`)**:
  - `bodyParser` (`boolean | BodyParserOptions`, default: `false`): Enables lazy caching body parsing middleware globally when set to `true` or an options object.
  - `configuration` (`ConfigurationDefinition<T>`, optional): Validated configuration snapshot schema (defaults to `{ validate: () => ({}) }`).
  - `features` (`readonly FeatureDefinition[]`, optional): Feature modules providing scoped DI services and feature routes.
  - `providers` (`readonly (ClassConstructor | ProviderDefinition)[]`, optional): Top-level DI providers.
  - `routes` (`(routes: RouteRegistry<NodeHttpRequest>) => void`, optional): Declarative route callback executed prior to compilation.
  - `observability` (`RouteMiddleware | HttpMiddleware`, optional): Telemetry middleware returned by `observability()` from `@rovixjs-internal/observability`.
  - `rollbackTimeoutMs` (`number`, default: `10_000`): Bounded startup failure rollback timeout in milliseconds.
  - `shutdownTimeoutMs` (`number`, default: `10_000`): Graceful shutdown deadline in milliseconds.
- **Returns**: Frozen `NodeHttpApplication<T>` instance exposing fluent route registration (`get`, `post`, `put`, `patch`, `delete`, `group`, `use`, `controller`), lifecycle methods (`initialize`, `listen`, `shutdown`, `close`), state accessors (`app.state`, `app.server.state`), and in-memory request dispatch (`app.handle`).

> [!IMPORTANT]
> If you pass a custom raw `options.handler` function to `createNodeHttpApplication`, incoming requests bypass the internal router completely — `options.observability`, `options.bodyParser`, `app.use(...)`, `app.get(...)`, and `features[].routes` do **not** run automatically in custom-handler mode.

---

## 5. Practical Example: Params, Queries, Bodies & RFC 7807 Errors

This helper builds an echo application demonstrating single-argument `ctx` inspection, JSON parsing, plain-text vs JSON negotiation, and typed `BadRequestError` serialization:

**File:** `src/echo-app.ts`

```ts
import { BadRequestError, createApplication } from "@rovixjs-internal/node";

interface GreetingInput {
  readonly name?: unknown;
  readonly uppercase?: unknown;
}

export function buildEchoApp() {
  const app = createApplication({ bodyParser: true });

  app.post("/api/echo/:channel", async (ctx) => {
    const channel = ctx.getParam("channel") ?? "general";
    const format = ctx.getQuery("format") ?? "json";
    const payload = await ctx.readJson<GreetingInput>();

    if (typeof payload?.name !== "string" || payload.name.trim().length === 0) {
      throw new BadRequestError("Field 'name' must be a non-empty string.");
    }

    const rawGreeting = `Hello, ${payload.name.trim()} on #${channel}!`;
    const message = payload.uppercase === true ? rawGreeting.toUpperCase() : rawGreeting;

    if (format === "text") {
      return ctx.text(message, 200);
    }

    return ctx.json({ channel, message }, 201);
  });

  return app;
}
```

Throwing `BadRequestError` is automatically caught by `@rovixjs-internal/node`'s default `createHttpErrorHandler` and formatted as RFC 7807 `application/problem+json` with status `400`.

---

## 6. Practice: Progressive Exercises

Complete both exercises before opening the solutions below.

### Exercise 1 (Beginner): Status & Uptime Endpoint

- **Objective**: Create an application exposing `GET /ping` and `GET /status`.
- **Requirements**:
  1. `GET /ping` returns plain text `"pong"` with HTTP `200` via `ctx.text(...)`.
  2. `GET /status` returns JSON `{ service: "starter-api", status: "healthy" }` with header `x-service-mode: learning`.
- **Suggested File**: `src/exercises/ex1-status.ts`
- **Verification**: Start on ephemeral port `0` (`await app.listen(0, "127.0.0.1")`), call `fetch`, assert status, body, and header, then call `await app.shutdown()`.

### Exercise 2 (Intermediate): In-Memory Note Lookup with 404 Errors

- **Objective**: Build `GET /notes/:id` returning a note or throwing `NotFoundError`.
- **Requirements**:
  1. Store at least two hardcoded notes in a `Map<string, { id: string; title: string }>`.
  2. Look up `ctx.getParam("id")`.
  3. Throw `new NotFoundError(\`Note "\${id}" was not found.\`)` when absent.
  4. Verify both existing (`200`) and missing (`404`) IDs over HTTP or `app.handle(...)`.
- **Suggested File**: `src/exercises/ex2-notes.ts`

<details>
<summary>Solutions for Exercises 1 and 2</summary>

**File:** `src/exercises/ex1-status.ts`

```ts
import { createApplication } from "@rovixjs-internal/node";

const app = createApplication();

app.get("/ping", (ctx) => ctx.text("pong"));

app.get("/status", (ctx) =>
  ctx.json(
    { service: "starter-api", status: "healthy" },
    { statusCode: 200, headers: { "x-service-mode": "learning" } },
  ),
);

const address = await app.listen(0, "127.0.0.1");
const baseUrl = `http://${address.host}:${String(address.port)}`;
const pingRes = await fetch(`${baseUrl}/ping`);
const statusRes = await fetch(`${baseUrl}/status`);

console.log(pingRes.status, await pingRes.text());
console.log(statusRes.headers.get("x-service-mode"), await statusRes.json());

await app.shutdown();
```

**File:** `src/exercises/ex2-notes.ts`

```ts
import { NotFoundError, createApplication } from "@rovixjs-internal/node";

const notes = new Map([
  ["1", { id: "1", title: "Read Getting Started" }],
  ["2", { id: "2", title: "Build Greeting API" }],
]);

const app = createApplication();

app.get("/notes/:id", (ctx) => {
  const id = ctx.getParam("id") ?? "";
  const note = notes.get(id);
  if (note === undefined) {
    throw new NotFoundError(`Note "${id}" was not found.`);
  }
  return ctx.json(note);
});

const address = await app.listen(0, "127.0.0.1");
const baseUrl = `http://${address.host}:${String(address.port)}`;
console.log("Found:", (await fetch(`${baseUrl}/notes/1`)).status);
console.log("Missing:", (await fetch(`${baseUrl}/notes/999`)).status);
await app.shutdown();
```

</details>

---

## 7. Build: Greeting and Health API Mini-Project

### Objective

Build a cohesive two-file HTTP API supporting:

- `GET /health` — Service health probe returning service status.
- `GET /greet/:name` — Personalized greeting supporting `?tone=formal|casual`.
- `POST /greet` — JSON greeting creator validating `name`, mapping `language`, and returning `201 Created` (or RFC 7807 `400` on invalid input).
- Automated end-to-end verification using an OS-assigned ephemeral port (`0`) and clean `app.shutdown()`.

### Directory Structure

```text
greeting-api/
└── src/
    ├── greeting.routes.ts
    └── main.ts
```

### Complete Source Files

**File:** `src/greeting.routes.ts`

```ts
import { BadRequestError, type RouteRegistry } from "@rovixjs-internal/node";

interface CreateGreetingPayload {
  readonly name?: unknown;
  readonly language?: unknown;
}

const greetingsByLanguage: Readonly<Record<string, string>> = Object.freeze({
  en: "Hello",
  es: "Hola",
  fr: "Bonjour",
});

export function registerGreetingRoutes(routes: RouteRegistry): void {
  routes.get("/health", (ctx) => {
    return ctx.json({
      service: "greeting-api",
      status: "ok",
    });
  });

  routes.get("/greet/:name", (ctx) => {
    const name = ctx.getParam("name");
    if (name === undefined || name.trim().length === 0) {
      throw new BadRequestError("Route parameter 'name' is required.");
    }

    const tone = ctx.getQuery("tone") ?? "casual";
    const message = tone === "formal" ? `Good day, ${name}.` : `Hey ${name}!`;

    return ctx.json({ message, tone });
  });

  routes.post("/greet", async (ctx) => {
    const body = await ctx.readJson<CreateGreetingPayload>();
    if (typeof body?.name !== "string" || body.name.trim().length === 0) {
      throw new BadRequestError("JSON body field 'name' must be a non-empty string.");
    }

    const lang = typeof body.language === "string" ? body.language : "en";
    const prefix = greetingsByLanguage[lang] ?? greetingsByLanguage["en"] ?? "Hello";

    return ctx.json(
      {
        greeting: `${prefix}, ${body.name.trim()}!`,
        language: lang in greetingsByLanguage ? lang : "en",
      },
      201,
    );
  });
}
```

**File:** `src/main.ts`

```ts
import { createApplication } from "@rovixjs-internal/node";
import { registerGreetingRoutes } from "./greeting.routes.js";

const app = createApplication({
  bodyParser: true,
  routes: registerGreetingRoutes,
});

const address = await app.listen(0, "127.0.0.1");
const baseUrl = `http://${address.host}:${String(address.port)}`;

try {
  const healthRes = await fetch(`${baseUrl}/health`);
  const formalRes = await fetch(`${baseUrl}/greet/Ada?tone=formal`);
  const createRes = await fetch(`${baseUrl}/greet`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ name: "Grace", language: "fr" }),
  });
  const invalidRes = await fetch(`${baseUrl}/greet`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ name: "" }),
  });

  console.log("HEALTH:", healthRes.status, await healthRes.json());
  console.log("GET /greet/Ada:", formalRes.status, await formalRes.json());
  console.log("POST /greet:", createRes.status, await createRes.json());
  console.log("POST /greet (invalid):", invalidRes.status, await invalidRes.json());
} finally {
  await app.shutdown();
}
```

### Design Decisions & Verify

- Extracting `registerGreetingRoutes(routes)` allows unit tests (`app.handle`) and live servers to share exact route definitions cleanly.
- Passing port `0` during self-tests allocates a free OS ephemeral port automatically, eliminating `EADDRINUSE` races.
- Including `.js` on `"./greeting.routes.js"` satisfies strict `NodeNext` ESM resolution.

Expected responses:

- `GET /health` → `200`, `{ "service": "greeting-api", "status": "ok" }`
- `GET /greet/Ada?tone=formal` → `200`, `{ "message": "Good day, Ada.", "tone": "formal" }`
- `POST /greet` (`{ "name": "Grace", "language": "fr" }`) → `201`, `{ "greeting": "Bonjour, Grace!", "language": "fr" }`
- `POST /greet` (`{ "name": "" }`) → `400`, Problem Details JSON with `"code": "ROVIX_HTTP_BAD_REQUEST"`

---

## 8. Common Mistakes & Troubleshooting

| Symptom | Likely Cause | Solution |
| :--- | :--- | :--- |
| Calling `app.start()` fails TypeScript compilation | `app.start()` does not exist in RovixJS | Use `await app.listen(port, host)` or `await app.initialize()`. |
| Writing `(req, ctx) => ...` or checking `app.state === "running"` | Handlers accept one `(ctx)` argument; `"running"` is not a Core state | Read `ctx.request` on the single `ctx` argument and check `app.state === "ready" && app.server.state === "listening"`. |
| `LifecycleStateError` when adding a route | Calling `app.get(...)` after `await app.listen(...)` or `initialize()` | Register all routes and middleware before calling `listen()` or `initialize()`. |
| `ctx.readJson()` throws or `ctx.body` is undefined | `ctx.readJson()` fails on non-JSON `Content-Type`, invalid JSON, oversized payload, or wrapped `feature.context` routes; `ctx.body` stays `undefined` without `bodyParser: true` | Send `content-type: application/json` with valid JSON (`ctx.readJson()` reads the raw stream without `bodyParser: true`), use `readJsonBody(ctx.request)` in `feature.context` routes, or enable `bodyParser: true` when reading `ctx.body`. |
| Node `ERR_MODULE_NOT_FOUND` on relative imports | Missing `.js` suffix on TypeScript ESM import (`"./greeting.routes"`) | Always append `.js` in relative TypeScript imports (`"./greeting.routes.js"`). |
| `createApplication` complains `configuration` missing | Imported `createApplication` from `@rovixjs-internal/core` by mistake | Import `createApplication` from `@rovixjs-internal/node` for HTTP servers. |

---

## 9. Next Steps

- [Project Structure](./PROJECT_STRUCTURE.md) — Organize larger applications into config, features, controllers, and tests.
- [Application Lifecycle](../core-concepts/APPLICATION_LIFECYCLE.md) — Understand Core states vs Node HTTP server states and shutdown draining.
- [HTTP Contracts & Error Handling](../http-routing/HTTP_AND_ERROR_HANDLING.md) — Explore `HttpResponse` helpers and custom RFC 7807 errors.
- [CLI & Generators](../cli/CLI_AND_GENERATORS.md) — Scaffold production starters and domain modules automatically.

---

## Understanding Generated Files, Scripts, and Common Beginner Mistakes

### What `create-rovixjs` Generates in the Minimal Starter

| File | Purpose |
| --- | --- |
| `src/config.ts` | Loads environment variables (`PORT`, `HOST`, `NODE_ENV`, `CORS_ORIGIN`) and validates them upfront |
| `src/app.ts` | Pure factory constructing `createNodeHttpApplication` (no listening socket opened at import time) |
| `src/server.ts` | Process bootstrap calling `await app.listen()` and registering `SIGINT`/`SIGTERM` shutdown hooks |
| `src/features/health/` | `/health/live` and `/health/ready` endpoints plus isolated health tests |
| `src/features/greeting/` | Starter `/api/greeting` feature demonstrating service injection + tests |
| `vitest.config.ts`, `tsconfig.json` | Strict ESM TypeScript configuration (`NodeNext`, `strict: true`, `rootDir: "./"`) and test runner defaults |

### Using `--` When Forwarding Flags Through `npm create`

With `npm`, flags meant for `create-rovixjs` require an explicit `--` separator; `pnpm` and `yarn` accept flags directly:

```bash
npm create rovixjs@latest my-api -- --starter minimal --skip-install
pnpm create rovixjs my-api --starter minimal --skip-install
yarn create rovixjs my-api --starter minimal --skip-install
```

*(Note: `--no-install` is also accepted as an alias for `--skip-install`.)*

### TypeScript vs. JavaScript Usage

RovixJS framework packages are compiled under strict settings (`strict: true`, `exactOptionalPropertyTypes: true`, `erasableSyntaxOnly: true`), and starter templates configure `"strict": true` with `"module": "NodeNext"` (you can also enable `"erasableSyntaxOnly": true` for native Node.js type stripping). While plain Node.js ESM JavaScript can import built `.js` entry points from `@rovixjs-internal/*`, you lose compile-time `Token<T>` checking and validated context inference, and generator templates (`create-rovixjs`, `rovix generate`) emit `.ts` files exclusively.

### Five Common Beginner Mistakes

1. **Omitting `.js` in relative ESM TypeScript imports**: Under `"moduleResolution": "NodeNext"`, write `import { createApp } from "./app.js"`, even though the source file on disk is `src/app.ts`.
2. **Opening sockets inside `src/app.ts`**: Keep `app.listen()` strictly inside `src/server.ts` so Vitest and `app.handle(req)` can boot `createApp()` cleanly on `port: 0`.
3. **Mixing `options.handler` with `app.get()`**: Passing a custom `handler` to `createNodeHttpApplication({ handler })` replaces the internal router (`options.observability`, `options.bodyParser`, and `app.get(...)` are bypassed unless wired manually).
4. **Calling `ctx.readJson()` inside a `feature.context` route**: Use `readJsonBody(ctx.request)` from `@rovixjs-internal/http` when `feature.context` is attached (see [Functional Development](../programming-styles/FUNCTIONAL_DEVELOPMENT.md)).
5. **Checking `"running"` or calling nonexistent start helpers**: Use `await app.listen()` / `await app.initialize()` and check `app.state === "ready"` plus `app.server.state === "listening"`.
