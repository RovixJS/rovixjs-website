# Authentication & Role-Based Authorization Guards

**Framework Packages:** `@rovixjs/http`, `@rovixjs/router`, `@rovixjs/security`, `@rovixjs/node`  
**Audience:** Backend Developers, Security Engineers  
**Level:** Intermediate  
**Prerequisites:** [HTTP Server & Dual Radix Routing](../http-routing/HTTP_AND_ROUTING.md), [Security Suite](../security/SECURITY.md)  
**Related Guides:** [Logging & Error Handling](../observability/LOGGING_AND_ERRORS.md), [Complete Users CRUD Tutorial](./CRUD_TUTORIAL.md)

---

## 1. What Is This & Why Does It Exist?

RovixJS does not ship an opaque authentication package (`@rovixjs/auth` is **Planned / Deferred**). Instead, authentication and RBAC authorization are implemented cleanly as typed `HttpMiddleware` functions (`(ctx, next) => ...`) that verify credentials, attach user claims to per-request `ctx.state`, and throw `UnauthorizedError` (`401`) or `ForbiddenError` (`403`).

---

## 2. Implementing Stateless Bearer Auth & Role Guards

Notice every middleware takes **two** parameters `(ctx, next)`, and every route handler takes **one** parameter `(ctx)`:

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";
import { createNodeHttpApplication } from "@rovixjs/node";
import { ForbiddenError, UnauthorizedError, type HttpMiddleware } from "@rovixjs/http";
import type { NodeHttpRequest } from "@rovixjs/node";
import type { RouteContext } from "@rovixjs/router";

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

---

## 3. RFC 7807 Responses for Auth Failures

When `authGuard` or `requireRole` throws `UnauthorizedError` or `ForbiddenError`, `createHttpErrorHandler` returns:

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

*(Notice `ctx.state` is a fresh `Object.create(null)` dictionary per request, preventing cross-request contamination and prototype pollution.)*

---

## 4. Common Mistakes to Avoid

- **Writing `(req, ctx, next)` in middleware**: RovixJS middleware signatures take `(ctx, next)`.
- **Adding `csrf()` to stateless Bearer APIs**: Double Submit Cookie CSRF (`@rovixjs/security`) protects cookie-authenticated browser sessions, not `Authorization: Bearer` headers.

---

## 5. Next Steps

- [Security Suite](../security/SECURITY.md) — Configure `csrf()`, `cors()`, and `rateLimit()`.
- [Testing Guide](../operations/TESTING.md) — Test guarded endpoints using `app.handle()`.
