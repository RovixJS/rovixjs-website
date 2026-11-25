# Production Deployment

**Framework Packages:** `@rovixjs/node`, `@rovixjs/core`, `@rovixjs/security`, `@rovixjs/observability`  
**Audience:** Platform Engineers, SREs, Backend Developers  
**Level:** Intermediate to Advanced  
**Prerequisites:** [Application Lifecycle](../core-concepts/APPLICATION_LIFECYCLE.md), [Security Suite](../security/SECURITY.md), [Observability, Tracing & Metrics](../observability/OBSERVABILITY_METRICS.md)

---

## 1. Deployment Checklist & Infrastructure Boundaries (`ADR-019`)

RovixJS handles application lifecycle, RFC 7807 error sanitization (`NODE_ENV=production`), security headers, single-process rate limiting, and graceful HTTP/DB draining.

In production, always deploy RovixJS behind an edge reverse proxy / load balancer (Nginx, Caddy, Cloudflare, AWS ALB) responsible for:
- **TLS 1.2/1.3 termination** (`HTTPS`).
- **L3/L4 DDoS scrubbing & edge WAF** (`ADR-019`).
- **Shared distributed rate-limit storage** (Redis/Valkey via `RateLimitStore` if running multiple replicas).

---

## 2. Production Entry Point (`src/server.ts`)

```typescript
import { createNodeHttpApplication } from "@rovixjs/node";
import { securityPreset, requestTimeout } from "@rovixjs/security";
import { observability } from "@rovixjs/observability";

export const app = createNodeHttpApplication({
  bodyParser: { limit: 1_048_576 },
  observability: observability(),
  rollbackTimeoutMs: 5_000,
  shutdownTimeoutMs: 15_000,
  configuration: {
    input: process.env,
    secretPaths: [["authSecret"]] as const,
    validate: (raw) => {
      const env = raw as Record<string, string | undefined>;
      return {
        port: Number(env["PORT"] ?? 3000),
        host: env["HOST"] ?? "0.0.0.0",
        nodeEnv: env["NODE_ENV"] ?? "production",
        authSecret: env["AUTH_SECRET"] ?? "replace-in-prod",
      };
    },
  },
  routes: (r) => {
    r.use(requestTimeout(15_000));
    r.use(
      securityPreset({
        headers: {
          strictTransportSecurity: { maxAge: 31_536_000, includeSubDomains: true },
        },
        rateLimit: {
          windowMs: 60_000,
          maxRequests: 200,
          // Only trust forwarded headers from verified internal proxy CIDRs
          trustProxy: ["127.0.0.1", "10.0.0.0/8", "172.16.0.0/12"],
        },
      }),
    );

    // Liveness probe: event-loop responsive; never blocks on DB queries
    r.get("/health/live", (ctx) => ctx.json({ status: "ok" }));

    // Readiness probe: checks BOTH Core state ("ready") and HTTP server ("listening")
    r.get("/health/ready", (ctx) => {
      const ready = app.state === "ready" && app.server.state === "listening";
      return ctx.json(
        { ready, coreState: app.state, serverState: app.server.state },
        ready ? 200 : 503,
      );
    });
  },
});

const port = Number(process.env["PORT"] ?? 3000);
const host = process.env["HOST"] ?? "0.0.0.0";
await app.listen(port, host);

let shuttingDown = false;
const gracefulShutdown = async (signal: string) => {
  if (shuttingDown) return;
  shuttingDown = true;
  console.log(`Received ${signal}; shutting down gracefully...`);
  try {
    await app.shutdown();
    process.exitCode = 0;
  } catch (err) {
    console.error("Error during graceful shutdown:", err);
    process.exitCode = 1;
  }
};

process.once("SIGINT", () => void gracefulShutdown("SIGINT"));
process.once("SIGTERM", () => void gracefulShutdown("SIGTERM"));
```

---

## 3. Reverse Proxy (`nginx`) & Kubernetes Health Probes

Configure Nginx to forward protocol and client IP cleanly (`trustProxy` matches the Nginx proxy IP/CIDR):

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

## 4. Production Build & Execution Checklist

1. Build TypeScript via `tsc -b` (`npm run build`) with `NODE_ENV=production`.
2. Ensure no unredacted secrets exist in logs (`ConfigurationSnapshot` `secretPaths`, Pino `redact`).
3. Verify `app.shutdown()` executes on `SIGTERM` so active requests drain and DB connection pools close cleanly (`server.state === "closed"`, `app.state === "stopped"`).

---

## 5. Next Steps

- [Troubleshooting Guide](./TROUBLESHOOTING.md)
- [Observability, Tracing & Metrics](../observability/OBSERVABILITY_METRICS.md)
