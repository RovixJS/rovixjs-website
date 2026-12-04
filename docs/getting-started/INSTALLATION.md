# Installation & Setup

**Framework Package:** `create-rovixjs` (`0.1.0`, `MIT`)
**Audience:** Complete Beginners, Backend Developers, Full-Stack Engineers
**Level:** Beginner
**Prerequisites:** Node.js `>= 20.18.0` (verified on Node.js `v20`–`v24` with ESM `NodeNext`), `pnpm`, `npm`, or `yarn`
**Related Guides:** [Package Identity & Status](./PACKAGE_IDENTITY.md), [Getting Started](./QUICKSTART.md), [CLI & Generators](../cli/CLI_AND_GENERATORS.md)

---

## 1. Learn: Why `create-rovixjs` Exists

Instead of configuring TypeScript `NodeNext` ESM resolution, strict compiler flags, starter health probes, configuration redaction, database adapters, and Vitest test scripts by hand, `create-rovixjs` validates your choices and scaffolds a ready-to-run TypeScript project safely using atomic parent-filesystem staging.

`create-rovixjs` requires **zero runtime npm dependencies** (`node:*` built-ins only), including Node's native `util.parseArgs` (`Node.js >= 18.3.0`).

---

## 2. Quick Installation from npm (`v0.1.0`)

RovixJS (`0.1.0`) is published on the public npm registry (`@rovixjs/*` and `create-rovixjs`).

### Option A: Scaffold a New Project (Recommended)

```bash
# Interactive wizard
npx create-rovixjs@latest my-app

# Non-interactive minimal API
npx create-rovixjs@latest my-app --starter minimal --yes

# Using npm create (note `--` flag forwarding separator for npm!)
npm create rovixjs@latest my-app -- --starter minimal --yes

# Using pnpm or yarn
pnpm create rovixjs my-app --starter minimal --package-manager pnpm --yes
yarn create rovixjs my-app --starter minimal --package-manager yarn --yes
```

> [!TIP]
> **Passing Flags Through `npm create`**: When invoking via `npm create`, you must insert `--` before CLI flags (for example `npm create rovixjs@latest my-app -- --starter database --yes`), otherwise `npm` consumes `--starter` instead of forwarding it to `create-rovixjs`.

### Option B: Run from a Local RovixJS Monorepo Checkout

If you are contributing to the framework monorepo itself:

```bash
pnpm install
pnpm build
node packages/create-rovixjs/bin/create-rovixjs.js my-app --starter minimal --skip-install --yes
```

---

## 3. Explore API: Exact Supported `create-rovixjs` Flags

All flags below are verified against `packages/create-rovixjs/src/args.ts` and `create-rovixjs --help`:

| Flag | Alias | Values / Type | Default | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `--starter <type>` | `-s` | `minimal` \| `database` | `minimal` | Starter architecture (`minimal` stateless API vs `database`-backed starter) |
| `--database <orm>` | `-d` | `prisma` \| `drizzle` \| `mongoose` | `none` (`prisma` if `--starter database` with `-y`) | ORM/ODM adapter when `--starter database` |
| `--dialect <dialect>` | — | `postgresql` \| `mysql` \| `sqlite` | `postgresql` (for SQL ORMs) | SQL dialect for `drizzle` (and `prisma` schema datasource) |
| `--package-manager <pm>` | `-p` | `pnpm` \| `npm` \| `yarn` | Auto-detected (defaults to `npm`) | Package manager for install & printed instructions |
| `--install` / `--skip-install` | `--no-install` | boolean | `--install` (`true`) | Run or skip dependency installation after scaffolding |
| `--git` / `--skip-git` | `--no-git` | boolean | `--git` (`true`) | Initialize or skip `git init` in the target project |
| `--plan <file.json>` | — | file path | — | Load deterministic scaffold options from a JSON plan file |
| `--yes` | `-y` | boolean | `false` | Non-interactive mode accepting defaults for omitted choices |
| `--dry-run` | — | boolean | `false` | Validate inputs and print planned files without writing to disk |
| `--package-scope <scope>` | — | `@rovixjs` \| `@rovixjs` | `@rovixjs` | Choose dependency scope written to generated `package.json` & `.ts` imports |
| `--help` | `-h` | boolean | `false` | Print CLI help message and exit `0` |
| `--version` | `-v` | boolean | `false` | Print `create-rovixjs` version (`0.1.0`) and exit `0` |

> [!WARNING]
> Legacy or shortened aliases such as `--template`, `--db`, and `--pm` are **not supported** by `create-rovixjs`. Unknown flags fail parsing immediately with exit code `1` instead of silently falling back.

---

## 4. Verified CLI Command Recipes

All examples below match `packages/create-rovixjs/src/args.ts` and `packages/create-rovixjs/src/wizard.ts` (replace `create-rovixjs` with `node /path/to/rovixjs/packages/create-rovixjs/bin/create-rovixjs.js` inside a local monorepo checkout):

```bash
# 1. Minimal stateless API project
create-rovixjs my-api --starter minimal --yes

# 2. Database project (defaults to prisma + postgresql when -y is passed)
create-rovixjs my-db-api --starter database --yes

# 3. Prisma ORM selection
create-rovixjs my-prisma-api --starter database --database prisma --yes

# 4. Drizzle ORM selection (PostgreSQL default)
create-rovixjs my-drizzle-api --starter database --database drizzle --yes

# 5. Mongoose ODM selection (MongoDB)
create-rovixjs my-mongo-api --starter database --database mongoose --yes

# 6. Explicit SQL dialect selection (postgresql | mysql | sqlite)
create-rovixjs my-mysql-api --starter database --database drizzle --dialect mysql --yes
create-rovixjs my-sqlite-api --starter database --database drizzle --dialect sqlite --yes

# 7. Package manager selection (pnpm | npm | yarn)
create-rovixjs my-pnpm-app --starter minimal --package-manager pnpm --yes

# 8. Skip automatic dependency installation (essential for offline / local tarball workflows)
create-rovixjs my-offline-app --starter minimal --skip-install --yes

# 9. Skip Git repository initialization
create-rovixjs my-no-git-app --starter minimal --skip-git --yes

# 10. Simulate without writing files (--dry-run)
create-rovixjs preview-app --starter database --database drizzle --dialect postgresql --dry-run

# 11. Deterministic JSON plan file (--plan)
create-rovixjs --plan ./project-plan.json --yes

# 12. Help and version
create-rovixjs --help
create-rovixjs --version
```

Example `project-plan.json`:

```json
{
  "projectName": "orders-api",
  "starter": "database",
  "database": "drizzle",
  "dialect": "postgresql",
  "packageManager": "pnpm",
  "installDependencies": false,
  "initializeGit": true,
  "packageScope": "@rovixjs"
}
```
*(Legacy `"initGit"` is also accepted as an alias for `"initializeGit"` when passed inside a `--plan` JSON file.)*

---

## 5. Understand: Interactive Wizard & Safety Guarantees

### Interactive Prompt Sequence

When invoked without `--yes` or `--plan` in a TTY terminal, `create-rovixjs` prompts step-by-step:

1. **Project name** (validated against npm naming rules and Windows reserved device names).
2. **Starter type**: `minimal` or `database`.
3. **Database ORM** (when `database` is chosen): `prisma`, `drizzle`, or `mongoose`.
4. **SQL dialect** (when `prisma` or `drizzle` is chosen): `postgresql`, `mysql`, or `sqlite`.
5. **Package manager**: `pnpm`, `npm`, or `yarn`.
6. **Dependency installation & Git initialization**: confirm install and `git init`.

### Transactional Staging & Existing Directory Policy

To protect existing workspaces and avoid half-written projects:

- **Target does not exist**: Created atomically via staging.
- **Target exists and is empty**: Allowed after canonical path and symlink safety checks.
- **Target exists and is non-empty**: Immediately aborts with exit code `1` without overwriting any files.
- **Atomic staging**: Templates are written into a sibling `.rovixjs-staging-<hex>` directory on the same filesystem volume, verified before move/rename, and automatically deleted on interruption (`SIGINT`/`SIGTERM`) or error.

---

## 6. Next Steps

- [Getting Started](./QUICKSTART.md) — Write your first HTTP server and complete interactive exercises.
- [Project Structure](./PROJECT_STRUCTURE.md) — Inspect the Minimal and Database starter file trees.
- [CLI & Generators](../cli/CLI_AND_GENERATORS.md) — Follow 5 guided CLI tutorials and generate features with `rovix generate`.
