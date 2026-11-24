# Query Parameter Pagination, Sorting & Filtering Guide

**Framework Package:** `@rovixjs/http`, `@rovixjs/router`, `@rovixjs/validation`  
**Audience:** Backend Developers, Full-Stack Engineers, API Architects  
**Level:** Intermediate  
**Prerequisites:** Familiarity with SQL or ORMs (Drizzle, Prisma), TypeScript, and Zod / Standard Schema v1  
**Related Guides:** [HTTP Server & Radix Routing](../http-routing/HTTP_AND_ROUTING.md), [Validation & Standard Schema v1](../validation/VALIDATION.md), [Complete Users CRUD Master Tutorial](../tutorials/CRUD_TUTORIAL.md)  

---

## 1. What Is This & Why Does It Exist?

Listing endpoints in production APIs should never return entire database tables in a single unconstrained query. Unbounded queries cause high database memory utilization, network bandwidth bloat, and application thread blocking.

Production listing endpoints require three core capabilities:
1. **Offset-Based or Cursor Pagination**: Slicing large collections into deterministic chunks (`page=1&limit=20`).
2. **Deterministic Multi-Column Sorting**: Allowing clients to order results (`sort=createdAt&order=desc`) while strictly defending against SQL injection.
3. **Structured Query Parameter Parsing**: Extracting raw query parameters from `ctx.queryString` and coercing them into strongly typed integers and whitelisted enums using **Standard Schema v1**.

---

## 2. Architecture & Design Principles

```text
HTTP Request: GET /api/products?page=2&limit=25&sort=price&order=desc&category=electronics
  │
  ▼
[Router: ctx.queryString]
  │
  ▼
[URLSearchParams / Validation Schema] ── (Invalid values) ─► 400 Bad Request (RFC 7807)
  │ Valid & Coerced Params
  ▼
[Domain Service: offset = (page - 1) * limit]
  │
  ▼
[Database Query: SELECT ... ORDER BY ... LIMIT ... OFFSET ...]
  │
  ▼
[Standard Pagination Envelope: { data: [...], pagination: { page, limit, total, totalPages } }]
```

### Standard Response Envelope:
Every paginated endpoint returns a uniform envelope:

```json
{
  "data": [
    { "id": "prod_1", "title": "Wireless Headphones", "price": 99.99 }
  ],
  "pagination": {
    "page": 2,
    "limit": 25,
    "total": 142,
    "totalPages": 6,
    "hasNextPage": true,
    "hasPrevPage": true
  }
}
```

---

## 3. Recommended Folder Structure

```text
src/
└── features/
    └── products/
        ├── products.schema.ts      # Query validation schema (Standard Schema v1)
        ├── products.types.ts       # Domain model & pagination interfaces
        ├── products.service.ts     # SQL offset calculation and query execution
        ├── products.controller.ts  # Route context handler
        └── products.feature.ts     # Domain feature declaration
```

---

## 4. Complete Implementation

### Step 1: Declare Schema with Standard Schema v1 (`src/features/products/products.schema.ts`)

```typescript
import { z } from "zod";

// Whitelisted sort fields to prevent SQL injection
export const ALLOWED_SORT_FIELDS = ["createdAt", "price", "title", "inventoryCount"] as const;

export const PaginationQuerySchema = z.object({
  page: z
    .string()
    .optional()
    .default("1")
    .transform((val) => Math.max(1, parseInt(val, 10) || 1)),
  limit: z
    .string()
    .optional()
    .default("20")
    .transform((val) => Math.min(100, Math.max(1, parseInt(val, 10) || 20))),
  sort: z
    .enum(ALLOWED_SORT_FIELDS)
    .optional()
    .default("createdAt"),
  order: z
    .enum(["asc", "desc"])
    .optional()
    .default("desc"),
  search: z
    .string()
    .trim()
    .max(100)
    .optional(),
  category: z
    .string()
    .trim()
    .max(50)
    .optional(),
});

export type ValidatedPaginationQuery = z.infer<typeof PaginationQuerySchema>;
```

### Step 2: Implement Pagination Types & Envelope Builder (`src/features/products/products.types.ts`)

```typescript
export interface PaginatedResult<T> {
  readonly data: readonly T[];
  readonly pagination: {
    readonly page: number;
    readonly limit: number;
    readonly total: number;
    readonly totalPages: number;
    readonly hasNextPage: boolean;
    readonly hasPrevPage: boolean;
  };
}

export function buildPaginatedResponse<T>(
  items: readonly T[],
  total: number,
  page: number,
  limit: number
): PaginatedResult<T> {
  const totalPages = Math.ceil(total / limit) || 1;
  return {
    data: Object.freeze([...items]),
    pagination: Object.freeze({
      page,
      limit,
      total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    }),
  };
}
```

### Step 3: Implement Domain Service with Offset Calculation (`src/features/products/products.service.ts`)

```typescript
import type { ValidatedPaginationQuery } from "./products.schema.js";
import { buildPaginatedResponse, type PaginatedResult } from "./products.types.js";

export interface Product {
  readonly id: string;
  readonly title: string;
  readonly price: number;
  readonly category: string;
  readonly createdAt: string;
}

export class ProductService {
  async listProducts(query: ValidatedPaginationQuery): Promise<PaginatedResult<Product>> {
    const { page, limit, sort, order, search, category } = query;

    // Calculate SQL offset
    const offset = (page - 1) * limit;

    // In production with Drizzle ORM:
    // const total = await db.select({ count: count() }).from(productsTable)...;
    // const rows = await db.select().from(productsTable).limit(limit).offset(offset)...;

    // Mock demonstration dataset
    const mockProducts: Product[] = Array.from({ length: 55 }, (_, i) => ({
      id: `prod_${i + 1}`,
      title: `Product ${i + 1}`,
      price: Math.round((i * 12.5 + 9.99) * 100) / 100,
      category: i % 2 === 0 ? "electronics" : "books",
      createdAt: new Date(Date.now() - i * 86400000).toISOString(),
    }));

    // Filter
    let filtered = mockProducts;
    if (category) {
      filtered = filtered.filter((p) => p.category === category);
    }
    if (search) {
      filtered = filtered.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()));
    }

    // Sort
    filtered.sort((a, b) => {
      const valA = a[sort];
      const valB = b[sort];
      if (valA < valB) return order === "asc" ? -1 : 1;
      if (valA > valB) return order === "asc" ? 1 : -1;
      return 0;
    });

    const total = filtered.length;
    const paginatedItems = filtered.slice(offset, offset + limit);

    return buildPaginatedResponse(paginatedItems, total, page, limit);
  }
}
```

### Step 4: Author the Route Controller (`src/features/products/products.controller.ts`)

```typescript
import { BadRequestError, jsonResponse } from "@rovixjs/http";
import type { RouteContext } from "@rovixjs/router";
import { PaginationQuerySchema } from "./products.schema.js";
import { ProductService } from "./products.service.js";

export class ProductController {
  constructor(private readonly service: ProductService) {}

  async handleList(req: unknown, ctx: RouteContext) {
    // 1. Extract raw query string from RouteContext
    const params = new URLSearchParams(ctx.queryString);
    const rawQuery = Object.fromEntries(params.entries());

    // 2. Validate and coerce query parameters
    const parseResult = PaginationQuerySchema.safeParse(rawQuery);

    if (!parseResult.success) {
      throw new BadRequestError("Invalid query parameters", {
        cause: parseResult.error.format(),
      });
    }

    // 3. Dispatch to service
    const result = await this.service.listProducts(parseResult.data);
    return jsonResponse(result);
  }
}
```

### Step 5: Route Registration (`src/server.ts`)

```typescript
import { createNodeHttpApplication } from "@rovixjs/node";
import { createRouter } from "@rovixjs/router";
import { ProductService } from "./features/products/products.service.js";
import { ProductController } from "./features/products/products.controller.js";

const productService = new ProductService();
const productController = new ProductController(productService);

const router = createRouter((r) => {
  r.get("/api/products", (req, ctx) => productController.handleList(req, ctx));
});

export const app = createNodeHttpApplication({ router });
```

---

## 5. Verification with cURL

### 1. Default First Page (`GET /api/products`)
```bash
curl "http://localhost:3000/api/products"
```
**Response:**
```json
{
  "data": [
    { "id": "prod_1", "title": "Product 1", "price": 9.99, "category": "electronics" }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 55,
    "totalPages": 3,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

### 2. Custom Page, Limit, and Sorting
```bash
curl "http://localhost:3000/api/products?page=2&limit=10&sort=price&order=asc"
```

### 3. Invalid Sort Key (Defends Against SQL Injection)
```bash
curl -i "http://localhost:3000/api/products?sort=malicious_column"
```
**Response (HTTP 400 Bad Request):**
```json
{
  "type": "https://rovixjs.org/errors/bad-request",
  "title": "Bad Request",
  "status": 400,
  "code": "ROVIX_BAD_REQUEST",
  "detail": "Invalid query parameters"
}
```

---

## 6. Common Mistakes to Avoid

1. **Unbounded Limits (DOS Vulnerability)**:
   - ❌ *Mistake*: Allowing arbitrary client limit values (`limit=1000000`), which exhausts server memory.
   - ✅ *Fix*: Always cap limits using `Math.min(100, limit)` in your schema.
2. **Direct SQL Injection on Sort Columns**:
   - ❌ *Mistake*: Interpolating query sort strings directly into SQL queries (`ORDER BY ${sort}`).
   - ✅ *Fix*: Whitelist allowed column identifiers using TypeScript string literal tuples and Zod `z.enum()`.
3. **Reading `ctx.query` as an Object**:
   - ❌ *Mistake*: Assuming `ctx.query.page` exists directly on `RouteContext`.
   - ✅ *Fix*: In RovixJS, `RouteContext` provides `queryString: string`. Parse it safely via `new URLSearchParams(ctx.queryString)` or schema validation middleware.

---

## 7. Next Steps

- Walk through the [Complete Users CRUD Master Tutorial](../tutorials/CRUD_TUTORIAL.md) for full database feature registration.
- Explore [Validation & Standard Schema v1](../validation/VALIDATION.md) for body and parameter validation.
- Review [Database Error Translation & Problem Details](../tutorials/DATABASE_ERROR_TRANSLATION_GUIDE.md).
