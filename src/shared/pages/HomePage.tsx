import React, { useState, useEffect } from "react";
import { Link, useLoaderData } from "react-router";
import type { HomeLoaderData } from "../types.js";
import { ALL_DOCS_SUMMARY } from "../docs-index.js";
import { siteSEOConfig, syncClientSeoMetadata } from "../seo.js";
import { CopyButton } from "../components/CopyButton.js";
import { CodeBlock } from "../components/CodeBlock.js";
import { CliAnimation } from "../components/CliAnimation.js";
import { ArchitectureDiagram } from "../components/ArchitectureDiagram.js";
import { HeroFastTypeAnimation } from "../components/HeroFastTypeAnimation.js";
import { FrameworkBenchmarkArena } from "../components/FrameworkBenchmarkArena.js";
import { FrameworkEcosystemGrid } from "../components/FrameworkEcosystemGrid.js";
import { FrameworkComparisonMatrix } from "../components/FrameworkComparisonMatrix.js";
import {
  ZapIcon,
  ShieldIcon,
  LayersIcon,
  DatabaseIcon,
  TerminalIcon,
  BookOpenIcon,
  ChevronRightIcon,
  GitHubIcon,
  NetworkIcon,
  BoxIcon,
} from "../components/Icons.js";

export function HomePage() {
  const data = useLoaderData() as HomeLoaderData;
  const [activeTab, setActiveTab] = useState(0);
  const [selectedPm, setSelectedPm] = useState<"npm" | "pnpm" | "yarn" | "npx">(
    "npm",
  );

  useEffect(() => {
    syncClientSeoMetadata({
      title: "RovixJS — High-Performance Node.js Web Framework",
      description: siteSEOConfig.description ?? "Enterprise-grade native Node.js web framework.",
      canonicalPath: "/",
    });
  }, []);

  const currentCommand =
    selectedPm === "npm"
      ? "npm create rovixjs@latest my-app"
      : selectedPm === "pnpm"
        ? "pnpm create rovixjs my-app"
        : selectedPm === "yarn"
          ? "yarn create rovixjs my-app"
          : "npx create-rovixjs my-app";

  return (
    <div className="relative overflow-hidden bg-white dark:bg-[#181A1F] transition-colors duration-200">
      {/* Hero Full-Width High-Tech Grid & Dot Background */}
      <div className="absolute top-0 inset-x-0 w-full h-[900px] pointer-events-none overflow-hidden z-0">
        <div className="absolute inset-0 w-full h-full bg-hero-grid-pattern mask-linear-hero opacity-90 dark:opacity-80" />
        <div className="absolute top-[-60px] left-1/2 -translate-x-1/2 w-[1200px] h-[550px] bg-gradient-to-b from-[#FDF1ED] via-[#F8F6F2] to-transparent dark:from-[#D95D39]/15 dark:via-[#1E2128]/40 rounded-full blur-[130px]" />
        <div className="absolute top-[180px] right-[5%] w-[600px] h-[400px] bg-gradient-to-br from-[#D95D39]/12 to-transparent rounded-full blur-[110px] pointer-events-none" />
      </div>

      {/* Clean, Impactful Hero Section */}
      <section className="relative z-10 pt-10 pb-16 sm:pt-14 sm:pb-20 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12 items-center">
          {/* Left Column: Messaging & Action CTAs */}
          <div className="lg:col-span-6 xl:col-span-6 text-left">
            {/* Release Status Pill */}
            <div className="inline-flex items-center gap-2 sm:gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F8F6F2] dark:bg-[#1E2128] border border-[#EAE7E1] dark:border-[#3B3F49] text-xs sm:text-sm font-mono text-[#181A1F] dark:text-[#A6A8B0] mb-5 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#D95D39] dark:bg-[#E47755] animate-pulse shrink-0" />
              <span className="text-[#181A1F] dark:text-[#F5F2ED] font-semibold">
                RovixJS Preview
              </span>
              <span className="text-[#858A93] dark:text-[#777D88]">&bull;</span>
              <span className="text-[#D95D39] dark:text-[#E47755] font-medium">
                Active Development
              </span>
            </div>

            {/* Editorial Display Headline with Serif Accent */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#181A1F] dark:text-[#F5F2ED] leading-[1.1]">
              Built for speed.{" "}
              <span className="font-serif italic font-normal text-[#D95D39] dark:text-[#E47755] block sm:inline">
                Designed for simplicity.
              </span>
            </h1>

            {/* Framework Positioning Subtitle */}
            <p className="mt-4 text-base sm:text-lg lg:text-xl text-[#646A73] dark:text-[#A6A8B0] leading-relaxed font-normal max-w-2xl">
              The Native, High-Performance Node.js Web Framework.
              Microsecond-scale dual radix-tree routing, zero-decorator
              constructor dependency injection, pure ESM NodeNext architecture,
              and defense-in-depth security.
            </p>

            {/* Quick Framework Badges */}
            <div className="mt-5 flex flex-wrap items-center gap-2 font-mono text-xs text-[#646A73] dark:text-[#A6A8B0]">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F8F6F2] dark:bg-[#20232B] border border-[#EAE7E1] dark:border-[#3B3F49]">
                <ZapIcon className="w-3.5 h-3.5 text-[#D95D39] dark:text-[#E47755]" />
                <span>Compiled Radix Trie</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F8F6F2] dark:bg-[#20232B] border border-[#EAE7E1] dark:border-[#3B3F49]">
                <LayersIcon className="w-3.5 h-3.5 text-[#D95D39] dark:text-[#E47755]" />
                <span>Zero Decorators</span>
              </span>
              <Link
                to="/docs/cli"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F8F6F2] dark:bg-[#20232B] border border-[#EAE7E1] dark:border-[#3B3F49] hover:border-[#D95D39]/40 hover:text-[#D95D39] transition-colors"
              >
                <TerminalIcon className="w-3.5 h-3.5 text-[#D95D39] dark:text-[#E47755]" />
                <span>CLI &amp; Doctor</span>
              </Link>
              <Link
                to="/docs/crud-tutorial"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F8F6F2] dark:bg-[#20232B] border border-[#EAE7E1] dark:border-[#3B3F49] hover:border-[#D95D39]/40 hover:text-[#D95D39] transition-colors"
              >
                <DatabaseIcon className="w-3.5 h-3.5 text-[#D95D39] dark:text-[#E47755]" />
                <span>Users CRUD</span>
              </Link>
              <Link
                to="/docs/drizzle-orm"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F8F6F2] dark:bg-[#20232B] border border-[#EAE7E1] dark:border-[#3B3F49] hover:border-[#D95D39]/40 hover:text-[#D95D39] transition-colors"
              >
                <BoxIcon className="w-3.5 h-3.5 text-[#D95D39] dark:text-[#E47755]" />
                <span>Drizzle, Prisma &amp; Mongoose</span>
              </Link>
            </div>

            {/* Action CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/docs/getting-started"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#D95D39] hover:bg-[#B84625] dark:bg-[#D95D39] dark:hover:bg-[#E47755] text-white font-semibold text-base shadow-soft hover:shadow-glow transition-all hover:-translate-y-0.5"
              >
                <span>Get Started</span>
                <ChevronRightIcon className="w-5 h-5" />
              </Link>

              <Link
                to="/docs/overview"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#F8F6F2] dark:bg-[#262A33] hover:bg-[#FDF1ED] dark:hover:bg-[#30343E] border border-[#EAE7E1] dark:border-[#3B3F49] text-[#181A1F] dark:text-[#F5F2ED] font-semibold text-base transition-all shadow-xs hover:-translate-y-0.5"
              >
                <BookOpenIcon className="w-5 h-5 text-[#D95D39] dark:text-[#E47755]" />
                <span>Documentation</span>
              </Link>

              <a
                href="https://github.com/RovixJS/rovixjs"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Repository"
                className="inline-flex items-center justify-center p-3.5 rounded-xl bg-white dark:bg-[#1E2128] hover:bg-[#F8F6F2] dark:hover:bg-[#262A33] border border-[#EAE7E1] dark:border-[#3B3F49] text-[#646A73] dark:text-[#A6A8B0] hover:text-[#181A1F] dark:hover:text-[#F5F2ED] transition-all shadow-xs hover:-translate-y-0.5"
              >
                <GitHubIcon className="w-5 h-5" />
              </a>
            </div>

            {/* Installation Command Bar with Package Manager Selector */}
            <div className="mt-6 max-w-lg">
              <div className="flex items-center gap-1.5 mb-2 text-xs font-mono">
                {(["npm", "pnpm", "yarn", "npx"] as const).map((pm) => (
                  <button
                    key={pm}
                    type="button"
                    onClick={() => setSelectedPm(pm)}
                    className={`px-2.5 py-1 rounded-lg transition-colors font-medium cursor-pointer ${
                      selectedPm === pm
                        ? "bg-[#FDF1ED] dark:bg-[#3A2724] text-[#D95D39] dark:text-[#E47755] font-semibold border border-[#D95D39]/30 dark:border-[#D95D39]/40"
                        : "text-[#646A73] dark:text-[#A6A8B0] hover:text-[#181A1F] dark:hover:text-[#F5F2ED]"
                    }`}
                  >
                    {pm}
                  </button>
                ))}
              </div>

              <div className="inline-flex w-full items-center justify-between gap-4 px-4 py-3 rounded-2xl bg-[#F8F6F2] dark:bg-[#1E2128] border border-[#EAE7E1] dark:border-[#3B3F49] font-mono text-sm sm:text-base text-[#181A1F] dark:text-[#F5F2ED] shadow-soft">
                <div className="flex items-center gap-3 truncate">
                  <span className="text-[#D95D39] dark:text-[#E47755] select-none font-bold">
                    $
                  </span>
                  <span className="truncate">{currentCommand}</span>
                </div>
                <CopyButton text={currentCommand} />
              </div>
              <p className="mt-2 text-xs text-[#646A73] dark:text-[#A6A8B0]">
                Published on npm (<span className="font-mono">v0.1.0</span>):{" "}
                <code className="font-mono text-[#D95D39] dark:text-[#E47755]">@rovixjs/*</code>{" "}
                packages and <code className="font-mono text-[#D95D39] dark:text-[#E47755]">create-rovixjs</code>{" "}
                (supports <span className="font-mono">npm</span>,{" "}
                <span className="font-mono">pnpm</span>, and{" "}
                <span className="font-mono">yarn</span>). See{" "}
                <Link
                  to="/docs/installation"
                  className="underline decoration-[#D95D39]/50 hover:text-[#D95D39] dark:hover:text-[#E47755]"
                >
                  installation guide
                </Link>
                .
              </p>
            </div>
          </div>

          {/* Right Column: High-Performance Fast Typing Animation Studio */}
          <div className="lg:col-span-6 xl:col-span-6 w-full">
            <HeroFastTypeAnimation />
          </div>
        </div>
      </section>

      {/* Visual Rhythm Band: Deep Architectural Charcoal Metrics Strip */}
      <section className="bg-[#181A1F] border-y border-[#262A33] py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#262A33] border border-[#3B3F49] flex items-center justify-center shrink-0 mt-1">
              <ZapIcon className="w-6 h-6 text-[#D95D39]" />
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-[#F5F2ED] font-mono">
                  4.81 ms
                </span>
                <span className="text-xs font-mono uppercase tracking-wider text-[#C59B6D]">
                  HTTP Mean Latency
                </span>
              </div>
              <p className="text-sm text-[#A6A8B0] mt-1 leading-relaxed">
                4,141 req/s full local HTTP GET roundtrips and 2.0 µs isolated
                static trie matching without regex backtracking.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#262A33] border border-[#3B3F49] flex items-center justify-center shrink-0 mt-1">
              <LayersIcon className="w-6 h-6 text-[#C59B6D]" />
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-[#F5F2ED] font-mono">
                  0
                </span>
                <span className="text-xs font-mono uppercase tracking-wider text-[#C59B6D]">
                  Decorator Overhead
                </span>
              </div>
              <p className="text-sm text-[#A6A8B0] mt-1 leading-relaxed">
                Type-safe constructor injection tokens. No experimental
                TypeScript metadata, no runtime reflection polyfills, and zero
                cold-start delay.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#262A33] border border-[#3B3F49] flex items-center justify-center shrink-0 mt-1">
              <ShieldIcon className="w-6 h-6 text-[#D95D39]" />
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-[#F5F2ED] font-mono">
                  OWASP
                </span>
                <span className="text-xs font-mono uppercase tracking-wider text-[#C59B6D]">
                  Hardened Default
                </span>
              </div>
              <p className="text-sm text-[#A6A8B0] mt-1 leading-relaxed">
                Cryptographic per-request CSP nonces, sliding-window rate
                limiters, CIDR proxy trust, and 5-layer path traversal defenses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Framework Pillars & Features */}
      <section
        id="features"
        className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#F8F6F2] dark:bg-[#1E2128] transition-colors border-b border-[#EAE7E1] dark:border-[#3B3F49]"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#D95D39] dark:text-[#E47755] uppercase tracking-wider mb-2 font-semibold bg-[#FDF1ED] dark:bg-[#3A2724] px-3 py-1 rounded-full border border-[#D95D39]/30">
              <span>Framework Pillars</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#181A1F] dark:text-[#F5F2ED] tracking-tight">
              Engineered for Extreme Performance &amp;{" "}
              <span className="font-serif italic font-normal text-[#D95D39] dark:text-[#E47755]">
                Safety
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#646A73] dark:text-[#A6A8B0]">
              Every layer of RovixJS is crafted to eliminate runtime overhead
              while providing strict compile-time guarantees.
            </p>
          </div>

          {/* Varied Editorial Layout: Featured Showcase + Feature Cards */}
          <div className="space-y-8">
            {/* Top Editorial Split Feature: Radix Router & Constructor DI */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="p-8 sm:p-9 rounded-3xl bg-white dark:bg-[#262A33] border border-[#EAE7E1] dark:border-[#3B3F49] shadow-soft hover:shadow-card hover:border-[#D95D39]/40 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#FDF1ED] dark:bg-[#3A2724] border border-[#D95D39]/30 flex items-center justify-center">
                      <ZapIcon className="w-6 h-6 text-[#D95D39] dark:text-[#E47755]" />
                    </div>
                    <span className="font-mono text-xs px-3 py-1 rounded-lg bg-[#FDF1ED] dark:bg-[#3A2724] text-[#D95D39] dark:text-[#E47755] border border-[#D95D39]/30 font-semibold">
                      Compiled Radix Dispatch
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-[#181A1F] dark:text-[#F5F2ED] mb-2">
                    Dual Radix-Tree Router
                  </h3>
                  <p className="text-sm font-semibold text-[#D95D39] dark:text-[#E47755] mb-4">
                    Microsecond-scale route resolution with no request-time
                    route sorting
                  </p>
                  <p className="text-base text-[#646A73] dark:text-[#A6A8B0] leading-relaxed mb-6">
                    Unlike traditional routers that scan sequential regular
                    expressions on every incoming request, RovixJS maintains two
                    independent radix structures: a direct hash map for literal
                    static endpoints and a compressed radix tree for parametric
                    wildcards.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#181A1F] border border-[#262A33] font-mono text-sm text-[#E47755]">
                  r.get("/api/users/:id", handler) // Constant microsecond walk
                </div>
              </div>

              <div className="p-8 sm:p-9 rounded-3xl bg-white dark:bg-[#262A33] border border-[#EAE7E1] dark:border-[#3B3F49] shadow-soft hover:shadow-card hover:border-[#D95D39]/40 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#FDF1ED] dark:bg-[#3A2724] border border-[#D95D39]/30 flex items-center justify-center">
                      <LayersIcon className="w-6 h-6 text-[#D95D39] dark:text-[#E47755]" />
                    </div>
                    <span className="font-mono text-xs px-3 py-1 rounded-lg bg-[#FDF1ED] dark:bg-[#3A2724] text-[#D95D39] dark:text-[#E47755] border border-[#D95D39]/30 font-semibold">
                      Zero Decorators
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-[#181A1F] dark:text-[#F5F2ED] mb-2">
                    Zero-Decorator Constructor DI
                  </h3>
                  <p className="text-sm font-semibold text-[#D95D39] dark:text-[#E47755] mb-4">
                    Compile-time type-safe tokens without experimental metadata
                  </p>
                  <p className="text-base text-[#646A73] dark:text-[#A6A8B0] leading-relaxed mb-6">
                    RovixJS uses branded typed tokens and explicit provider
                    metadata, preserving static validation and deterministic
                    lifecycle transitions without mandatory decorators or
                    runtime reflection.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#181A1F] border border-[#262A33] font-mono text-sm text-[#C59B6D]">
                  defineProvider(&#123; provide, inject: [...], factory &#125;)
                </div>
              </div>
            </div>

            {/* Additional Framework Capabilities Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-7 rounded-2xl bg-white dark:bg-[#262A33] border border-[#EAE7E1] dark:border-[#3B3F49] hover:border-[#D95D39]/40 hover:shadow-soft transition-all flex flex-col justify-between shadow-soft">
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#FDF1ED] dark:bg-[#3A2724] border border-[#D95D39]/30 flex items-center justify-center mb-4">
                    <ShieldIcon className="w-5 h-5 text-[#D95D39] dark:text-[#E47755]" />
                  </div>
                  <h4 className="text-xl font-bold text-[#181A1F] dark:text-[#F5F2ED] mb-1.5">
                    Defense-in-Depth
                  </h4>
                  <p className="text-xs font-semibold text-[#D95D39] dark:text-[#E47755] mb-3">
                    OWASP Hardened by Default
                  </p>
                  <p className="text-sm text-[#646A73] dark:text-[#A6A8B0] leading-relaxed">
                    Dynamic CSP nonces without unsafe-inline, CIDR proxy trust
                    parsing, and sliding-window rate limiting.
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-[#EAE7E1] dark:border-[#3B3F49] text-xs font-mono text-[#858A93] dark:text-[#777D88]">
                  @rovixjs/security
                </div>
              </div>

              <div className="p-7 rounded-2xl bg-white dark:bg-[#262A33] border border-[#EAE7E1] dark:border-[#3B3F49] hover:border-[#D95D39]/40 hover:shadow-soft transition-all flex flex-col justify-between shadow-soft">
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#FDF1ED] dark:bg-[#3A2724] border border-[#D95D39]/30 flex items-center justify-center mb-4">
                    <TerminalIcon className="w-5 h-5 text-[#D95D39] dark:text-[#E47755]" />
                  </div>
                  <h4 className="text-xl font-bold text-[#181A1F] dark:text-[#F5F2ED] mb-1.5">
                    100% ESM &amp; NodeNext
                  </h4>
                  <p className="text-xs font-semibold text-[#D95D39] dark:text-[#E47755] mb-3">
                    Web Standard Interop
                  </p>
                  <p className="text-sm text-[#646A73] dark:text-[#A6A8B0] leading-relaxed">
                    Native Node.js 20+ and 24+ architecture with standard Web
                    Fetch (Request/Response) conversions.
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-[#EAE7E1] dark:border-[#3B3F49] text-xs font-mono text-[#858A93] dark:text-[#777D88]">
                  Pure ECMAScript
                </div>
              </div>

              <div className="p-7 rounded-2xl bg-white dark:bg-[#262A33] border border-[#EAE7E1] dark:border-[#3B3F49] hover:border-[#D95D39]/40 hover:shadow-soft transition-all flex flex-col justify-between shadow-soft">
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#FDF1ED] dark:bg-[#3A2724] border border-[#D95D39]/30 flex items-center justify-center mb-4">
                    <NetworkIcon className="w-5 h-5 text-[#D95D39] dark:text-[#E47755]" />
                  </div>
                  <h4 className="text-xl font-bold text-[#181A1F] dark:text-[#F5F2ED] mb-1.5">
                    HTTP Engine
                  </h4>
                  <p className="text-xs font-semibold text-[#D95D39] dark:text-[#E47755] mb-3">
                    Abort Signal Propagation
                  </p>
                  <p className="text-sm text-[#646A73] dark:text-[#A6A8B0] leading-relaxed">
                    Instant socket cleanup on disconnected clients, strict RFC
                    9110 status codes, and zero-body HEAD responses.
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-[#EAE7E1] dark:border-[#3B3F49] text-xs font-mono text-[#858A93] dark:text-[#777D88]">
                  RFC 9110 Compliant
                </div>
              </div>

              <div className="p-7 rounded-2xl bg-white dark:bg-[#262A33] border border-[#EAE7E1] dark:border-[#3B3F49] hover:border-[#D95D39]/40 hover:shadow-soft transition-all flex flex-col justify-between shadow-soft">
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#FDF1ED] dark:bg-[#3A2724] border border-[#D95D39]/30 flex items-center justify-center mb-4">
                    <DatabaseIcon className="w-5 h-5 text-[#D95D39] dark:text-[#E47755]" />
                  </div>
                  <h4 className="text-xl font-bold text-[#181A1F] dark:text-[#F5F2ED] mb-1.5">
                    Database Ecosystem
                  </h4>
                  <p className="text-xs font-semibold text-[#D95D39] dark:text-[#E47755] mb-3">
                    Drizzle, Prisma, Mongoose
                  </p>
                  <p className="text-sm text-[#646A73] dark:text-[#A6A8B0] leading-relaxed">
                    Registry connection management, automated health checks, and
                    automatic secret redaction in error traces.
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-[#EAE7E1] dark:border-[#3B3F49] text-xs font-mono text-[#858A93] dark:text-[#777D88]">
                  @rovixjs/database
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reproducible Phase 10 benchmark evidence */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto">
        <FrameworkBenchmarkArena />
      </section>

      {/* Signature CLI Animation Section */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#F8F6F2] dark:bg-[#1E2128] transition-colors border-y border-[#EAE7E1] dark:border-[#3B3F49]">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#D95D39] dark:text-[#E47755] uppercase tracking-wider mb-2 font-semibold bg-[#FDF1ED] dark:bg-[#3A2724] px-3 py-1 rounded-full border border-[#D95D39]/30">
              <span>Official Generator</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#181A1F] dark:text-[#F5F2ED] tracking-tight">
              Scaffold in{" "}
              <span className="font-serif italic font-normal text-[#D95D39] dark:text-[#E47755]">
                Seconds
              </span>
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#646A73] dark:text-[#A6A8B0]">
              Watch the official CLI generator initialize, configure, and
              assemble a complete RovixJS application in cinematic 3D.
            </p>
          </div>
          <CliAnimation />
        </div>
      </section>

      {/* Section: Architecture Visualization */}
      <section
        id="architecture"
        className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto"
      >
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#D95D39] dark:text-[#E47755] uppercase tracking-wider mb-2 font-semibold bg-[#FDF1ED] dark:bg-[#3A2724] px-3 py-1 rounded-full border border-[#D95D39]/30">
            <span>Modular Architecture</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#181A1F] dark:text-[#F5F2ED] tracking-tight">
            Request Lifecycle &amp;{" "}
            <span className="font-serif italic font-normal text-[#D95D39] dark:text-[#E47755]">
              Architecture
            </span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#646A73] dark:text-[#A6A8B0]">
            From raw TCP socket connection to hardened RFC 9110 response with
            per-request CSP noncing.
          </p>
        </div>
        <ArchitectureDiagram />
      </section>

      {/* Section: Architectural Comparison Matrix (RovixJS vs NestJS vs Express) */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto border-t border-[#EAE7E1] dark:border-[#3B3F49]">
        <FrameworkComparisonMatrix />
      </section>

      {/* Section: Familiar, Elegant Code Examples */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#F8F6F2] dark:bg-[#1E2128] transition-colors border-y border-[#EAE7E1] dark:border-[#3B3F49]">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#D95D39] dark:text-[#E47755] uppercase tracking-wider mb-2 font-semibold bg-[#FDF1ED] dark:bg-[#3A2724] px-3 py-1 rounded-full border border-[#D95D39]/30">
              <span>Developer Experience</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#181A1F] dark:text-[#F5F2ED] tracking-tight">
              Familiar, Elegant,{" "}
              <span className="font-serif italic font-normal text-[#D95D39] dark:text-[#E47755]">
                Type-Safe Code
              </span>
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#646A73] dark:text-[#A6A8B0]">
              See how clean and declarative application architecture is in
              RovixJS.
            </p>
          </div>

          {/* Code Example Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-6">
            {data.codeExamples.map((ex, idx) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => setActiveTab(idx)}
                className={`px-4 py-2 rounded-xl text-sm sm:text-base font-medium transition-all cursor-pointer ${
                  activeTab === idx
                    ? "bg-[#D95D39] text-white font-semibold shadow-soft"
                    : "bg-white dark:bg-[#262A33] text-[#646A73] dark:text-[#A6A8B0] hover:text-[#181A1F] dark:hover:text-[#F5F2ED] border border-[#EAE7E1] dark:border-[#3B3F49] hover:bg-[#F8F6F2] dark:hover:bg-[#30343E]"
                }`}
              >
                {ex.title}
              </button>
            ))}
          </div>

          {/* Code Block Container */}
          <div className="max-w-6xl mx-auto">
            <div className="mb-3 text-sm sm:text-base text-[#646A73] dark:text-[#A6A8B0] text-center">
              {data.codeExamples[activeTab]?.description}
            </div>
            <CodeBlock
              code={data.codeExamples[activeTab]?.code || ""}
              language={data.codeExamples[activeTab]?.language}
              filename={data.codeExamples[activeTab]?.filename}
            />
          </div>
        </div>
      </section>

      {/* Section: The Modular Ecosystem Grid */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#D95D39] dark:text-[#E47755] uppercase tracking-wider mb-2 font-semibold bg-[#FDF1ED] dark:bg-[#3A2724] px-3 py-1 rounded-full border border-[#D95D39]/30">
            <span>Modular Ecosystem</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#181A1F] dark:text-[#F5F2ED] tracking-tight">
            Single-Responsibility{" "}
            <span className="font-serif italic font-normal text-[#D95D39] dark:text-[#E47755]">
              Packages
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#646A73] dark:text-[#A6A8B0]">
            Use the complete integrated framework or install only the decoupled
            modules you need for your existing Node.js architecture.
          </p>
        </div>
        <FrameworkEcosystemGrid />
      </section>

      {/* Section: 3-Step Quick Start */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#F8F6F2] dark:bg-[#1E2128] transition-colors border-y border-[#EAE7E1] dark:border-[#3B3F49]">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#D95D39] dark:text-[#E47755] uppercase tracking-wider mb-2 font-semibold bg-[#FDF1ED] dark:bg-[#3A2724] px-3 py-1 rounded-full border border-[#D95D39]/30">
              <span>Quick Start</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#181A1F] dark:text-[#F5F2ED] tracking-tight">
              Get Running in{" "}
              <span className="font-serif italic font-normal text-[#D95D39] dark:text-[#E47755]">
                Three Steps
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#646A73] dark:text-[#A6A8B0]">
              From zero to a fully-configured, production-ready backend in under
              two minutes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 rounded-2xl bg-white dark:bg-[#262A33] border border-[#EAE7E1] dark:border-[#3B3F49] shadow-soft hover:shadow-card hover:border-[#D95D39]/40 transition-all flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono font-bold text-[#D95D39] dark:text-[#E47755] mb-3">
                  STEP 01
                </div>
                <h3 className="text-xl font-bold text-[#181A1F] dark:text-[#F5F2ED] mb-2">
                  Scaffold Project
                </h3>
                <p className="text-sm sm:text-base text-[#646A73] dark:text-[#A6A8B0] mb-4 leading-relaxed">
                  Run the official project initializer to configure your
                  database, ORM, and runtime preferences.
                </p>
              </div>
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#181A1F] border border-[#262A33] font-mono text-sm text-[#E47755]">
                <span className="truncate">
                  npm create rovixjs@latest my-app
                </span>
                <CopyButton text="npm create rovixjs@latest my-app" />
              </div>
            </div>

            <div className="p-7 rounded-2xl bg-white dark:bg-[#262A33] border border-[#EAE7E1] dark:border-[#3B3F49] shadow-soft hover:shadow-card hover:border-[#D95D39]/40 transition-all flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono font-bold text-[#D95D39] dark:text-[#E47755] mb-3">
                  STEP 02
                </div>
                <h3 className="text-xl font-bold text-[#181A1F] dark:text-[#F5F2ED] mb-2">
                  Generate Features
                </h3>
                <p className="text-sm sm:text-base text-[#646A73] dark:text-[#A6A8B0] mb-4 leading-relaxed">
                  Use developer tooling to scaffold type-safe controllers,
                  services, repositories, and guards.
                </p>
              </div>
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#181A1F] border border-[#262A33] font-mono text-sm text-[#C59B6D]">
                <span className="truncate">
                  pnpm exec rovix g feature users
                </span>
                <CopyButton text="pnpm exec rovix g feature users" />
              </div>
            </div>

            <div className="p-7 rounded-2xl bg-white dark:bg-[#262A33] border border-[#EAE7E1] dark:border-[#3B3F49] shadow-soft hover:shadow-card hover:border-[#D95D39]/40 transition-all flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono font-bold text-[#D95D39] dark:text-[#E47755] mb-3">
                  STEP 03
                </div>
                <h3 className="text-xl font-bold text-[#181A1F] dark:text-[#F5F2ED] mb-2">
                  Boot &amp; Verify
                </h3>
                <p className="text-sm sm:text-base text-[#646A73] dark:text-[#A6A8B0] mb-4 leading-relaxed">
                  Run migrations and start your server with fast, precompiled
                  routing.
                </p>
              </div>
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#181A1F] border border-[#262A33] font-mono text-sm text-emerald-400">
                <span className="truncate">pnpm run dev</span>
                <CopyButton text="pnpm run dev" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Documentation CTA Banner */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto">
        <div className="p-10 sm:p-14 rounded-3xl bg-[#181A1F] border border-[#262A33] text-center relative overflow-hidden shadow-card">
          <div className="absolute inset-0 bg-hero-grid-pattern opacity-30 pointer-events-none" />
          <div className="max-w-3xl mx-auto space-y-6 relative z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F5F2ED] tracking-tight">
              Ready to Build with{" "}
              <span className="font-serif italic font-normal text-[#D95D39]">
                RovixJS?
              </span>
            </h2>
            <p className="text-base sm:text-lg text-[#A6A8B0] leading-relaxed">
              Explore the {ALL_DOCS_SUMMARY?.length ?? 30} comprehensive documentation chapters covering
              constructor DI, dual radix routing, security hardening, CLI scaffolding,
              complete Users CRUD, Drizzle, Prisma, and Mongoose ORM guides.
            </p>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/docs/getting-started"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#D95D39] hover:bg-[#B84625] text-white font-semibold text-base shadow-soft hover:shadow-glow transition-all"
              >
                Getting Started
              </Link>
              <Link
                to="/docs/cli"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#262A33] hover:bg-[#30343E] border border-[#3B3F49] text-[#F5F2ED] text-base font-semibold transition-all shadow-xs"
              >
                CLI &amp; Scaffolding
              </Link>
              <Link
                to="/docs/crud-tutorial"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#262A33] hover:bg-[#30343E] border border-[#3B3F49] text-[#F5F2ED] text-base font-semibold transition-all shadow-xs"
              >
                Users CRUD Tutorial
              </Link>
              <Link
                to="/docs/drizzle-orm"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#262A33] hover:bg-[#30343E] border border-[#3B3F49] text-[#F5F2ED] text-base font-semibold transition-all shadow-xs"
              >
                Drizzle &amp; Prisma ORMs
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
