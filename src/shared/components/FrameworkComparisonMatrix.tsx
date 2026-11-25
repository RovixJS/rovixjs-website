import React, { useState } from "react";
import { Link } from "react-router";
import {
  CheckIcon,
  CloseIcon,
  ZapIcon,
  ShieldIcon,
  LayersIcon,
  TerminalIcon,
  ChevronRightIcon,
} from "./Icons.js";

interface MatrixRow {
  category: string;
  feature: string;
  rovix: {
    title: string;
    detail: string;
    supported: boolean;
    highlight?: boolean;
  };
  nest: {
    title: string;
    detail: string;
    supported: boolean;
  };
  express: {
    title: string;
    detail: string;
    supported: boolean;
  };
}

const COMPARISON_DATA: MatrixRow[] = [
  {
    category: "Dependency Injection",
    feature: "Architecture & Decorators",
    rovix: {
      title: "Zero-Decorator Constructor DI",
      detail: "Branded Token<T> tokens, explicit provider metadata, zero experimental decorators, zero runtime reflection.",
      supported: true,
      highlight: true,
    },
    nest: {
      title: "Decorator-Driven Reflection",
      detail: "Mandatory @Injectable() / @Inject() decorators requiring experimentalDecorators and reflect-metadata polyfill.",
      supported: true,
    },
    express: {
      title: "No Built-In Container",
      detail: "Manual instantiation, global singletons, or external third-party DI packages required.",
      supported: false,
    },
  },
  {
    category: "Routing Engine",
    feature: "Resolution Algorithm",
    rovix: {
      title: "Compiled Dual Radix-Tree",
      detail: "Method-indexed tries with static-over-param-over-catch-all precedence (~2.0 µs isolated static lookup in Phase 10 microbenchmarks).",
      supported: true,
      highlight: true,
    },
    nest: {
      title: "Adapter Dependent",
      detail: "Underlying Express router (sequential regex scanning) or Fastify router (find-my-way).",
      supported: true,
    },
    express: {
      title: "Sequential Regex Scan",
      detail: "Linear O(N) regex evaluation on every incoming request. Router latency degrades with route count.",
      supported: false,
    },
  },
  {
    category: "Security Suite",
    feature: "Production Hardening",
    rovix: {
      title: "Defense-in-Depth Native",
      detail: "Per-request cryptographic CSP nonces (strict-dynamic), sliding-window rate limiters, CIDR proxy trust, and safe static serving.",
      supported: true,
      highlight: true,
    },
    nest: {
      title: "Add-On Packages Required",
      detail: "Requires installing and configuring third-party packages (@nestjs/throttler, helmet, csurf).",
      supported: true,
    },
    express: {
      title: "Zero Defaults",
      detail: "Vulnerable to path traversal and prototype pollution unless external middleware is correctly configured.",
      supported: false,
    },
  },
  {
    category: "Module System",
    feature: "Node.js Standard",
    rovix: {
      title: "100% Pure ESM & NodeNext",
      detail: "Built natively for modern Node.js 20+ and 24+ runtimes. Seamless Web Fetch (Request/Response) conversions.",
      supported: true,
      highlight: true,
    },
    nest: {
      title: "Transpiled CommonJS / Hybrid",
      detail: "Historically tied to CommonJS output; ESM support requires specific tsconfig and package.json configurations.",
      supported: true,
    },
    express: {
      title: "CommonJS Legacy",
      detail: "Built on legacy Node.js callbacks and CommonJS module resolution.",
      supported: false,
    },
  },
  {
    category: "Input Validation",
    feature: "Schema Specification",
    rovix: {
      title: "Standard Schema v1",
      detail: "First-class support for Zod, Valibot, and ArkType schemas with prototype pollution defense and RFC 7807 problem details.",
      supported: true,
      highlight: true,
    },
    nest: {
      title: "Class-Validator Decorators",
      detail: "ValidationPipe relies on class-validator and class-transformer with class-level decorator metadata.",
      supported: true,
    },
    express: {
      title: "Manual Middleware",
      detail: "Custom middleware functions or third-party validation libraries manually wired into route arrays.",
      supported: false,
    },
  },
  {
    category: "Connection Health",
    feature: "Socket Abort Handling",
    rovix: {
      title: "Automatic AbortSignal Propagation",
      detail: "Instantly terminates abandoned database queries and compute operations when clients disconnect.",
      supported: true,
      highlight: true,
    },
    nest: {
      title: "Manual Hooking",
      detail: "Possible via request object inspection, but not automatically propagated through the provider graph.",
      supported: false,
    },
    express: {
      title: "Socket Leaks",
      detail: "Handlers continue executing to completion even after clients terminate TCP connection prematurely.",
      supported: false,
    },
  },
];

export function FrameworkComparisonMatrix() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = [
    "all",
    ...Array.from(new Set(COMPARISON_DATA.map((d) => d.category))),
  ];

  const filteredData =
    selectedCategory === "all"
      ? COMPARISON_DATA
      : COMPARISON_DATA.filter((d) => d.category === selectedCategory);

  return (
    <div className="w-full">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-[#D95D39] dark:text-[#E47755] uppercase tracking-wider mb-2 font-semibold bg-[#FDF1ED] dark:bg-[#3A2724] px-3 py-1 rounded-full border border-[#D95D39]/30">
          <span>Architectural Matrix</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#181A1F] dark:text-[#F5F2ED] tracking-tight">
          Why Choose{" "}
          <span className="font-serif italic font-normal text-[#D95D39] dark:text-[#E47755]">
            RovixJS?
          </span>
        </h2>
        <p className="mt-4 text-base sm:text-lg text-[#646A73] dark:text-[#A6A8B0]">
          Compare the fundamental design decisions between RovixJS, NestJS, and Express.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-mono font-medium transition-colors cursor-pointer ${
              selectedCategory === cat
                ? "bg-[#D95D39] text-white font-semibold shadow-soft"
                : "bg-white dark:bg-[#262A33] text-[#646A73] dark:text-[#A6A8B0] hover:text-[#181A1F] dark:hover:text-[#F5F2ED] border border-[#EAE7E1] dark:border-[#3B3F49] hover:bg-[#F8F6F2] dark:hover:bg-[#30343E]"
            }`}
          >
            {cat === "all" ? "All Features" : cat}
          </button>
        ))}
      </div>

      {/* Desktop Comparison Table View */}
      <div className="hidden lg:block overflow-hidden rounded-3xl border border-[#EAE7E1] dark:border-[#3B3F49] bg-white dark:bg-[#262A33] shadow-card">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#EAE7E1] dark:border-[#3B3F49] bg-[#F8F6F2] dark:bg-[#1E2128]">
              <th className="py-5 px-6 font-bold text-sm text-[#181A1F] dark:text-[#F5F2ED] w-[22%]">
                Dimension
              </th>
              <th className="py-5 px-6 font-bold text-sm text-[#D95D39] dark:text-[#E47755] bg-[#FDF1ED]/80 dark:bg-[#3A2724]/60 border-x border-[#D95D39]/30 w-[32%]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D95D39] animate-pulse" />
                  <span className="text-base font-extrabold">RovixJS</span>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-md bg-[#D95D39] text-white ml-auto">
                    Native
                  </span>
                </div>
              </th>
              <th className="py-5 px-6 font-bold text-sm text-[#181A1F] dark:text-[#F5F2ED] w-[23%]">
                NestJS
              </th>
              <th className="py-5 px-6 font-bold text-sm text-[#181A1F] dark:text-[#F5F2ED] w-[23%]">
                Express / Fastify
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EAE7E1] dark:divide-[#3B3F49]">
            {filteredData.map((row, idx) => (
              <tr
                key={idx}
                className="hover:bg-[#F8F6F2]/50 dark:hover:bg-[#1E2128]/50 transition-colors"
              >
                <td className="py-5 px-6 align-top">
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#D95D39] dark:text-[#E47755] block mb-1">
                    {row.category}
                  </span>
                  <span className="text-sm font-bold text-[#181A1F] dark:text-[#F5F2ED]">
                    {row.feature}
                  </span>
                </td>

                {/* RovixJS Column (Prominently Highlighted) */}
                <td className="py-5 px-6 align-top bg-[#FDF1ED]/40 dark:bg-[#3A2724]/20 border-x border-[#D95D39]/20">
                  <div className="flex items-center gap-2 font-bold text-sm text-[#D95D39] dark:text-[#E47755] mb-1.5">
                    <CheckIcon className="w-4 h-4 text-[#D95D39] dark:text-[#E47755] shrink-0" />
                    <span>{row.rovix.title}</span>
                  </div>
                  <p className="text-xs text-[#646A73] dark:text-[#A6A8B0] leading-relaxed">
                    {row.rovix.detail}
                  </p>
                </td>

                {/* NestJS Column */}
                <td className="py-5 px-6 align-top">
                  <div className="font-semibold text-sm text-[#181A1F] dark:text-[#F5F2ED] mb-1.5">
                    {row.nest.title}
                  </div>
                  <p className="text-xs text-[#646A73] dark:text-[#A6A8B0] leading-relaxed">
                    {row.nest.detail}
                  </p>
                </td>

                {/* Express Column */}
                <td className="py-5 px-6 align-top">
                  <div className="flex items-center gap-1.5 font-semibold text-sm text-[#646A73] dark:text-[#A6A8B0] mb-1.5">
                    {!row.express.supported && (
                      <span className="text-[#858A93] dark:text-[#777D88] text-xs">✕</span>
                    )}
                    <span>{row.express.title}</span>
                  </div>
                  <p className="text-xs text-[#858A93] dark:text-[#777D88] leading-relaxed">
                    {row.express.detail}
                  </p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile & Tablet Card Layout */}
      <div className="lg:hidden space-y-5">
        {filteredData.map((row, idx) => (
          <div
            key={idx}
            className="p-6 rounded-2xl bg-white dark:bg-[#262A33] border border-[#EAE7E1] dark:border-[#3B3F49] shadow-soft space-y-4"
          >
            <div>
              <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#D95D39] dark:text-[#E47755] block">
                {row.category}
              </span>
              <h3 className="text-lg font-bold text-[#181A1F] dark:text-[#F5F2ED]">
                {row.feature}
              </h3>
            </div>

            {/* Rovix Highlight Box */}
            <div className="p-4 rounded-xl bg-[#FDF1ED] dark:bg-[#3A2724] border border-[#D95D39]/30 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#D95D39] dark:text-[#E47755]">
                  ROVIXJS (NATIVE)
                </span>
                <CheckIcon className="w-4 h-4 text-[#D95D39] dark:text-[#E47755]" />
              </div>
              <div className="font-bold text-sm text-[#181A1F] dark:text-[#F5F2ED]">
                {row.rovix.title}
              </div>
              <p className="text-xs text-[#646A73] dark:text-[#A6A8B0] leading-relaxed">
                {row.rovix.detail}
              </p>
            </div>

            {/* Other Frameworks Comparison */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
              <div className="p-3 rounded-xl bg-[#F8F6F2] dark:bg-[#1E2128] border border-[#EAE7E1] dark:border-[#3B3F49]">
                <div className="font-semibold text-[#181A1F] dark:text-[#F5F2ED] mb-1">
                  NestJS
                </div>
                <div className="font-medium text-[#646A73] dark:text-[#A6A8B0]">
                  {row.nest.title}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#F8F6F2] dark:bg-[#1E2128] border border-[#EAE7E1] dark:border-[#3B3F49]">
                <div className="font-semibold text-[#181A1F] dark:text-[#F5F2ED] mb-1">
                  Express / Fastify
                </div>
                <div className="font-medium text-[#858A93] dark:text-[#777D88]">
                  {row.express.title}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Action CTA links */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm font-medium">
        <Link
          to="/docs/core-concepts"
          className="inline-flex items-center gap-1.5 text-[#D95D39] dark:text-[#E47755] hover:text-[#B84625] transition-colors"
        >
          <span>Explore Dependency Injection Deep-Dive</span>
          <ChevronRightIcon className="w-4 h-4" />
        </Link>
        <span className="text-[#858A93] dark:text-[#777D88] hidden sm:inline">&bull;</span>
        <Link
          to="/docs/http-and-routing"
          className="inline-flex items-center gap-1.5 text-[#D95D39] dark:text-[#E47755] hover:text-[#B84625] transition-colors"
        >
          <span>Dual Radix Router Benchmark Analysis</span>
          <ChevronRightIcon className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
