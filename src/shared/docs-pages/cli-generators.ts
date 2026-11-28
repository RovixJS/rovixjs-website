// AUTO-GENERATED from docs/cli/CLI_GENERATORS.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "cli-generators",
  "title": "CLI Code Generators",
  "section": "CLI & Tooling",
  "description": "Complete reference for rovix generate across all 8 artifact types in both functional and class styles, flags, caveats, and 6 hands-on CLI tutorials.",
  "keywords": [
    "rovix generate",
    "generators",
    "controller",
    "service",
    "repository",
    "guard",
    "validator"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "supported-generator-types-&-default-destinations",
      "text": "Supported Generator Types & Default Destinations",
      "level": 2
    },
    {
      "id": "generator-cli-flags",
      "text": "Generator CLI Flags",
      "level": 3
    },
    {
      "id": "verified-functional-vs-class-generated-templates",
      "text": "Verified Functional vs. Class Generated Templates",
      "level": 2
    },
    {
      "id": "1-feature-rovix-g-feature-orders",
      "text": "1. Feature (`rovix g feature orders`)",
      "level": 3
    },
    {
      "id": "2-controller-style-functional-vs-style-class",
      "text": "2. Controller (`--style functional` vs `--style class`)",
      "level": 3
    },
    {
      "id": "3-service-&-repository-style-functional-vs-style-class",
      "text": "3. Service & Repository (`--style functional` vs `--style class`)",
      "level": 3
    },
    {
      "id": "4-middleware-guard-&-validator",
      "text": "4. Middleware, Guard & Validator",
      "level": 3
    },
    {
      "id": "six-practical-cli-tutorials",
      "text": "Six Practical CLI Tutorials",
      "level": 2
    },
    {
      "id": "tutorial-1-minimal-api-creation-non-interactive",
      "text": "Tutorial 1: Minimal API Creation (Non-Interactive)",
      "level": 3
    },
    {
      "id": "tutorial-2-database-app-creation-with-drizzle-postgresql",
      "text": "Tutorial 2: Database App Creation with Drizzle PostgreSQL",
      "level": 3
    },
    {
      "id": "tutorial-3-preview-any-scaffolding-plan-safely-with-dry-run",
      "text": "Tutorial 3: Preview Any Scaffolding Plan Safely with `--dry-run`",
      "level": 3
    },
    {
      "id": "tutorial-4-generate-functional-feature-stack-orders",
      "text": "Tutorial 4: Generate Functional Feature Stack (`orders`)",
      "level": 3
    },
    {
      "id": "tutorial-5-generate-class-based-stack-invoices",
      "text": "Tutorial 5: Generate Class-Based Stack (`invoices`)",
      "level": 3
    },
    {
      "id": "tutorial-6-machine-readable-workspace-audit-rovix-doctor-json",
      "text": "Tutorial 6: Machine-Readable Workspace Audit (`rovix doctor --json`)",
      "level": 3
    },
    {
      "id": "next-steps",
      "text": "Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "Supported Generator Types & Default Destinations",
      "table": {
        "headers": [
          "Type (`Alias`)",
          "Output Location (`orders` example)",
          "Functional Export",
          "Class Export"
        ],
        "rows": [
          [
            "`feature` (`f`)",
            "`src/features/<name>/<name>.feature.ts`",
            "`ordersFeature` + `registerOrdersRoutes`",
            "`ordersFeature` + `registerOrdersRoutes`"
          ],
          [
            "`controller` (`c`)",
            "`src/features/<name>/<name>.controller.ts`",
            "`registerOrdersController(routes)`",
            "`export class OrdersController`"
          ],
          [
            "`route` (`rt`)",
            "`src/features/<name>/<name>.route.ts`",
            "`registerOrdersRoutes(routes)`",
            "`export class OrdersRoute` (`static prefix`, `routes`)"
          ],
          [
            "`service` (`s`)",
            "`src/features/<name>/<name>.service.ts`",
            "`createOrdersService(): OrdersService`",
            "`export class OrdersService`"
          ],
          [
            "`repository` (`r`)",
            "`src/features/<name>/<name>.repository.ts`",
            "`createOrdersRepository(): OrdersRepository`",
            "`export class OrdersRepository`"
          ],
          [
            "`middleware` (`m`)",
            "`src/middleware/<name>.middleware.ts`",
            "`createOrdersMiddleware()`",
            "`export class OrdersMiddleware` (`readonly handle`)"
          ],
          [
            "`guard`",
            "`src/guards/<name>.guard.ts`",
            "`createOrdersGuard(options)`",
            "`export class OrdersGuard` (`readonly handle`)"
          ],
          [
            "`validator` (`v`)",
            "`src/validators/<name>.validator.ts`",
            "`validateOrders(value): OrdersInput`",
            "`export class OrdersValidator` (`ValidationSchema`)"
          ]
        ]
      }
    },
    {
      "title": "Generator CLI Flags",
      "headingLevel": 3,
      "table": {
        "headers": [
          "Option",
          "Description"
        ],
        "rows": [
          [
            "`--style`, `-s <functional|class>`",
            "Override style template (default varies by generator type)"
          ],
          [
            "`--directory`, `-d <path>`",
            "Override destination directory"
          ],
          [
            "`--cwd <path>`",
            "Target project root (defaults to `process.cwd()`)"
          ],
          [
            "`--overwrite`",
            "Overwrite existing destination file (fails safely by default if file exists)"
          ],
          [
            "`--dry-run`",
            "Print planned path without modifying disk"
          ],
          [
            "`--package-scope <scope>`",
            "Emit `@rovixjs` or `@rovixjs-internal` imports"
          ],
          [
            "`--help`, `-h`",
            "Show generator help"
          ]
        ]
      }
    },
    {
      "title": "Verified Functional vs. Class Generated Templates",
      "text": "Every template below reflects live output emitted by `@rovixjs-internal/cli`:"
    },
    {
      "title": "1. Feature (`rovix g feature orders`)",
      "headingLevel": 3,
      "code": {
        "id": "cli-generators-code-1",
        "language": "typescript",
        "filename": "cli-generators-1.ts",
        "content": "import { defineFeature } from \"@rovixjs-internal/core\";\nimport type { HttpResponse } from \"@rovixjs-internal/http\";\nimport type { NodeHttpRequest } from \"@rovixjs-internal/node\";\nimport type { RouteRegistry } from \"@rovixjs-internal/router\";\n\nexport const ordersFeature = defineFeature({ name: \"orders\" });\n\nexport function registerOrdersRoutes(routes: RouteRegistry<NodeHttpRequest>): void {\n  routes.get(\"/api/orders\", async (): Promise<HttpResponse> => ({\n    body: JSON.stringify({ feature: \"orders\", status: \"ok\", timestamp: Date.now() }),\n    headers: { \"content-type\": \"application/json\" },\n    statusCode: 200,\n  }));\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "2. Controller (`--style functional` vs `--style class`)",
      "headingLevel": 3,
      "code": {
        "id": "cli-generators-code-2",
        "language": "typescript",
        "filename": "cli-generators-2.ts",
        "content": "// --style functional -> registerOrdersController(routes)\nexport function registerOrdersController(routes: RouteRegistry<NodeHttpRequest>): void {\n  routes.get(\"/api/orders\", async (): Promise<HttpResponse> => ({\n    body: JSON.stringify({ message: \"List orders items\", timestamp: Date.now() }),\n    headers: { \"content-type\": \"application/json\" },\n    statusCode: 200,\n  }));\n}\n\n// --style class -> OrdersController methods\nexport class OrdersController {\n  async list(context: RouteContext<NodeHttpRequest>): Promise<HttpResponse> {\n    void context;\n    return {\n      body: JSON.stringify({ message: \"List orders items\", timestamp: Date.now() }),\n      headers: { \"content-type\": \"application/json\" },\n      statusCode: 200,\n    };\n  }\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "inline-fragment",
        "verificationNotes": "Partial inline TypeScript fragment without module imports"
      }
    },
    {
      "title": "3. Service & Repository (`--style functional` vs `--style class`)",
      "headingLevel": 3,
      "list": [
        "`service --style functional` emits `createOrdersService(): OrdersService` (`findAll`, `findById`, `create`).",
        "`service --style class` emits `export class OrdersService` with identical async method signatures.",
        "`repository --style functional` emits `createOrdersRepository(): OrdersRepository` (`findById`, `save`, `delete`).",
        "`repository --style class` emits `export class OrdersRepository` with identical methods."
      ]
    },
    {
      "title": "4. Middleware, Guard & Validator",
      "headingLevel": 3,
      "list": [
        "`middleware --style functional` returns `createOrdersMiddleware()`; `--style class` emits `OrdersMiddleware` with `readonly handle`.",
        "`validator --style functional` emits `validateOrders(value)` throwing `ValidationError`; `--style class` emits `OrdersValidator implements ValidationSchema`.",
        "`guard --style functional` emits `createOrdersGuard(options)` reading Bearer header; `--style class` emits `OrdersGuard` using explicit private fields (`erasableSyntaxOnly: true` compatible across both styles)."
      ]
    },
    {
      "title": "Six Practical CLI Tutorials",
      "callout": {
        "type": "note",
        "text": "**Pre-Release Package Execution Note** `@rovixjs-internal/*` packages are currently pre-release (`0.0.0`, unpublished on public npm; see [Package Identity](/docs/package-identity)). Outside the monorepo, invoke your local `create-rovixjs` / `rovix` binary and pass `--skip-install` unless installing from your `.packages/*.tgz` archive or local workspace."
      }
    },
    {
      "title": "Tutorial 1: Minimal API Creation (Non-Interactive)",
      "headingLevel": 3,
      "code": {
        "id": "cli-generators-code-3",
        "language": "bash",
        "content": "node packages/create-rovixjs/bin/create-rovixjs.js payments-api --starter minimal --package-manager pnpm --skip-install --yes\n# After linking @rovixjs-internal/* workspace packages or .packages/*.tgz tarballs:\ncd payments-api && pnpm install && pnpm run dev",
        "executable": false,
        "verificationType": "cli",
        "verificationNotes": "Verified against live CLI parser, execution, and help output"
      }
    },
    {
      "title": "Tutorial 2: Database App Creation with Drizzle PostgreSQL",
      "headingLevel": 3,
      "code": {
        "id": "cli-generators-code-4",
        "language": "bash",
        "content": "node packages/create-rovixjs/bin/create-rovixjs.js billing-api --starter database --database drizzle --dialect postgresql --skip-install --yes\n# After linking @rovixjs-internal/* workspace packages or .packages/*.tgz tarballs:\ncd billing-api && pnpm install && cp .env.example .env && pnpm run db:generate && pnpm run dev",
        "executable": false,
        "verificationType": "cli",
        "verificationNotes": "Verified against live CLI parser, execution, and help output"
      }
    },
    {
      "title": "Tutorial 3: Preview Any Scaffolding Plan Safely with `--dry-run`",
      "headingLevel": 3,
      "code": {
        "id": "cli-generators-code-5",
        "language": "bash",
        "content": "node packages/create-rovixjs/bin/create-rovixjs.js billing-api --starter database --database prisma --dialect postgresql --skip-install --yes --dry-run",
        "executable": false,
        "verificationType": "cli",
        "verificationNotes": "Verified against live CLI parser, execution, and help output"
      }
    },
    {
      "text": "Inspects target directory validation and outputs the exact file plan without writing files to disk."
    },
    {
      "title": "Tutorial 4: Generate Functional Feature Stack (`orders`)",
      "headingLevel": 3,
      "code": {
        "id": "cli-generators-code-6",
        "language": "bash",
        "content": "pnpm exec rovix g feature orders\npnpm exec rovix g repository orders --style functional\npnpm exec rovix g service orders --style functional\npnpm exec rovix g validator orders --style functional",
        "executable": false,
        "verificationType": "cli",
        "verificationNotes": "Verified against live CLI parser, execution, and help output"
      }
    },
    {
      "title": "Tutorial 5: Generate Class-Based Stack (`invoices`)",
      "headingLevel": 3,
      "code": {
        "id": "cli-generators-code-7",
        "language": "bash",
        "content": "pnpm exec rovix g controller invoices --style class\npnpm exec rovix g service invoices --style class\npnpm exec rovix g repository invoices --style class\npnpm exec rovix g guard invoice-auth --style functional",
        "executable": false,
        "verificationType": "cli",
        "verificationNotes": "Verified against live CLI parser, execution, and help output"
      }
    },
    {
      "title": "Tutorial 6: Machine-Readable Workspace Audit (`rovix doctor --json`)",
      "headingLevel": 3,
      "code": {
        "id": "cli-generators-code-8",
        "language": "bash",
        "content": "pnpm exec rovix doctor --json",
        "executable": false,
        "verificationType": "cli",
        "verificationNotes": "Verified against live CLI parser, execution, and help output"
      }
    },
    {
      "text": "Verify exit code `0`, `isHealthy: true`, matching package scopes, strict TypeScript config, and runtime floor in CI before running tests."
    },
    {
      "title": "Next Steps",
      "list": [
        "Check diagnostic rule details in [CLI Doctor Diagnostics](/docs/cli-doctor).",
        "Review `create-rovixjs` flags, symlink protection, and `--plan` schemas in [Scaffolding with `create-rovixjs`](/docs/cli)."
      ]
    }
  ]
};

export default doc;
