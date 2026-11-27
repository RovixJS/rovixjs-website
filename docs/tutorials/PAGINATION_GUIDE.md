# Query Parameter Pagination, Sorting & Filtering Guide

**Framework Packages:** `@rovixjs-internal/http`, `@rovixjs-internal/router`, `@rovixjs-internal/validation`, `@rovixjs-internal/node`
**Audience:** Backend Developers
**Level:** Intermediate
**Prerequisites:** [HTTP & Routing](../http-routing/HTTP_AND_ROUTING.md), [Validation & Standard Schema](../validation/VALIDATION.md)
**Related Guides:** [Complete Users CRUD Tutorial](./CRUD_TUTORIAL.md)

---

## 1. Learn: Bounding Collections & Preventing SQL Sort Injection

Unbounded list endpoints return entire tables at once, causing memory spikes and slow SQL queries. Production list APIs enforce:

1. Clamped `page` (`>= 1`) and `limit` (`1–100`) bounds.
2. Strict allowlists for `sort` column names and `order` directions (`"asc" | "desc"`) to prevent SQL injection.
3. Structured validation using `createValidationMiddleware({ query })` and typed retrieval via `getValidatedData(ctx)`.

---

## 2. Build: Validated Pagination Middleware & Endpoint

**File:** `src/pagination-app.ts`

```ts
import { createHttpErrorHandler } from "@rovixjs-internal/http";
import { createNodeHttpApplication, type NodeHttpRequest } from "@rovixjs-internal/node";
import type { RouteContext } from "@rovixjs-internal/router";
import { createValidationMiddleware, getValidatedData, type ValidationSchema } from "@rovixjs-internal/validation";

export const ALLOWED_SORT_FIELDS = ["createdAt", "price", "title"] as const;
export type SortField = (typeof ALLOWED_SORT_FIELDS)[number];

export interface PaginationQuery {
  readonly page: number;
  readonly limit: number;
  readonly sort: SortField;
  readonly order: "asc" | "desc";
  readonly category?: string | undefined;
}

export const PaginationQuerySchema: ValidationSchema<unknown, PaginationQuery> = {
  validate(value) {
    const q = (value ?? {}) as Record<string, string | readonly string[] | undefined>;
    const rawPage = Array.isArray(q["page"]) ? q["page"][0] : q["page"];
    const rawLimit = Array.isArray(q["limit"]) ? q["limit"][0] : q["limit"];
    const rawSort = (Array.isArray(q["sort"]) ? q["sort"][0] : q["sort"]) ?? "createdAt";
    const rawOrder = (Array.isArray(q["order"]) ? q["order"][0] : q["order"]) ?? "desc";
    const rawCategory = Array.isArray(q["category"]) ? q["category"][0] : q["category"];

    if (!(ALLOWED_SORT_FIELDS as readonly string[]).includes(rawSort)) {
      return {
        success: false,
        issues: [{ path: ["sort"], message: `sort must be one of: ${ALLOWED_SORT_FIELDS.join(", ")}` }],
      };
    }
    if (rawOrder !== "asc" && rawOrder !== "desc") {
      return {
        success: false,
        issues: [{ path: ["order"], message: "order must be 'asc' or 'desc'" }],
      };
    }

    const page = Math.max(1, Number.parseInt(rawPage ?? "1", 10) || 1);
    const limit = Math.min(100, Math.max(1, Number.parseInt(rawLimit ?? "20", 10) || 20));

    return {
      success: true,
      data: {
        page,
        limit,
        sort: rawSort as SortField,
        order: rawOrder,
        category: typeof rawCategory === "string" && rawCategory.trim() ? rawCategory.trim() : undefined,
      },
    };
  },
};

export const app = createNodeHttpApplication({
  http: {
    handleRequestError: createHttpErrorHandler(),
  },
  routes: (r) => {
    r.get(
      "/api/products",
      { middleware: [createValidationMiddleware({ query: PaginationQuerySchema })] },
      (ctx: RouteContext<NodeHttpRequest>) => {
        const { query } = getValidatedData<{ query: PaginationQuery }>(ctx);
        const offset = (query.page - 1) * query.limit;

        const total = 55;
        const totalPages = Math.max(1, Math.ceil(total / query.limit));

        return ctx.json({
          data: [],
          meta: { offset, sort: query.sort, order: query.order },
          pagination: {
            page: query.page,
            limit: query.limit,
            total,
            totalPages,
            hasNextPage: query.page < totalPages,
            hasPrevPage: query.page > 1,
          },
        });
      },
    );
  },
});
```

### Run & Verify Pagination Bounds + Error Payload

**File:** `src/pagination-verify.ts`

```ts
import assert from "node:assert/strict";
import { app } from "./pagination-app.js";

const addr = await app.listen(0, "127.0.0.1");
const baseUrl = `http://${addr.host}:${String(addr.port)}`;

try {
  const okRes = await fetch(`${baseUrl}/api/products?page=2&limit=10&sort=price&order=asc`);
  assert.equal(okRes.status, 200);
  const okBody = (await okRes.json()) as {
    meta: { offset: number; sort: string; order: string };
    pagination: { page: number; totalPages: number; hasNextPage: boolean; hasPrevPage: boolean };
  };
  assert.equal(okBody.meta.offset, 10);
  assert.equal(okBody.pagination.totalPages, 6);
  assert.equal(okBody.pagination.hasNextPage, true);
  assert.equal(okBody.pagination.hasPrevPage, true);

  const badRes = await fetch(`${baseUrl}/api/products?sort=drop_table`);
  assert.equal(badRes.status, 400);
  const badBody = (await badRes.json()) as { code: string };
  assert.equal(badBody.code, "ROVIX_VALIDATION_ERROR");
  console.log("Pagination allowlist & RFC 7807 validation verified cleanly!");
} finally {
  await app.shutdown();
}
```

---

## 3. Verify & Inspect RFC 7807 Invalid Query Output

```bash
curl "http://127.0.0.1:3000/api/products?page=2&limit=10&sort=price&order=asc"
curl -i "http://127.0.0.1:3000/api/products?sort=drop_table"
```

An allowlist mismatch returns `ValidationError` (`400 Bad Request`, `application/problem+json`):

```json
{
  "type": "https://rovixjs.dev/errors/400",
  "title": "Bad Request",
  "status": 400,
  "detail": "Validation failed at 'query.sort': sort must be one of: createdAt, price, title",
  "instance": "/api/products",
  "code": "ROVIX_VALIDATION_ERROR"
}
```

---

## 4. Common Mistakes & Next Steps

- **Passing `(req, ctx)` to handlers**: Route handlers take single-argument `(ctx)`.
- **Assuming `createNodeHttpApplication({ router })` accepts an `HttpRouter`**: `options.router` takes `RouterOptions` (`{ trailingSlash, methodNotAllowed, autoHead }`); mount routes via `options.routes` or `app.get(...)`.
- [Validation & Standard Schema](../validation/VALIDATION.md)
- [Database Error Translation](./DATABASE_ERROR_TRANSLATION_GUIDE.md)
