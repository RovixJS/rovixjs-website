import React, { useState } from "react";
import { Link } from "react-router";
import { CopyButton } from "./CopyButton.js";
import {
  LayersIcon,
  ZapIcon,
  ShieldIcon,
  NetworkIcon,
  DatabaseIcon,
  TerminalIcon,
  CheckIcon,
  ExternalLinkIcon,
} from "./Icons.js";

interface EcosystemPackage {
  name: string;
  version: string;
  category: "core" | "routing" | "security" | "database" | "validation" | "cli";
  description: string;
  install: string;
  docSlug: string;
  icon: React.ComponentType<{ className?: string }>;
  tags: string[];
}

const PACKAGES: EcosystemPackage[] = [
  {
    name: "@rovixjs/core",
    version: "v0.0.0",
    category: "core",
    description:
      "Core kernel providing zero-decorator constructor dependency injection, Token<T> type tokens, and deterministic lifecycle hooks.",
    install: "pnpm add @rovixjs/core",
    docSlug: "core-concepts",
    icon: LayersIcon,
    tags: ["Constructor DI", "Token<T>", "Zero Reflection"],
  },
  {
    name: "@rovixjs/node",
    version: "v0.0.0",
    category: "core",
    description:
      "Native Node.js HTTP/HTTPS server adapter providing direct TCP socket management and automatic AbortSignal propagation on client disconnect.",
    install: "pnpm add @rovixjs/node",
    docSlug: "getting-started",
    icon: TerminalIcon,
    tags: ["Native HTTP", "Abort Reclaim", "TCP Sockets"],
  },
  {
    name: "@rovixjs/http",
    version: "v0.0.0",
    category: "core",
    description:
      "Strict RFC 9110 HTTP primitives, body parser foundation, multipart uploads, typed errors, and response helpers.",
    install: "pnpm add @rovixjs/http",
    docSlug: "http-and-routing",
    icon: NetworkIcon,
    tags: ["RFC 9110", "Body Parser", "Typed Errors"],
  },
  {
    name: "@rovixjs/router",
    version: "v0.0.0",
    category: "routing",
    description:
      "Precompiled route tries with measured microsecond static, parameterized, and catch-all matching.",
    install: "pnpm add @rovixjs/router",
    docSlug: "http-and-routing",
    icon: ZapIcon,
    tags: ["Compiled Trie", "Zero-Regex", "*filepath Wildcards"],
  },
  {
    name: "@rovixjs/security",
    version: "v0.0.0",
    category: "security",
    description:
      "Defense-in-depth security layer featuring per-request cryptographic CSP nonces, sliding-window rate limiters, and CIDR proxy validation.",
    install: "pnpm add @rovixjs/security",
    docSlug: "security",
    icon: ShieldIcon,
    tags: ["OWASP Hardened", "CSP Nonces", "Rate Limiter"],
  },
  {
    name: "@rovixjs/validation",
    version: "v0.0.0",
    category: "validation",
    description:
      "Standard Schema v1 compliant validation middleware with first-class Zod, TypeBox, and Valibot support for typed request validation.",
    install: "pnpm add @rovixjs/validation",
    docSlug: "validation",
    icon: ShieldIcon,
    tags: ["Standard Schema V1", "Zod", "Compile-Time Types"],
  },
  {
    name: "@rovixjs/logger-pino",
    version: "v0.0.0",
    category: "validation",
    description:
      "High-throughput structured JSON logging with Pino, request correlation IDs, child loggers, and automatic secret credential redaction.",
    install: "pnpm add @rovixjs/logger-pino",
    docSlug: "logging-and-error-handling",
    icon: TerminalIcon,
    tags: ["Pino Logger", "Correlation IDs", "Secret Redaction"],
  },
  {
    name: "@rovixjs/observability",
    version: "v0.0.0",
    category: "validation",
    description:
      "Zero-dependency W3C distributed tracing, OpenTelemetry semantic conventions, and Prometheus /metrics text exposition.",
    install: "pnpm add @rovixjs/observability",
    docSlug: "observability",
    icon: ZapIcon,
    tags: ["W3C Trace Context", "Prometheus", "OpenTelemetry"],
  },
  {
    name: "@rovixjs/database",
    version: "v0.0.0",
    category: "database",
    description:
      "Multi-ORM connection registry with automated health probes, graceful shutdown hooks, and cryptographic redaction of DB credentials.",
    install: "pnpm add @rovixjs/database",
    docSlug: "database-integration",
    icon: DatabaseIcon,
    tags: ["Connection Registry", "Health Probes", "Secret Redaction"],
  },
  {
    name: "@rovixjs/db-drizzle",
    version: "v0.0.0",
    category: "database",
    description:
      "First-class Drizzle ORM adapter providing type-safe relational schemas, query profiling, and automated pool teardown.",
    install: "pnpm add @rovixjs/db-drizzle",
    docSlug: "drizzle-orm",
    icon: DatabaseIcon,
    tags: ["Drizzle ORM", "Type-Safe SQL", "Zero Overhead"],
  },
  {
    name: "@rovixjs/db-prisma",
    version: "v0.0.0",
    category: "database",
    description:
      "Official Prisma database adapter exposing native PrismaClient directly into DI container with transaction support.",
    install: "pnpm add @rovixjs/db-prisma",
    docSlug: "prisma-orm",
    icon: DatabaseIcon,
    tags: ["PrismaClient", "Transactions", "Automated Teardown"],
  },
  {
    name: "@rovixjs/db-mongoose",
    version: "v0.0.0",
    category: "database",
    description:
      "Official Mongoose adapter providing isolated connections, model compile-cache safety, and session transactions.",
    install: "pnpm add @rovixjs/db-mongoose",
    docSlug: "mongoose-odm",
    icon: DatabaseIcon,
    tags: ["MongoDB", "Mongoose Models", "Isolated Pools"],
  },
  {
    name: "create-rovixjs",
    version: "v0.0.0",
    category: "cli",
    description:
      "Standalone interactive and non-interactive project initializer with transactional staging and 4 ready starter templates.",
    install: "npm create rovixjs@latest",
    docSlug: "cli",
    icon: TerminalIcon,
    tags: ["Project Initializer", "Interactive Wizard", "Transactional Staging"],
  },
  {
    name: "@rovixjs/cli",
    version: "v0.0.0",
    category: "cli",
    description:
      "Official developer CLI with 8 dual-style code generators (controllers, services, guards, etc.) and deep doctor diagnostics.",
    install: "pnpm add -D @rovixjs/cli",
    docSlug: "cli",
    icon: TerminalIcon,
    tags: ["Code Generator", "Doctor Diagnostics", "Sub-20ms CLI"],
  },
];

export function FrameworkEcosystemGrid() {
  const [filter, setFilter] = useState<string>("all");

  const filtered =
    filter === "all" ? PACKAGES : PACKAGES.filter((p) => p.category === filter);

  return (
    <div className="space-y-8">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-xs">
        {[
          { id: "all", label: "All Packages (14)" },
          { id: "core", label: "Core & Engine (3)" },
          { id: "routing", label: "Routing (1)" },
          { id: "security", label: "Security & OWASP (1)" },
          { id: "database", label: "Database Adapters (4)" },
          { id: "validation", label: "Validation & Observability (3)" },
          { id: "cli", label: "CLI & Tooling (2)" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`px-3.5 py-1.5 rounded-xl transition-all cursor-pointer ${
              filter === tab.id
                ? "bg-[#D95D39] text-white font-semibold shadow-soft"
                : "bg-white dark:bg-[#262A33] text-[#646A73] dark:text-[#A6A8B0] hover:text-[#181A1F] dark:hover:text-[#F5F2ED] border border-[#EAE7E1] dark:border-[#3B3F49]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Package Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
        {filtered.map((pkg) => {
          const Icon = pkg.icon;

          return (
            <div
              key={pkg.name}
              className="p-6 rounded-3xl bg-white dark:bg-[#262A33] border border-[#EAE7E1] dark:border-[#3B3F49] hover:border-[#D95D39]/40 hover:shadow-card transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Header: Icon & Version Tag */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FDF1ED] dark:bg-[#3A2724] border border-[#D95D39]/30 flex items-center justify-center text-[#D95D39] dark:text-[#E47755] group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[#F8F6F2] dark:bg-[#1E2128] text-[#858A93] dark:text-[#777D88] border border-[#EAE7E1] dark:border-[#3B3F49]">
                    {pkg.version} · Private
                  </span>
                </div>

                {/* Package Name */}
                <h4 className="font-mono text-base font-bold text-[#181A1F] dark:text-[#F5F2ED] group-hover:text-[#D95D39] dark:group-hover:text-[#E47755] transition-colors mb-2">
                  {pkg.name}
                </h4>

                {/* Description */}
                <p className="text-xs text-[#646A73] dark:text-[#A6A8B0] leading-relaxed mb-4">
                  {pkg.description}
                </p>

                {/* Feature Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5 font-mono text-[10px]">
                  {pkg.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded bg-[#FAF9F6] dark:bg-[#1E2128] text-[#858A93] dark:text-[#A6A8B0] border border-[#EAE7E1] dark:border-[#30343E]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Install Command & Docs Link */}
              <div className="pt-4 border-t border-[#EAE7E1] dark:border-[#30343E] space-y-2.5">
                <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-[#FAF9F6] dark:bg-[#1E2128] border border-[#EAE7E1] dark:border-[#30343E] font-mono text-xs text-[#181A1F] dark:text-[#F5F2ED]">
                  <span className="truncate text-[11px] text-[#D95D39] dark:text-[#E47755]">
                    {pkg.name.replace("@rovixjs/", "@rovixjs-internal/")} (0.0.0)
                  </span>
                  <CopyButton text={pkg.name.replace("@rovixjs/", "@rovixjs-internal/")} />
                </div>

                <Link
                  to={`/docs/${pkg.docSlug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#646A73] dark:text-[#A6A8B0] hover:text-[#D95D39] dark:hover:text-[#E47755] transition-colors"
                >
                  <span>Explore Documentation</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
