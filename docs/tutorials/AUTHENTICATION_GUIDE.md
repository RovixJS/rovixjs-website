# Authentication & Role-Based Authorization Guard Guide

**Framework Package:** `@rovixjs/http`, `@rovixjs/router`, `@rovixjs/node`  
**Audience:** Backend Developers, API Engineers, Security Engineers  
**Level:** Intermediate to Advanced  
**Prerequisites:** Node.js `>=20.18.0`, familiarity with JWT (JSON Web Tokens) or session tokens.  
**Related Guides:** [Defense-in-Depth Security Suite](../security/SECURITY.md), [HTTP Server & Radix Routing](../http-routing/HTTP_AND_ROUTING.md)  

---

## 1. What Is This & Why Does It Exist?

Web APIs must authenticate the identity of incoming callers and authorize access to restricted resources based on caller roles (e.g., `user`, `editor`, `admin`).

### RovixJS Architecture Philosophy: No Proprietary Monoliths
Unlike full-stack frameworks that bundle heavyweight proprietary identity modules or impose opinionated database user schemas, RovixJS follows **ADR-001 (Zero Decorators)** and **ADR-029 (Standard ECMAScript)**:
1. RovixJS does not force a magic authentication framework on your application.
2. Instead, RovixJS provides ultra-fast, transport-neutral **onion middleware composition**, typed request contexts (`ctx.state`), and built-in **RFC 7807 Problem Details** (`UnauthorizedError`, `ForbiddenError`).
3. You implement authentication as a clean, composable middleware guard that integrates with any identity provider: Supabase, Auth0, Clerk, Firebase, or self-hosted JWTs.

---

## 2. Architecture & Design Principles

```text
Incoming HTTP Request (Bearer Header)
  │
  ▼
[authGuard Middleware] ─── (Missing / Invalid Token) ──► 401 Unauthorized (RFC 7807)
  │ Valid Token
  ▼ (Attaches user identity to ctx.state.user)
[requireRoles("admin")] ── (Insufficient Role) ───────► 403 Forbidden (RFC 7807)
  │ Sufficient Role
  ▼
[Route Controller Handler]
```

### Key Responsibilities:
- **Authentication Guard (`authGuard`)**: Inspects the `Authorization` header, verifies the token signature, and attaches the decoded caller identity to `ctx.state.user`. If the token is missing or invalid, it throws `UnauthorizedError` (`HTTP 401`).
- **Role Guard Factory (`requireRoles`)**: Inspects `ctx.state.user.role`. If the user lacks the required role, it throws `ForbiddenError` (`HTTP 403`).
- **RFC 7807 Compliance**: Both errors automatically serialize to standard Problem Details envelopes with client-safe messages and correlation IDs.

---

## 3. Recommended Folder Structure

```text
src/
├── features/
│   ├── auth/
│   │   ├── auth.types.ts       # User identity and token interfaces
│   │   ├── auth.guard.ts       # Authentication middleware guard
│   │   ├── roles.guard.ts      # Role-based authorization guard factory
│   │   └── token.service.ts    # Token verification service
│   └── billing/
│       ├── billing.controller.ts
│       └── billing.feature.ts
└── server.ts
```

---

## 4. Complete Implementation

### Step 1: Declare Auth Types (`src/features/auth/auth.types.ts`)

```typescript
export interface AuthUser {
  readonly id: string;
  readonly email: string;
  readonly role: "user" | "editor" | "admin";
  readonly permissions: readonly string[];
}

// Extend RouteContext state interface for type safety
declare module "@rovixjs/http" {
  interface RequestState {
    user?: AuthUser;
  }
}
```

### Step 2: Implement the Authentication Guard (`src/features/auth/auth.guard.ts`)

```typescript
import { UnauthorizedError } from "@rovixjs/http";
import type { HttpMiddleware } from "@rovixjs/http";
import type { AuthUser } from "./auth.types.js";

export interface TokenVerifier {
  verify(token: string): Promise<AuthUser>;
}

export function createAuthGuard(verifier: TokenVerifier): HttpMiddleware {
  return async (req, ctx, next) => {
    const authHeader = req.headers["authorization"];

    if (!authHeader || typeof authHeader !== "string") {
      throw new UnauthorizedError("Missing Authorization header in request.");
    }

    const parts = authHeader.split(" ");
    if (parts.length !== 2 || parts[0]?.toLowerCase() !== "bearer") {
      throw new UnauthorizedError("Malformed Authorization header. Format: 'Bearer <token>'.");
    }

    const token = parts[1];
    if (!token) {
      throw new UnauthorizedError("Bearer token is empty.");
    }

    try {
      const user = await verifier.verify(token);
      // Attach verified user identity to request context state
      ctx.state.user = Object.freeze(user);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Invalid or expired token";
      throw new UnauthorizedError(`Authentication failed: ${message}`);
    }

    return next();
  };
}
```

### Step 3: Implement Role-Based Authorization Guard (`src/features/auth/roles.guard.ts`)

```typescript
import { ForbiddenError, UnauthorizedError } from "@rovixjs/http";
import type { HttpMiddleware } from "@rovixjs/http";
import type { AuthUser } from "./auth.types.js";

export function requireRoles(...allowedRoles: readonly AuthUser["role"][]): HttpMiddleware {
  return async (req, ctx, next) => {
    const user = ctx.state.user;

    if (!user) {
      throw new UnauthorizedError("Authentication required before evaluating roles.");
    }

    if (!allowedRoles.includes(user.role)) {
      throw new ForbiddenError(
        `Access forbidden. Role '${user.role}' does not have required permissions [${allowedRoles.join(", ")}].`
      );
    }

    return next();
  };
}
```

### Step 4: Protect Routes and Route Groups (`src/server.ts`)

```typescript
import { createNodeHttpApplication } from "@rovixjs/node";
import { createRouter } from "@rovixjs/router";
import { jsonResponse } from "@rovixjs/http";
import { createAuthGuard } from "./features/auth/auth.guard.js";
import { requireRoles } from "./features/auth/roles.guard.js";

// Dummy token verifier (integrate with JWT verify or database session)
const tokenVerifier = {
  async verify(token: string) {
    if (token === "admin-secret-token") {
      return { id: "usr_admin", email: "admin@rovixjs.org", role: "admin" as const, permissions: ["*"] };
    }
    if (token === "user-secret-token") {
      return { id: "usr_standard", email: "user@rovixjs.org", role: "user" as const, permissions: ["read"] };
    }
    throw new Error("Token signature verification failed");
  },
};

const authGuard = createAuthGuard(tokenVerifier);

const router = createRouter((r) => {
  // Public endpoint
  r.get("/api/public", async () => {
    return jsonResponse({ message: "Publicly accessible endpoint" });
  });

  // Protected route group: requires authenticated user
  r.group("/api/account", { middleware: [authGuard] }, (acc) => {
    acc.get("/profile", async (req, ctx) => {
      return jsonResponse({
        message: "Protected user profile",
        user: ctx.state.user,
      });
    });
  });

  // Admin route group: requires authenticated admin role
  r.group("/api/admin", { middleware: [authGuard, requireRoles("admin")] }, (admin) => {
    admin.get("/metrics", async () => {
      return jsonResponse({
        systemStatus: "healthy",
        activeTenants: 42,
      });
    });
  });
});

export const app = createNodeHttpApplication({ router });
```

---

## 5. Testing with cURL

### 1. Anonymous Access to Protected Route (HTTP 401)
```bash
curl -i http://localhost:3000/api/account/profile
```
**Response (HTTP 401 Unauthorized):**
```json
{
  "type": "https://rovixjs.org/errors/unauthorized",
  "title": "Unauthorized",
  "status": 401,
  "code": "ROVIX_UNAUTHORIZED",
  "detail": "Missing Authorization header in request.",
  "instance": "/api/account/profile"
}
```

### 2. Standard User Access to Admin Route (HTTP 403)
```bash
curl -i -H "Authorization: Bearer user-secret-token" http://localhost:3000/api/admin/metrics
```
**Response (HTTP 403 Forbidden):**
```json
{
  "type": "https://rovixjs.org/errors/forbidden",
  "title": "Forbidden",
  "status": 403,
  "code": "ROVIX_FORBIDDEN",
  "detail": "Access forbidden. Role 'user' does not have required permissions [admin].",
  "instance": "/api/admin/metrics"
}
```

### 3. Authorized Admin Access (HTTP 200)
```bash
curl -i -H "Authorization: Bearer admin-secret-token" http://localhost:3000/api/admin/metrics
```
**Response (HTTP 200 OK):**
```json
{
  "systemStatus": "healthy",
  "activeTenants": 42
}
```

---

## 6. Common Mistakes to Avoid

1. **Mutating `ctx.state` with Unchecked Properties**:
   - ❌ *Mistake*: Attaching unvalidated user input directly to `ctx.state`.
   - ✅ *Fix*: Always validate and deeply freeze decoded token claims using `Object.freeze()`.
2. **Timing Attacks on Static Tokens**:
   - ❌ *Mistake*: Comparing tokens with standard string equality (`token === secret`), which leaks length and character timing.
   - ✅ *Fix*: Use `crypto.timingSafeEqual()` from Node.js `node:crypto` for API key or constant comparison.
3. **Swallowing Verification Errors**:
   - ❌ *Mistake*: Catching token verification errors and silently returning `next()`.
   - ✅ *Fix*: Always throw `UnauthorizedError` so the pipeline terminates immediately.

---

## 7. Next Steps

- Explore the [Defense-in-Depth Security Suite](../security/SECURITY.md) for CSRF, CSP nonces, and rate limiting.
- Review [HTTP Server & Radix Routing](../http-routing/HTTP_AND_ROUTING.md) for route grouping options.
- Follow the [Complete Users CRUD Master Tutorial](../tutorials/CRUD_TUTORIAL.md).
