# RovixJS HTTP Engine & Radix Routing

**Framework:** RovixJS (`@rovixjs/router`, `@rovixjs/http`, `@rovixjs/node`)  
**Audience:** All backend engineers building web endpoints, APIs, and microservices  
**Prerequisites:** RESTful API concepts, HTTP request methods, and async JavaScript  
**Verification:** Verified against HTTP & Router runtime fixture (`project:http-routing-middleware`, 11/11 assertions) and `tests/router.test.ts` (44 tests)  

---

## 1. Overview — The Dual Radix-Tree Architecture

At the heart of RovixJS is a custom, high-throughput routing engine. Most Node.js routers rely on compiled regular expressions (such as `path-to-regexp`), which re-evaluate regex expressions linearly for every incoming request. As application routes grow, routing latency degrades.

RovixJS solves this with a **Dual Radix-Tree Routing Engine**:

```
                                  [Incoming Request]
                                          │
                                     (Path Lookup)
                                          │
                  ┌───────────────────────┴───────────────────────┐
                  ▼                                               ▼
          [Literal Hash Map]                              [Radix Prefix Tree]
      Static paths (/health, /api)                    Dynamic & Parametric paths
        Direct O(1) Map dispatch                         (/users/:id, /static/*)
           Average ~2.0 µs                                  Average ~2.4 µs
```

1. **Literal Hash Map**: Static paths without parameters are stored directly in a JavaScript `Map`. Lookup is strictly $O(1)$, resolving in sub-microsecond time (~2.0 µs).
2. **Radix Prefix Tree**: Routes containing parameters (`/users/:userId/orders/:orderId`) or wildcards (`/assets/*`) are compiled into a compact prefix tree, evaluating segments in deterministic order without regex backtracking.

---

## 2. Basic Route Registration

Create a router using `createRouter()` and register standard HTTP verbs:

```typescript
import { createRouter } from "@rovixjs/router";
import { jsonResponse, textResponse, emptyResponse } from "@rovixjs/http";
import type { NodeHttpRequest } from "@rovixjs/node";

export const router = createRouter<NodeHttpRequest>((r) => {
  // GET endpoint
  r.get("/api/v1/ping", async () => {
    return textResponse("pong");
  });

  // POST endpoint
  r.post("/api/v1/items", async (req) => {
    return jsonResponse({ success: true }, 201);
  });

  // PUT endpoint
  r.put("/api/v1/items/:id", async (req, ctx) => {
    const itemId = ctx?.params?.["id"];
    return jsonResponse({ updated: itemId });
  });

  // DELETE endpoint returning 204 No Content
  r.delete("/api/v1/items/:id", async () => {
    return emptyResponse(204);
  });
});
```

---

## 3. Parametric Routes & Wildcards

### 3.1. Single and Multi-Parameter Routes
Parameters are prefixed with a colon (`:paramName`):

```typescript
// Single parameter
r.get("/api/users/:userId", async (req, ctx) => {
  const userId = ctx?.params?.["userId"];
  return jsonResponse({ userId });
});

// Multiple parameters
r.get("/api/orgs/:orgId/teams/:teamId", async (req, ctx) => {
  const orgId = ctx?.params?.["orgId"];
  const teamId = ctx?.params?.["teamId"];
  return jsonResponse({ orgId, teamId });
});
```

### 3.2. Wildcard (Catch-All) Routes
Catch-all routes use an asterisk (`*`):

```typescript
r.get("/static/*", async (req, ctx) => {
  // Wildcard segment captures the remaining URL path
  const wildcardPath = ctx?.params?.["*"] || "";
  return jsonResponse({ assetPath: wildcardPath });
});
```

---

## 4. Route Groups & Scoped Middleware

Route groups allow prefixing common paths and applying shared middleware stacks across a family of endpoints:

```typescript
r.group(
  {
    prefix: "/api/v1",
    middleware: [authMiddleware, auditMiddleware],
  },
  (api) => {
    // Endpoints here inherit prefix "/api/v1" and execute auth + audit middleware
    api.get("/users", async () => jsonResponse([]));
    api.get("/orders", async () => jsonResponse([]));

    // Nested Route Group: "/api/v1/admin"
    api.group(
      {
        prefix: "/admin",
        middleware: [requireAdminRole],
      },
      (admin) => {
        admin.get("/metrics", async () => jsonResponse({ cpu: 0.12 }));
      }
    );
  }
);
```

---

## 5. Onion Middleware Pipeline (`composeMiddleware`)

RovixJS middleware follows the classic **Onion Model**:

```
[Request Ingress] ──> [Middleware 1 (Pre)] ──> [Middleware 2 (Pre)] ──> [Handler]
                                                                            │
[Response Egress] <── [Middleware 1 (Post)] <── [Middleware 2 (Post)] <─────┘
```

### Example: Timing Header Middleware
```typescript
import type { HttpMiddleware, HttpResponse } from "@rovixjs/http";

export const timingMiddleware: HttpMiddleware<any, HttpResponse> = async (ctx, next) => {
  const start = performance.now();
  
  // Yield execution to the next middleware or route handler
  const response = await next();
  
  const duration = (performance.now() - start).toFixed(2);
  
  // Mutate or return augmented response headers
  return {
    ...response,
    headers: {
      ...response.headers,
      "x-response-time": `${duration}ms`,
    },
  };
};
```

### The `MiddlewareContinuationError` Guarantee:
If a middleware accidentally calls `next()` more than once, RovixJS throws `MiddlewareContinuationError`:
```typescript
// ❌ Double next() bug:
const badMiddleware = async (ctx, next) => {
  await next();
  await next(); // Throws MiddlewareContinuationError immediately!
};
```

---

## 6. Controller Action Mapping (`defineController`)

For large applications using Object-Oriented design, controllers encapsulate route actions cleanly:

```typescript
import { defineController } from "@rovixjs/router";
import { jsonResponse } from "@rovixjs/http";

export class ProductsController {
  async list() {
    return jsonResponse([{ id: 1, name: "Widget" }]);
  }

  async get(req: any, ctx: any) {
    return jsonResponse({ id: ctx.params.id, name: "Widget" });
  }
}

// Declarative route binding
export const productsControllerDef = defineController({
  prefix: "/api/products",
  actions: {
    list: { method: "GET", path: "/", handler: "list" },
    get: { method: "GET", path: "/:id", handler: "get" },
  },
});

// Register into router
router.registerController(productsControllerDef);
```

---

## 7. Standard HTTP Response Builders

RovixJS provides pre-built, type-safe response factories:

| Function | HTTP Status | Content-Type Header | Usage Example |
|---|---|---|---|
| `jsonResponse(data, init?)` | 200 (or custom) | `application/json; charset=utf-8` | `jsonResponse({ user }, 201)` |
| `textResponse(text, init?)` | 200 (or custom) | `text/plain; charset=utf-8` | `textResponse("OK")` |
| `htmlResponse(html, init?)` | 200 (or custom) | `text/html; charset=utf-8` | `htmlResponse("<h1>Title</h1>")` |
| `emptyResponse(init?)` | 204 (or custom) | *None* | `emptyResponse(204)` |
| `redirectResponse(url, init?)`| 302 (or custom) | `Location: <url>` | `redirectResponse("/login", 303)` |

---

## 8. Route Conflict Detection at Startup

To prevent ambiguous routes or accidental overrides, RovixJS validates the entire route graph during registration:
- Registering duplicate static routes (`/api/users` twice) throws `RouteConflictError`.
- Registering conflicting parameter names on the same segment path throws `RouteConflictError`.

This ensures routing errors are discovered during testing rather than during client request execution.

---

## 9. Next Steps

- Learn how incoming payloads are parsed in [Request Body Parsing & Forms](./REQUEST_BODY_PARSING.md).
- Validate request inputs with [Validation & Standard Schema v1](../validation/VALIDATION.md).
