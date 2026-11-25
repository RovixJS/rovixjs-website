// AUTO-GENERATED from docs/cli/CLI_AND_GENERATORS.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "cli",
  "title": "CLI & Developer Tooling",
  "section": "CLI & Tooling",
  "description": "create-rovixjs project initializer, 8 rovix code generators (route, controller, service, repository, middleware, guard, validator, feature), and rovix doctor.",
  "keywords": [
    "cli",
    "create-rovixjs",
    "rovix",
    "generate",
    "doctor",
    "scaffolding"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-two-tier-cli-architecture-adr-032-adr-036",
      "text": "1. Two-Tier CLI Architecture (`ADR-032`, `ADR-036`)",
      "level": 2
    },
    {
      "id": "2-project-initializer-create-rovixjs",
      "text": "2. Project Initializer: `create-rovixjs`",
      "level": 2
    },
    {
      "id": "supported-options-packagescreate-rovixjssrcargsts",
      "text": "Supported Options (`packages/create-rovixjs/src/args.ts`)",
      "level": 3
    },
    {
      "id": "database-starter-file-layouts-packagescreate-rovixjssrctemplates",
      "text": "Database Starter File Layouts (`packages/create-rovixjs/src/templates/*`)",
      "level": 3
    },
    {
      "id": "3-developer-cli-rovix-@rovixjs-internalcli",
      "text": "3. Developer CLI: `rovix` (`@rovixjs-internal/cli`)",
      "level": 2
    },
    {
      "id": "top-level-commands",
      "text": "Top-Level Commands",
      "level": 3
    },
    {
      "id": "exact-supported-generator-types-8-types",
      "text": "Exact Supported Generator Types (`8` Types)",
      "level": 3
    },
    {
      "id": "generator-flags-packagesclisrccommandsgeneratets",
      "text": "Generator Flags (`packages/cli/src/commands/generate.ts`)",
      "level": 3
    },
    {
      "id": "examples",
      "text": "Examples",
      "level": 3
    },
    {
      "id": "4-rovix-doctor-diagnostics-packagesclisrccommandsdoctorts",
      "text": "4. `rovix doctor` Diagnostics (`packages/cli/src/commands/doctor.ts`)",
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
      "title": "1. Two-Tier CLI Architecture (`ADR-032`, `ADR-036`)",
      "text": "RovixJS splits scaffolding and in-project developer tooling cleanly into two packages:",
      "list": [
        "**`create-rovixjs` (`packages/create-rovixjs`)**: Scaffolds brand-new projects safely using transactional parent-volume staging, flag/plan parsing, and package-manager invocation.",
        "**`@rovixjs-internal/cli` / `rovix` binary (`packages/cli`)**: Installed as a project `devDependency` (`\"generate\": \"rovix\"` in generated `package.json`) providing 8 code generators and offline `rovix doctor` diagnostics."
      ]
    },
    {
      "text": "Neither CLI duplicates package-manager lifecycle commands — generated apps run `dev`, `build`, `start`, `typecheck`, `test`, and ORM commands (`db:generate`, `db:migrate`, etc.) via normal scripts."
    },
    {
      "title": "2. Project Initializer: `create-rovixjs`"
    },
    {
      "title": "Supported Options (`packages/create-rovixjs/src/args.ts`)",
      "table": {
        "headers": [
          "Option",
          "Short",
          "Allowed Values",
          "Notes"
        ],
        "rows": [
          [
            "`--starter <type>`",
            "`-s`",
            "`minimal`, `database`",
            "Base project architecture"
          ],
          [
            "`--database <orm>`",
            "`-d`",
            "`prisma`, `drizzle`, `mongoose`",
            "ORM/ODM when `--starter database`"
          ],
          [
            "`--dialect <dialect>`",
            "—",
            "`postgresql`, `mysql`, `sqlite`",
            "SQL dialect for `drizzle` and `prisma`"
          ],
          [
            "`--package-manager <pm>`",
            "`-p`",
            "`pnpm`, `npm`, `yarn`",
            "Dependency installer & scripts"
          ],
          [
            "`--install` / `--skip-install`",
            "`--no-install`",
            "boolean",
            "Run or skip install (`--skip-install` skips network install)"
          ],
          [
            "`--git` / `--skip-git`",
            "`--no-git`",
            "boolean",
            "Initialize Git or skip"
          ],
          [
            "`--plan <file.json>`",
            "—",
            "file path",
            "Non-interactive declarative JSON scaffold plan"
          ],
          [
            "`--yes`",
            "`-y`",
            "boolean",
            "Skip wizard prompts using defaults"
          ],
          [
            "`--dry-run`",
            "—",
            "boolean",
            "Print files and plan without writing to disk"
          ],
          [
            "`--package-scope <scope>`",
            "—",
            "`@rovixjs`, `@rovixjs-internal`",
            "Generated import scope (defaults to `@rovixjs-internal` unless `ROVIXJS_PUBLIC_PACKAGES=true`)"
          ],
          [
            "`--help` / `--version`",
            "`-h`, `-v`",
            "boolean",
            "Print help text or version (`0.0.0`)"
          ]
        ]
      }
    },
    {
      "title": "Database Starter File Layouts (`packages/create-rovixjs/src/templates/*`)",
      "table": {
        "headers": [
          "ORM (`--database`)",
          "Generated Integration & Scripts",
          "Token Access Helper"
        ],
        "rows": [
          [
            "**`minimal`**",
            "Stateless app with `bodyParser: true`, `observability()`, `/health/live`, `/health/ready`, `/api/greeting`",
            "N/A"
          ],
          [
            "**`drizzle`**",
            "`drizzle.config.ts`, `src/database/schema.ts`, `src/database/connection.ts`, `db:generate`, `db:migrate`, `db:studio`",
            "`getDrizzleToken()` from `@rovixjs-internal/db-drizzle`"
          ],
          [
            "**`prisma`**",
            "`prisma/schema.prisma`, `src/database/prisma.ts`, `db:generate`, `db:migrate`, `db:studio`",
            "`getPrismaToken()` from `@rovixjs-internal/db-prisma`"
          ],
          [
            "**`mongoose`**",
            "`src/database/connection.ts`, `src/database/models/user.model.ts`, `db:seed`",
            "`getMongooseToken()` / `getMongooseModelToken()` from `@rovixjs-internal/db-mongoose`"
          ]
        ]
      },
      "text": "*(Unsupported flags such as `--template`, `--db`, or `--pm` do not exist and are rejected by the argument parser.)*"
    },
    {
      "title": "3. Developer CLI: `rovix` (`@rovixjs-internal/cli`)",
      "text": "Run via package manager exec (`pnpm exec rovix`, `npm exec -- rovix`, `yarn rovix`) or `npm run generate -- ...`:"
    },
    {
      "title": "Top-Level Commands",
      "table": {
        "headers": [
          "Command",
          "Alias",
          "Purpose"
        ],
        "rows": [
          [
            "`rovix generate <type> <name>`",
            "`rovix g <type> <name>`",
            "Scaffold typed feature, route, controller, service, repository, middleware, guard, or validator files"
          ],
          [
            "`rovix doctor`",
            "—",
            "Inspect dependencies, `tsconfig.json`, folder layout, `.env`, and Node version (read-only, offline)"
          ],
          [
            "`rovix help`",
            "`--help`, `-h`",
            "Display CLI help"
          ],
          [
            "`rovix version`",
            "`--version`, `-v`",
            "Print CLI version (`0.0.0`)"
          ]
        ]
      },
      "text": "*(Commands like `rovix generate module`, `rovix inspect:di`, `rovix dev`, or `rovix migrate` do **not** exist.)*"
    },
    {
      "title": "Exact Supported Generator Types (`8` Types)",
      "table": {
        "headers": [
          "Type",
          "Aliases",
          "Default Style",
          "Output Path Pattern"
        ],
        "rows": [
          [
            "`controller`",
            "`c`",
            "`class`",
            "`src/features/<kebab-name>/<kebab-name>.controller.ts`"
          ],
          [
            "`route`",
            "`rt`",
            "`functional`",
            "`src/features/<kebab-name>/<kebab-name>.route.ts`"
          ],
          [
            "`service`",
            "`s`",
            "`class`",
            "`src/features/<kebab-name>/<kebab-name>.service.ts`"
          ],
          [
            "`repository`",
            "`r`, `repo`",
            "`class`",
            "`src/features/<kebab-name>/<kebab-name>.repository.ts`"
          ],
          [
            "`middleware`",
            "`m`",
            "`functional`",
            "`src/middleware/<kebab-name>.middleware.ts`"
          ],
          [
            "`guard`",
            "*(no alias)*",
            "`functional`",
            "`src/guards/<kebab-name>.guard.ts`"
          ],
          [
            "`validator`",
            "`v`",
            "`functional`",
            "`src/validators/<kebab-name>.validator.ts`"
          ],
          [
            "`feature`",
            "`f`",
            "`functional`",
            "`src/features/<kebab-name>/<kebab-name>.feature.ts`"
          ]
        ]
      },
      "text": "*(Verify exact `validators` path in generated output using `--dry-run` before writing.)*"
    },
    {
      "title": "Generator Flags (`packages/cli/src/commands/generate.ts`)",
      "list": [
        "`--style, -s <functional|class>`: Override generated style.",
        "`--directory, -d <path>`: Override default destination directory.",
        "`--cwd <path>`: Run against another project root directory.",
        "`--overwrite`: Allow overwriting existing files (without `--overwrite`, conflicts fail safely).",
        "`--dry-run`: Preview generated files without modifying disk.",
        "`--package-scope <scope>`: Force `@rovixjs` or `@rovixjs-internal` imports.",
        "`--help, -h`: Print generator help."
      ]
    },
    {
      "title": "Examples",
      "code": {
        "id": "cli-code-1",
        "language": "bash",
        "content": "rovix generate route orders\nrovix g service billing --style functional\nrovix g repository orders --style class --dry-run\nrovix doctor --json",
        "executable": false,
        "verificationType": "cli",
        "verificationNotes": "Verified against live CLI parser and help output"
      }
    },
    {
      "title": "4. `rovix doctor` Diagnostics (`packages/cli/src/commands/doctor.ts`)",
      "text": "`rovix doctor` never edits files or hits the network. It validates:",
      "list": [
        "Core dependencies (`core`, `node`, `router`) and scope consistency (`@rovixjs/*` vs `@rovixjs-internal/*`).",
        "Paired ORM adapters (`db-prisma`, `db-drizzle`, `db-mongoose`).",
        "Observability (`observability`), logging (`logger-pino`), `security`, and `validation` declarations.",
        "ESM `\"type\": \"module\"`, `tsconfig.json` strictness/NodeNext settings, environment template presence, and Node runtime compatibility."
      ]
    },
    {
      "title": "5. Next Steps",
      "list": [
        "[Installation & Setup](/docs/installation) — Practice creating your first starter with exact CLI flags.",
        "[Testing Guide](/docs/testing) — Test generated routes and services cleanly with Vitest."
      ]
    }
  ]
};

export default doc;
