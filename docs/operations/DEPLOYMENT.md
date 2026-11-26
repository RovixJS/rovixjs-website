# Production Deployment

**Framework Packages:** `@rovixjs-internal/node`, `@rovixjs-internal/core`, `@rovixjs-internal/security`, `@rovixjs-internal/observability`, `@rovixjs-internal/logger-pino`
**Audience:** Platform Engineers, SREs, Backend Developers
**Level:** Intermediate to Advanced
**Prerequisites:** [Application Lifecycle](../core-concepts/APPLICATION_LIFECYCLE.md), [Security Suite](../security/SECURITY.md), [Observability, Tracing & Metrics](../observability/OBSERVABILITY_METRICS.md)

---

## 1. Learn: Five Production Operational Guarantees

Deploying a **RovixJS** service to production centers on five architectural guarantees:

1. **Ahead-of-Time TypeScript ESM Build**: Compile strict TypeScript to pure Node.js ES modules (`dist/`) and execute directly with `node`.
2. **Production Error Redaction (`NODE_ENV=production`)**: Automatically sanitize 5xx error messages, stack traces, and diagnostic frames in `application/problem+json` responses while logging full causes internally.
3. **Separate Liveness & Readiness Probes**: Report event-loop liveness cleanly on `/health/live` while verifying application/DB readiness on `/health/ready`.
4. **Explicit Reverse-Proxy Trust (`ADR-019`)**: Deploy behind TLS termination and edge WAFs (Nginx, Caddy, Cloudflare, AWS ALB) while passing explicit trusted CIDRs (`["10.0.0.0/8", "127.0.0.1"]`) into `rateLimit` / `resolveClientIp`.
5. **Bounded Graceful Drain (`shutdownTimeoutMs`)**: Catch `SIGINT` / `SIGTERM`, stop accepting connections, drain responses, flush logs/spans, and dispose database pools in reverse order.

---

## 2. Production Configuration Checklist

| Setting / Signal | Development Default | Production Recommendation |
| :--- | :--- | :--- |
| `NODE_ENV` | `development` / unset | `"production"` (enables strict RFC 7807 5xx redaction) |
| `HOST` / `PORT` | `"127.0.0.1"` / `3000` | `"0.0.0.0"` / `Number(process.env["PORT"] ?? 3000)` inside containers |
| `shutdownTimeoutMs` | `10_000` | Match orchestrator termination grace period (e.g., `15_000` inside a 30s K8s window) |
| `securityPreset` | Opt-in headers/CORS/rate-limit | Enable HSTS, CSP, explicit CORS origins, and Redis-backed `RateLimitStore` if clustered |
| `trustProxy` | `false` | Explicit load-balancer CIDR ranges or trusted hop count |

---

## 3. Standalone Production Bootstrap & Signal Entrypoint

Notice how `startServer` reads `HOST` and `PORT` dynamically from the environment (rather than ignoring them in favor of defaults) and registers disposable resources cleanly in `initialize(ctx)`:

**File:** `src/main.ts`

```ts
import {
  createToken,
  defineProvider,
  type ConfigurationDefinition,
  type ProviderDefinition,
} from "@rovixjs-internal/core";
import type { HttpRequest } from "@rovixjs-internal/http";
import { createLogger, requestLogger } from "@rovixjs-internal/logger-pino";
import {
  createApplication,
  createHttpErrorHandler,
  type NodeHttpRequest,
} from "@rovixjs-internal/node";
import {
  createObservabilityManager,
  createPrometheusMetricsHandler,
  observability,
} from "@rovixjs-internal/observability";
import { MemoryRateLimitStore, securityPreset } from "@rovixjs-internal/security";

interface ProdConfig {
  readonly environment: "development" | "production" | "test";
  readonly host: string;
  readonly port: number;
}

const PROD_CONFIG_TOKEN = createToken<ProdConfig>("ProdConfig");

const rawEnv = process.env["NODE_ENV"] ?? "production";
const environment: ProdConfig["environment"] =
  rawEnv === "development" || rawEnv === "test" ? rawEnv : "production";

const configDef: ConfigurationDefinition<ProdConfig> = {
  defaults: { environment: "production", host: "0.0.0.0", port: 3000 },
  input: {
    environment,
    ...(process.env["HOST"] !== undefined ? { host: process.env["HOST"] } : {}),
    ...(process.env["PORT"] !== undefined ? { port: Number(process.env["PORT"]) } : {}),
  },
  validate(raw) {
    const rec = raw as Record<string, unknown>;
    const port = rec["port"];
    const host = rec["host"];
    if (
      typeof host !== "string" ||
      typeof port !== "number" ||
      !Number.isInteger(port) ||
      port < 0
    ) {
      throw new Error("Invalid HOST or PORT configuration.");
    }
    return { environment, host, port };
  },
};

export async function startServer(overridePort?: number, overrideHost?: string) {
  const logger = createLogger({
    level: environment === "production" ? "info" : "debug",
    name: "rovix-service",
  });
  const obs = createObservabilityManager({ serviceName: "rovix-service" });
  const rateStore = new MemoryRateLimitStore();

  const app = createApplication({
    bodyParser: { maxBytes: 1_048_576 },
    configuration: configDef,
    http: {
      handleRequestError: createHttpErrorHandler<NodeHttpRequest>({
        environment,
        logger: (evt) =>
          logger.error({ err: evt.error, correlationId: evt.correlationId }, evt.message),
      }),
    },
    logger: logger.asCoreLogger(),
    observability: observability<{ readonly request: HttpRequest }>(obs),
    providers: [
      defineProvider({
        provide: PROD_CONFIG_TOKEN,
        useValue: { environment, host: "0.0.0.0", port: overridePort ?? 3000 },
      }) as ProviderDefinition,
    ],
    shutdownTimeoutMs: 15_000,
    initialize(ctx) {
      ctx.registerResource({ name: "rate-limit-store", dispose: () => rateStore.dispose() });
      ctx.registerResource({ name: "observability", dispose: () => obs.shutdown() });
      ctx.registerResource({ name: "pino-logger", dispose: () => logger.flush() });
    },
  });

  app.use(requestLogger({ logger }));
  app.use(
    securityPreset({
      headers: {
        strictTransportSecurity: { maxAge: 31_536_000, includeSubDomains: true },
      },
      rateLimit: {
        maxRequests: 200,
        store: rateStore,
        trustProxy: ["10.0.0.0/8", "127.0.0.1"],
        windowMs: 60_000,
      },
    }),
  );

  app.get("/health/live", (ctx) => ctx.json({ state: app.state, status: "alive" }));

  app.get("/health/ready", (ctx) => {
    const ready = app.state === "ready" && app.server.state === "listening";
    return ctx.json({ ready, state: app.state, serverState: app.server.state }, ready ? 200 : 503);
  });

  app.get("/metrics", createPrometheusMetricsHandler(obs.metrics));

  const cfg = configDef.defaults as ProdConfig;
  const envPort = process.env["PORT"] !== undefined ? Number(process.env["PORT"]) : cfg.port;
  const host = overrideHost ?? process.env["HOST"] ?? cfg.host;
  const port = overridePort ?? (Number.isInteger(envPort) && envPort >= 0 ? envPort : cfg.port);
  const addr = await app.listen(port, host);

  return { app, addr };
}
```

**File:** `src/entrypoint.ts`

```ts
import { startServer } from "./main.js";

const { app, addr } = await startServer();
console.log(`Ready on http://${addr.host}:${String(addr.port)} (${app.state})`);

let shuttingDown = false;
const onSignal = (signalName: string): void => {
  if (shuttingDown) {
    return;
  }
  shuttingDown = true;
  console.log(`Received ${signalName}, starting graceful shutdown...`);
  void app
    .shutdown()
    .then(() => {
      process.exitCode = 0;
    })
    .catch((err: unknown) => {
      console.error("Graceful shutdown error:", err);
      process.exitCode = 1;
    });
};

process.once("SIGINT", () => onSignal("SIGINT"));
process.once("SIGTERM", () => onSignal("SIGTERM"));
```

---

## 4. Reverse Proxy (`nginx`) & Kubernetes Probes

Configure Nginx to terminate TLS and forward protocol and client IP headers (`trustProxy` matches the reverse proxy IP/CIDR):

```nginx
upstream rovix_backend {
  server 127.0.0.1:3000;
  keepalive 64;
}

server {
  listen 443 ssl http2;
  server_name api.example.com;

  location / {
    proxy_pass http://rovix_backend;
    proxy_http_version 1.1;
    proxy_set_header Connection "";
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

Kubernetes probes (`terminationGracePeriodSeconds` should exceed RovixJS `shutdownTimeoutMs`):

```yaml
livenessProbe:
  httpGet:
    path: /health/live
    port: 3000
  initialDelaySeconds: 5
  periodSeconds: 10
readinessProbe:
  httpGet:
    path: /health/ready
    port: 3000
  initialDelaySeconds: 5
  periodSeconds: 5
terminationGracePeriodSeconds: 30
```

---

## 5. Build, Diagnostics & Horizontal Scaling Caveats

### Compilation & Health Check Before Shipping

```bash
pnpm build                    # Compile TypeScript ESM build targets to dist/
npx rovix doctor              # Verify TS strictness, ESM module resolution, and packages
NODE_ENV=production node dist/entrypoint.js
```

### Horizontal Scaling Operational Notes

- **`MemoryRateLimitStore` is single-process**: Replace with a shared external `RateLimitStore` (such as Redis or Valkey) when scaling multiple replicas.
- **Metrics Scraping**: `createPrometheusMetricsHandler` emits per-pod metrics; scrape each instance via Prometheus rather than aggregating across replicas in app memory.
- **Database Pools**: Size PostgreSQL / MySQL / MongoDB pools so `replicaCount * maxPoolSize <= dbMaxConnections`.

---

## 6. Practice & Verification Solution

1. **Beginner**: Boot `startServer(0, "127.0.0.1")` with `NODE_ENV=production`, trigger an unexpected 500 error, and confirm `"detail"` returns `"An unexpected error occurred."` with no stack trace.
2. **Intermediate**: Query `/health/live` and `/health/ready`, invoke `await app.shutdown()`, and assert `app.state === "stopped"`.

<details>
<summary>Verification Script Solution (<code>src/verify-prod.ts</code>)</summary>

**File:** `src/verify-prod.ts`

```ts
import assert from "node:assert/strict";
import { startServer } from "./main.js";

const { app, addr } = await startServer(0, "127.0.0.1");
const baseUrl = `http://${addr.host}:${String(addr.port)}`;

try {
  const live = await fetch(`${baseUrl}/health/live`);
  const ready = await fetch(`${baseUrl}/health/ready`);
  assert.equal(live.status, 200);
  assert.equal(ready.status, 200);
} finally {
  await app.shutdown();
  assert.equal(app.state, "stopped");
}
```

</details>

---

## 7. Next Steps

- [Troubleshooting Guide](./TROUBLESHOOTING.md)
---

## Verified Runtime Behavior vs. Recommended Infrastructure Templates

| Concern | Verified in `@rovixjs-internal/*` | Infrastructure You Supply |
| --- | --- | --- |
| **Listening Port & Host** | `HOST` (`127.0.0.1` / `0.0.0.0`) & `PORT` via `app.listen(port, host)` | Container port mapping / load balancer upstream target |
| **Health Probes** | Starter endpoints `/health/live` & `/health/ready` + `createDatabaseHealthChecker` | Kubernetes `livenessProbe` / `readinessProbe` HTTP GET paths |
| **Graceful Shutdown** | `SIGINT`/`SIGTERM` trapping -> `app.close(signal)` HTTP drain -> reverse DI disposal within `shutdownTimeoutMs` | Docker `STOPSIGNAL SIGTERM` + K8s `terminationGracePeriodSeconds` > `shutdownTimeoutMs` |
| **Forwarded Client IP** | `resolveClientIp(req, trustProxy)` & `resolveClientProtocol(req, trustProxy)` | Nginx/Caddy `X-Forwarded-For` / `X-Forwarded-Proto` proxy headers |

### Recommended Production Dockerfile (`node:22-alpine`)

```dockerfile
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/package*.json ./
RUN npm ci --omit=dev
COPY --from=builder /app/dist ./dist
USER node
EXPOSE 3000
CMD ["node", "dist/server.js"]
```

### Recommended Nginx / Caddy Upstream Snippet

```nginx
server {
  listen 443 ssl http2;
  server_name api.example.com;

  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

Ensure `trustProxy` in `rateLimit(...)` lists only your reverse proxy's internal IP/CIDR (`["127.0.0.1", "10.0.0.0/8"]`).

- [Observability, Tracing & Metrics](../observability/OBSERVABILITY_METRICS.md)
