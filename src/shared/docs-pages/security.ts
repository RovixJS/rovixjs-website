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
      "id": "1-learn-explicit-application-trust-boundaries-adr-019-adr-030",
      "text": "1. Learn: Explicit Application Trust Boundaries (`ADR-019`, `ADR-030`)",
      "level": 2
    },
    {
      "id": "core-security-principles",
      "text": "Core Security Principles",
      "level": 3
    },
    {
      "id": "2-quick-start",
      "text": "2. Quick Start",
      "level": 2
    },
    {
      "id": "3-explore-api-middleware-&-security-primitives",
      "text": "3. Explore API: Middleware & Security Primitives",
      "level": 2
    },
    {
      "id": "securityheaders-&-compilesecurityheaders",
      "text": "`securityHeaders` & `compileSecurityHeaders`",
      "level": 3
    },
    {
      "id": "cors",
      "text": "`cors`",
      "level": 3
    },
    {
      "id": "csrf-&-generatecsrftoken",
      "text": "`csrf` & `generateCsrfToken`",
      "level": 3
    },
    {
      "id": "compileproxytrust-resolveclientip-&-resolveclientprotocol",
      "text": "`compileProxyTrust`, `resolveClientIp` & `resolveClientProtocol`",
      "level": 3
    },
    {
      "id": "ratelimit-&-memoryratelimitstore",
      "text": "`rateLimit` & `MemoryRateLimitStore`",
      "level": 3
    },
    {
      "id": "requesttimeout-body-helpers-&-securitypreset",
      "text": "`requestTimeout`, Body Helpers & `securityPreset`",
      "level": 3
    },
    {
      "id": "4-practice-progressive-exercises",
      "text": "4. Practice: Progressive Exercises",
      "level": 2
    },
    {
      "id": "exercise-1-beginner-reject-unsafe-cors-credentials-+-wildcard",
      "text": "Exercise 1 (Beginner): Reject Unsafe CORS Credentials + Wildcard",
      "level": 3
    },
    {
      "id": "exercise-2-intermediate-rate-limit-enforcement-&-custom-store-cleanup",
      "text": "Exercise 2 (Intermediate): Rate-Limit Enforcement & Custom Store Cleanup",
      "level": 3
    },
    {
      "id": "5-build-hardened-public-gateway-api-mini-project",
      "text": "5. Build: Hardened Public Gateway API Mini-Project",
      "level": 2
    },
    {
      "id": "objective",
      "text": "Objective",
      "level": 3
    },
    {
      "id": "complete-source-code",
      "text": "Complete Source Code",
      "level": 3
    },
    {
      "id": "6-common-mistakes-&-troubleshooting",
      "text": "6. Common Mistakes & Troubleshooting",
      "level": 2
    },
    {
      "id": "6b-authentication-authorization-&-production-security-checklist",
      "text": "6B. Authentication, Authorization & Production Security Checklist",
      "level": 2
    },
    {
      "id": "7-next-steps",
      "text": "7. Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. Learn: Explicit Application Trust Boundaries (`ADR-019`, `ADR-030`)",
      "text": "**RovixJS** (`@rovixjs-internal/security`) embeds zero-dependency defense-in-depth primitives directly at the application layer: security headers, strict CORS rules, timing-safe Double Submit Cookie CSRF protection, CIDR-verified proxy trust, request timeouts, bounded body readers, and sliding-bucket rate limiters."
    },
    {
      "title": "Core Security Principles",
      "headingLevel": 3,
      "list": [
        "**All external input is untrusted**: URLs, queries, `X-Forwarded-For`, cookies, JSON payloads, and upload filenames are treated safely before reaching business logic.",
        "**Proxies are untrusted by default**: `trustProxy` defaults to `false`. `resolveClientIp` ignores `X-Forwarded-For` unless immediate socket peers match explicit CIDR allowlists or hop counts.",
        "**Headers unwind cleanly through errors**: `securityHeaders` and `cors` attach headers even when downstream handlers throw `HttpError` (`cause.withHeaders(...)`), ensuring `401`, `403`, `404`, and `429` error responses preserve browser headers.",
        "**Application limits complement edge WAFs (`ADR-019`)**: In-process rate limiting and payload bounds protect worker memory and event loops, while volumetric network L3/L4 DDoS floods belong at your CDN, WAF, and load balancer edge."
      ]
    },
    {
      "title": "2. Quick Start",
      "text": "**File:** `src/security-quickstart.ts`",
      "code": {
        "id": "security-code-1",
        "language": "typescript",
        "filename": "src/security-quickstart.ts",
        "content": "import { createApplication } from \"@rovixjs-internal/node\";\nimport { securityPreset } from \"@rovixjs-internal/security\";\n\nconst app = createApplication();\n\napp.use(\n  securityPreset({\n    headers: {\n      strictTransportSecurity: { maxAge: 31_536_000, includeSubDomains: true },\n    },\n    cors: {\n      origin: [\"https://app.example.com\"],\n      credentials: true,\n    },\n    rateLimit: {\n      maxRequests: 5,\n      windowMs: 60_000,\n    },\n  }),\n);\n\napp.get(\"/public/ping\", (ctx) => ctx.json({ ok: true }));\n\nconst addr = await app.listen(0, \"127.0.0.1\");\nconst res = await fetch(`http://${addr.host}:${String(addr.port)}/public/ping`, {\n  headers: { origin: \"https://app.example.com\" },\n});\n\nconsole.log(\"Status:\", res.status);\nconsole.log(\"x-frame-options:\", res.headers.get(\"x-frame-options\"));\nconsole.log(\"allow-origin:\", res.headers.get(\"access-control-allow-origin\"));\nconsole.log(\"ratelimit-remaining:\", res.headers.get(\"ratelimit-remaining\"));\nawait app.shutdown();",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "title": "3. Explore API: Middleware & Security Primitives"
    },
    {
      "title": "`securityHeaders` & `compileSecurityHeaders`",
      "headingLevel": 3,
      "text": "Precompiles defensive headers once at startup and attaches them on normal responses and error unwinds:",
      "code": {
        "id": "security-code-2",
        "language": "typescript",
        "filename": "security-2.ts",
        "content": "export function securityHeaders<TContext>(\n  options?: SecurityHeadersOptions,\n): HttpMiddleware<TContext>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "inline-fragment",
        "verificationNotes": "Partial inline TypeScript fragment without module imports"
      }
    },
    {
      "list": [
        "**Default Headers (`defaultSecurityHeaders`)**: `x-content-type-options: nosniff`, `x-frame-options: DENY`, `referrer-policy: no-referrer`, `cross-origin-opener-policy: same-origin`, `cross-origin-resource-policy: same-origin`, `origin-agent-cluster: ?1`, `x-dns-prefetch-control: off`, `x-download-options: noopen`, `x-permitted-cross-domain-policies: none`.",
        "**Opt-In Policies**: `strictTransportSecurity` (`StrictTransportSecurityOptions`) and `contentSecurityPolicy` (`ContentSecurityPolicyOptions`, with `reportOnly` support) are added when explicitly configured; pass `false` to suppress individual headers."
      ]
    },
    {
      "title": "`cors`",
      "headingLevel": 3,
      "text": "Configures strict Cross-Origin Resource Sharing with `204 No Content` preflight responses and `Vary: Origin` preservation:",
      "code": {
        "id": "security-code-3",
        "language": "typescript",
        "filename": "security-3.ts",
        "content": "export function cors<TContext>(options?: CorsOptions): HttpMiddleware<TContext>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "inline-fragment",
        "verificationNotes": "Partial inline TypeScript fragment without module imports"
      }
    },
    {
      "list": [
        "**Defaults**: `origin: \"*\"`, `credentials: false`, `methods: [\"GET\", \"HEAD\", \"PUT\", \"PATCH\", \"POST\", \"DELETE\"]`.",
        "**Safety Invariant**: Combining `credentials: true` with `origin: \"*\"` throws `TypeError` immediately at startup (`CORS misconfiguration: Wildcard origin ('*') cannot be used when credentials are true`)."
      ]
    },
    {
      "title": "`csrf` & `generateCsrfToken`",
      "headingLevel": 3,
      "text": "Double Submit Cookie CSRF protection using UTF-8 normalized `crypto.timingSafeEqual` (intended for browser cookie sessions rather than stateless bearer APIs):",
      "code": {
        "id": "security-code-4",
        "language": "typescript",
        "filename": "security-4.ts",
        "content": "export function csrf<TContext>(options?: CsrfOptions): HttpMiddleware<TContext>;\nexport function generateCsrfToken(): string; // 32 random bytes rendered as hex",
        "executable": false,
        "verificationType": "none",
        "skipReason": "inline-fragment",
        "verificationNotes": "Partial inline TypeScript fragment without module imports"
      }
    },
    {
      "list": [
        "**Defaults**: `cookie.name = \"rvx-csrf\"`, `cookie.path = \"/\"`, `cookie.sameSite = \"lax\"`, `cookie.secure = true`, `ignoredMethods = [\"GET\", \"HEAD\", \"OPTIONS\"]`.",
        "**Behavior**: Safe methods issue the cookie if absent; mutating methods compare the cookie against `x-csrf-token` / `x-xsrf-token` (or `getToken(context)`), throwing `ForbiddenError` (`403`, `ROVIX_CSRF_MISSING` / `ROVIX_CSRF_INVALID`).",
        "**Local HTTP Dev Note**: Set `cookie: { secure: false }` over local non-TLS `http://127.0.0.1` tests."
      ]
    },
    {
      "title": "`compileProxyTrust`, `resolveClientIp` & `resolveClientProtocol`",
      "headingLevel": 3,
      "text": "Evaluates `X-Forwarded-For` right-to-left only when the socket peer matches your trust policy (`boolean | number | readonly string[] | ((ip: string) => boolean)`). Normalizes IPv4-mapped IPv6 addresses (`::ffff:10.0.0.1`) and CIDR ranges (`10.0.0.0/8`). _(Note: raw CIDR matcher helpers are internal; validate ranges with `compileProxyTrust`.)_"
    },
    {
      "text": "**File:** `src/proxy-check.ts`",
      "code": {
        "id": "security-code-5",
        "language": "typescript",
        "filename": "src/proxy-check.ts",
        "content": "import { resolveClientIp, resolveClientProtocol } from \"@rovixjs-internal/security\";\nimport type { HttpRequest } from \"@rovixjs-internal/http\";\n\nconst proxiedRequest: HttpRequest = {\n  body: (async function* () {})(),\n  headers: {\n    \"x-forwarded-for\": \"198.51.100.24, 10.0.1.5\",\n    \"x-forwarded-proto\": \"https\",\n  },\n  method: \"GET\",\n  signal: new AbortController().signal,\n  url: \"/\",\n};\n\nconsole.log(\"Untrusted:\", resolveClientIp(proxiedRequest, false));\nconsole.log(\"1 trusted hop:\", resolveClientIp(proxiedRequest, 1));\nconsole.log(\"Trusted subnet:\", resolveClientIp(proxiedRequest, [\"10.0.0.0/8\", \"127.0.0.1\"]));\nconsole.log(\"Proto (subnet):\", resolveClientProtocol(proxiedRequest, [\"10.0.0.0/8\", \"127.0.0.1\"]));",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "`rateLimit` & `MemoryRateLimitStore`",
      "headingLevel": 3,
      "text": "Sliding-bucket rate limiter setting `ratelimit-limit`, `ratelimit-remaining`, and `ratelimit-reset`, throwing `TooManyRequestsError` (`429`, `ROVIX_RATE_LIMITED`, `retry-after >= 1`) when `maxRequests` is exceeded:",
      "code": {
        "id": "security-code-6",
        "language": "typescript",
        "filename": "security-6.ts",
        "content": "export class MemoryRateLimitStore implements RateLimitStore {\n  constructor(cleanupIntervalMs?: number); // default: 60_000 (.unref()'d timer)\n  increment(key: string, windowMs: number, maxRequests: number): RateLimitResult;\n  reset(key: string): void;\n  dispose(): void;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "inline-fragment",
        "verificationNotes": "Partial inline TypeScript fragment without module imports"
      }
    },
    {
      "list": [
        "**Defaults**: `windowMs: 60_000`, `maxRequests: 100`, `trustProxy: false`, `message: \"Too many requests, please try again later.\"`.",
        "**Scaling Note**: In clustered or multi-container deployments, implement `RateLimitStore` backed by Redis/Valkey instead of per-process memory. Always call `store.dispose()` on shutdown if instantiating `MemoryRateLimitStore` manually."
      ]
    },
    {
      "title": "`requestTimeout`, Body Helpers & `securityPreset`",
      "headingLevel": 3,
      "list": [
        "`requestTimeout(timeoutMs)`: Rejects with `RequestTimeoutError` (`408`) if downstream execution exceeds `timeoutMs` (throws `TypeError` for non-positive or non-finite values).",
        "`readBody`, `readTextBody`, `readJsonBody`, `defaultMaxBodyBytes` (`1_048_576`): Streaming payload limit helpers enforcing `413 Payload Too Large`.",
        "`securityPreset({ headers, cors, rateLimit })`: Composes `securityHeaders` → optional `cors` → optional `rateLimit`. Layer `csrf` and `requestTimeout` separately (`securityPreset` intentionally does not accept `timeout`)."
      ]
    },
    {
      "title": "4. Practice: Progressive Exercises"
    },
    {
      "title": "Exercise 1 (Beginner): Reject Unsafe CORS Credentials + Wildcard",
      "headingLevel": 3,
      "list": [
        "**Objective**: Verify `cors()` fails fast on wildcard credentials and succeeds with an explicit origin allowlist.",
        "**Suggested File**: `src/exercises/ex1-cors-guard.ts`"
      ]
    },
    {
      "title": "Exercise 2 (Intermediate): Rate-Limit Enforcement & Custom Store Cleanup",
      "headingLevel": 3,
      "list": [
        "**Objective**: Configure `maxRequests: 2`, trigger HTTP `429` + `retry-after`, and register `store.dispose()` on shutdown.",
        "**Suggested File**: `src/exercises/ex2-rate-limit.ts`"
      ]
    },
    {
      "details": {
        "summary": "Solutions for Exercises 1 and 2",
        "sections": [
          {
            "text": "**File:** `src/exercises/ex1-cors-guard.ts`",
            "code": {
              "id": "security-code-7",
              "language": "typescript",
              "filename": "src/exercises/ex1-cors-guard.ts",
              "content": "import { cors } from \"@rovixjs-internal/security\";\n\ntry {\n  cors({ origin: \"*\", credentials: true });\n} catch (error) {\n  console.log(\"Misconfiguration rejected:\", error instanceof TypeError, (error as Error).message);\n}\n\nconst safeCors = cors({ origin: [\"https://studio.rovixjs.dev\"], credentials: true });\nconsole.log(\"Safe CORS middleware ready:\", typeof safeCors === \"function\");",
              "executable": false,
              "verificationType": "compile",
              "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
            }
          },
          {
            "text": "**File:** `src/exercises/ex2-rate-limit.ts`",
            "code": {
              "id": "security-code-8",
              "language": "typescript",
              "filename": "src/exercises/ex2-rate-limit.ts",
              "content": "import { createApplication } from \"@rovixjs-internal/node\";\nimport { MemoryRateLimitStore, rateLimit } from \"@rovixjs-internal/security\";\n\nconst store = new MemoryRateLimitStore(5_000);\n\nconst app = createApplication({\n  initialize(ctx) {\n    ctx.registerResource({\n      name: \"rate-limit-store\",\n      dispose() {\n        store.dispose();\n      },\n    });\n  },\n});\n\napp.use(rateLimit({ maxRequests: 2, windowMs: 10_000, store }));\napp.get(\"/api/data\", (ctx) => ctx.json({ ok: true }));\n\nconst addr = await app.listen(0, \"127.0.0.1\");\nconst baseUrl = `http://${addr.host}:${String(addr.port)}`;\n\nfor (const idx of [1, 2, 3]) {\n  const res = await fetch(`${baseUrl}/api/data`);\n  console.log(`Req #${String(idx)}:`, res.status, \"retry-after:\", res.headers.get(\"retry-after\"));\n}\n\nawait app.shutdown();",
              "executable": true,
              "verificationType": "execute",
              "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
            }
          }
        ]
      }
    },
    {
      "title": "5. Build: Hardened Public Gateway API Mini-Project"
    },
    {
      "title": "Objective",
      "headingLevel": 3,
      "text": "Assemble `requestTimeout`, `securityPreset` (CSP, allowlist CORS, `MemoryRateLimitStore`), CSRF bootstrap (`GET /csrf-token`), and Double Submit Cookie `csrf` protection on `POST /account/profile`."
    },
    {
      "title": "Complete Source Code",
      "headingLevel": 3,
      "text": "**File:** `src/server.ts`",
      "code": {
        "id": "security-code-9",
        "language": "typescript",
        "filename": "src/server.ts",
        "content": "import { createApplication } from \"@rovixjs-internal/node\";\nimport {\n  MemoryRateLimitStore,\n  csrf,\n  generateCsrfToken,\n  requestTimeout,\n  resolveClientIp,\n  securityPreset,\n} from \"@rovixjs-internal/security\";\n\nconst limitStore = new MemoryRateLimitStore();\n\nconst app = createApplication({\n  bodyParser: { maxBytes: 16_384 },\n  initialize(ctx) {\n    ctx.registerResource({\n      name: \"security-rate-limit-store\",\n      dispose() {\n        limitStore.dispose();\n      },\n    });\n  },\n});\n\napp.use(requestTimeout(5_000));\napp.use(\n  securityPreset({\n    headers: {\n      contentSecurityPolicy: {\n        directives: { \"default-src\": [\"'self'\"] },\n      },\n    },\n    cors: {\n      origin: \"https://trusted.example.com\",\n      credentials: true,\n    },\n    rateLimit: {\n      maxRequests: 10,\n      store: limitStore,\n      windowMs: 60_000,\n    },\n  }),\n);\n\napp.get(\"/csrf-token\", (ctx) => {\n  const token = generateCsrfToken();\n  return ctx.json(\n    { csrfToken: token, clientIp: resolveClientIp(ctx.request, [\"127.0.0.1\"]) },\n    {\n      statusCode: 200,\n      headers: {\n        \"set-cookie\": `rvx-csrf=${token}; Path=/; SameSite=Lax`,\n      },\n    },\n  );\n});\n\napp.group(\n  \"/account\",\n  {\n    middleware: [csrf({ cookie: { secure: false } })],\n  },\n  (account) => {\n    account.post(\"/profile\", async (ctx) => {\n      const payload = await ctx.readJson<{ displayName?: string }>();\n      return ctx.json({ updated: true, displayName: payload?.displayName ?? \"Anonymous\" });\n    });\n  },\n);\n\nconst addr = await app.listen(0, \"127.0.0.1\");\nconst baseUrl = `http://${addr.host}:${String(addr.port)}`;\n\ntry {\n  const blockedPost = await fetch(`${baseUrl}/account/profile`, {\n    method: \"POST\",\n    headers: { \"content-type\": \"application/json\", origin: \"https://trusted.example.com\" },\n    body: JSON.stringify({ displayName: \"Ada\" }),\n  });\n\n  const tokenRes = await fetch(`${baseUrl}/csrf-token`);\n  const { csrfToken } = (await tokenRes.json()) as { csrfToken: string };\n\n  const validPost = await fetch(`${baseUrl}/account/profile`, {\n    method: \"POST\",\n    headers: {\n      \"content-type\": \"application/json\",\n      cookie: `rvx-csrf=${csrfToken}`,\n      origin: \"https://trusted.example.com\",\n      \"x-csrf-token\": csrfToken,\n    },\n    body: JSON.stringify({ displayName: \"Ada\" }),\n  });\n\n  console.log(\n    \"Missing CSRF:\",\n    blockedPost.status,\n    blockedPost.headers.get(\"access-control-allow-origin\"),\n  );\n  console.log(\"Valid CSRF:\", validPost.status, await validPost.json());\n} finally {\n  await app.shutdown();\n}",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "title": "6. Common Mistakes & Troubleshooting",
      "table": {
        "headers": [
          "Symptom",
          "Likely Cause",
          "Solution"
        ],
        "rows": [
          [
            "`TypeError` when configuring `cors()`",
            "Combined `origin: \"*\"` with `credentials: true`",
            "Specify explicit origin string/array/RegExp/predicate alongside `credentials: true`."
          ],
          [
            "`403 ROVIX_CSRF_INVALID` over local HTTP tests",
            "Default `cookie.secure: true` kept cookie off HTTP or token mismatched",
            "Set `cookie: { secure: false }` over local HTTP and send matching cookie + `x-csrf-token` header."
          ],
          [
            "`resolveClientIp` ignores `X-Forwarded-For`",
            "Default `trustProxy` is `false`",
            "Pass explicit trusted proxy CIDRs (`[\"10.0.0.0/8\"]`) or hop count; never set `trustProxy: true` on directly internet-exposed Node servers."
          ],
          [
            "`Content-Security-Policy` absent by default",
            "CSP and HSTS are opt-in in `SecurityHeadersOptions`",
            "Pass explicit `contentSecurityPolicy` / `strictTransportSecurity` objects."
          ]
        ]
      }
    },
    {
      "title": "6B. Authentication, Authorization & Production Security Checklist",
      "text": "RovixJS handles transport headers, CORS, CSRF, rate limiting, trusted proxy resolution, request size limits, and timeouts out of the box—while delegating session/JWT signing and user stores to your application guards:",
      "list": [
        "**JWT / Bearer Token Guards**: Implement verification middleware checking `ctx.getHeader(\"authorization\")` (`UnauthorizedError` on missing/expired token) and attaching caller claims to `ctx.state[\"auth\"]`. Always enforce RBAC permissions via explicit route guards (`ForbiddenError` on insufficient role) rather than hiding links on the client. See the full walkthrough in [Authentication & RBAC Guide](/docs/authentication-guide).",
        "**Edge WAF / Reverse Proxy vs. Node Boundary**: Terminate TLS and block bulk L7 attacks at Cloudflare / Nginx / Envoy when possible, set `trustProxy` explicitly to your upstream subnet CIDRs (never `true` on directly exposed sockets), and keep `@rovixjs-internal/security` enabled inside Node as defense-in-depth (`cors`, `securityHeaders`, `rateLimit`, `csrf`).",
        "**Pre-Launch Security Checklist**:",
        "Replace `origin: \"*\"` with an explicit origin allowlist when `credentials: true`.",
        "Keep `cookie.secure: true` on `csrf(...)` behind HTTPS termination (`resolveClientProtocol(ctx.request, trustProxy) === \"https\"`).",
        "Enable `contentSecurityPolicy` and `strictTransportSecurity` explicitly in `securityPreset({ headers })`.",
        "Configure `secretPaths` in `createConfigurationSnapshot` and Pino logger `redact` keys (`authorization`, `cookie`, `password`, `*.token`).",
        "Bound body size limits (`maxBytes: 1_048_576`) and request timeouts (`requestTimeout(15_000)`)."
      ],
      "listItems": [
        {
          "text": "**JWT / Bearer Token Guards**: Implement verification middleware checking `ctx.getHeader(\"authorization\")` (`UnauthorizedError` on missing/expired token) and attaching caller claims to `ctx.state[\"auth\"]`. Always enforce RBAC permissions via explicit route guards (`ForbiddenError` on insufficient role) rather than hiding links on the client. See the full walkthrough in [Authentication & RBAC Guide](/docs/authentication-guide)."
        },
        {
          "text": "**Edge WAF / Reverse Proxy vs. Node Boundary**: Terminate TLS and block bulk L7 attacks at Cloudflare / Nginx / Envoy when possible, set `trustProxy` explicitly to your upstream subnet CIDRs (never `true` on directly exposed sockets), and keep `@rovixjs-internal/security` enabled inside Node as defense-in-depth (`cors`, `securityHeaders`, `rateLimit`, `csrf`)."
        },
        {
          "text": "**Pre-Launch Security Checklist**:",
          "children": [
            "Replace `origin: \"*\"` with an explicit origin allowlist when `credentials: true`.",
            "Keep `cookie.secure: true` on `csrf(...)` behind HTTPS termination (`resolveClientProtocol(ctx.request, trustProxy) === \"https\"`).",
            "Enable `contentSecurityPolicy` and `strictTransportSecurity` explicitly in `securityPreset({ headers })`.",
            "Configure `secretPaths` in `createConfigurationSnapshot` and Pino logger `redact` keys (`authorization`, `cookie`, `password`, `*.token`).",
            "Bound body size limits (`maxBytes: 1_048_576`) and request timeouts (`requestTimeout(15_000)`)."
          ],
          "childrenOrdered": true
        }
      ]
    },
    {
      "title": "7. Next Steps",
      "list": [
        "[Request Body Parsing](/docs/request-body-parsing) — Configure upload caps and filename sanitization.",
        "[Authentication Guide](/docs/authentication-guide) — Implement bearer-token & role-based route guards.",
        "[Production Deployment](/docs/deployment) — Configure upstream Nginx reverse proxies and trusted hops."
      ]
    }
  ]
};

export default doc;
