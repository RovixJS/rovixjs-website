# Multi-Feature E-Commerce Orders API Tutorial

**Section:** 14 — Complete Practical Tutorial System (Level 2 — Intermediate)
**Estimated Time:** 45 minutes
**Prerequisites:** [Core Concepts (DI)](../core-concepts/DEPENDENCY_INJECTION.md), [Class-Based Development](../programming-styles/CLASS_BASED_DEVELOPMENT.md), [Database Integration](../database/DATABASE_INTEGRATION.md)

In this intermediate project, you will build a **two-feature backend** combining an encapsulated `catalogFeature` and `ordersFeature`:
- Strict **feature visibility boundaries** (`catalogFeature` exports `CATALOG_PORT_TOKEN`; `ordersFeature` declares `dependencies: [catalogFeature]`)
- Transactional inventory reservation with rollback on failure (`ConflictError` `409`, `NotFoundError` `404`)
- Request validation (`@rovixjs-internal/validation`) and RFC 7807 Problem Details
- In-memory end-to-end verification via `app.handle(req)` with ephemeral `http: { port: 0 }` binding and guaranteed teardown

> [!NOTE]
> **How to Run This Tutorial**
> Place `src/catalog.feature.ts`, `src/orders.feature.ts`, and `src/main.ts` inside a TypeScript ESM project (`"type": "module"`, `"module": "NodeNext"`, `"rootDir": "./"`, `"outDir": "./dist"`), then compile and execute:
> ```bash
> npx tsc --noEmit && npx tsc && node dist/src/main.js
> ```

---

## Directory Layout

```text
ecommerce-orders-api/
└── src/
    ├── catalog.feature.ts   # Product inventory store + exported CatalogPort token
    ├── orders.feature.ts    # Order creation service + class controller + validation
    └── main.ts              # App assembly & verified purchase/conflict tests
```

---

## Complete Source Files

**File:** `src/catalog.feature.ts`

```ts
import {
  createToken,
  defineFeature,
  defineProvider,
  type ProviderDefinition,
} from "@rovixjs-internal/core";
import { ConflictError, NotFoundError } from "@rovixjs-internal/http";

export interface Product {
  readonly sku: string;
  readonly name: string;
  readonly priceCents: number;
  readonly stock: number;
}

export interface CatalogPort {
  getProduct(sku: string): Promise<Product>;
  reserveStock(sku: string, quantity: number): Promise<Product>;
}

export const CATALOG_PORT_TOKEN = createToken<CatalogPort>("CatalogPort");

export class InMemoryCatalogService implements CatalogPort {
  readonly #products = new Map<string, Product>([
    ["SKU-KEY-01", { sku: "SKU-KEY-01", name: "Mechanical Keyboard", priceCents: 14900, stock: 5 }],
    ["SKU-MSE-02", { sku: "SKU-MSE-02", name: "Wireless Mouse", priceCents: 6900, stock: 2 }],
  ]);

  async getProduct(sku: string): Promise<Product> {
    const product = this.#products.get(sku);
    if (!product) throw new NotFoundError(`Product '${sku}' not found.`);
    return product;
  }

  async reserveStock(sku: string, quantity: number): Promise<Product> {
    const product = await this.getProduct(sku);
    if (product.stock < quantity) {
      throw new ConflictError(
        `Insufficient stock for '${sku}': requested ${String(quantity)}, available ${String(product.stock)}.`,
      );
    }
    const updated: Product = Object.freeze({ ...product, stock: product.stock - quantity });
    this.#products.set(sku, updated);
    return updated;
  }
}

export const catalogFeature = defineFeature({
  name: "catalog",
  providers: [
    defineProvider<unknown>({
      provide: CATALOG_PORT_TOKEN,
      useClass: InMemoryCatalogService,
      scope: "singleton",
    }) as ProviderDefinition,
  ],
  exports: [CATALOG_PORT_TOKEN],
});
```

**File:** `src/orders.feature.ts`

```ts
import {
  createToken,
  defineFeature,
  defineProvider,
  type ProviderDefinition,
} from "@rovixjs-internal/core";
import {
  defineController,
  type ClassConstructor,
  type RouteContext,
} from "@rovixjs-internal/router";
import { ValidationError, validateRequest } from "@rovixjs-internal/validation";
import { CATALOG_PORT_TOKEN, catalogFeature, type CatalogPort } from "./catalog.feature.js";

export interface OrderRecord {
  readonly id: string;
  readonly sku: string;
  readonly quantity: number;
  readonly totalCents: number;
  readonly createdAt: string;
}

export interface PlaceOrderInput {
  readonly sku: string;
  readonly quantity: number;
}

function parsePlaceOrder(raw: unknown): PlaceOrderInput {
  if (typeof raw !== "object" || raw === null) {
    throw new ValidationError([{ message: "JSON body required." }]);
  }
  const obj = raw as Record<string, unknown>;
  const sku = typeof obj["sku"] === "string" ? obj["sku"].trim() : "";
  const qty = typeof obj["quantity"] === "number" ? obj["quantity"] : 0;

  if (!sku) throw new ValidationError([{ message: "sku is required.", path: ["sku"] }]);
  if (!Number.isInteger(qty) || qty < 1) {
    throw new ValidationError([{ message: "quantity must be a positive integer.", path: ["quantity"] }]);
  }
  return { sku, quantity: qty };
}

export class OrdersService {
  static readonly inject = [CATALOG_PORT_TOKEN] as const;
  readonly #catalog: CatalogPort;
  readonly #orders: OrderRecord[] = [];
  #seq = 1;

  constructor(catalog: CatalogPort) {
    this.#catalog = catalog;
  }

  async placeOrder(input: PlaceOrderInput): Promise<OrderRecord> {
    const reserved = await this.#catalog.reserveStock(input.sku, input.quantity);
    const order: OrderRecord = Object.freeze({
      id: `ord_${String(this.#seq++)}`,
      sku: reserved.sku,
      quantity: input.quantity,
      totalCents: reserved.priceCents * input.quantity,
      createdAt: new Date().toISOString(),
    });
    this.#orders.push(order);
    return order;
  }

  listOrders(): readonly OrderRecord[] {
    return [...this.#orders];
  }
}

export const ORDERS_SERVICE_TOKEN = createToken<OrdersService>("OrdersService");

export class OrdersController {
  static readonly inject = [ORDERS_SERVICE_TOKEN] as const;
  readonly #orders: OrdersService;

  constructor(orders: OrdersService) {
    this.#orders = orders;
  }

  list(ctx: RouteContext) {
    return ctx.json({ data: this.#orders.listOrders() });
  }

  async create(ctx: RouteContext) {
    const payload = await ctx.readJson();
    const input = await validateRequest(payload, parsePlaceOrder);
    const order = await this.#orders.placeOrder(input);
    return ctx.json({ data: order }, 201);
  }
}

export const ordersControllerDef = defineController({
  controller: OrdersController as unknown as ClassConstructor,
  prefix: "/api/orders",
  routes: {
    "GET /": "list",
    "POST /": "create",
  },
});

export const ordersFeature = defineFeature({
  name: "orders",
  dependencies: [catalogFeature],
  providers: [
    defineProvider<unknown>({
      provide: ORDERS_SERVICE_TOKEN,
      useClass: OrdersService,
      inject: [CATALOG_PORT_TOKEN],
      scope: "singleton",
    }) as ProviderDefinition,
    // Register controller class in DI so app.controller(ordersControllerDef) injects ORDERS_SERVICE_TOKEN
    OrdersController,
  ],
  exports: [ORDERS_SERVICE_TOKEN],
});
```

**File:** `src/main.ts`

```ts
import assert from "node:assert/strict";
import { IncomingMessage } from "node:http";
import { Socket } from "node:net";
import { Readable } from "node:stream";
import { createHttpErrorHandler } from "@rovixjs-internal/http";
import { createNodeHttpApplication, type NodeHttpRequest } from "@rovixjs-internal/node";
import { catalogFeature } from "./catalog.feature.js";
import { ordersControllerDef, ordersFeature } from "./orders.feature.js";

const errorHandler = createHttpErrorHandler({ environment: "test" });
const app = createNodeHttpApplication({
  features: [catalogFeature, ordersFeature],
  http: { port: 0, handleRequestError: errorHandler },
});

// Ensure RFC 7807 error formatting applies during direct app.handle(req) calls as well as TCP transport
app.use(async (ctx, next) => {
  try {
    return await next();
  } catch (error) {
    return errorHandler(error, ctx.request);
  }
});
app.controller(ordersControllerDef);

function makeReq(method: string, url: string, json?: unknown): NodeHttpRequest {
  const payload = json !== undefined ? JSON.stringify(json) : "";
  return {
    body: Readable.from(payload ? [Buffer.from(payload)] : []),
    headers: json !== undefined ? { "content-type": "application/json" } : {},
    method,
    raw: new IncomingMessage(new Socket()),
    signal: new AbortController().signal,
    url,
  };
}

await app.initialize();
try {
  // 1) Successful stock reservation & order calculation
  const okRes = await app.handle(makeReq("POST", "/api/orders", { sku: "SKU-MSE-02", quantity: 2 }));
  assert.equal(okRes.statusCode, 201);

  // 2) Subsequent purchase exceeds remaining stock -> 409 Conflict
  const conflictRes = await app.handle(makeReq("POST", "/api/orders", { sku: "SKU-MSE-02", quantity: 1 }));
  assert.equal(conflictRes.statusCode, 409);

  // 3) Invalid quantity -> 400 RFC 7807
  const invalidRes = await app.handle(makeReq("POST", "/api/orders", { sku: "SKU-MSE-02", quantity: 0 }));
  assert.equal(invalidRes.statusCode, 400);

  console.log("E-Commerce multi-feature order flow verified!");
} finally {
  await app.shutdown();
}
```

---

## Swapping In-Memory Storage for Real SQL Transactions

To persist orders with PostgreSQL/Drizzle or Prisma, replace `InMemoryCatalogService.reserveStock` with an atomic conditional `UPDATE ... WHERE stock >= $qty` inside `db.transaction(async (tx) => ...)` (Drizzle) or `prisma.$transaction(async (tx) => ...)` (Prisma) and register it behind `CATALOG_PORT_TOKEN` via `dependencies: [databaseFeature]`.

---

## Next Steps

- Progress to [Production-Ready Modular REST API](./PRODUCTION_API_TUTORIAL.md) for observability, security hardening, and deployment readiness.
