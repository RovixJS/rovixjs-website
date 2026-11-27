# Production-Ready Modular REST API Tutorial

**Section:** 14 — Complete Practical Tutorial System (Level 3 — Advanced)
**Estimated Time:** 60 minutes
**Prerequisites:** [Configuration](../core-concepts/CONFIGURATION.md), [Security Suite](../security/SECURITY.md), [Observability & Metrics](../observability/OBSERVABILITY_METRICS.md)

This advanced capstone combines every production building block in RovixJS into a deployable service:
1. Validated immutable configuration (`createConfigurationSnapshot` + `secretPaths` + `.redacted()`)
2. Redacting structured Pino logging (`@rovixjs-internal/logger-pino`)
3. OpenTelemetry-compatible W3C tracing & Prometheus `/metrics` (`@rovixjs-internal/observability`)
4. Hardened HTTP security (`securityPreset` + CSP + rate limit + timeouts + `proxyTrust`)
5. Health probes (`/health/live`, `/health/ready` via `createDatabaseRegistry` + `createDatabaseHealthChecker`)
6. Full end-to-end HTTP assertion verification + graceful teardown

---

## Prerequisites & How to Run

`@rovixjs-internal/logger-pino` delegates log formatting to the optional peer dependency `pino` at runtime (`create-rovixjs --starter minimal` does not install `pino` automatically). Install `pino` in your project before running this tutorial:

```bash
pnpm add pino
# or: npm install pino
```

Also note that `configuration` (`ConfigurationDefinition<T>`) validates application settings cleanly via `createConfigurationSnapshot`, while HTTP server binding configuration belongs under `createNodeHttpApplication({ http: { host, port, handleRequestError } })`. Passing `http: { port: snapshot.get().port }` (`0` below) binds an ephemeral OS port automatically without colliding with another server on default port `3000`.

Compile and execute from your scaffolded project root (where `tsconfig.json` uses `"rootDir": "./"` and emits into `dist/src/`):

```bash
npx tsc --noEmit && npx tsc && node dist/src/production-server.js
```

---

## Complete Runnable Application (`src/production-server.ts`)

**File:** `src/production-server.ts`

```ts
import assert from "node:assert/strict";
import { IncomingMessage } from "node:http";
import { Socket } from "node:net";
import { Readable } from "node:stream";
import { createConfigurationSnapshot, type ConfigurationDefinition } from "@rovixjs-internal/core";
import {
  createDatabaseHealthChecker,
  createDatabaseRegistry,
  createMockDatabaseAdapter,
  getDatabaseConnectionToken,
  type DatabaseConnection,
} from "@rovixjs-internal/database";
import { createHttpErrorHandler, type HttpRequest } from "@rovixjs-internal/http";
import { createLogger, createLoggingFeature, requestLogger } from "@rovixjs-internal/logger-pino";
import { createNodeHttpApplication, type NodeHttpRequest } from "@rovixjs-internal/node";
import {
  InMemorySpanExporter,
  createObservabilityManager,
  createPrometheusMetricsHandler,
  getActiveSpan,
  observability,
} from "@rovixjs-internal/observability";
import { MemoryRateLimitStore, requestTimeout, securityPreset } from "@rovixjs-internal/security";

// 1) Validated configuration with explicit secretPaths redaction
interface ProdConfig {
  readonly port: number;
  readonly apiSecret: string;
}

const configDef: ConfigurationDefinition<ProdConfig> = {
  input: { port: 0, apiSecret: "prod-secret-token" },
  secretPaths: [["apiSecret"]],
  validate(raw: unknown): ProdConfig {
    const obj = raw as Record<string, unknown>;
    return {
      port: typeof obj["port"] === "number" ? obj["port"] : 3000,
      apiSecret: String(obj["apiSecret"] ?? ""),
    };
  },
};

const snapshot = await createConfigurationSnapshot(configDef);
assert.equal((snapshot.redacted() as Record<string, unknown>)["apiSecret"], "[REDACTED]");

// 2) Structured Logger + Observability Manager + Rate Limit Store
const logChunks: string[] = [];
const logger = createLogger({
  name: "checkout-service",
  level: "info",
  redact: ["headers.authorization", "password"],
  destination: {
    write(chunk: string) {
      logChunks.push(chunk);
    },
  },
});

const spanExporter = new InMemorySpanExporter();
const obsManager = createObservabilityManager({
  serviceName: "checkout-service",
  spanExporters: [spanExporter],
});
const requestCounter = obsManager.metrics.createCounter("api_requests_total");
const rateLimitStore = new MemoryRateLimitStore();

// 3) Database Registry (mockable in tests; PostgreSQL/Prisma/Mongoose in production)
const dbFeature = createDatabaseRegistry()
  .register({
    adapter: createMockDatabaseAdapter({ name: "primary" }),
    name: "primary",
    options: {},
  })
  .toFeature({ global: true });

// 4) Application Factory
// `configuration` holds app config; TCP binding configuration lives under `http`.
const app = createNodeHttpApplication<ProdConfig>({
  configuration: configDef,
  shutdownTimeoutMs: 5_000,
  features: [createLoggingFeature({ logger }), dbFeature],
  http: {
    port: snapshot.get().port,
    handleRequestError: createHttpErrorHandler({
      environment: "production",
      logger: (evt) => logger.error({ err: evt.error, cid: evt.correlationId }, evt.message),
    }),
  },
  logger: logger.asCoreLogger(),
  observability: observability<{ readonly request: HttpRequest }>(obsManager),
  initialize(ctx) {
    ctx.registerResource({
      name: "security-rate-limit-store",
      dispose: () => {
        rateLimitStore.dispose();
      },
    });
  },
});

// 5) Security & Observability Pipeline
app.use(requestTimeout(10_000));
app.use(
  securityPreset({
    headers: {
      contentSecurityPolicy: { directives: { "default-src": ["'self'"] } },
      strictTransportSecurity: { maxAge: 31_536_000, includeSubDomains: true },
    },
    cors: { origin: ["https://app.example.com"], credentials: true },
    rateLimit: { maxRequests: 50, windowMs: 60_000, store: rateLimitStore },
  }),
);
app.use(requestLogger({ logger }));

// 6) Probes, Telemetry & Domain Routes
app.get("/health/live", (ctx) => ctx.json({ status: "ok" }));

app.get("/health/ready", async (ctx) => {
  const conn = app.container!.get(getDatabaseConnectionToken("primary")) as DatabaseConnection;
  const checker = createDatabaseHealthChecker([conn]);
  const aggregate = await checker.checkAll();
  return ctx.json(aggregate, aggregate.status === "healthy" ? 200 : 503);
});

app.get("/metrics", createPrometheusMetricsHandler(obsManager.metrics));

app.get("/api/status", (ctx) => {
  requestCounter.add(1, { route: "/api/status" });
  const span = getActiveSpan(ctx);
  return ctx.json({
    service: "checkout-service",
    traceId: span?.spanContext.traceId ?? null,
    state: app.state,
  });
});

function prodMockReq(method: string, url: string, headers: Record<string, string> = {}): NodeHttpRequest {
  return {
    body: Readable.from([]),
    headers,
    method,
    raw: new IncomingMessage(new Socket()),
    signal: new AbortController().signal,
    url,
  };
}

// 7) Verify End-to-End Lifecycle, Security Headers, Tracing & Shutdown
await app.initialize();
try {
  const readyRes = await app.handle(prodMockReq("GET", "/health/ready"));
  assert.equal(readyRes.statusCode, 200);
  assert.equal(readyRes.headers?.["x-frame-options"], "DENY");
  assert.equal(readyRes.headers?.["ratelimit-limit"], "50");

  const statusRes = await app.handle(
    prodMockReq("GET", "/api/status", { origin: "https://app.example.com" }),
  );
  assert.equal(statusRes.statusCode, 200);
  assert.equal(statusRes.headers?.["access-control-allow-origin"], "https://app.example.com");

  const metricsRes = await app.handle(prodMockReq("GET", "/metrics"));
  assert.equal(metricsRes.statusCode, 200);
  assert.ok(String(metricsRes.body).includes("api_requests_total"));
  console.log("Production REST API verified cleanly!");
} finally {
  await app.shutdown();
  await obsManager.shutdown();
}
```

---

## Production Hardening Checklist

1. Replace mock database adapter with `createDrizzleFeature`, `createPrismaFeature`, or `createMongooseFeature`.
2. Trap `SIGINT` / `SIGTERM` in `src/server.ts` with `await app.close(signal)`.
3. Keep `shutdownTimeoutMs` strictly below container orchestrator grace windows.

---

## Next Steps

- Deploy cleanly with Docker, Nginx, and Kubernetes probes in [Production Deployment](../operations/DEPLOYMENT.md).
- Explore every exported symbol across all 14 packages in the [API Reference](../api-reference/API_REFERENCE.md).
