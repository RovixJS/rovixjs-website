# RovixJS CLI & Code Generators

**Tooling Covered:** `create-rovixjs` and `@rovixjs/cli`  
**Audience:** All developers creating projects and generating feature code  
**Prerequisites:** Terminal access and Node.js `>=20.18.0`  
**Verification:** Verified against `tests/cli-generators.test.ts` (12 tests), `tests/cli-doctor.test.ts` (6 tests), and `tests/cli-e2e-matrix.test.ts` (9 tests)  

---

## 1. Overview — Two-Tier CLI Architecture

RovixJS provides two specialized command-line tools designed for different stages of the development lifecycle:

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                             ROVIXJS CLI TOOLING                                  │
├────────────────────────────────────────┬─────────────────────────────────────────┤
│ 1. Project Initializer: create-rovixjs │ 2. Developer Tool: @rovixjs/cli         │
│ • Initial scaffolding tool             │ • Daily development binary (rovix)      │
│ • Interactive terminal wizard          │ • Dual-style code generators (generate) │
│ • Transactional sibling staging        │ • Deep environment diagnostics (doctor) │
│ • Zero runtime external dependencies   │ • Path safety & Windows device defense  │
└────────────────────────────────────────┴─────────────────────────────────────────┘
```

---

## 2. Project Initializer (`create-rovixjs`)

### 2.1. Operational Workflows & Publication Status
The `create-rovixjs` scaffolding engine is verified and fully functional. It operates in two environments:

1. **Local Monorepo Development**: Within the checked-out repository, invoke the built script directly:
   ```bash
   node packages/create-rovixjs/bin/create-rovixjs.js my-app
   ```
2. **Preview / Planned Public NPM Distribution** (scheduled for public v0.1.0 release):
   ```bash
   # [Preview / Planned Public NPM Command]
   npm create rovixjs@latest my-app
   # or
   pnpm create rovixjs my-app
   ```

### 2.2. Available Starter Templates

| Template | Database / ORM | Key Features Included | Best For |
|---|---|---|---|
| `minimal` | None | Pure HTTP routing, zero-decorator DI container, health probes | Microservices, webhook receivers, lightweight APIs |
| `drizzle` | Drizzle ORM | PostgreSQL, MySQL, or SQLite schema, migrations, `DRIZZLE_TOKEN` | High-performance SQL APIs, type-safe SQL queries |
| `prisma` | Prisma ORM | `schema.prisma`, PrismaClient lifecycle, `getPrismaToken()` | Teams familiar with Prisma schema & migrations |
| `mongoose` | Mongoose ODM | Native Mongoose connection, model definitions, ping health checks | Document-oriented applications, MongoDB backends |

### 2.2. Transactional Sibling Staging (Zero Corruption Guarantee)

When creating a new project, `create-rovixjs` never writes directly to an active directory where an error or crash could leave corrupted, half-written files.

Instead, it executes a **Transactional Staging Session**:
1. Creates a temporary sibling directory: `.staging-my-app-w9z4a/`.
2. Generates all template files, `package.json`, and `tsconfig.json`.
3. Verifies file integrity and file counts.
4. Executes an atomic OS directory rename from `.staging-my-app-w9z4a/` to `my-app/`.
5. If any error occurs or the process is aborted (Ctrl+C), the temporary staging folder is cleaned up immediately.

---

## 3. Developer CLI (`@rovixjs/cli`)

Inside a RovixJS project, the official developer CLI is available as `rovix` (or `pnpm exec rovix` / `npx rovix`):

```bash
# Display help and available commands
npx rovix --help
```

Output:
```
RovixJS Developer CLI (rovix)
Usage: rovix <command> [options]

Commands:
  generate <type> <name>  Generate framework components (controller, service, etc.)
  doctor                  Run environment, dependency, and configuration diagnostics
  version                 Display active CLI and framework versions
  help                    Show help information
```

---

## 4. Code Generation (`rovix generate`)

The `rovix generate` command (alias `rovix g`) scaffolds domain components adhering to framework architectural conventions.

### 4.1. Supported Generators

```bash
# Generate a complete domain feature (tokens, service, repo, controller, feature)
npx rovix generate feature orders

# Generate a Controller
npx rovix generate controller users --style class

# Generate a Service with constructor injection metadata
npx rovix generate service users --style class

# Generate a Repository for database access
npx rovix generate repository users --style class

# Generate a Middleware handler
npx rovix generate middleware auth

# Generate a Guard for authentication/authorization
npx rovix generate guard role

# Generate a Standard Schema Validator
npx rovix generate validator product

# Generate an HTTP Route handler
npx rovix generate route health
```

### 4.2. Dual-Style Code Generation (`--style`)

Generators support both **class-based** (Object-Oriented) and **functional** coding styles:

#### Class-Based Style (`--style class`, Default):
```typescript
// Generated by: rovix generate service users --style class
import { createToken } from "@rovixjs/core";
import { USER_REPOSITORY_TOKEN } from "./tokens.js";
import type { UserRepository } from "./repository.js";

export class UserService {
  static readonly inject = [USER_REPOSITORY_TOKEN] as const;

  constructor(private readonly userRepository: UserRepository) {}

  async execute(): Promise<void> {
    // TODO: implement business logic
  }
}
```

#### Functional Style (`--style functional`):
```typescript
// Generated by: rovix generate service users --style functional
import type { FeatureHandlerContext } from "@rovixjs/core";

export async function userService(ctx: FeatureHandlerContext<any>): Promise<void> {
  // Access resolved dependencies directly from feature context
  const repo = ctx.userRepository;
  // TODO: implement business logic
}
```

---

## 5. Project Health Diagnostics (`rovix doctor`)

The `rovix doctor` command performs a 100% manifest-driven diagnostic audit of your project environment without modifying any source files:

```bash
npx rovix doctor
```

Sample Terminal Output:
```
======================================================================
               ROVIXJS ENVIRONMENT & HEALTH DIAGNOSTICS               
======================================================================

>>> [1/5] Checking Node.js Runtime...
  [PASS] Node.js version v22.11.0 satisfies engine requirement (>=20.18.0)
  [PASS] Pure ECMAScript Modules (ESM) runtime enabled

>>> [2/5] Inspecting Project Structure & TypeScript Manifests...
  [PASS] Valid package.json found at project root
  [PASS] Valid tsconfig.json found with moduleResolution: "NodeNext"
  [PASS] Strict mode enabled in tsconfig.json

>>> [3/5] Verifying Framework Package Dependencies...
  [PASS] @rovixjs/core v0.0.0 installed
  [PASS] @rovixjs/http v0.0.0 installed
  [PASS] @rovixjs/router v0.0.0 installed
  [PASS] @rovixjs/node v0.0.0 installed

>>> [4/5] Auditing Configuration & Secret Redaction...
  [PASS] Configuration definition valid
  [PASS] Secret masking verified: DATABASE_URL=postgresql://user:[REDACTED]@localhost/db

>>> [5/5] Auditing Database & ORM Integration...
  [PASS] Database adapter: @rovixjs/db-drizzle (PostgreSQL)
  [PASS] Connection pool health check: OK (2.1ms)

======================================================================
DIAGNOSTIC STATUS: ALL 14 CHECKS PASSED (Project is healthy!)
======================================================================
```

---

## 6. Path Safety & Security Enforcement

Both `create-rovixjs` and `rovix generate` enforce strict path safety:
- **Path Traversal Defense**: Attempting to generate a file outside the project boundary (e.g., `rovix generate service ../../system/bad`) throws a security error immediately.
- **Windows Reserved Device Defense**: Names like `CON`, `PRN`, `AUX`, `NUL`, `COM1-9`, `LPT1-9` are strictly blocked to prevent operating system file system locks.
- **Overwrite Protection**: The CLI refuses to silently overwrite existing files without explicit user confirmation.

---

## 7. Next Steps

- Explore the [Defense-in-Depth Security Suite](../security/SECURITY.md).
- Learn about [Drizzle ORM Database Integration](../database/DRIZZLE_ORM.md).
- Follow the [Complete Users CRUD Master Tutorial](../tutorials/CRUD_TUTORIAL.md).
