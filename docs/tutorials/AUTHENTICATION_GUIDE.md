# Authentication & Role-Based Authorization Guards

**Framework Packages:** `@rovixjs-internal/http`, `@rovixjs-internal/router`, `@rovixjs-internal/security`, `@rovixjs-internal/node`
**Audience:** Backend Developers, Security Engineers
**Level:** Intermediate
**Prerequisites:** [HTTP & Routing](../http-routing/HTTP_AND_ROUTING.md), [Security Suite](../security/SECURITY.md)
**Related Guides:** [Logging & Error Correlation](../observability/LOGGING_AND_ERRORS.md), [Complete Users CRUD Tutorial](./CRUD_TUTORIAL.md)

---

## 1. Learn: Middleware Guards Without Package Overhead

RovixJS does not ship a proprietary authentication framework (`@rovixjs/auth` is **Planned / Deferred**). Instead, authentication and RBAC authorization run cleanly as typed `HttpMiddleware` functions (`(ctx, next) => ...`) that verify credentials, attach user claims to per-request `ctx.state`, and throw `UnauthorizedError` (`401`) or `ForbiddenError` (`403`).

---

## 2. Build: Stateless HMAC Bearer Auth & Role Guards

Notice every middleware takes **two** parameters `(ctx, next)`, and every route handler takes **one** parameter `(ctx)`:

**File:** `src/auth-app.ts`

```ts
import { createHmac, timingSafeEqual } from "node:crypto";
import {
  ForbiddenError,
  UnauthorizedError,
  createHttpErrorHandler,
  type HttpMiddleware,
} from "@rovixjs-internal/http";
import { createNodeHttpApplication, type NodeHttpRequest } from "@rovixjs-internal/node";
import type { RouteContext } from "@rovixjs-internal/router";

export interface AuthUser {
  readonly sub: string;
  readonly role: "admin" | "member" | "guest";
}

function verifySignedToken(token: string, secret: string): AuthUser {
  const parts = token.split(".");
  if (parts.length !== 2) {
    throw new UnauthorizedError("Malformed authorization token.");
  }
  const [payloadB64, signatureB64] = parts as [string, string];
  const expectedSig = createHmac("sha256", secret).update(payloadB64).digest();
  const actualSig = Buffer.from(signatureB64, "base64url");
  if (actualSig.length !== expectedSig.length || !timingSafeEqual(actualSig, expectedSig)) {
    throw new UnauthorizedError("Invalid token signature.");
  }
  const parsed = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8")) as AuthUser;
  if (!parsed || typeof parsed.sub !== "string") {
    throw new UnauthorizedError("Invalid token claims.");
  }
  return parsed;
}

export function authGuard(secret: string): HttpMiddleware<RouteContext<NodeHttpRequest>> {
  return async (ctx, next) => {
    const authHeader = ctx.getHeader("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new UnauthorizedError("Missing Bearer authorization header.");
    }
    const token = authHeader.slice(7).trim();
    if (token.length === 0) {
      throw new UnauthorizedError("Bearer token must not be empty.");
    }
    ctx.state["user"] = verifySignedToken(token, secret);
    return next();
  };
}

export function requireRole(
  ...allowedRoles: readonly AuthUser["role"][]
): HttpMiddleware<RouteContext<NodeHttpRequest>> {
  return async (ctx, next) => {
    const user = ctx.state["user"] as AuthUser | undefined;
    if (!user) {
      throw new UnauthorizedError("Authentication context is missing.");
    }
    if (!allowedRoles.includes(user.role)) {
      throw new ForbiddenError(
        `Role '${user.role}' lacks permission for this endpoint.`,
      );
    }
    return next();
  };
}

export function createProtectedApp(signingSecret: string) {
  return createNodeHttpApplication({
    http: {
      handleRequestError: createHttpErrorHandler(),
    },
    routes: (r) => {
      r.get("/health", (ctx) => ctx.json({ status: "ok" }));

      r.group("/api/account", { middleware: [authGuard(signingSecret)] }, (acc) => {
        acc.get("/profile", (ctx) => {
          const user = ctx.state["user"] as AuthUser;
          return ctx.json({ user });
        });

        acc.delete("/purge", { middleware: [requireRole("admin")] }, (ctx) => {
          const user = ctx.state["user"] as AuthUser;
          return ctx.json({ purgedBy: user.sub });
        });
      });
    },
  });
}
```

### Verify with Ephemeral HTTP Assertions

**File:** `src/auth-verify.ts`

```ts
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { createProtectedApp, type AuthUser } from "./auth-app.js";

function signToken(claims: AuthUser, secret: string): string {
  const payloadB64 = Buffer.from(JSON.stringify(claims), "utf8").toString("base64url");
  const sigB64 = createHmac("sha256", secret).update(payloadB64).digest("base64url");
  return `${payloadB64}.${sigB64}`;
}

const SECRET = "test-signing-secret";
const app = createProtectedApp(SECRET);
const addr = await app.listen(0, "127.0.0.1");
const baseUrl = `http://${addr.host}:${String(addr.port)}`;

try {
  const unauthRes = await fetch(`${baseUrl}/api/account/profile`);
  assert.equal(unauthRes.status, 401);

  const memberToken = signToken({ sub: "user-1", role: "member" }, SECRET);
  const profileRes = await fetch(`${baseUrl}/api/account/profile`, {
    headers: { authorization: `Bearer ${memberToken}` },
  });
  assert.equal(profileRes.status, 200);

  const deniedRes = await fetch(`${baseUrl}/api/account/purge`, {
    method: "DELETE",
    headers: { authorization: `Bearer ${memberToken}` },
  });
  assert.equal(deniedRes.status, 403);

  const adminToken = signToken({ sub: "admin-1", role: "admin" }, SECRET);
  const purgedRes = await fetch(`${baseUrl}/api/account/purge`, {
    method: "DELETE",
    headers: { authorization: `Bearer ${adminToken}` },
  });
  assert.equal(purgedRes.status, 200);
  console.log("Authentication & RBAC guards verified cleanly!");
} finally {
  await app.shutdown();
}
```

---

## 3. Understand: RFC 7807 Auth Error Payloads

When `authGuard` or `requireRole` throws `UnauthorizedError` or `ForbiddenError`, `createHttpErrorHandler` responds cleanly with:

- **401 Unauthorized**:

```json
{
  "type": "https://rovixjs.dev/errors/401",
  "title": "Unauthorized",
  "status": 401,
  "detail": "Missing Bearer authorization header.",
  "instance": "/api/account/profile",
  "code": "ROVIX_HTTP_UNAUTHORIZED",
  "correlationId": "f19d74c2-..."
}
```

- **403 Forbidden**:

```json
{
  "type": "https://rovixjs.dev/errors/403",
  "title": "Forbidden",
  "status": 403,
  "detail": "Role 'member' lacks permission for this endpoint.",
  "instance": "/api/account/purge",
  "code": "ROVIX_HTTP_FORBIDDEN",
  "correlationId": "a72c83f1-..."
}
```

*(Note: `ctx.state` initializes a fresh `Object.create(null)` dictionary per request, isolating request claims and blocking prototype pollution.)*

---

## 4. Common Mistakes & Verify

- **Writing `(req, ctx, next)` in middleware**: RovixJS middleware receives `(ctx, next)`.
- **Applying `csrf()` to stateless Bearer APIs**: Double Submit Cookie CSRF (`@rovixjs-internal/security`) protects cookie-authenticated browser sessions rather than stateless `Authorization: Bearer` headers.
- **Verification Exercise**: Boot `createProtectedApp("test-secret")` on `listen(0, "127.0.0.1")`, verify unauthenticated `GET /api/account/profile` returns `401`, and verify a signed `{ sub: "u1", role: "member" }` token returns `200` on `/profile` and `403` on `/purge`.

---

## 5. Next Steps

- [Security Suite](../security/SECURITY.md) — Configure `csrf()`, `cors()`, and `rateLimit()`.
- [Testing Guide](../operations/TESTING.md) — Test guarded routes cleanly via ephemeral HTTP sockets or `app.handle()`.
