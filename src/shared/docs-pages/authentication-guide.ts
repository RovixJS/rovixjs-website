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
      "id": "1-what-is-this-&-why-does-it-exist",
      "text": "1. What Is This & Why Does It Exist?",
      "level": 2
    },
    {
      "id": "2-implementing-stateless-bearer-auth-&-role-guards",
      "text": "2. Implementing Stateless Bearer Auth & Role Guards",
      "level": 2
    },
    {
      "id": "3-rfc-7807-responses-for-auth-failures",
      "text": "3. RFC 7807 Responses for Auth Failures",
      "level": 2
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
      "title": "1. What Is This & Why Does It Exist?",
      "text": "RovixJS does not ship an opaque authentication package (`@rovixjs/auth` is **Planned / Deferred**). Instead, authentication and RBAC authorization are implemented cleanly as typed `HttpMiddleware` functions (`(ctx, next) => ...`) that verify credentials, attach user claims to per-request `ctx.state`, and throw `UnauthorizedError` (`401`) or `ForbiddenError` (`403`)."
    },
    {
      "title": "2. Implementing Stateless Bearer Auth & Role Guards",
      "text": "Notice every middleware takes **two** parameters `(ctx, next)`, and every route handler takes **one** parameter `(ctx)`:",
      "code": {
        "id": "authentication-guide-code-1",
        "language": "typescript",
        "filename": "authentication-guide-1.ts",
        "content": "import { createHmac, timingSafeEqual } from \"node:crypto\";\nimport { createNodeHttpApplication } from \"@rovixjs/node\";\nimport { ForbiddenError, UnauthorizedError, type HttpMiddleware } from \"@rovixjs/http\";\nimport type { NodeHttpRequest } from \"@rovixjs/node\";\nimport type { RouteContext } from \"@rovixjs/router\";\n\nexport interface AuthUser {\n  readonly sub: string;\n  readonly role: \"admin\" | \"member\" | \"guest\";\n}\n\nfunction verifySignedToken(token: string, secret: string): AuthUser {\n  const parts = token.split(\".\");\n  if (parts.length !== 2) {\n    throw new UnauthorizedError(\"Malformed authorization token.\");\n  }\n  const [payloadB64, signatureB64] = parts as [string, string];\n  const expectedSig = createHmac(\"sha256\", secret).update(payloadB64).digest();\n  const actualSig = Buffer.from(signatureB64, \"base64url\");\n  if (actualSig.length !== expectedSig.length || !timingSafeEqual(actualSig, expectedSig)) {\n    throw new UnauthorizedError(\"Invalid token signature.\");\n  }\n  const parsed = JSON.parse(Buffer.from(payloadB64, \"base64url\").toString(\"utf8\")) as AuthUser;\n  if (!parsed || typeof parsed.sub !== \"string\") {\n    throw new UnauthorizedError(\"Invalid token claims.\");\n  }\n  return parsed;\n}\n\nexport function authGuard(secret: string): HttpMiddleware<RouteContext<NodeHttpRequest>> {\n  return async (ctx, next) => {\n    const authHeader = ctx.getHeader(\"authorization\");\n    if (!authHeader || !authHeader.startsWith(\"Bearer \")) {\n      throw new UnauthorizedError(\"Missing Bearer authorization header.\");\n    }\n    const token = authHeader.slice(7).trim();\n    if (token.length === 0) {\n      throw new UnauthorizedError(\"Bearer token must not be empty.\");\n    }\n    ctx.state[\"user\"] = verifySignedToken(token, secret);\n    return next();\n  };\n}\n\nexport function requireRole(\n  ...allowedRoles: readonly AuthUser[\"role\"][]\n): HttpMiddleware<RouteContext<NodeHttpRequest>> {\n  return async (ctx, next) => {\n    const user = ctx.state[\"user\"] as AuthUser | undefined;\n    if (!user) {\n      throw new UnauthorizedError(\"Authentication context is missing.\");\n    }\n    if (!allowedRoles.includes(user.role)) {\n      throw new ForbiddenError(\n        `Role '${user.role}' lacks permission for this endpoint.`,\n      );\n    }\n    return next();\n  };\n}\n\nexport function createProtectedApp(signingSecret: string) {\n  return createNodeHttpApplication({\n    routes: (r) => {\n      r.get(\"/health\", (ctx) => ctx.json({ status: \"ok\" }));\n\n      r.group(\"/api/account\", { middleware: [authGuard(signingSecret)] }, (acc) => {\n        acc.get(\"/profile\", (ctx) => {\n          const user = ctx.state[\"user\"] as AuthUser;\n          return ctx.json({ user });\n        });\n\n        acc.delete(\"/purge\", { middleware: [requireRole(\"admin\")] }, (ctx) => {\n          const user = ctx.state[\"user\"] as AuthUser;\n          return ctx.json({ purgedBy: user.sub });\n        });\n      });\n    },\n  });\n}",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "3. RFC 7807 Responses for Auth Failures",
      "text": "When `authGuard` or `requireRole` throws `UnauthorizedError` or `ForbiddenError`, `createHttpErrorHandler` returns:",
      "list": [
        "**401 Unauthorized**:"
      ],
      "code": {
        "id": "authentication-guide-code-2",
        "language": "json",
        "content": "  {\n    \"type\": \"https://rovixjs.dev/errors/401\",\n    \"title\": \"Unauthorized\",\n    \"status\": 401,\n    \"detail\": \"Missing Bearer authorization header.\",\n    \"instance\": \"/api/account/profile\",\n    \"code\": \"ROVIX_HTTP_UNAUTHORIZED\",\n    \"correlationId\": \"f19d74c2-...\"\n  }",
        "executable": false,
        "verificationType": "none"
      }
    },
    {
      "list": [
        "**403 Forbidden**:"
      ],
      "code": {
        "id": "authentication-guide-code-3",
        "language": "json",
        "content": "  {\n    \"type\": \"https://rovixjs.dev/errors/403\",\n    \"title\": \"Forbidden\",\n    \"status\": 403,\n    \"detail\": \"Role 'member' lacks permission for this endpoint.\",\n    \"instance\": \"/api/account/purge\",\n    \"code\": \"ROVIX_HTTP_FORBIDDEN\",\n    \"correlationId\": \"a72c83f1-...\"\n  }",
        "executable": false,
        "verificationType": "none"
      },
      "text": "*(Notice `ctx.state` is a fresh `Object.create(null)` dictionary per request, preventing cross-request contamination and prototype pollution.)*"
    },
    {
      "title": "4. Common Mistakes to Avoid",
      "list": [
        "**Writing `(req, ctx, next)` in middleware**: RovixJS middleware signatures take `(ctx, next)`.",
        "**Adding `csrf()` to stateless Bearer APIs**: Double Submit Cookie CSRF (`@rovixjs/security`) protects cookie-authenticated browser sessions, not `Authorization: Bearer` headers."
      ]
    },
    {
      "title": "5. Next Steps",
      "list": [
        "[Security Suite](/docs/security) — Configure `csrf()`, `cors()`, and `rateLimit()`.",
        "[Testing Guide](/docs/testing) — Test guarded endpoints using `app.handle()`."
      ]
    }
  ]
};

export default doc;
