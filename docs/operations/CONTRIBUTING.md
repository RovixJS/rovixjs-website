# Contributing & Architecture Boundaries

**Authority:** `AGENTS.md`, `ROVIXJS_MASTER_SPEC.md`, `docs/architecture/DECISIONS.md`  
**Audience:** Framework Contributors & Documentation Maintainers  
**Related Guides:** [Package Identity & Status](../getting-started/PACKAGE_IDENTITY.md), [Testing Guide](./TESTING.md), [Troubleshooting Guide](./TROUBLESHOOTING.md)

---

## 1. Repository Architecture & Source-of-Truth Hierarchy

Contributors must respect the authoritative hierarchy defined in `AGENTS.md`:

1. `AGENTS.md`
2. `ROVIXJS_MASTER_SPEC.md`
3. `docs/architecture/DECISIONS.md` and individual ADRs (`docs/architecture/adr/*`)
4. `docs/architecture/ARCHITECTURE.md`
5. `PROJECT_STATUS.md` and `ROADMAP.md`
6. Existing verified implementation and tests

Documentation claims must strictly match the real implementation:

**Framework Implementation → Framework Documentation → Official Website Documentation**

---

## 2. Package Dependency Direction Rules

Package boundaries are enforced strictly across the monorepo (`ROVIXJS_MASTER_SPEC.md`):

- `@rovixjs-internal/core` imports **zero** HTTP, router, database, Node socket, or UI dependencies.
- `@rovixjs-internal/http` depends only on `core`.
- `@rovixjs-internal/router` depends only on `http` (`router -> http`).
- `@rovixjs-internal/node` bridges `core`, `http`, and `router` into `node:http`.
- Adapter packages (`db-prisma`, `db-drizzle`, `db-mongoose`, `logger-pino`, `observability`, `validation`, `security`) must **never** leak back into `core`.

---

## 3. Git & Collaboration Rules

- **Work on `dev`**, never directly on `main`.
- **Never force-push** or merge into `main` without explicit owner approval.
- **Respect owner gates**: File-based routing (`ROUTE-010`), production route manifests (`OPEN-004`), minimum Node.js LTS policy (`OPEN-001`), public semver policy (`OPEN-002`), and open-source licensing (`OPEN-006`) remain maintainer decisions documented in `AGENTS.md` and `DECISIONS.md`.
- **Preserve zero-decorator, zero-`reflect-metadata` ESM (`ADR-001`, `ADR-029`)** and `erasableSyntaxOnly`-compatible TypeScript examples across all guides.

---

## 4. Verification Commands Before Committing

### Framework Monorepo (`rovixjs` — verified baseline `c56f0f7`)

```bash
pnpm run format:check
pnpm run lint
pnpm run typecheck
pnpm run build
pnpm run test                 # 561 tests across 39 files
pnpm run validate:packages    # Validates all 14 ESM/TypeScript packages
pnpm run validate:workspace
```

*(Note: In `rovixjs`, all active code and edited documentation pass formatting; three historical status/progress files retain pre-existing Prettier formatting differences tracked without altering project history.)*

### Documentation Website (`rovixjs-website`)

```bash
npm run typecheck
npm run build
npm run verify:docs
npm test
```
