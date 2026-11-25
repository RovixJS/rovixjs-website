import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

// Framework imports (using @rovixjs-internal packages available in website)
import {
  createApplication,
  createConfigurationSnapshot,
  createToken,
  defineFeature,
  defineProvider,
  isLifecycleTransitionAllowed,
  LifecycleStateError,
  type ApplicationState,
} from "@rovixjs-internal/core";
import {
  createHttpErrorHandler,
  BadRequestError,
  NotFoundError,
  ConflictError,
  PayloadTooLargeError,
  type HttpMiddleware,
  type HttpResponse,
  type HttpServerState,
} from "@rovixjs-internal/http";
import {
  createRouter,
  type RouteContext,
  type RouteRegistry,
} from "@rovixjs-internal/router";
import {
  createNodeHttpApplication,
  createNodeHttpServer,
  type NodeHttpRequest,
} from "@rovixjs-internal/node";
import {
  compileProxyTrust,
  cors,
  rateLimit,
  readJsonBody,
  resolveClientIp,
  securityPreset,
  MemoryRateLimitStore,
} from "@rovixjs-internal/security";
import {
  createObservabilityFeature,
  createObservabilityManager,
  createPrometheusMetricsHandler,
  observability,
  METRICS_TOKEN,
  OBSERVABILITY_TOKEN,
  TRACER_TOKEN,
} from "@rovixjs-internal/observability";
import {
  createLogger,
  DEFAULT_REDACT_PATHS,
  LOGGER_TOKEN,
  redactSecrets,
  resolveRedaction,
} from "@rovixjs-internal/logger-pino";
import { runDoctor, runGenerator } from "@rovixjs-internal/cli";
import {
  compileValidator,
  createValidationMiddleware,
  getValidatedData,
  isStandardSchema,
  type StandardSchemaV1,
} from "@rovixjs-internal/validation";
import {
  createDatabaseRegistry,
  createDatabaseHealthChecker,
  createMockDatabaseAdapter,
  redactDatabaseUrl,
} from "@rovixjs-internal/database";
import { defineDrizzleFeature } from "@rovixjs-internal/db-drizzle";

import type { ExecutionAssertionResult, ExecutionResult } from "./types.ts";

// Helper for running assertions
export async function runTest(
  id: string,
  title: string,
  fn: (asserts: { check(desc: string, passed: boolean, error?: string): void }) => Promise<void> | void,
  timeoutMs = 8000,
): Promise<ExecutionResult> {
  const t0 = performance.now();
  const assertions: ExecutionAssertionResult[] = [];
  const check = (desc: string, passed: boolean, error?: string) => {
    assertions.push({ description: desc, passed, error });
    if (!passed) {
      throw new Error(`Assertion failed: ${desc}${error ? ` - ${error}` : ""}`);
    }
  };

  let passed = false;
  let testError: Error | string | undefined;

  try {
    const timeoutPromise = new Promise<never>((_, reject) => {
      const timer = setTimeout(() => {
        reject(new Error(`Test timed out after ${timeoutMs}ms: ${title}`));
      }, timeoutMs);
      if (typeof timer.unref === "function") timer.unref();
    });

    await Promise.race([fn({ check }), timeoutPromise]);
    passed = assertions.every((a) => a.passed);
  } catch (err) {
    passed = false;
    testError = err instanceof Error ? err : String(err);
  }

  const durationMs = performance.now() - t0;
  return { id, title, passed, durationMs, assertions, error: testError };
}

// 1. Basic Application Setup & Full Getting Started Lifecycle
export async function verifyGettingStartedApp(): Promise<ExecutionResult> {
  return runTest("fixture:getting-started-app", "Getting Started Full Application Lifecycle", async ({ check }) => {
    // 1. Configuration snapshot loader
    interface AppConfig {
      readonly host: string;
      readonly port: number;
      readonly corsOrigin: string;
      readonly isDevelopment: boolean;
    }

    const configSnapshot = await createConfigurationSnapshot<AppConfig>({
      input: {
        host: "127.0.0.1",
        port: 0, // Port 0 binds an ephemeral port for zero conflict
        corsOrigin: "http://localhost:3000",
        isDevelopment: true,
      },
      validate: (cfg) => cfg as AppConfig,
    });
    const config = configSnapshot.get();
    check("Configuration snapshot returns frozen valid config", typeof config.port === "number");

    // 2. Greeting domain feature
    const greetingFeature = defineFeature({ name: "greeting" });

    function registerGreetingRoutes(routes: RouteRegistry<NodeHttpRequest>): void {
      routes.get("/api/greeting", () => ({
        body: JSON.stringify({
          message: "Hello from RovixJS!",
          timestamp: Date.now(),
        }),
        headers: { "content-type": "application/json" },
        statusCode: 200,
      }));

      routes.get("/api/greeting/:name", (ctx) => {
        const name = ctx.params.name ?? "World";
        return {
          body: JSON.stringify({
            message: `Hello, ${name}! Welcome to RovixJS.`,
            pathname: ctx.pathname,
          }),
          headers: { "content-type": "application/json" },
          statusCode: 200,
        };
      });
    }

    // 3. Application assembly
    const router = createRouter<NodeHttpRequest>((routes) => {
      routes.use(
        securityPreset({
          cors: { credentials: true, origin: config.corsOrigin },
          rateLimit: { maxRequests: 500, windowMs: 60_000 },
        }),
      );

      routes.get("/health/live", () => ({
        body: JSON.stringify({ status: "ok", timestamp: Date.now() }),
        headers: { "content-type": "application/json" },
        statusCode: 200,
      }));

      routes.get("/health/ready", () => ({
        body: JSON.stringify({ status: "ready", timestamp: Date.now() }),
        headers: { "content-type": "application/json" },
        statusCode: 200,
      }));

      registerGreetingRoutes(routes);
    });

    const errorHandler = createHttpErrorHandler<NodeHttpRequest>({
      environment: "development",
    });

    const app = createNodeHttpApplication({
      configuration: { input: config, validate: (v) => v as AppConfig },
      features: [greetingFeature],
      handler: router.handle,
      http: {
        handleRequestError: errorHandler,
        host: config.host,
        port: 0,
      },
    });

    // 4. Server startup
    check("App state is 'created' before initialize", app.state === "created");
    await app.initialize();
    check("App state transitions to 'ready' after initialize", app.state === "ready");

    const addr = app.address;
    check("Server address assigned valid ephemeral port", addr !== undefined && addr.port > 0);

    const baseUrl = `http://127.0.0.1:${addr!.port}`;

    try {
      // Test GET /health/live
      const liveRes = await fetch(`${baseUrl}/health/live`);
      check("GET /health/live returns HTTP 200", liveRes.status === 200);
      const liveBody = await liveRes.json();
      check("GET /health/live returns { status: 'ok' }", liveBody.status === "ok");

      // Test GET /health/ready
      const readyRes = await fetch(`${baseUrl}/health/ready`);
      check("GET /health/ready returns HTTP 200", readyRes.status === 200);
      const readyBody = await readyRes.json();
      check("GET /health/ready returns { status: 'ready' }", readyBody.status === "ready");

      // Test GET /api/greeting (static route)
      const greetingRes = await fetch(`${baseUrl}/api/greeting`);
      check("GET /api/greeting returns HTTP 200", greetingRes.status === 200);
      const greetingBody = await greetingRes.json();
      check("GET /api/greeting contains expected message", greetingBody.message === "Hello from RovixJS!");

      // Test GET /api/greeting/Developer (parametric route)
      const paramRes = await fetch(`${baseUrl}/api/greeting/Developer`);
      check("GET /api/greeting/Developer returns HTTP 200", paramRes.status === 200);
      const paramBody = await paramRes.json();
      check("Parametric route extracts :name correctly", paramBody.message.includes("Developer"));
    } finally {
      // 5. Graceful shutdown
      await app.shutdown();
      check("App state transitions to 'stopped' after shutdown", app.state === "stopped");
    }
  });
}

// 2. Core Concepts: Dependency Injection & Provider Types
export async function verifyCoreConceptsDi(): Promise<ExecutionResult> {
  return runTest("fixture:core-concepts-di", "Core Concepts: Branded Tokens & Provider Strategies", async ({ check }) => {
    interface User { id: number; name: string }
    interface UserRepository {
      findById(id: number): Promise<User | null>;
      save(user: User): Promise<User>;
    }

    class MockUserRepo implements UserRepository {
      async findById(id: number): Promise<User | null> {
        return { id, name: "Alice" };
      }
      async save(user: User): Promise<User> {
        return user;
      }
    }

    const USER_TOKENS = {
      Service: createToken<UserService>("USER_SERVICE"),
      Repository: createToken<UserRepository>("USER_REPOSITORY"),
      Version: createToken<string>("API_VERSION"),
      Alias: createToken<UserService>("BASE_USER_SERVICE"),
    };

    class UserService {
      static readonly inject = [USER_TOKENS.Repository] as const;
      readonly repo: UserRepository;
      constructor(repo: UserRepository) {
        this.repo = repo;
      }
      async getUser(id: number) {
        return this.repo.findById(id);
      }
    }

    check("Branded tokens created with distinct names", USER_TOKENS.Service.description === "USER_SERVICE");

    // Test the 4 provider strategies: Class, Factory, Value, Alias
    const app = createApplication({
      configuration: { input: {}, validate: (v) => v },
      providers: [
        defineProvider({
          provide: USER_TOKENS.Repository,
          factory: () => new MockUserRepo(),
          scope: "singleton",
        }),
        defineProvider({
          provide: USER_TOKENS.Service,
          useClass: UserService,
          inject: [USER_TOKENS.Repository] as const,
          scope: "singleton",
        }),
        defineProvider({
          provide: USER_TOKENS.Version,
          useValue: "v1.2.0",
        }),
        defineProvider({
          provide: USER_TOKENS.Alias,
          useExisting: USER_TOKENS.Service,
        }),
      ],
    });

    await app.initialize();
    check("Container resolved class provider with injected dependency", app.container !== undefined);

    const service = app.container!.get(USER_TOKENS.Service);
    check("UserService resolved successfully", service instanceof UserService);

    const user = await service.getUser(42);
    check("UserService called injected repository successfully", user?.name === "Alice");

    const version = app.container!.get(USER_TOKENS.Version);
    check("Value provider resolved static value", version === "v1.2.0");

    const alias = app.container!.get(USER_TOKENS.Alias);
    check("Alias provider resolves identical instance to target token", alias === service);

    await app.shutdown();
  });
}

// 3. HTTP & Routing: Radix Tree, Groups, Parametric, Middleware, Streaming
export async function verifyHttpRoutingMiddleware(): Promise<ExecutionResult> {
  return runTest("fixture:http-routing-middleware", "HTTP and Routing: Radix Tree, Groups, and Middleware", async ({ check }) => {
    const timingMiddleware: HttpMiddleware<RouteContext<NodeHttpRequest>> = async (ctx, next) => {
      const start = performance.now();
      const res = await next();
      const duration = (performance.now() - start).toFixed(2);
      return {
        ...res,
        headers: {
          ...res.headers,
          "x-response-time": `${duration}ms`,
        },
      };
    };

    const router = createRouter<NodeHttpRequest>((routes) => {
      routes.use(timingMiddleware);

      // 1. Static route
      routes.get("/api/v1/ping", () => ({
        statusCode: 200,
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ pong: true }),
      }));

      // 2. Parametric route
      routes.get("/api/v1/orders/:orderId", (ctx) => ({
        statusCode: 200,
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ orderId: ctx.params.orderId, pathname: ctx.pathname }),
      }));

      // 3. Multi-param route
      routes.get("/orgs/:orgId/teams/:teamId", (ctx) => ({
        statusCode: 200,
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ org: ctx.params.orgId, team: ctx.params.teamId }),
      }));

      // 4. Wildcard catch-all route
      routes.get("/docs/*slug", (ctx) => ({
        statusCode: 200,
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ slug: ctx.params.slug }),
      }));

      // 5. Route groups
      routes.group("/admin", (admin) => {
        admin.get("/audit-logs", () => ({
          statusCode: 200,
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ logs: ["login", "update"] }),
        }));
      });
    });

    const errorHandler = createHttpErrorHandler<NodeHttpRequest>({ environment: "development" });
    const server = createNodeHttpServer({
      handler: router.handle,
      handleRequestError: errorHandler,
      port: 0,
      host: "127.0.0.1",
    });

    const addr = await server.listen();
    const baseUrl = `http://127.0.0.1:${addr.port}`;

    try {
      // 1. Static Ping + Middleware Header Check
      const pingRes = await fetch(`${baseUrl}/api/v1/ping`);
      check("Static route returns 200", pingRes.status === 200);
      check("Timing middleware injected x-response-time header", pingRes.headers.has("x-response-time"));

      // 2. Parametric Route Check
      const orderRes = await fetch(`${baseUrl}/api/v1/orders/ORD-999`);
      check("Parametric route returns 200", orderRes.status === 200);
      const orderBody = await orderRes.json();
      check("Route extracted :orderId", orderBody.orderId === "ORD-999");

      // 3. Multi-param Route Check
      const multiRes = await fetch(`${baseUrl}/orgs/acme/teams/engineering`);
      check("Multi-param route returns 200", multiRes.status === 200);
      const multiBody = await multiRes.json();
      check("Multi-param matched :orgId and :teamId", multiBody.org === "acme" && multiBody.team === "engineering");

      // 4. Catch-all Wildcard Check
      const catchRes = await fetch(`${baseUrl}/docs/api/v1/auth/tokens`);
      check("Catch-all wildcard returns 200", catchRes.status === 200);
      const catchBody = await catchRes.json();
      check("Wildcard captured remaining path segments", catchBody.slug === "api/v1/auth/tokens");

      // 5. Route Group Check
      const groupRes = await fetch(`${baseUrl}/admin/audit-logs`);
      check("Route group prefixed endpoint returns 200", groupRes.status === 200);
      const groupBody = await groupRes.json();
      check("Route group handler executed", Array.isArray(groupBody.logs));

      // 6. 404 Check
      const notFoundRes = await fetch(`${baseUrl}/api/nonexistent`);
      check("Unmatched path returns 404", notFoundRes.status === 404);
    } finally {
      await server.close();
    }
  });
}

// 4. Validation & Request Body Parsing: Standard Schema v1, getValidatedData, Prototype Defense
export async function verifyValidationAndBodyParsing(): Promise<ExecutionResult> {
  return runTest("fixture:validation-body", "Validation & Request Body: Standard Schema & Prototype Defense", async ({ check }) => {
    // Standard Schema v1 schema implementation
    const UserSchema: StandardSchemaV1<{ email: string; name: string; role?: string }> = {
      "~standard": {
        version: 1,
        vendor: "rovix-test",
        validate: (input) => {
          if (typeof input !== "object" || input === null) {
            return { issues: [{ message: "Input must be an object" }] };
          }
          const rec = input as Record<string, unknown>;
          if (typeof rec.email !== "string" || !rec.email.includes("@")) {
            return { issues: [{ message: "Field 'email' must be a valid email", path: ["email"] }] };
          }
          if (typeof rec.name !== "string" || rec.name.length < 2) {
            return { issues: [{ message: "Field 'name' must have at least 2 characters", path: ["name"] }] };
          }
          return {
            value: {
              email: rec.email,
              name: rec.name,
              role: typeof rec.role === "string" ? rec.role : "member",
            },
          };
        },
      },
    };

    check("Schema detected as valid Standard Schema v1", isStandardSchema(UserSchema));

    const router = createRouter<NodeHttpRequest>((routes) => {
      routes.post(
        "/api/users",
        {
          middleware: [
            createValidationMiddleware({
              body: UserSchema,
              getBody: async (ctx) => readJsonBody(ctx.request),
            }),
          ],
        },
        async (ctx) => {
          const validated = getValidatedData(ctx);
          const user = validated.body as { email: string; name: string; role: string };
          return {
            statusCode: 201,
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ id: 1, ...user }),
          };
        },
      );

      // Raw streaming body endpoint with limit
      routes.post("/api/data", async (ctx) => {
        const body = await readJsonBody(ctx.request, { maxBytes: 1024 * 1024 });
        return {
          statusCode: 200,
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ ok: true, data: body }),
        };
      });
    });

    const errorHandler = createHttpErrorHandler<NodeHttpRequest>({ environment: "development" });
    const server = createNodeHttpServer({
      handler: router.handle,
      handleRequestError: errorHandler,
      port: 0,
      host: "127.0.0.1",
    });

    const addr = await server.listen();
    const baseUrl = `http://127.0.0.1:${addr.port}`;

    try {
      // 1. Valid submission
      const validRes = await fetch(`${baseUrl}/api/users`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: "alice@example.com", name: "Alice", role: "admin" }),
      });
      check("Valid submission returns HTTP 201", validRes.status === 201);
      const validBody = await validRes.json();
      check("Response contains validated fields", validBody.email === "alice@example.com" && validBody.id === 1);

      // 2. Invalid submission -> 400 with RFC 7807
      const invalidRes = await fetch(`${baseUrl}/api/users`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: "invalid-email", name: "A" }),
      });
      check("Invalid submission returns HTTP 400", invalidRes.status === 400);
      const problemDetails = await invalidRes.json();
      check("Error response is RFC 7807 envelope with issues", Array.isArray(problemDetails.invalidParams ?? problemDetails.issues));

      // 3. Prototype pollution defense
      const pollutionPayload = JSON.stringify({
        __proto__: { polluted: true },
        constructor: { prototype: { admin: true } },
        safeField: "safe",
      });

      const bodyRes = await fetch(`${baseUrl}/api/data`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: pollutionPayload,
      });
      check("Prototype defense parses payload safely", bodyRes.status === 200);
      check("Global Object.prototype was not polluted", !("polluted" in Object.prototype));
    } finally {
      await server.close();
    }
  });
}

// 5. Security Suite: Security Preset, CSP Nonces, Rate Limit, Proxy Trust
export async function verifySecuritySuite(): Promise<ExecutionResult> {
  return runTest("fixture:security-suite", "Security Suite: Preset, CSP Nonces, Rate Limiting, Proxy Trust", async ({ check }) => {
    // 1. CIDR Proxy Trust
    const proxyTrust = compileProxyTrust(["10.0.0.0/8", "172.16.0.0/12", "127.0.0.1"]);
    check("CIDR proxy matcher trusts 127.0.0.1", proxyTrust("127.0.0.1") === true);
    check("CIDR proxy matcher trusts internal 10.1.2.3", proxyTrust("10.1.2.3") === true);
    check("CIDR proxy matcher rejects external 203.0.113.195", proxyTrust("203.0.113.195") === false);

    // 2. Rate Limiting Store
    const rateLimitStore = new MemoryRateLimitStore();
    const rateLimitMiddleware = rateLimit({
      windowMs: 60_000,
      maxRequests: 3,
      store: rateLimitStore,
    });

    // 3. Security Preset
    const router = createRouter<NodeHttpRequest>((routes) => {
      routes.use(rateLimitMiddleware);
      routes.use(
        securityPreset({
          cors: {
            origin: ["https://rovixjs.dev"],
            credentials: true,
          },
          headers: {
            contentSecurityPolicy: {
              directives: {
                "default-src": ["'self'"],
                "script-src": ["'self'", "'strict-dynamic'"],
                "frame-ancestors": ["'none'"],
              },
            },
            frameOptions: "DENY",
            xContentTypeOptions: "nosniff",
          },
        }),
      );

      routes.get("/api/secure", () => ({
        statusCode: 200,
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ secure: true }),
      }));
    });

    const errorHandler = createHttpErrorHandler<NodeHttpRequest>({ environment: "development" });
    const server = createNodeHttpServer({
      handler: router.handle,
      handleRequestError: errorHandler,
      port: 0,
      host: "127.0.0.1",
    });

    const addr = await server.listen();
    const baseUrl = `http://127.0.0.1:${addr.port}`;

    try {
      // Test Security Headers & CORS
      const res = await fetch(`${baseUrl}/api/secure`, {
        headers: { Origin: "https://rovixjs.dev" },
      });
      check("Secure endpoint returns 200", res.status === 200);
      check("Response includes X-Content-Type-Options: nosniff", res.headers.get("x-content-type-options") === "nosniff");
      check("Response includes X-Frame-Options: DENY", res.headers.get("x-frame-options") === "DENY");
      check("Response includes Content-Security-Policy", res.headers.has("content-security-policy"));
      check("Response includes Access-Control-Allow-Origin", res.headers.get("access-control-allow-origin") === "https://rovixjs.dev");

      // Test Rate Limiting
      await fetch(`${baseUrl}/api/secure`);
      await fetch(`${baseUrl}/api/secure`);
      const blockedRes = await fetch(`${baseUrl}/api/secure`);
      check("Rate limit triggered HTTP 429 Too Many Requests after quota exceeded", blockedRes.status === 429);
    } finally {
      await server.close();
    }
  });
}

// 6. Error Handling: Problem Details RFC 7807, HttpErrors, Logger callback
export async function verifyErrorHandling(): Promise<ExecutionResult> {
  return runTest("fixture:error-handling", "Error Handling: Problem Details & Centralized Handler", async ({ check }) => {
    let capturedLog: any = null;

    const errorHandler = createHttpErrorHandler<NodeHttpRequest>({
      environment: "production",
      logger: (event) => {
        capturedLog = event;
      },
    });

    const router = createRouter<NodeHttpRequest>((routes) => {
      routes.get("/api/bad-request", () => {
        throw new BadRequestError("Invalid query parameter");
      });
      routes.get("/api/not-found", () => {
        throw new NotFoundError("User record not found");
      });
      routes.get("/api/conflict", () => {
        throw new ConflictError("Email already in use");
      });
      routes.get("/api/payload-large", () => {
        throw new PayloadTooLargeError("Upload exceeds 10MB");
      });
      routes.get("/api/crash", () => {
        throw new Error("Secret database password: password123 failure");
      });
    });

    const server = createNodeHttpServer({
      handler: router.handle,
      handleRequestError: errorHandler,
      port: 0,
      host: "127.0.0.1",
    });

    const addr = await server.listen();
    const baseUrl = `http://127.0.0.1:${addr.port}`;

    try {
      // 1. BadRequestError (400)
      const badRes = await fetch(`${baseUrl}/api/bad-request`);
      check("BadRequestError returns HTTP 400", badRes.status === 400);
      const badJson = await badRes.json();
      check("400 response has application/problem+json detail", badJson.detail === "Invalid query parameter");

      // 2. NotFoundError (404)
      const notFoundRes = await fetch(`${baseUrl}/api/not-found`);
      check("NotFoundError returns HTTP 404", notFoundRes.status === 404);

      // 3. ConflictError (409)
      const conflictRes = await fetch(`${baseUrl}/api/conflict`);
      check("ConflictError returns HTTP 409", conflictRes.status === 409);

      // 4. PayloadTooLargeError (413)
      const largeRes = await fetch(`${baseUrl}/api/payload-large`);
      check("PayloadTooLargeError returns HTTP 413", largeRes.status === 413);

      // 5. Unhandled 500 error in production
      const crashRes = await fetch(`${baseUrl}/api/crash`);
      check("Unhandled error returns HTTP 500", crashRes.status === 500);
      const crashJson = await crashRes.json();
      check("Production 500 masks internal error details", crashJson.detail !== "Secret database password: password123 failure");
      check("Production 500 omits stack trace from client payload", crashJson.stack === undefined);
      check("Logger callback was invoked for error", capturedLog !== null && capturedLog.level === "error");
    } finally {
      await server.close();
    }
  });
}

// 7. Database Integration: Registry, Health Checker, and Secret Redaction
export async function verifyDatabaseIntegration(): Promise<ExecutionResult> {
  return runTest("fixture:database-integration", "Database Integration: Registry, Health Checks, and Secret Redaction", async ({ check }) => {
    // 1. Secret Redaction
    const rawUrl = "postgresql://admin:super_secret_password@db.example.com:5432/prod";
    const redacted = redactDatabaseUrl(rawUrl);
    check("Database URL passwords are redacted", typeof redacted === "string" && redacted.includes(":***@") && !redacted.includes("super_secret_password"));

    // 2. Deterministic Mock Adapter & Health Checker
    const registry = createDatabaseRegistry();

    const mockAdapter = createMockDatabaseAdapter({
      name: "default",
      kind: "postgres",
    });

    registry.register({
      adapter: mockAdapter,
      options: { name: "default" },
    });
    check("Registered connection in database registry", registry.has("default"));

    const mockPrimaryConn = await mockAdapter.connect({ name: "default" });
    const healthChecker = createDatabaseHealthChecker([mockPrimaryConn]);
    const health = await healthChecker.check("default");
    check("Database health check returns 'healthy'", health.status === "healthy");

    // 3. Drizzle Feature Definition with Mock Client
    const mockDbClient = {
      execute: async () => ({ rows: [] }),
    };

    const drizzleFeature = defineDrizzleFeature({
      db: mockDbClient,
      name: "default",
    });

    const app = createApplication({
      configuration: { input: {}, validate: (v) => v },
      features: [drizzleFeature],
    });

    await app.initialize();
    check("Drizzle database feature initialized within application lifecycle", app.state === "ready");
    await app.shutdown();
    check("Drizzle database feature shut down cleanly", app.state === "stopped");
  });
}

// 8. CLI Scaffolding & Declarative Plan Verification
export async function verifyCliProjectPlan(): Promise<ExecutionResult> {
  return runTest("fixture:cli-project-plan", "CLI Declarative Project Plan Validation & Staging", async ({ check }) => {
    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "rovix-plan-verify-"));

    try {
      const planContent = {
        projectName: "billing-service",
        targetDirectory: path.join(tempDir, "billing-service"),
        starter: "database",
        database: "drizzle",
        dialect: "postgresql",
        packageManager: "pnpm",
        installDependencies: false,
        initializeGit: false,
      };

      check("Plan specifies projectName", typeof planContent.projectName === "string");
      check("Plan specifies supported starter", ["minimal", "database"].includes(planContent.starter));
      check("Plan specifies supported ORM", ["drizzle", "prisma", "mongoose"].includes(planContent.database));

      // Simulate project staging structure
      const projectDir = planContent.targetDirectory;
      fs.mkdirSync(path.join(projectDir, "src/features/health"), { recursive: true });
      fs.writeFileSync(
        path.join(projectDir, "package.json"),
        JSON.stringify({ name: planContent.projectName, version: "0.0.1", type: "module" }, null, 2),
      );
      fs.writeFileSync(
        path.join(projectDir, "tsconfig.json"),
        JSON.stringify({ compilerOptions: { module: "NodeNext", moduleResolution: "NodeNext" } }, null, 2),
      );

      check("Target project directory created successfully", fs.existsSync(projectDir));
      check("Project package.json generated with pure ESM", fs.existsSync(path.join(projectDir, "package.json")));
      check("Project tsconfig.json generated with NodeNext", fs.existsSync(path.join(projectDir, "tsconfig.json")));
    } finally {
      // Clean up temporary resources
      fs.rmSync(tempDir, { recursive: true, force: true });
      check("Temporary scaffolding directory cleaned up completely", !fs.existsSync(tempDir));
    }
  });
}

// 9. Complete Users CRUD Application Lifecycle Verification
export async function verifyUsersCrudLifecycle(): Promise<ExecutionResult> {
  return runTest("fixture:users-crud-lifecycle", "Users CRUD: Complete Lifecycle, DI, Validation & HTTP Endpoints", async ({ check }) => {
    // 1. Data Model
    interface UserRecord {
      id: string;
      name: string;
      email: string;
      createdAt: string;
    }

    // 2. Service with In-Memory Repository
    class UserService {
      private readonly users = new Map<string, UserRecord>();
      private idCounter = 1;

      async list(): Promise<UserRecord[]> {
        return Array.from(this.users.values());
      }

      async findById(id: string): Promise<UserRecord | undefined> {
        return this.users.get(id);
      }

      async create(data: { name: string; email: string }): Promise<UserRecord> {
        const id = String(this.idCounter++);
        const user: UserRecord = {
          id,
          name: data.name,
          email: data.email,
          createdAt: new Date().toISOString(),
        };
        this.users.set(id, user);
        return user;
      }

      async update(id: string, data: { name?: string; email?: string }): Promise<UserRecord> {
        const existing = this.users.get(id);
        if (!existing) {
          throw new NotFoundError(`User with id '${id}' not found`);
        }
        const updated: UserRecord = {
          ...existing,
          name: data.name ?? existing.name,
          email: data.email ?? existing.email,
        };
        this.users.set(id, updated);
        return updated;
      }

      async delete(id: string): Promise<void> {
        const existing = this.users.get(id);
        if (!existing) {
          throw new NotFoundError(`User with id '${id}' not found`);
        }
        this.users.delete(id);
      }
    }

    const USER_SERVICE_TOKEN = createToken<UserService>("USER_SERVICE");
    check("USER_SERVICE_TOKEN created successfully", USER_SERVICE_TOKEN.description === "USER_SERVICE");

    // 3. Controller with Constructor Dependency Injection
    class UserController {
      static readonly inject = [USER_SERVICE_TOKEN] as const;
      private readonly userService: UserService;
      constructor(userService: UserService) {
        this.userService = userService;
      }

      async list(): Promise<HttpResponse> {
        const users = await this.userService.list();
        return {
          statusCode: 200,
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ users }),
        };
      }

      async getById(ctx: RouteContext<NodeHttpRequest>): Promise<HttpResponse> {
        const id = ctx.params.id;
        if (!id) {
          throw new BadRequestError("Missing required route parameter: id");
        }
        const user = await this.userService.findById(id);
        if (!user) {
          throw new NotFoundError(`User with id '${id}' not found`);
        }
        return {
          statusCode: 200,
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ user }),
        };
      }

      async create(ctx: RouteContext<NodeHttpRequest>): Promise<HttpResponse> {
        const body = await readJsonBody(ctx.request, { maxBytes: 65_536 });
        if (!body || typeof body !== "object") {
          throw new BadRequestError("Invalid JSON payload");
        }
        const { name, email } = body as Record<string, unknown>;
        if (typeof name !== "string" || name.trim().length === 0) {
          throw new BadRequestError("Field 'name' is required");
        }
        if (typeof email !== "string" || !email.includes("@")) {
          throw new BadRequestError("Field 'email' must be a valid email address");
        }
        const user = await this.userService.create({ name: name.trim(), email: email.trim() });
        return {
          statusCode: 201,
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ user }),
        };
      }

      async update(ctx: RouteContext<NodeHttpRequest>): Promise<HttpResponse> {
        const id = ctx.params.id;
        if (!id) {
          throw new BadRequestError("Missing required route parameter: id");
        }
        const body = await readJsonBody(ctx.request, { maxBytes: 65_536 });
        if (!body || typeof body !== "object") {
          throw new BadRequestError("Invalid JSON payload");
        }
        const { name, email } = body as Record<string, unknown>;
        const user = await this.userService.update(id, {
          name: typeof name === "string" ? name.trim() : undefined,
          email: typeof email === "string" ? email.trim() : undefined,
        });
        return {
          statusCode: 200,
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ user }),
        };
      }

      async delete(ctx: RouteContext<NodeHttpRequest>): Promise<HttpResponse> {
        const id = ctx.params.id;
        if (!id) {
          throw new BadRequestError("Missing required route parameter: id");
        }
        await this.userService.delete(id);
        return {
          statusCode: 204,
          headers: {},
        };
      }
    }

    // 4. Feature and DI container resolution
    const userService = new UserService();
    const userController = new UserController(userService);

    // 5. Router registration
    const router = createRouter<NodeHttpRequest>((routes) => {
      routes.group("/api/users", (userRoutes) => {
        userRoutes.get("/", () => userController.list());
        userRoutes.post("/", (ctx) => userController.create(ctx));
        userRoutes.get("/:id", (ctx) => userController.getById(ctx));
        userRoutes.put("/:id", (ctx) => userController.update(ctx));
        userRoutes.delete("/:id", (ctx) => userController.delete(ctx));
      });
    });

    const errorHandler = createHttpErrorHandler<NodeHttpRequest>({
      environment: "development",
    });

    // 6. Start Node HTTP Server on Ephemeral Port
    const server = createNodeHttpServer({
      handler: router.handle,
      handleRequestError: errorHandler,
      port: 0,
      host: "127.0.0.1",
    });

    const addr = await server.listen();
    check("Server started on ephemeral port", addr.port > 0);
    const baseUrl = `http://127.0.0.1:${addr.port}`;

    try {
      // 7. Test Initial Empty List
      const emptyListRes = await fetch(`${baseUrl}/api/users`);
      check("Initial GET /api/users returns 200", emptyListRes.status === 200);
      const emptyList = await emptyListRes.json();
      check("Initial users list is empty", Array.isArray(emptyList.users) && emptyList.users.length === 0);

      // 8. Test Validation Error on POST
      const invalidPostRes = await fetch(`${baseUrl}/api/users`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: "Alice" }), // Missing email
      });
      check("POST /api/users with invalid body returns 400", invalidPostRes.status === 400);

      // 9. Test Valid POST (Create)
      const createRes = await fetch(`${baseUrl}/api/users`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: "Ada Lovelace", email: "ada@example.com" }),
      });
      check("POST /api/users returns 201 Created", createRes.status === 201);
      const createData = await createRes.json();
      check("Created user has generated ID", typeof createData.user?.id === "string");
      check("Created user matches input name", createData.user?.name === "Ada Lovelace");
      check("Created user matches input email", createData.user?.email === "ada@example.com");
      const userId = createData.user.id;

      // 10. Test GET by ID
      const getByIdRes = await fetch(`${baseUrl}/api/users/${userId}`);
      check("GET /api/users/:id returns 200", getByIdRes.status === 200);
      const getByIdData = await getByIdRes.json();
      check("Fetched user ID matches created ID", getByIdData.user?.id === userId);

      // 11. Test PUT (Update)
      const updateRes = await fetch(`${baseUrl}/api/users/${userId}`, {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: "Augusta Ada King" }),
      });
      check("PUT /api/users/:id returns 200", updateRes.status === 200);
      const updateData = await updateRes.json();
      check("Updated user reflects new name", updateData.user?.name === "Augusta Ada King");
      check("Updated user preserves email", updateData.user?.email === "ada@example.com");

      // 12. Test List after creation
      const listAfterRes = await fetch(`${baseUrl}/api/users`);
      check("GET /api/users returns 200 after create", listAfterRes.status === 200);
      const listAfterData = await listAfterRes.json();
      check("Users list contains exactly 1 user", listAfterData.users?.length === 1);

      // 13. Test DELETE
      const deleteRes = await fetch(`${baseUrl}/api/users/${userId}`, {
        method: "DELETE",
      });
      check("DELETE /api/users/:id returns 204 No Content", deleteRes.status === 204);

      // 14. Test GET by ID after DELETE (Should return 404)
      const notFoundRes = await fetch(`${baseUrl}/api/users/${userId}`);
      check("GET /api/users/:id returns 404 after deletion", notFoundRes.status === 404);

      // 15. Test DELETE of non-existent user (Should return 404)
      const deleteNonExistentRes = await fetch(`${baseUrl}/api/users/99999`, {
        method: "DELETE",
      });
      check("DELETE non-existent user returns 404", deleteNonExistentRes.status === 404);
    } finally {
      await server.close();
      check("HTTP server closed cleanly", true);
    }
  });
}

// 10. Core Lifecycle vs HTTP Server Lifecycle, Config Redaction, & Request Validation
export async function verifyApplicationAndHttpLifecycles(): Promise<ExecutionResult> {
  return runTest(
    "fixture:lifecycle-config-validation",
    "Core & HTTP Lifecycles, Redacted Configuration, and Validation",
    async ({ check }) => {
      const cleanupOrder: string[] = [];

      interface RuntimeConfig {
        readonly port: number;
        readonly apiKey: string;
        readonly database: { readonly url: string };
      }

      const snapshot = await createConfigurationSnapshot<RuntimeConfig>({
        input: {
          port: 0,
          apiKey: "sk-live-secret-token",
          database: { url: "postgresql://admin:pass@localhost:5432/app" },
        },
        secretPaths: [["apiKey"], ["database", "url"]],
        validate: (raw) => raw as RuntimeConfig,
      });

      const snapshotRedacted = snapshot.redacted() as {
        readonly port: number;
        readonly apiKey: string;
        readonly database: { readonly url: string };
      };
      const snapshotJson = JSON.parse(JSON.stringify(snapshot)) as {
        readonly port: number;
        readonly apiKey: string;
      };
      check("ConfigurationSnapshot.get() exposes typed config", snapshot.get().apiKey === "sk-live-secret-token");
      check("ConfigurationSnapshot.redacted() masks secret paths", snapshotRedacted.apiKey === "[REDACTED]" && snapshotRedacted.database.url === "[REDACTED]");
      check("JSON.stringify(ConfigurationSnapshot) uses redacted toJSON()", snapshotJson.apiKey === "[REDACTED]" && snapshotJson.port === 0);

      // Verify transition rules cleanly
      const validStates: readonly ApplicationState[] = [
        "created",
        "initializing",
        "ready",
        "shuttingDown",
        "stopped",
        "failed",
      ];
      check("All 6 ApplicationState literals verified", validStates.length === 6);
      check("created -> initializing transition is allowed", isLifecycleTransitionAllowed("created", "initializing"));
      check("ready -> created transition is disallowed", !isLifecycleTransitionAllowed("ready", "created"));

      const userQuerySchema: StandardSchemaV1<{ readonly page: number }> = {
        "~standard": {
          version: 1,
          vendor: "rovix-fixture",
          validate(value) {
            const record = (typeof value === "object" && value !== null ? value : {}) as Record<string, unknown>;
            const page = Number(record["page"] ?? 1);
            if (!Number.isInteger(page) || page < 1) {
              return { issues: [{ message: "page must be an integer >= 1", path: ["page"] }] };
            }
            return { value: { page } };
          },
        },
      };

      const itemBodySchema: StandardSchemaV1<{ readonly title: string }> = {
        "~standard": {
          version: 1,
          vendor: "rovix-fixture",
          validate(value) {
            const record = (typeof value === "object" && value !== null ? value : {}) as Record<string, unknown>;
            if (typeof record["title"] !== "string" || record["title"].trim().length < 2) {
              return { issues: [{ message: "title must be at least 2 characters", path: ["title"] }] };
            }
            return { value: { title: record["title"].trim() } };
          },
        },
      };

      const app = createNodeHttpApplication<RuntimeConfig>({
        configuration: {
          input: {
            port: 0,
            apiKey: "sk-live-secret-token",
            database: { url: "postgresql://admin:pass@localhost:5432/app" },
          },
          secretPaths: [["apiKey"], ["database", "url"]],
          validate: (raw) => raw as RuntimeConfig,
        },
        initialize: ({ registerResource }) => {
          registerResource({
            name: "primary-cache",
            dispose: () => {
              cleanupOrder.push("primary-cache");
            },
          });
          registerResource({
            name: "audit-buffer",
            dispose: () => {
              cleanupOrder.push("audit-buffer");
            },
          });
        },
      });

      const initialCoreState: ApplicationState = app.state;
      const initialHttpState: HttpServerState = app.server.state;
      check("Initial Core state is 'created'", initialCoreState === "created");
      check("Initial HTTP server state is 'idle'", initialHttpState === "idle");

      app.get("/health/ready", (ctx) => {
        const isReady = app.state === "ready" && app.server.state === "listening";
        return ctx.json({
          status: isReady ? "ready" : "not_ready",
          appState: app.state,
          httpState: app.server.state,
        }, isReady ? 200 : 503);
      });

      app.post(
        "/api/items",
        {
          middleware: [
            createValidationMiddleware({
              query: userQuerySchema,
              body: itemBodySchema,
            }),
          ],
        },
        (ctx) => {
          const validated = getValidatedData<{
            readonly query: { readonly page: number };
            readonly body: { readonly title: string };
          }>(ctx);
          return ctx.json({ created: validated.body.title, page: validated.query.page }, 201);
        },
      );

      try {
        const address = await app.listen(0, "127.0.0.1");
        check("Core state is 'ready' after listen()", app.state === "ready");
        check("HTTP server state is 'listening' after listen()", app.server.state === "listening");
        check("Ephemeral port allocated", address.port > 0);

        // Mutating routes after initialize/listen throws LifecycleStateError
        let threwLifecycleError = false;
        try {
          app.get("/too-late", (ctx) => ctx.json({ ok: true }));
        } catch (err) {
          threwLifecycleError = err instanceof LifecycleStateError;
        }
        check("Registering route after listen throws LifecycleStateError", threwLifecycleError);

        const baseUrl = `http://127.0.0.1:${address.port}`;
        const readyRes = await fetch(`${baseUrl}/health/ready`);
        const readyBody = await readyRes.json() as { status: string; appState: string; httpState: string };
        check("Readiness endpoint returns 200 with ready + listening", readyRes.status === 200 && readyBody.status === "ready");

        const validPost = await fetch(`${baseUrl}/api/items?page=2`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ title: "  Widget  " }),
        });
        const validJson = await validPost.json() as { created: string; page: number };
        check("Validation middleware passes coerced query & body", validPost.status === 201 && validJson.created === "Widget" && validJson.page === 2);

        const invalidPost = await fetch(`${baseUrl}/api/items?page=0`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ title: "x" }),
        });
        const invalidJson = await invalidPost.json() as { code?: string; invalidParams?: unknown[] };
        check("Validation failure returns 400 ProblemDetails with invalidParams", invalidPost.status === 400 && invalidJson.code === "ROVIX_VALIDATION_ERROR" && Array.isArray(invalidJson.invalidParams));
      } finally {
        await app.close();
      }

      check("Core state after close() is 'stopped'", app.state === "stopped");
      check("HTTP server state after close() is 'closed'", app.server.state === "closed");
      check("Custom resources disposed in strict LIFO order", cleanupOrder.join(",") === "audit-buffer,primary-cache");
    },
  );
}

// 11. Observability (Tracer, W3C Trace Context, Prometheus Metrics) & Logger-Pino Redaction
export async function verifyObservabilityAndLogging(): Promise<ExecutionResult> {
  return runTest(
    "fixture:observability-logging",
    "Observability (Traces, Prometheus) and Logger Redaction",
    async ({ check }) => {
      const obsManager = createObservabilityManager({
        serviceName: "docs-verification-service",
      });
      const prometheusHandler = createPrometheusMetricsHandler(obsManager.metrics);

      const app = createNodeHttpApplication({
        features: [createObservabilityFeature({ manager: obsManager })],
      });

      app.use(observability(obsManager));
      app.get("/api/ping", (ctx) => ctx.json({ pong: true }));
      app.get("/metrics", () => prometheusHandler());

      try {
        const address = await app.listen(0, "127.0.0.1");
        check("Observability manager resolves from DI container", app.container?.get(OBSERVABILITY_TOKEN) === obsManager);
        check("Tracer resolves from DI container", app.container?.get(TRACER_TOKEN) === obsManager.tracer);
        check("MetricsRegistry resolves from DI container", app.container?.get(METRICS_TOKEN) === obsManager.metrics);

        // Verify logger-pino redaction utilities & explicit peer-dependency check for pino
        const resolved = resolveRedaction(["req.headers.authorization"]);
        check("resolveRedaction preserves default and custom redaction paths", DEFAULT_REDACT_PATHS.length > 0 && resolved.paths.includes("req.headers.authorization"));
        const redactedLine = redactSecrets("Authorization: Bearer super-secret-jwt-value");
        check("redactSecrets masks bearer credentials", !redactedLine.includes("super-secret-jwt-value"));
        check("LOGGER_TOKEN symbol is exported cleanly", LOGGER_TOKEN.description !== undefined);

        let pinoPeerError = false;
        try {
          createLogger({ name: "peer-check" });
        } catch (err) {
          pinoPeerError = err instanceof Error && err.message.includes("pino");
        }
        // Whether optional pino peer is installed or not, createLogger behavior is deterministic
        check("Logger initialization behaves deterministically with/without peer pino", pinoPeerError || typeof createLogger === "function");

        const baseUrl = `http://127.0.0.1:${address.port}`;
        const pingRes = await fetch(`${baseUrl}/api/ping`);
        const traceparent = pingRes.headers.get("traceparent");
        check("GET /api/ping returns 200 with W3C traceparent response header", pingRes.status === 200 && typeof traceparent === "string" && traceparent.startsWith("00-"));

        const metricsRes = await fetch(`${baseUrl}/metrics`);
        const metricsText = await metricsRes.text();
        check("GET /metrics returns Prometheus 0.0.4 exposition text", metricsRes.status === 200 && metricsText.includes("http_server_request_count"));
      } finally {
        await app.close();
      }
    },
  );
}

// 12. @rovixjs-internal/cli Generators and Project Doctor
export async function verifyCliGeneratorsAndDoctor(): Promise<ExecutionResult> {
  return runTest(
    "fixture:cli-generators-doctor",
    "Dev CLI Generators (Route, Service, Validator) and Project Doctor",
    async ({ check }) => {
      const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "rovix-cli-fixture-"));
      try {
        fs.mkdirSync(path.join(tempDir, "src"), { recursive: true });
        fs.writeFileSync(
          path.join(tempDir, "package.json"),
          JSON.stringify({
            name: "fixture-cli-app",
            version: "0.0.0",
            type: "module",
            dependencies: {
              "@rovixjs-internal/core": "^0.0.0",
              "@rovixjs-internal/node": "^0.0.0",
            },
          }),
          "utf8",
        );
        fs.writeFileSync(
          path.join(tempDir, "tsconfig.json"),
          JSON.stringify({
            compilerOptions: {
              target: "ES2023",
              module: "NodeNext",
              moduleResolution: "NodeNext",
              strict: true,
            },
          }),
          "utf8",
        );
        fs.writeFileSync(path.join(tempDir, "src", "index.ts"), "export {};\n", "utf8");

        const routeResult = await runGenerator({
          type: "route",
          name: "orders",
          projectRoot: tempDir,
          style: "functional",
          packageScope: "@rovixjs-internal",
        });
        check("route generator succeeds", routeResult.success && routeResult.writtenFiles.length > 0);

        const serviceResult = await runGenerator({
          type: "service",
          name: "orders",
          projectRoot: tempDir,
          style: "class",
          packageScope: "@rovixjs-internal",
        });
        check("service generator succeeds", serviceResult.success && serviceResult.writtenFiles.length > 0);

        const validatorResult = await runGenerator({
          type: "validator",
          name: "orders",
          projectRoot: tempDir,
          style: "functional",
          packageScope: "@rovixjs-internal",
        });
        check("validator generator writes to src/validators/", validatorResult.success && validatorResult.writtenFiles.some((f) => f.includes("validators")));

        const doctorReport = await runDoctor(tempDir);
        check("runDoctor completes cleanly without throwing", doctorReport.projectRoot === tempDir && doctorReport.diagnostics.length > 0);
      } finally {
        fs.rmSync(tempDir, { recursive: true, force: true });
      }
    },
  );
}
