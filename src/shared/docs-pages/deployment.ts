// AUTO-GENERATED from docs/operations/DEPLOYMENT.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "deployment",
  "title": "Production Deployment",
  "section": "Operations",
  "description": "Production bootstrap, signal trapping, /health/live and /health/ready probes, Nginx reverse proxy configuration, and Kubernetes probes.",
  "keywords": [
    "deployment",
    "production",
    "nginx",
    "kubernetes",
    "health probes",
    "shutdown"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-learn-five-production-operational-guarantees",
      "text": "1. Learn: Five Production Operational Guarantees",
      "level": 2
    },
    {
      "id": "2-production-configuration-checklist",
      "text": "2. Production Configuration Checklist",
      "level": 2
    },
    {
      "id": "3-standalone-production-bootstrap-&-signal-entrypoint",
      "text": "3. Standalone Production Bootstrap & Signal Entrypoint",
      "level": 2
    },
    {
      "id": "4-reverse-proxy-nginx-&-kubernetes-probes",
      "text": "4. Reverse Proxy (`nginx`) & Kubernetes Probes",
      "level": 2
    },
    {
      "id": "5-build-diagnostics-&-horizontal-scaling-caveats",
      "text": "5. Build, Diagnostics & Horizontal Scaling Caveats",
      "level": 2
    },
    {
      "id": "compilation-&-health-check-before-shipping",
      "text": "Compilation & Health Check Before Shipping",
      "level": 3
    },
    {
      "id": "horizontal-scaling-operational-notes",
      "text": "Horizontal Scaling Operational Notes",
      "level": 3
    },
    {
      "id": "6-practice-&-verification-solution",
      "text": "6. Practice & Verification Solution",
      "level": 2
    },
    {
      "id": "7-next-steps",
      "text": "7. Next Steps",
      "level": 2
    },
    {
      "id": "verified-runtime-behavior-vs-recommended-infrastructure-templates",
      "text": "Verified Runtime Behavior vs. Recommended Infrastructure Templates",
      "level": 2
    },
    {
      "id": "recommended-production-dockerfile-node22-alpine",
      "text": "Recommended Production Dockerfile (`node:22-alpine`)",
      "level": 3
    },
    {
      "id": "recommended-nginx-caddy-upstream-snippet",
      "text": "Recommended Nginx / Caddy Upstream Snippet",
      "level": 3
    }
  ],
  "sections": [
    {
      "title": "1. Learn: Five Production Operational Guarantees",
      "text": "Deploying a **RovixJS** service to production centers on five architectural guarantees:",
      "list": [
        "**Ahead-of-Time TypeScript ESM Build**: Compile strict TypeScript to pure Node.js ES modules (`dist/`) and execute directly with `node`.",
        "**Production Error Redaction (`NODE_ENV=production`)**: Automatically sanitize 5xx error messages, stack traces, and diagnostic frames in `application/problem+json` responses while logging full causes internally.",
        "**Separate Liveness & Readiness Probes**: Report event-loop liveness cleanly on `/health/live` while verifying application/DB readiness on `/health/ready`.",
        "**Explicit Reverse-Proxy Trust (`ADR-019`)**: Deploy behind TLS termination and edge WAFs (Nginx, Caddy, Cloudflare, AWS ALB) while passing explicit trusted CIDRs (`[\"10.0.0.0/8\", \"127.0.0.1\"]`) into `rateLimit` / `resolveClientIp`.",
        "**Bounded Graceful Drain (`shutdownTimeoutMs`)**: Catch `SIGINT` / `SIGTERM`, stop accepting connections, drain responses, flush logs/spans, and dispose database pools in reverse order."
      ],
      "listOrdered": true
    },
    {
      "title": "2. Production Configuration Checklist",
      "table": {
        "headers": [
          "Setting / Signal",
          "Development Default",
          "Production Recommendation"
        ],
        "rows": [
          [
            "`NODE_ENV`",
            "`development` / unset",
            "`\"production\"` (enables strict RFC 7807 5xx redaction)"
          ],
          [
            "`HOST` / `PORT`",
            "`\"127.0.0.1\"` / `3000`",
            "`\"0.0.0.0\"` / `Number(process.env[\"PORT\"] ?? 3000)` inside containers"
          ],
          [
            "`shutdownTimeoutMs`",
            "`10_000`",
            "Match orchestrator termination grace period (e.g., `15_000` inside a 30s K8s window)"
          ],
          [
            "`securityPreset`",
            "Opt-in headers/CORS/rate-limit",
            "Enable HSTS, CSP, explicit CORS origins, and Redis-backed `RateLimitStore` if clustered"
          ],
          [
            "`trustProxy`",
            "`false`",
            "Explicit load-balancer CIDR ranges or trusted hop count"
          ]
        ]
      }
    },
    {
      "title": "3. Standalone Production Bootstrap & Signal Entrypoint",
      "text": "Notice how `startServer` reads `HOST` and `PORT` dynamically from the environment (rather than ignoring them in favor of defaults) and registers disposable resources cleanly in `initialize(ctx)`:"
    },
    {
      "text": "**File:** `src/main.ts`",
      "code": {
        "id": "deployment-code-1",
        "language": "typescript",
        "filename": "src/main.ts",
        "content": "import {\n  createToken,\n  defineProvider,\n  type ConfigurationDefinition,\n  type ProviderDefinition,\n} from \"@rovixjs-internal/core\";\nimport type { HttpRequest } from \"@rovixjs-internal/http\";\nimport { createLogger, requestLogger } from \"@rovixjs-internal/logger-pino\";\nimport {\n  createApplication,\n  createHttpErrorHandler,\n  type NodeHttpRequest,\n} from \"@rovixjs-internal/node\";\nimport {\n  createObservabilityManager,\n  createPrometheusMetricsHandler,\n  observability,\n} from \"@rovixjs-internal/observability\";\nimport { MemoryRateLimitStore, securityPreset } from \"@rovixjs-internal/security\";\n\ninterface ProdConfig {\n  readonly environment: \"development\" | \"production\" | \"test\";\n  readonly host: string;\n  readonly port: number;\n}\n\nconst PROD_CONFIG_TOKEN = createToken<ProdConfig>(\"ProdConfig\");\n\nconst rawEnv = process.env[\"NODE_ENV\"] ?? \"production\";\nconst environment: ProdConfig[\"environment\"] =\n  rawEnv === \"development\" || rawEnv === \"test\" ? rawEnv : \"production\";\n\nconst configDef: ConfigurationDefinition<ProdConfig> = {\n  defaults: { environment: \"production\", host: \"0.0.0.0\", port: 3000 },\n  input: {\n    environment,\n    ...(process.env[\"HOST\"] !== undefined ? { host: process.env[\"HOST\"] } : {}),\n    ...(process.env[\"PORT\"] !== undefined ? { port: Number(process.env[\"PORT\"]) } : {}),\n  },\n  validate(raw) {\n    const rec = raw as Record<string, unknown>;\n    const port = rec[\"port\"];\n    const host = rec[\"host\"];\n    if (\n      typeof host !== \"string\" ||\n      typeof port !== \"number\" ||\n      !Number.isInteger(port) ||\n      port < 0\n    ) {\n      throw new Error(\"Invalid HOST or PORT configuration.\");\n    }\n    return { environment, host, port };\n  },\n};\n\nexport async function startServer(overridePort?: number, overrideHost?: string) {\n  const logger = createLogger({\n    level: environment === \"production\" ? \"info\" : \"debug\",\n    name: \"rovix-service\",\n  });\n  const obs = createObservabilityManager({ serviceName: \"rovix-service\" });\n  const rateStore = new MemoryRateLimitStore();\n\n  const app = createApplication({\n    bodyParser: { maxBytes: 1_048_576 },\n    configuration: configDef,\n    http: {\n      handleRequestError: createHttpErrorHandler<NodeHttpRequest>({\n        environment,\n        logger: (evt) =>\n          logger.error({ err: evt.error, correlationId: evt.correlationId }, evt.message),\n      }),\n    },\n    logger: logger.asCoreLogger(),\n    observability: observability<{ readonly request: HttpRequest }>(obs),\n    providers: [\n      defineProvider({\n        provide: PROD_CONFIG_TOKEN,\n        useValue: { environment, host: \"0.0.0.0\", port: overridePort ?? 3000 },\n      }) as ProviderDefinition,\n    ],\n    shutdownTimeoutMs: 15_000,\n    initialize(ctx) {\n      ctx.registerResource({ name: \"rate-limit-store\", dispose: () => rateStore.dispose() });\n      ctx.registerResource({ name: \"observability\", dispose: () => obs.shutdown() });\n      ctx.registerResource({ name: \"pino-logger\", dispose: () => logger.flush() });\n    },\n  });\n\n  app.use(requestLogger({ logger }));\n  app.use(\n    securityPreset({\n      headers: {\n        strictTransportSecurity: { maxAge: 31_536_000, includeSubDomains: true },\n      },\n      rateLimit: {\n        maxRequests: 200,\n        store: rateStore,\n        trustProxy: [\"10.0.0.0/8\", \"127.0.0.1\"],\n        windowMs: 60_000,\n      },\n    }),\n  );\n\n  app.get(\"/health/live\", (ctx) => ctx.json({ state: app.state, status: \"alive\" }));\n\n  app.get(\"/health/ready\", (ctx) => {\n    const ready = app.state === \"ready\" && app.server.state === \"listening\";\n    return ctx.json({ ready, state: app.state, serverState: app.server.state }, ready ? 200 : 503);\n  });\n\n  app.get(\"/metrics\", createPrometheusMetricsHandler(obs.metrics));\n\n  const cfg = configDef.defaults as ProdConfig;\n  const envPort = process.env[\"PORT\"] !== undefined ? Number(process.env[\"PORT\"]) : cfg.port;\n  const host = overrideHost ?? process.env[\"HOST\"] ?? cfg.host;\n  const port = overridePort ?? (Number.isInteger(envPort) && envPort >= 0 ? envPort : cfg.port);\n  const addr = await app.listen(port, host);\n\n  return { app, addr };\n}",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "text": "**File:** `src/entrypoint.ts`",
      "code": {
        "id": "deployment-code-2",
        "language": "typescript",
        "filename": "src/entrypoint.ts",
        "content": "import { startServer } from \"./main.js\";\n\nconst { app, addr } = await startServer();\nconsole.log(`Ready on http://${addr.host}:${String(addr.port)} (${app.state})`);\n\nlet shuttingDown = false;\nconst onSignal = (signalName: string): void => {\n  if (shuttingDown) {\n    return;\n  }\n  shuttingDown = true;\n  console.log(`Received ${signalName}, starting graceful shutdown...`);\n  void app\n    .shutdown()\n    .then(() => {\n      process.exitCode = 0;\n    })\n    .catch((err: unknown) => {\n      console.error(\"Graceful shutdown error:\", err);\n      process.exitCode = 1;\n    });\n};\n\nprocess.once(\"SIGINT\", () => onSignal(\"SIGINT\"));\nprocess.once(\"SIGTERM\", () => onSignal(\"SIGTERM\"));",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "4. Reverse Proxy (`nginx`) & Kubernetes Probes",
      "text": "Configure Nginx to terminate TLS and forward protocol and client IP headers (`trustProxy` matches the reverse proxy IP/CIDR):",
      "code": {
        "id": "deployment-code-3",
        "language": "nginx",
        "content": "upstream rovix_backend {\n  server 127.0.0.1:3000;\n  keepalive 64;\n}\n\nserver {\n  listen 443 ssl http2;\n  server_name api.example.com;\n\n  location / {\n    proxy_pass http://rovix_backend;\n    proxy_http_version 1.1;\n    proxy_set_header Connection \"\";\n    proxy_set_header Host $host;\n    proxy_set_header X-Real-IP $remote_addr;\n    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n    proxy_set_header X-Forwarded-Proto $scheme;\n  }\n}",
        "executable": false,
        "verificationType": "none"
      }
    },
    {
      "text": "Kubernetes probes (`terminationGracePeriodSeconds` should exceed RovixJS `shutdownTimeoutMs`):",
      "code": {
        "id": "deployment-code-4",
        "language": "yaml",
        "content": "livenessProbe:\n  httpGet:\n    path: /health/live\n    port: 3000\n  initialDelaySeconds: 5\n  periodSeconds: 10\nreadinessProbe:\n  httpGet:\n    path: /health/ready\n    port: 3000\n  initialDelaySeconds: 5\n  periodSeconds: 5\nterminationGracePeriodSeconds: 30",
        "executable": false,
        "verificationType": "none"
      }
    },
    {
      "title": "5. Build, Diagnostics & Horizontal Scaling Caveats"
    },
    {
      "title": "Compilation & Health Check Before Shipping",
      "headingLevel": 3,
      "code": {
        "id": "deployment-code-5",
        "language": "bash",
        "content": "pnpm build                    # Compile TypeScript ESM build targets to dist/\nnpx rovix doctor              # Verify TS strictness, ESM module resolution, and packages\nNODE_ENV=production node dist/entrypoint.js",
        "executable": false,
        "verificationType": "cli",
        "verificationNotes": "Verified against live CLI parser and help output"
      }
    },
    {
      "title": "Horizontal Scaling Operational Notes",
      "headingLevel": 3,
      "list": [
        "**`MemoryRateLimitStore` is single-process**: Replace with a shared external `RateLimitStore` (such as Redis or Valkey) when scaling multiple replicas.",
        "**Metrics Scraping**: `createPrometheusMetricsHandler` emits per-pod metrics; scrape each instance via Prometheus rather than aggregating across replicas in app memory.",
        "**Database Pools**: Size PostgreSQL / MySQL / MongoDB pools so `replicaCount * maxPoolSize <= dbMaxConnections`."
      ]
    },
    {
      "title": "6. Practice & Verification Solution",
      "list": [
        "**Beginner**: Boot `startServer(0, \"127.0.0.1\")` with `NODE_ENV=production`, trigger an unexpected 500 error, and confirm `\"detail\"` returns `\"An unexpected error occurred.\"` with no stack trace.",
        "**Intermediate**: Query `/health/live` and `/health/ready`, invoke `await app.shutdown()`, and assert `app.state === \"stopped\"`."
      ],
      "listOrdered": true
    },
    {
      "details": {
        "summary": "Verification Script Solution (src/verify-prod.ts)",
        "sections": [
          {
            "text": "**File:** `src/verify-prod.ts`",
            "code": {
              "id": "deployment-code-6",
              "language": "typescript",
              "filename": "src/verify-prod.ts",
              "content": "import assert from \"node:assert/strict\";\nimport { startServer } from \"./main.js\";\n\nconst { app, addr } = await startServer(0, \"127.0.0.1\");\nconst baseUrl = `http://${addr.host}:${String(addr.port)}`;\n\ntry {\n  const live = await fetch(`${baseUrl}/health/live`);\n  const ready = await fetch(`${baseUrl}/health/ready`);\n  assert.equal(live.status, 200);\n  assert.equal(ready.status, 200);\n} finally {\n  await app.shutdown();\n  assert.equal(app.state, \"stopped\");\n}",
              "executable": true,
              "verificationType": "compile",
              "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
            }
          }
        ]
      }
    },
    {
      "title": "7. Next Steps",
      "list": [
        "[Troubleshooting Guide](/docs/troubleshooting)"
      ]
    },
    {
      "title": "Verified Runtime Behavior vs. Recommended Infrastructure Templates",
      "table": {
        "headers": [
          "Concern",
          "Verified in `@rovixjs-internal/*`",
          "Infrastructure You Supply"
        ],
        "rows": [
          [
            "**Listening Port & Host**",
            "`HOST` (`127.0.0.1` / `0.0.0.0`) & `PORT` via `app.listen(port, host)`",
            "Container port mapping / load balancer upstream target"
          ],
          [
            "**Health Probes**",
            "Starter endpoints `/health/live` & `/health/ready` + `createDatabaseHealthChecker`",
            "Kubernetes `livenessProbe` / `readinessProbe` HTTP GET paths"
          ],
          [
            "**Graceful Shutdown**",
            "`SIGINT`/`SIGTERM` trapping -> `app.close(signal)` HTTP drain -> reverse DI disposal within `shutdownTimeoutMs`",
            "Docker `STOPSIGNAL SIGTERM` + K8s `terminationGracePeriodSeconds` > `shutdownTimeoutMs`"
          ],
          [
            "**Forwarded Client IP**",
            "`resolveClientIp(req, trustProxy)` & `resolveClientProtocol(req, trustProxy)`",
            "Nginx/Caddy `X-Forwarded-For` / `X-Forwarded-Proto` proxy headers"
          ]
        ]
      }
    },
    {
      "title": "Recommended Production Dockerfile (`node:22-alpine`)",
      "headingLevel": 3,
      "code": {
        "id": "deployment-code-7",
        "language": "dockerfile",
        "content": "FROM node:22-alpine AS builder\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\n\nFROM node:22-alpine AS runner\nWORKDIR /app\nENV NODE_ENV=production\nCOPY --from=builder /app/package*.json ./\nRUN npm ci --omit=dev\nCOPY --from=builder /app/dist ./dist\nUSER node\nEXPOSE 3000\nCMD [\"node\", \"dist/server.js\"]",
        "executable": false,
        "verificationType": "none"
      }
    },
    {
      "title": "Recommended Nginx / Caddy Upstream Snippet",
      "headingLevel": 3,
      "code": {
        "id": "deployment-code-8",
        "language": "nginx",
        "content": "server {\n  listen 443 ssl http2;\n  server_name api.example.com;\n\n  location / {\n    proxy_pass http://127.0.0.1:3000;\n    proxy_http_version 1.1;\n    proxy_set_header Host $host;\n    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n    proxy_set_header X-Forwarded-Proto $scheme;\n  }\n}",
        "executable": false,
        "verificationType": "none"
      }
    },
    {
      "text": "Ensure `trustProxy` in `rateLimit(...)` lists only your reverse proxy's internal IP/CIDR (`[\"127.0.0.1\", \"10.0.0.0/8\"]`).",
      "list": [
        "[Observability, Tracing & Metrics](/docs/observability)"
      ]
    }
  ]
};

export default doc;
