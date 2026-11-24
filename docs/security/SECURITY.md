# RovixJS Defense-in-Depth Security Suite

**Framework:** RovixJS (`@rovixjs/security`, `@rovixjs/http`)  
**Audience:** Backend engineers, DevSecOps, and security architects  
**Prerequisites:** Basic web security concepts (OWASP Top 10, CORS, CSRF, CSP)  
**Verification:** Verified against security runtime fixture (`project:security-csp`, 9/9 assertions) and `tests/security-integration.test.ts` (13 tests)  

---

## 1. Overview — Defense-in-Depth Architecture

Modern backend applications face aggressive, automated attacks targeting data extraction, session hijacking, cross-site scripting (XSS), prototype pollution, and denial of service.

RovixJS implements a multi-layered **Defense-in-Depth Security Suite**:

```
[Client Request]
       │
       ▼
[Layer 1: Network & Proxy Trust] ──> Validates socket IP against CIDR subnets (rejects spoofed headers)
       │
       ▼
[Layer 2: Transport & Limits]    ──> Streaming byte-bounds & Content-Length verification (413)
       │
       ▼
[Layer 3: Rate Limiting]         ──> High-precision sliding window limiter (429)
       │
       ▼
[Layer 4: Browser Defenses]      ──> CSP nonces, HSTS, X-Content-Type-Options, X-Frame-Options
       │
       ▼
[Layer 5: Origin & Session]      ──> CORS preflight validation & Double-Submit Cookie CSRF
       │
       ▼
[Layer 6: Payload Sanitization]  ──> Prototype pollution defense stripping __proto__ and constructor
       │
       ▼
[Application Route Handler]
```

---

## 2. Framework-Level vs. Infrastructure-Level Protection

> [!IMPORTANT]
> **Understanding Security Boundaries:**
> RovixJS provides application-level and framework-level security controls. It is **not** a replacement for dedicated infrastructure-level network security appliances:
> - **In-Memory Rate Limiting**: Throttles individual abusive clients at the Node process level. It does **not** protect against distributed volumetric DDoS attacks (e.g., 100 Gbps SYN floods). Use Cloudflare, AWS Shield, or edge load balancers for DDoS mitigation.
> - **Reverse Proxy Trust**: The framework validates `X-Forwarded-*` headers **only** if the immediate socket connection originates from a trusted CIDR subnet. Never expose Node.js directly to the public internet without configuring proxy trust or putting a hardened reverse proxy (such as Nginx or AWS ALB) in front.

---

## 3. The All-in-One Security Preset (`securityPreset`)

The fastest way to harden an application is using `securityPreset()`. It bundles headers, CSP nonce generation, CORS, CSRF, and rate limiting into a single middleware:

```typescript
import { securityPreset } from "@rovixjs/security";
import { createApplication } from "@rovixjs/node";
import { createRouter } from "@rovixjs/router";

const router = createRouter((r) => {
  // Apply security preset globally across all routes
  r.group(
    {
      prefix: "/",
      middleware: [
        securityPreset({
          cors: {
            origin: ["https://myapp.com", "https://admin.myapp.com"],
            credentials: true,
          },
          csrf: {
            cookieName: "__Host-csrf-token",
          },
          rateLimit: {
            windowMs: 60 * 1000, // 1 minute window
            max: 100,            // max 100 requests per minute
          },
          headers: {
            hsts: true,
            frameOptions: "DENY",
          },
        }),
      ],
    },
    (secureRoutes) => {
      secureRoutes.get("/api/data", async () => ({ status: "secure" }));
    }
  );
});
```

---

## 4. Granular Security Modules

For fine-grained control, configure individual security modules independently:

### 4.1. Cryptographic CSP Nonces (`securityHeaders`)
Content Security Policy (CSP) nonces allow inline scripts or styles to execute only if they carry an unguessable, cryptographically random token generated per-request:

```typescript
import { securityHeaders } from "@rovixjs/security";

r.use(
  securityHeaders({
    csp: {
      useNonce: true, // Generates crypto.randomBytes(16)
      directives: {
        "default-src": ["'self'"],
        "script-src": ["'self'", "'nonce'"], // Nonce placeholder replaced per-request
        "style-src": ["'self'", "'nonce'"],
        "object-src": ["'none'"],
        "frame-ancestors": ["'none'"],
      },
    },
    hsts: {
      maxAge: 31536000,
      includeSubDomains: true,
      preload: true,
    },
    contentTypeOptions: "nosniff",
    frameOptions: "DENY",
    referrerPolicy: "strict-origin-when-cross-origin",
  })
);
```

### 4.2. CORS with Automatic Preflight (`cors`)
Handles Cross-Origin Resource Sharing and automatically answers `OPTIONS` preflight requests with `204 No Content`:

```typescript
import { cors } from "@rovixjs/security";

r.use(
  cors({
    origin: (requestOrigin) => {
      // Dynamic origin checking function or static array
      const allowed = ["https://example.com", "https://api.example.com"];
      return allowed.includes(requestOrigin);
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
    exposedHeaders: ["RateLimit-Limit", "RateLimit-Remaining", "RateLimit-Reset"],
    credentials: true,
    maxAge: 86400, // Cache preflight for 24 hours
  })
);
```

### 4.3. Double-Submit Cookie CSRF Defense (`csrf`)
Protects against Cross-Site Request Forgery using cryptographically constant-time token verification:

```typescript
import { csrf, generateCsrfToken } from "@rovixjs/security";

// 1. Endpoint generating CSRF cookie and token
r.get("/api/csrf-token", async (req) => {
  const token = generateCsrfToken();
  return {
    statusCode: 200,
    headers: {
      "Set-Cookie": `__Host-csrf=${token}; Path=/; Secure; HttpOnly; SameSite=Strict`,
    },
    body: JSON.stringify({ csrfToken: token }),
  };
});

// 2. Protect mutating endpoints (POST, PUT, DELETE, PATCH)
r.post(
  "/api/account/transfer",
  {
    middleware: [
      csrf({
        cookieName: "__Host-csrf",
        headerName: "X-CSRF-Token",
        // Compares cookie token against header using crypto.timingSafeEqual
      }),
    ],
  },
  async () => ({ transferred: true })
);
```

### 4.4. Reverse Proxy Trust & CIDR Matching (`proxyTrust`)
When deployed behind AWS ALB, Cloudflare, or Nginx, the client's real IP address is forwarded in `X-Forwarded-For`. If an attacker directly sends a spoofed `X-Forwarded-For` header to an unprotected server, they can bypass rate limits or IP allowlists.

RovixJS validates the immediate socket IP against trusted CIDR subnets before reading `X-Forwarded-*`:

```typescript
import { createCidrMatcher } from "@rovixjs/security";

// Trusted subnets: Localhost, Docker bridge, Internal AWS VPC
const isTrustedProxy = createCidrMatcher([
  "127.0.0.1/32",     // IPv4 localhost
  "::1/128",          // IPv6 localhost
  "10.0.0.0/16",      // Internal VPC CIDR
  "172.16.0.0/12",    // Docker container network
]);

// Helper resolving verified client IP
function resolveClientIp(req: any): string {
  const socketIp = req.socket.remoteAddress;
  if (isTrustedProxy(socketIp)) {
    const forwarded = req.headers["x-forwarded-for"];
    if (forwarded) return forwarded.split(",")[0].trim();
  }
  return socketIp;
}
```

### 4.5. Sliding-Window Rate Limiting (`rateLimit`)
Implements an in-memory sliding-window log tracking requests per IP:

```typescript
import { rateLimit } from "@rovixjs/security";

r.post(
  "/api/auth/login",
  {
    middleware: [
      rateLimit({
        windowMs: 15 * 60 * 1000, // 15 minute window
        max: 5,                   // Maximum 5 login attempts per window
        keyGenerator: (req) => resolveClientIp(req),
        message: "Too many login attempts. Please try again in 15 minutes.",
      }),
    ],
  },
  async () => ({ success: true })
);
```

When quota is exceeded, RovixJS returns `HTTP 429 Too Many Requests` with standard rate limit headers:
```http
HTTP/1.1 429 Too Many Requests
Content-Type: application/problem+json
RateLimit-Limit: 5
RateLimit-Remaining: 0
RateLimit-Reset: 840
Retry-After: 840
```

---

## 5. Security Checklist for Production

- [ ] Disable decorator reflection in `tsconfig.json` (`experimentalDecorators: false`).
- [ ] Configure `secretPaths` in `src/config/index.ts` so credentials are masked in logs.
- [ ] Deploy behind an HTTPS reverse proxy (Nginx / Cloudflare) with valid TLS certificates.
- [ ] Configure `createCidrMatcher` with your specific VPC/proxy subnets.
- [ ] Set `RateLimit` on authentication, password reset, and payment endpoints.
- [ ] Apply `securityHeaders` enforcing strict CSP and HSTS.
- [ ] Set streaming payload limits on `parseJsonBody` (default 1 MB).

---

## 6. Next Steps

- Explore [Database Core & Registry](../database/DATABASE_INTEGRATION.md) for credential redaction.
- Set up monitoring in [Observability, Tracing & Metrics](../observability/OBSERVABILITY_METRICS.md).
- Follow the [Production Deployment Guide](../operations/DEPLOYMENT.md).
