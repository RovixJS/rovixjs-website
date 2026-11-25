# CLI & Developer Tooling

**Framework Packages:** `create-rovixjs` (`0.0.0`, `private: true`), `@rovixjs-internal/cli` (`0.0.0`, `private: true`, binary `rovix`)  
**Audience:** Backend Developers  
**Level:** Beginner  
**Prerequisites:** [Installation & Setup](../getting-started/INSTALLATION.md), [Package Identity & Status](../getting-started/PACKAGE_IDENTITY.md)  
**Related Guides:** [Project Structure](../getting-started/PROJECT_STRUCTURE.md), [Testing Guide](../operations/TESTING.md)

---

## 1. Two-Tier CLI Architecture (`ADR-032`, `ADR-036`)

RovixJS splits scaffolding and in-project developer tooling cleanly into two packages:

1. **`create-rovixjs` (`packages/create-rovixjs`)**: Scaffolds brand-new projects safely using transactional parent-volume staging, flag/plan parsing, and package-manager invocation.
2. **`@rovixjs-internal/cli` / `rovix` binary (`packages/cli`)**: Installed as a project `devDependency` (`"generate": "rovix"` in generated `package.json`) providing 8 code generators and offline `rovix doctor` diagnostics.

Neither CLI duplicates package-manager lifecycle commands — generated apps run `dev`, `build`, `start`, `typecheck`, `test`, and ORM commands (`db:generate`, `db:migrate`, etc.) via normal scripts.

---

## 2. Project Initializer: `create-rovixjs`

### Supported Options (`packages/create-rovixjs/src/args.ts`)

| Option | Short | Allowed Values | Notes |
| :--- | :--- | :--- | :--- |
| `--starter <type>` | `-s` | `minimal`, `database` | Base project architecture |
| `--database <orm>` | `-d` | `prisma`, `drizzle`, `mongoose` | ORM/ODM when `--starter database` |
| `--dialect <dialect>` | — | `postgresql`, `mysql`, `sqlite` | SQL dialect for `drizzle` and `prisma` |
| `--package-manager <pm>` | `-p` | `pnpm`, `npm`, `yarn` | Dependency installer & scripts |
| `--install` / `--skip-install` | `--no-install` | boolean | Run or skip install (`--skip-install` skips network install) |
| `--git` / `--skip-git` | `--no-git` | boolean | Initialize Git or skip |
| `--plan <file.json>` | — | file path | Non-interactive declarative JSON scaffold plan |
| `--yes` | `-y` | boolean | Skip wizard prompts using defaults |
| `--dry-run` | — | boolean | Print files and plan without writing to disk |
| `--package-scope <scope>` | — | `@rovixjs`, `@rovixjs-internal` | Generated import scope (defaults to `@rovixjs-internal` unless `ROVIXJS_PUBLIC_PACKAGES=true`) |
| `--help` / `--version` | `-h`, `-v` | boolean | Print help text or version (`0.0.0`) |

### Database Starter File Layouts (`packages/create-rovixjs/src/templates/*`)

| ORM (`--database`) | Generated Integration & Scripts | Token Access Helper |
| :--- | :--- | :--- |
| **`minimal`** | Stateless app with `bodyParser: true`, `observability()`, `/health/live`, `/health/ready`, `/api/greeting` | N/A |
| **`drizzle`** | `drizzle.config.ts`, `src/database/schema.ts`, `src/database/connection.ts`, `db:generate`, `db:migrate`, `db:studio` | `getDrizzleToken()` from `@rovixjs-internal/db-drizzle` |
| **`prisma`** | `prisma/schema.prisma`, `src/database/prisma.ts`, `db:generate`, `db:migrate`, `db:studio` | `getPrismaToken()` from `@rovixjs-internal/db-prisma` |
| **`mongoose`** | `src/database/connection.ts`, `src/database/models/user.model.ts`, `db:seed` | `getMongooseToken()` / `getMongooseModelToken()` from `@rovixjs-internal/db-mongoose` |

*(Unsupported flags such as `--template`, `--db`, or `--pm` do not exist and are rejected by the argument parser.)*

---

## 3. Developer CLI: `rovix` (`@rovixjs-internal/cli`)

Run via package manager exec (`pnpm exec rovix`, `npm exec -- rovix`, `yarn rovix`) or `npm run generate -- ...`:

### Top-Level Commands

| Command | Alias | Purpose |
| :--- | :--- | :--- |
| `rovix generate <type> <name>` | `rovix g <type> <name>` | Scaffold typed feature, route, controller, service, repository, middleware, guard, or validator files |
| `rovix doctor` | — | Inspect dependencies, `tsconfig.json`, folder layout, `.env`, and Node version (read-only, offline) |
| `rovix help` | `--help`, `-h` | Display CLI help |
| `rovix version` | `--version`, `-v` | Print CLI version (`0.0.0`) |

*(Commands like `rovix generate module`, `rovix inspect:di`, `rovix dev`, or `rovix migrate` do **not** exist.)*

### Exact Supported Generator Types (`8` Types)

| Type | Aliases | Default Style | Output Path Pattern |
| :--- | :--- | :--- | :--- |
| `controller` | `c` | `class` | `src/features/<kebab-name>/<kebab-name>.controller.ts` |
| `route` | `rt` | `functional` | `src/features/<kebab-name>/<kebab-name>.route.ts` |
| `service` | `s` | `class` | `src/features/<kebab-name>/<kebab-name>.service.ts` |
| `repository` | `r`, `repo` | `class` | `src/features/<kebab-name>/<kebab-name>.repository.ts` |
| `middleware` | `m` | `functional` | `src/middleware/<kebab-name>.middleware.ts` |
| `guard` | *(no alias)* | `functional` | `src/guards/<kebab-name>.guard.ts` |
| `validator` | `v` | `functional` | `src/validators/<kebab-name>.validator.ts` |
| `feature` | `f` | `functional` | `src/features/<kebab-name>/<kebab-name>.feature.ts` |

*(Verify exact `validators` path in generated output using `--dry-run` before writing.)*

### Generator Flags (`packages/cli/src/commands/generate.ts`)

- `--style, -s <functional|class>`: Override generated style.
- `--directory, -d <path>`: Override default destination directory.
- `--cwd <path>`: Run against another project root directory.
- `--overwrite`: Allow overwriting existing files (without `--overwrite`, conflicts fail safely).
- `--dry-run`: Preview generated files without modifying disk.
- `--package-scope <scope>`: Force `@rovixjs` or `@rovixjs-internal` imports.
- `--help, -h`: Print generator help.

### Examples

```bash
rovix generate route orders
rovix g service billing --style functional
rovix g repository orders --style class --dry-run
rovix doctor --json
```

---

## 4. `rovix doctor` Diagnostics (`packages/cli/src/commands/doctor.ts`)

`rovix doctor` never edits files or hits the network. It validates:
- Core dependencies (`core`, `node`, `router`) and scope consistency (`@rovixjs/*` vs `@rovixjs-internal/*`).
- Paired ORM adapters (`db-prisma`, `db-drizzle`, `db-mongoose`).
- Observability (`observability`), logging (`logger-pino`), `security`, and `validation` declarations.
- ESM `"type": "module"`, `tsconfig.json` strictness/NodeNext settings, environment template presence, and Node runtime compatibility.

---

## 5. Next Steps

- [Installation & Setup](../getting-started/INSTALLATION.md) — Practice creating your first starter with exact CLI flags.
- [Testing Guide](../operations/TESTING.md) — Test generated routes and services cleanly with Vitest.
