// AUTO-GENERATED from docs/api-reference/API_REFERENCE.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "api-reference",
  "title": "API Reference",
  "section": "API Reference",
  "description": "Source-verified public export index across all 14 RovixJS packages (core, http, router, node, validation, security, databases, logger, observability, cli, create-rovixjs).",
  "keywords": [
    "api reference",
    "exports",
    "symbols",
    "packages",
    "signatures",
    "types"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "subsystem-reference-portals",
      "text": "Subsystem Reference Portals",
      "level": 2
    },
    {
      "id": "complete-14-package-symbol-inventory",
      "text": "Complete 14-Package Symbol Inventory",
      "level": 2
    },
    {
      "id": "unimplemented-&-planned-symbols-notice",
      "text": "Unimplemented & Planned Symbols Notice",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "Subsystem Reference Portals",
      "table": {
        "headers": [
          "Portal Page",
          "Packages Covered",
          "Canonical",
          "Total AST",
          "Reference"
        ],
        "rows": [
          [
            "[Core Kernel & DI](/docs/api-core)",
            "`@rovixjs-internal/core`",
            "74",
            "74",
            "[Open Reference](/docs/api-core)"
          ],
          [
            "[HTTP, Router & Node Adapter](/docs/api-http-router)",
            "`@rovixjs-internal/http`, `@rovixjs-internal/router`, `@rovixjs-internal/node`",
            "137",
            "265",
            "[Open Reference](/docs/api-http-router)"
          ],
          [
            "[Validation & Security](/docs/api-validation-security)",
            "`@rovixjs-internal/validation`, `@rovixjs-internal/security`",
            "48",
            "48",
            "[Open Reference](/docs/api-validation-security)"
          ],
          [
            "[Database & ORM Adapters](/docs/api-database)",
            "`@rovixjs-internal/database`, `@rovixjs-internal/db-drizzle`, `@rovixjs-internal/db-prisma`, `@rovixjs-internal/db-mongoose`",
            "102",
            "102",
            "[Open Reference](/docs/api-database)"
          ],
          [
            "[Logging & Observability](/docs/api-observability-logging)",
            "`@rovixjs-internal/logger-pino`, `@rovixjs-internal/observability`",
            "119",
            "119",
            "[Open Reference](/docs/api-observability-logging)"
          ],
          [
            "[CLI & Project Initializer](/docs/api-cli)",
            "`@rovixjs-internal/cli`, `create-rovixjs`",
            "69",
            "69",
            "[Open Reference](/docs/api-cli)"
          ]
        ]
      }
    },
    {
      "title": "Complete 14-Package Symbol Inventory",
      "table": {
        "headers": [
          "#",
          "Package",
          "Kind Breakdown (fn / class / iface / type / const)",
          "Canonical / Total",
          "Documented",
          "Reference Portal"
        ],
        "rows": [
          [
            "1",
            "`@rovixjs-internal/core`",
            "9 / 22 / 26 / 17 / 0",
            "74 / 74",
            "74/74",
            "[View 74 Symbols](/docs/api-core)"
          ],
          [
            "2",
            "`@rovixjs-internal/http`",
            "32 / 21 / 21 / 9 / 9",
            "92 / 92",
            "92/92",
            "[View 92 Symbols](/docs/api-http-router)"
          ],
          [
            "3",
            "`@rovixjs-internal/router`",
            "20 / 5 / 23 / 12 / 9",
            "34 / 69",
            "34/34",
            "[View 69 Symbols](/docs/api-http-router)"
          ],
          [
            "4",
            "`@rovixjs-internal/node`",
            "35 / 14 / 34 / 12 / 9",
            "11 / 104",
            "11/11",
            "[View 104 Symbols](/docs/api-http-router)"
          ],
          [
            "5",
            "`@rovixjs-internal/validation`",
            "5 / 1 / 6 / 5 / 0",
            "17 / 17",
            "17/17",
            "[View 17 Symbols](/docs/api-validation-security)"
          ],
          [
            "6",
            "`@rovixjs-internal/security`",
            "14 / 1 / 12 / 2 / 2",
            "31 / 31",
            "31/31",
            "[View 31 Symbols](/docs/api-validation-security)"
          ],
          [
            "7",
            "`@rovixjs-internal/database`",
            "16 / 7 / 19 / 4 / 1",
            "47 / 47",
            "47/47",
            "[View 47 Symbols](/docs/api-database)"
          ],
          [
            "8",
            "`@rovixjs-internal/db-drizzle`",
            "7 / 0 / 5 / 2 / 1",
            "15 / 15",
            "15/15",
            "[View 15 Symbols](/docs/api-database)"
          ],
          [
            "9",
            "`@rovixjs-internal/db-prisma`",
            "7 / 0 / 4 / 3 / 1",
            "15 / 15",
            "15/15",
            "[View 15 Symbols](/docs/api-database)"
          ],
          [
            "10",
            "`@rovixjs-internal/db-mongoose`",
            "13 / 0 / 8 / 3 / 1",
            "25 / 25",
            "25/25",
            "[View 25 Symbols](/docs/api-database)"
          ],
          [
            "11",
            "`@rovixjs-internal/logger-pino`",
            "12 / 0 / 9 / 3 / 5",
            "29 / 29",
            "29/29",
            "[View 29 Symbols](/docs/api-observability-logging)"
          ],
          [
            "12",
            "`@rovixjs-internal/observability`",
            "31 / 13 / 27 / 6 / 13",
            "90 / 90",
            "90/90",
            "[View 90 Symbols](/docs/api-observability-logging)"
          ],
          [
            "13",
            "`@rovixjs-internal/cli`",
            "20 / 0 / 6 / 5 / 1",
            "32 / 32",
            "32/32",
            "[View 32 Symbols](/docs/api-cli)"
          ],
          [
            "14",
            "`create-rovixjs`",
            "22 / 0 / 9 / 5 / 1",
            "37 / 37",
            "37/37",
            "[View 37 Symbols](/docs/api-cli)"
          ]
        ]
      }
    },
    {
      "title": "Unimplemented & Planned Symbols Notice",
      "text": "The following names do **not** exist in any `@rovixjs-internal/*` `.d.ts` declaration today and must not be imported:",
      "list": [
        "`@rovixjs/*` public scoped packages (`0.0.0` packages remain workspace-private under `@rovixjs-internal/*`)",
        "`@rovixjs/testing`, `@rovixjs/auth`, `@rovixjs/cache`, TypeORM / MikroORM adapters, decorator syntax (`@Controller`, `@Injectable`)"
      ]
    },
    {
      "text": "Regenerate reproducibly anytime with `node scripts/generate-api-docs.mjs` and validate with `npm run verify:docs`."
    }
  ]
};

export default doc;
