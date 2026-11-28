// AUTO-GENERATED from docs/tutorials/AUTHENTICATION_GUIDE.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "authentication-guide",
  "title": "Authentication & Auth Guards",
  "section": "Tutorials",
  "description": "Implement stateless Bearer authentication and RBAC authorization middleware with typed 401/403 RFC 7807 responses.",
  "keywords": [
    "authentication",
    "authorization",
    "guards",
    "rbac",
    "bearer",
    "middleware"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-learn-middleware-guards-without-package-overhead",
      "text": "1. Learn: Middleware Guards Without Package Overhead",
      "level": 2
    },
    {
      "id": "2-build-stateless-hmac-bearer-auth-&-role-guards",
      "text": "2. Build: Stateless HMAC Bearer Auth & Role Guards",
      "level": 2
    },
    {
      "id": "verify-with-ephemeral-http-assertions",
      "text": "Verify with Ephemeral HTTP Assertions",
      "level": 3
    },
    {
      "id": "3-understand-rfc-7807-auth-error-payloads",
      "text": "3. Understand: RFC 7807 Auth Error Payloads",
      "level": 2
    },
    {
      "id": "4-common-mistakes-&-verify",
      "text": "4. Common Mistakes & Verify",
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
      "title": "1. Learn: Middleware Guards Without Package Overhead",
      "text": "RovixJS does not ship a proprietary authentication framework (`@rovixjs/auth` is **Planned / Deferred**). Instead, authentication and RBAC authorization run cleanly as typed `HttpMiddleware` functions (`(ctx, next) => ...`) that verify credentials, attach user claims to per-request `ctx.state`, and throw `UnauthorizedError` (`401`) or `ForbiddenError` (`403`)."
    },
    {
      "title": "2. Build: Stateless HMAC Bearer Auth & Role Guards",
      "text": "Notice every middleware takes **two** parameters `(ctx, next)`, and every route handler takes **one** parameter `(ctx)`:"
    },
    {
      "text": "**File:** `src/auth-app.ts`",
      "code": {
        "id": "authentication-guide-code-1",
        "language": "typescript",
        "filename": "src/auth-app.ts",
        "content": "import { createHmac, timingSafeEqual } from \"node:crypto\";\nimport {\n  ForbiddenError,\n  UnauthorizedError,\n  createHttpErrorHandler,\n  type HttpMiddleware,\n} from \"@rovixjs-internal/http\";\nimport { createNodeHttpApplication, type NodeHttpRequest } from \"@rovixjs-internal/node\";\nimport type { RouteContext } from \"@rovixjs-internal/router\";\n\nexport interface AuthUser {\n  readonly sub: string;\n  readonly role: \"admin\" | \"member\" | \"guest\";\n}\n\nfunction verifySignedToken(token: string, secret: string): AuthUser {\n  const parts = token.split(\".\");\n  if (parts.length !== 2) {\n    throw new UnauthorizedError(\"Malformed authorization token.\");\n  }\n  const [payloadB64, signatureB64] = parts as [string, string];\n  const expectedSig = createHmac(\"sha256\", secret).update(payloadB64).digest();\n  const actualSig = Buffer.from(signatureB64, \"base64url\");\n  if (actualSig.length !== expectedSig.length || !timingSafeEqual(actualSig, expectedSig)) {\n    throw new UnauthorizedError(\"Invalid token signature.\");\n  }\n  const parsed = JSON.parse(Buffer.from(payloadB64, \"base64url\").toString(\"utf8\")) as AuthUser;\n  if (!parsed || typeof parsed.sub !== \"string\") {\n    throw new UnauthorizedError(\"Invalid token claims.\");\n  }\n  return parsed;\n}\n\nexport function authGuard(secret: string): HttpMiddleware<RouteContext<NodeHttpRequest>> {\n  return async (ctx, next) => {\n    const authHeader = ctx.getHeader(\"authorization\");\n    if (!authHeader || !authHeader.startsWith(\"Bearer \")) {\n      throw new UnauthorizedError(\"Missing Bearer authorization header.\");\n    }\n    const token = authHeader.slice(7).trim();\n    if (token.length === 0) {\n      throw new UnauthorizedError(\"Bearer token must not be empty.\");\n    }\n    ctx.state[\"user\"] = verifySignedToken(token, secret);\n    return next();\n  };\n}\n\nexport function requireRole(\n  ...allowedRoles: readonly AuthUser[\"role\"][]\n): HttpMiddleware<RouteContext<NodeHttpRequest>> {\n  return async (ctx, next) => {\n    const user = ctx.state[\"user\"] as AuthUser | undefined;\n    if (!user) {\n      throw new UnauthorizedError(\"Authentication context is missing.\");\n    }\n    if (!allowedRoles.includes(user.role)) {\n      throw new ForbiddenError(\n        `Role '${user.role}' lacks permission for this endpoint.`,\n      );\n    }\n    return next();\n  };\n}\n\nexport function createProtectedApp(signingSecret: string) {\n  return createNodeHttpApplication({\n    http: {\n      handleRequestError: createHttpErrorHandler(),\n    },\n    routes: (r) => {\n      r.get(\"/health\", (ctx) => ctx.json({ status: \"ok\" }));\n\n      r.group(\"/api/account\", { middleware: [authGuard(signingSecret)] }, (acc) => {\n        acc.get(\"/profile\", (ctx) => {\n          const user = ctx.state[\"user\"] as AuthUser;\n          return ctx.json({ user });\n        });\n\n        acc.delete(\"/purge\", { middleware: [requireRole(\"admin\")] }, (ctx) => {\n          const user = ctx.state[\"user\"] as AuthUser;\n          return ctx.json({ purgedBy: user.sub });\n        });\n      });\n    },\n  });\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "Verify with Ephemeral HTTP Assertions",
      "headingLevel": 3,
      "text": "**File:** `src/auth-verify.ts`",
      "code": {
        "id": "authentication-guide-code-2",
        "language": "typescript",
        "filename": "src/auth-verify.ts",
        "content": "import assert from \"node:assert/strict\";\nimport { createHmac } from \"node:crypto\";\nimport { createProtectedApp, type AuthUser } from \"./auth-app.js\";\n\nfunction signToken(claims: AuthUser, secret: string): string {\n  const payloadB64 = Buffer.from(JSON.stringify(claims), \"utf8\").toString(\"base64url\");\n  const sigB64 = createHmac(\"sha256\", secret).update(payloadB64).digest(\"base64url\");\n  return `${payloadB64}.${sigB64}`;\n}\n\nconst SECRET = \"test-signing-secret\";\nconst app = createProtectedApp(SECRET);\nconst addr = await app.listen(0, \"127.0.0.1\");\nconst baseUrl = `http://${addr.host}:${String(addr.port)}`;\n\ntry {\n  const unauthRes = await fetch(`${baseUrl}/api/account/profile`);\n  assert.equal(unauthRes.status, 401);\n\n  const memberToken = signToken({ sub: \"user-1\", role: \"member\" }, SECRET);\n  const profileRes = await fetch(`${baseUrl}/api/account/profile`, {\n    headers: { authorization: `Bearer ${memberToken}` },\n  });\n  assert.equal(profileRes.status, 200);\n\n  const deniedRes = await fetch(`${baseUrl}/api/account/purge`, {\n    method: \"DELETE\",\n    headers: { authorization: `Bearer ${memberToken}` },\n  });\n  assert.equal(deniedRes.status, 403);\n\n  const adminToken = signToken({ sub: \"admin-1\", role: \"admin\" }, SECRET);\n  const purgedRes = await fetch(`${baseUrl}/api/account/purge`, {\n    method: \"DELETE\",\n    headers: { authorization: `Bearer ${adminToken}` },\n  });\n  assert.equal(purgedRes.status, 200);\n  console.log(\"Authentication & RBAC guards verified cleanly!\");\n} finally {\n  await app.shutdown();\n}",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "title": "3. Understand: RFC 7807 Auth Error Payloads",
      "text": "When `authGuard` or `requireRole` throws `UnauthorizedError` or `ForbiddenError`, `createHttpErrorHandler` responds cleanly with:",
      "list": [
        "**401 Unauthorized**:"
      ],
      "code": {
        "id": "authentication-guide-code-3",
        "language": "json",
        "content": "{\n  \"type\": \"https://rovixjs.dev/errors/401\",\n  \"title\": \"Unauthorized\",\n  \"status\": 401,\n  \"detail\": \"Missing Bearer authorization header.\",\n  \"instance\": \"/api/account/profile\",\n  \"code\": \"ROVIX_HTTP_UNAUTHORIZED\",\n  \"correlationId\": \"f19d74c2-...\"\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "json-config",
        "verificationNotes": "JSON configuration validated via JSON.parse"
      }
    },
    {
      "list": [
        "**403 Forbidden**:"
      ],
      "code": {
        "id": "authentication-guide-code-4",
        "language": "json",
        "content": "{\n  \"type\": \"https://rovixjs.dev/errors/403\",\n  \"title\": \"Forbidden\",\n  \"status\": 403,\n  \"detail\": \"Role 'member' lacks permission for this endpoint.\",\n  \"instance\": \"/api/account/purge\",\n  \"code\": \"ROVIX_HTTP_FORBIDDEN\",\n  \"correlationId\": \"a72c83f1-...\"\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "json-config",
        "verificationNotes": "JSON configuration validated via JSON.parse"
      }
    },
    {
      "text": "*(Note: `ctx.state` initializes a fresh `Object.create(null)` dictionary per request, isolating request claims and blocking prototype pollution.)*"
    },
    {
      "title": "4. Common Mistakes & Verify",
      "list": [
        "**Writing `(req, ctx, next)` in middleware**: RovixJS middleware receives `(ctx, next)`.",
        "**Applying `csrf()` to stateless Bearer APIs**: Double Submit Cookie CSRF (`@rovixjs-internal/security`) protects cookie-authenticated browser sessions rather than stateless `Authorization: Bearer` headers.",
        "**Verification Exercise**: Boot `createProtectedApp(\"test-secret\")` on `listen(0, \"127.0.0.1\")`, verify unauthenticated `GET /api/account/profile` returns `401`, and verify a signed `{ sub: \"u1\", role: \"member\" }` token returns `200` on `/profile` and `403` on `/purge`."
      ]
    },
    {
      "title": "5. Next Steps",
      "list": [
        "[Security Suite](/docs/security) — Configure `csrf()`, `cors()`, and `rateLimit()`.",
        "[Testing Guide](/docs/testing) — Test guarded routes cleanly via ephemeral HTTP sockets or `app.handle()`."
      ]
    }
  ]
};

export default doc;
