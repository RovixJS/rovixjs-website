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
      "id": "1-what-is-this-&-why-does-it-exist",
      "text": "1. What Is This & Why Does It Exist?",
      "level": 2
    },
    {
      "id": "2-publication-status-&-how-to-run-today",
      "text": "2. Publication Status & How to Run Today",
      "level": 2
    },
    {
      "id": "option-a-run-from-the-local-rovixjs-monorepo",
      "text": "Option A: Run from the Local RovixJS Monorepo",
      "level": 3
    },
    {
      "id": "option-b-intended-public-cli-invocation-after-publication",
      "text": "Option B: Intended Public CLI Invocation (After Publication)",
      "level": 3
    },
    {
      "id": "3-exact-supported-cli-flags-&-options-create-rovixjs",
      "text": "3. Exact Supported CLI Flags & Options (`create-rovixjs`)",
      "level": 2
    },
    {
      "id": "4-verified-cli-examples",
      "text": "4. Verified CLI Examples",
      "level": 2
    },
    {
      "id": "5-interactive-wizard-prompts",
      "text": "5. Interactive Wizard Prompts",
      "level": 2
    },
    {
      "id": "6-transactional-staging-&-existing-directory-policy",
      "text": "6. Transactional Staging & Existing Directory Policy",
      "level": 2
    },
    {
      "id": "7-next-steps",
      "text": "7. Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. What Is This & Why Does It Exist?",
      "text": "`create-rovixjs` is the official project initializer for RovixJS. Instead of assembling `tsconfig.json`, ESM module resolution, Vitest setup, health endpoints, database wiring, and lifecycle shutdown boilerplate by hand, `create-rovixjs` validates your options and scaffolds a complete runnable TypeScript project atomically using parent-filesystem staging."
    },
    {
      "title": "2. Publication Status & How to Run Today",
      "callout": {
        "type": "important",
        "text": "RovixJS packages (`0.0.0`, `private: true`) are **not yet published on the public npm registry**. Running `npx create-rovixjs@latest` against `registry.npmjs.org` will not succeed until public release. See [Package Identity & Status](/docs/package-identity)."
      }
    },
    {
      "title": "Option A: Run from the Local RovixJS Monorepo",
      "text": "Clone and build the framework monorepo, then invoke `create-rovixjs` directly via Node.js:",
      "code": {
        "id": "installation-code-1",
        "language": "bash",
        "content": "pnpm install\npnpm build\nnode packages/create-rovixjs/bin/create-rovixjs.js my-app --starter minimal --skip-install --yes",
        "executable": false,
        "verificationType": "cli",
        "verificationNotes": "Verified against live CLI parser and help output"
      }
    },
    {
      "text": "Because packages are currently unpublished, passing `--skip-install` lets you link or install packed tarballs (`.packages/*.tgz`) from the local workspace before running `npm run typecheck` and `npm test`."
    },
    {
      "title": "Option B: Intended Public CLI Invocation (After Publication)",
      "text": "Once `create-rovixjs` and `@rovixjs/*` are published to npm:",
      "code": {
        "id": "installation-code-2",
        "language": "bash",
        "content": "# Interactive wizard\nnpx create-rovixjs@latest my-app",
        "executable": false,
        "verificationType": "cli",
        "verificationNotes": "Verified against live CLI parser and help output"
      }
    },
    {
      "title": "3. Exact Supported CLI Flags & Options (`create-rovixjs`)",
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
            "`@rovixjs` | `@rovixjs-internal`",
            "`@rovixjs-internal` (unless `ROVIXJS_PUBLIC_PACKAGES=true`)",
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
            "Print `create-rovixjs` version (`0.0.0`) and exit `0`"
          ]
        ]
      },
      "callout": {
        "type": "warning",
        "text": "Legacy or unimplemented flags such as `--template`, `--db`, and `--pm` are **not supported** by `create-rovixjs`. Unknown flags fail parsing instead of silently falling back."
      }
    },
    {
      "title": "4. Verified CLI Examples",
      "text": "All 12 examples below match `packages/create-rovixjs/src/args.ts` and `packages/create-rovixjs/src/wizard.ts` (replace `create-rovixjs` with `node packages/create-rovixjs/bin/create-rovixjs.js` when running directly inside a local monorepo checkout):",
      "code": {
        "id": "installation-code-3",
        "language": "bash",
        "content": "# 1. Minimal stateless API project\ncreate-rovixjs my-api --starter minimal --yes\n\n# 2. Database project (defaults to prisma + postgresql when -y is passed)\ncreate-rovixjs my-db-api --starter database --yes\n\n# 3. Prisma ORM selection\ncreate-rovixjs my-prisma-api --starter database --database prisma --yes\n\n# 4. Drizzle ORM selection (PostgreSQL default)\ncreate-rovixjs my-drizzle-api --starter database --database drizzle --yes\n\n# 5. Mongoose ODM selection (MongoDB)\ncreate-rovixjs my-mongo-api --starter database --database mongoose --yes\n\n# 6. Explicit SQL dialect selection (postgresql | mysql | sqlite)\ncreate-rovixjs my-mysql-api --starter database --database drizzle --dialect mysql --yes\ncreate-rovixjs my-sqlite-api --starter database --database drizzle --dialect sqlite --yes\n\n# 7. Package manager selection (pnpm | npm | yarn)\ncreate-rovixjs my-pnpm-app --starter minimal --package-manager pnpm --yes\n\n# 8. Skip automatic dependency installation (essential for offline / local tarball workflows)\ncreate-rovixjs my-offline-app --starter minimal --skip-install --yes\n\n# 9. Skip Git repository initialization\ncreate-rovixjs my-no-git-app --starter minimal --skip-git --yes\n\n# 10. Simulate without writing files (--dry-run)\ncreate-rovixjs preview-app --starter database --database drizzle --dialect postgresql --dry-run\n\n# 11. Deterministic JSON plan file (--plan)\ncreate-rovixjs --plan ./project-plan.json --yes\n\n# 12. Help and version\ncreate-rovixjs --help\ncreate-rovixjs --version",
        "executable": false,
        "verificationType": "cli",
        "verificationNotes": "Verified against live CLI parser and help output"
      }
    },
    {
      "text": "Example `project-plan.json`:",
      "code": {
        "id": "installation-code-4",
        "language": "json",
        "content": "{\n  \"projectName\": \"orders-api\",\n  \"starter\": \"database\",\n  \"database\": \"drizzle\",\n  \"dialect\": \"postgresql\",\n  \"packageManager\": \"pnpm\",\n  \"installDependencies\": false,\n  \"initGit\": true,\n  \"packageScope\": \"@rovixjs-internal\"\n}",
        "executable": false,
        "verificationType": "none"
      }
    },
    {
      "title": "5. Interactive Wizard Prompts",
      "text": "When invoked without `--yes` or `--plan`, the interactive wizard prompts in sequence (`packages/create-rovixjs/src/wizard.ts`):",
      "list": [
        "**Project name** (if not supplied as positional arg; validated against npm naming & Windows reserved-name rules).",
        "**Starter type**: `minimal` or `database`.",
        "**Database ORM** (only when `database` is chosen): `prisma`, `drizzle`, or `mongoose`.",
        "**SQL dialect** (only when `prisma` or `drizzle` is chosen): `postgresql`, `mysql`, or `sqlite`.",
        "**Package manager**: `pnpm`, `npm`, or `yarn`.",
        "**Dependency installation & Git initialization**: confirm install (`yes`/`no`) and git init (`yes`/`no`)."
      ]
    },
    {
      "title": "6. Transactional Staging & Existing Directory Policy",
      "text": "To protect existing work and prevent partial scaffolds:",
      "list": [
        "**Does not exist**: Created safely.",
        "**Exists and empty**: Allowed after canonical path and symlink boundary checks.",
        "**Exists and non-empty**: Immediately aborts without overwriting files.",
        "**Atomic staging**: Templates are rendered in a sibling staging directory `.rovixjs-staging-<8hex>` on the same filesystem volume, verified (`package.json`/`tsconfig.json` integrity), and published cleanly. On interruption (`SIGINT`/`SIGTERM`) or error, the staging folder is removed automatically."
      ]
    },
    {
      "title": "7. Next Steps",
      "list": [
        "[Getting Started](/docs/getting-started) — Explore the generated entry points and boot your first server.",
        "[CLI & Generators](/docs/cli) — Scaffold routes, services, features, and run `rovix doctor`."
      ]
    }
  ]
};

export default doc;
