import React, { useState, useEffect } from "react";
import { Link, useLoaderData } from "react-router";
import type { HomeLoaderData } from "../types.js";
import { CopyButton } from "../components/CopyButton.js";
import { CodeBlock } from "../components/CodeBlock.js";
import { CliAnimation } from "../components/CliAnimation.js";
import { ArchitectureDiagram } from "../components/ArchitectureDiagram.js";
import { HeroTelemetryVisual } from "../components/HeroTelemetryVisual.js";
import {
  ZapIcon,
  ShieldIcon,
  LayersIcon,
  DatabaseIcon,
  TerminalIcon,
  BookOpenIcon,
  ChevronRightIcon,
  GitHubIcon,
  CheckIcon,
  NetworkIcon,
  GitBranchIcon,
  CpuIcon,
} from "../components/Icons.js";

export function HomePage() {
  const data = useLoaderData() as HomeLoaderData;
  const [activeTab, setActiveTab] = useState(0);
  const [selectedPm, setSelectedPm] = useState<"pnpm" | "npm" | "npx">("npx");

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.title = "RovixJS — High-Performance Node.js Web Framework";
    }
  }, []);

  const getFeatureIcon = (iconName: string) => {
    switch (iconName) {
      case "zap":
        return <ZapIcon className="w-6 h-6 text-blue-600 dark:text-blue-400" />;
      case "shield":
        return <ShieldIcon className="w-6 h-6 text-blue-600 dark:text-blue-400" />;
      case "layers":
        return <LayersIcon className="w-6 h-6 text-blue-600 dark:text-blue-400" />;
      case "database":
        return <DatabaseIcon className="w-6 h-6 text-blue-600 dark:text-blue-400" />;
      default:
        return <TerminalIcon className="w-6 h-6 text-blue-600 dark:text-blue-400" />;
    }
  };

  const currentCommand =
    selectedPm === "npx"
      ? "npx rovix my-app"
      : selectedPm === "pnpm"
      ? "pnpm create rovixjs my-app"
      : "npm create rovixjs my-app";

  return (
    <div className="relative overflow-hidden bg-[#F8FAFC] dark:bg-[#090A0D] transition-colors duration-200">
      {/* Hero Background Ambience & Subtle Grid System */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[700px] pointer-events-none overflow-hidden -z-10">
        <div className="absolute inset-0 bg-grid-subtle mask-radial-hero opacity-70" />
        <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[720px] h-[450px] bg-gradient-to-b from-blue-100/60 via-sky-50/40 to-transparent dark:from-blue-900/20 dark:via-sky-950/10 rounded-full blur-[90px]" />
      </div>

      {/* Hero Section */}
      <section className="pt-16 pb-16 sm:pt-24 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Messaging & Action CTAs */}
          <div className="lg:col-span-7 text-left">
            {/* Release / Status Pill with Responsive Announcement */}
            <div className="inline-flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white dark:bg-[#12161E] border border-slate-200/90 dark:border-[#222933] text-xs sm:text-base font-mono text-slate-800 dark:text-[#B0B8C4] mb-6 shadow-xs max-w-[92vw] sm:max-w-full">
              <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-blue-600 dark:bg-blue-400 animate-pulse shrink-0" />
              <span className="sm:hidden text-slate-900 dark:text-[#EDEDEF] font-semibold truncate">
                v1.0.0 &bull; <span className="text-blue-600 dark:text-blue-400">Production-Grade Framework</span>
              </span>
              <span className="hidden sm:inline-flex items-center gap-2.5">
                <span className="text-slate-900 dark:text-[#EDEDEF] font-semibold">RovixJS v1.0.0</span>
                <span className="text-slate-400 dark:text-slate-600">&bull;</span>
                <span className="text-blue-600 dark:text-blue-400 font-medium">Production-Grade Native Node.js Web Framework</span>
              </span>
            </div>

            {/* Editorial Display Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-[#EDEDEF] leading-[1.1]">
              Built for speed.{" "}
              <span className="text-blue-600 dark:text-blue-400 block sm:inline text-inherit font-inherit">
                Designed for simplicity.
              </span>
            </h1>

            {/* Framework Positioning Subtitle */}
            <p className="mt-6 text-lg sm:text-xl text-slate-600 dark:text-[#B0B8C4] leading-relaxed font-normal">
              The Native, High-Performance Node.js Web Framework. Sub-microsecond dual radix-tree routing, zero-decorator constructor dependency injection, pure ESM NodeNext architecture, and defense-in-depth security.
            </p>

            {/* Action CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Link
                to="/docs/getting-started"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-semibold text-base shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
              >
                <span>Get Started</span>
                <ChevronRightIcon className="w-5 h-5" />
              </Link>

              <Link
                to="/docs/overview"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-white dark:bg-[#151B22] hover:bg-slate-50 dark:hover:bg-[#1C232C] border border-slate-200 dark:border-[#222933] text-slate-700 dark:text-[#EDEDEF] hover:text-slate-900 dark:hover:text-white font-semibold text-base transition-all shadow-xs hover:-translate-y-0.5"
              >
                <BookOpenIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <span>Read Documentation</span>
              </Link>

              <a
                href="https://github.com/rovixjs/rovix"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-white dark:bg-[#151B22] hover:bg-slate-50 dark:hover:bg-[#1C232C] border border-slate-200 dark:border-[#222933] text-slate-700 dark:text-[#EDEDEF] hover:text-slate-900 dark:hover:text-white font-semibold text-base transition-all shadow-xs hover:-translate-y-0.5"
              >
                <GitHubIcon className="w-5 h-5 text-slate-500 dark:text-slate-400" />
                <span>GitHub</span>
              </a>
            </div>

            {/* Installation Command Bar with Package Manager Selector */}
            <div className="mt-8 max-w-lg">
              <div className="flex items-center gap-2 mb-2.5 text-base font-mono">
                <button
                  type="button"
                  onClick={() => setSelectedPm("npx")}
                  className={`px-3 py-1 rounded-lg transition-colors font-medium text-sm ${
                    selectedPm === "npx"
                      ? "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 font-semibold border border-blue-200 dark:border-blue-800"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-[#EDEDEF]"
                  }`}
                >
                  npx
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedPm("pnpm")}
                  className={`px-3 py-1 rounded-lg transition-colors font-medium text-sm ${
                    selectedPm === "pnpm"
                      ? "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 font-semibold border border-blue-200 dark:border-blue-800"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-[#EDEDEF]"
                  }`}
                >
                  pnpm
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedPm("npm")}
                  className={`px-3 py-1 rounded-lg transition-colors font-medium text-sm ${
                    selectedPm === "npm"
                      ? "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 font-semibold border border-blue-200 dark:border-blue-800"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-[#EDEDEF]"
                  }`}
                >
                  npm
                </button>
              </div>

              <div className="inline-flex w-full items-center justify-between gap-4 px-4 py-3 rounded-2xl bg-white dark:bg-[#060709] border border-slate-200 dark:border-[#222933] font-mono text-base text-slate-900 dark:text-[#EDEDEF] shadow-sm">
                <div className="flex items-center gap-3 truncate">
                  <span className="text-blue-600 dark:text-blue-400 select-none font-bold">$</span>
                  <span className="truncate">{currentCommand}</span>
                </div>
                <CopyButton text={currentCommand} />
              </div>
            </div>
          </div>

          {/* Right Column: Distinctive RovixJS Telemetry & Performance Engine Visual */}
          <div className="lg:col-span-5 w-full">
            <HeroTelemetryVisual />
          </div>
        </div>

        {/* Distinctive Technical Visual: Architectural Core Showcase */}
        <div className="mt-16 p-8 rounded-3xl bg-slate-50/70 dark:bg-[#0F1318]/60 border border-slate-200/80 dark:border-[#222933] max-w-5xl mx-auto shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="p-7 rounded-2xl bg-white dark:bg-[#0F1318] border border-slate-200 dark:border-[#222933] shadow-sm hover:border-blue-300 dark:hover:border-blue-500/40 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-[#151B22] border border-blue-100 dark:border-[#303A48] flex items-center justify-center mb-4">
                <ZapIcon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-[#EDEDEF] mb-2">2.0 µs Radix Dispatch</h3>
              <p className="text-base text-slate-600 dark:text-[#B0B8C4] leading-relaxed">
                Zero regular expression backtracking. Dual trees resolve static paths through hash lookups and parameterized subtrees in microseconds.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white dark:bg-[#0F1318] border border-slate-200 dark:border-[#222933] shadow-sm hover:border-blue-300 dark:hover:border-blue-500/40 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-[#151B22] border border-blue-100 dark:border-[#303A48] flex items-center justify-center mb-4">
                <LayersIcon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-[#EDEDEF] mb-2">Zero Runtime Decorators</h3>
              <p className="text-base text-slate-600 dark:text-[#B0B8C4] leading-relaxed">
                Type-safe constructor injection tokens. No experimental TypeScript metadata, no runtime polyfills, and zero cold-start delay.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white dark:bg-[#0F1318] border border-slate-200 dark:border-[#222933] shadow-sm hover:border-blue-300 dark:hover:border-blue-500/40 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-[#151B22] border border-blue-100 dark:border-[#303A48] flex items-center justify-center mb-4">
                <ShieldIcon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-[#EDEDEF] mb-2">Defense-in-Depth Model</h3>
              <p className="text-base text-slate-600 dark:text-[#B0B8C4] leading-relaxed">
                Cryptographic per-request CSP nonces, sliding-window rate limiters, CIDR proxy trust, and 5-layer path traversal prevention built in.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Signature CLI Animation Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-200/80 dark:border-[#222933]">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-base font-mono text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2 font-semibold">
            <span>Official Generator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-[#EDEDEF] tracking-tight">
            Scaffold in Seconds
          </h2>
          <p className="mt-3 text-lg text-slate-600 dark:text-[#B0B8C4]">
            Watch the official CLI generator initialize, configure, and assemble a complete RovixJS application in cinematic 3D.
          </p>
        </div>
        <CliAnimation />
      </section>

      {/* Section: Why RovixJS (Core Framework Capabilities) */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-200/80 dark:border-[#222933]">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-base font-mono text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2 font-semibold">
            <span>Framework Pillars</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-[#EDEDEF] tracking-tight">
            Engineered for Extreme Performance &amp; Safety
          </h2>
          <p className="mt-3 text-lg text-slate-600 dark:text-[#B0B8C4]">
            Every layer of RovixJS is crafted to eliminate runtime overhead while providing strict compile-time guarantees.
          </p>
        </div>

        {/* Varied Editorial Layout: Featured Showcase + Feature Cards */}
        <div className="space-y-8">
          {/* Top Editorial Split Feature: Radix Router & Constructor DI */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="p-8 rounded-3xl bg-white dark:bg-[#0F1318] border border-slate-200 dark:border-[#222933] shadow-sm hover:border-blue-300 dark:hover:border-blue-500/40 hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-[#151B22] border border-blue-100 dark:border-[#303A48] flex items-center justify-center">
                    <ZapIcon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <span className="font-mono text-base px-3 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800/60 font-semibold">
                    2.0 µs Resolution
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-[#EDEDEF] mb-2">
                  Dual Radix-Tree Router
                </h3>
                <p className="text-base text-blue-600 dark:text-blue-400 font-medium mb-4">
                  Sub-microsecond route resolution with zero regex bottleneck
                </p>
                <p className="text-base text-slate-600 dark:text-[#B0B8C4] leading-relaxed mb-6">
                  Unlike traditional routers that scan sequential regular expressions on every incoming request, RovixJS maintains two independent radix structures: a direct hash map for literal static endpoints and a compressed radix tree for parametric wildcards.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-900 dark:bg-[#060709] border border-slate-800 dark:border-[#1E2530] font-mono text-base text-blue-400">
                r.get("/api/users/:id", handler) // Constant microsecond walk
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-white dark:bg-[#0F1318] border border-slate-200 dark:border-[#222933] shadow-sm hover:border-blue-300 dark:hover:border-blue-500/40 hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-[#151B22] border border-blue-100 dark:border-[#303A48] flex items-center justify-center">
                    <LayersIcon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <span className="font-mono text-base px-3 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800/60 font-semibold">
                    Zero Decorators
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-[#EDEDEF] mb-2">
                  Zero-Decorator Constructor DI
                </h3>
                <p className="text-base text-blue-600 dark:text-blue-400 font-medium mb-4">
                  Compile-time type-safe tokens without experimental metadata
                </p>
                <p className="text-base text-slate-600 dark:text-[#B0B8C4] leading-relaxed mb-6">
                  NestJS and older frameworks force reliance on experimental decorators and reflect-metadata polyfills. RovixJS uses typed `Token&lt;T&gt;` instances and pure constructor functions, guaranteeing static validation and deterministic lifecycle transitions.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-900 dark:bg-[#060709] border border-slate-800 dark:border-[#1E2530] font-mono text-base text-blue-400">
                defineProvider(&#123; token, dependencies: [...], factory &#125;)
              </div>
            </div>
          </div>

          {/* Additional Framework Capabilities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-7 rounded-2xl bg-white dark:bg-[#0F1318] border border-slate-200 dark:border-[#222933] hover:border-blue-300 dark:hover:border-blue-500/40 hover:shadow-md transition-all flex flex-col justify-between shadow-sm">
              <div>
                <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-[#151B22] border border-blue-100 dark:border-[#303A48] flex items-center justify-center mb-4">
                  <ShieldIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 dark:text-[#EDEDEF] mb-1.5">Defense-in-Depth Security</h4>
                <p className="text-base text-blue-600 dark:text-blue-400 font-medium mb-3">OWASP Hardened by Default</p>
                <p className="text-base text-slate-600 dark:text-[#B0B8C4] leading-relaxed">
                  Dynamic CSP nonces without unsafe-inline, CIDR proxy trust parsing, and sliding-window rate limiting.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-[#222933] text-base font-mono text-slate-500 dark:text-[#727D8C]">
                @rovixjs/security
              </div>
            </div>

            <div className="p-7 rounded-2xl bg-white dark:bg-[#0F1318] border border-slate-200 dark:border-[#222933] hover:border-blue-300 dark:hover:border-blue-500/40 hover:shadow-md transition-all flex flex-col justify-between shadow-sm">
              <div>
                <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-[#151B22] border border-blue-100 dark:border-[#303A48] flex items-center justify-center mb-4">
                  <TerminalIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 dark:text-[#EDEDEF] mb-1.5">100% ESM &amp; NodeNext</h4>
                <p className="text-base text-blue-600 dark:text-blue-400 font-medium mb-3">Web Standard Interoperability</p>
                <p className="text-base text-slate-600 dark:text-[#B0B8C4] leading-relaxed">
                  Native Node.js 20+ and 24+ architecture with standard Web Fetch (Request/Response) conversions.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-[#222933] text-base font-mono text-slate-500 dark:text-[#727D8C]">
                Pure ECMAScript
              </div>
            </div>

            <div className="p-7 rounded-2xl bg-white dark:bg-[#0F1318] border border-slate-200 dark:border-[#222933] hover:border-blue-300 dark:hover:border-blue-500/40 hover:shadow-md transition-all flex flex-col justify-between shadow-sm">
              <div>
                <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-[#151B22] border border-blue-100 dark:border-[#303A48] flex items-center justify-center mb-4">
                  <NetworkIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 dark:text-[#EDEDEF] mb-1.5">HTTP Engine</h4>
                <p className="text-base text-blue-600 dark:text-blue-400 font-medium mb-3">Abort Signal Propagation</p>
                <p className="text-base text-slate-600 dark:text-[#B0B8C4] leading-relaxed">
                  Instant socket cleanup on disconnected clients, strict RFC 9110 status codes, and zero-body HEAD responses.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-[#222933] text-base font-mono text-slate-500 dark:text-[#727D8C]">
                RFC 9110 Compliant
              </div>
            </div>

            <div className="p-7 rounded-2xl bg-white dark:bg-[#0F1318] border border-slate-200 dark:border-[#222933] hover:border-blue-300 dark:hover:border-blue-500/40 hover:shadow-md transition-all flex flex-col justify-between shadow-sm">
              <div>
                <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-[#151B22] border border-blue-100 dark:border-[#303A48] flex items-center justify-center mb-4">
                  <DatabaseIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 dark:text-[#EDEDEF] mb-1.5">Database Ecosystem</h4>
                <p className="text-base text-blue-600 dark:text-blue-400 font-medium mb-3">Drizzle, Prisma, Mongoose</p>
                <p className="text-base text-slate-600 dark:text-[#B0B8C4] leading-relaxed">
                  Registry connection management, automated health checks, and automatic secret redaction in error traces.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-[#222933] text-base font-mono text-slate-500 dark:text-[#727D8C]">
                @rovixjs/database
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Architecture Visualization */}
      <section id="architecture" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-200/80 dark:border-[#222933]">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-base font-mono text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2 font-semibold">
            <span>Modular Architecture</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-[#EDEDEF] tracking-tight">
            Request Lifecycle &amp; Architecture
          </h2>
          <p className="mt-3 text-lg text-slate-600 dark:text-[#B0B8C4]">
            From raw TCP socket connection to hardened RFC 9110 response with per-request CSP noncing.
          </p>
        </div>
        <ArchitectureDiagram />
      </section>

      {/* Section: Familiar, Elegant Code Examples */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-200/80 dark:border-[#222933]">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-base font-mono text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2 font-semibold">
            <span>Developer Experience</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-[#EDEDEF] tracking-tight">
            Familiar, Elegant, Type-Safe Code
          </h2>
          <p className="mt-3 text-lg text-slate-600 dark:text-[#B0B8C4]">
            See how clean and declarative application architecture is in RovixJS.
          </p>
        </div>

        {/* Code Example Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {data.codeExamples.map((ex, idx) => (
            <button
              key={ex.id}
              type="button"
              onClick={() => setActiveTab(idx)}
              className={`px-4 py-2 rounded-xl text-base font-medium transition-all ${
                activeTab === idx
                  ? "bg-blue-600 text-white font-semibold shadow-sm"
                  : "bg-white dark:bg-[#151B22] text-slate-600 dark:text-[#B0B8C4] hover:text-slate-900 dark:hover:text-[#EDEDEF] border border-slate-200 dark:border-[#222933] hover:bg-slate-50 dark:hover:bg-[#1C232C]"
              }`}
            >
              {ex.title}
            </button>
          ))}
        </div>

        {/* Code Block Container */}
        <div className="max-w-5xl mx-auto">
          <div className="mb-3 text-base text-slate-600 dark:text-[#B0B8C4]">
            {data.codeExamples[activeTab]?.description}
          </div>
          <CodeBlock
            code={data.codeExamples[activeTab]?.code || ""}
            language={data.codeExamples[activeTab]?.language}
            filename={data.codeExamples[activeTab]?.filename}
          />
        </div>
      </section>

      {/* Section: Architectural Performance Principles */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-200/80 dark:border-[#222933]">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-base font-mono text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2 font-semibold">
            <span>Engineering Principles</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-[#EDEDEF] tracking-tight">
            Architectural Performance by Design
          </h2>
          <p className="mt-3 text-lg text-slate-600 dark:text-[#B0B8C4]">
            Performance is an architectural attribute, not an afterthought. We eliminate unnecessary layers rather than patching slow ones.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl bg-white dark:bg-[#0F1318] border border-slate-200 dark:border-[#222933] shadow-sm hover:border-blue-300 dark:hover:border-blue-500/40 hover:shadow-md transition-all space-y-3">
            <div className="text-3xl font-extrabold text-blue-600 dark:text-blue-400 font-mono">2.0 µs</div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-[#EDEDEF]">Dual Radix Dispatch</h3>
            <p className="text-base text-slate-600 dark:text-[#B0B8C4] leading-relaxed">
              Static endpoints avoid string iteration through direct hash indexing, while parametric routes traverse optimized radix nodes without regular expression engines.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white dark:bg-[#0F1318] border border-slate-200 dark:border-[#222933] shadow-sm hover:border-blue-300 dark:hover:border-blue-500/40 hover:shadow-md transition-all space-y-3">
            <div className="text-3xl font-extrabold text-blue-600 dark:text-blue-400 font-mono">0 ms</div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-[#EDEDEF]">Zero Decorator Overhead</h3>
            <p className="text-base text-slate-600 dark:text-[#B0B8C4] leading-relaxed">
              Eliminating reflect-metadata libraries removes runtime property scanning and reduces application cold-start memory consumption to zero overhead.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white dark:bg-[#0F1318] border border-slate-200 dark:border-[#222933] shadow-sm hover:border-blue-300 dark:hover:border-blue-500/40 hover:shadow-md transition-all space-y-3">
            <div className="text-3xl font-extrabold text-blue-600 dark:text-blue-400 font-mono">100%</div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-[#EDEDEF]">Native Abort Reclaim</h3>
            <p className="text-base text-slate-600 dark:text-[#B0B8C4] leading-relaxed">
              When a client cancels an HTTP request or connection drops, RovixJS propagates the AbortSignal to database queries and streaming handlers immediately.
            </p>
          </div>
        </div>
      </section>

      {/* Section: 3-Step Quick Start */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-200/80 dark:border-[#222933]">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-base font-mono text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2 font-semibold">
            <span>Quick Start</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-[#EDEDEF] tracking-tight">
            Get Running in Three Steps
          </h2>
          <p className="mt-3 text-lg text-slate-600 dark:text-[#B0B8C4]">
            From zero to a fully-configured, production-ready backend in under two minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-7 rounded-2xl bg-white dark:bg-[#0F1318] border border-slate-200 dark:border-[#222933] shadow-sm hover:border-blue-300 dark:hover:border-blue-500/40 hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="text-base font-mono font-bold text-blue-600 dark:text-blue-400 mb-3">STEP 01</div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-[#EDEDEF] mb-2">Scaffold Project</h3>
              <p className="text-base text-slate-600 dark:text-[#B0B8C4] mb-4 leading-relaxed">
                Run the official project initializer to configure your database, ORM, and runtime preferences.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-900 dark:bg-[#060709] border border-slate-800 dark:border-[#1E2530] font-mono text-base text-blue-400">
              npx rovix my-app
            </div>
          </div>

          <div className="p-7 rounded-2xl bg-white dark:bg-[#0F1318] border border-slate-200 dark:border-[#222933] shadow-sm hover:border-blue-300 dark:hover:border-blue-500/40 hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="text-base font-mono font-bold text-blue-600 dark:text-blue-400 mb-3">STEP 02</div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-[#EDEDEF] mb-2">Generate Features</h3>
              <p className="text-base text-slate-600 dark:text-[#B0B8C4] mb-4 leading-relaxed">
                Use developer tooling to scaffold type-safe controllers, services, repositories, and guards.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-900 dark:bg-[#060709] border border-slate-800 dark:border-[#1E2530] font-mono text-base text-blue-400">
              pnpm exec rovix g feature users
            </div>
          </div>

          <div className="p-7 rounded-2xl bg-white dark:bg-[#0F1318] border border-slate-200 dark:border-[#222933] shadow-sm hover:border-blue-300 dark:hover:border-blue-500/40 hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="text-base font-mono font-bold text-blue-600 dark:text-blue-400 mb-3">STEP 03</div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-[#EDEDEF] mb-2">Boot &amp; Verify</h3>
              <p className="text-base text-slate-600 dark:text-[#B0B8C4] mb-4 leading-relaxed">
                Run migrations and start your server with instant reload and sub-microsecond routing.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-900 dark:bg-[#060709] border border-slate-800 dark:border-[#1E2530] font-mono text-base text-blue-400">
              pnpm run dev
            </div>
          </div>
        </div>
      </section>

      {/* Section: Documentation CTA Banner */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="p-10 sm:p-14 rounded-3xl bg-[#0F172A] dark:bg-[#0F1318] border border-slate-800 dark:border-[#222933] text-center relative overflow-hidden shadow-xl">
          <div className="absolute inset-0 bg-grid-dark opacity-40 pointer-events-none" />
          <div className="max-w-3xl mx-auto space-y-6 relative z-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-white dark:text-[#EDEDEF] tracking-tight">
              Ready to Build with RovixJS?
            </h2>
            <p className="text-lg text-slate-300 dark:text-[#B0B8C4] leading-relaxed">
              Explore the 13 foundational documentation chapters covering constructor DI, radix routing, security hardening, database adapters, and deployment.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/docs/getting-started"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-semibold text-base shadow-sm hover:shadow transition-all"
              >
                Start with Getting Started
              </Link>
              <Link
                to="/docs/overview"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 dark:bg-[#151B22] dark:hover:bg-[#1C232C] border border-slate-700 dark:border-[#303A48] text-white dark:text-[#EDEDEF] text-base font-semibold transition-all"
              >
                Browse Documentation Index
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
