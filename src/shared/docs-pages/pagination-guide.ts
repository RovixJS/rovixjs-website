// AUTO-GENERATED from docs/tutorials/PAGINATION_GUIDE.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "pagination-guide",
  "title": "Pagination, Sorting & Filtering",
  "section": "Tutorials",
  "description": "Validated query pagination bounds, allowlisted sort fields to prevent SQL injection, and uniform paginated JSON responses.",
  "keywords": [
    "pagination",
    "sorting",
    "filtering",
    "query",
    "createValidationMiddleware"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-what-is-this-&-why-does-it-exist",
      "text": "1. What Is This & Why Does It Exist?",
      "level": 2
    },
    {
      "id": "2-complete-validated-pagination-implementation",
      "text": "2. Complete Validated Pagination Implementation",
      "level": 2
    },
    {
      "id": "3-verification-&-invalid-query-error-format",
      "text": "3. Verification & Invalid Query Error Format",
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
      "text": "Unbounded list endpoints return entire tables at once, causing high memory usage and slow SQL queries. Production list APIs need:",
      "list": [
        "Capped `page` and `limit` bounds.",
        "Allowlisted `sort` fields and `order` directions (`\"asc\" | \"desc\"`) to prevent SQL injection.",
        "Structured validation using `@rovixjs/validation` + typed `RouteContext` query helpers (`ctx.query`, `ctx.queryString`, `ctx.getQuery(name)`)."
      ]
    },
    {
      "title": "2. Complete Validated Pagination Implementation",
      "text": "Use `createValidationMiddleware({ query: ... })` and `getValidatedData<{ query: PaginationQuery }>(ctx)` alongside single-argument `(ctx)` handlers (`createNodeHttpApplication`):",
      "code": {
        "id": "pagination-guide-code-1",
        "language": "typescript",
        "filename": "pagination-guide-1.ts",
        "content": "import { createNodeHttpApplication } from \"@rovixjs/node\";\nimport type { NodeHttpRequest } from \"@rovixjs/node\";\nimport type { RouteContext } from \"@rovixjs/router\";\nimport { createValidationMiddleware, getValidatedData, type ValidationSchema } from \"@rovixjs/validation\";\n\nexport const ALLOWED_SORT_FIELDS = [\"createdAt\", \"price\", \"title\"] as const;\nexport type SortField = (typeof ALLOWED_SORT_FIELDS)[number];\n\nexport interface PaginationQuery {\n  readonly page: number;\n  readonly limit: number;\n  readonly sort: SortField;\n  readonly order: \"asc\" | \"desc\";\n  readonly category?: string | undefined;\n}\n\nexport const PaginationQuerySchema: ValidationSchema<unknown, PaginationQuery> = {\n  validate(value) {\n    const q = (value ?? {}) as Record<string, string | readonly string[] | undefined>;\n    const rawPage = Array.isArray(q[\"page\"]) ? q[\"page\"][0] : q[\"page\"];\n    const rawLimit = Array.isArray(q[\"limit\"]) ? q[\"limit\"][0] : q[\"limit\"];\n    const rawSort = (Array.isArray(q[\"sort\"]) ? q[\"sort\"][0] : q[\"sort\"]) ?? \"createdAt\";\n    const rawOrder = (Array.isArray(q[\"order\"]) ? q[\"order\"][0] : q[\"order\"]) ?? \"desc\";\n    const rawCategory = Array.isArray(q[\"category\"]) ? q[\"category\"][0] : q[\"category\"];\n\n    if (!(ALLOWED_SORT_FIELDS as readonly string[]).includes(rawSort)) {\n      return {\n        success: false,\n        issues: [{ path: [\"sort\"], message: `sort must be one of: ${ALLOWED_SORT_FIELDS.join(\", \")}` }],\n      };\n    }\n    if (rawOrder !== \"asc\" && rawOrder !== \"desc\") {\n      return {\n        success: false,\n        issues: [{ path: [\"order\"], message: \"order must be 'asc' or 'desc'\" }],\n      };\n    }\n\n    const page = Math.max(1, Number.parseInt(rawPage ?? \"1\", 10) || 1);\n    const limit = Math.min(100, Math.max(1, Number.parseInt(rawLimit ?? \"20\", 10) || 20));\n\n    return {\n      success: true,\n      data: {\n        page,\n        limit,\n        sort: rawSort as SortField,\n        order: rawOrder,\n        category: typeof rawCategory === \"string\" && rawCategory.trim() ? rawCategory.trim() : undefined,\n      },\n    };\n  },\n};\n\nexport const app = createNodeHttpApplication({\n  routes: (r) => {\n    r.get(\n      \"/api/products\",\n      { middleware: [createValidationMiddleware({ query: PaginationQuerySchema })] },\n      (ctx: RouteContext<NodeHttpRequest>) => {\n        const { query } = getValidatedData<{ query: PaginationQuery }>(ctx);\n        const offset = (query.page - 1) * query.limit;\n\n        // Replace with real ORM query (e.g., Drizzle .limit(query.limit).offset(offset))\n        const total = 55;\n        const totalPages = Math.max(1, Math.ceil(total / query.limit));\n\n        return ctx.json({\n          data: [],\n          meta: { offset, sort: query.sort, order: query.order },\n          pagination: {\n            page: query.page,\n            limit: query.limit,\n            total,\n            totalPages,\n            hasNextPage: query.page < totalPages,\n            hasPrevPage: query.page > 1,\n          },\n        });\n      },\n    );\n  },\n});",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "3. Verification & Invalid Query Error Format",
      "code": {
        "id": "pagination-guide-code-2",
        "language": "bash",
        "content": "curl \"http://127.0.0.1:3000/api/products?page=2&limit=10&sort=price&order=asc\"\ncurl -i \"http://127.0.0.1:3000/api/products?sort=drop_table\"",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Shell/curl workflow command"
      },
      "text": "An invalid `sort` key triggers `ValidationError` (`400 Bad Request`, `application/problem+json`):"
    },
    {
      "code": {
        "id": "pagination-guide-code-3",
        "language": "json",
        "content": "{\n  \"type\": \"https://rovixjs.dev/errors/400\",\n  \"title\": \"Bad Request\",\n  \"status\": 400,\n  \"detail\": \"Validation failed at 'query.sort': sort must be one of: createdAt, price, title\",\n  \"instance\": \"/api/products\",\n  \"code\": \"ROVIX_VALIDATION_ERROR\"\n}",
        "executable": false,
        "verificationType": "none"
      }
    },
    {
      "title": "4. Common Mistakes to Avoid",
      "list": [
        "**Passing `(req, ctx)` to route callbacks**: Use single-argument `(ctx)`.",
        "**Assuming `createNodeHttpApplication({ router })` takes an `HttpRouter` instance**: `options.router` on `createNodeHttpApplication` accepts `RouterOptions` (like `{ trailingSlash, methodNotAllowed }`); register routes via `options.routes` or `app.get(...)` (or use `createNodeHttpServer({ handler: router.handle })` when manually creating an `HttpRouter`)."
      ]
    },
    {
      "title": "5. Next Steps",
      "list": [
        "[Validation & Standard Schema](/docs/validation)",
        "[Database Error Translation](/docs/database-error-translation-guide)"
      ]
    }
  ]
};

export default doc;
