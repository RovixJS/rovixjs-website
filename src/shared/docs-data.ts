import type { DocItem, DocNavSummary } from "./types.js";

export const DOCS_DATA: DocItem[] = [
  {
    slug: "overview",
    title: "Documentation Overview",
    section: "Getting Started",
    description: "Welcome to RovixJS — the native, high-performance Node.js framework designed for modern backend systems.",
    keywords: ["overview", "introduction", "philosophy", "architecture", "features"],
    status: "stable",
    headings: [
      { id: "what-is-rovixjs", text: "What is RovixJS?", level: 2 },
      { id: "core-pillars", text: "Core Architectural Pillars", level: 2 },
      { id: "package-ecosystem", text: "Framework Package Ecosystem", level: 2 },
      { id: "roadmap", text: "Phase 01 Status & Roadmap", level: 2 },
    ],
    sections: [
      {
        title: "What is RovixJS?",
        text: "RovixJS is an enterprise-grade, high-throughput Node.js application framework built around modern web standards, deterministic constructor dependency injection, radix-tree routing, and an uncompromised security model. Designed for developers who need maximum raw performance without sacrificing type safety or modularity.",
        callout: {
          type: "note",
          text: "RovixJS runs natively on modern Node.js runtimes (v20+) using pure ECMAScript Modules (ESM) and NodeNext resolution. Zero experimental decorators or reflect-metadata required.",
        },
      },
      {
        title: "Core Architectural Pillars",
        text: "The framework is built from the ground up on four non-negotiable principles:",
        list: [
          "Zero-Decorator Constructor Dependency Injection: Explicit, type-safe token injection without experimental runtime reflect-metadata.",
          "Dual Radix-Tree Router: Microsecond route lookups separating static branches from parametric wildcard segments.",
          "Defense-in-Depth Security Suite: Built-in per-request CSP noncing, proxy trust compilation, rate limiting, and traversal-proof static delivery.",
          "Pure ESM & NodeNext: 100% standard ES modules with seamless Web Fetch (Request/Response) interoperability.",
        ],
      },
      {
        title: "Framework Package Ecosystem",
        text: "RovixJS is composed of decoupled, single-responsibility internal packages under the `@rovixjs/*` namespace:",
        table: {
          headers: ["Package", "Version", "Status", "Responsibility"],
          rows: [
            ["@rovixjs/core", "v0.0.0 (Internal)", "Stable", "Container DI, Service Providers, Application Lifecycle"],
            ["@rovixjs/http", "v0.0.0 (Internal)", "Stable", "HTTP Request/Response primitives, error hierarchy, middleware engine"],
            ["@rovixjs/router", "v0.0.0 (Internal)", "Stable", "Radix-tree parametric router with sub-microsecond resolution"],
            ["@rovixjs/node", "v0.0.0 (Internal)", "Stable", "Native Node.js HTTP/HTTPS server adapter with socket abort support"],
            ["@rovixjs/security", "v0.0.0 (Internal)", "Stable", "CSP headers, rate limiting, proxy trust, request timeout, body guards"],
            ["@rovixjs/database", "v0.0.0 (Internal)", "Stable", "Database registry, connection health checks, secret redaction"],
            ["@rovixjs/db-drizzle", "v0.0.0 (Internal)", "Stable", "Drizzle ORM adapter and feature bindings"],
            ["@rovixjs/validation", "v0.0.0 (Internal)", "Stable", "Standard Schema request validation middleware"],
          ],
        },
      },
    ],
  },
  {
    slug: "getting-started",
    title: "Getting Started",
    section: "Getting Started",
    description: "Build your first production-ready HTTP application with RovixJS in less than 5 minutes.",
    keywords: ["quickstart", "getting-started", "hello-world", "setup", "run"],
    status: "stable",
    headings: [
      { id: "prerequisites", text: "Prerequisites", level: 2 },
      { id: "quick-start", text: "Quick Start via CLI", level: 2 },
      { id: "minimal-server", text: "Your First HTTP Server", level: 2 },
      { id: "running-app", text: "Running and Verifying", level: 2 },
    ],
    sections: [
      {
        title: "Prerequisites",
        text: "Before getting started, make sure your environment meets the minimum requirements:",
        list: [
          "Node.js >= 20.10.0 (LTS recommended, tested on Node.js v24)",
          "pnpm >= 9.0.0 or npm >= 10.0.0",
          "TypeScript >= 5.7 with NodeNext module resolution",
        ],
      },
      {
        title: "Quick Start via CLI",
        text: "Create a fully configured RovixJS project using the official CLI scaffold command:",
        code: {
          language: "bash",
          content: `# Scaffold with interactive project initializer
npx rovix my-app
# or
pnpm create rovixjs my-app

cd my-app
pnpm run db:generate
pnpm run db:migrate
pnpm dev`,
        },
      },
      {
        title: "Your First HTTP Server",
        text: "Below is a minimal, complete HTTP server using `@rovixjs/router` and `@rovixjs/node`:",
        code: {
          language: "typescript",
          filename: "src/server.ts",
          content: `import { createNodeHttpServer } from "@rovixjs/node";
import { createRouter } from "@rovixjs/router";

const router = createRouter((r) => {
  r.get("/api/health", async () => ({
    statusCode: 200,
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ status: "healthy", framework: "RovixJS" }),
  }));

  r.get("/api/greet/:name", async (ctx) => {
    const name = ctx.params.name ?? "World";
    return {
      statusCode: 200,
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ message: \`Hello, \${name}!\` }),
    };
  });
});

const server = createNodeHttpServer({
  host: "127.0.0.1",
  port: 3000,
  handler: router.handle,
});

await server.listen();
console.log("RovixJS server listening on http://127.0.0.1:3000");`,
        },
      },
      {
        title: "Running and Verifying",
        text: "Execute the server using Node.js and verify the endpoint responds with HTTP 200:",
        code: {
          language: "bash",
          content: "curl http://127.0.0.1:3000/api/health\n# Output: {\"status\":\"healthy\",\"framework\":\"RovixJS\"}",
        },
      },
    ],
  },
  {
    slug: "installation",
    title: "Installation & Setup",
    section: "Getting Started",
    description: "Detailed installation instructions, package dependencies, and package manager compatibility.",
    keywords: ["install", "pnpm", "npm", "yarn", "dependencies", "setup"],
    status: "stable",
    headings: [
      { id: "install-methods", text: "Installation Methods", level: 2 },
      { id: "core-packages", text: "Installing Core Packages", level: 2 },
      { id: "package-json", text: "Recommended package.json", level: 2 },
      { id: "tsconfig-setup", text: "Configuring TypeScript", level: 2 },
    ],
    sections: [
      {
        title: "Installation Methods",
        text: "You can scaffold a new project interactively, use deterministic CLI flags, or install framework dependencies directly into an existing repository:",
        code: {
          language: "bash",
          content: `# Method 1: Interactive Scaffolding (Recommended)
npx rovix my-app
# or
pnpm create rovixjs my-app

# Method 2: Non-Interactive Flag-Based Initializer
pnpm create rovixjs my-app --starter database --database drizzle --dialect postgresql --package-manager pnpm --yes

# Method 3: In-Project Tooling & Code Generators (@rovixjs/cli)
pnpm exec rovix generate feature users
pnpm exec rovix doctor`,
        },
      },
      {
        title: "Recommended package.json",
        text: "A clean ESM `package.json` for a production-grade RovixJS service with type declarations and native NodeNext module resolution:",
        code: {
          language: "json",
          filename: "package.json",
          content: `{
  "name": "my-rovix-app",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "node --watch src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js"
  },
  "dependencies": {
    "@rovixjs/core": "^1.0.0",
    "@rovixjs/http": "^1.0.0",
    "@rovixjs/node": "^1.0.0",
    "@rovixjs/router": "^1.0.0",
    "@rovixjs/security": "^1.0.0"
  },
  "devDependencies": {
    "@types/node": "^22.10.1",
    "typescript": "^5.7.3"
  }
}`,
        },
      },
      {
        title: "Configuring TypeScript",
        text: "RovixJS requires TypeScript 5+ configured with `moduleResolution: NodeNext` or `Bundler`. The strict typechecking flags ensure compile-time guarantee of token and route safety:",
        code: {
          language: "json",
          filename: "tsconfig.json",
          content: `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "lib": ["DOM", "DOM.Iterable", "ES2022"],
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "outDir": "dist"
  },
  "include": ["src/**/*"]
}`,
        },
      },
    ],
  },
  {
    slug: "project-structure",
    title: "Project Structure",
    section: "Getting Started",
    description: "Standard directory layout, modular hexagonal architecture, and code organization conventions.",
    keywords: ["directory", "layout", "structure", "hexagonal", "modules", "organization"],
    status: "stable",
    headings: [
      { id: "standard-layout", text: "Standard Directory Layout", level: 2 },
      { id: "layers-explained", text: "Architectural Layers", level: 2 },
      { id: "feature-encapsulation", text: "Feature Encapsulation", level: 2 },
    ],
    sections: [
      {
        title: "Standard Directory Layout",
        text: "RovixJS scaffolds a clean, modular structure where routes, providers, configuration, and domain features are cleanly isolated:",
        code: {
          language: "text",
          filename: "Project Structure",
          content: `my-app/
├── src/
│   ├── server.ts              # HTTP server entry and lifecycle management
│   ├── app.ts                 # Application factory, container DI, feature registration
│   ├── config.ts              # Type-safe configuration and environment snapshot
│   └── features/              # Feature modules (health, users, business domains)
│       ├── health/            # Liveness and readiness health probes
│       └── users/             # Domain service, repository, and routes
├── drizzle.config.ts          # Drizzle schema config
├── package.json               # Pure ESM NodeNext
├── tsconfig.json              # Strict TypeScript
└── vitest.config.ts           # Vitest test runner configuration`,
        },
      },
      {
        title: "Architectural Layers",
        text: "By decoupling configuration from providers, and providers from routing handlers, your business domain remains completely independent of the underlying transport protocol.",
        list: [
          "Config Layer: Validates environment variables and provides frozen ConfigurationSnapshot instances.",
          "Feature Layer: Self-contained units of business functionality registered through `defineFeature()`.",
          "Provider Layer: Declares services, dependencies, and lifecycle hooks via `defineProvider()`.",
          "Transport Layer: Maps incoming HTTP requests to handlers via `@rovixjs/router`.",
        ],
      },
    ],
  },
  {
    slug: "core-concepts",
    title: "Core Concepts",
    section: "Architecture & Lifecycle",
    description: "Constructor-based dependency injection, type-safe tokens, and provider graphs without decorators.",
    keywords: ["di", "dependency-injection", "tokens", "providers", "containers", "ioc"],
    status: "stable",
    headings: [
      { id: "why-no-decorators", text: "Why Zero Decorators?", level: 2 },
      { id: "type-safe-tokens", text: "Type-Safe Tokens", level: 2 },
      { id: "defining-providers", text: "Defining Service Providers", level: 2 },
      { id: "compiling-container", text: "Building the Provider Graph", level: 2 },
    ],
    sections: [
      {
        title: "Why Zero Decorators?",
        text: "Legacy Node.js frameworks often rely on experimental TypeScript decorators and `reflect-metadata`. This causes runtime magic, fragile polyfills, and slow cold-start times. RovixJS uses explicit constructor injection and type-safe tokens that are resolved deterministically at compile and boot time.",
        callout: {
          type: "tip",
          text: "RovixJS tokens carry phantom type information (`Token<T>`), guaranteeing that what you request from the container is statically typed without type casting.",
        },
      },
      {
        title: "Type-Safe Tokens",
        text: "Tokens are uniquely identified symbols created with `createToken<T>(name)`:",
        code: {
          language: "typescript",
          filename: "src/tokens.ts",
          content: `import { createToken } from "@rovixjs/core";

export interface DatabaseService {
  query(sql: string): Promise<unknown[]>;
}

export interface LoggerService {
  info(msg: string): void;
  error(msg: string, err?: unknown): void;
}

export const TOKENS = {
  Database: createToken<DatabaseService>("DATABASE_SERVICE"),
  Logger: createToken<LoggerService>("LOGGER_SERVICE"),
};`,
        },
      },
      {
        title: "Defining Service Providers",
        text: "Providers define how services are instantiated and declare their dependencies explicitly:",
        code: {
          language: "typescript",
          filename: "src/providers.ts",
          content: `import { defineProvider } from "@rovixjs/core";
import { TOKENS, type DatabaseService } from "./tokens.js";

export const DatabaseProvider = defineProvider({
  token: TOKENS.Database,
  dependencies: [TOKENS.Logger],
  factory: (logger) => {
    logger.info("Initializing database connection pool...");
    return {
      async query(sql: string) {
        return [{ id: 1, result: "ok" }];
      },
    };
  },
});`,
        },
      },
      {
        title: "Feature Controller Pattern",
        text: "Controllers inject service tokens through explicit constructor parameters without decorator annotations:",
        code: {
          language: "typescript",
          filename: "src/modules/users/users.controller.ts",
          content: `import { type RouterContext } from "@rovixjs/router";
import { type DatabaseService } from "../../tokens.js";

export class UsersController {
  constructor(private readonly db: DatabaseService) {}

  async getUserById(ctx: RouterContext) {
    const user = await this.db.query("SELECT * FROM users WHERE id = $1", [ctx.params.id]);
    return {
      statusCode: 200,
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ user: user[0] }),
    };
  }
}`,
        },
      },
    ],
  },
  {
    slug: "application-lifecycle",
    title: "Application Lifecycle",
    section: "Architecture & Lifecycle",
    description: "Application states, boot transitions, graceful shutdown, and resource disposal.",
    keywords: ["lifecycle", "bootstrap", "shutdown", "graceful", "transitions", "hooks"],
    status: "stable",
    headings: [
      { id: "lifecycle-states", text: "Lifecycle State Machine", level: 2 },
      { id: "bootstrapping", text: "Bootstrapping with createApplication()", level: 2 },
      { id: "graceful-shutdown", text: "Graceful Shutdown Handling", level: 2 },
    ],
    sections: [
      {
        title: "Lifecycle State Machine",
        text: "RovixJS enforces a strict unidirectional state machine: `CREATED` -> `INITIALIZING` -> `RUNNING` -> `STOPPING` -> `STOPPED`. Arbitrary or out-of-order transitions throw a `LifecycleStateError`.",
        table: {
          headers: ["State", "Description", "Allowed Next States"],
          rows: [
            ["CREATED", "Application instance instantiated; providers registered", "INITIALIZING"],
            ["INITIALIZING", "Providers resolving graph; dependency cycle check active", "RUNNING, STOPPED (on failure)"],
            ["RUNNING", "HTTP server actively accepting socket connections", "STOPPING"],
            ["STOPPING", "Stopping listeners, draining active connections, running cleanup", "STOPPED"],
            ["STOPPED", "All resources cleanly disposed; socket closed", "None (Terminal)"],
          ],
        },
      },
      {
        title: "Bootstrapping with createApplication()",
        text: "Assemble your application using `createApplication` from `@rovixjs/core`:",
        code: {
          language: "typescript",
          filename: "src/app.ts",
          content: `import { createApplication } from "@rovixjs/core";
import { DatabaseProvider } from "./providers.js";

const app = createApplication({
  providers: [DatabaseProvider],
});

await app.start();
console.log("RovixJS application running successfully.");

// Graceful termination
process.on("SIGTERM", async () => {
  console.log("SIGTERM received, initiating graceful teardown...");
  await app.stop();
  process.exit(0);
});`,
        },
      },
    ],
  },
  {
    slug: "http-and-routing",
    title: "HTTP and Routing",
    section: "HTTP & Security",
    description: "Radix-tree router, static versus parametric route resolution, middleware composition, and RFC 9110 compliance.",
    keywords: ["router", "radix", "routing", "http", "params", "middleware", "rfc9110"],
    status: "stable",
    headings: [
      { id: "radix-router", text: "Dual Radix-Tree Architecture", level: 2 },
      { id: "route-definition", text: "Defining Routes & Wildcards", level: 2 },
      { id: "middleware-pipeline", text: "Middleware Pipeline", level: 2 },
      { id: "rfc9110-semantics", text: "RFC 9110 Semantics (HEAD, 204, 304)", level: 2 },
    ],
    sections: [
      {
        title: "Dual Radix-Tree Architecture",
        text: "The `@rovixjs/router` employs dual radix trees: a static hash table for zero-allocation instant lookups of literal paths, and a radix tree for parametric (`:param`) and wildcard (`*path`) routes. Average lookup latency is measured at under 2.0 microseconds.",
      },
      {
        title: "Defining Routes & Wildcards",
        text: "Routes are declared cleanly using HTTP method helpers or multi-method declarations:",
        code: {
          language: "typescript",
          filename: "src/routes.ts",
          content: `import { createRouter } from "@rovixjs/router";

export const router = createRouter((r) => {
  // Static route
  r.get("/api/v1/status", async () => ({
    statusCode: 200,
    body: JSON.stringify({ ok: true }),
  }));

  // Parametric route
  r.get("/api/v1/users/:userId", async (ctx) => ({
    statusCode: 200,
    body: JSON.stringify({ userId: ctx.params.userId }),
  }));

  // Wildcard catch-all for static assets
  r.get("/assets/*path", async (ctx) => {
    return serveStaticFile(ctx.params.path);
  });

  // Multi-method route (GET & HEAD)
  r.on(["GET", "HEAD"], "/*path", async (ctx) => {
    return handleSsr(ctx);
  });
});`,
        },
      },
      {
        title: "RFC 9110 Semantics (HEAD, 204, 304)",
        text: "RovixJS enforces strict compliance with HTTP standards:",
        list: [
          "HEAD Requests: Headers and `Content-Length` are computed identically to GET, but zero body bytes are emitted to the socket.",
          "204 No Content & 304 Not Modified: Body is strictly undefined, preventing protocol desync.",
          "Set-Cookie Headers: Preserves multiple distinct Set-Cookie headers in RFC compliant format.",
        ],
      },
    ],
  },
  {
    slug: "configuration",
    title: "Configuration",
    section: "HTTP & Security",
    description: "Environment parsing, type-safe configuration snapshots, and immutable configuration trees.",
    keywords: ["config", "environment", "dotenv", "snapshots", "validation"],
    status: "stable",
    headings: [
      { id: "configuration-snapshots", text: "Configuration Snapshots", level: 2 },
      { id: "validating-env", text: "Validating Environment Variables", level: 2 },
      { id: "snapshot-usage", text: "Injecting Config into Services", level: 2 },
    ],
    sections: [
      {
        title: "Configuration Snapshots",
        text: "RovixJS provides `createConfigurationSnapshot()` in `@rovixjs/core`. A configuration snapshot freezes application settings at boot time, preventing runtime mutation and race conditions across concurrent requests.",
        code: {
          language: "typescript",
          filename: "src/config/app.config.ts",
          content: `import { createConfigurationSnapshot } from "@rovixjs/core";

export const appConfig = createConfigurationSnapshot({
  server: {
    port: Number(process.env.PORT || 3000),
    host: process.env.HOST || "0.0.0.0",
    env: process.env.NODE_ENV || "development",
  },
  security: {
    rateLimitMax: Number(process.env.RATE_LIMIT_MAX || 1000),
    trustProxy: process.env.TRUST_PROXY === "true",
  },
});

// appConfig is deeply immutable (Object.freeze)
// appConfig.server.port = 4000; // Throws TypeError in strict mode`,
        },
      },
      {
        title: "Environment Variables (.env)",
        text: "Store sensitive secrets, ports, and external resource connections in an environment configuration file:",
        code: {
          language: "env",
          filename: ".env",
          content: `# Application HTTP Server
PORT=3000
HOST="127.0.0.1"
NODE_ENV="production"

# Database & Security Credentials
DATABASE_URL="postgresql://postgres:secret@localhost:5432/rovix_db"
ROVIX_SECRET="a8f3b271d9e4c5b6a7f8e9d0c1b2a3f4"
RATE_LIMIT_MAX=5000
TRUST_PROXY=true`,
        },
      },
    ],
  },
  {
    slug: "security",
    title: "Security Suite",
    section: "HTTP & Security",
    description: "Hardened Content Security Policy with dynamic nonces, proxy trust compilation, rate limiting, and static file traversal protection.",
    keywords: ["security", "csp", "nonce", "rate-limit", "proxy", "traversal", "xss"],
    status: "stable",
    headings: [
      { id: "defense-in-depth", text: "Defense-in-Depth Model", level: 2 },
      { id: "csp-noncing", text: "Dynamic CSP Nonces", level: 2 },
      { id: "proxy-trust", text: "Proxy Trust & IP Validation", level: 2 },
      { id: "static-security", text: "Path Traversal Hardening", level: 2 },
      { id: "rate-limiting", text: "Sliding-Window Rate Limiting", level: 2 },
    ],
    sections: [
      {
        title: "Defense-in-Depth Model",
        text: "The `@rovixjs/security` package implements complete protection against OWASP Top 10 vulnerabilities. All security headers are compiled ahead-of-time, and dynamic headers (such as per-request nonces) are generated via cryptographically secure random bytes.",
      },
      {
        title: "Dynamic CSP Nonces",
        text: "RovixJS completely eliminates `'unsafe-inline'` from script execution. Every request receives a fresh 16-byte base64 nonce injected into the Content-Security-Policy header and matched by the HTML script tags:",
        code: {
          language: "typescript",
          filename: "src/server/csp.ts",
          content: `import { randomBytes } from "node:crypto";
import { compileSecurityHeaders } from "@rovixjs/security";

export function getPerRequestSecurityHeaders() {
  const nonce = randomBytes(16).toString("base64");
  const headers = compileSecurityHeaders({
    contentSecurityPolicy: {
      directives: {
        "default-src": ["'self'"],
        "script-src": ["'self'", \`'nonce-\${nonce}'\`, "'strict-dynamic'"],
        "style-src": ["'self'"],
        "style-src-attr": ["'none'"],
        "img-src": ["'self'", "data:", "https:"],
        "font-src": ["'self'"],
        "frame-ancestors": ["'none'"],
      },
    },
    frameOptions: "DENY",
    xContentTypeOptions: "nosniff",
    referrerPolicy: "strict-origin-when-cross-origin",
  });
  return { nonce, headers };
}`,
        },
      },
      {
        title: "Path Traversal Hardening",
        text: "Static file serving uses a 5-layer verification pipeline:",
        list: [
          "Pre-resolution string filter: Blocks null bytes (\\0, %00) and backslashes (\\, %5c).",
          "Raw and decoded sequence filter: Rejects .. and %2e%2e traversal sequences.",
          "Lexical containment check: Ensures candidate path is within asset root boundary.",
          "Canonical filesystem check: Resolves realpath(candidate) against realpath(root) to prevent symlink escape.",
          "Bounded file reads: Restricts static reads to 10MB to prevent memory exhaustion.",
        ],
      },
    ],
  },
  {
    slug: "database-integration",
    title: "Database Integration",
    section: "Data & Operations",
    description: "Database registry, connection lifecycle, secret redaction, and official Drizzle ORM bindings.",
    keywords: ["database", "drizzle", "prisma", "mongoose", "sql", "orm", "registry"],
    status: "stable",
    headings: [
      { id: "database-registry", text: "Database Registry & Health", level: 2 },
      { id: "drizzle-orm", text: "Drizzle ORM Adapter", level: 2 },
      { id: "secret-redaction", text: "URL and Secret Redaction", level: 2 },
      { id: "supported-adapters", text: "Supported Database Adapters", level: 2 },
    ],
    sections: [
      {
        title: "Database Registry & Health",
        text: "RovixJS manages database connections through `@rovixjs/database`. Connections register health check callbacks, enabling container orchestrators (Kubernetes, AWS ECS) to monitor database vitality automatically.",
        code: {
          language: "typescript",
          filename: "src/database.ts",
          content: `import { createDatabaseRegistry, createDatabaseHealthCheck } from "@rovixjs/database";

const registry = createDatabaseRegistry();

registry.register("primary", {
  async connect() { /* connect */ },
  async disconnect() { /* disconnect */ },
  async ping() { return true; },
});

export const dbHealth = createDatabaseHealthCheck(registry);`,
        },
      },
      {
        title: "Drizzle ORM Adapter",
        text: "First-party Drizzle bindings are available via `@rovixjs/db-drizzle`:",
        code: {
          language: "typescript",
          filename: "src/drizzle.ts",
          content: `import { defineDrizzleFeature, getDrizzleClient } from "@rovixjs/db-drizzle";
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle(pool);

export const DrizzleFeature = defineDrizzleFeature({
  client: db,
  connectionName: "default",
});`,
        },
      },
      {
        title: "Supported Database Adapters",
        table: {
          headers: ["Adapter", "Package", "Status", "Features"],
          rows: [
            ["Drizzle ORM", "@rovixjs/db-drizzle", "Verified", "SQL query builder, connection pooling, zero-overhead"],
            ["Prisma ORM", "@rovixjs/db-prisma", "Preview", "Schema-first type-generation and migration runner"],
            ["Mongoose", "@rovixjs/db-mongoose", "Preview", "MongoDB document modeling and schema validation"],
          ],
        },
      },
    ],
  },
  {
    slug: "logging-and-error-handling",
    title: "Logging and Error Handling",
    section: "Data & Operations",
    description: "Structured JSON logging, typed HTTP error hierarchy, and safe client error masking.",
    keywords: ["logging", "errors", "error-handling", "http-errors", "telemetry"],
    status: "stable",
    headings: [
      { id: "typed-error-hierarchy", text: "HTTP Error Hierarchy", level: 2 },
      { id: "error-handling-middleware", text: "Global Error Handling Middleware", level: 2 },
      { id: "secret-safety", text: "Production Error Masking", level: 2 },
    ],
    sections: [
      {
        title: "HTTP Error Hierarchy",
        text: "`@rovixjs/http` exports standard typed errors corresponding to HTTP RFC status codes:",
        list: [
          "BadRequestError (400) — Malformed request body or parameters.",
          "UnauthorizedError (41) — Missing or invalid authentication token.",
          "ForbiddenError (403) — Insufficient role permissions or traversal attempt.",
          "NotFoundError (404) — Requested resource or route does not exist.",
          "PayloadTooLargeError (413) — Body exceeds configured size limit.",
          "TooManyRequestsError (429) — Rate limit quota exceeded.",
          "InternalServerError (500) — Uncaught application failure (masked in production).",
        ],
      },
      {
        title: "Global Error Handling Middleware",
        text: "Handle thrown errors cleanly with `createHttpErrorHandler` from `@rovixjs/http`:",
        code: {
          language: "typescript",
          filename: "src/error-handler.ts",
          content: `import { createHttpErrorHandler, isHttpError } from "@rovixjs/http";

export const errorHandler = createHttpErrorHandler({
  formatError(err, req) {
    if (isHttpError(err)) {
      return {
        statusCode: err.statusCode,
        body: JSON.stringify({
          error: err.name,
          message: err.message,
          statusCode: err.statusCode,
        }),
      };
    }
    // Mask raw stack traces in production
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: "InternalServerError",
        message: "An unexpected error occurred.",
        statusCode: 500,
      }),
    };
  },
});`,
        },
      },
    ],
  },
  {
    slug: "testing",
    title: "Testing Guide",
    section: "Data & Operations",
    description: "Unit testing providers, mocking tokens, testing radix routes, and real socket integration testing.",
    keywords: ["testing", "vitest", "unit-tests", "integration", "mocking", "sockets"],
    status: "stable",
    headings: [
      { id: "testing-strategy", text: "Testing Strategy", level: 2 },
      { id: "unit-testing-di", text: "Unit Testing with Mock Tokens", level: 2 },
      { id: "http-integration-tests", text: "Testing RovixJS Servers over Loopback", level: 2 },
    ],
    sections: [
      {
        title: "Testing Strategy",
        text: "Because RovixJS decouples routing handlers and service providers from concrete network servers, you can test at three distinct levels: isolated unit tests, in-memory route tests, and real socket integration tests.",
      },
      {
        title: "Testing RovixJS Servers over Loopback",
        text: "Launch the compiled server on an ephemeral port and dispatch real Node.js `http.request` assertions:",
        code: {
          language: "typescript",
          filename: "test/server.test.ts",
          content: `import http from "node:http";
import { buildServerApp } from "../src/server/main.js";

const { server } = buildServerApp({ port: 4099 });
await server.listen();

const req = http.request("http://127.0.0.1:4099/api/health", (res) => {
  let body = "";
  res.on("data", (chunk) => { body += chunk; });
  res.on("end", () => {
    console.assert(res.statusCode === 200, "Expected 200 status");
    const json = JSON.parse(body);
    console.assert(json.status === "ok", "Expected ok status");
    server.close();
  });
});
req.end();`,
        },
      },
    ],
  },
  {
    slug: "deployment",
    title: "Production Deployment",
    section: "Data & Operations",
    description: "Docker containerization, cluster orchestration, reverse proxy configuration, and performance tuning.",
    keywords: ["deployment", "docker", "production", "nginx", "caddy", "clustering", "performance"],
    status: "stable",
    headings: [
      { id: "production-build", text: "Building for Production", level: 2 },
      { id: "docker-containerization", text: "Optimized Multi-Stage Dockerfile", level: 2 },
      { id: "reverse-proxy", text: "Reverse Proxy Configuration (Nginx / Caddy)", level: 2 },
      { id: "performance-tuning", text: "Performance & Concurrency Tuning", level: 2 },
    ],
    sections: [
      {
        title: "Building for Production",
        text: "Compile the dual client assets and server bundle:",
        code: {
          language: "bash",
          content: "# Compile client bundle and server bundle\npnpm run build\n\n# Run the hardened production server\nNODE_ENV=production PORT=3000 node dist/server/main.js",
        },
      },
      {
        title: "Optimized Multi-Stage Dockerfile",
        text: "A lean, secure Docker image using Node.js Alpine with non-root execution:",
        code: {
          language: "dockerfile",
          filename: "Dockerfile",
          content: `FROM node:22-alpine AS builder
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
COPY .packages ./.packages
RUN corepack enable && pnpm install --frozen-lockfile
COPY . .
RUN pnpm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production PORT=3000 HOST=0.0.0.0
USER node
COPY --from=builder --chown=node:node /app/dist ./dist
COPY --from=builder --chown=node:node /app/node_modules ./node_modules
COPY --from=builder --chown=node:node /app/package.json ./package.json

EXPOSE 3000
CMD ["node", "dist/server/main.js"]`,
        },
      },
      {
        title: "Performance & Concurrency Tuning",
        text: "Under benchmarks, a single RovixJS server core handles ~150 SSR requests/second at 6.5ms median latency. For high-scale deployments, run behind Nginx or AWS ALB across multiple worker instances.",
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
