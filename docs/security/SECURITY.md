# Security Suite & Defense-in-Depth

**Framework Package:** `@rovixjs/security` (`packages/security/src/*`)  
**Audience:** Backend Developers, Security Reviewers  
**Level:** Intermediate  
**Prerequisites:** [HTTP Server & Dual Radix Routing](../http-routing/HTTP_AND_ROUTING.md)  
**Related Guides:** [Request Body Parsing](../http-routing/REQUEST_BODY_PARSING.md), [Production Deployment](../operations/DEPLOYMENT.md)

---

## 1. What Is This & Where Are the Security Boundaries? (`ADR-019`, `ADR-030`)

`@rovixjs/security` provides dependency-free, application-layer HTTP defenses:

- Defensive response headers (`securityHeaders`, `compileSecurityHeaders`, `defaultSecurityHeaders`).
- Strict CORS origin allowlists (`cors`).
- Double Submit Cookie CSRF protection (`csrf`, `generateCsrfToken`).
- Single-process sliding-window rate limiting + custom store contract (`rateLimit`, `MemoryRateLimitStore`, `RateLimitStore`).
- Right-to-left proxy trust IP/protocol resolution (`compileProxyTrust`, `resolveClientIp`, `resolveClientProtocol`).
- Request processing timeouts & bounded body readers (`requestTimeout`, `readBody`, `readJsonBody`, `readTextBody`, `defaultMaxBodyBytes`).
- Composable preset (`securityPreset`).

> [!IMPORTANT]
> **Application Layer vs Infrastructure Layer (`ADR-019`)**:
> No Node.js framework alone prevents volumetric L3/L4 network DDoS floods, SYN floods, or distributed botnet traffic. `@rovixjs/security` mitigates **application-layer** abuses (oversized request payloads, slow handler stalls, insecure response headers, CORS/CSRF bypasses, prototype pollution, and single-instance burst flooding). Production deployments **must** pair it with edge TLS termination, CDN/WAF filtering, load balancer connection limits, and shared distributed rate-limit stores (such as Redis/Valkey via `RateLimitStore`).

---

## 2. Composing Security Middleware (`securityPreset`)

```typescript
import { createNodeHttpApplication } from "@rovixjs/node";
import {
  securityPreset,
  requestTimeout,
  MemoryRateLimitStore,
} from "@rovixjs/security";

const rateStore = new MemoryRateLimitStore(60_000);

export const app = createNodeHttpApplication({
  routes: (r) => {
    r.use(requestTimeout(10_000)); // Throws 408 RequestTimeoutError (ROVIX_REQUEST_TIMEOUT)
    r.use(
      securityPreset({
        headers: {
          frameOptions: "DENY",
          referrerPolicy: "strict-origin-when-cross-origin",
          contentSecurityPolicy: {
            directives: {
              "default-src": ["'self'"],
              "object-src": ["'none'"],
              "frame-ancestors": ["'none'"],
            },
          },
          strictTransportSecurity: {
            maxAge: 15_552_000,
            includeSubDomains: true,
          },
        },
        cors: {
          origin: ["https://app.example.com"],
          credentials: true,
          methods: ["GET", "POST", "PUT", "DELETE"],
        },
        rateLimit: {
          windowMs: 60_000,
          maxRequests: 100,
          store: rateStore,
          trustProxy: ["127.0.0.1", "10.0.0.0/8"],
        },
      }),
    );

    r.get("/api/ping", (ctx) => ctx.json({ ok: true }));
  },
});
```

---

## 3. Feature Details & Security Invariants

### Security Headers (`securityHeaders`)

By default (`defaultSecurityHeaders`), `securityHeaders()` sets:
- `x-content-type-options: nosniff`
- `x-frame-options: DENY`
- `referrer-policy: no-referrer`
- `cross-origin-opener-policy: same-origin`
- `cross-origin-resource-policy: same-origin`
- `origin-agent-cluster: ?1`
- `x-dns-prefetch-control: off`
- `x-download-options: noopen`
- `x-permitted-cross-domain-policies: none`

`strict-transport-security` and `content-security-policy` (or `content-security-policy-report-only` when `reportOnly: true`) are added whenever their configuration objects are supplied (`packages/security/src/headers.ts`).

### CORS (`cors`)

- **Credentials invariant**: Setting `{ credentials: true, origin: "*" }` throws a `TypeError` immediately at startup (`CORS misconfiguration: Wildcard origin ('*') cannot be used when credentials are true`).
- Supports `boolean`, `string`, `string[]`, `RegExp`, or async/sync predicate `(origin: string) => boolean | Promise<boolean>`.
- Preflight `OPTIONS` requests carrying `access-control-request-method` receive `204 No Content` immediately without running downstream handlers.
- Appends `Vary: Origin` whenever the response `access-control-allow-origin` is not `*`.

### CSRF (`csrf`)

Intended for **ambient cookie-authenticated browser requests** (not needed for stateless `Authorization: Bearer` APIs):
- Sets/reads cookie (default `"rvx-csrf"`, `Path=/`, `SameSite=lax`, `Secure` unless `secure: false`).
- Ignores `GET`, `HEAD`, `OPTIONS` by default (`ignoredMethods`).
- Compares submitted token (`options.getToken(context)` or `x-csrf-token` / `x-xsrf-token`) against the cookie via `crypto.timingSafeEqual`. Throws `ForbiddenError` (`ROVIX_CSRF_MISSING` / `ROVIX_CSRF_INVALID`).

### Proxy Trust (`compileProxyTrust`, `resolveClientIp`, `resolveClientProtocol`)

By default, `trustProxy` is `false` so spoofable `x-forwarded-for` / `x-forwarded-proto` headers are **ignored**. When behind trusted load balancers:
- Pass CIDR/IP allowlists (`["127.0.0.1", "10.0.0.0/8"]`), numeric hop count, boolean, or predicate `(ip) => boolean`.
- `resolveClientIp` walks `x-forwarded-for` right-to-left, stopping at the first untrusted IP.

### Rate Limiting (`rateLimit` & `MemoryRateLimitStore`)

- Sets standard headers `ratelimit-limit`, `ratelimit-remaining`, `ratelimit-reset` on responses, plus `retry-after` and HTTP `429 TooManyRequestsError` (`ROVIX_RATE_LIMITED`) when exceeded.
- `MemoryRateLimitStore` runs `.unref()` timer sweeps in memory for single-process deployments. For multi-instance horizontal scaling, implement the `RateLimitStore` interface (`increment`, optional `reset`, `dispose`) backed by Redis/Valkey.

---

## 4. Common Mistakes to Avoid

- **Setting `trustProxy: true` on directly internet-exposed Node servers**: Allows clients to spoof `X-Forwarded-For` to bypass `rateLimit`. Always specify trusted reverse-proxy IPs/CIDRs or exact hop counts.
- **Expecting `MemoryRateLimitStore` to synchronize across containers**: Each Node process keeps an isolated `Map`. Use a shared `RateLimitStore` in clustered deployments.
- **Disabling `app.shutdown()` resource cleanup on custom stores**: Call `store.dispose()` in a provider `dispose` hook or shutdown hook so sweep timers don't leak in tests.

---

## 5. Next Steps

- [Logging & Error Handling](../observability/LOGGING_AND_ERRORS.md) — Inspect RFC 7807 error formatting and secret redaction.
- [Authentication & Auth Guards Tutorial](../tutorials/AUTHENTICATION_GUIDE.md) — Build stateless bearer-token and RBAC middleware.
