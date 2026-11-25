# Installation & Setup

**Framework Package:** `create-rovixjs` (`0.0.0`, `private: true`)  
**Audience:** Backend Developers, Full-Stack Engineers  
**Level:** Beginner  
**Prerequisites:** Node.js (verified on `v24.20.0`; ESM `NodeNext` environment), `pnpm`, `npm`, or `yarn`  
**Related Guides:** [Package Identity & Status](./PACKAGE_IDENTITY.md), [Getting Started](./QUICKSTART.md), [CLI & Generators](../cli/CLI_AND_GENERATORS.md)

---

## 1. What Is This & Why Does It Exist?

`create-rovixjs` is the official project initializer for RovixJS. Instead of assembling `tsconfig.json`, ESM module resolution, Vitest setup, health endpoints, database wiring, and lifecycle shutdown boilerplate by hand, `create-rovixjs` validates your options and scaffolds a complete runnable TypeScript project atomically using parent-filesystem staging.

---

## 2. Publication Status & How to Run Today

> [!IMPORTANT]
> RovixJS packages (`0.0.0`, `private: true`) are **not yet published on the public npm registry**. Running `npx create-rovixjs@latest` against `registry.npmjs.org` will not succeed until public release. See [Package Identity & Status](./PACKAGE_IDENTITY.md).

### Option A: Run from the Local RovixJS Monorepo

Clone and build the framework monorepo, then invoke `create-rovixjs` directly via Node.js:

```bash
pnpm install
pnpm build
node packages/create-rovixjs/bin/create-rovixjs.js my-app --starter minimal --skip-install --yes
```

Because packages are currently unpublished, passing `--skip-install` lets you link or install packed tarballs (`.packages/*.tgz`) from the local workspace before running `npm run typecheck` and `npm test`.

### Option B: Intended Public CLI Invocation (After Publication)

Once `create-rovixjs` and `@rovixjs/*` are published to npm:

```bash
# Interactive wizard
npx create-rovixjs@latest my-app
```

---

## 3. Exact Supported CLI Flags & Options (`create-rovixjs`)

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
| `--package-scope <scope>` | — | `@rovixjs` \| `@rovixjs-internal` | `@rovixjs-internal` (unless `ROVIXJS_PUBLIC_PACKAGES=true`) | Choose dependency scope written to generated `package.json` & `.ts` imports |
| `--help` | `-h` | boolean | `false` | Print CLI help message and exit `0` |
| `--version` | `-v` | boolean | `false` | Print `create-rovixjs` version (`0.0.0`) and exit `0` |

> [!WARNING]
> Legacy or unimplemented flags such as `--template`, `--db`, and `--pm` are **not supported** by `create-rovixjs`. Unknown flags fail parsing instead of silently falling back.

---

## 4. Verified CLI Examples

All 12 examples below match `packages/create-rovixjs/src/args.ts` and `packages/create-rovixjs/src/wizard.ts` (replace `create-rovixjs` with `node packages/create-rovixjs/bin/create-rovixjs.js` when running directly inside a local monorepo checkout):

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
  "initGit": true,
  "packageScope": "@rovixjs-internal"
}
```

---

## 5. Interactive Wizard Prompts

When invoked without `--yes` or `--plan`, the interactive wizard prompts in sequence (`packages/create-rovixjs/src/wizard.ts`):

1. **Project name** (if not supplied as positional arg; validated against npm naming & Windows reserved-name rules).
2. **Starter type**: `minimal` or `database`.
3. **Database ORM** (only when `database` is chosen): `prisma`, `drizzle`, or `mongoose`.
4. **SQL dialect** (only when `prisma` or `drizzle` is chosen): `postgresql`, `mysql`, or `sqlite`.
5. **Package manager**: `pnpm`, `npm`, or `yarn`.
6. **Dependency installation & Git initialization**: confirm install (`yes`/`no`) and git init (`yes`/`no`).

---

## 6. Transactional Staging & Existing Directory Policy

To protect existing work and prevent partial scaffolds:

- **Does not exist**: Created safely.
- **Exists and empty**: Allowed after canonical path and symlink boundary checks.
- **Exists and non-empty**: Immediately aborts without overwriting files.
- **Atomic staging**: Templates are rendered in a sibling staging directory `.rovixjs-staging-<8hex>` on the same filesystem volume, verified (`package.json`/`tsconfig.json` integrity), and published cleanly. On interruption (`SIGINT`/`SIGTERM`) or error, the staging folder is removed automatically.

---

## 7. Next Steps

- [Getting Started](./QUICKSTART.md) — Explore the generated entry points and boot your first server.
- [CLI & Generators](../cli/CLI_AND_GENERATORS.md) — Scaffold routes, services, features, and run `rovix doctor`.
