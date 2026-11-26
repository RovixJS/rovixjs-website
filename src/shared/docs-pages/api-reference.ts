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
          "AST Exports",
          "Reference"
        ],
        "rows": [
          [
            "[Core Kernel & DI](/docs/api-core)",
            "`@rovixjs-internal/core`",
            "74",
            "[Open Reference](/docs/api-core)"
          ],
          [
            "[HTTP, Router & Node Adapter](/docs/api-http-router)",
            "`@rovixjs-internal/http`, `@rovixjs-internal/router`, `@rovixjs-internal/node`",
            "265",
            "[Open Reference](/docs/api-http-router)"
          ],
          [
            "[Validation & Security](/docs/api-validation-security)",
            "`@rovixjs-internal/validation`, `@rovixjs-internal/security`",
            "48",
            "[Open Reference](/docs/api-validation-security)"
          ],
          [
            "[Database & ORM Adapters](/docs/api-database)",
            "`@rovixjs-internal/database`, `@rovixjs-internal/db-drizzle`, `@rovixjs-internal/db-prisma`, `@rovixjs-internal/db-mongoose`",
            "102",
            "[Open Reference](/docs/api-database)"
          ],
          [
            "[Logging & Observability](/docs/api-observability-logging)",
            "`@rovixjs-internal/logger-pino`, `@rovixjs-internal/observability`",
            "119",
            "[Open Reference](/docs/api-observability-logging)"
          ],
          [
            "[CLI & Project Initializer](/docs/api-cli)",
            "`@rovixjs-internal/cli`, `create-rovixjs`",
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
          "Total Exports",
          "Reference Portal"
        ],
        "rows": [
          [
            "1",
            "`@rovixjs-internal/core`",
            "9 / 22 / 26 / 17 / 0",
            "74",
            "[View All 74 Symbols](/docs/api-core)"
          ],
          [
            "2",
            "`@rovixjs-internal/http`",
            "32 / 21 / 21 / 9 / 9",
            "92",
            "[View All 92 Symbols](/docs/api-http-router)"
          ],
          [
            "3",
            "`@rovixjs-internal/router`",
            "20 / 5 / 23 / 12 / 9",
            "69",
            "[View All 69 Symbols](/docs/api-http-router)"
          ],
          [
            "4",
            "`@rovixjs-internal/node`",
            "35 / 14 / 34 / 12 / 9",
            "104",
            "[View All 104 Symbols](/docs/api-http-router)"
          ],
          [
            "5",
            "`@rovixjs-internal/validation`",
            "5 / 1 / 6 / 5 / 0",
            "17",
            "[View All 17 Symbols](/docs/api-validation-security)"
          ],
          [
            "6",
            "`@rovixjs-internal/security`",
            "14 / 1 / 12 / 2 / 2",
            "31",
            "[View All 31 Symbols](/docs/api-validation-security)"
          ],
          [
            "7",
            "`@rovixjs-internal/database`",
            "16 / 7 / 19 / 4 / 1",
            "47",
            "[View All 47 Symbols](/docs/api-database)"
          ],
          [
            "8",
            "`@rovixjs-internal/db-drizzle`",
            "7 / 0 / 5 / 2 / 1",
            "15",
            "[View All 15 Symbols](/docs/api-database)"
          ],
          [
            "9",
            "`@rovixjs-internal/db-prisma`",
            "7 / 0 / 4 / 3 / 1",
            "15",
            "[View All 15 Symbols](/docs/api-database)"
          ],
          [
            "10",
            "`@rovixjs-internal/db-mongoose`",
            "13 / 0 / 8 / 3 / 1",
            "25",
            "[View All 25 Symbols](/docs/api-database)"
          ],
          [
            "11",
            "`@rovixjs-internal/logger-pino`",
            "12 / 0 / 9 / 3 / 5",
            "29",
            "[View All 29 Symbols](/docs/api-observability-logging)"
          ],
          [
            "12",
            "`@rovixjs-internal/observability`",
            "31 / 13 / 27 / 6 / 13",
            "90",
            "[View All 90 Symbols](/docs/api-observability-logging)"
          ],
          [
            "13",
            "`@rovixjs-internal/cli`",
            "20 / 0 / 6 / 5 / 1",
            "32",
            "[View All 32 Symbols](/docs/api-cli)"
          ],
          [
            "14",
            "`create-rovixjs`",
            "22 / 0 / 9 / 5 / 1",
            "37",
            "[View All 37 Symbols](/docs/api-cli)"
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
      "text": "Check live package parity anytime by running `node scripts/generate-api-docs.mjs` followed by `node test/verify-docs-audit.mjs`."
    }
  ]
};

export default doc;
