# Query Parameter Pagination, Sorting & Filtering Guide

**Framework Packages:** `@rovixjs/http`, `@rovixjs/router`, `@rovixjs/validation`, `@rovixjs/node`  
**Audience:** Backend Developers  
**Level:** Intermediate  
**Prerequisites:** [HTTP Server & Dual Radix Routing](../http-routing/HTTP_AND_ROUTING.md), [Validation & Standard Schema](../validation/VALIDATION.md)  
**Related Guides:** [Complete Users CRUD Tutorial](./CRUD_TUTORIAL.md)

---

## 1. What Is This & Why Does It Exist?

Unbounded list endpoints return entire tables at once, causing high memory usage and slow SQL queries. Production list APIs need:
1. Capped `page` and `limit` bounds.
2. Allowlisted `sort` fields and `order` directions (`"asc" | "desc"`) to prevent SQL injection.
3. Structured validation using `@rovixjs/validation` + typed `RouteContext` query helpers (`ctx.query`, `ctx.queryString`, `ctx.getQuery(name)`).

---

## 2. Complete Validated Pagination Implementation

Use `createValidationMiddleware({ query: ... })` and `getValidatedData<{ query: PaginationQuery }>(ctx)` alongside single-argument `(ctx)` handlers (`createNodeHttpApplication`):

```typescript
import { createNodeHttpApplication } from "@rovixjs/node";
import type { NodeHttpRequest } from "@rovixjs/node";
import type { RouteContext } from "@rovixjs/router";
import { createValidationMiddleware, getValidatedData, type ValidationSchema } from "@rovixjs/validation";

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
  routes: (r) => {
    r.get(
      "/api/products",
      { middleware: [createValidationMiddleware({ query: PaginationQuerySchema })] },
      (ctx: RouteContext<NodeHttpRequest>) => {
        const { query } = getValidatedData<{ query: PaginationQuery }>(ctx);
        const offset = (query.page - 1) * query.limit;

        // Replace with real ORM query (e.g., Drizzle .limit(query.limit).offset(offset))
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

---

## 3. Verification & Invalid Query Error Format

```bash
curl "http://127.0.0.1:3000/api/products?page=2&limit=10&sort=price&order=asc"
curl -i "http://127.0.0.1:3000/api/products?sort=drop_table"
```

An invalid `sort` key triggers `ValidationError` (`400 Bad Request`, `application/problem+json`):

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

## 4. Common Mistakes to Avoid

- **Passing `(req, ctx)` to route callbacks**: Use single-argument `(ctx)`.
- **Assuming `createNodeHttpApplication({ router })` takes an `HttpRouter` instance**: `options.router` on `createNodeHttpApplication` accepts `RouterOptions` (like `{ trailingSlash, methodNotAllowed }`); register routes via `options.routes` or `app.get(...)` (or use `createNodeHttpServer({ handler: router.handle })` when manually creating an `HttpRouter`).

---

## 5. Next Steps

- [Validation & Standard Schema](../validation/VALIDATION.md)
- [Database Error Translation](./DATABASE_ERROR_TRANSLATION_GUIDE.md)
