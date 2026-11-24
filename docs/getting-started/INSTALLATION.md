# RovixJS Installation & Scaffolding

**Target Audience:** All developers setting up a new RovixJS development environment  
**Prerequisites:** Node.js `>=20.18.0`  
**Tooling Covered:** `create-rovixjs` and `@rovixjs/cli`  
**Verification:** Verified against `tests/cli-unit.test.ts` and `tests/cli-e2e-matrix.test.ts`  

---

## 1. System Requirements

Before creating a RovixJS project, verify your system meets the minimum requirements:

| Requirement | Minimum Supported Version | Recommended | Notes |
|---|---|---|---|
| **Node.js** | `20.18.0` LTS | `22.x` or `24.x` | Pure ESM requires modern Node.js module resolution. |
| **Package Manager** | `npm 9+`, `pnpm 9+`, `yarn 4+` | `pnpm` | RovixJS packages leverage strict workspace symlinks. |
| **Operating System** | Linux, macOS, Windows 10/11 | Any modern OS | Path separators and reserved device names are sanitized automatically. |
| **TypeScript** | `5.0+` | `5.7+` | Strict mode and `NodeNext` resolution required. |

Check your Node.js version in your terminal:

```bash
node -v
# Output should be v20.18.0 or higher
```

---

## 2. Framework Distribution & Workflow Status

To ensure complete clarity between development modes, RovixJS distinguishes three operational workflows:

### A. Currently Executable Local Monorepo Workflow
RovixJS is currently maintained in an unreleased monorepo state (`version: 0.0.0`, `private: true`). When working with the checked-out repository, developers execute commands directly against workspace packages:

```bash
# 1. Install monorepo workspace dependencies
pnpm install

# 2. Build TypeScript monorepo packages (project references)
pnpm build

# 3. Run the interactive scaffolding wizard locally
node packages/create-rovixjs/bin/create-rovixjs.js my-app

# 4. Run the developer CLI locally
node packages/cli/bin/rovix.js doctor
```

For external applications consuming local monorepo builds, packages are referenced via local tarballs (e.g. `file:./.packages/rovixjs-internal-core-0.0.0.tgz`) or pnpm workspace links.

### B. Preview / Planned Public NPM Workflow
Once the framework completes its initial public release (v0.1.0+), the public package distribution will be available through the npm registry under the `@rovixjs/` namespace:

```bash
# [Preview / Planned for Public v0.1.0 Release]
npm create rovixjs@latest my-app
```

> [!NOTE]
> Public npm commands (`npm create rovixjs@latest`, `npm install @rovixjs/core`) are design-complete and verified via automated test fixtures, but are not yet published to the public npm registry. In development, use Workflow A above.

---

## 3. The Interactive Setup Wizard

The interactive wizard (`create-rovixjs`) guides you through configuration steps:

```text
  ____             _          _ ____  
 |  _ \ _____   _(_)_  __   | / ___| 
 | |_) / _ \ \ / / \ \/ /   | \___ \ 
 |  _ < (_) \ V /| |>  < |_| |___) |
 |_| \_\___/ \_/ |_/_/\_\___/|____/  
 Modern High-Performance Node.js Framework

? Project Name: my-app
? Select a starter template:
  ❯ minimal     (Clean HTTP routing, DI container, zero ORM)
    drizzle     (High-speed TypeScript SQL ORM with PostgreSQL/MySQL/SQLite)
    prisma      (Type-safe relational ORM with Prisma Client)
    mongoose    (MongoDB document modeling with native Mongoose schemas)
? Select SQL Dialect: (if drizzle selected)
  ❯ postgresql
    mysql
    sqlite
? Select package manager:
  ❯ pnpm
    npm
    yarn
? Initialize Git repository? (Y/n): Y
```

---

## 4. Non-Interactive CLI Options (Declarative Automation)

For CI/CD pipelines, automated tests, or scripting, you can pass command-line arguments to skip the interactive wizard:

```bash
# In local development repository:
node packages/create-rovixjs/bin/create-rovixjs.js my-app \
  --template drizzle \
  --db postgresql \
  --pm pnpm \
  --git

# [Preview / Planned npm command]:
pnpm create rovixjs my-app \
  --template drizzle \
  --db postgresql \
  --pm pnpm \
  --git
```

### Supported CLI Flags

| Flag | Values | Default | Description |
|---|---|---|---|
| `[target-dir]` | String (e.g. `my-app`) | Current directory | Target destination folder name. |
| `--template` | `minimal`, `drizzle`, `prisma`, `mongoose` | `minimal` | Base architectural template. |
| `--db` | `postgresql`, `mysql`, `sqlite`, `none` | `none` | Target database engine (for Drizzle). |
| `--pm` | `npm`, `pnpm`, `yarn` | Auto-detected | Package manager for dependency installation. |
| `--git` | Boolean flag | `true` | Automatically runs `git init` and commits initial files. |
| `--cwd` | Absolute or relative path | `process.cwd()` | Working directory root for directory resolution. |

---

## 5. Transactional Sibling Staging (Zero Corruption Guarantee)

To protect your system against interrupted installations, corrupted directories, or incomplete file writes, `create-rovixjs` implements **Transactional Sibling Staging**:

```text
1. Validate Target Directory 
   └── Verify path is safe, not a system root, and not an existing non-empty directory.
2. Create Temporary Sibling Stage
   └── .staging-my-app-x7k9q/
3. Render Templates & Configs
   └── Pure ESM package.json, tsconfig.json, features, and database schemas.
4. Verify Staging Integrity
   └── Validates that all required files and manifests exist.
5. Atomic Rename
   └── Renames .staging-my-app-x7k9q/ -> my-app/ atomically via OS filesystem rename.
6. Clean Staging
   └── If any error occurs during generation, the staging directory is deleted immediately.
```

---

## 6. Manual Package Installation (Modular Integration)

If you integrate RovixJS into an existing project, install the modular framework packages:

```bash
# [Preview / Planned Public NPM Command]
# Core execution pipeline
npm install @rovixjs/core @rovixjs/http @rovixjs/router @rovixjs/node

# Optional database adapters
npm install @rovixjs/database @rovixjs/db-drizzle drizzle-orm
# or
npm install @rovixjs/database @rovixjs/db-prisma @prisma/client
# or
npm install @rovixjs/database @rovixjs/db-mongoose mongoose

# Optional security & validation
npm install @rovixjs/security @rovixjs/validation zod

# Optional developer CLI
npm install -D @rovixjs/cli
```

### Essential `tsconfig.json` Configuration

Ensure your `tsconfig.json` contains:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "exactOptionalPropertyTypes": true,
    "noUncheckedIndexedAccess": true,
    "experimentalDecorators": false,
    "emitDecoratorMetadata": false,
    "skipLibCheck": true
  }
}
```

> [!WARNING]
> Keep `experimentalDecorators` and `emitDecoratorMetadata` set to `false`. RovixJS does not use decorator reflection; keeping them disabled ensures faster compilation and strict alignment with modern ECMAScript standards.

---

## 7. Next Steps

- Explore the [Project Structure & Anatomy](../getting-started/PROJECT_STRUCTURE.md) of your generated app.
- Learn how to use the developer CLI with the [Developer CLI & Code Generators Guide](../cli/CLI_AND_GENERATORS.md).
- Follow the [Complete Users CRUD Master Tutorial](../tutorials/CRUD_TUTORIAL.md).
