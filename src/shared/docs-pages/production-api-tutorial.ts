// AUTO-GENERATED from docs/tutorials/PRODUCTION_API_TUTORIAL.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "production-api-tutorial",
  "title": "Production-Ready REST API",
  "section": "Tutorials",
  "description": "Advanced capstone combining redacted configuration, Pino logging, OpenTelemetry tracing, Prometheus /metrics, securityPreset, and database probes.",
  "keywords": [
    "production api",
    "advanced",
    "observability",
    "metrics",
    "security",
    "health ready"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "prerequisites-&-how-to-run",
      "text": "Prerequisites & How to Run",
      "level": 2
    },
    {
      "id": "complete-runnable-application-srcproduction-serverts",
      "text": "Complete Runnable Application (`src/production-server.ts`)",
      "level": 2
    },
    {
      "id": "production-hardening-checklist",
      "text": "Production Hardening Checklist",
      "level": 2
    },
    {
      "id": "next-steps",
      "text": "Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "Prerequisites & How to Run",
      "text": "`@rovixjs-internal/logger-pino` delegates log formatting to the optional peer dependency `pino` at runtime (`create-rovixjs --starter minimal` does not install `pino` automatically). Install `pino` in your project before running this tutorial:",
      "code": {
        "id": "production-api-tutorial-code-1",
        "language": "bash",
        "content": "pnpm add pino\n# or: npm install pino",
        "executable": false,
        "verificationType": "none",
        "skipReason": "shell-workflow",
        "verificationNotes": "Shell/curl/container workflow reference command"
      }
    },
    {
      "text": "Also note that `configuration` (`ConfigurationDefinition<T>`) validates application settings cleanly via `createConfigurationSnapshot`, while HTTP server binding configuration belongs under `createNodeHttpApplication({ http: { host, port, handleRequestError } })`. Passing `http: { port: snapshot.get().port }` (`0` below) binds an ephemeral OS port automatically without colliding with another server on default port `3000`."
    },
    {
      "text": "Compile and execute from your scaffolded project root (where `tsconfig.json` uses `\"rootDir\": \"./\"` and emits into `dist/src/`):",
      "code": {
        "id": "production-api-tutorial-code-2",
        "language": "bash",
        "content": "npx tsc --noEmit && npx tsc && node dist/src/production-server.js",
        "executable": false,
        "verificationType": "none",
        "skipReason": "shell-workflow",
        "verificationNotes": "Shell/curl/container workflow reference command"
      }
    },
    {
      "title": "Complete Runnable Application (`src/production-server.ts`)",
      "text": "**File:** `src/production-server.ts`",
      "code": {
        "id": "production-api-tutorial-code-3",
        "language": "typescript",
        "filename": "src/production-server.ts",
        "content": "import assert from \"node:assert/strict\";\nimport { IncomingMessage } from \"node:http\";\nimport { Socket } from \"node:net\";\nimport { Readable } from \"node:stream\";\nimport { createConfigurationSnapshot, type ConfigurationDefinition } from \"@rovixjs-internal/core\";\nimport {\n  createDatabaseHealthChecker,\n  createDatabaseRegistry,\n  createMockDatabaseAdapter,\n  getDatabaseConnectionToken,\n  type DatabaseConnection,\n} from \"@rovixjs-internal/database\";\nimport { createHttpErrorHandler, type HttpRequest } from \"@rovixjs-internal/http\";\nimport { createLogger, createLoggingFeature, requestLogger } from \"@rovixjs-internal/logger-pino\";\nimport { createNodeHttpApplication, type NodeHttpRequest } from \"@rovixjs-internal/node\";\nimport {\n  InMemorySpanExporter,\n  createObservabilityManager,\n  createPrometheusMetricsHandler,\n  getActiveSpan,\n  observability,\n} from \"@rovixjs-internal/observability\";\nimport { MemoryRateLimitStore, requestTimeout, securityPreset } from \"@rovixjs-internal/security\";\n\n// 1) Validated configuration with explicit secretPaths redaction\ninterface ProdConfig {\n  readonly port: number;\n  readonly apiSecret: string;\n}\n\nconst configDef: ConfigurationDefinition<ProdConfig> = {\n  input: { port: 0, apiSecret: \"prod-secret-token\" },\n  secretPaths: [[\"apiSecret\"]],\n  validate(raw: unknown): ProdConfig {\n    const obj = raw as Record<string, unknown>;\n    return {\n      port: typeof obj[\"port\"] === \"number\" ? obj[\"port\"] : 3000,\n      apiSecret: String(obj[\"apiSecret\"] ?? \"\"),\n    };\n  },\n};\n\nconst snapshot = await createConfigurationSnapshot(configDef);\nassert.equal((snapshot.redacted() as Record<string, unknown>)[\"apiSecret\"], \"[REDACTED]\");\n\n// 2) Structured Logger + Observability Manager + Rate Limit Store\nconst logChunks: string[] = [];\nconst logger = createLogger({\n  name: \"checkout-service\",\n  level: \"info\",\n  redact: [\"headers.authorization\", \"password\"],\n  destination: {\n    write(chunk: string) {\n      logChunks.push(chunk);\n    },\n  },\n});\n\nconst spanExporter = new InMemorySpanExporter();\nconst obsManager = createObservabilityManager({\n  serviceName: \"checkout-service\",\n  spanExporters: [spanExporter],\n});\nconst requestCounter = obsManager.metrics.createCounter(\"api_requests_total\");\nconst rateLimitStore = new MemoryRateLimitStore();\n\n// 3) Database Registry (mockable in tests; PostgreSQL/Prisma/Mongoose in production)\nconst dbFeature = createDatabaseRegistry()\n  .register({\n    adapter: createMockDatabaseAdapter({ name: \"primary\" }),\n    name: \"primary\",\n    options: {},\n  })\n  .toFeature({ global: true });\n\n// 4) Application Factory\n// `configuration` holds app config; TCP binding configuration lives under `http`.\nconst app = createNodeHttpApplication<ProdConfig>({\n  configuration: configDef,\n  shutdownTimeoutMs: 5_000,\n  features: [createLoggingFeature({ logger }), dbFeature],\n  http: {\n    port: snapshot.get().port,\n    handleRequestError: createHttpErrorHandler({\n      environment: \"production\",\n      logger: (evt) => logger.error({ err: evt.error, cid: evt.correlationId }, evt.message),\n    }),\n  },\n  logger: logger.asCoreLogger(),\n  observability: observability<{ readonly request: HttpRequest }>(obsManager),\n  initialize(ctx) {\n    ctx.registerResource({\n      name: \"security-rate-limit-store\",\n      dispose: () => {\n        rateLimitStore.dispose();\n      },\n    });\n  },\n});\n\n// 5) Security & Observability Pipeline\napp.use(requestTimeout(10_000));\napp.use(\n  securityPreset({\n    headers: {\n      contentSecurityPolicy: { directives: { \"default-src\": [\"'self'\"] } },\n      strictTransportSecurity: { maxAge: 31_536_000, includeSubDomains: true },\n    },\n    cors: { origin: [\"https://app.example.com\"], credentials: true },\n    rateLimit: { maxRequests: 50, windowMs: 60_000, store: rateLimitStore },\n  }),\n);\napp.use(requestLogger({ logger }));\n\n// 6) Probes, Telemetry & Domain Routes\napp.get(\"/health/live\", (ctx) => ctx.json({ status: \"ok\" }));\n\napp.get(\"/health/ready\", async (ctx) => {\n  const conn = app.container!.get(getDatabaseConnectionToken(\"primary\")) as DatabaseConnection;\n  const checker = createDatabaseHealthChecker([conn]);\n  const aggregate = await checker.checkAll();\n  return ctx.json(aggregate, aggregate.status === \"healthy\" ? 200 : 503);\n});\n\napp.get(\"/metrics\", createPrometheusMetricsHandler(obsManager.metrics));\n\napp.get(\"/api/status\", (ctx) => {\n  requestCounter.add(1, { route: \"/api/status\" });\n  const span = getActiveSpan(ctx);\n  return ctx.json({\n    service: \"checkout-service\",\n    traceId: span?.spanContext.traceId ?? null,\n    state: app.state,\n  });\n});\n\nfunction prodMockReq(method: string, url: string, headers: Record<string, string> = {}): NodeHttpRequest {\n  return {\n    body: Readable.from([]),\n    headers,\n    method,\n    raw: new IncomingMessage(new Socket()),\n    signal: new AbortController().signal,\n    url,\n  };\n}\n\n// 7) Verify End-to-End Lifecycle, Security Headers, Tracing & Shutdown\nawait app.initialize();\ntry {\n  const readyRes = await app.handle(prodMockReq(\"GET\", \"/health/ready\"));\n  assert.equal(readyRes.statusCode, 200);\n  assert.equal(readyRes.headers?.[\"x-frame-options\"], \"DENY\");\n  assert.equal(readyRes.headers?.[\"ratelimit-limit\"], \"50\");\n\n  const statusRes = await app.handle(\n    prodMockReq(\"GET\", \"/api/status\", { origin: \"https://app.example.com\" }),\n  );\n  assert.equal(statusRes.statusCode, 200);\n  assert.equal(statusRes.headers?.[\"access-control-allow-origin\"], \"https://app.example.com\");\n\n  const metricsRes = await app.handle(prodMockReq(\"GET\", \"/metrics\"));\n  assert.equal(metricsRes.statusCode, 200);\n  assert.ok(String(metricsRes.body).includes(\"api_requests_total\"));\n  console.log(\"Production REST API verified cleanly!\");\n} finally {\n  await app.shutdown();\n  await obsManager.shutdown();\n}",
        "executable": true,
        "verificationType": "execute",
        "requiresExternal": true,
        "verificationNotes": "Executable Markdown tutorial (compiles strictly; runtime requires optional peer or external service)"
      }
    },
    {
      "title": "Production Hardening Checklist",
      "list": [
        "Replace mock database adapter with `createDrizzleFeature`, `createPrismaFeature`, or `createMongooseFeature`.",
        "Trap `SIGINT` / `SIGTERM` in `src/server.ts` with `await app.close(signal)`.",
        "Keep `shutdownTimeoutMs` strictly below container orchestrator grace windows."
      ],
      "listOrdered": true
    },
    {
      "title": "Next Steps",
      "list": [
        "Deploy cleanly with Docker, Nginx, and Kubernetes probes in [Production Deployment](/docs/deployment).",
        "Explore every exported symbol across all 14 packages in the [API Reference](/docs/api-reference)."
      ]
    }
  ]
};

export default doc;
