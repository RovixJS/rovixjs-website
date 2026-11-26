// AUTO-GENERATED from docs/**/*.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "./types.js";

export const DOCS_LOADERS: Record<string, () => Promise<{ default: DocItem }>> = {
  "overview": () => import("./docs-pages/overview.js"),
  "package-identity": () => import("./docs-pages/package-identity.js"),
  "installation": () => import("./docs-pages/installation.js"),
  "getting-started": () => import("./docs-pages/getting-started.js"),
  "project-structure": () => import("./docs-pages/project-structure.js"),
  "framework-comparison": () => import("./docs-pages/framework-comparison.js"),
  "core-concepts": () => import("./docs-pages/core-concepts.js"),
  "application-lifecycle": () => import("./docs-pages/application-lifecycle.js"),
  "configuration": () => import("./docs-pages/configuration.js"),
  "http-and-error-handling": () => import("./docs-pages/http-and-error-handling.js"),
  "http-and-routing": () => import("./docs-pages/http-and-routing.js"),
  "request-body-parsing": () => import("./docs-pages/request-body-parsing.js"),
  "validation": () => import("./docs-pages/validation.js"),
  "security": () => import("./docs-pages/security.js"),
  "database-integration": () => import("./docs-pages/database-integration.js"),
  "drizzle-orm": () => import("./docs-pages/drizzle-orm.js"),
  "prisma-orm": () => import("./docs-pages/prisma-orm.js"),
  "mongoose-odm": () => import("./docs-pages/mongoose-odm.js"),
  "logging-and-error-handling": () => import("./docs-pages/logging-and-error-handling.js"),
  "observability": () => import("./docs-pages/observability.js"),
  "cli": () => import("./docs-pages/cli.js"),
  "crud-tutorial": () => import("./docs-pages/crud-tutorial.js"),
  "crud-patterns": () => import("./docs-pages/crud-patterns.js"),
  "authentication-guide": () => import("./docs-pages/authentication-guide.js"),
  "pagination-guide": () => import("./docs-pages/pagination-guide.js"),
  "database-error-translation-guide": () => import("./docs-pages/database-error-translation-guide.js"),
  "testing": () => import("./docs-pages/testing.js"),
  "deployment": () => import("./docs-pages/deployment.js"),
  "troubleshooting": () => import("./docs-pages/troubleshooting.js"),
  "contributing": () => import("./docs-pages/contributing.js"),
  "api-reference": () => import("./docs-pages/api-reference.js"),
};

export async function loadDocBySlug(slug: string): Promise<DocItem | null> {
  const loader = DOCS_LOADERS[slug];
  if (!loader) return null;
  const mod = await loader();
  return mod.default;
}
