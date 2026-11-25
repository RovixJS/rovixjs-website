# RovixJS Documentation Information Architecture

**Published Pages:** **30** Markdown guides across **10** sidebar sections  
**URL Routing:** `/docs` (`302` -> `/docs/overview`) and `/docs/:slug`  
**Rendering Architecture:** Single source of truth in `docs/**/*.md` synced via [`scripts/sync-docs.mjs`](../scripts/sync-docs.mjs)

---

## 1. Publishing & Build Architecture

1. **Markdown Source of Truth**: Authoritative guides reside in categorized folders under `docs/`.
2. **Automated Sync Pipeline**: `node scripts/sync-docs.mjs` parses each Markdown file cleanly:
   - Rewrites relative `.md` links (e.g., `../core-concepts/APPLICATION_LIFECYCLE.md#section`) into canonical web routes (`/docs/application-lifecycle#section`).
   - Emits **30** individual code-split client/SSR data modules under `src/shared/docs-pages/<slug>.ts`.
   - Emits lightweight metadata & search snippets into `src/shared/docs-index.ts` (~15 kB gzip client footprint impact).
   - Emits lazy dynamic chunk loaders (`src/shared/docs-loaders.ts`) and full SSR static aggregation (`src/shared/docs-data.ts`).
3. **Code-Split Bundle Delivery**:
   - Client builds split `vendor-react`, `vendor-gsap`, `vendor-prism`, and each individual documentation chapter chunk independently (`entry` client chunk stays ~252 kB uncompressed / ~63 kB gzip).
4. **Search & Keyboard Accessibility**:
   - `DocsSearch` indexes all `30` pages (titles, keywords, descriptions, headings, section excerpts) with `Ctrl+K` focus shortcut, `ArrowUp`/`ArrowDown` keyboard option selection, `Enter` navigation, and clear empty-match messaging.
5. **SEO & Discoverability (`react-ssr-seo-toolkit` + Dynamic Endpoints)**:
   - Every `/docs/:slug` page renders structured `BreadcrumbList` + `TechArticle` JSON-LD metadata and OpenGraph image tags (`/assets/rovixjs-logo.svg`).
   - `/robots.txt` advertises `/sitemap.xml`, and `/sitemap.xml` dynamically enumerates `/` plus all **30** `/docs/<slug>` routes.

---

## 2. Complete Section Map (10 Sections, 30 Pages)

1. **Getting Started** (`6` pages): `overview`, `package-identity`, `installation`, `getting-started`, `project-structure`, `framework-comparison`
2. **Core Concepts** (`3` pages): `core-concepts`, `application-lifecycle`, `configuration`
3. **HTTP & Routing** (`2` pages): `http-and-routing`, `request-body-parsing`
4. **Validation & Security** (`2` pages): `validation`, `security`
5. **Database** (`4` pages): `database-integration`, `drizzle-orm`, `prisma-orm`, `mongoose-odm`
6. **Observability** (`2` pages): `logging-and-error-handling`, `observability`
7. **CLI & Tooling** (`1` page): `cli`
8. **Tutorials** (`5` pages): `crud-tutorial`, `crud-patterns`, `authentication-guide`, `pagination-guide`, `database-error-translation-guide`
9. **Operations** (`4` pages): `testing`, `deployment`, `troubleshooting`, `contributing`
10. **API Reference** (`1` page): `api-reference`
