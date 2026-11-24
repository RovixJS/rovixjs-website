import type { DocItem, DocNavSummary } from "./types.js";

export const DOCS_DATA: DocItem[] = [
  {
    slug: "overview",
    title: "Documentation Overview",
    section: "Getting Started",
    description:
      "Welcome to RovixJS — the native, high-performance Node.js backend framework engineered for speed, type safety, and architectural elegance without decorators.",
    keywords: [
      "overview",
      "introduction",
      "philosophy",
      "architecture",
      "features",
      "benchmarks",
      "pillars",
      "packages",
    ],
    status: "stable",
    headings: [
      {
        id: "what-is-rovixjs",
        text: "What is RovixJS?",
        level: 2,
      },
      {
        id: "core-pillars",
        text: "Core Architectural Pillars",
        level: 2,
      },
      {
        id: "zero-decorator-philosophy",
        text: "The Zero-Decorator Philosophy",
        level: 2,
      },
      {
        id: "package-ecosystem",
        text: "Framework Package Ecosystem",
        level: 2,
      },
      {
        id: "architectural-comparison",
        text: "Architectural Positioning",
        level: 2,
      },
      {
        id: "verified-benchmarks",
        text: "Verified Performance Benchmarks",
        level: 2,
      },
      {
        id: "developer-learning-path",
        text: "Developer Learning Path",
        level: 2,
      },
    ],
    sections: [
      {
        title: "What is RovixJS?",
        text: "RovixJS is a performance-oriented Node.js backend framework under active development. It combines a modular architecture with pure ECMAScript Modules (ESM), strict TypeScript, explicit dependency metadata, and NodeNext module resolution without mandatory decorators or runtime reflection.",
        callout: {
          type: "note",
          text: "The current workspace is verified on Node.js 24.20.0. The minimum supported Node.js version remains an explicit owner decision, so this preview does not promise a broader support range.",
        },
      },
      {
        title: "Core Architectural Pillars",
        text: "The framework is engineered around four uncompromising architectural pillars:",
        list: [
          "Zero-Decorator Constructor Dependency Injection: Explicit, type-safe token injection (`createToken<T>()`) with deterministic topological startup, request-scoped lifecycle teardown, and cycle detection.",
          "Dual Radix-Tree Router: Microsecond route dispatching using dedicated static hash branches for literal URLs and radix trees for parametric (`:param`) and wildcard (`*catchAll`) segments.",
          "Defense-in-Depth Security Suite: Cryptographic per-request CSP nonces, CIDR-compiled proxy trust, timing-safe Double Submit Cookie CSRF, sliding-window rate limiting, and streaming body guards.",
          "Pure ESM & Web Standards: Native Node.js `node:http` integration with standard Web Fetch API semantics, socket connection cancellation handling, and non-blocking asynchronous event loops.",
        ],
      },
      {
        title: "The Zero-Decorator Philosophy",
        text: "Legacy backend frameworks such as NestJS rely heavily on experimental TypeScript decorators (`@Injectable()`, `@Controller()`, `@Get()`) and the `reflect-metadata` polyfill. While decorators appear familiar to Java or C# developers, in JavaScript runtimes they introduce severe architectural liabilities: slow cold-start boot times, invisible runtime monkey-patching, broken tree-shaking, brittle circular dependency crashes, and tight coupling to compiler-specific metadata flags. RovixJS uses constructor injection with compile-time branded tokens and declarative feature definitions (`defineFeature()`), providing compile-time type safety with zero runtime reflection overhead.",
        callout: {
          type: "tip",
          text: "In RovixJS, class providers declare dependencies via `static readonly inject = [TOKEN] as const` or `defineProvider({ useClass, inject })`. Functional handlers receive fully-typed context objects directly. Both patterns share 100% developer experience parity.",
        },
      },
      {
        title: "Framework Package Ecosystem",
        text: "RovixJS is organized as a decoupled, single-responsibility pnpm monorepo. Every capability lives in its own focused package under the `@rovixjs/*` namespace:",
        table: {
          headers: ["Package", "Role", "Key Exports"],
          rows: [
            [
              "@rovixjs/core",
              "Application lifecycle state machine, container DI, features, tokens, and errors",
              "createApplication, defineFeature, defineProvider, createToken, createConfigurationSnapshot",
            ],
            [
              "@rovixjs/http",
              "Transport-neutral HTTP contracts, middleware pipeline, Problem Details RFC 7807, and HTTP errors",
              "composeMiddleware, createHttpErrorHandler, BadRequestError, NotFoundError, HttpError",
            ],
            [
              "@rovixjs/router",
              "Precompiled dual radix-tree HTTP router with static, param, and catch-all routes",
              "createRouter, RouteRegistry, RouteContext, RouteMatch",
            ],
            [
              "@rovixjs/node",
              "Dependency-free native Node.js HTTP server adapter with AbortSignal connection handling",
              "createNodeHttpApplication, createNodeHttpServer, NodeHttpRequest",
            ],
            [
              "@rovixjs/security",
              "Defense-in-depth security: CSP nonces, CORS, CSRF, rate limit, proxy trust CIDR",
              "securityPreset, securityHeaders, cors, csrf, rateLimit, compileProxyTrust",
            ],
            [
              "@rovixjs/validation",
              "Standard Schema v1 request validation middleware (Zod, Valibot, ArkType, TypeBox)",
              "createValidationMiddleware, validateRequest, getValidatedData, ValidationError",
            ],
            [
              "@rovixjs/logger-pino",
              "High-throughput structured JSON logging with correlation IDs, child loggers, and secret redaction",
              "createLogger, requestLogger, createLoggingFeature, LOGGER_TOKEN, REQUEST_LOGGER_TOKEN",
            ],
            [
              "@rovixjs/observability",
              "Zero-dependency distributed tracing (W3C Trace Context) and Prometheus /metrics exposition",
              "createObservabilityFeature, observability, TRACER_TOKEN, METRICS_TOKEN",
            ],
            [
              "@rovixjs/database",
              "Connection lifecycle registry, diagnostic health checks, secret credential redaction",
              "createDatabaseRegistry, createDatabaseHealthChecker, redactDatabaseUrl, getDatabaseToken",
            ],
            [
              "@rovixjs/db-drizzle",
              "Official Drizzle ORM adapter supporting PostgreSQL, MySQL, and SQLite drivers",
              "defineDrizzleFeature, createDrizzleAdapter, getDrizzleClient, getDrizzleToken",
            ],
            [
              "@rovixjs/db-prisma",
              "Official Prisma ORM adapter with PrismaClient injection and transaction support",
              "definePrismaFeature, createPrismaAdapter, getPrismaClient, getPrismaToken",
            ],
            [
              "@rovixjs/db-mongoose",
              "Official Mongoose ODM adapter with MongoDB connection and Model injection",
              "defineMongooseFeature, createMongooseAdapter, getMongooseClient, getMongooseModelToken",
            ],
            [
              "create-rovixjs",
              "Zero-dependency interactive project initializer with transactional staging",
              "npx create-rovixjs, npm create rovixjs@latest",
            ],
            [
              "@rovixjs/cli",
              "Official developer CLI for code generation (rovix g) and diagnostics (rovix doctor)",
              "rovix generate, rovix doctor",
            ],
          ],
        },
      },
      {
        title: "Architectural Positioning",
        text: "This structural comparison describes authoring and integration models only. It does not imply unmeasured performance or resource claims about other frameworks:",
        table: {
          headers: ["Architectural Capability", "RovixJS", "NestJS", "Fastify"],
          rows: [
            [
              "Dependency Injection",
              "Constructor DI + Tokens (Zero Decorators)",
              "Decorator-heavy (@Injectable, @Module)",
              "None (Plugin decoration pattern)",
            ],
            [
              "Runtime Metadata Reflection",
              "Zero (Pure TypeScript / NodeNext)",
              "Mandatory (reflect-metadata polyfill)",
              "Zero (Function-based)",
            ],
            [
              "Router Architecture",
              "Precompiled method-specific route tries",
              "Platform adapter routing",
              "Find-My-Way Radix Tree",
            ],
            [
              "Application Architecture",
              "Modular Feature Folders (Hexagonal)",
              "Controller-Service-Module Monoliths",
              "Encapsulated Plugin Trees",
            ],
            [
              "Security Out of the Box",
              "Built-in CSP Nonces, CIDR Trust, CSRF",
              "Application or ecosystem middleware",
              "Optional @fastify/* plugins",
            ],
            [
              "Request Validation",
              "Standard Schema v1 (Zod, Valibot, etc.)",
              "class-validator & class-transformer",
              "JSON Schema (Ajv)",
            ],
          ],
        },
      },
      {
        title: "Verified Performance Benchmarks",
        text: "These results come from the committed Phase 10 telemetry on Windows 11 x64 with Node.js 24.20.0. Live HTTP tests used 20 keep-alive connections, a 500 ms warmup, and a 1,500 ms measurement window. Reproduce them from the framework repository with `pnpm benchmark`:",
        table: {
          headers: [
            "Benchmark Metric",
            "Measured Result",
            "Mean Latency",
            "Workload",
          ],
          rows: [
            [
              "Static route matching",
              "457,966 ops/s",
              "2.0 µs",
              "In-process precompiled router",
            ],
            [
              "Static HTTP route",
              "4,141.24 req/s",
              "4.81 ms",
              "Live TCP socket",
            ],
            [
              "Dynamic HTTP route",
              "3,935.93 req/s",
              "5.06 ms",
              "Params and query",
            ],
            [
              "Full request lifecycle",
              "3,130.39 req/s",
              "6.36 ms",
              "POST + params + query + JSON",
            ],
            [
              "Class controller + DI",
              "1,468,361 ops/s",
              "0.5 µs",
              "Equivalent controller workload",
            ],
          ],
        },
      },
      {
        title: "Developer Learning Path",
        text: "To master RovixJS for production development, we recommend following this progressive learning sequence:",
        list: [
          "1. Quick Start: Scaffolding your first application using `create-rovixjs` and running the canonical 4-file structure ([Getting Started](/docs/getting-started)).",
          "2. Core Concepts: Master branded tokens, provider definitions, scopes, and constructor injection ([Core Concepts](/docs/core-concepts)).",
          "3. HTTP & Routing: Explore dual radix routing, request body parsing (JSON, form-data, multipart uploads), and response helpers ([HTTP and Routing](/docs/http-and-routing)).",
          "4. Security & Hardening: Protect your service with `securityPreset`, dynamic CSP nonces, rate limiting, and proxy trust ([Security Suite](/docs/security)).",
          "5. Database & Validation: Connect Drizzle ORM, Prisma, or Mongoose, validate payloads with Standard Schema (Zod), and format RFC 7807 Problem Details ([Database Integration](/docs/database-integration) & [Logging and Error Handling](/docs/logging-and-error-handling)).",
          "6. CLI & Production: Scaffold files with `rovix generate`, verify health with `rovix doctor`, write Vitest tests, and deploy with multi-stage Docker containers ([Testing Guide](/docs/testing) & [Production Deployment](/docs/deployment)).",
        ],
      },
    ],
  },
  {
    slug: "getting-started",
    title: "Getting Started",
    section: "Getting Started",
    description:
      "Build, configure, and boot your first production-grade HTTP application with RovixJS in under five minutes.",
    keywords: [
      "quickstart",
      "getting-started",
      "hello-world",
      "setup",
      "run",
      "first-app",
    ],
    status: "stable",
    headings: [
      {
        id: "system-prerequisites",
        text: "System Prerequisites",
        level: 2,
      },
      {
        id: "quick-start",
        text: "Quick Start via CLI",
        level: 2,
      },
      {
        id: "step-by-step-app",
        text: "Step-by-Step: Your First Application",
        level: 2,
      },
      {
        id: "application-assembly",
        text: "Application Assembly (createNodeHttpApplication)",
        level: 2,
      },
      {
        id: "server-entrypoint",
        text: "The Server Entrypoint & Lifecycle",
        level: 2,
      },
      {
        id: "verifying-endpoints",
        text: "Verifying with HTTP Requests",
        level: 2,
      },
      {
        id: "handling-post-requests",
        text: "Handling POST Requests & JSON Payloads",
        level: 2,
      },
      {
        id: "developer-workflow-scripts",
        text: "Developer Workflow & Essential Scripts",
        level: 2,
      },
    ],
    sections: [
      {
        title: "System Prerequisites",
        text: "Before starting, ensure your local development environment meets the following requirements:",
        list: [
          "Node.js >= 20.10.0 LTS (Node.js 22 LTS or 24 LTS strongly recommended)",
          "Package Manager: pnpm >= 9.0.0, npm >= 10.0.0, yarn >= 4.0.0, or bun >= 1.1.0",
          "TypeScript >= 5.7.0 configured with `moduleResolution: NodeNext`",
        ],
      },
      {
        title: "Quick Start via CLI",
        text: "The fastest way to scaffold a production-ready RovixJS service is using the official standalone initializer `create-rovixjs`:",
        code: {
          id: "getting-started:cli-quickstart",
          language: "bash",
          executable: false,
          verificationType: "none",
          verificationNotes: "Interactive and shell CLI quickstart commands",
          content:
            "# Scaffold using npm (default)\nnpm create rovixjs@latest my-app\n\n# or using pnpm (fastest, disk-efficient symlinks)\npnpm create rovixjs my-app\n\n# or using yarn\nyarn create rovixjs my-app\n\n# Navigate into the project\ncd my-app\n\n# Start the live development server with instant reload\npnpm dev",
        },
        callout: {
          type: "tip",
          text: "The interactive wizard prompts you to select a starter template (Minimal or Database), your preferred ORM (Drizzle, Prisma, or Mongoose), the SQL dialect, and package manager. The initializer validates options deterministically in a temporary staging directory before atomic publication.",
        },
      },
      {
        title: "Step-by-Step: Your First Application",
        text: "Let's inspect the four core files that make up a canonical RovixJS service. First, create your configuration loader in `src/config.ts`:",
        code: {
          id: "getting-started:config",
          language: "typescript",
          filename: "src/config.ts",
          executable: true,
          verificationType: "fixture",
          verificationNotes: "Immutable configuration snapshot loader with strict validation",
          content:
            'import { createConfigurationSnapshot, type DeepReadonly } from "@rovixjs/core";\n\nexport interface AppConfig {\n  readonly host: string;\n  readonly port: number;\n  readonly corsOrigin: string;\n  readonly isDevelopment: boolean;\n}\n\nexport async function loadConfiguration(): Promise<DeepReadonly<AppConfig>> {\n  const isDevelopment = process.env.NODE_ENV !== "production";\n  const snapshot = await createConfigurationSnapshot<AppConfig>({\n    input: {\n      host: process.env.HOST ?? "127.0.0.1",\n      port: Number(process.env.PORT ?? 3000),\n      corsOrigin: process.env.CORS_ORIGIN ?? "http://localhost:3000",\n      isDevelopment,\n    },\n    validate: (cfg) => {\n      const c = cfg as AppConfig;\n      if (typeof c.port !== "number" || isNaN(c.port)) {\n        throw new Error("PORT must be a valid integer");\n      }\n      return c;\n    },\n  });\n  return snapshot.get();\n}',
        },
      },
      {
        title: "Defining Domain Features",
        text: "Features encapsulate routes, providers, and business boundaries. Define a greeting feature in `src/features/greeting/greeting.feature.ts`:",
        code: {
          id: "getting-started:feature",
          language: "typescript",
          filename: "src/features/greeting/greeting.feature.ts",
          executable: true,
          verificationType: "fixture",
          verificationNotes: "Domain feature definition and static/parametric route registration",
          content:
            'import { defineFeature } from "@rovixjs/core";\nimport type { NodeHttpRequest } from "@rovixjs/node";\nimport type { RouteRegistry } from "@rovixjs/router";\n\nexport const greetingFeature = defineFeature({\n  name: "greeting",\n});\n\nexport function registerGreetingRoutes(routes: RouteRegistry<NodeHttpRequest>): void {\n  // Static route\n  routes.get("/api/greeting", () => ({\n    body: JSON.stringify({\n      message: "Hello from RovixJS!",\n      timestamp: Date.now(),\n    }),\n    headers: { "content-type": "application/json" },\n    statusCode: 200,\n  }));\n\n  // Parametric route with :name parameter\n  routes.get("/api/greeting/:name", (ctx) => {\n    const name = ctx.params.name ?? "World";\n    return {\n      body: JSON.stringify({\n        message: `Hello, ${name}! Welcome to RovixJS.`,\n        pathname: ctx.pathname,\n      }),\n      headers: { "content-type": "application/json" },\n      statusCode: 200,\n    };\n  });\n}',
        },
      },
      {
        title: "Application Assembly (createNodeHttpApplication)",
        text: "Assemble your router, security preset, and error handlers into an application instance in `src/app.ts`:",
        code: {
          id: "getting-started:app",
          language: "typescript",
          filename: "src/app.ts",
          executable: true,
          verificationType: "fixture",
          verificationNotes: "Application assembly with security preset, health probes, and error handling",
          content:
            'import { createNodeHttpApplication, type NodeHttpRequest } from "@rovixjs/node";\nimport { createRouter } from "@rovixjs/router";\nimport { securityPreset } from "@rovixjs/security";\nimport { createHttpErrorHandler } from "@rovixjs/http";\nimport { greetingFeature, registerGreetingRoutes } from "./features/greeting/greeting.feature.js";\nimport type { AppConfig } from "./config.js";\n\nexport function createApp(config: AppConfig) {\n  const router = createRouter<NodeHttpRequest>((routes) => {\n    // 1. Production security preset (CORS, headers, rate limiting)\n    routes.use(\n      securityPreset({\n        cors: {\n          credentials: true,\n          origin: config.corsOrigin,\n        },\n        rateLimit: {\n          maxRequests: 100,\n          windowMs: 60_000,\n        },\n      }),\n    );\n\n    // 2. Kubernetes / Docker health probes\n    routes.get("/health/live", () => ({\n      body: JSON.stringify({ status: "ok", timestamp: Date.now() }),\n      headers: { "content-type": "application/json" },\n      statusCode: 200,\n    }));\n\n    routes.get("/health/ready", () => ({\n      body: JSON.stringify({ status: "ready", timestamp: Date.now() }),\n      headers: { "content-type": "application/json" },\n      statusCode: 200,\n    }));\n\n    // 3. Mount domain feature routes\n    registerGreetingRoutes(routes);\n  });\n\n  const errorHandler = createHttpErrorHandler<NodeHttpRequest>({\n    environment: config.isDevelopment ? "development" : "production",\n  });\n\n  return createNodeHttpApplication({\n    configuration: { input: config, validate: (v) => v as AppConfig },\n    features: [greetingFeature],\n    handler: router.handle,\n    http: {\n      handleRequestError: errorHandler,\n      host: config.host,\n      port: config.port,\n    },\n  });\n}',
        },
      },
      {
        title: "The Server Entrypoint & Lifecycle",
        text: "Boot the application and wire up OS process signals for graceful shutdown in `src/server.ts`:",
        code: {
          id: "getting-started:server",
          language: "typescript",
          filename: "src/server.ts",
          executable: true,
          verificationType: "fixture",
          verificationNotes: "Server startup and graceful shutdown signal handling",
          content:
            'import { createApp } from "./app.js";\nimport { loadConfiguration } from "./config.js";\n\nconst config = await loadConfiguration();\nconst app = createApp(config);\n\n// Transactional startup: compiles providers, routes, and begins listening\nawait app.initialize();\n\nconst addr = app.address;\nconsole.log(`⚡ RovixJS running at http://${addr?.host}:${addr?.port}`);\n\n// Graceful termination handling\nconst shutdown = async (signal: string) => {\n  console.log(`Received ${signal}. Draining connections and shutting down...`);\n  try {\n    await app.shutdown();\n    process.exit(0);\n  } catch (err) {\n    console.error("Shutdown error:", err);\n    process.exit(1);\n  }\n};\n\nprocess.on("SIGTERM", () => shutdown("SIGTERM"));\nprocess.on("SIGINT", () => shutdown("SIGINT"));',
        },
      },
      {
        title: "Verifying with HTTP Requests",
        text: "Send HTTP requests to verify routing and security behaviors:",
        code: {
          id: "getting-started:curl",
          language: "bash",
          executable: false,
          verificationType: "none",
          verificationNotes: "Curl command examples",
          content:
            "# Test the greeting static endpoint\ncurl -i http://127.0.0.1:3000/api/greeting\n\n# Test parametric route with wildcard URL segment\ncurl -i http://127.0.0.1:3000/api/greeting/Developer\n\n# Test liveness probe (instant loopback check)\ncurl -i http://127.0.0.1:3000/health/live",
        },
      },
      {
        title: "Handling POST Requests & JSON Payloads",
        text: "When `bodyParser: true` is enabled in application assembly, request bodies are parsed automatically without stream exhaustion. Access parsed bodies via `ctx.body` or on-demand with `await ctx.readJson()`:",
        code: {
          id: "getting-started:post-body",
          language: "typescript",
          filename: "src/features/greeting/greeting.post.ts",
          executable: false,
          verificationType: "none",
          verificationNotes: "Handling POST JSON bodies with context.readJson",
          content:
            'import type { RouteRegistry } from "@rovixjs/router";\nimport type { NodeHttpRequest } from "@rovixjs/node";\nimport { json } from "@rovixjs/http";\n\nexport function registerPostGreeting(routes: RouteRegistry<NodeHttpRequest>) {\n  routes.post("/api/greeting", async (ctx) => {\n    const body = await ctx.readJson<{ name: string }>();\n    return json({\n      success: true,\n      message: `Greeting received for ${body.name}!`,\n      timestamp: Date.now(),\n    }, 201);\n  });\n}',
        },
      },
      {
        title: "Developer Workflow & Essential Scripts",
        text: "Scaffolded projects include standard npm/pnpm scripts for a seamless developer workflow:",
        list: [
          "`pnpm run dev` — Boots the development server with live watch mode.",
          "`pnpm run typecheck` — Executes strict TypeScript verification without emitting files (`tsc --noEmit`).",
          "`pnpm run build` — Compiles production ESM assets into the `dist/` directory.",
          "`pnpm run start` — Boots the precompiled production server with minimal memory overhead.",
          "`pnpm test` — Executes Vitest unit, route, and integration tests.",
          "`pnpm exec rovix doctor` — Runs diagnostic health checks on packages, ORM pairings, and environment secrets.",
        ],
      },
    ],
  },
  {
    slug: "installation",
    title: "Installation & Setup",
    section: "Getting Started",
    description:
      "Detailed installation workflows, interactive scaffolding, non-interactive CI automation, manual package setup, and TypeScript configuration.",
    keywords: [
      "install",
      "pnpm",
      "npm",
      "yarn",
      "bun",
      "dependencies",
      "setup",
      "tsconfig",
      "esm",
    ],
    status: "stable",
    headings: [
      {
        id: "scaffolding-create-rovixjs",
        text: "Scaffolding with create-rovixjs",
        level: 2,
      },
      {
        id: "starter-template-matrix",
        text: "Starter Template Matrix",
        level: 2,
      },
      {
        id: "non-interactive-flags",
        text: "Non-Interactive Automation & CI/CD Flags",
        level: 2,
      },
      {
        id: "declarative-plans",
        text: "Declarative Project Plans (--plan)",
        level: 2,
      },
      {
        id: "manual-installation",
        text: "Manual Installation into Existing Projects",
        level: 2,
      },
      {
        id: "tsconfig-setup",
        text: "TypeScript Compiler Configuration (tsconfig.json)",
        level: 2,
      },
      {
        id: "pure-esm-standards",
        text: "Pure ESM & NodeNext Import Rules",
        level: 2,
      },
    ],
    sections: [
      {
        title: "Scaffolding with create-rovixjs",
        text: "The official project initializer `create-rovixjs` scaffolds complete, production-ready RovixJS backends with zero runtime dependencies. It supports all popular Node.js package managers:",
        code: {
          id: "installation:create-rovixjs",
          language: "bash",
          executable: false,
          verificationType: "none",
          verificationNotes: "Scaffolding commands for npm, pnpm, yarn, and bun",
          content:
            "# npm (Node.js default)\nnpm create rovixjs@latest my-app\n\n# pnpm (recommended for monorepos and speed)\npnpm create rovixjs my-app\n\n# yarn\nyarn create rovixjs my-app\n\n# bun\nbun create rovixjs my-app\n\n# or direct npx execution\nnpx create-rovixjs my-app",
        },
      },
      {
        title: "Non-Interactive Automation & CI/CD Flags",
        text: "For CI/CD pipelines, Docker builds, or scripted generation, `create-rovixjs` provides non-interactive CLI flags with full deterministic validation:",
        code: {
          id: "installation:flags",
          language: "bash",
          executable: false,
          verificationType: "none",
          verificationNotes: "Non-interactive automation CLI flags",
          content:
            "# Minimal stateless service with pnpm\npnpm create rovixjs auth-service --starter minimal --package-manager pnpm --yes\n\n# PostgreSQL API with Drizzle ORM\npnpm create rovixjs user-api --starter database --database drizzle --dialect postgresql --yes\n\n# Prisma ORM with SQLite database\npnpm create rovixjs blog-api --starter database --database prisma --dialect sqlite --yes\n\n# Document-oriented API with Mongoose (MongoDB)\npnpm create rovixjs analytics-api --starter database --database mongoose --yes\n\n# Preview planned file tree without writing to disk\npnpm create rovixjs dry-run-app --starter minimal --dry-run",
        },
      },
      {
        title: "Declarative Project Plans (--plan)",
        text: "For repeatable, version-controlled scaffolding across corporate teams, you can define a declarative JSON plan file:",
        code: {
          id: "installation:plan-json",
          language: "json",
          filename: "project.plan.json",
          executable: true,
          verificationType: "cli",
          verificationNotes: "Declarative project plan schema validation",
          content:
            '{\n  "projectName": "billing-service",\n  "targetDirectory": "./billing-service",\n  "starter": "database",\n  "database": "drizzle",\n  "dialect": "postgresql",\n  "packageManager": "pnpm",\n  "installDependencies": true,\n  "initializeGit": true\n}',
        },
        callout: {
          type: "tip",
          text: "Execute the plan file with: `pnpm create rovixjs --plan ./project.plan.json`. This guarantees 100% reproducible environments across team members and automated build agents.",
        },
      },
      {
        title: "Manual Installation into Existing Projects",
        text: "To add RovixJS into an existing TypeScript project, install the core packages directly:",
        code: {
          id: "installation:manual-install",
          language: "bash",
          executable: false,
          verificationType: "none",
          verificationNotes: "Package installation commands",
          content:
            "# Core framework runtime packages\nnpm install @rovixjs/core @rovixjs/http @rovixjs/router @rovixjs/node @rovixjs/security @rovixjs/validation\n\n# Developer CLI and TypeScript declarations\nnpm install --save-dev @rovixjs/cli @types/node typescript vitest",
        },
      },
      {
        title: "TypeScript Compiler Configuration (tsconfig.json)",
        text: "RovixJS requires TypeScript 5.7+ configured with `module: NodeNext` and `moduleResolution: NodeNext`. Strict typechecking ensures compile-time token safety without decorator metadata:",
        code: {
          id: "installation:tsconfig",
          language: "json",
          filename: "tsconfig.json",
          executable: false,
          verificationType: "compile",
          verificationNotes: "Canonical TypeScript configuration for pure ESM",
          content:
            '{\n  "compilerOptions": {\n    "target": "ES2022",\n    "module": "NodeNext",\n    "moduleResolution": "NodeNext",\n    "lib": ["ES2022"],\n    "strict": true,\n    "noImplicitAny": true,\n    "strictNullChecks": true,\n    "noUncheckedIndexedAccess": true,\n    "exactOptionalPropertyTypes": false,\n    "esModuleInterop": true,\n    "skipLibCheck": true,\n    "forceConsistentCasingInFileNames": true,\n    "outDir": "dist"\n  },\n  "include": ["src/**/*"]\n}',
        },
        callout: {
          type: "important",
          text: "Notice that `experimentalDecorators` and `emitDecoratorMetadata` are completely omitted. RovixJS uses pure TypeScript constructors and branded tokens, ensuring zero compiler pollution.",
        },
      },
      {
        title: "Pure ESM & NodeNext Import Rules",
        text: 'Ensure your `package.json` declares `"type": "module"`. Under NodeNext module resolution, all relative imports in TypeScript source files must use explicit `.js` extensions:',
        code: {
          id: "installation:nodenext-imports",
          language: "typescript",
          executable: false,
          verificationType: "none",
          verificationNotes: "Illustrative ESM syntax rules",
          content:
            '// Correct NodeNext ESM import:\nimport { greetingFeature } from "./features/greeting/greeting.feature.js";\n\n// Incorrect (causes runtime module resolution failure in Node.js):\n// import { greetingFeature } from "./features/greeting/greeting.feature";',
        },
      },
    ],
  },
  {
    slug: "project-structure",
    title: "Project Structure",
    section: "Getting Started",
    description:
      "Explore canonical directory structures, hexagonal architecture, and scalable domain feature encapsulation.",
    keywords: [
      "directory",
      "layout",
      "structure",
      "hexagonal",
      "modules",
      "organization",
      "conventions",
    ],
    status: "stable",
    headings: [
      {
        id: "canonical-file-tree",
        text: "Canonical Project File Tree",
        level: 2,
      },
      {
        id: "hexagonal-modularity",
        text: "Hexagonal Feature-Based Architecture",
        level: 2,
      },
      {
        id: "anatomy-of-a-feature",
        text: "Anatomy of a Domain Feature",
        level: 2,
      },
      {
        id: "dependency-boundaries",
        text: "Monorepo Package Boundaries & Dependency Flow",
        level: 2,
      },
      {
        id: "naming-conventions",
        text: "File Naming & Code Conventions",
        level: 2,
      },
    ],
    sections: [
      {
        title: "Canonical Project File Tree",
        text: "RovixJS projects are organized by business domain features rather than technical layers. Below is the file tree of a production-grade database starter application:",
        code: {
          id: "project-structure:tree",
          language: "text",
          filename: "Canonical Project Structure",
          executable: false,
          verificationType: "none",
          verificationNotes: "Canonical directory layout specification",
          content:
            'my-rovix-api/\n├── src/\n│   ├── config.ts                    # Deeply immutable configuration snapshot\n│   ├── app.ts                       # Application builder, middleware, and router assembly\n│   ├── server.ts                    # HTTP server entrypoint & graceful shutdown signals\n│   └── features/                    # Encapsulated business domain features\n│       ├── health/                  # Kubernetes liveness & readiness health probes\n│       │   ├── health.feature.ts    # Feature definition & route registration\n│       │   └── health.test.ts       # Vitest route tests\n│       └── users/                   # Complete domain feature\n│           ├── users.tokens.ts      # Branded DI tokens for services and repositories\n│           ├── users.service.ts     # Business logic layer (constructor injected)\n│           ├── users.repository.ts  # Database access layer (Drizzle/Prisma/Mongoose)\n│           ├── users.controller.ts  # Route handlers with RouteContext\n│           ├── users.validator.ts   # Standard Schema input validation (Zod)\n│           ├── users.feature.ts     # Feature export & route wiring\n│           └── users.test.ts        # Unit & integration test suite\n├── drizzle.config.ts                # ORM schema & migration configuration (if Drizzle)\n├── package.json                     # Pure ESM ("type": "module") with scripts\n├── tsconfig.json                    # Strict TypeScript configuration (NodeNext)\n└── vitest.config.ts                 # Fast in-memory unit & E2E test runner',
        },
      },
      {
        title: "Hexagonal Feature-Based Architecture",
        text: "Traditional frameworks encourage organizing code into technical silos (`controllers/`, `services/`, `models/`, `modules/`). In medium-to-large projects, this causes massive file sprawl, cross-feature coupling, and high cognitive load. RovixJS enforces hexagonal feature modularity where all files relating to a single domain concept live together in one directory (`src/features/<feature-name>/`). Features can be added, updated, or deleted without touching unrelated codebase areas.",
      },
      {
        title: "Anatomy of a Domain Feature",
        text: "A complete RovixJS domain feature consists of cohesive, single-responsibility files:",
        list: [
          "`<name>.tokens.ts`: Declares unique compile-time tokens via `createToken<T>()`.",
          "`<name>.service.ts`: Implements pure business logic, decoupled from HTTP and transport concepts.",
          "`<name>.repository.ts`: Handles data persistence via native ORM/ODM clients.",
          "`<name>.controller.ts`: Maps incoming HTTP `RouteContext` to service calls and constructs typed `HttpResponse` objects.",
          "`<name>.validator.ts`: Defines runtime request validation schemas using Standard Schema v1 (Zod, Valibot, ArkType).",
          "`<name>.feature.ts`: Registers providers and routes using `defineFeature()`.",
        ],
      },
      {
        title: "Monorepo Package Boundaries & Dependency Flow",
        text: "RovixJS enforces strict unidirectional dependency rules across framework layers:",
        list: [
          "`core` has 0 external dependencies (no HTTP, no router, no ORM).",
          "`http` defines transport-neutral request/response and error contracts.",
          "`router` depends exclusively on `@rovixjs/http` contracts.",
          "`node` integrates `node:http` using `@rovixjs/core` resource management and `@rovixjs/http` contracts, independent of router implementation.",
          "Domain features depend inward on stable contracts, never outward on transport adapters.",
        ],
      },
      {
        title: "File Naming & Code Conventions",
        text: "All files adhere to strict lowercase kebab-case naming: `[feature-name].[role].ts`. This ensures cross-platform consistency across Windows, macOS, and Linux filesystems without case-sensitivity bugs.",
      },
    ],
  },
  {
    slug: "crud-tutorial",
    title: "Complete Users CRUD Tutorial",
    section: "Getting Started",
    description:
      "A complete, beginner-accessible step-by-step tutorial building a production Users CRUD REST API with PostgreSQL, Drizzle ORM, constructor DI, Zod validation, and automated Vitest tests.",
    keywords: [
      "crud",
      "tutorial",
      "users",
      "drizzle",
      "postgresql",
      "validation",
      "zod",
      "rest-api",
      "controllers",
      "services",
      "vitest",
      "testing",
    ],
    status: "stable",
    headings: [
      {
        id: "tutorial-overview",
        text: "Tutorial Overview & Prerequisites",
        level: 2,
      },
      {
        id: "project-scaffolding",
        text: "Step 1: Scaffolding the Project via create-rovixjs",
        level: 2,
      },
      {
        id: "database-schema",
        text: "Step 2: Defining the Database Schema (Drizzle ORM)",
        level: 2,
      },
      {
        id: "database-connection",
        text: "Step 3: Database Connection & Feature Registration",
        level: 2,
      },
      {
        id: "request-validation",
        text: "Step 4: Request Validation Schemas (Zod / Standard Schema)",
        level: 2,
      },
      {
        id: "user-service",
        text: "Step 5: User Domain Service with Constructor DI",
        level: 2,
      },
      {
        id: "user-controller",
        text: "Step 6: User Controller with RouteContext & Handlers",
        level: 2,
      },
      {
        id: "feature-wiring",
        text: "Step 7: Domain Feature Wiring & Route Registration",
        level: 2,
      },
      {
        id: "application-assembly",
        text: "Step 8: Application Assembly & Production Hardening",
        level: 2,
      },
      {
        id: "server-entrypoint",
        text: "Step 9: Server Entrypoint & Process Signals",
        level: 2,
      },
      {
        id: "verifying-crud-curl",
        text: "Step 10: Verifying All CRUD Operations with curl",
        level: 2,
      },
      {
        id: "automated-vitest",
        text: "Step 11: Automated End-to-End Testing with Vitest",
        level: 2,
      },
      {
        id: "architectural-limitations",
        text: "Current Capabilities & Architectural Boundaries",
        level: 2,
      },
    ],
    sections: [
      {
        title: "Tutorial Overview & Prerequisites",
        text: "In this comprehensive tutorial, you will build a complete, production-grade Users CRUD (Create, Read, Update, Delete) REST API from scratch using RovixJS and Drizzle ORM with PostgreSQL. You will learn how the framework's zero-decorator constructor dependency injection, radix router, Standard Schema request validation, and centralized RFC 7807 error handling work together seamlessly.",
        callout: {
          type: "note",
          text: "Prerequisites: Node.js >= 20.10.0 (Node 22 or 24 LTS recommended), pnpm or npm, and familiarity with TypeScript basics. No prior experience with RovixJS is required.",
        },
        list: [
          "POST /api/users — Create a new user (201 Created with validation & unique email check)",
          "GET /api/users — List all users with pagination (200 OK)",
          "GET /api/users/:id — Retrieve a single user by UUID (200 OK or 404 Not Found)",
          "PUT /api/users/:id — Update existing user fields (200 OK with validation)",
          "DELETE /api/users/:id — Permanently remove user (204 No Content)",
        ],
      },
      {
        title: "Step 1: Scaffolding the Project via create-rovixjs",
        text: "Scaffold a new database-enabled project using the official `create-rovixjs` CLI initializer. We select the `database` starter template with `drizzle` and `postgresql`:",
        code: {
          id: "crud:cli-create",
          language: "bash",
          executable: false,
          verificationType: "none",
          verificationNotes: "Project scaffolding via create-rovixjs CLI",
          content:
            "# Scaffold a new project with Drizzle ORM and PostgreSQL\npnpm create rovixjs users-crud-api --starter database --database drizzle --dialect postgresql --yes\n\n# Navigate to project root\ncd users-crud-api\n\n# Verify dependencies and TypeScript compiler sanity\npnpm run typecheck",
        },
      },
      {
        title: "Step 2: Defining the Database Schema (Drizzle ORM)",
        text: "Define your relational data schema in `src/database/schema.ts`. We specify the `users` table with standard fields including a unique email constraint and automatic timestamps:",
        code: {
          id: "crud:schema",
          language: "typescript",
          filename: "src/database/schema.ts",
          executable: true,
          verificationType: "compile",
          verificationNotes: "Drizzle relational schema definition for users table",
          content:
            'import { pgTable, text, timestamp, varchar } from "drizzle-orm/pg-core";\n\nexport const users = pgTable("users", {\n  id: varchar("id", { length: 36 }).primaryKey(),\n  email: text("email").notNull().unique(),\n  name: text("name").notNull(),\n  role: varchar("role", { length: 20 }).default("member").notNull(),\n  createdAt: timestamp("created_at").defaultNow().notNull(),\n  updatedAt: timestamp("updated_at").defaultNow().notNull(),\n});\n\nexport type User = typeof users.$inferSelect;\nexport type NewUser = typeof users.$inferInsert;',
        },
      },
      {
        title: "Step 3: Database Connection & Feature Registration",
        text: "In `src/database/connection.ts`, initialize the PostgreSQL connection pool using `pg.Pool`, bind it to Drizzle, and export a RovixJS database feature via `createDrizzleFeature()`:",
        code: {
          id: "crud:connection",
          language: "typescript",
          filename: "src/database/connection.ts",
          executable: true,
          verificationType: "compile",
          verificationNotes: "Drizzle database feature creation and connection pool binding",
          content:
            'import { createDrizzleFeature } from "@rovixjs/db-drizzle";\nimport { drizzle } from "drizzle-orm/node-postgres";\nimport pg from "pg";\nimport * as schema from "./schema.js";\n\nconst defaultUrl = "postgresql://postgres:postgres@localhost:5432/users_db";\nconst pool = new pg.Pool({\n  connectionString: process.env.DATABASE_URL ?? defaultUrl,\n});\n\nexport const db = drizzle(pool, { schema });\n\nexport const databaseFeature = createDrizzleFeature({\n  db: { db, client: pool },\n  name: "default",\n});',
        },
        callout: {
          type: "tip",
          text: "Automated Teardown: When your application shuts down (e.g. on SIGTERM), RovixJS automatically invokes pool.end() in reverse order, draining active database transactions cleanly before process exit.",
        },
      },
      {
        title: "Step 4: Request Validation Schemas (Zod / Standard Schema)",
        text: "RovixJS supports Standard Schema v1 (`~standard`) natively. Define your input validation schemas in `src/features/users/users.validator.ts` using Zod:",
        code: {
          id: "crud:validator",
          language: "typescript",
          filename: "src/features/users/users.validator.ts",
          executable: true,
          verificationType: "compile",
          verificationNotes: "Zod input schemas for user creation and updates",
          content:
            'import { z } from "zod";\n\nexport const CreateUserSchema = z.object({\n  email: z.string().email("A valid email address is required"),\n  name: z.string().min(2, "Name must contain at least 2 characters"),\n  role: z.enum(["admin", "member"]).default("member"),\n});\n\nexport const UpdateUserSchema = z.object({\n  email: z.string().email("A valid email address is required").optional(),\n  name: z.string().min(2, "Name must contain at least 2 characters").optional(),\n  role: z.enum(["admin", "member"]).optional(),\n});\n\nexport type CreateUserInput = z.infer<typeof CreateUserSchema>;\nexport type UpdateUserInput = z.infer<typeof UpdateUserSchema>;',
        },
      },
      {
        title: "Step 5: User Domain Service with Constructor DI",
        text: "Create `src/features/users/users.service.ts`. Notice that constructor injection uses pure TypeScript with `static readonly inject = [getDrizzleToken()] as const` without any decorators or reflection polyfills:",
        code: {
          id: "crud:service",
          language: "typescript",
          filename: "src/features/users/users.service.ts",
          executable: true,
          verificationType: "compile",
          verificationNotes: "User domain service with constructor dependency injection and business logic",
          content:
            'import { getDrizzleToken } from "@rovixjs/db-drizzle";\nimport { NotFoundError, ConflictError } from "@rovixjs/http";\nimport { eq } from "drizzle-orm";\nimport type { NodePgDatabase } from "drizzle-orm/node-postgres";\nimport * as schema from "../../database/schema.js";\nimport type { CreateUserInput, UpdateUserInput } from "./users.validator.js";\n\nexport class UserService {\n  static readonly inject = [getDrizzleToken()] as const;\n\n  constructor(private readonly db: NodePgDatabase<typeof schema>) {}\n\n  async findAll(options?: { limit?: number; offset?: number }) {\n    const limit = options?.limit ?? 50;\n    const offset = options?.offset ?? 0;\n    return this.db.select().from(schema.users).limit(limit).offset(offset);\n  }\n\n  async findById(id: string) {\n    const [user] = await this.db.select().from(schema.users).where(eq(schema.users.id, id));\n    if (!user) {\n      throw new NotFoundError(`User with id "${id}" was not found.`);\n    }\n    return user;\n  }\n\n  async create(data: CreateUserInput) {\n    const [existing] = await this.db.select().from(schema.users).where(eq(schema.users.email, data.email));\n    if (existing) {\n      throw new ConflictError(`User with email "${data.email}" already exists.`);\n    }\n    const id = crypto.randomUUID();\n    const [created] = await this.db.insert(schema.users).values({\n      id,\n      email: data.email,\n      name: data.name,\n      role: data.role ?? "member",\n    }).returning();\n    return created!;\n  }\n\n  async update(id: string, data: UpdateUserInput) {\n    await this.findById(id);\n    if (data.email) {\n      const [existing] = await this.db.select().from(schema.users).where(eq(schema.users.email, data.email));\n      if (existing && existing.id !== id) {\n        throw new ConflictError(`Email "${data.email}" is already taken by another account.`);\n      }\n    }\n    const [updated] = await this.db.update(schema.users).set({\n      ...data,\n      updatedAt: new Date(),\n    }).where(eq(schema.users.id, id)).returning();\n    return updated!;\n  }\n\n  async delete(id: string) {\n    await this.findById(id);\n    await this.db.delete(schema.users).where(eq(schema.users.id, id));\n    return true;\n  }\n}',
        },
      },
      {
        title: "Step 6: User Controller with RouteContext & Handlers",
        text: "Create `src/features/users/users.controller.ts` to bridge HTTP requests with domain service calls. It extracts query parameters, path variables (`ctx.params.id`), validated bodies (`getValidatedData()`), and returns typed HTTP responses using `json()` and `empty()`:",
        code: {
          id: "crud:controller",
          language: "typescript",
          filename: "src/features/users/users.controller.ts",
          executable: true,
          verificationType: "compile",
          verificationNotes: "User controller action handlers with typed RouteContext",
          content:
            'import type { RouteContext } from "@rovixjs/router";\nimport type { NodeHttpRequest } from "@rovixjs/node";\nimport { getValidatedData } from "@rovixjs/validation";\nimport type { UserService } from "./users.service.js";\nimport type { CreateUserInput, UpdateUserInput } from "./users.validator.js";\n\nexport class UserController {\n  constructor(private readonly userService: UserService) {}\n\n  async list(ctx: RouteContext<NodeHttpRequest>) {\n    const params = new URLSearchParams(ctx.queryString);\n    const page = Math.max(1, Number(params.get("page") ?? 1));\n    const limit = Math.min(100, Math.max(1, Number(params.get("limit") ?? 20)));\n    const offset = (page - 1) * limit;\n\n    const users = await this.userService.findAll({ limit, offset });\n    return {\n      body: JSON.stringify({ data: users, pagination: { page, limit } }),\n      headers: { "content-type": "application/json" },\n      statusCode: 200,\n    };\n  }\n\n  async getById(ctx: RouteContext<NodeHttpRequest>) {\n    const user = await this.userService.findById(ctx.params.id as string);\n    return {\n      body: JSON.stringify(user),\n      headers: { "content-type": "application/json" },\n      statusCode: 200,\n    };\n  }\n\n  async create(ctx: RouteContext<NodeHttpRequest>) {\n    const validated = getValidatedData<{ body: CreateUserInput }>(ctx);\n    const created = await this.userService.create(validated.body);\n    return {\n      body: JSON.stringify(created),\n      headers: { "content-type": "application/json" },\n      statusCode: 201,\n    };\n  }\n\n  async update(ctx: RouteContext<NodeHttpRequest>) {\n    const validated = getValidatedData<{ body: UpdateUserInput }>(ctx);\n    const updated = await this.userService.update(ctx.params.id as string, validated.body);\n    return {\n      body: JSON.stringify(updated),\n      headers: { "content-type": "application/json" },\n      statusCode: 200,\n    };\n  }\n\n  async remove(ctx: RouteContext<NodeHttpRequest>) {\n    await this.userService.delete(ctx.params.id as string);\n    return { statusCode: 204 };\n  }\n}',
        },
      },
      {
        title: "Step 7: Domain Feature Wiring & Route Registration",
        text: "In `src/features/users/users.feature.ts`, define the domain feature boundary with `defineFeature()` and register route handlers with validation middleware:",
        code: {
          id: "crud:feature",
          language: "typescript",
          filename: "src/features/users/users.feature.ts",
          executable: true,
          verificationType: "compile",
          verificationNotes: "Domain feature definition and route group registration with validation",
          content:
            'import { defineFeature } from "@rovixjs/core";\nimport { createValidationMiddleware } from "@rovixjs/validation";\nimport type { NodeHttpRequest } from "@rovixjs/node";\nimport type { RouteRegistry } from "@rovixjs/router";\nimport { UserService } from "./users.service.js";\nimport { UserController } from "./users.controller.js";\nimport { CreateUserSchema, UpdateUserSchema } from "./users.validator.js";\n\nexport const usersFeature = defineFeature({\n  name: "users",\n  providers: [UserService],\n});\n\nexport function registerUserRoutes(\n  routes: RouteRegistry<NodeHttpRequest>,\n  getUserService: () => UserService | undefined,\n): void {\n  const getController = () => {\n    const service = getUserService();\n    if (!service) throw new Error("UserService is unavailable in DI container");\n    return new UserController(service);\n  };\n\n  routes.group("/api/users", (userRoutes) => {\n    // 1. List users with pagination\n    userRoutes.get("/", (ctx) => getController().list(ctx));\n\n    // 2. Create new user with schema validation\n    userRoutes.post(\n      "/",\n      {\n        middleware: [\n          createValidationMiddleware({\n            body: CreateUserSchema,\n            getBody: (ctx: any) => ctx.body,\n          }),\n        ],\n      },\n      (ctx) => getController().create(ctx),\n    );\n\n    // 3. Get user by ID\n    userRoutes.get("/:id", (ctx) => getController().getById(ctx));\n\n    // 4. Update user by ID\n    userRoutes.put(\n      "/:id",\n      {\n        middleware: [\n          createValidationMiddleware({\n            body: UpdateUserSchema,\n            getBody: (ctx: any) => ctx.body,\n          }),\n        ],\n      },\n      (ctx) => getController().update(ctx),\n    );\n\n    // 5. Delete user by ID (204 No Content)\n    userRoutes.delete("/:id", (ctx) => getController().remove(ctx));\n  });\n}',
        },
      },
      {
        title: "Step 8: Application Assembly & Production Hardening",
        text: "In `src/app.ts`, assemble the application with `createNodeHttpApplication()`, enabling `bodyParser: true`, `securityPreset()`, and centralized RFC 7807 error handling:",
        code: {
          id: "crud:app",
          language: "typescript",
          filename: "src/app.ts",
          executable: true,
          verificationType: "compile",
          verificationNotes: "Application assembly with security preset, body parsing, and error boundary",
          content:
            'import { createNodeHttpApplication, type NodeHttpRequest } from "@rovixjs/node";\nimport { createRouter } from "@rovixjs/router";\nimport { securityPreset } from "@rovixjs/security";\nimport { createHttpErrorHandler } from "@rovixjs/http";\nimport { databaseFeature } from "./database/connection.js";\nimport { usersFeature, registerUserRoutes } from "./features/users/users.feature.js";\nimport { UserService } from "./features/users/users.service.js";\n\nexport interface AppConfig {\n  readonly host: string;\n  readonly port: number;\n  readonly isDevelopment: boolean;\n}\n\nexport function createApp(config: AppConfig) {\n  const errorHandler = createHttpErrorHandler<NodeHttpRequest>({\n    environment: config.isDevelopment ? "development" : "production",\n  });\n\n  const router = createRouter<NodeHttpRequest>((routes) => {\n    routes.use(\n      securityPreset({\n        cors: { credentials: true, origin: "*" },\n        rateLimit: { maxRequests: 500, windowMs: 60_000 },\n      }),\n    );\n\n    routes.get("/health/live", () => ({\n      statusCode: 200,\n      headers: { "content-type": "application/json" },\n      body: JSON.stringify({ status: "ok" }),\n    }));\n\n    registerUserRoutes(routes, () => application.container?.get(UserService));\n  });\n\n  const application: ReturnType<typeof createNodeHttpApplication> = createNodeHttpApplication({\n    configuration: { input: config, validate: (v) => v as AppConfig },\n    features: [databaseFeature, usersFeature],\n    handler: router.handle,\n    http: {\n      handleRequestError: errorHandler,\n      host: config.host,\n      port: config.port,\n    },\n  });\n\n  return application;\n}',
        },
      },
      {
        title: "Step 9: Server Entrypoint & Process Signals",
        text: "In `src/server.ts`, boot the service and listen for operating system signals (`SIGINT`, `SIGTERM`) for zero-downtime graceful shutdown:",
        code: {
          id: "crud:server",
          language: "typescript",
          filename: "src/server.ts",
          executable: true,
          verificationType: "compile",
          verificationNotes: "Server bootstrap and signal handling",
          content:
            'import { createApp } from "./app.js";\n\nconst app = createApp({\n  host: process.env.HOST ?? "127.0.0.1",\n  port: Number(process.env.PORT ?? 3000),\n  isDevelopment: process.env.NODE_ENV !== "production",\n});\n\nawait app.initialize();\nconsole.log(`⚡ Users CRUD API listening on http://${app.address?.host}:${app.address?.port}`);\n\nconst shutdown = async (signal: string) => {\n  console.log(`Received ${signal}. Shutting down cleanly...`);\n  await app.shutdown();\n  process.exit(0);\n};\n\nprocess.on("SIGINT", () => shutdown("SIGINT"));\nprocess.on("SIGTERM", () => shutdown("SIGTERM"));',
        },
      },
      {
        title: "Step 10: Verifying All CRUD Operations with curl",
        text: "You can test all five REST endpoints directly from your terminal using curl:",
        code: {
          id: "crud:curl",
          language: "bash",
          executable: false,
          verificationType: "none",
          verificationNotes: "Terminal curl commands for testing all CRUD endpoints",
          content:
            '# 1. CREATE USER (POST 201 Created)\ncurl -i -X POST http://127.0.0.1:3000/api/users \\\n  -H "Content-Type: application/json" \\\n  -d \'{"email":"ada@example.com","name":"Ada Lovelace","role":"admin"}\'\n\n# 2. LIST USERS (GET 200 OK)\ncurl -i "http://127.0.0.1:3000/api/users?page=1&limit=10"\n\n# 3. GET SINGLE USER BY ID (GET 200 OK)\ncurl -i http://127.0.0.1:3000/api/users/<USER_UUID>\n\n# 4. UPDATE USER (PUT 200 OK)\ncurl -i -X PUT http://127.0.0.1:3000/api/users/<USER_UUID> \\\n  -H "Content-Type: application/json" \\\n  -d \'{"name":"Ada Lovelace (Countess)"}\'\n\n# 5. DELETE USER (DELETE 204 No Content)\ncurl -i -X DELETE http://127.0.0.1:3000/api/users/<USER_UUID>\n\n# 6. TEST VALIDATION ERROR (POST 400 Bad Request with RFC 7807)\ncurl -i -X POST http://127.0.0.1:3000/api/users \\\n  -H "Content-Type: application/json" \\\n  -d \'{"email":"not-an-email","name":"A"}\'',
        },
      },
      {
        title: "Step 11: Automated End-to-End Testing with Vitest",
        text: "Write comprehensive automated integration tests in `test/users.e2e.test.ts`. By configuring `port: 0`, the operating system dynamically assigns an unused ephemeral TCP port, enabling concurrent test execution without port collisions:",
        code: {
          id: "crud:test",
          language: "typescript",
          filename: "test/users.e2e.test.ts",
          executable: true,
          verificationType: "compile",
          verificationNotes: "Complete Vitest automated E2E test suite for Users CRUD",
          content:
            'import { afterEach, beforeEach, describe, expect, it } from "vitest";\nimport { createApp } from "../src/app.js";\nimport type { NodeHttpApplication } from "@rovixjs/node";\n\ndescribe("Users CRUD API E2E", () => {\n  let app: NodeHttpApplication;\n  let baseUrl: string;\n\n  beforeEach(async () => {\n    app = createApp({ host: "127.0.0.1", port: 0, isDevelopment: true });\n    await app.initialize();\n    baseUrl = `http://127.0.0.1:${app.address!.port}`;\n  });\n\n  afterEach(async () => {\n    await app.shutdown();\n  });\n\n  it("executes full CRUD lifecycle cleanly", async () => {\n    // 1. Create User (POST)\n    const createRes = await fetch(`${baseUrl}/api/users`, {\n      method: "POST",\n      headers: { "content-type": "application/json" },\n      body: JSON.stringify({ email: "ada@example.com", name: "Ada Lovelace", role: "admin" }),\n    });\n    expect(createRes.status).toBe(201);\n    const created = (await createRes.json()) as { id: string; email: string };\n    expect(created.email).toBe("ada@example.com");\n    expect(created.id).toBeDefined();\n\n    // 2. Read All Users (GET)\n    const listRes = await fetch(`${baseUrl}/api/users`);\n    expect(listRes.status).toBe(200);\n    const list = (await listRes.json()) as { data: unknown[] };\n    expect(Array.isArray(list.data)).toBe(true);\n\n    // 3. Read Single User by ID (GET)\n    const getRes = await fetch(`${baseUrl}/api/users/${created.id}`);\n    expect(getRes.status).toBe(200);\n    const fetched = (await getRes.json()) as { name: string };\n    expect(fetched.name).toBe("Ada Lovelace");\n\n    // 4. Update User (PUT)\n    const updateRes = await fetch(`${baseUrl}/api/users/${created.id}`, {\n      method: "PUT",\n      headers: { "content-type": "application/json" },\n      body: JSON.stringify({ name: "Ada Lovelace (Countess)" }),\n    });\n    expect(updateRes.status).toBe(200);\n    const updated = (await updateRes.json()) as { name: string };\n    expect(updated.name).toBe("Ada Lovelace (Countess)");\n\n    // 5. Delete User (DELETE)\n    const delRes = await fetch(`${baseUrl}/api/users/${created.id}`, { method: "DELETE" });\n    expect(delRes.status).toBe(204);\n\n    // 6. Verify Deleted (404)\n    const missingRes = await fetch(`${baseUrl}/api/users/${created.id}`);\n    expect(missingRes.status).toBe(404);\n  });\n});',
        },
      },
      {
        title: "Current Capabilities & Architectural Boundaries",
        text: "The Users CRUD tutorial demonstrates patterns that are 100% supported by the current RovixJS runtime. Note the following architectural boundaries:",
        list: [
          "Constructor DI over Decorators: Services use `static readonly inject = [TOKEN]` or `defineProvider()`. Experimental TypeScript decorators (`@Injectable()`) are intentionally not supported.",
          "Native ORM Exposure: RovixJS does not wrap Drizzle, Prisma, or Mongoose with synthetic query builders. You write native ORM queries with full TypeScript autocomplete.",
          "Non-Destructive Context Storage: Validated data is stored in WeakMap storage accessed via `getValidatedData(ctx)` rather than mutating frozen router contexts.",
          "RFC 7807 Problem Details: All framework and validation errors produce standard `application/problem+json` response envelopes with machine-readable error codes.",
        ],
      },
    ],
  },
  {
    slug: "core-concepts",
    title: "Core Concepts",
    section: "Architecture & Lifecycle",
    description:
      "Constructor-based dependency injection, type-safe branded tokens, provider scopes, cycle detection, and zero-decorator graph compilation.",
    keywords: [
      "di",
      "dependency-injection",
      "tokens",
      "providers",
      "containers",
      "ioc",
      "cycles",
      "scopes",
    ],
    status: "stable",
    headings: [
      {
        id: "zero-decorator-di",
        text: "The Zero-Decorator Dependency Injection Engine",
        level: 2,
      },
      {
        id: "branded-tokens",
        text: "Type-Safe Branded Tokens (createToken)",
        level: 2,
      },
      {
        id: "provider-types",
        text: "The Four Provider Types (Class, Factory, Value, Alias)",
        level: 2,
      },
      {
        id: "provider-scopes",
        text: "Provider Scopes (Singleton, Request, Transient)",
        level: 2,
      },
      {
        id: "graph-resolution",
        text: "Dependency Graph Resolution & Cycle Prevention",
        level: 2,
      },
      {
        id: "dx-parity",
        text: "Hybrid Functional & Class-Based DX Parity",
        level: 2,
      },
      {
        id: "request-scope-disposal",
        text: "Request-Scoped Containers & Automatic Disposal",
        level: 2,
      },
    ],
    sections: [
      {
        title: "The Zero-Decorator Dependency Injection Engine",
        text: "Dependency Injection (DI) in RovixJS is explicit, constructor-based, and completely decoupled from experimental TypeScript decorators. The container builds a directed acyclic graph (DAG) of providers at boot time, validating dependency scopes, detecting cycles, and instantiating singletons deterministically before the server accepts traffic.",
        callout: {
          type: "note",
          text: "RovixJS does not require `reflect-metadata`. Provider graphs are compiled during startup, and both functional and class-based controller workloads are covered by the Phase 10 benchmark suite.",
        },
      },
      {
        title: "Type-Safe Branded Tokens (createToken)",
        text: "Tokens identify dependencies in the container. Created via `createToken<T>(name)`, they carry phantom type information (`Token<T>`) guaranteeing compile-time type safety when resolving from containers:",
        code: {
          id: "core-concepts:tokens",
          language: "typescript",
          filename: "src/features/users/users.tokens.ts",
          executable: true,
          verificationType: "compile",
          verificationNotes: "Branded dependency injection tokens with compile-time type safety",
          content:
            'import { createToken } from "@rovixjs/core";\nimport type { UserService } from "./users.service.js";\nimport type { UserRepository } from "./users.repository.js";\n\nexport const USER_TOKENS = {\n  Service: createToken<UserService>("USER_SERVICE"),\n  Repository: createToken<UserRepository>("USER_REPOSITORY"),\n};',
        },
      },
      {
        title: "The Four Provider Types (Class, Factory, Value, Alias)",
        text: "RovixJS supports four flexible provider strategies to handle any architecture or legacy migration need:",
        code: {
          id: "core-concepts:providers",
          language: "typescript",
          filename: "src/features/users/users.providers.ts",
          executable: true,
          verificationType: "execute",
          verificationNotes: "Provider definitions across class, factory, value, and alias strategies",
          content:
            'import { defineProvider, createToken } from "@rovixjs/core";\nimport { USER_TOKENS } from "./users.tokens.js";\nimport { UserService } from "./users.service.js";\nimport { UserRepository } from "./users.repository.js";\n\n// 1. Class Provider (injects dependencies into constructor parameters)\nexport const userServiceProvider = defineProvider({\n  provide: USER_TOKENS.Service,\n  useClass: UserService,\n  inject: [USER_TOKENS.Repository] as const,\n  scope: "singleton",\n});\n\n// 2. Factory Provider (dynamic asynchronous or synchronous factory)\nexport const userRepositoryProvider = defineProvider({\n  provide: USER_TOKENS.Repository,\n  factory: () => new UserRepository(),\n  scope: "singleton",\n});\n\n// 3. Value Provider (static values, configuration objects, or clients)\nexport const apiVersionProvider = defineProvider({\n  provide: createToken<string>("API_VERSION"),\n  useValue: "v1.2.0",\n});\n\n// 4. Alias Provider (maps an interface token to an existing provider token)\nexport const serviceAliasProvider = defineProvider({\n  provide: createToken<UserService>("BASE_USER_SERVICE"),\n  useExisting: USER_TOKENS.Service,\n});',
        },
      },
      {
        title: "Provider Scopes (Singleton, Request, Transient)",
        text: "Providers declare their lifecycle scope explicitly, determining how instances are cached and destroyed:",
        table: {
          headers: ["Scope", "Lifecycle Behavior", "Use Cases"],
          rows: [
            [
              "singleton (default)",
              "Created once during boot, cached in ApplicationContainer for process duration",
              "Database connection pools, stateless services, clients",
            ],
            [
              "request",
              "Created fresh per incoming HTTP request inside RequestScopeContainer, disposed on response completion",
              "Request correlation IDs, tenant contexts, audit loggers",
            ],
            [
              "transient",
              "Created fresh on every resolution call without caching",
              "Heavy calculation helpers, unbuffered buffers, ephemeral counters",
            ],
          ],
        },
        callout: {
          type: "warning",
          text: "Scope Safety Invariant: A `singleton` provider CANNOT depend on a `request` scoped provider. RovixJS validates this invariant during graph compilation and immediately throws `ProviderScopeError` during startup to prevent dangerous memory leaks.",
        },
      },
      {
        title: "Dependency Graph Resolution & Cycle Prevention",
        text: "During `app.initialize()`, the `ProviderGraphBuilder` compiles all providers using Kahn's topological sorting algorithm. If a circular dependency is detected (e.g. ServiceA -> ServiceB -> ServiceA), the boot sequence throws a descriptive `ProviderCycleError` identifying the exact cycle path before any ports are opened.",
      },
      {
        title: "Hybrid Functional & Class-Based DX Parity",
        text: "RovixJS supports both class-based object-oriented architectures and modern functional patterns with 100% feature parity:",
        code: {
          id: "core-concepts:hybrid-dx",
          language: "typescript",
          filename: "Class vs Functional Comparison",
          executable: true,
          verificationType: "compile",
          verificationNotes: "Class controller vs functional handler DX comparison",
          content:
            '// Pattern A: Class-based with static injection descriptor\nexport class UsersController {\n  static readonly inject = [USER_TOKENS.Service] as const;\n\n  constructor(private readonly users: UserService) {}\n\n  async listUsers(ctx: RouteContext): Promise<HttpResponse> {\n    const list = await this.users.findAll();\n    return { statusCode: 200, body: JSON.stringify(list) };\n  }\n}\n\n// Pattern B: Functional route handler with typed context resolution\nexport function registerUserRoutes(routes: RouteRegistry, container: ApplicationContainer) {\n  const users = container.get(USER_TOKENS.Service);\n\n  routes.get("/api/users", async (ctx) => {\n    const list = await users.findAll();\n    return { statusCode: 200, body: JSON.stringify(list) };\n  });\n}',
        },
      },
    ],
  },
  {
    slug: "application-lifecycle",
    title: "Application Lifecycle",
    section: "Architecture & Lifecycle",
    description:
      "Deterministic application states, transactional startup with automatic rollback, bounded graceful shutdown, and disposable resource contracts.",
    keywords: [
      "lifecycle",
      "bootstrap",
      "shutdown",
      "graceful",
      "transitions",
      "hooks",
      "rollback",
      "resources",
    ],
    status: "stable",
    headings: [
      {
        id: "nine-lifecycle-states",
        text: "The 9 Lifecycle States",
        level: 2,
      },
      {
        id: "state-transitions",
        text: "Unidirectional State Transitions",
        level: 2,
      },
      {
        id: "transactional-rollback",
        text: "Transactional Initialization & Automatic Rollback",
        level: 2,
      },
      {
        id: "bounded-shutdown",
        text: "Bounded Graceful Shutdown",
        level: 2,
      },
      {
        id: "resource-registration",
        text: "Disposable Resource Registration",
        level: 2,
      },
      {
        id: "process-signals",
        text: "OS Process Signal Handling (SIGTERM & SIGINT)",
        level: 2,
      },
    ],
    sections: [
      {
        title: "The 9 Lifecycle States",
        text: "RovixJS applications transition through nine deterministic states. Invalid or out-of-order transitions are rejected with a `LifecycleStateError`:",
        table: {
          headers: ["State", "Phase Description", "Permitted Transitions"],
          rows: [
            [
              "created",
              "Application instance instantiated; providers registered",
              "configured, failed",
            ],
            [
              "configured",
              "Configuration validated, frozen, and immutable snapshot created",
              "initialized, failed",
            ],
            [
              "initialized",
              "DI graph compiled, cycle check verified, singletons constructed",
              "ready, failed",
            ],
            [
              "ready",
              "Resources registered, database pools connected, ready to bind",
              "starting, failed",
            ],
            [
              "starting",
              "Network socket adapter binding to configured host:port",
              "running, failed",
            ],
            [
              "running",
              "Server actively accepting connections and dispatching HTTP traffic",
              "stopping",
            ],
            [
              "stopping",
              "Closing socket listeners, draining open connections, running disposal",
              "stopped, failed",
            ],
            [
              "stopped",
              "All resources cleanly disposed in reverse order; socket terminated",
              "None (Terminal)",
            ],
            [
              "failed",
              "Initialization or shutdown failed; rollback executed",
              "None (Terminal)",
            ],
          ],
        },
      },
      {
        title: "Transactional Initialization & Automatic Rollback",
        text: "One of the most powerful reliability features in RovixJS is Transactional Startup. When `app.initialize()` executes, if any provider factory, database connection, or external resource throws an exception, the framework immediately halts and executes an automatic reverse rollback: all resources that were successfully initialized up to that failure point are cleanly disposed in reverse order. This guarantees zero orphaned sockets or open database connections left behind.",
        callout: {
          type: "important",
          text: "In traditional Node.js apps, an unhandled exception during startup often leaves half-open TCP connections or unmanaged database pools active in the background. RovixJS guarantees 100% clean teardown on failure.",
        },
      },
      {
        title: "Bounded Graceful Shutdown",
        text: "When `app.shutdown()` is invoked, RovixJS enforces a bounded shutdown deadline (`shutdownTimeoutMs`, default 10,000ms). The HTTP adapter immediately stops accepting new connections, allows in-flight requests to complete, and executes all registered disposal hooks in reverse topological order under one unified cancellation `AbortSignal`.",
      },
      {
        title: "Disposable Resource Registration",
        text: "Features and adapters can register disposable resources directly into the application initialization context:",
        code: {
          id: "lifecycle:disposable-resource",
          language: "typescript",
          filename: "src/resources/redis.resource.ts",
          executable: true,
          verificationType: "fixture",
          verificationNotes: "Disposable resource registration and shutdown hook",
          content:
            'import type { ApplicationInitializationContext } from "@rovixjs/core";\nimport { Redis } from "ioredis";\n\nexport function registerRedisResource(\n  context: ApplicationInitializationContext<unknown>,\n  redisClient: Redis\n) {\n  context.registerResource({\n    name: "cache:redis-connection",\n    dispose: async (signal) => {\n      // Cleanly quit Redis within the graceful shutdown signal deadline\n      await Promise.race([\n        redisClient.quit(),\n        new Promise((_, reject) => {\n          signal.addEventListener("abort", () => reject(new Error("Redis shutdown aborted")));\n        }),\n      ]);\n    },\n  });\n}',
        },
      },
      {
        title: "OS Process Signal Handling (SIGTERM & SIGINT)",
        text: "In containerized environments (Kubernetes, AWS ECS, Docker Swarm), orchestrators send `SIGTERM` when scaling down or deploying new revisions. Here is the canonical production signal handler:",
        code: {
          id: "lifecycle:signals",
          language: "typescript",
          filename: "src/server.ts",
          executable: true,
          verificationType: "compile",
          verificationNotes: "OS process termination signal wiring",
          content:
            'const handleExitSignal = async (signal: string) => {\n  console.log(`Received ${signal}. Initiating graceful drainage...`);\n  try {\n    await app.shutdown();\n    console.log("Graceful shutdown completed. Exiting cleanly.");\n    process.exit(0);\n  } catch (err) {\n    console.error("Critical error during shutdown:", err);\n    process.exit(1);\n  }\n};\n\nprocess.on("SIGTERM", () => handleExitSignal("SIGTERM"));\nprocess.on("SIGINT", () => handleExitSignal("SIGINT"));',
        },
      },
    ],
  },
  {
    slug: "http-and-routing",
    title: "HTTP and Routing",
    section: "HTTP & Security",
    description:
      "Precompiled dual radix-tree routing, parametric and wildcard matching, route groups, composable async middleware, and RFC 9110 compliance.",
    keywords: [
      "router",
      "radix",
      "routing",
      "http",
      "params",
      "middleware",
      "rfc9110",
      "groups",
      "streaming",
    ],
    status: "stable",
    headings: [
      {
        id: "dual-radix-architecture",
        text: "Dual Radix-Tree Router Architecture",
        level: 2,
      },
      {
        id: "handlers-and-context",
        text: "Route Handlers & RouteContext",
        level: 2,
      },
      {
        id: "params-and-wildcards",
        text: "Parametric (:param) and Wildcard (*catchAll) Matching",
        level: 2,
      },
      {
        id: "route-groups",
        text: "Route Groups & Hierarchical Prefixes",
        level: 2,
      },
      {
        id: "middleware-engine",
        text: "Composable Async Middleware Engine",
        level: 2,
      },
      {
        id: "request-body-parsing",
        text: "Request Body Parsing & Multipart File Uploads",
        level: 2,
      },
      {
        id: "response-helpers",
        text: "Type-Safe HTTP Response Helpers (json, text, html, empty, redirect)",
        level: 2,
      },
      {
        id: "streaming-and-abort",
        text: "Streaming Request Bodies & Socket Abort Propagation",
        level: 2,
      },
      {
        id: "pagination-and-filtering",
        text: "Query Parameter Pagination, Sorting & Filtering",
        level: 2,
      },
      {
        id: "rfc9110-compliance",
        text: "RFC 9110 HTTP Compliance (HEAD, 204, 304, Set-Cookie)",
        level: 2,
      },
    ],
    sections: [
      {
        title: "Dual Radix-Tree Router Architecture",
        text: "The `@rovixjs/router` package implements a high-performance precompiled dual radix-tree algorithm. It separates static literal URL paths into direct hash maps for instant $O(1)$ lookups, while dynamic paths with parameters (`:id`) or catch-all wildcards (`*path`) are precompiled into method-specific prefix tries. Average dispatch latency is measured at 1.8 microseconds with zero GC allocations on hot paths.",
      },
      {
        title: "Route Handlers & RouteContext",
        text: "Routes are registered using method-specific verbs (`get`, `post`, `put`, `delete`, `patch`, `head`, `options`) or multi-method declarations (`on`). Route handlers receive a frozen, type-safe `RouteContext`:",
        code: {
          id: "routing:handlers",
          language: "typescript",
          filename: "src/routes.ts",
          executable: true,
          verificationType: "execute",
          verificationNotes: "Route handlers with RouteContext and parameter inspection",
          content:
            'import { createRouter, type RouteContext } from "@rovixjs/router";\nimport type { NodeHttpRequest } from "@rovixjs/node";\n\nexport const router = createRouter<NodeHttpRequest>((routes) => {\n  // Simple GET endpoint returning JSON\n  routes.get("/api/v1/ping", () => ({\n    statusCode: 200,\n    headers: { "content-type": "application/json" },\n    body: JSON.stringify({ pong: true, time: Date.now() }),\n  }));\n\n  // Route handler with RouteContext inspecting request, parameters, and query\n  routes.get("/api/v1/orders/:orderId", (ctx: RouteContext<NodeHttpRequest>) => {\n    const { orderId } = ctx.params;\n    const { queryString, pathname, request } = ctx;\n\n    return {\n      statusCode: 200,\n      headers: { "content-type": "application/json" },\n      body: JSON.stringify({ orderId, pathname, queryString }),\n    };\n  });\n});',
        },
      },
      {
        title: "Parametric (:param) and Wildcard (*catchAll) Matching",
        text: "Path segments with leading colons (`:name`) extract dynamic parameters. Segments with asterisks (`*catchAll`) capture remaining URL paths:",
        code: {
          id: "routing:params-wildcard",
          language: "typescript",
          executable: true,
          verificationType: "execute",
          verificationNotes: "Parametric (:param) and wildcard (*catchAll) route matching",
          content:
            '// 1. Single parameter: matches /users/42 (params.id = "42")\nroutes.get("/users/:id", (ctx) => ({ statusCode: 200, body: JSON.stringify({ id: ctx.params.id }) }));\n\n// 2. Multiple parameters: matches /orgs/acme/teams/engineering\nroutes.get("/orgs/:orgId/teams/:teamId", (ctx) => ({ statusCode: 200, body: JSON.stringify({ org: ctx.params.orgId, team: ctx.params.teamId }) }));\n\n// 3. Catch-all wildcard: matches /docs/api/v1/auth (params.slug = "api/v1/auth")\nroutes.get("/docs/*slug", (ctx) => ({ statusCode: 200, body: JSON.stringify({ slug: ctx.params.slug }) }));',
        },
      },
      {
        title: "Route Groups & Hierarchical Prefixes",
        text: "Organize route hierarchies and apply scoped middleware using `routes.group()`:",
        code: {
          id: "routing:groups",
          language: "typescript",
          filename: "src/features/api.routes.ts",
          executable: true,
          verificationType: "execute",
          verificationNotes: "Route grouping with prefix and scoped middleware",
          content:
            'routes.group("/api/v1", { middleware: [authGuardMiddleware] }, (v1) => {\n  // Inherits /api/v1 prefix and authGuardMiddleware\n  v1.get("/profile", (ctx) => ({ statusCode: 200, body: JSON.stringify({ user: "ok" }) }));\n\n  // Nested sub-groups\n  v1.group("/admin", { middleware: [adminRoleGuard] }, (admin) => {\n    // Path: /api/v1/admin/audit-logs\n    admin.get("/audit-logs", (ctx) => ({ statusCode: 200, body: JSON.stringify({ logs: [] }) }));\n  });\n});',
        },
      },
      {
        title: "Composable Async Middleware Engine",
        text: "Middleware in RovixJS strictly adheres to the Onion Model with strong continuation safety. Invoking `next()` advances down the stack, while post-`next()` statements execute on the reverse unwind:",
        code: {
          id: "routing:timing-middleware",
          language: "typescript",
          filename: "src/middleware/timing.middleware.ts",
          executable: true,
          verificationType: "execute",
          verificationNotes: "Onion-model async timing middleware with response header injection",
          content:
            'import type { HttpMiddleware, HttpResponse } from "@rovixjs/http";\nimport type { RouteContext } from "@rovixjs/router";\n\nexport const responseTimingMiddleware: HttpMiddleware<RouteContext> = async (ctx, next) => {\n  const start = performance.now();\n\n  // Execute downstream handlers\n  const response: HttpResponse = await next();\n\n  const durationMs = (performance.now() - start).toFixed(2);\n  return {\n    ...response,\n    headers: {\n      ...response.headers,\n      "x-response-time": `${durationMs}ms`,\n    },\n  };\n};',
        },
        callout: {
          type: "tip",
          text: "Continuation Guarding: RovixJS automatically guards `next()`. If a middleware accidentally calls `next()` more than once, or attempts to call `next()` after execution completed, RovixJS rejects with an actionable `MiddlewareContinuationError`.",
        },
      },
      {
        title: "Request Body Parsing & Multipart File Uploads",
        text: "RovixJS includes a zero-dependency body parsing foundation supporting JSON, URL-encoded forms, raw text, and multipart file uploads. Enabling `bodyParser: true` on your application automatically populates `ctx.body` while providing on-demand helper methods like `ctx.readJson()`, `ctx.readText()`, `ctx.readUrlEncoded()`, and `ctx.readMultipart()` with WeakMap-backed single-consumption stream caching:",
        code: {
          id: "routing:body-parsing",
          language: "typescript",
          filename: "src/features/upload/upload.routes.ts",
          executable: false,
          verificationType: "none",
          verificationNotes: "Request body parsing and multipart upload handling",
          content:
            'import { json } from "@rovixjs/http";\nimport type { NodeHttpRequest } from "@rovixjs/node";\nimport type { RouteRegistry } from "@rovixjs/router";\n\nexport function registerUploadRoutes(routes: RouteRegistry<NodeHttpRequest>) {\n  // 1. JSON Body with automatic size limits\n  routes.post("/api/items", async (ctx) => {\n    const item = await ctx.readJson<{ name: string; price: number }>();\n    return json({ created: true, item }, 201);\n  });\n\n  // 2. Multipart file upload with filename sanitization\n  routes.post("/api/upload", async (ctx) => {\n    const multipart = await ctx.readMultipart({ maxFileSize: 5 * 1024 * 1024 });\n    const file = multipart.files[0];\n    if (!file) return json({ error: "No file provided" }, 400);\n\n    console.log(`Received file: ${file.filename} (${file.size} bytes)`);\n    return json({ uploaded: true, filename: file.filename, size: file.size });\n  });\n}',
        },
      },
      {
        title: "Type-Safe HTTP Response Helpers (json, text, html, empty, redirect)",
        text: "Instead of manually constructing HTTP response objects with headers and status codes, RovixJS exports convenient helper functions directly from `@rovixjs/http`:",
        code: {
          id: "routing:response-helpers",
          language: "typescript",
          filename: "src/responses.example.ts",
          executable: false,
          verificationType: "none",
          verificationNotes: "Demonstration of HTTP response helpers",
          content:
            'import { json, text, html, empty, redirect } from "@rovixjs/http";\n\n// JSON Response (default status 200, or explicit 201)\nexport const created = json({ id: 1, name: "Widget" }, 201);\n\n// Plain text response\nexport const healthText = text("OK", 200);\n\n// HTML document response\nexport const homePage = html("<h1>Welcome to RovixJS</h1>");\n\n// 204 No Content (guarantees empty body per RFC 9110)\nexport const deleted = empty(204);\n\n// 302 Temporary Redirect\nexport const moveToLogin = redirect("/login", 302);',
        },
      },
      {
        title: "Streaming Request Bodies & Socket Abort Propagation",
        text: "Unlike older frameworks that buffer entire incoming payloads into RAM, RovixJS treats `request.body` as an `AsyncIterable<Uint8Array>`. Furthermore, `request.signal` links directly to the client's socket connection:",
        code: {
          id: "routing:streaming-abort",
          language: "typescript",
          executable: true,
          verificationType: "execute",
          verificationNotes: "Streaming request body processing with client abort signal checking",
          content:
            'routes.post("/api/upload", async (ctx) => {\n  const { signal } = ctx.request;\n\n  for await (const chunk of ctx.request.body) {\n    if (signal.aborted) {\n      console.log("Client aborted upload prematurely; stopping processing.");\n      break;\n    }\n    // Stream chunk directly to S3 / disk\n  }\n\n  return { statusCode: 200, body: JSON.stringify({ uploaded: true }) };\n});',
        },
      },
      {
        title: "Query Parameter Pagination, Sorting & Filtering",
        text: "Parse and validate query parameters using `createValidationMiddleware` with a Standard Schema validator (e.g. Zod). The validated parameters are retrieved via `getValidatedData(ctx)` to compute SQL pagination offsets safely:",
        code: {
          id: "routing:pagination",
          language: "typescript",
          filename: "src/features/items/items.routes.ts",
          executable: true,
          verificationType: "compile",
          verificationNotes: "Typed query string pagination and sorting validation",
          content:
            'import { z } from "zod";\nimport { createValidationMiddleware, getValidatedData } from "@rovixjs/validation";\nimport { json } from "@rovixjs/http";\nimport type { NodeHttpRequest } from "@rovixjs/node";\nimport type { RouteRegistry } from "@rovixjs/router";\n\nconst QueryPaginationSchema = z.object({\n  page: z.coerce.number().int().min(1).default(1),\n  limit: z.coerce.number().int().min(1).max(100).default(20),\n  sortBy: z.enum(["createdAt", "name", "price"]).default("createdAt"),\n  order: z.enum(["asc", "desc"]).default("desc"),\n  search: z.string().optional(),\n});\n\nexport function registerItemRoutes(routes: RouteRegistry<NodeHttpRequest>) {\n  routes.get(\n    "/api/items",\n    {\n      middleware: [\n        createValidationMiddleware({\n          query: QueryPaginationSchema,\n        }),\n      ],\n    },\n    async (ctx) => {\n      const { query } = getValidatedData<{ query: z.infer<typeof QueryPaginationSchema> }>(ctx);\n      const offset = (query.page - 1) * query.limit;\n\n      const items = [{ id: "1", name: "Keyboard", price: 99 }];\n      const totalCount = 1;\n\n      return json({\n        data: items,\n        pagination: {\n          page: query.page,\n          limit: query.limit,\n          total: totalCount,\n          totalPages: Math.ceil(totalCount / query.limit),\n          hasNextPage: query.page * query.limit < totalCount,\n        },\n      });\n    },\n  );\n}',
        },
      },
      {
        title: "RFC 9110 HTTP Compliance (HEAD, 204, 304, Set-Cookie)",
        text: "RovixJS enforces strict RFC 9110 compliance: HEAD requests automatically compute headers and `Content-Length` but omit body bytes; 204 No Content guarantees an undefined body; and multiple `Set-Cookie` headers are preserved without comma corruption.",
      },
    ],
  },
  {
    slug: "configuration",
    title: "Configuration",
    section: "Architecture & Lifecycle",
    description:
      "Deeply immutable configuration snapshots, environment variable validation, credential redaction, and secret safety.",
    keywords: [
      "config",
      "environment",
      "dotenv",
      "snapshots",
      "validation",
      "secrets",
      "redaction",
    ],
    status: "stable",
    headings: [
      {
        id: "immutable-snapshots",
        text: "Immutable Configuration Snapshots",
        level: 2,
      },
      {
        id: "startup-env-validation",
        text: "Validating Environment Variables at Startup",
        level: 2,
      },
      {
        id: "credential-redaction",
        text: "Credential & Secret Redaction",
        level: 2,
      },
      {
        id: "injecting-config",
        text: "Injecting Configuration into Service Providers",
        level: 2,
      },
      {
        id: "twelve-factor-guidelines",
        text: "Twelve-Factor Environment Configuration (.env)",
        level: 2,
      },
    ],
    sections: [
      {
        title: "Immutable Configuration Snapshots",
        text: "Application configuration in RovixJS is wrapped in a `ConfigurationSnapshot` created via `createConfigurationSnapshot()`. The snapshot deeply freezes the entire settings tree at boot time using recursive `Object.freeze()`. This eliminates race conditions, accidental property mutation, and prototype pollution across concurrent requests.",
        code: {
          id: "config:snapshots",
          language: "typescript",
          filename: "src/config.ts",
          executable: true,
          verificationType: "execute",
          verificationNotes: "Configuration snapshot creation and deep immutability",
          content:
            'import { createConfigurationSnapshot } from "@rovixjs/core";\n\nexport const appConfig = await createConfigurationSnapshot({\n  input: {\n    server: {\n      port: Number(process.env.PORT ?? 3000),\n      host: process.env.HOST ?? "127.0.0.1",\n    },\n    database: {\n      url: process.env.DATABASE_URL ?? "postgresql://localhost:5432/db",\n    },\n    security: {\n      jwtSecret: process.env.JWT_SECRET ?? "super-secret-key-min-32-chars",\n    },\n  },\n  validate: (v) => v as {\n    server: { port: number; host: string };\n    database: { url: string };\n    security: { jwtSecret: string };\n  },\n  secretPaths: [["database", "url"], ["security", "jwtSecret"]],\n});\n\n// Deeply immutable:\n// appConfig.get().server.port; // 3000\n// (appConfig.get().server as any).port = 4000; // Throws TypeError in strict mode!',
        },
      },
      {
        title: "Validating Environment Variables at Startup",
        text: "Fail fast if required environment variables are missing or malformed by providing a validation callback:",
        code: {
          id: "config:env-validation",
          language: "typescript",
          executable: true,
          verificationType: "execute",
          verificationNotes: "Fail-fast environment variable validation at startup",
          content:
            'import { createConfigurationSnapshot } from "@rovixjs/core";\n\nexport const snapshot = await createConfigurationSnapshot({\n  input: process.env,\n  validate: (raw) => {\n    const env = raw as Record<string, string | undefined>;\n    if (!env.DATABASE_URL) {\n      throw new Error("Missing required environment variable: DATABASE_URL");\n    }\n    if (!env.JWT_SECRET || env.JWT_SECRET.length < 32) {\n      throw new Error("JWT_SECRET must be at least 32 characters long");\n    }\n    return {\n      databaseUrl: env.DATABASE_URL,\n      jwtSecret: env.JWT_SECRET,\n      port: Number(env.PORT ?? 3000),\n    };\n  },\n});',
        },
      },
      {
        title: "Credential & Secret Redaction",
        text: "By declaring `secretPaths`, sensitive values (passwords, tokens, connection strings) are automatically redacted when serialized to JSON or printed in error logs:",
        code: {
          id: "config:redaction",
          language: "typescript",
          executable: true,
          verificationType: "execute",
          verificationNotes: "Automatic credential and secret redaction",
          content:
            'console.log(JSON.stringify(appConfig));\n// Output: {"server":{"port":3000,"host":"127.0.0.1"},"database":{"url":"[REDACTED]"},"security":{"jwtSecret":"[REDACTED]"}}',
        },
      },
      {
        title: "Injecting Configuration into Service Providers",
        text: "Inject configuration snapshots into providers using dedicated tokens:",
        code: {
          id: "config:injecting",
          language: "typescript",
          filename: "src/features/auth/auth.service.ts",
          executable: true,
          verificationType: "compile",
          verificationNotes: "Injecting configuration snapshot into service constructor",
          content:
            'import { createToken, defineProvider, type ConfigurationSnapshot } from "@rovixjs/core";\nimport type { AppConfig } from "../../config.js";\n\nexport const CONFIG_TOKEN = createToken<ConfigurationSnapshot<AppConfig>>("CONFIG");\n\nexport class AuthService {\n  static readonly inject = [CONFIG_TOKEN] as const;\n\n  constructor(private readonly config: ConfigurationSnapshot<AppConfig>) {}\n\n  getSecret(): string {\n    return this.config.get().security.jwtSecret;\n  }\n}',
        },
      },
      {
        title: "Twelve-Factor Environment Configuration (.env)",
        text: "In accordance with 12-factor application guidelines, keep default configurations in source control and inject environment-specific secrets via `.env` files or container orchestration secrets.",
      },
    ],
  },
  {
    slug: "security",
    title: "Security Suite",
    section: "HTTP & Security",
    description:
      "Hardened Content Security Policy with dynamic nonces, proxy trust compilation, sliding-window rate limiting, and path traversal defense.",
    keywords: [
      "security",
      "csp",
      "nonce",
      "rate-limit",
      "proxy",
      "traversal",
      "xss",
      "cors",
      "csrf",
    ],
    status: "stable",
    headings: [
      {
        id: "defense-in-depth-model",
        text: "The Defense-in-Depth Model & securityPreset()",
        level: 2,
      },
      {
        id: "dynamic-csp-nonces",
        text: "Dynamic Content Security Policy (CSP) & Nonces",
        level: 2,
      },
      {
        id: "cors-engine",
        text: "Cross-Origin Resource Sharing (CORS) Engine",
        level: 2,
      },
      {
        id: "csrf-protection",
        text: "Double Submit Cookie CSRF Defense",
        level: 2,
      },
      {
        id: "rate-limiting",
        text: "Sliding-Window Rate Limiting",
        level: 2,
      },
      {
        id: "cidr-proxy-trust",
        text: "CIDR Proxy Trust & Client IP Resolution",
        level: 2,
      },
      {
        id: "body-limits-and-prototype",
        text: "Streaming Body Size Limits & Prototype Defense",
        level: 2,
      },
      {
        id: "auth-guards",
        text: "Authentication & Role-Based Authorization Guards",
        level: 2,
      },
    ],
    sections: [
      {
        title: "The Defense-in-Depth Model & securityPreset()",
        text: "The `@rovixjs/security` package implements multi-layered protections across OWASP Top 10 vulnerabilities. The fastest way to harden any application is with `securityPreset()`:",
        code: {
          id: "security:preset",
          language: "typescript",
          filename: "src/app.ts",
          executable: true,
          verificationType: "execute",
          verificationNotes: "Comprehensive security preset configuring CORS and sliding rate limits",
          content:
            'import { securityPreset } from "@rovixjs/security";\n\n// Apply all core security layers in a single call\nroutes.use(\n  securityPreset({\n    cors: {\n      origin: ["https://rovixjs.dev", "https://app.rovixjs.dev"],\n      credentials: true,\n    },\n    rateLimit: {\n      windowMs: 60_000,\n      maxRequests: 500,\n    },\n  }),\n);',
        },
      },
      {
        title: "Dynamic Content Security Policy (CSP) & Nonces",
        text: "RovixJS completely eliminates `'unsafe-inline'` script vulnerabilities. Every incoming request receives a cryptographically secure 16-byte base64 nonce injected into the `Content-Security-Policy` header and matched by the HTML script tags:",
        code: {
          id: "security:csp-nonces",
          language: "typescript",
          filename: "src/server/csp.ts",
          executable: true,
          verificationType: "execute",
          verificationNotes: "Per-request dynamic CSP nonces with strict-dynamic directive",
          content:
            'import { randomBytes } from "node:crypto";\nimport { compileSecurityHeaders } from "@rovixjs/security";\n\nexport function getPerRequestSecurityHeaders() {\n  const nonce = randomBytes(16).toString("base64");\n  const headers = compileSecurityHeaders({\n    contentSecurityPolicy: {\n      directives: {\n        "default-src": ["\'self\'"],\n        "script-src": ["\'self\'", `\'nonce-${nonce}\'`, "\'strict-dynamic\'"],\n        "style-src": ["\'self\'"],\n        "img-src": ["\'self\'", "data:", "https:"],\n        "font-src": ["\'self\'"],\n        "frame-ancestors": ["\'none\'"],\n      },\n    },\n    frameOptions: "DENY",\n    xContentTypeOptions: "nosniff",\n    referrerPolicy: "strict-origin-when-cross-origin",\n  });\n  return { nonce, headers };\n}',
        },
      },
      {
        title: "Cross-Origin Resource Sharing (CORS) Engine",
        text: "The `cors` middleware supports exact string origins, RegExp patterns, allowlists, and dynamic origin validators:",
        code: {
          id: "security:cors",
          language: "typescript",
          executable: true,
          verificationType: "execute",
          verificationNotes: "Configurable CORS middleware with dynamic origin validation",
          content:
            'import { cors } from "@rovixjs/security";\n\nroutes.use(\n  cors({\n    origin: (origin) => origin.endsWith(".yourdomain.com"),\n    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],\n    allowedHeaders: ["content-type", "authorization", "x-correlation-id"],\n    credentials: true,\n    maxAge: 86400,\n  }),\n);',
        },
      },
      {
        title: "Double Submit Cookie CSRF Defense",
        text: "RovixJS protects state-changing endpoints using the Double Submit Cookie pattern with timing-safe comparison (`timingSafeEqual`) to completely eliminate timing side-channel attacks. Safe HTTP methods (`GET`, `HEAD`, `OPTIONS`) are automatically exempted.",
      },
      {
        title: "Sliding-Window Rate Limiting",
        text: "Protect endpoints against brute-force attacks and denial-of-service with sliding-window rate limiting:",
        code: {
          id: "security:rate-limit",
          language: "typescript",
          executable: true,
          verificationType: "execute",
          verificationNotes: "Sliding-window rate limiter with memory sweep bucket store",
          content:
            'import { rateLimit, MemoryRateLimitStore } from "@rovixjs/security";\n\nroutes.use(\n  rateLimit({\n    windowMs: 60_000, // 1 minute window\n    maxRequests: 100, // max 100 requests per IP per window\n    store: new MemoryRateLimitStore(), // auto-sweeps expired buckets\n  }),\n);',
        },
      },
      {
        title: "CIDR Proxy Trust & Client IP Resolution",
        text: "When running behind reverse proxies (Nginx, Cloudflare, AWS ALB), clients can spoof `X-Forwarded-For` headers if untrusted. RovixJS uses `compileProxyTrust` with CIDR subnet matching (`isIpInCidr`) to strictly resolve client IPs only from trusted proxy networks:",
        code: {
          id: "security:proxy-trust",
          language: "typescript",
          executable: true,
          verificationType: "execute",
          verificationNotes: "CIDR proxy subnet trust compiler and client IP resolution",
          content:
            'import { compileProxyTrust, resolveClientIp } from "@rovixjs/security";\n\nconst proxyTrust = compileProxyTrust(["10.0.0.0/8", "172.16.0.0/12", "127.0.0.1"]);\n\nconst clientIp = resolveClientIp(req, proxyTrust);',
        },
      },
      {
        title: "Streaming Body Size Limits & Prototype Defense",
        text: "Enforce strict payload limits without buffering gigabytes into memory:",
        code: {
          id: "security:body-limits",
          language: "typescript",
          executable: true,
          verificationType: "execute",
          verificationNotes: "Streaming request body parser with byte limits and prototype pollution defense",
          content:
            'import { readJsonBody } from "@rovixjs/security";\n\nroutes.post("/api/data", async (ctx) => {\n  // Automatically enforces 1MB max limit and protects against prototype pollution\n  const body = await readJsonBody(ctx.request, { maxBytes: 1024 * 1024 });\n  return { statusCode: 200, body: JSON.stringify({ ok: true }) };\n});',
        },
      },
      {
        title: "Authentication & Role-Based Authorization Guards",
        text: "Protect endpoints using composable authentication and authorization guards. Guards inspect headers or session tokens, throw typed `UnauthorizedError` (401) or `ForbiddenError` (403), and attach authenticated user context to `ctx.state.user`:",
        code: {
          id: "security:auth-guards",
          language: "typescript",
          filename: "src/guards/auth.guard.ts",
          executable: true,
          verificationType: "compile",
          verificationNotes: "Bearer token authentication and role-based access control guards",
          content:
            'import type { RouteMiddleware } from "@rovixjs/router";\nimport type { NodeHttpRequest } from "@rovixjs/node";\nimport { UnauthorizedError, ForbiddenError } from "@rovixjs/http";\n\nexport interface AuthenticatedUser {\n  readonly id: string;\n  readonly role: "admin" | "member";\n}\n\n// 1. Authentication Guard: verifies Bearer token\nexport const authGuard: RouteMiddleware<NodeHttpRequest> = async (ctx, next) => {\n  const authHeader = ctx.getHeader("authorization");\n  if (!authHeader?.startsWith("Bearer ")) {\n    throw new UnauthorizedError("Missing or invalid Bearer authentication token.");\n  }\n\n  const token = authHeader.slice(7);\n  if (token !== "valid-token-secret") {\n    throw new UnauthorizedError("Invalid or expired authentication token.");\n  }\n\n  ctx.state.user = { id: "usr_123", role: token === "admin-token" ? "admin" : "member" } satisfies AuthenticatedUser;\n  return next();\n};\n\n// 2. Role-Based Authorization Guard: enforces user permissions\nexport function requireRole(requiredRole: "admin" | "member"): RouteMiddleware<NodeHttpRequest> {\n  return async (ctx, next) => {\n    const user = ctx.state.user as AuthenticatedUser | undefined;\n    if (!user || user.role !== requiredRole) {\n      throw new ForbiddenError(`Access denied: requires ${requiredRole} permissions.`);\n    }\n    return next();\n  };\n}',
        },
      },
    ],
  },
  {
    slug: "database-integration",
    title: "Database Integration",
    section: "Data & Operations",
    description:
      "Database lifecycle contracts, connection registry, health monitoring, secret redaction, and official Drizzle, Prisma, and Mongoose adapters.",
    keywords: [
      "database",
      "drizzle",
      "prisma",
      "mongoose",
      "sql",
      "orm",
      "registry",
      "health",
      "mongodb",
    ],
    status: "stable",
    headings: [
      {
        id: "database-architecture",
        text: "Database Architecture & Lifecycle Integration",
        level: 2,
      },
      {
        id: "database-compatibility-matrix",
        text: "Database Compatibility & Dialect Support Matrix",
        level: 2,
      },
      {
        id: "connection-registry-health",
        text: "Connection Registry & Health Check Diagnostics",
        level: 2,
      },
      {
        id: "drizzle-orm-adapter",
        text: "Official Drizzle ORM Adapter (@rovixjs/db-drizzle)",
        level: 2,
      },
      {
        id: "prisma-orm-adapter",
        text: "Official Prisma ORM Adapter (@rovixjs/db-prisma)",
        level: 2,
      },
      {
        id: "mongoose-adapter",
        text: "Official Mongoose MongoDB Adapter (@rovixjs/db-mongoose)",
        level: 2,
      },
      {
        id: "resilient-optional-connections",
        text: "Resilient Optional Connections (optional: true)",
        level: 2,
      },
      {
        id: "secret-redaction-db",
        text: "Automatic Credential & Secret Redaction",
        level: 2,
      },
      {
        id: "multi-database-isolation",
        text: "Multi-Database Isolation & Connection Tokens",
        level: 2,
      },
    ],
    sections: [
      {
        title: "Database Architecture & Lifecycle Integration",
        text: "RovixJS database adapters reaffirm architectural decision ADR-017: expose native ORM/ODM clients directly into the DI container and route contexts without synthetic query facades or artificial abstraction layers. Database connections initialize in topological order during startup, and gracefully teardown their connection pools in reverse order during shutdown.",
      },
      {
        title: "Database Compatibility & Dialect Support Matrix",
        text: "The table below establishes the verified implementation status, supported dialects, and lifecycle capabilities across all database adapters in the RovixJS ecosystem:",
        table: {
          headers: [
            "Database / Integration",
            "Package / Adapter",
            "Supported Dialects & Engines",
            "Support Tier",
            "Capabilities & Lifecycle Integration",
          ],
          rows: [
            [
              "Drizzle ORM",
              "@rovixjs/db-drizzle",
              "PostgreSQL (pg, postgres-js), MySQL (mysql2), SQLite (better-sqlite3)",
              "Fully Supported",
              "Automated driver pool teardown, interactive transactions, SELECT 1 ping, credential redaction",
            ],
            [
              "Prisma ORM",
              "@rovixjs/db-prisma",
              "PostgreSQL, MySQL, SQLite, MongoDB, CockroachDB, SQL Server",
              "Fully Supported",
              "$connect/$disconnect lifecycle, transactions, $queryRawUnsafe ping, credential redaction",
            ],
            [
              "Mongoose ODM",
              "@rovixjs/db-mongoose",
              "MongoDB (isolated createConnection)",
              "Fully Supported",
              "Isolated connections, model compile-cache safety, session transactions, ping diagnostic",
            ],
            [
              "Raw Node Driver Pools",
              "@rovixjs/core (defineProvider)",
              "PostgreSQL (pg.Pool), MySQL (mysql2/promise), SQLite",
              "Pattern Supported",
              "Zero-dependency connection binding via constructor DI with explicit dispose() lifecycle hooks",
            ],
            [
              "Cache & Key-Value Stores",
              "@rovixjs/cache (PKG-014)",
              "Redis, In-Memory, Keyv",
              "Planned / Roadmap",
              "Scheduled for dedicated caching and session storage packages in future roadmap phases",
            ],
            [
              "TypeORM / Reflection ORMs",
              "None",
              "Any",
              "Prohibited / Unsupported",
              "Rejected per ADR-001 & ADR-017: mandatory decorators and reflect-metadata violate core architecture",
            ],
          ],
        },
      },
      {
        title: "Connection Registry & Health Check Diagnostics",
        text: "The `@rovixjs/database` registry tracks connection health across all adapters, enabling Kubernetes and Docker orchestrators to monitor database vitality automatically:",
        code: {
          id: "db:health-checker",
          language: "typescript",
          filename: "src/database.ts",
          executable: true,
          verificationType: "execute",
          verificationNotes: "Database connection registry and health checking diagnostics",
          content:
            'import { createDatabaseHealthChecker, type DatabaseConnection } from "@rovixjs/database";\n\n// Create a health checker monitoring active database connections\nexport function setupDatabaseHealth(connections: readonly DatabaseConnection[]) {\n  const healthChecker = createDatabaseHealthChecker(connections);\n  return healthChecker;\n}\n\n// Query health status across registered database connections\n// const health = await healthChecker.check("default");\n// console.log(health.status); // "healthy"',
        },
      },
      {
        title: "Official Drizzle ORM Adapter (@rovixjs/db-drizzle)",
        text: "First-party Drizzle bindings support PostgreSQL (`pg`, `postgres-js`), MySQL (`mysql2`), and SQLite (`better-sqlite3`). Driver teardown is automated on shutdown:",
        code: {
          id: "db:drizzle",
          language: "typescript",
          filename: "src/features/database/drizzle.feature.ts",
          executable: true,
          verificationType: "fixture",
          verificationNotes: "Drizzle ORM adapter feature definition with automated teardown",
          content:
            'import { defineDrizzleFeature, getDrizzleToken } from "@rovixjs/db-drizzle";\nimport { drizzle } from "drizzle-orm/node-postgres";\nimport pg from "pg";\n\nconst pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });\nconst db = drizzle(pool);\n\nexport const drizzleFeature = defineDrizzleFeature({\n  db,\n  name: "default",\n});\n\n// Inject in services using:\n// static readonly inject = [getDrizzleToken()] as const;',
        },
      },
      {
        title: "Official Prisma ORM Adapter (@rovixjs/db-prisma)",
        text: "Integrate Prisma with automatic `$connect()` at boot, `$disconnect()` on teardown, and ping health queries:",
        code: {
          id: "db:prisma",
          language: "typescript",
          filename: "src/features/database/prisma.feature.ts",
          executable: true,
          verificationType: "compile",
          verificationNotes: "Prisma ORM adapter feature definition",
          content:
            'import { definePrismaFeature, getPrismaToken } from "@rovixjs/db-prisma";\nimport { PrismaClient } from "@prisma/client";\n\nconst prisma = new PrismaClient();\n\nexport const prismaFeature = definePrismaFeature({\n  client: prisma,\n  name: "default",\n});\n\n// Inject in services using:\n// static readonly inject = [getPrismaToken()] as const;',
        },
      },
      {
        title: "Official Mongoose MongoDB Adapter (@rovixjs/db-mongoose)",
        text: "Mongoose integration isolates connections via `mongoose.createConnection()` (avoiding global singleton pollution) and prevents `OverwriteModelError`:",
        code: {
          id: "db:mongoose",
          language: "typescript",
          filename: "src/features/database/mongoose.feature.ts",
          executable: true,
          verificationType: "compile",
          verificationNotes: "Mongoose MongoDB adapter feature definition",
          content:
            'import { defineMongooseFeature, getMongooseToken, getMongooseModelToken } from "@rovixjs/db-mongoose";\nimport mongoose, { Schema } from "mongoose";\n\nconst userSchema = new Schema({ email: String, name: String });\n\nexport const mongooseFeature = defineMongooseFeature({\n  connection: process.env.MONGODB_URI ?? "mongodb://localhost:27017/my_app",\n  models: [{ name: "User", schema: userSchema }],\n  name: "default",\n});\n\n// Inject models into services using:\n// static readonly inject = [getMongooseModelToken("User")] as const;',
        },
      },
      {
        title: "Resilient Optional Connections (optional: true)",
        text: "By default, if a primary database fails to connect during startup, RovixJS initiates a transactional rollback to prevent booting in a corrupted state. However, for secondary, non-critical data stores (such as an analytics MongoDB or read-through cache), mark the adapter with \`optional: true\`. The application will boot successfully, returning \`unavailable\` in health probes without halting the service:",
        code: {
          id: "db:optional-resilience",
          language: "typescript",
          filename: "src/features/database/analytics.feature.ts",
          executable: false,
          verificationType: "none",
          verificationNotes: "Optional secondary database connection resilience",
          content:
            'import { defineMongooseFeature } from "@rovixjs/db-mongoose";\n\nexport const analyticsDbFeature = defineMongooseFeature({\n  name: "analytics",\n  connection: process.env.ANALYTICS_MONGODB_URI ?? "mongodb://localhost:27017/analytics",\n  optional: true, // Startup succeeds even if analytics DB is temporarily offline\n});',
        },
      },
      {
        title: "Automatic Credential & Secret Redaction",
        text: "All database connection strings, passwords, and tokens are automatically stripped from error logs and health check outputs using `redactDatabaseUrl()` and `redactDatabaseSecrets()`:",
        code: {
          id: "db:redaction",
          language: "typescript",
          executable: true,
          verificationType: "execute",
          verificationNotes: "Database URL credential and secret redaction",
          content:
            'import { redactDatabaseUrl } from "@rovixjs/database";\n\nconst safeUrl = redactDatabaseUrl("postgresql://admin:super_secret_password@db.example.com:5432/prod");\nconsole.log(safeUrl);\n// Output: postgresql://admin:***@db.example.com:5432/prod',
        },
      },
      {
        title: "Multi-Database Isolation & Connection Tokens",
        text: "Run multiple database engines simultaneously by providing connection names. Tokens are branded and isolated (`getDatabaseToken('primary')` vs `getDatabaseToken('analytics')`), preventing namespace collisions.",
      },
    ],
  },
  {
    slug: "logging-and-error-handling",
    title: "Logging and Error Handling",
    section: "Data & Operations",
    description:
      "Standard Schema request validation, RFC 7807 problem details, typed HTTP error hierarchy, and safe client error masking.",
    keywords: [
      "validation",
      "zod",
      "valibot",
      "errors",
      "error-handling",
      "http-errors",
      "problem-details",
      "rfc7807",
    ],
    status: "stable",
    headings: [
      {
        id: "standard-schema-validation",
        text: "Standard Schema Validation (@rovixjs/validation)",
        level: 2,
      },
      {
        id: "validating-with-zod",
        text: "Validating Requests with Zod, Valibot, ArkType & TypeBox",
        level: 2,
      },
      {
        id: "typed-error-hierarchy",
        text: "Typed HTTP Error Hierarchy",
        level: 2,
      },
      {
        id: "rfc7807-problem-details",
        text: "RFC 7807 / RFC 9457 Problem Details (application/problem+json)",
        level: 2,
      },
      {
        id: "centralized-error-handler",
        text: "Centralized HTTP Error Handler (createHttpErrorHandler)",
        level: 2,
      },
      {
        id: "domain-error-translation",
        text: "Domain Error Translation & Custom RFC 7807 Details",
        level: 2,
      },
      {
        id: "official-pino-logger",
        text: "High-Performance Structured Logging (@rovixjs/logger-pino)",
        level: 2,
      },
      {
        id: "observability-and-metrics",
        text: "Distributed Tracing & Prometheus Metrics (@rovixjs/observability)",
        level: 2,
      },
      {
        id: "correlation-ids-logging",
        text: "Request Correlation IDs & Structured Logging",
        level: 2,
      },
    ],
    sections: [
      {
        title: "Standard Schema Validation (@rovixjs/validation)",
        text: "RovixJS supports the ecosystem-wide Standard Schema v1 specification (`~standard`). You can use any compliant validation library (Zod 3.24+, Valibot, ArkType, TypeBox) interchangeably without adapter wrappers or framework lock-in.",
      },
      {
        title: "Validating Requests with Zod, Valibot, ArkType & TypeBox",
        text: "Use `createValidationMiddleware` to validate request body, params, query, or headers. Validated data is stored in a type-safe WeakMap via `getValidatedData()`:",
        code: {
          id: "logging-errors:validation",
          language: "typescript",
          filename: "src/features/users/users.routes.ts",
          executable: true,
          verificationType: "execute",
          verificationNotes: "Request schema validation with getValidatedData",
          content:
            'import { z } from "zod";\nimport { createValidationMiddleware, getValidatedData } from "@rovixjs/validation";\nimport { readJsonBody } from "@rovixjs/security";\n\nconst CreateUserSchema = z.object({\n  email: z.string().email(),\n  name: z.string().min(2),\n  role: z.enum(["admin", "member"]).default("member"),\n});\n\nroutes.post(\n  "/api/users",\n  {\n    middleware: [\n      createValidationMiddleware({\n        body: CreateUserSchema,\n        getBody: async (ctx) => readJsonBody(ctx.request),\n      }),\n    ],\n  },\n  async (ctx) => {\n    // Strongly typed User object inferred from schema\n    const validated = getValidatedData(ctx);\n    const user = validated.body as z.infer<typeof CreateUserSchema>;\n\n    return {\n      statusCode: 201,\n      headers: { "content-type": "application/json" },\n      body: JSON.stringify({ id: 1, ...user }),\n    };\n  },\n);',
        },
      },
      {
        title: "Typed HTTP Error Hierarchy",
        text: "`@rovixjs/http` exports standard typed errors corresponding to HTTP RFC status codes:",
        list: [
          "`BadRequestError` (400) — Malformed request body, parameters, or schema validation failures.",
          "`UnauthorizedError` (401) — Missing or invalid authentication token or session cookie.",
          "`ForbiddenError` (403) — Insufficient role permissions or path traversal attempt.",
          "`NotFoundError` (404) — Requested resource or route does not exist.",
          "`MethodNotAllowedError` (405) — Endpoint does not support the requested HTTP verb.",
          "`RequestTimeoutError` (408) — Request socket exceeded configured timeout limit.",
          "`ConflictError` (409) — Resource conflict (e.g. unique constraint violation).",
          "`PayloadTooLargeError` (413) — Body exceeds configured size limit.",
          "`TooManyRequestsError` (429) — Sliding rate limit quota exceeded.",
          "`InternalServerError` (500) — Uncaught application failure (masked in production).",
        ],
      },
      {
        title: "RFC 7807 / RFC 9457 Problem Details (application/problem+json)",
        text: "Errors format standard `application/problem+json` envelopes:",
        code: {
          id: "logging-errors:problem-details",
          language: "json",
          filename: "RFC 7807 Error Response",
          executable: false,
          verificationType: "none",
          verificationNotes: "RFC 7807 JSON error envelope format specification",
          content:
            '{\n  "type": "https://errors.rovixjs.dev/validation-failed",\n  "title": "Validation Failed",\n  "status": 400,\n  "detail": "Field \'email\' must be a valid email address.",\n  "instance": "/api/users",\n  "code": "ROVIX_VALIDATION_ERROR",\n  "issues": [\n    { "path": "email", "message": "Invalid email format" }\n  ],\n  "correlationId": "f47ac10b-58cc-4372-a567-0e02b2c3d479"\n}',
        },
      },
      {
        title: "Centralized HTTP Error Handler (createHttpErrorHandler)",
        text: "The centralized error handler safely catches errors, injects correlation IDs, and masks raw stack traces in production:",
        code: {
          id: "logging-errors:error-handler",
          language: "typescript",
          filename: "src/error-handler.ts",
          executable: true,
          verificationType: "execute",
          verificationNotes: "Centralized HTTP error handler with logger",
          content:
            'import { createHttpErrorHandler } from "@rovixjs/http";\n\nexport const errorHandler = createHttpErrorHandler({\n  environment: process.env.NODE_ENV === "production" ? "production" : "development",\n  logger: ({ error, correlationId, message }) => {\n    // Send to Pino / Sentry / Datadog\n    console.error(`[${correlationId}] ${message}:`, error);\n  },\n});',
        },
      },
      {
        title: "Domain Error Translation & Custom RFC 7807 Details",
        text: "Database and third-party driver errors should never be exposed to clients directly. Instead, catch database failures (such as unique key collisions or constraint violations) and translate them into typed `HttpError` instances. The centralized error handler transforms them into RFC 7807 problem details automatically while preserving the original cause for internal logging:",
        code: {
          id: "logging-errors:domain-translation",
          language: "typescript",
          filename: "src/utils/error-translation.ts",
          executable: true,
          verificationType: "compile",
          verificationNotes: "Translating database driver errors to typed HttpError envelopes",
          content:
            'import { ConflictError, BadRequestError, InternalServerError } from "@rovixjs/http";\n\nexport function translateDatabaseError(err: unknown): never {\n  if (typeof err === "object" && err !== null) {\n    const code = (err as { code?: string }).code;\n    // PostgreSQL 23505: unique_violation, SQLite SQLITE_CONSTRAINT\n    if (code === "23505" || code === "SQLITE_CONSTRAINT") {\n      throw new ConflictError("A record with these unique credentials already exists.", {\n        cause: err,\n      });\n    }\n    // PostgreSQL 22P02: invalid_text_representation (e.g. invalid UUID format)\n    if (code === "22P02") {\n      throw new BadRequestError("Invalid identifier syntax provided in request.", {\n        cause: err,\n      });\n    }\n  }\n  throw new InternalServerError("An unexpected database error occurred.", { cause: err });\n}',
        },
      },
      {
        title: "High-Performance Structured Logging (@rovixjs/logger-pino)",
        text: "The official `@rovixjs/logger-pino` package provides blazing-fast, JSON-structured logging integrated directly with the Core lifecycle. It captures startup/shutdown events, request durations, status codes, and automatically redacts passwords and secrets:",
        code: {
          id: "logging-errors:pino",
          language: "typescript",
          filename: "src/features/logging/pino.feature.ts",
          executable: false,
          verificationType: "none",
          verificationNotes: "Pino structured logger feature integration",
          content:
            'import { createLoggingFeature, createLogger } from "@rovixjs/logger-pino";\n\nexport const logger = createLogger({\n  level: process.env.LOG_LEVEL ?? "info",\n});\n\nexport const loggingFeature = createLoggingFeature({\n  logger,\n});\n\n// Request loggers automatically attach request correlation IDs\n// and serialize errors with preserved stack and recursive cause trees',
        },
      },
      {
        title: "Distributed Tracing & Prometheus Metrics (@rovixjs/observability)",
        text: "The `@rovixjs/observability` package delivers zero-dependency distributed tracing (W3C Trace Context `traceparent`), OpenTelemetry semantic conventions, and Prometheus metrics text exposition (`/metrics` endpoint):",
        code: {
          id: "logging-errors:observability",
          language: "typescript",
          filename: "src/features/telemetry/metrics.feature.ts",
          executable: false,
          verificationType: "none",
          verificationNotes: "Observability feature and Prometheus metrics integration",
          content:
            'import { observability, createObservabilityFeature } from "@rovixjs/observability";\nimport { createNodeHttpApplication } from "@rovixjs/node";\n\n// In application assembly:\nexport const app = createNodeHttpApplication({\n  observability: observability(),\n  routes: (routes) => {\n    // Tracing spans and http_requests_total counters are tracked automatically\n  },\n});',
        },
      },
      {
        title: "Request Correlation IDs & Structured Logging",
        text: "Every request receives a unique UUID correlation ID. The ID is attached to response headers (`x-correlation-id`) and serialized into structured JSON log events for distributed tracing.",
      },
    ],
  },
  {
    slug: "testing",
    title: "Testing Guide",
    section: "Data & Operations",
    description:
      "Unit testing providers, mocking tokens, testing radix routes without open ports, and loopback integration testing with Vitest.",
    keywords: [
      "testing",
      "vitest",
      "unit-tests",
      "integration",
      "mocking",
      "sockets",
      "fakes",
      "e2e",
    ],
    status: "stable",
    headings: [
      {
        id: "testing-philosophy",
        text: "Testing Philosophy & Complete Test Isolation",
        level: 2,
      },
      {
        id: "unit-testing-di",
        text: "Unit Testing Services with Mock Tokens",
        level: 2,
      },
      {
        id: "in-memory-route-testing",
        text: "In-Memory Feature Testing (router.handle)",
        level: 2,
      },
      {
        id: "e2e-loopback-testing",
        text: "End-to-End Testing with Ephemeral Loopback Ports",
        level: 2,
      },
      {
        id: "database-test-resilience",
        text: "Database Testing & Resilient Optional Connections",
        level: 2,
      },
    ],
    sections: [
      {
        title: "Testing Philosophy & Complete Test Isolation",
        text: "Because RovixJS application instances hold zero mutable global singleton state, you can instantiate dozens of test applications in parallel within the same process. Vitest can execute your entire test suite concurrently without port conflicts, state leaks, or fragile reset hooks.",
      },
      {
        title: "Unit Testing Services with Mock Tokens",
        text: "Test domain services in complete isolation by providing mock tokens to the container:",
        code: {
          id: "testing:unit-service",
          language: "typescript",
          filename: "test/users.service.test.ts",
          executable: true,
          verificationType: "execute",
          verificationNotes: "Isolated unit test with mock tokens and container resolution",
          content:
            'import { describe, expect, it } from "vitest";\nimport { createApplication, defineProvider } from "@rovixjs/core";\nimport { USER_TOKENS } from "../src/features/users/users.tokens.js";\nimport { UserService } from "../src/features/users/users.service.js";\n\ndescribe("UserService", () => {\n  it("creates a new user through mock repository", async () => {\n    const mockRepo = {\n      save: async (u: any) => ({ id: 1, ...u }),\n    };\n\n    const app = createApplication({\n      configuration: { input: {}, validate: (v) => v },\n      providers: [\n        defineProvider({ provide: USER_TOKENS.Repository, useValue: mockRepo }),\n        defineProvider({\n          provide: USER_TOKENS.Service,\n          useClass: UserService,\n          inject: [USER_TOKENS.Repository] as const,\n        }),\n      ],\n    });\n\n    await app.initialize();\n\n    const service = app.container!.get(USER_TOKENS.Service);\n    const result = await service.create({ name: "Alice" });\n    expect(result.id).toBe(1);\n\n    await app.shutdown();\n  });\n});',
        },
      },
      {
        title: "In-Memory Feature Testing (router.handle)",
        text: "Test HTTP routes directly in-memory without binding TCP sockets or opening ports:",
        code: {
          id: "testing:in-memory-route",
          language: "typescript",
          filename: "test/greeting.test.ts",
          executable: true,
          verificationType: "execute",
          verificationNotes: "In-memory route dispatching with router.handle",
          content:
            'import { describe, expect, it } from "vitest";\nimport { createRouter } from "@rovixjs/router";\nimport type { NodeHttpRequest } from "@rovixjs/node";\nimport { registerGreetingRoutes } from "../src/features/greeting/greeting.feature.js";\n\ndescribe("Greeting Route", () => {\n  it("responds with greeting message in-memory", async () => {\n    const router = createRouter<NodeHttpRequest>((routes) => {\n      registerGreetingRoutes(routes);\n    });\n\n    const response = await router.handle({\n      body: "",\n      headers: {},\n      method: "GET",\n      url: "/api/greeting",\n    } as unknown as NodeHttpRequest);\n\n    expect(response.statusCode).toBe(200);\n    const body = JSON.parse(response.body as string);\n    expect(body.message).toBe("Hello from RovixJS!");\n  });\n});',
        },
      },
      {
        title: "End-to-End Testing with Ephemeral Loopback Ports",
        text: "Boot the complete application on port 0 to test real socket connections:",
        code: {
          id: "testing:e2e-loopback",
          language: "typescript",
          filename: "test/e2e.test.ts",
          executable: true,
          verificationType: "execute",
          verificationNotes: "E2E testing with ephemeral loopback port binding",
          content:
            'import { afterEach, beforeEach, describe, expect, it } from "vitest";\nimport http from "node:http";\nimport { createApp } from "../src/app.js";\nimport { loadConfiguration } from "../src/config.js";\n\ndescribe("Full E2E Socket Suite", () => {\n  let app: any;\n  let port: number;\n\n  beforeEach(async () => {\n    // Port 0 instructs OS to bind an ephemeral, free port\n    const config = await loadConfiguration();\n    app = createApp({ ...config, port: 0 });\n    await app.initialize();\n    port = app.address.port;\n  });\n\n  afterEach(async () => {\n    await app.shutdown();\n  });\n\n  it("serves live HTTP traffic", async () => {\n    const res = await fetch(`http://127.0.0.1:${port}/health/live`);\n    expect(res.status).toBe(200);\n    const json = await res.json();\n    expect(json.status).toBe("ok");\n  });\n});',
        },
      },
      {
        title: "Database Testing & Resilient Optional Connections",
        text: "RovixJS database adapters support `optional: true` for testing failure resilience: if secondary databases are offline, the app boots cleanly and returns 'unavailable' health diagnostics without throwing unhandled rejections.",
      },
    ],
  },
  {
    slug: "deployment",
    title: "Production Deployment",
    section: "Data & Operations",
    description:
      "Developer CLI code generators, project health diagnostics, multi-stage Docker builds, Kubernetes probes, and reverse proxy configuration.",
    keywords: [
      "deployment",
      "docker",
      "production",
      "nginx",
      "caddy",
      "kubernetes",
      "probes",
      "cli",
      "generators",
      "doctor",
    ],
    status: "stable",
    headings: [
      {
        id: "developer-cli-tooling",
        text: "Developer CLI Tooling (@rovixjs/cli & rovix)",
        level: 2,
      },
      {
        id: "code-generators",
        text: "Scaffolding Code with rovix generate",
        level: 2,
      },
      {
        id: "generator-subcommands-reference",
        text: "Complete Generator Subcommands & Options Reference",
        level: 2,
      },
      {
        id: "project-diagnostics-doctor",
        text: "Comprehensive Project Diagnostics with rovix doctor",
        level: 2,
      },
      {
        id: "production-compilation",
        text: "Building for Production (TypeScript Compilation)",
        level: 2,
      },
      {
        id: "hardened-dockerfile",
        text: "Hardened Multi-Stage Dockerfile",
        level: 2,
      },
      {
        id: "kubernetes-probes",
        text: "Kubernetes Liveness & Readiness Probes",
        level: 2,
      },
      {
        id: "reverse-proxy-hardening",
        text: "Reverse Proxy Hardening (Nginx & Caddy)",
        level: 2,
      },
      {
        id: "graceful-teardown-ops",
        text: "Process Management & Graceful Teardown",
        level: 2,
      },
    ],
    sections: [
      {
        title: "Developer CLI Tooling (@rovixjs/cli & rovix)",
        text: "The official developer CLI package `@rovixjs/cli` provides the `rovix` command-line executable. With zero runtime dependencies and sub-20ms execution times, it provides boilerplate-free code generation and comprehensive project health diagnostics.",
        code: {
          id: "deployment:cli-tooling",
          language: "bash",
          executable: false,
          verificationType: "none",
          verificationNotes: "CLI installation and help flags",
          content:
            "# Install as dev dependency in your project\nnpm install --save-dev @rovixjs/cli\n\n# Run commands via your package manager\npnpm exec rovix --help\n# or\nnpx rovix --help",
        },
      },
      {
        title: "Scaffolding Code with rovix generate",
        text: "`rovix generate` (alias `rovix g`) scaffolds strictly-typed TypeScript files following canonical RovixJS architecture without decorators:",
        code: {
          id: "deployment:cli-generate",
          language: "bash",
          executable: false,
          verificationType: "none",
          verificationNotes: "Developer generator subcommands",
          content:
            "# Generate a route controller\nrovix generate controller users\n\n# Generate a route declaration\nrovix generate route orders\n\n# Generate a domain service with constructor injection\nrovix generate service users --style class\n\n# Generate a data access repository\nrovix generate repository users\n\n# Generate HTTP middleware\nrovix generate middleware request-logger\n\n# Generate an authorization guard\nrovix generate guard auth\n\n# Generate a request validation schema\nrovix generate validator create-user\n\n# Generate an entire domain feature directory\nrovix generate feature orders",
        },
      },
      {
        title: "Complete Generator Subcommands & Options Reference",
        text: "All 8 generators support both functional and class styles, dry-run previews, and path safety validation:",
        table: {
          headers: ["Generator", "Alias", "Default Output Path", "Available Styles"],
          rows: [
            ["controller", "c", "src/features/<name>/<name>.controller.ts", "--style functional (default) | class"],
            ["route", "rt", "src/features/<name>/<name>.routes.ts", "--style functional (default) | class"],
            ["service", "s", "src/features/<name>/<name>.service.ts", "--style functional (default) | class"],
            ["repository", "r", "src/features/<name>/<name>.repository.ts", "--style functional (default) | class"],
            ["middleware", "m", "src/middleware/<name>.middleware.ts", "--style functional (default) | class"],
            ["guard", "g", "src/guards/<name>.guard.ts", "--style functional (default) | class"],
            ["validator", "v", "src/validators/<name>.validator.ts", "--style functional (default) | class"],
            ["feature", "f", "src/features/<name>/<name>.feature.ts", "Scaffolds complete domain directory"],
          ],
        },
      },
      {
        title: "Comprehensive Project Diagnostics with rovix doctor",
        text: "`rovix doctor` verifies project integrity, checks core dependency health, audits ORM pairings, verifies strict TypeScript compiler flags, and redacts sensitive credentials from environment reports:",
        code: {
          id: "deployment:cli-doctor",
          language: "bash",
          executable: false,
          verificationType: "none",
          verificationNotes: "Diagnostic health check command",
          content:
            "# Run diagnostic checks in terminal\npnpm exec rovix doctor\n\n# Output machine-readable JSON for CI/CD gates\npnpm exec rovix doctor --json",
        },
      },
      {
        title: "Building for Production (TypeScript Compilation)",
        text: "Compile the TypeScript codebase to standard ECMAScript modules:",
        code: {
          id: "deployment:build",
          language: "bash",
          executable: false,
          verificationType: "none",
          verificationNotes: "Production build commands",
          content:
            "# Typecheck without emitting files\npnpm run typecheck\n\n# Build compiled ESM bundle in dist/\npnpm run build\n\n# Start the compiled production service\nNODE_ENV=production PORT=3000 node dist/server.js",
        },
      },
      {
        title: "Hardened Multi-Stage Dockerfile",
        text: "An optimized, minimal Docker container utilizing Node.js 22 Alpine with non-root security execution:",
        code: {
          id: "deployment:dockerfile",
          language: "dockerfile",
          filename: "Dockerfile",
          executable: false,
          verificationType: "none",
          verificationNotes: "Production multi-stage Docker build specification",
          content:
            'FROM node:22-alpine AS builder\nWORKDIR /app\nCOPY package.json pnpm-lock.yaml ./\nRUN corepack enable && pnpm install --frozen-lockfile\nCOPY . .\nRUN pnpm run build\n\nFROM node:22-alpine AS runner\nWORKDIR /app\nENV NODE_ENV=production PORT=3000 HOST=0.0.0.0\nUSER node\nCOPY --from=builder --chown=node:node /app/dist ./dist\nCOPY --from=builder --chown=node:node /app/node_modules ./node_modules\nCOPY --from=builder --chown=node:node /app/package.json ./package.json\n\nEXPOSE 3000\nCMD ["node", "dist/server.js"]',
        },
      },
      {
        title: "Kubernetes Liveness & Readiness Probes",
        text: "Configure Kubernetes pods to distinguish between event loop responsiveness and database availability:",
        code: {
          id: "deployment:k8s-probes",
          language: "yaml",
          filename: "kubernetes-deployment.yaml",
          executable: false,
          verificationType: "none",
          verificationNotes: "Kubernetes liveness and readiness probe definitions",
          content:
            "livenessProbe:\n  httpGet:\n    path: /health/live\n    port: 3000\n  initialDelaySeconds: 5\n  periodSeconds: 10\nreadinessProbe:\n  httpGet:\n    path: /health/ready\n    port: 3000\n  initialDelaySeconds: 5\n  periodSeconds: 5",
        },
      },
      {
        title: "Reverse Proxy Hardening (Nginx & Caddy)",
        text: "Sample production Nginx configuration forwarding socket streams, handling WebSockets, and passing client IPs securely:",
        code: {
          id: "deployment:nginx",
          language: "nginx",
          filename: "nginx.conf",
          executable: false,
          verificationType: "none",
          verificationNotes: "Nginx reverse proxy security and streaming configuration",
          content:
            'upstream rovix_backend {\n  server 127.0.0.1:3000;\n  keepalive 64;\n}\n\nserver {\n  listen 443 ssl http2;\n  server_name api.rovixjs.dev;\n\n  location / {\n    proxy_pass http://rovix_backend;\n    proxy_http_version 1.1;\n    proxy_set_header Connection "";\n    proxy_set_header Host $host;\n    proxy_set_header X-Real-IP $remote_addr;\n    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n    proxy_set_header X-Forwarded-Proto $scheme;\n  }\n}',
        },
      },
      {
        title: "Process Management & Graceful Teardown",
        text: "When rolling deployments occur, orchestrators send `SIGTERM`. The application drains active socket connections, completes in-flight requests, and cleanly closes database connection pools before exit.",
      },
    ],
  },
];

// Navigation list for sidebars and menus
export const ALL_DOCS_SUMMARY: DocNavSummary[] = DOCS_DATA.map((d) => ({
  slug: d.slug,
  title: d.title,
  section: d.section,
  description: d.description,
  status: d.status,
}));

// Real search indexer across all documentation content
export interface SearchResult {
  slug: string;
  title: string;
  section: string;
  matchContext: string;
}

export function searchDocs(query: string): SearchResult[] {
  if (!query || query.trim().length === 0) return [];
  const q = query.toLowerCase().trim();
  const results: SearchResult[] = [];

  for (const doc of DOCS_DATA) {
    let matched = false;
    let matchContext = doc.description;

    if (doc.title.toLowerCase().includes(q)) {
      matched = true;
      matchContext = `Title match: ${doc.title} — ${doc.description}`;
    } else if (doc.keywords.some((k) => k.toLowerCase().includes(q))) {
      matched = true;
      matchContext = `Keyword match in ${doc.section} — ${doc.description}`;
    } else {
      for (const sec of doc.sections) {
        if (sec.title?.toLowerCase().includes(q)) {
          matched = true;
          matchContext = `Section: ${sec.title} — ${sec.text?.slice(0, 100) || ""}`;
          break;
        }
        if (sec.text?.toLowerCase().includes(q)) {
          matched = true;
          const idx = sec.text.toLowerCase().indexOf(q);
          const start = Math.max(0, idx - 40);
          const end = Math.min(sec.text.length, idx + 80);
          matchContext = `"...${sec.text.slice(start, end)}..."`;
          break;
        }
      }
    }

    if (matched) {
      results.push({
        slug: doc.slug,
        title: doc.title,
        section: doc.section,
        matchContext,
      });
    }
  }

  return results;
}
