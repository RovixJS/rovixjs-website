# Security Suite & Defense-in-Depth

**Framework Package:** `@rovixjs-internal/security` (`packages/security/src/*`)
**Audience:** Backend Developers, Security Reviewers
**Level:** Intermediate
**Prerequisites:** [HTTP & Routing](../http-routing/HTTP_AND_ROUTING.md), [Request Body Parsing](../http-routing/REQUEST_BODY_PARSING.md)
**Related Guides:** [HTTP Contracts & Error Handling](../http-routing/HTTP_AND_ERROR_HANDLING.md), [Production Deployment](../operations/DEPLOYMENT.md), [Authentication Guide](../tutorials/AUTHENTICATION_GUIDE.md)

---

## 1. Learn: Explicit Application Trust Boundaries (`ADR-019`, `ADR-030`)

**RovixJS** (`@rovixjs-internal/security`) embeds zero-dependency defense-in-depth primitives directly at the application layer: security headers, strict CORS rules, timing-safe Double Submit Cookie CSRF protection, CIDR-verified proxy trust, request timeouts, bounded body readers, and sliding-bucket rate limiters.

### Core Security Principles

- **All external input is untrusted**: URLs, queries, `X-Forwarded-For`, cookies, JSON payloads, and upload filenames are treated safely before reaching business logic.
- **Proxies are untrusted by default**: `trustProxy` defaults to `false`. `resolveClientIp` ignores `X-Forwarded-For` unless immediate socket peers match explicit CIDR allowlists or hop counts.
- **Headers unwind cleanly through errors**: `securityHeaders` and `cors` attach headers even when downstream handlers throw `HttpError` (`cause.withHeaders(...)`), ensuring `401`, `403`, `404`, and `429` error responses preserve browser headers.
- **Application limits complement edge WAFs (`ADR-019`)**: In-process rate limiting and payload bounds protect worker memory and event loops, while volumetric network L3/L4 DDoS floods belong at your CDN, WAF, and load balancer edge.

---

## 2. Quick Start

**File:** `src/security-quickstart.ts`

```ts
import { createApplication } from "@rovixjs-internal/node";
import { securityPreset } from "@rovixjs-internal/security";

const app = createApplication();

app.use(
  securityPreset({
    headers: {
      strictTransportSecurity: { maxAge: 31_536_000, includeSubDomains: true },
    },
    cors: {
      origin: ["https://app.example.com"],
      credentials: true,
    },
    rateLimit: {
      maxRequests: 5,
      windowMs: 60_000,
    },
  }),
);

app.get("/public/ping", (ctx) => ctx.json({ ok: true }));

const addr = await app.listen(0, "127.0.0.1");
const res = await fetch(`http://${addr.host}:${String(addr.port)}/public/ping`, {
  headers: { origin: "https://app.example.com" },
});

console.log("Status:", res.status);
console.log("x-frame-options:", res.headers.get("x-frame-options"));
console.log("allow-origin:", res.headers.get("access-control-allow-origin"));
console.log("ratelimit-remaining:", res.headers.get("ratelimit-remaining"));
await app.shutdown();
```

---

## 3. Explore API: Middleware & Security Primitives

### `securityHeaders` & `compileSecurityHeaders`

Precompiles defensive headers once at startup and attaches them on normal responses and error unwinds:

```ts
export function securityHeaders<TContext>(
  options?: SecurityHeadersOptions,
): HttpMiddleware<TContext>;
```

- **Default Headers (`defaultSecurityHeaders`)**: `x-content-type-options: nosniff`, `x-frame-options: DENY`, `referrer-policy: no-referrer`, `cross-origin-opener-policy: same-origin`, `cross-origin-resource-policy: same-origin`, `origin-agent-cluster: ?1`, `x-dns-prefetch-control: off`, `x-download-options: noopen`, `x-permitted-cross-domain-policies: none`.
- **Opt-In Policies**: `strictTransportSecurity` (`StrictTransportSecurityOptions`) and `contentSecurityPolicy` (`ContentSecurityPolicyOptions`, with `reportOnly` support) are added when explicitly configured; pass `false` to suppress individual headers.

### `cors`

Configures strict Cross-Origin Resource Sharing with `204 No Content` preflight responses and `Vary: Origin` preservation:

```ts
export function cors<TContext>(options?: CorsOptions): HttpMiddleware<TContext>;
```

- **Defaults**: `origin: "*"`, `credentials: false`, `methods: ["GET", "HEAD", "PUT", "PATCH", "POST", "DELETE"]`.
- **Safety Invariant**: Combining `credentials: true` with `origin: "*"` throws `TypeError` immediately at startup (`CORS misconfiguration: Wildcard origin ('*') cannot be used when credentials are true`).

### `csrf` & `generateCsrfToken`

Double Submit Cookie CSRF protection using UTF-8 normalized `crypto.timingSafeEqual` (intended for browser cookie sessions rather than stateless bearer APIs):

```ts
export function csrf<TContext>(options?: CsrfOptions): HttpMiddleware<TContext>;
export function generateCsrfToken(): string; // 32 random bytes rendered as hex
```

- **Defaults**: `cookie.name = "rvx-csrf"`, `cookie.path = "/"`, `cookie.sameSite = "lax"`, `cookie.secure = true`, `ignoredMethods = ["GET", "HEAD", "OPTIONS"]`.
- **Behavior**: Safe methods issue the cookie if absent; mutating methods compare the cookie against `x-csrf-token` / `x-xsrf-token` (or `getToken(context)`), throwing `ForbiddenError` (`403`, `ROVIX_CSRF_MISSING` / `ROVIX_CSRF_INVALID`).
- **Local HTTP Dev Note**: Set `cookie: { secure: false }` over local non-TLS `http://127.0.0.1` tests.

### `compileProxyTrust`, `resolveClientIp` & `resolveClientProtocol`

Evaluates `X-Forwarded-For` right-to-left only when the socket peer matches your trust policy (`boolean | number | readonly string[] | ((ip: string) => boolean)`). Normalizes IPv4-mapped IPv6 addresses (`::ffff:10.0.0.1`) and CIDR ranges (`10.0.0.0/8`). _(Note: raw CIDR matcher helpers are internal; validate ranges with `compileProxyTrust`.)_

**File:** `src/proxy-check.ts`

```ts
import { resolveClientIp, resolveClientProtocol } from "@rovixjs-internal/security";
import type { HttpRequest } from "@rovixjs-internal/http";

const proxiedRequest: HttpRequest = {
  body: (async function* () {})(),
  headers: {
    "x-forwarded-for": "198.51.100.24, 10.0.1.5",
    "x-forwarded-proto": "https",
  },
  method: "GET",
  signal: new AbortController().signal,
  url: "/",
};

console.log("Untrusted:", resolveClientIp(proxiedRequest, false));
console.log("1 trusted hop:", resolveClientIp(proxiedRequest, 1));
console.log("Trusted subnet:", resolveClientIp(proxiedRequest, ["10.0.0.0/8", "127.0.0.1"]));
console.log("Proto (subnet):", resolveClientProtocol(proxiedRequest, ["10.0.0.0/8", "127.0.0.1"]));
```

### `rateLimit` & `MemoryRateLimitStore`

Sliding-bucket rate limiter setting `ratelimit-limit`, `ratelimit-remaining`, and `ratelimit-reset`, throwing `TooManyRequestsError` (`429`, `ROVIX_RATE_LIMITED`, `retry-after >= 1`) when `maxRequests` is exceeded:

```ts
export class MemoryRateLimitStore implements RateLimitStore {
  constructor(cleanupIntervalMs?: number); // default: 60_000 (.unref()'d timer)
  increment(key: string, windowMs: number, maxRequests: number): RateLimitResult;
  reset(key: string): void;
  dispose(): void;
}
```

- **Defaults**: `windowMs: 60_000`, `maxRequests: 100`, `trustProxy: false`, `message: "Too many requests, please try again later."`.
- **Scaling Note**: In clustered or multi-container deployments, implement `RateLimitStore` backed by Redis/Valkey instead of per-process memory. Always call `store.dispose()` on shutdown if instantiating `MemoryRateLimitStore` manually.

### `requestTimeout`, Body Helpers & `securityPreset`

- `requestTimeout(timeoutMs)`: Rejects with `RequestTimeoutError` (`408`) if downstream execution exceeds `timeoutMs` (throws `TypeError` for non-positive or non-finite values).
- `readBody`, `readTextBody`, `readJsonBody`, `defaultMaxBodyBytes` (`1_048_576`): Streaming payload limit helpers enforcing `413 Payload Too Large`.
- `securityPreset({ headers, cors, rateLimit })`: Composes `securityHeaders` → optional `cors` → optional `rateLimit`. Layer `csrf` and `requestTimeout` separately (`securityPreset` intentionally does not accept `timeout`).

---

## 4. Practice: Progressive Exercises

### Exercise 1 (Beginner): Reject Unsafe CORS Credentials + Wildcard

- **Objective**: Verify `cors()` fails fast on wildcard credentials and succeeds with an explicit origin allowlist.
- **Suggested File**: `src/exercises/ex1-cors-guard.ts`

### Exercise 2 (Intermediate): Rate-Limit Enforcement & Custom Store Cleanup

- **Objective**: Configure `maxRequests: 2`, trigger HTTP `429` + `retry-after`, and register `store.dispose()` on shutdown.
- **Suggested File**: `src/exercises/ex2-rate-limit.ts`

<details>
<summary>Solutions for Exercises 1 and 2</summary>

**File:** `src/exercises/ex1-cors-guard.ts`

```ts
import { cors } from "@rovixjs-internal/security";

try {
  cors({ origin: "*", credentials: true });
} catch (error) {
  console.log("Misconfiguration rejected:", error instanceof TypeError, (error as Error).message);
}

const safeCors = cors({ origin: ["https://studio.rovixjs.dev"], credentials: true });
console.log("Safe CORS middleware ready:", typeof safeCors === "function");
```

**File:** `src/exercises/ex2-rate-limit.ts`

```ts
import { createApplication } from "@rovixjs-internal/node";
import { MemoryRateLimitStore, rateLimit } from "@rovixjs-internal/security";

const store = new MemoryRateLimitStore(5_000);

const app = createApplication({
  initialize(ctx) {
    ctx.registerResource({
      name: "rate-limit-store",
      dispose() {
        store.dispose();
      },
    });
  },
});

app.use(rateLimit({ maxRequests: 2, windowMs: 10_000, store }));
app.get("/api/data", (ctx) => ctx.json({ ok: true }));

const addr = await app.listen(0, "127.0.0.1");
const baseUrl = `http://${addr.host}:${String(addr.port)}`;

for (const idx of [1, 2, 3]) {
  const res = await fetch(`${baseUrl}/api/data`);
  console.log(`Req #${String(idx)}:`, res.status, "retry-after:", res.headers.get("retry-after"));
}

await app.shutdown();
```

</details>

---

## 5. Build: Hardened Public Gateway API Mini-Project

### Objective

Assemble `requestTimeout`, `securityPreset` (CSP, allowlist CORS, `MemoryRateLimitStore`), CSRF bootstrap (`GET /csrf-token`), and Double Submit Cookie `csrf` protection on `POST /account/profile`.

### Complete Source Code

**File:** `src/server.ts`

```ts
import { createApplication } from "@rovixjs-internal/node";
import {
  MemoryRateLimitStore,
  csrf,
  generateCsrfToken,
  requestTimeout,
  resolveClientIp,
  securityPreset,
} from "@rovixjs-internal/security";

const limitStore = new MemoryRateLimitStore();

const app = createApplication({
  bodyParser: { maxBytes: 16_384 },
  initialize(ctx) {
    ctx.registerResource({
      name: "security-rate-limit-store",
      dispose() {
        limitStore.dispose();
      },
    });
  },
});

app.use(requestTimeout(5_000));
app.use(
  securityPreset({
    headers: {
      contentSecurityPolicy: {
        directives: { "default-src": ["'self'"] },
      },
    },
    cors: {
      origin: "https://trusted.example.com",
      credentials: true,
    },
    rateLimit: {
      maxRequests: 10,
      store: limitStore,
      windowMs: 60_000,
    },
  }),
);

app.get("/csrf-token", (ctx) => {
  const token = generateCsrfToken();
  return ctx.json(
    { csrfToken: token, clientIp: resolveClientIp(ctx.request, ["127.0.0.1"]) },
    {
      statusCode: 200,
      headers: {
        "set-cookie": `rvx-csrf=${token}; Path=/; SameSite=Lax`,
      },
    },
  );
});

app.group(
  "/account",
  {
    middleware: [csrf({ cookie: { secure: false } })],
  },
  (account) => {
    account.post("/profile", async (ctx) => {
      const payload = await ctx.readJson<{ displayName?: string }>();
      return ctx.json({ updated: true, displayName: payload?.displayName ?? "Anonymous" });
    });
  },
);

const addr = await app.listen(0, "127.0.0.1");
const baseUrl = `http://${addr.host}:${String(addr.port)}`;

try {
  const blockedPost = await fetch(`${baseUrl}/account/profile`, {
    method: "POST",
    headers: { "content-type": "application/json", origin: "https://trusted.example.com" },
    body: JSON.stringify({ displayName: "Ada" }),
  });

  const tokenRes = await fetch(`${baseUrl}/csrf-token`);
  const { csrfToken } = (await tokenRes.json()) as { csrfToken: string };

  const validPost = await fetch(`${baseUrl}/account/profile`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      cookie: `rvx-csrf=${csrfToken}`,
      origin: "https://trusted.example.com",
      "x-csrf-token": csrfToken,
    },
    body: JSON.stringify({ displayName: "Ada" }),
  });

  console.log(
    "Missing CSRF:",
    blockedPost.status,
    blockedPost.headers.get("access-control-allow-origin"),
  );
  console.log("Valid CSRF:", validPost.status, await validPost.json());
} finally {
  await app.shutdown();
}
```

---

## 6. Common Mistakes & Troubleshooting

| Symptom | Likely Cause | Solution |
| :--- | :--- | :--- |
| `TypeError` when configuring `cors()` | Combined `origin: "*"` with `credentials: true` | Specify explicit origin string/array/RegExp/predicate alongside `credentials: true`. |
| `403 ROVIX_CSRF_INVALID` over local HTTP tests | Default `cookie.secure: true` kept cookie off HTTP or token mismatched | Set `cookie: { secure: false }` over local HTTP and send matching cookie + `x-csrf-token` header. |
| `resolveClientIp` ignores `X-Forwarded-For` | Default `trustProxy` is `false` | Pass explicit trusted proxy CIDRs (`["10.0.0.0/8"]`) or hop count; never set `trustProxy: true` on directly internet-exposed Node servers. |
| `Content-Security-Policy` absent by default | CSP and HSTS are opt-in in `SecurityHeadersOptions` | Pass explicit `contentSecurityPolicy` / `strictTransportSecurity` objects. |

---

---

## 6B. Authentication, Authorization & Production Security Checklist

RovixJS handles transport headers, CORS, CSRF, rate limiting, trusted proxy resolution, request size limits, and timeouts out of the box—while delegating session/JWT signing and user stores to your application guards:

- **JWT / Bearer Token Guards**: Implement verification middleware checking `ctx.getHeader("authorization")` (`UnauthorizedError` on missing/expired token) and attaching caller claims to `ctx.state["auth"]`. Always enforce RBAC permissions via explicit route guards (`ForbiddenError` on insufficient role) rather than hiding links on the client. See the full walkthrough in [Authentication & RBAC Guide](../tutorials/AUTHENTICATION_GUIDE.md).
- **Edge WAF / Reverse Proxy vs. Node Boundary**: Terminate TLS and block bulk L7 attacks at Cloudflare / Nginx / Envoy when possible, set `trustProxy` explicitly to your upstream subnet CIDRs (never `true` on directly exposed sockets), and keep `@rovixjs-internal/security` enabled inside Node as defense-in-depth (`cors`, `securityHeaders`, `rateLimit`, `csrf`).
- **Pre-Launch Security Checklist**:
  1. Replace `origin: "*"` with an explicit origin allowlist when `credentials: true`.
  2. Keep `cookie.secure: true` on `csrf(...)` behind HTTPS termination (`resolveClientProtocol(ctx.request, trustProxy) === "https"`).
  3. Enable `contentSecurityPolicy` and `strictTransportSecurity` explicitly in `securityPreset({ headers })`.
  4. Configure `secretPaths` in `createConfigurationSnapshot` and Pino logger `redact` keys (`authorization`, `cookie`, `password`, `*.token`).
  5. Bound body size limits (`maxBytes: 1_048_576`) and request timeouts (`requestTimeout(15_000)`).

## 7. Next Steps

- [Request Body Parsing](../http-routing/REQUEST_BODY_PARSING.md) — Configure upload caps and filename sanitization.
- [Authentication Guide](../tutorials/AUTHENTICATION_GUIDE.md) — Implement bearer-token & role-based route guards.
- [Production Deployment](../operations/DEPLOYMENT.md) — Configure upstream Nginx reverse proxies and trusted hops.
