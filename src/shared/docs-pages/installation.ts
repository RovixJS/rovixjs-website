// AUTO-GENERATED from docs/getting-started/INSTALLATION.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "installation",
  "title": "Installation & Setup",
  "section": "Getting Started",
  "description": "Install prerequisites, exact create-rovixjs flags (--starter, --database, --dialect, --package-manager, --plan), interactive wizard, and local monorepo usage.",
  "keywords": [
    "install",
    "setup",
    "create-rovixjs",
    "starter",
    "dialect",
    "pnpm",
    "npm",
    "yarn"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-learn-why-create-rovixjs-exists",
      "text": "1. Learn: Why `create-rovixjs` Exists",
      "level": 2
    },
    {
      "id": "2-quick-installation-from-npm-v010",
      "text": "2. Quick Installation from npm (`v0.1.0`)",
      "level": 2
    },
    {
      "id": "option-a-scaffold-a-new-project-recommended",
      "text": "Option A: Scaffold a New Project (Recommended)",
      "level": 3
    },
    {
      "id": "option-b-run-from-a-local-rovixjs-monorepo-checkout",
      "text": "Option B: Run from a Local RovixJS Monorepo Checkout",
      "level": 3
    },
    {
      "id": "3-explore-api-exact-supported-create-rovixjs-flags",
      "text": "3. Explore API: Exact Supported `create-rovixjs` Flags",
      "level": 2
    },
    {
      "id": "4-verified-cli-command-recipes",
      "text": "4. Verified CLI Command Recipes",
      "level": 2
    },
    {
      "id": "5-understand-interactive-wizard-&-safety-guarantees",
      "text": "5. Understand: Interactive Wizard & Safety Guarantees",
      "level": 2
    },
    {
      "id": "interactive-prompt-sequence",
      "text": "Interactive Prompt Sequence",
      "level": 3
    },
    {
      "id": "transactional-staging-&-existing-directory-policy",
      "text": "Transactional Staging & Existing Directory Policy",
      "level": 3
    },
    {
      "id": "6-next-steps",
      "text": "6. Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. Learn: Why `create-rovixjs` Exists",
      "text": "Instead of configuring TypeScript `NodeNext` ESM resolution, strict compiler flags, starter health probes, configuration redaction, database adapters, and Vitest test scripts by hand, `create-rovixjs` validates your choices and scaffolds a ready-to-run TypeScript project safely using atomic parent-filesystem staging."
    },
    {
      "text": "`create-rovixjs` requires **zero runtime npm dependencies** (`node:*` built-ins only), including Node's native `util.parseArgs` (`Node.js >= 18.3.0`)."
    },
    {
      "title": "2. Quick Installation from npm (`v0.1.0`)",
      "text": "RovixJS (`0.1.0`) is published on the public npm registry (`@rovixjs/*` and `create-rovixjs`)."
    },
    {
      "title": "Option A: Scaffold a New Project (Recommended)",
      "headingLevel": 3,
      "code": {
        "id": "installation-code-1",
        "language": "bash",
        "content": "# Interactive wizard\nnpx create-rovixjs@latest my-app\n\n# Non-interactive minimal API\nnpx create-rovixjs@latest my-app --starter minimal --yes\n\n# Using npm create (note `--` flag forwarding separator for npm!)\nnpm create rovixjs@latest my-app -- --starter minimal --yes\n\n# Using pnpm or yarn\npnpm create rovixjs my-app --starter minimal --package-manager pnpm --yes\nyarn create rovixjs my-app --starter minimal --package-manager yarn --yes",
        "executable": false,
        "verificationType": "cli",
        "verificationNotes": "Verified against live CLI parser, execution, and help output"
      }
    },
    {
      "callout": {
        "type": "tip",
        "text": "**Passing Flags Through `npm create`**: When invoking via `npm create`, you must insert `--` before CLI flags (for example `npm create rovixjs@latest my-app -- --starter database --yes`), otherwise `npm` consumes `--starter` instead of forwarding it to `create-rovixjs`."
      }
    },
    {
      "title": "Option B: Run from a Local RovixJS Monorepo Checkout",
      "headingLevel": 3,
      "text": "If you are contributing to the framework monorepo itself:",
      "code": {
        "id": "installation-code-2",
        "language": "bash",
        "content": "pnpm install\npnpm build\nnode packages/create-rovixjs/bin/create-rovixjs.js my-app --starter minimal --skip-install --yes",
        "executable": false,
        "verificationType": "cli",
        "verificationNotes": "Verified against live CLI parser, execution, and help output"
      }
    },
    {
      "title": "3. Explore API: Exact Supported `create-rovixjs` Flags",
      "text": "All flags below are verified against `packages/create-rovixjs/src/args.ts` and `create-rovixjs --help`:",
      "table": {
        "headers": [
          "Flag",
          "Alias",
          "Values / Type",
          "Default",
          "Purpose"
        ],
        "rows": [
          [
            "`--starter <type>`",
            "`-s`",
            "`minimal` | `database`",
            "`minimal`",
            "Starter architecture (`minimal` stateless API vs `database`-backed starter)"
          ],
          [
            "`--database <orm>`",
            "`-d`",
            "`prisma` | `drizzle` | `mongoose`",
            "`none` (`prisma` if `--starter database` with `-y`)",
            "ORM/ODM adapter when `--starter database`"
          ],
          [
            "`--dialect <dialect>`",
            "—",
            "`postgresql` | `mysql` | `sqlite`",
            "`postgresql` (for SQL ORMs)",
            "SQL dialect for `drizzle` (and `prisma` schema datasource)"
          ],
          [
            "`--package-manager <pm>`",
            "`-p`",
            "`pnpm` | `npm` | `yarn`",
            "Auto-detected (defaults to `npm`)",
            "Package manager for install & printed instructions"
          ],
          [
            "`--install` / `--skip-install`",
            "`--no-install`",
            "boolean",
            "`--install` (`true`)",
            "Run or skip dependency installation after scaffolding"
          ],
          [
            "`--git` / `--skip-git`",
            "`--no-git`",
            "boolean",
            "`--git` (`true`)",
            "Initialize or skip `git init` in the target project"
          ],
          [
            "`--plan <file.json>`",
            "—",
            "file path",
            "—",
            "Load deterministic scaffold options from a JSON plan file"
          ],
          [
            "`--yes`",
            "`-y`",
            "boolean",
            "`false`",
            "Non-interactive mode accepting defaults for omitted choices"
          ],
          [
            "`--dry-run`",
            "—",
            "boolean",
            "`false`",
            "Validate inputs and print planned files without writing to disk"
          ],
          [
            "`--package-scope <scope>`",
            "—",
            "`@rovixjs` | `@rovixjs`",
            "`@rovixjs`",
            "Choose dependency scope written to generated `package.json` & `.ts` imports"
          ],
          [
            "`--help`",
            "`-h`",
            "boolean",
            "`false`",
            "Print CLI help message and exit `0`"
          ],
          [
            "`--version`",
            "`-v`",
            "boolean",
            "`false`",
            "Print `create-rovixjs` version (`0.1.0`) and exit `0`"
          ]
        ]
      }
    },
    {
      "callout": {
        "type": "warning",
        "text": "Legacy or shortened aliases such as `--template`, `--db`, and `--pm` are **not supported** by `create-rovixjs`. Unknown flags fail parsing immediately with exit code `1` instead of silently falling back."
      }
    },
    {
      "title": "4. Verified CLI Command Recipes",
      "text": "All examples below match `packages/create-rovixjs/src/args.ts` and `packages/create-rovixjs/src/wizard.ts` (replace `create-rovixjs` with `node /path/to/rovixjs/packages/create-rovixjs/bin/create-rovixjs.js` inside a local monorepo checkout):",
      "code": {
        "id": "installation-code-3",
        "language": "bash",
        "content": "# 1. Minimal stateless API project\ncreate-rovixjs my-api --starter minimal --yes\n\n# 2. Database project (defaults to prisma + postgresql when -y is passed)\ncreate-rovixjs my-db-api --starter database --yes\n\n# 3. Prisma ORM selection\ncreate-rovixjs my-prisma-api --starter database --database prisma --yes\n\n# 4. Drizzle ORM selection (PostgreSQL default)\ncreate-rovixjs my-drizzle-api --starter database --database drizzle --yes\n\n# 5. Mongoose ODM selection (MongoDB)\ncreate-rovixjs my-mongo-api --starter database --database mongoose --yes\n\n# 6. Explicit SQL dialect selection (postgresql | mysql | sqlite)\ncreate-rovixjs my-mysql-api --starter database --database drizzle --dialect mysql --yes\ncreate-rovixjs my-sqlite-api --starter database --database drizzle --dialect sqlite --yes\n\n# 7. Package manager selection (pnpm | npm | yarn)\ncreate-rovixjs my-pnpm-app --starter minimal --package-manager pnpm --yes\n\n# 8. Skip automatic dependency installation (essential for offline / local tarball workflows)\ncreate-rovixjs my-offline-app --starter minimal --skip-install --yes\n\n# 9. Skip Git repository initialization\ncreate-rovixjs my-no-git-app --starter minimal --skip-git --yes\n\n# 10. Simulate without writing files (--dry-run)\ncreate-rovixjs preview-app --starter database --database drizzle --dialect postgresql --dry-run\n\n# 11. Deterministic JSON plan file (--plan)\ncreate-rovixjs --plan ./project-plan.json --yes\n\n# 12. Help and version\ncreate-rovixjs --help\ncreate-rovixjs --version",
        "executable": false,
        "verificationType": "cli",
        "verificationNotes": "Verified against live CLI parser, execution, and help output"
      }
    },
    {
      "text": "Example `project-plan.json`:",
      "code": {
        "id": "installation-code-4",
        "language": "json",
        "content": "{\n  \"projectName\": \"orders-api\",\n  \"starter\": \"database\",\n  \"database\": \"drizzle\",\n  \"dialect\": \"postgresql\",\n  \"packageManager\": \"pnpm\",\n  \"installDependencies\": false,\n  \"initializeGit\": true,\n  \"packageScope\": \"@rovixjs\"\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "json-config",
        "verificationNotes": "JSON configuration validated via JSON.parse"
      }
    },
    {
      "text": "*(Legacy `\"initGit\"` is also accepted as an alias for `\"initializeGit\"` when passed inside a `--plan` JSON file.)*"
    },
    {
      "title": "5. Understand: Interactive Wizard & Safety Guarantees"
    },
    {
      "title": "Interactive Prompt Sequence",
      "headingLevel": 3,
      "text": "When invoked without `--yes` or `--plan` in a TTY terminal, `create-rovixjs` prompts step-by-step:",
      "list": [
        "**Project name** (validated against npm naming rules and Windows reserved device names).",
        "**Starter type**: `minimal` or `database`.",
        "**Database ORM** (when `database` is chosen): `prisma`, `drizzle`, or `mongoose`.",
        "**SQL dialect** (when `prisma` or `drizzle` is chosen): `postgresql`, `mysql`, or `sqlite`.",
        "**Package manager**: `pnpm`, `npm`, or `yarn`.",
        "**Dependency installation & Git initialization**: confirm install and `git init`."
      ],
      "listOrdered": true
    },
    {
      "title": "Transactional Staging & Existing Directory Policy",
      "headingLevel": 3,
      "text": "To protect existing workspaces and avoid half-written projects:",
      "list": [
        "**Target does not exist**: Created atomically via staging.",
        "**Target exists and is empty**: Allowed after canonical path and symlink safety checks.",
        "**Target exists and is non-empty**: Immediately aborts with exit code `1` without overwriting any files.",
        "**Atomic staging**: Templates are written into a sibling `.rovixjs-staging-<hex>` directory on the same filesystem volume, verified before move/rename, and automatically deleted on interruption (`SIGINT`/`SIGTERM`) or error."
      ]
    },
    {
      "title": "6. Next Steps",
      "list": [
        "[Getting Started](/docs/getting-started) — Write your first HTTP server and complete interactive exercises.",
        "[Project Structure](/docs/project-structure) — Inspect the Minimal and Database starter file trees.",
        "[CLI & Generators](/docs/cli) — Follow 5 guided CLI tutorials and generate features with `rovix generate`."
      ]
    }
  ]
};

export default doc;
