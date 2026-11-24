# RovixJS Quickstart Guide

**Target Audience:** Beginners and developers building their first RovixJS application  
**Reading Time:** ~5 minutes  
**Prerequisites:** Node.js `>=20.18.0` installed on your development machine  
**Verification:** 100% verified against executable runtime fixture (`project:getting-started-canonical`)  

---

## 1. Overview — What You Will Build

In this quickstart tutorial, you will create a complete, high-performance HTTP service with RovixJS in less than five minutes. You will learn:
1. How to initialize a RovixJS project.
2. How to create an HTTP application with `@rovixjs/node` and `@rovixjs/router`.
3. How to register static routes and parametric routes (`:name`).
4. How to return JSON responses with standard response builders (`jsonResponse`).
5. How to start the server and gracefully shut it down on termination signals.

---

## 2. Step 1: Initialize Your Project

Create a new directory for your project and initialize a standard Node.js `package.json`:

```bash
mkdir my-rovix-api
cd my-rovix-api
npm init -y
```

Configure your project as pure ECMAScript Modules (`"type": "module"`) by adding the property to `package.json`:

```json
{
  "name": "my-rovix-api",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "node --watch src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js"
  }
}
```

Create a `tsconfig.json` enforcing modern `NodeNext` module resolution:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true
  },
  "include": ["src/**/*"]
}
```

---

## 3. Step 2: Install RovixJS Packages

Install the core framework packages:

```bash
npm install @rovixjs/core @rovixjs/http @rovixjs/router @rovixjs/node
npm install -D typescript @types/node
```

> [!NOTE]
> Alternatively, you can use the official scaffolding initializer `npm create rovixjs@latest my-rovix-api` to set up this entire configuration automatically.

---

## 4. Step 3: Write Your Server (`src/server.ts`)

Create `src/server.ts` with the following canonical implementation:

```typescript
import { createApplication, type NodeHttpRequest } from "@rovixjs/node";
import { createRouter } from "@rovixjs/router";
import { jsonResponse } from "@rovixjs/http";

// 1. Initialize the dual radix router
const router = createRouter<NodeHttpRequest>((r) => {
  // Static Health Liveness Probe
  r.get("/health/live", async () => {
    return jsonResponse({
      status: "ok",
      timestamp: new Date().toISOString(),
    });
  });

  // Static Health Readiness Probe
  r.get("/health/ready", async () => {
    return jsonResponse({
      status: "ready",
      uptime: process.uptime(),
    });
  });

  // Base API endpoint
  r.get("/api/greeting", async () => {
    return jsonResponse({
      message: "Hello from RovixJS!",
      framework: "RovixJS",
      version: "1.0.0",
    });
  });

  // Parametric route extracting :name
  r.get("/api/greeting/:name", async (req, ctx) => {
    const name = ctx?.params?.["name"] ?? "World";
    return jsonResponse({
      message: `Hello, ${name}!`,
      params: ctx?.params,
    });
  });
});

// 2. Create the Node HTTP Application
const app = createApplication({
  server: {
    host: "127.0.0.1",
    port: Number(process.env.PORT) || 3000,
  },
  router,
});

// 3. Start the application
async function bootstrap() {
  await app.initialize();
  const address = await app.start();
  console.log(`🚀 RovixJS server listening at http://${address.host}:${address.port}`);

  // 4. Handle graceful termination
  const shutdown = async () => {
    console.log("\nReceived termination signal. Shutting down gracefully...");
    await app.shutdown();
    console.log("Server closed cleanly.");
    process.exit(0);
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

bootstrap().catch((err) => {
  console.error("Failed to start RovixJS server:", err);
  process.exit(1);
});
```

---

## 5. Step 4: Run and Test Your Application

Run the server with Node.js:

```bash
node --experimental-strip-types src/server.ts
```

Output:
```
🚀 RovixJS server listening at http://127.0.0.1:3000
```

### Test the Endpoints

Open a new terminal tab and send requests using `curl`:

#### 1. Liveness Probe
```bash
curl http://127.0.0.1:3000/health/live
```
```json
{
  "status": "ok",
  "timestamp": "2026-11-24T14:30:00.000Z"
}
```

#### 2. Static Greeting Endpoint
```bash
curl http://127.0.0.1:3000/api/greeting
```
```json
{
  "message": "Hello from RovixJS!",
  "framework": "RovixJS",
  "version": "1.0.0"
}
```

#### 3. Parametric Route (`:name`)
```bash
curl http://127.0.0.1:3000/api/greeting/Developer
```
```json
{
  "message": "Hello, Developer!",
  "params": {
    "name": "Developer"
  }
}
```

---

## 6. Behind the Scenes: What Just Happened?

1. **Dual Radix Registration**: When `/health/live` and `/api/greeting` were registered, RovixJS stored them in an internal literal Map for sub-microsecond $O(1)$ dispatch. When `/api/greeting/:name` was registered, it compiled into the radix prefix tree.
2. **Context Injection**: During request dispatch, RovixJS allocated a lightweight `RouteContext` containing parsed parameters (`ctx.params.name`) without allocating unnecessary intermediate wrapper objects.
3. **Response Building**: `jsonResponse` automatically set the `Content-Type: application/json; charset=utf-8` header and serialized the payload cleanly.
4. **Lifecycle Management**: Calling `app.start()` transitioned the internal state machine to `running`. When `SIGINT` (Ctrl+C) was intercepted, `app.shutdown()` stopped accepting incoming requests, drained in-flight connections, and safely released the network socket.

---

## 7. Next Steps

- Learn about [Installation & Scaffolding](../getting-started/INSTALLATION.md) using the interactive CLI wizard.
- Understand the [Project Structure & Anatomy](../getting-started/PROJECT_STRUCTURE.md) generated by RovixJS.
- Explore [Core Concepts & Dependency Injection](../core-concepts/DEPENDENCY_INJECTION.md) to structure services without decorators.
