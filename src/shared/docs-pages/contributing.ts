// AUTO-GENERATED from docs/operations/CONTRIBUTING.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "contributing",
  "title": "Contributing & Architecture",
  "section": "Operations",
  "description": "Source-of-truth hierarchy, package dependency rules, dev branch workflow, owner gates, and validation scripts.",
  "keywords": [
    "contributing",
    "AGENTS.md",
    "architecture",
    "monorepo",
    "dev branch",
    "pnpm"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-repository-architecture-&-source-of-truth-hierarchy",
      "text": "1. Repository Architecture & Source-of-Truth Hierarchy",
      "level": 2
    },
    {
      "id": "2-package-dependency-direction-rules",
      "text": "2. Package Dependency Direction Rules",
      "level": 2
    },
    {
      "id": "3-git-&-collaboration-rules",
      "text": "3. Git & Collaboration Rules",
      "level": 2
    },
    {
      "id": "4-verification-commands-before-committing",
      "text": "4. Verification Commands Before Committing",
      "level": 2
    },
    {
      "id": "framework-monorepo-rovixjs-—-verified-baseline-c56f0f7",
      "text": "Framework Monorepo (`rovixjs` — verified baseline `c56f0f7`)",
      "level": 3
    },
    {
      "id": "documentation-website-rovixjs-website",
      "text": "Documentation Website (`rovixjs-website`)",
      "level": 3
    }
  ],
  "sections": [
    {
      "title": "1. Repository Architecture & Source-of-Truth Hierarchy",
      "text": "Contributors must respect the authoritative hierarchy defined in `AGENTS.md`:",
      "list": [
        "`AGENTS.md`",
        "`ROVIXJS_MASTER_SPEC.md`",
        "`docs/architecture/DECISIONS.md` and individual ADRs (`docs/architecture/adr/*`)",
        "`docs/architecture/ARCHITECTURE.md`",
        "`PROJECT_STATUS.md` and `ROADMAP.md`",
        "Existing verified implementation and tests"
      ],
      "listOrdered": true
    },
    {
      "text": "Documentation claims must strictly match the real implementation:"
    },
    {
      "text": "**Framework Implementation → Framework Documentation → Official Website Documentation**"
    },
    {
      "title": "2. Package Dependency Direction Rules",
      "text": "Package boundaries are enforced strictly across the monorepo (`ROVIXJS_MASTER_SPEC.md`):",
      "list": [
        "`@rovixjs-internal/core` imports **zero** HTTP, router, database, Node socket, or UI dependencies.",
        "`@rovixjs-internal/http` depends only on `core`.",
        "`@rovixjs-internal/router` depends only on `http` (`router -> http`).",
        "`@rovixjs-internal/node` bridges `core`, `http`, and `router` into `node:http`.",
        "Adapter packages (`db-prisma`, `db-drizzle`, `db-mongoose`, `logger-pino`, `observability`, `validation`, `security`) must **never** leak back into `core`."
      ]
    },
    {
      "title": "3. Git & Collaboration Rules",
      "list": [
        "**Work on `dev`**, never directly on `main`.",
        "**Never force-push** or merge into `main` without explicit owner approval.",
        "**Respect owner gates**: File-based routing (`ROUTE-010`), production route manifests (`OPEN-004`), minimum Node.js LTS policy (`OPEN-001`), public semver policy (`OPEN-002`), and open-source licensing (`OPEN-006`) remain maintainer decisions documented in `AGENTS.md` and `DECISIONS.md`.",
        "**Preserve zero-decorator, zero-`reflect-metadata` ESM (`ADR-001`, `ADR-029`)** and `erasableSyntaxOnly`-compatible TypeScript examples across all guides."
      ]
    },
    {
      "title": "4. Verification Commands Before Committing"
    },
    {
      "title": "Framework Monorepo (`rovixjs` — verified baseline `c56f0f7`)",
      "headingLevel": 3,
      "code": {
        "id": "contributing-code-1",
        "language": "bash",
        "content": "pnpm run format:check\npnpm run lint\npnpm run typecheck\npnpm run build\npnpm run test                 # 561 tests across 39 files\npnpm run validate:packages    # Validates all 14 ESM/TypeScript packages\npnpm run validate:workspace",
        "executable": false,
        "verificationType": "none",
        "skipReason": "shell-workflow",
        "verificationNotes": "Shell/curl/container workflow reference command"
      }
    },
    {
      "text": "*(Note: In `rovixjs`, all active code and edited documentation pass formatting; three historical status/progress files retain pre-existing Prettier formatting differences tracked without altering project history.)*"
    },
    {
      "title": "Documentation Website (`rovixjs-website`)",
      "headingLevel": 3,
      "code": {
        "id": "contributing-code-2",
        "language": "bash",
        "content": "npm run typecheck\nnpm run build\nnpm run verify:docs\nnpm test",
        "executable": false,
        "verificationType": "none",
        "skipReason": "shell-workflow",
        "verificationNotes": "Shell/curl/container workflow reference command"
      }
    }
  ]
};

export default doc;
