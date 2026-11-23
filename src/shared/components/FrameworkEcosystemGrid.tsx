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
  category: "core" | "routing" | "security" | "database" | "validation";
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
    name: "@rovixjs/router",
    version: "v0.0.0",
    category: "routing",
    description:
      "Precompiled route tries with measured microsecond static, parameterized, and catch-all matching.",
    install: "pnpm add @rovixjs/router",
    docSlug: "http-and-routing",
    icon: ZapIcon,
    tags: ["2.0 µs Resolution", "Zero-Regex", "Wildcards"],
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
      "Strict RFC 9110 HTTP primitives, contextual request/response bridge, status code hierarchy, and zero-body HEAD optimizations.",
    install: "pnpm add @rovixjs/http",
    docSlug: "http-and-routing",
    icon: NetworkIcon,
    tags: ["RFC 9110", "Web Fetch Bridge", "Typed Errors"],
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
      "First-class Drizzle ORM adapter providing type-safe relational schemas, query profiling, and automated migration management.",
    install: "pnpm add @rovixjs/db-drizzle",
    docSlug: "database-integration",
    icon: DatabaseIcon,
    tags: ["Drizzle ORM", "Type-Safe SQL", "Zero Overhead"],
  },
  {
    name: "@rovixjs/validation",
    version: "v0.0.0",
    category: "validation",
    description:
      "Standard Schema compliant validation middleware with first-class Zod, TypeBox, and Valibot support for typed request validation.",
    install: "pnpm add @rovixjs/validation",
    docSlug: "http-and-routing",
    icon: ShieldIcon,
    tags: ["Standard Schema V1", "Zod", "Compile-Time Types"],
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
          { id: "all", label: "All Packages (8)" },
          { id: "core", label: "Core & Engine" },
          { id: "routing", label: "Routing" },
          { id: "security", label: "Security & OWASP" },
          { id: "database", label: "Database Adapters" },
          { id: "validation", label: "Validation" },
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
                    {pkg.version}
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
                    $ {pkg.install}
                  </span>
                  <CopyButton text={pkg.install} />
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
