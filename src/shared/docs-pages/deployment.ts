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
      "id": "1-deployment-checklist-&-infrastructure-boundaries-adr-019",
      "text": "1. Deployment Checklist & Infrastructure Boundaries (`ADR-019`)",
      "level": 2
    },
    {
      "id": "2-production-entry-point-srcserverts",
      "text": "2. Production Entry Point (`src/server.ts`)",
      "level": 2
    },
    {
      "id": "3-reverse-proxy-nginx-&-kubernetes-health-probes",
      "text": "3. Reverse Proxy (`nginx`) & Kubernetes Health Probes",
      "level": 2
    },
    {
      "id": "4-production-build-&-execution-checklist",
      "text": "4. Production Build & Execution Checklist",
      "level": 2
    },
    {
      "id": "5-next-steps",
      "text": "5. Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. Deployment Checklist & Infrastructure Boundaries (`ADR-019`)",
      "text": "RovixJS handles application lifecycle, RFC 7807 error sanitization (`NODE_ENV=production`), security headers, single-process rate limiting, and graceful HTTP/DB draining."
    },
    {
      "text": "In production, always deploy RovixJS behind an edge reverse proxy / load balancer (Nginx, Caddy, Cloudflare, AWS ALB) responsible for:",
      "list": [
        "**TLS 1.2/1.3 termination** (`HTTPS`).",
        "**L3/L4 DDoS scrubbing & edge WAF** (`ADR-019`).",
        "**Shared distributed rate-limit storage** (Redis/Valkey via `RateLimitStore` if running multiple replicas)."
      ]
    },
    {
      "title": "2. Production Entry Point (`src/server.ts`)",
      "code": {
        "id": "deployment-code-1",
        "language": "typescript",
        "filename": "deployment-1.ts",
        "content": "import { createNodeHttpApplication } from \"@rovixjs/node\";\nimport { securityPreset, requestTimeout } from \"@rovixjs/security\";\nimport { observability } from \"@rovixjs/observability\";\n\nexport const app = createNodeHttpApplication({\n  bodyParser: { limit: 1_048_576 },\n  observability: observability(),\n  rollbackTimeoutMs: 5_000,\n  shutdownTimeoutMs: 15_000,\n  configuration: {\n    input: process.env,\n    secretPaths: [[\"authSecret\"]] as const,\n    validate: (raw) => {\n      const env = raw as Record<string, string | undefined>;\n      return {\n        port: Number(env[\"PORT\"] ?? 3000),\n        host: env[\"HOST\"] ?? \"0.0.0.0\",\n        nodeEnv: env[\"NODE_ENV\"] ?? \"production\",\n        authSecret: env[\"AUTH_SECRET\"] ?? \"replace-in-prod\",\n      };\n    },\n  },\n  routes: (r) => {\n    r.use(requestTimeout(15_000));\n    r.use(\n      securityPreset({\n        headers: {\n          strictTransportSecurity: { maxAge: 31_536_000, includeSubDomains: true },\n        },\n        rateLimit: {\n          windowMs: 60_000,\n          maxRequests: 200,\n          // Only trust forwarded headers from verified internal proxy CIDRs\n          trustProxy: [\"127.0.0.1\", \"10.0.0.0/8\", \"172.16.0.0/12\"],\n        },\n      }),\n    );\n\n    // Liveness probe: event-loop responsive; never blocks on DB queries\n    r.get(\"/health/live\", (ctx) => ctx.json({ status: \"ok\" }));\n\n    // Readiness probe: checks BOTH Core state (\"ready\") and HTTP server (\"listening\")\n    r.get(\"/health/ready\", (ctx) => {\n      const ready = app.state === \"ready\" && app.server.state === \"listening\";\n      return ctx.json(\n        { ready, coreState: app.state, serverState: app.server.state },\n        ready ? 200 : 503,\n      );\n    });\n  },\n});\n\nconst port = Number(process.env[\"PORT\"] ?? 3000);\nconst host = process.env[\"HOST\"] ?? \"0.0.0.0\";\nawait app.listen(port, host);\n\nlet shuttingDown = false;\nconst gracefulShutdown = async (signal: string) => {\n  if (shuttingDown) return;\n  shuttingDown = true;\n  console.log(`Received ${signal}; shutting down gracefully...`);\n  try {\n    await app.shutdown();\n    process.exitCode = 0;\n  } catch (err) {\n    console.error(\"Error during graceful shutdown:\", err);\n    process.exitCode = 1;\n  }\n};\n\nprocess.once(\"SIGINT\", () => void gracefulShutdown(\"SIGINT\"));\nprocess.once(\"SIGTERM\", () => void gracefulShutdown(\"SIGTERM\"));",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "3. Reverse Proxy (`nginx`) & Kubernetes Health Probes",
      "text": "Configure Nginx to forward protocol and client IP cleanly (`trustProxy` matches the Nginx proxy IP/CIDR):",
      "code": {
        "id": "deployment-code-2",
        "language": "nginx",
        "content": "upstream rovix_backend {\n  server 127.0.0.1:3000;\n  keepalive 64;\n}\n\nserver {\n  listen 443 ssl http2;\n  server_name api.example.com;\n\n  location / {\n    proxy_pass http://rovix_backend;\n    proxy_http_version 1.1;\n    proxy_set_header Connection \"\";\n    proxy_set_header Host $host;\n    proxy_set_header X-Real-IP $remote_addr;\n    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n    proxy_set_header X-Forwarded-Proto $scheme;\n  }\n}",
        "executable": false,
        "verificationType": "none"
      }
    },
    {
      "text": "Kubernetes probes (`terminationGracePeriodSeconds` should exceed RovixJS `shutdownTimeoutMs`):",
      "code": {
        "id": "deployment-code-3",
        "language": "yaml",
        "content": "livenessProbe:\n  httpGet:\n    path: /health/live\n    port: 3000\n  initialDelaySeconds: 5\n  periodSeconds: 10\nreadinessProbe:\n  httpGet:\n    path: /health/ready\n    port: 3000\n  initialDelaySeconds: 5\n  periodSeconds: 5\nterminationGracePeriodSeconds: 30",
        "executable": false,
        "verificationType": "none"
      }
    },
    {
      "title": "4. Production Build & Execution Checklist",
      "list": [
        "Build TypeScript via `tsc -b` (`npm run build`) with `NODE_ENV=production`.",
        "Ensure no unredacted secrets exist in logs (`ConfigurationSnapshot` `secretPaths`, Pino `redact`).",
        "Verify `app.shutdown()` executes on `SIGTERM` so active requests drain and DB connection pools close cleanly (`server.state === \"closed\"`, `app.state === \"stopped\"`)."
      ]
    },
    {
      "title": "5. Next Steps",
      "list": [
        "[Troubleshooting Guide](/docs/troubleshooting)",
        "[Observability, Tracing & Metrics](/docs/observability)"
      ]
    }
  ]
};

export default doc;
