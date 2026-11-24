# RovixJS Production Deployment Guide

**Target Audience:** DevOps, site reliability engineers (SREs), and backend architects  
**Platforms Covered:** Linux containers (Docker), Kubernetes, Reverse Proxies (Nginx), Process Managers (PM2)  
**Prerequisites:** Docker, container orchestration, Linux systems administration  

---

## 1. Overview — Production Readiness Principles

Deploying RovixJS in production requires adherence to four core operational standards:
1. **Immutable Configuration**: Environment variables must be validated on startup and frozen.
2. **Graceful Connection Draining**: Pod termination signals (`SIGTERM`) must cleanly drain active sockets without dropping in-flight client requests.
3. **Non-Root Execution**: Containerized applications must execute under an unprivileged user (e.g. `node`).
4. **Hardened Ingress**: Reverse proxies must terminate TLS and forward verified client IP addresses via trusted CIDR subnets.

---

## 2. Multi-Stage Dockerfile (`Dockerfile`)

Use a hardened, multi-stage Docker build to keep the production image tiny and free of build-time dependencies:

```dockerfile
# ====================================================================
# Stage 1: Build & Compile
# ====================================================================
FROM node:22-alpine AS builder

WORKDIR /app

# Install pnpm or npm
RUN corepack enable && corepack prepare pnpm@latest --activate

# Copy package manifests first for optimal Docker layer caching
COPY package.json pnpm-lock.yaml* ./
RUN pnpm install --frozen-lockfile

# Copy source code and configuration
COPY tsconfig.json ./
COPY src/ ./src/

# Compile TypeScript to dist/
RUN pnpm run build

# Prune development dependencies
RUN pnpm prune --prod

# ====================================================================
# Stage 2: Hardened Production Runtime
# ====================================================================
FROM node:22-alpine AS runner

WORKDIR /app

# Run as unprivileged non-root user
USER node

# Copy production dependencies and compiled artifacts
COPY --chown=node:node --from=builder /app/node_modules ./node_modules
COPY --chown=node:node --from=builder /app/package.json ./package.json
COPY --chown=node:node --from=builder /app/dist ./dist

# Production environment variables
ENV NODE_ENV=production \
    PORT=3000 \
    HOST=0.0.0.0

# Expose internal application port
EXPOSE 3000

# Start server with source-map support
CMD ["node", "--enable-source-maps", "dist/server.js"]
```

---

## 3. Kubernetes Deployment & Health Probes

In Kubernetes, configure liveness and readiness probes to monitor application availability:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: rovix-api
  labels:
    app: rovix-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: rovix-api
  template:
    metadata:
      labels:
        app: rovix-api
    spec:
      containers:
        - name: api
          image: myregistry.com/rovix-api:v1.0.0
          imagePullPolicy: IfNotPresent
          ports:
            - containerPort: 3000
          env:
            - name: NODE_ENV
              value: "production"
            - name: DATABASE_URL
              valueFrom:
                secretKeyRef:
                  name: api-secrets
                  key: database-url
          resources:
            requests:
              cpu: "250m"
              memory: "256Mi"
            limits:
              cpu: "1000m"
              memory: "512Mi"
          
          # Liveness Probe: Restarts container if event loop hangs
          livenessProbe:
            httpGet:
              path: /health/live
              port: 3000
            initialDelaySeconds: 5
            periodSeconds: 10
            timeoutSeconds: 2
            failureThreshold: 3

          # Readiness Probe: Removes container from load balancer if database drops
          readinessProbe:
            httpGet:
              path: /health/ready
              port: 3000
            initialDelaySeconds: 10
            periodSeconds: 5
            timeoutSeconds: 2
            failureThreshold: 2

          # Allow sufficient time for in-flight requests and database pools to drain
          lifecycle:
            preStop:
              exec:
                command: ["/bin/sleep", "5"]
      terminationGracePeriodSeconds: 30
```

---

## 4. Hardened Reverse Proxy (Nginx Configuration)

Always terminate TLS at your reverse proxy (or cloud load balancer) and forward headers safely:

```nginx
upstream rovix_backend {
    server 127.0.0.1:3000;
    keepalive 32;
}

server {
    listen 443 ssl http2;
    server_name api.example.com;

    ssl_certificate /etc/letsencrypt/live/api.example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/api.example.com/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;

    # Maximum client upload size (aligned with RovixJS multipart limits)
    client_max_body_size 10M;

    location / {
        proxy_pass http://rovix_backend;
        proxy_http_version 1.1;

        # WebSocket & connection upgrade support
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";

        # Standard proxy headers
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        # Timeouts matching RovixJS shutdown deadlines
        proxy_connect_timeout 5s;
        proxy_send_timeout 30s;
        proxy_read_timeout 30s;
    }
}
```

---

## 5. Process Management with PM2 (`ecosystem.config.cjs`)

For bare-metal servers or standalone Virtual Machines, use PM2 in cluster mode to utilize all CPU cores:

```javascript
module.exports = {
  apps: [
    {
      name: "rovix-api",
      script: "dist/server.js",
      instances: "max",       // Spawn one worker process per CPU core
      exec_mode: "cluster",
      autorestart: true,
      max_memory_restart: "500M",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
      },
      // Give worker processes 15 seconds to drain before sending SIGKILL
      kill_timeout: 15000,
      listen_timeout: 8000,
    },
  ],
};
```

Run with PM2:
```bash
pm2 start ecosystem.config.cjs
```

---

## 6. Pre-Production Launch Checklist

1. **Strict TypeScript Compilation**: Run `tsc --noEmit` in CI/CD pipeline to guarantee type soundness.
2. **Zero Decorator Reflection**: Confirm `experimentalDecorators: false` in `tsconfig.json`.
3. **Secret Redaction**: Ensure all database URLs and API keys are indexed under `secretPaths` in `src/config/index.ts`.
4. **Proxy Trust**: Configure `createCidrMatcher` with your internal VPC subnet so client IP detection is accurate.
5. **Database Connection Limits**: Set max database pool size according to total instances (`max_connections / instances`).
6. **Graceful Shutdown**: Intercept `SIGINT` and `SIGTERM` in `server.ts` to execute `await app.shutdown()`.

---

## 7. Next Steps

- Review [Security Suite & Protection](../security/SECURITY.md).
- Learn how to test your services in the [Testing Guide](./TESTING.md).
