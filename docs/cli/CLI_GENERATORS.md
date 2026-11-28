# CLI Code Generators (`rovix generate`)

**Section:** 11 — CLI & Tooling
**Command:** `rovix generate <type> <name> [options]` (`alias: rovix g <type> <name>`)

`@rovixjs-internal/cli` accelerates feature authoring across both Functional and Class-Based codebases by emitting strict-TypeScript modules matching your workspace scope (`@rovixjs-internal/*` or `@rovixjs/*`).

---

## Supported Generator Types & Default Destinations

| Type (`Alias`) | Output Location (`orders` example) | Functional Export | Class Export |
| --- | --- | --- | --- |
| `feature` (`f`) | `src/features/<name>/<name>.feature.ts` | `ordersFeature` + `registerOrdersRoutes` | `ordersFeature` + `registerOrdersRoutes` |
| `controller` (`c`) | `src/features/<name>/<name>.controller.ts` | `registerOrdersController(routes)` | `export class OrdersController` |
| `route` (`rt`) | `src/features/<name>/<name>.route.ts` | `registerOrdersRoutes(routes)` | `export class OrdersRoute` (`static prefix`, `routes`) |
| `service` (`s`) | `src/features/<name>/<name>.service.ts` | `createOrdersService(): OrdersService` | `export class OrdersService` |
| `repository` (`r`) | `src/features/<name>/<name>.repository.ts` | `createOrdersRepository(): OrdersRepository` | `export class OrdersRepository` |
| `middleware` (`m`) | `src/middleware/<name>.middleware.ts` | `createOrdersMiddleware()` | `export class OrdersMiddleware` (`readonly handle`) |
| `guard` | `src/guards/<name>.guard.ts` | `createOrdersGuard(options)` | `export class OrdersGuard` (`readonly handle`) |
| `validator` (`v`) | `src/validators/<name>.validator.ts` | `validateOrders(value): OrdersInput` | `export class OrdersValidator` (`ValidationSchema`) |

### Generator CLI Flags

| Option | Description |
| --- | --- |
| `--style`, `-s <functional\|class>` | Override style template (default varies by generator type) |
| `--directory`, `-d <path>` | Override destination directory |
| `--cwd <path>` | Target project root (defaults to `process.cwd()`) |
| `--overwrite` | Overwrite existing destination file (fails safely by default if file exists) |
| `--dry-run` | Print planned path without modifying disk |
| `--package-scope <scope>` | Emit `@rovixjs` or `@rovixjs-internal` imports |
| `--help`, `-h` | Show generator help |

---

## Verified Functional vs. Class Generated Templates

Every template below reflects live output emitted by `@rovixjs-internal/cli`:

### 1. Feature (`rovix g feature orders`)

```ts
import { defineFeature } from "@rovixjs-internal/core";
import type { HttpResponse } from "@rovixjs-internal/http";
import type { NodeHttpRequest } from "@rovixjs-internal/node";
import type { RouteRegistry } from "@rovixjs-internal/router";

export const ordersFeature = defineFeature({ name: "orders" });

export function registerOrdersRoutes(routes: RouteRegistry<NodeHttpRequest>): void {
  routes.get("/api/orders", async (): Promise<HttpResponse> => ({
    body: JSON.stringify({ feature: "orders", status: "ok", timestamp: Date.now() }),
    headers: { "content-type": "application/json" },
    statusCode: 200,
  }));
}
```

### 2. Controller (`--style functional` vs `--style class`)

```ts
// --style functional -> registerOrdersController(routes)
export function registerOrdersController(routes: RouteRegistry<NodeHttpRequest>): void {
  routes.get("/api/orders", async (): Promise<HttpResponse> => ({
    body: JSON.stringify({ message: "List orders items", timestamp: Date.now() }),
    headers: { "content-type": "application/json" },
    statusCode: 200,
  }));
}

// --style class -> OrdersController methods
export class OrdersController {
  async list(context: RouteContext<NodeHttpRequest>): Promise<HttpResponse> {
    void context;
    return {
      body: JSON.stringify({ message: "List orders items", timestamp: Date.now() }),
      headers: { "content-type": "application/json" },
      statusCode: 200,
    };
  }
}
```

### 3. Service & Repository (`--style functional` vs `--style class`)

- `service --style functional` emits `createOrdersService(): OrdersService` (`findAll`, `findById`, `create`).
- `service --style class` emits `export class OrdersService` with identical async method signatures.
- `repository --style functional` emits `createOrdersRepository(): OrdersRepository` (`findById`, `save`, `delete`).
- `repository --style class` emits `export class OrdersRepository` with identical methods.

### 4. Middleware, Guard & Validator

- `middleware --style functional` returns `createOrdersMiddleware()`; `--style class` emits `OrdersMiddleware` with `readonly handle`.
- `validator --style functional` emits `validateOrders(value)` throwing `ValidationError`; `--style class` emits `OrdersValidator implements ValidationSchema`.
- `guard --style functional` emits `createOrdersGuard(options)` reading Bearer header; `--style class` emits `OrdersGuard` using explicit private fields (`erasableSyntaxOnly: true` compatible across both styles).

---

## Six Practical CLI Tutorials

> [!NOTE]
> **Pre-Release Package Execution Note**
> `@rovixjs-internal/*` packages are currently pre-release (`0.0.0`, unpublished on public npm; see [Package Identity](../getting-started/PACKAGE_IDENTITY.md)). Outside the monorepo, invoke your local `create-rovixjs` / `rovix` binary and pass `--skip-install` unless installing from your `.packages/*.tgz` archive or local workspace.

### Tutorial 1: Minimal API Creation (Non-Interactive)
```bash
node packages/create-rovixjs/bin/create-rovixjs.js payments-api --starter minimal --package-manager pnpm --skip-install --yes
# After linking @rovixjs-internal/* workspace packages or .packages/*.tgz tarballs:
cd payments-api && pnpm install && pnpm run dev
```

### Tutorial 2: Database App Creation with Drizzle PostgreSQL
```bash
node packages/create-rovixjs/bin/create-rovixjs.js billing-api --starter database --database drizzle --dialect postgresql --skip-install --yes
# After linking @rovixjs-internal/* workspace packages or .packages/*.tgz tarballs:
cd billing-api && pnpm install && cp .env.example .env && pnpm run db:generate && pnpm run dev
```

### Tutorial 3: Preview Any Scaffolding Plan Safely with `--dry-run`
```bash
node packages/create-rovixjs/bin/create-rovixjs.js billing-api --starter database --database prisma --dialect postgresql --skip-install --yes --dry-run
```
Inspects target directory validation and outputs the exact file plan without writing files to disk.

### Tutorial 4: Generate Functional Feature Stack (`orders`)
```bash
pnpm exec rovix g feature orders
pnpm exec rovix g repository orders --style functional
pnpm exec rovix g service orders --style functional
pnpm exec rovix g validator orders --style functional
```

### Tutorial 5: Generate Class-Based Stack (`invoices`)
```bash
pnpm exec rovix g controller invoices --style class
pnpm exec rovix g service invoices --style class
pnpm exec rovix g repository invoices --style class
pnpm exec rovix g guard invoice-auth --style functional
```

### Tutorial 6: Machine-Readable Workspace Audit (`rovix doctor --json`)
```bash
pnpm exec rovix doctor --json
```
Verify exit code `0`, `isHealthy: true`, matching package scopes, strict TypeScript config, and runtime floor in CI before running tests.

---

## Next Steps

- Check diagnostic rule details in [CLI Doctor Diagnostics](./CLI_DOCTOR.md).
- Review `create-rovixjs` flags, symlink protection, and `--plan` schemas in [Scaffolding with `create-rovixjs`](./CLI_AND_GENERATORS.md).
