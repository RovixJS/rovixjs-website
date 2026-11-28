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
      "id": "1-learn-bounding-collections-&-preventing-sql-sort-injection",
      "text": "1. Learn: Bounding Collections & Preventing SQL Sort Injection",
      "level": 2
    },
    {
      "id": "2-build-validated-pagination-middleware-&-endpoint",
      "text": "2. Build: Validated Pagination Middleware & Endpoint",
      "level": 2
    },
    {
      "id": "run-&-verify-pagination-bounds-+-error-payload",
      "text": "Run & Verify Pagination Bounds + Error Payload",
      "level": 3
    },
    {
      "id": "3-verify-&-inspect-rfc-7807-invalid-query-output",
      "text": "3. Verify & Inspect RFC 7807 Invalid Query Output",
      "level": 2
    },
    {
      "id": "4-common-mistakes-&-next-steps",
      "text": "4. Common Mistakes & Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. Learn: Bounding Collections & Preventing SQL Sort Injection",
      "text": "Unbounded list endpoints return entire tables at once, causing memory spikes and slow SQL queries. Production list APIs enforce:",
      "list": [
        "Clamped `page` (`>= 1`) and `limit` (`1–100`) bounds.",
        "Strict allowlists for `sort` column names and `order` directions (`\"asc\" | \"desc\"`) to prevent SQL injection.",
        "Structured validation using `createValidationMiddleware({ query })` and typed retrieval via `getValidatedData(ctx)`."
      ],
      "listOrdered": true
    },
    {
      "title": "2. Build: Validated Pagination Middleware & Endpoint",
      "text": "**File:** `src/pagination-app.ts`",
      "code": {
        "id": "pagination-guide-code-1",
        "language": "typescript",
        "filename": "src/pagination-app.ts",
        "content": "import { createHttpErrorHandler } from \"@rovixjs-internal/http\";\nimport { createNodeHttpApplication, type NodeHttpRequest } from \"@rovixjs-internal/node\";\nimport type { RouteContext } from \"@rovixjs-internal/router\";\nimport { createValidationMiddleware, getValidatedData, type ValidationSchema } from \"@rovixjs-internal/validation\";\n\nexport const ALLOWED_SORT_FIELDS = [\"createdAt\", \"price\", \"title\"] as const;\nexport type SortField = (typeof ALLOWED_SORT_FIELDS)[number];\n\nexport interface PaginationQuery {\n  readonly page: number;\n  readonly limit: number;\n  readonly sort: SortField;\n  readonly order: \"asc\" | \"desc\";\n  readonly category?: string | undefined;\n}\n\nexport const PaginationQuerySchema: ValidationSchema<unknown, PaginationQuery> = {\n  validate(value) {\n    const q = (value ?? {}) as Record<string, string | readonly string[] | undefined>;\n    const rawPage = Array.isArray(q[\"page\"]) ? q[\"page\"][0] : q[\"page\"];\n    const rawLimit = Array.isArray(q[\"limit\"]) ? q[\"limit\"][0] : q[\"limit\"];\n    const rawSort = (Array.isArray(q[\"sort\"]) ? q[\"sort\"][0] : q[\"sort\"]) ?? \"createdAt\";\n    const rawOrder = (Array.isArray(q[\"order\"]) ? q[\"order\"][0] : q[\"order\"]) ?? \"desc\";\n    const rawCategory = Array.isArray(q[\"category\"]) ? q[\"category\"][0] : q[\"category\"];\n\n    if (!(ALLOWED_SORT_FIELDS as readonly string[]).includes(rawSort)) {\n      return {\n        success: false,\n        issues: [{ path: [\"sort\"], message: `sort must be one of: ${ALLOWED_SORT_FIELDS.join(\", \")}` }],\n      };\n    }\n    if (rawOrder !== \"asc\" && rawOrder !== \"desc\") {\n      return {\n        success: false,\n        issues: [{ path: [\"order\"], message: \"order must be 'asc' or 'desc'\" }],\n      };\n    }\n\n    const page = Math.max(1, Number.parseInt(rawPage ?? \"1\", 10) || 1);\n    const limit = Math.min(100, Math.max(1, Number.parseInt(rawLimit ?? \"20\", 10) || 20));\n\n    return {\n      success: true,\n      data: {\n        page,\n        limit,\n        sort: rawSort as SortField,\n        order: rawOrder,\n        category: typeof rawCategory === \"string\" && rawCategory.trim() ? rawCategory.trim() : undefined,\n      },\n    };\n  },\n};\n\nexport const app = createNodeHttpApplication({\n  http: {\n    handleRequestError: createHttpErrorHandler(),\n  },\n  routes: (r) => {\n    r.get(\n      \"/api/products\",\n      { middleware: [createValidationMiddleware({ query: PaginationQuerySchema })] },\n      (ctx: RouteContext<NodeHttpRequest>) => {\n        const { query } = getValidatedData<{ query: PaginationQuery }>(ctx);\n        const offset = (query.page - 1) * query.limit;\n\n        const total = 55;\n        const totalPages = Math.max(1, Math.ceil(total / query.limit));\n\n        return ctx.json({\n          data: [],\n          meta: { offset, sort: query.sort, order: query.order },\n          pagination: {\n            page: query.page,\n            limit: query.limit,\n            total,\n            totalPages,\n            hasNextPage: query.page < totalPages,\n            hasPrevPage: query.page > 1,\n          },\n        });\n      },\n    );\n  },\n});",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "Run & Verify Pagination Bounds + Error Payload",
      "headingLevel": 3,
      "text": "**File:** `src/pagination-verify.ts`",
      "code": {
        "id": "pagination-guide-code-2",
        "language": "typescript",
        "filename": "src/pagination-verify.ts",
        "content": "import assert from \"node:assert/strict\";\nimport { app } from \"./pagination-app.js\";\n\nconst addr = await app.listen(0, \"127.0.0.1\");\nconst baseUrl = `http://${addr.host}:${String(addr.port)}`;\n\ntry {\n  const okRes = await fetch(`${baseUrl}/api/products?page=2&limit=10&sort=price&order=asc`);\n  assert.equal(okRes.status, 200);\n  const okBody = (await okRes.json()) as {\n    meta: { offset: number; sort: string; order: string };\n    pagination: { page: number; totalPages: number; hasNextPage: boolean; hasPrevPage: boolean };\n  };\n  assert.equal(okBody.meta.offset, 10);\n  assert.equal(okBody.pagination.totalPages, 6);\n  assert.equal(okBody.pagination.hasNextPage, true);\n  assert.equal(okBody.pagination.hasPrevPage, true);\n\n  const badRes = await fetch(`${baseUrl}/api/products?sort=drop_table`);\n  assert.equal(badRes.status, 400);\n  const badBody = (await badRes.json()) as { code: string };\n  assert.equal(badBody.code, \"ROVIX_VALIDATION_ERROR\");\n  console.log(\"Pagination allowlist & RFC 7807 validation verified cleanly!\");\n} finally {\n  await app.shutdown();\n}",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "title": "3. Verify & Inspect RFC 7807 Invalid Query Output",
      "code": {
        "id": "pagination-guide-code-3",
        "language": "bash",
        "content": "curl \"http://127.0.0.1:3000/api/products?page=2&limit=10&sort=price&order=asc\"\ncurl -i \"http://127.0.0.1:3000/api/products?sort=drop_table\"",
        "executable": false,
        "verificationType": "none",
        "skipReason": "shell-workflow",
        "verificationNotes": "Shell/curl/container workflow reference command"
      }
    },
    {
      "text": "An allowlist mismatch returns `ValidationError` (`400 Bad Request`, `application/problem+json`):",
      "code": {
        "id": "pagination-guide-code-4",
        "language": "json",
        "content": "{\n  \"type\": \"https://rovixjs.dev/errors/400\",\n  \"title\": \"Bad Request\",\n  \"status\": 400,\n  \"detail\": \"Validation failed at 'query.sort': sort must be one of: createdAt, price, title\",\n  \"instance\": \"/api/products\",\n  \"code\": \"ROVIX_VALIDATION_ERROR\"\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "json-config",
        "verificationNotes": "JSON configuration validated via JSON.parse"
      }
    },
    {
      "title": "4. Common Mistakes & Next Steps",
      "list": [
        "**Passing `(req, ctx)` to handlers**: Route handlers take single-argument `(ctx)`.",
        "**Assuming `createNodeHttpApplication({ router })` accepts an `HttpRouter`**: `options.router` takes `RouterOptions` (`{ trailingSlash, methodNotAllowed, autoHead }`); mount routes via `options.routes` or `app.get(...)`.",
        "[Validation & Standard Schema](/docs/validation)",
        "[Database Error Translation](/docs/database-error-translation-guide)"
      ]
    }
  ]
};

export default doc;
