// AUTO-GENERATED from docs/tutorials/ECOMMERCE_API_TUTORIAL.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "ecommerce-api-tutorial",
  "title": "E-Commerce Orders API Tutorial",
  "section": "Tutorials",
  "description": "Intermediate multi-feature Catalog + Orders API using feature visibility boundaries, stock reservation conflicts, and app.handle integration tests.",
  "keywords": [
    "ecommerce",
    "orders",
    "catalog",
    "feature dependencies",
    "intermediate",
    "transactions"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "directory-layout",
      "text": "Directory Layout",
      "level": 2
    },
    {
      "id": "complete-source-files",
      "text": "Complete Source Files",
      "level": 2
    },
    {
      "id": "swapping-in-memory-storage-for-real-sql-transactions",
      "text": "Swapping In-Memory Storage for Real SQL Transactions",
      "level": 2
    },
    {
      "id": "next-steps",
      "text": "Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "Directory Layout",
      "code": {
        "id": "ecommerce-api-tutorial-code-1",
        "language": "text",
        "content": "ecommerce-orders-api/\n└── src/\n    ├── catalog.feature.ts   # Product inventory store + exported CatalogPort token\n    ├── orders.feature.ts    # Order creation service + class controller + validation\n    └── main.ts              # App assembly & verified purchase/conflict tests",
        "executable": false,
        "verificationType": "none",
        "skipReason": "non-code-artifact",
        "verificationNotes": "Configuration, template, diagram, or terminal output illustration"
      }
    },
    {
      "title": "Complete Source Files",
      "text": "**File:** `src/catalog.feature.ts`",
      "code": {
        "id": "ecommerce-api-tutorial-code-2",
        "language": "typescript",
        "filename": "src/catalog.feature.ts",
        "content": "import {\n  createToken,\n  defineFeature,\n  defineProvider,\n  type ProviderDefinition,\n} from \"@rovixjs-internal/core\";\nimport { ConflictError, NotFoundError } from \"@rovixjs-internal/http\";\n\nexport interface Product {\n  readonly sku: string;\n  readonly name: string;\n  readonly priceCents: number;\n  readonly stock: number;\n}\n\nexport interface CatalogPort {\n  getProduct(sku: string): Promise<Product>;\n  reserveStock(sku: string, quantity: number): Promise<Product>;\n}\n\nexport const CATALOG_PORT_TOKEN = createToken<CatalogPort>(\"CatalogPort\");\n\nexport class InMemoryCatalogService implements CatalogPort {\n  readonly #products = new Map<string, Product>([\n    [\"SKU-KEY-01\", { sku: \"SKU-KEY-01\", name: \"Mechanical Keyboard\", priceCents: 14900, stock: 5 }],\n    [\"SKU-MSE-02\", { sku: \"SKU-MSE-02\", name: \"Wireless Mouse\", priceCents: 6900, stock: 2 }],\n  ]);\n\n  async getProduct(sku: string): Promise<Product> {\n    const product = this.#products.get(sku);\n    if (!product) throw new NotFoundError(`Product '${sku}' not found.`);\n    return product;\n  }\n\n  async reserveStock(sku: string, quantity: number): Promise<Product> {\n    const product = await this.getProduct(sku);\n    if (product.stock < quantity) {\n      throw new ConflictError(\n        `Insufficient stock for '${sku}': requested ${String(quantity)}, available ${String(product.stock)}.`,\n      );\n    }\n    const updated: Product = Object.freeze({ ...product, stock: product.stock - quantity });\n    this.#products.set(sku, updated);\n    return updated;\n  }\n}\n\nexport const catalogFeature = defineFeature({\n  name: \"catalog\",\n  providers: [\n    defineProvider<unknown>({\n      provide: CATALOG_PORT_TOKEN,\n      useClass: InMemoryCatalogService,\n      scope: \"singleton\",\n    }) as ProviderDefinition,\n  ],\n  exports: [CATALOG_PORT_TOKEN],\n});",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**File:** `src/orders.feature.ts`",
      "code": {
        "id": "ecommerce-api-tutorial-code-3",
        "language": "typescript",
        "filename": "src/orders.feature.ts",
        "content": "import {\n  createToken,\n  defineFeature,\n  defineProvider,\n  type ProviderDefinition,\n} from \"@rovixjs-internal/core\";\nimport {\n  defineController,\n  type ClassConstructor,\n  type RouteContext,\n} from \"@rovixjs-internal/router\";\nimport { ValidationError, validateRequest } from \"@rovixjs-internal/validation\";\nimport { CATALOG_PORT_TOKEN, catalogFeature, type CatalogPort } from \"./catalog.feature.js\";\n\nexport interface OrderRecord {\n  readonly id: string;\n  readonly sku: string;\n  readonly quantity: number;\n  readonly totalCents: number;\n  readonly createdAt: string;\n}\n\nexport interface PlaceOrderInput {\n  readonly sku: string;\n  readonly quantity: number;\n}\n\nfunction parsePlaceOrder(raw: unknown): PlaceOrderInput {\n  if (typeof raw !== \"object\" || raw === null) {\n    throw new ValidationError([{ message: \"JSON body required.\" }]);\n  }\n  const obj = raw as Record<string, unknown>;\n  const sku = typeof obj[\"sku\"] === \"string\" ? obj[\"sku\"].trim() : \"\";\n  const qty = typeof obj[\"quantity\"] === \"number\" ? obj[\"quantity\"] : 0;\n\n  if (!sku) throw new ValidationError([{ message: \"sku is required.\", path: [\"sku\"] }]);\n  if (!Number.isInteger(qty) || qty < 1) {\n    throw new ValidationError([{ message: \"quantity must be a positive integer.\", path: [\"quantity\"] }]);\n  }\n  return { sku, quantity: qty };\n}\n\nexport class OrdersService {\n  static readonly inject = [CATALOG_PORT_TOKEN] as const;\n  readonly #catalog: CatalogPort;\n  readonly #orders: OrderRecord[] = [];\n  #seq = 1;\n\n  constructor(catalog: CatalogPort) {\n    this.#catalog = catalog;\n  }\n\n  async placeOrder(input: PlaceOrderInput): Promise<OrderRecord> {\n    const reserved = await this.#catalog.reserveStock(input.sku, input.quantity);\n    const order: OrderRecord = Object.freeze({\n      id: `ord_${String(this.#seq++)}`,\n      sku: reserved.sku,\n      quantity: input.quantity,\n      totalCents: reserved.priceCents * input.quantity,\n      createdAt: new Date().toISOString(),\n    });\n    this.#orders.push(order);\n    return order;\n  }\n\n  listOrders(): readonly OrderRecord[] {\n    return [...this.#orders];\n  }\n}\n\nexport const ORDERS_SERVICE_TOKEN = createToken<OrdersService>(\"OrdersService\");\n\nexport class OrdersController {\n  static readonly inject = [ORDERS_SERVICE_TOKEN] as const;\n  readonly #orders: OrdersService;\n\n  constructor(orders: OrdersService) {\n    this.#orders = orders;\n  }\n\n  list(ctx: RouteContext) {\n    return ctx.json({ data: this.#orders.listOrders() });\n  }\n\n  async create(ctx: RouteContext) {\n    const payload = await ctx.readJson();\n    const input = await validateRequest(payload, parsePlaceOrder);\n    const order = await this.#orders.placeOrder(input);\n    return ctx.json({ data: order }, 201);\n  }\n}\n\nexport const ordersControllerDef = defineController({\n  controller: OrdersController as unknown as ClassConstructor,\n  prefix: \"/api/orders\",\n  routes: {\n    \"GET /\": \"list\",\n    \"POST /\": \"create\",\n  },\n});\n\nexport const ordersFeature = defineFeature({\n  name: \"orders\",\n  dependencies: [catalogFeature],\n  providers: [\n    defineProvider<unknown>({\n      provide: ORDERS_SERVICE_TOKEN,\n      useClass: OrdersService,\n      inject: [CATALOG_PORT_TOKEN],\n      scope: \"singleton\",\n    }) as ProviderDefinition,\n    // Register controller class in DI so app.controller(ordersControllerDef) injects ORDERS_SERVICE_TOKEN\n    OrdersController,\n  ],\n  exports: [ORDERS_SERVICE_TOKEN],\n});",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**File:** `src/main.ts`",
      "code": {
        "id": "ecommerce-api-tutorial-code-4",
        "language": "typescript",
        "filename": "src/main.ts",
        "content": "import assert from \"node:assert/strict\";\nimport { IncomingMessage } from \"node:http\";\nimport { Socket } from \"node:net\";\nimport { Readable } from \"node:stream\";\nimport { createHttpErrorHandler } from \"@rovixjs-internal/http\";\nimport { createNodeHttpApplication, type NodeHttpRequest } from \"@rovixjs-internal/node\";\nimport { catalogFeature } from \"./catalog.feature.js\";\nimport { ordersControllerDef, ordersFeature } from \"./orders.feature.js\";\n\nconst errorHandler = createHttpErrorHandler({ environment: \"test\" });\nconst app = createNodeHttpApplication({\n  features: [catalogFeature, ordersFeature],\n  http: { port: 0, handleRequestError: errorHandler },\n});\n\n// Ensure RFC 7807 error formatting applies during direct app.handle(req) calls as well as TCP transport\napp.use(async (ctx, next) => {\n  try {\n    return await next();\n  } catch (error) {\n    return errorHandler(error, ctx.request);\n  }\n});\napp.controller(ordersControllerDef);\n\nfunction makeReq(method: string, url: string, json?: unknown): NodeHttpRequest {\n  const payload = json !== undefined ? JSON.stringify(json) : \"\";\n  return {\n    body: Readable.from(payload ? [Buffer.from(payload)] : []),\n    headers: json !== undefined ? { \"content-type\": \"application/json\" } : {},\n    method,\n    raw: new IncomingMessage(new Socket()),\n    signal: new AbortController().signal,\n    url,\n  };\n}\n\nawait app.initialize();\ntry {\n  // 1) Successful stock reservation & order calculation\n  const okRes = await app.handle(makeReq(\"POST\", \"/api/orders\", { sku: \"SKU-MSE-02\", quantity: 2 }));\n  assert.equal(okRes.statusCode, 201);\n\n  // 2) Subsequent purchase exceeds remaining stock -> 409 Conflict\n  const conflictRes = await app.handle(makeReq(\"POST\", \"/api/orders\", { sku: \"SKU-MSE-02\", quantity: 1 }));\n  assert.equal(conflictRes.statusCode, 409);\n\n  // 3) Invalid quantity -> 400 RFC 7807\n  const invalidRes = await app.handle(makeReq(\"POST\", \"/api/orders\", { sku: \"SKU-MSE-02\", quantity: 0 }));\n  assert.equal(invalidRes.statusCode, 400);\n\n  console.log(\"E-Commerce multi-feature order flow verified!\");\n} finally {\n  await app.shutdown();\n}",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "title": "Swapping In-Memory Storage for Real SQL Transactions",
      "text": "To persist orders with PostgreSQL/Drizzle or Prisma, replace `InMemoryCatalogService.reserveStock` with an atomic conditional `UPDATE ... WHERE stock >= $qty` inside `db.transaction(async (tx) => ...)` (Drizzle) or `prisma.$transaction(async (tx) => ...)` (Prisma) and register it behind `CATALOG_PORT_TOKEN` via `dependencies: [databaseFeature]`."
    },
    {
      "title": "Next Steps",
      "list": [
        "Progress to [Production-Ready Modular REST API](/docs/production-api-tutorial) for observability, security hardening, and deployment readiness."
      ]
    }
  ]
};

export default doc;
