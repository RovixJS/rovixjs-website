// AUTO-GENERATED from docs/security/SECURITY.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "security",
  "title": "Security Suite",
  "section": "Validation & Security",
  "description": "Defensive HTTP headers, strict CORS allowlists, Double Submit Cookie CSRF, CIDR proxy trust, sliding-window rate limiting, timeouts, and edge/WAF boundaries.",
  "keywords": [
    "security",
    "csp",
    "cors",
    "csrf",
    "rate limit",
    "trustProxy",
    "securityPreset"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-what-is-this-&-where-are-the-security-boundaries-adr-019-adr-030",
      "text": "1. What Is This & Where Are the Security Boundaries? (`ADR-019`, `ADR-030`)",
      "level": 2
    },
    {
      "id": "2-composing-security-middleware-securitypreset",
      "text": "2. Composing Security Middleware (`securityPreset`)",
      "level": 2
    },
    {
      "id": "3-feature-details-&-security-invariants",
      "text": "3. Feature Details & Security Invariants",
      "level": 2
    },
    {
      "id": "security-headers-securityheaders",
      "text": "Security Headers (`securityHeaders`)",
      "level": 3
    },
    {
      "id": "cors-cors",
      "text": "CORS (`cors`)",
      "level": 3
    },
    {
      "id": "csrf-csrf",
      "text": "CSRF (`csrf`)",
      "level": 3
    },
    {
      "id": "proxy-trust-compileproxytrust-resolveclientip-resolveclientprotocol",
      "text": "Proxy Trust (`compileProxyTrust`, `resolveClientIp`, `resolveClientProtocol`)",
      "level": 3
    },
    {
      "id": "rate-limiting-ratelimit-&-memoryratelimitstore",
      "text": "Rate Limiting (`rateLimit` & `MemoryRateLimitStore`)",
      "level": 3
    },
    {
      "id": "4-common-mistakes-to-avoid",
      "text": "4. Common Mistakes to Avoid",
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
      "title": "1. What Is This & Where Are the Security Boundaries? (`ADR-019`, `ADR-030`)",
      "text": "`@rovixjs/security` provides dependency-free, application-layer HTTP defenses:",
      "list": [
        "Defensive response headers (`securityHeaders`, `compileSecurityHeaders`, `defaultSecurityHeaders`).",
        "Strict CORS origin allowlists (`cors`).",
        "Double Submit Cookie CSRF protection (`csrf`, `generateCsrfToken`).",
        "Single-process sliding-window rate limiting + custom store contract (`rateLimit`, `MemoryRateLimitStore`, `RateLimitStore`).",
        "Right-to-left proxy trust IP/protocol resolution (`compileProxyTrust`, `resolveClientIp`, `resolveClientProtocol`).",
        "Request processing timeouts & bounded body readers (`requestTimeout`, `readBody`, `readJsonBody`, `readTextBody`, `defaultMaxBodyBytes`).",
        "Composable preset (`securityPreset`)."
      ],
      "callout": {
        "type": "important",
        "text": "**Application Layer vs Infrastructure Layer (`ADR-019`)**: No Node.js framework alone prevents volumetric L3/L4 network DDoS floods, SYN floods, or distributed botnet traffic. `@rovixjs/security` mitigates **application-layer** abuses (oversized request payloads, slow handler stalls, insecure response headers, CORS/CSRF bypasses, prototype pollution, and single-instance burst flooding). Production deployments **must** pair it with edge TLS termination, CDN/WAF filtering, load balancer connection limits, and shared distributed rate-limit stores (such as Redis/Valkey via `RateLimitStore`)."
      }
    },
    {
      "title": "2. Composing Security Middleware (`securityPreset`)",
      "code": {
        "id": "security-code-1",
        "language": "typescript",
        "filename": "security-1.ts",
        "content": "import { createNodeHttpApplication } from \"@rovixjs/node\";\nimport {\n  securityPreset,\n  requestTimeout,\n  MemoryRateLimitStore,\n} from \"@rovixjs/security\";\n\nconst rateStore = new MemoryRateLimitStore(60_000);\n\nexport const app = createNodeHttpApplication({\n  routes: (r) => {\n    r.use(requestTimeout(10_000)); // Throws 408 RequestTimeoutError (ROVIX_REQUEST_TIMEOUT)\n    r.use(\n      securityPreset({\n        headers: {\n          frameOptions: \"DENY\",\n          referrerPolicy: \"strict-origin-when-cross-origin\",\n          contentSecurityPolicy: {\n            directives: {\n              \"default-src\": [\"'self'\"],\n              \"object-src\": [\"'none'\"],\n              \"frame-ancestors\": [\"'none'\"],\n            },\n          },\n          strictTransportSecurity: {\n            maxAge: 15_552_000,\n            includeSubDomains: true,\n          },\n        },\n        cors: {\n          origin: [\"https://app.example.com\"],\n          credentials: true,\n          methods: [\"GET\", \"POST\", \"PUT\", \"DELETE\"],\n        },\n        rateLimit: {\n          windowMs: 60_000,\n          maxRequests: 100,\n          store: rateStore,\n          trustProxy: [\"127.0.0.1\", \"10.0.0.0/8\"],\n        },\n      }),\n    );\n\n    r.get(\"/api/ping\", (ctx) => ctx.json({ ok: true }));\n  },\n});",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "3. Feature Details & Security Invariants"
    },
    {
      "title": "Security Headers (`securityHeaders`)",
      "text": "By default (`defaultSecurityHeaders`), `securityHeaders()` sets:",
      "list": [
        "`x-content-type-options: nosniff`",
        "`x-frame-options: DENY`",
        "`referrer-policy: no-referrer`",
        "`cross-origin-opener-policy: same-origin`",
        "`cross-origin-resource-policy: same-origin`",
        "`origin-agent-cluster: ?1`",
        "`x-dns-prefetch-control: off`",
        "`x-download-options: noopen`",
        "`x-permitted-cross-domain-policies: none`"
      ]
    },
    {
      "text": "`strict-transport-security` and `content-security-policy` (or `content-security-policy-report-only` when `reportOnly: true`) are added whenever their configuration objects are supplied (`packages/security/src/headers.ts`)."
    },
    {
      "title": "CORS (`cors`)",
      "list": [
        "**Credentials invariant**: Setting `{ credentials: true, origin: \"*\" }` throws a `TypeError` immediately at startup (`CORS misconfiguration: Wildcard origin ('*') cannot be used when credentials are true`).",
        "Supports `boolean`, `string`, `string[]`, `RegExp`, or async/sync predicate `(origin: string) => boolean | Promise<boolean>`.",
        "Preflight `OPTIONS` requests carrying `access-control-request-method` receive `204 No Content` immediately without running downstream handlers.",
        "Appends `Vary: Origin` whenever the response `access-control-allow-origin` is not `*`."
      ]
    },
    {
      "title": "CSRF (`csrf`)",
      "text": "Intended for **ambient cookie-authenticated browser requests** (not needed for stateless `Authorization: Bearer` APIs):",
      "list": [
        "Sets/reads cookie (default `\"rvx-csrf\"`, `Path=/`, `SameSite=lax`, `Secure` unless `secure: false`).",
        "Ignores `GET`, `HEAD`, `OPTIONS` by default (`ignoredMethods`).",
        "Compares submitted token (`options.getToken(context)` or `x-csrf-token` / `x-xsrf-token`) against the cookie via `crypto.timingSafeEqual`. Throws `ForbiddenError` (`ROVIX_CSRF_MISSING` / `ROVIX_CSRF_INVALID`)."
      ]
    },
    {
      "title": "Proxy Trust (`compileProxyTrust`, `resolveClientIp`, `resolveClientProtocol`)",
      "text": "By default, `trustProxy` is `false` so spoofable `x-forwarded-for` / `x-forwarded-proto` headers are **ignored**. When behind trusted load balancers:",
      "list": [
        "Pass CIDR/IP allowlists (`[\"127.0.0.1\", \"10.0.0.0/8\"]`), numeric hop count, boolean, or predicate `(ip) => boolean`.",
        "`resolveClientIp` walks `x-forwarded-for` right-to-left, stopping at the first untrusted IP."
      ]
    },
    {
      "title": "Rate Limiting (`rateLimit` & `MemoryRateLimitStore`)",
      "list": [
        "Sets standard headers `ratelimit-limit`, `ratelimit-remaining`, `ratelimit-reset` on responses, plus `retry-after` and HTTP `429 TooManyRequestsError` (`ROVIX_RATE_LIMITED`) when exceeded.",
        "`MemoryRateLimitStore` runs `.unref()` timer sweeps in memory for single-process deployments. For multi-instance horizontal scaling, implement the `RateLimitStore` interface (`increment`, optional `reset`, `dispose`) backed by Redis/Valkey."
      ]
    },
    {
      "title": "4. Common Mistakes to Avoid",
      "list": [
        "**Setting `trustProxy: true` on directly internet-exposed Node servers**: Allows clients to spoof `X-Forwarded-For` to bypass `rateLimit`. Always specify trusted reverse-proxy IPs/CIDRs or exact hop counts.",
        "**Expecting `MemoryRateLimitStore` to synchronize across containers**: Each Node process keeps an isolated `Map`. Use a shared `RateLimitStore` in clustered deployments.",
        "**Disabling `app.shutdown()` resource cleanup on custom stores**: Call `store.dispose()` in a provider `dispose` hook or shutdown hook so sweep timers don't leak in tests."
      ]
    },
    {
      "title": "5. Next Steps",
      "list": [
        "[Logging & Error Handling](/docs/logging-and-error-handling) — Inspect RFC 7807 error formatting and secret redaction.",
        "[Authentication & Auth Guards Tutorial](/docs/authentication-guide) — Build stateless bearer-token and RBAC middleware."
      ]
    }
  ]
};

export default doc;
