import React, { useState, useEffect } from "react";
import { Link, useLoaderData } from "react-router";
import type { HomeLoaderData } from "../types.js";
import { CopyButton } from "../components/CopyButton.js";
import { CodeBlock } from "../components/CodeBlock.js";
import { CliAnimation } from "../components/CliAnimation.js";
import { ArchitectureDiagram } from "../components/ArchitectureDiagram.js";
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
        return <ZapIcon className="w-5 h-5 text-emerald-400" />;
      case "shield":
        return <ShieldIcon className="w-5 h-5 text-emerald-400" />;
      case "layers":
        return <LayersIcon className="w-5 h-5 text-cyan-400" />;
      case "database":
        return <DatabaseIcon className="w-5 h-5 text-indigo-400" />;
      default:
        return <TerminalIcon className="w-5 h-5 text-emerald-400" />;
    }
  };

  const currentCommand =
    selectedPm === "npx"
      ? "npx rovix my-app"
      : selectedPm === "pnpm"
      ? "pnpm create rovixjs my-app"
      : "npm create rovixjs my-app";

  return (
    <div className="relative overflow-hidden">
      {/* Subtle Restrained Ambient Surface Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[480px] pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[-160px] left-1/3 w-[460px] h-[340px] bg-emerald-500/[0.04] rounded-full blur-[100px]" />
        <div className="absolute top-[-140px] right-1/3 w-[420px] h-[300px] bg-cyan-500/[0.03] rounded-full blur-[100px]" />
      </div>

      {/* Hero Section */}
      <section className="pt-16 pb-14 sm:pt-24 sm:pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto text-center">
        {/* Release / Status Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D121F] border border-slate-800 text-xs font-mono text-slate-300 mb-8 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-white font-medium">RovixJS v1.0.0</span>
          <span className="text-slate-500">•</span>
          <span className="text-emerald-400">Production-Grade Native Node.js Web Framework</span>
        </div>

        {/* Clean, Impactful Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-4xl mx-auto leading-[1.12]">
          The Native, High-Performance{" "}
          <span className="text-emerald-400">
            Node.js Web Framework
          </span>
        </h1>

        {/* Persuasive, Focused Subheadline */}
        <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
          Sub-microsecond radix-tree routing, zero-decorator constructor dependency injection, pure ESM NodeNext architecture, and defense-in-depth security built right in.
        </p>

        {/* Call to Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link
            to="/docs/getting-started"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-md shadow-emerald-500/15 transition-all hover:-translate-y-0.5"
          >
            <span>Get Started</span>
            <ChevronRightIcon className="w-4 h-4" />
          </Link>

          <Link
            to="/docs/overview"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-slate-200 hover:text-white font-semibold text-sm transition-all hover:-translate-y-0.5"
          >
            <BookOpenIcon className="w-4 h-4 text-slate-400" />
            <span>Read Documentation</span>
          </Link>

          <a
            href="https://github.com/rovixjs/rovix"
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-slate-300 hover:text-white font-semibold text-sm transition-all hover:-translate-y-0.5"
          >
            <GitHubIcon className="w-4 h-4 text-slate-400" />
            <span>Star on GitHub</span>
          </a>
        </div>

        {/* Installation Command Bar with Package Manager Selector */}
        <div className="mt-8 max-w-md mx-auto">
          <div className="flex items-center justify-center gap-1 mb-2 text-xs font-mono">
            <button
              type="button"
              onClick={() => setSelectedPm("npx")}
              className={`px-2.5 py-1 rounded transition-colors ${
                selectedPm === "npx"
                  ? "bg-emerald-500/15 text-emerald-300 font-semibold border border-emerald-500/30"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              npx
            </button>
            <button
              type="button"
              onClick={() => setSelectedPm("pnpm")}
              className={`px-2.5 py-1 rounded transition-colors ${
                selectedPm === "pnpm"
                  ? "bg-emerald-500/15 text-emerald-300 font-semibold border border-emerald-500/30"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              pnpm
            </button>
            <button
              type="button"
              onClick={() => setSelectedPm("npm")}
              className={`px-2.5 py-1 rounded transition-colors ${
                selectedPm === "npm"
                  ? "bg-emerald-500/15 text-emerald-300 font-semibold border border-emerald-500/30"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              npm
            </button>
          </div>

          <div className="inline-flex w-full items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#070A11] border border-slate-800 font-mono text-xs sm:text-sm text-slate-200 shadow-lg">
            <div className="flex items-center gap-2 truncate">
              <span className="text-emerald-400 select-none font-bold">$</span>
              <span className="truncate">{currentCommand}</span>
            </div>
            <CopyButton text={currentCommand} />
          </div>
        </div>

        {/* Verified Performance Proof Points */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
          {data.stats.map((s) => (
            <div
              key={s.label}
              className="p-4 rounded-xl bg-[#0B0F19] border border-slate-800 text-left transition-all hover:border-slate-700"
            >
              <div className="text-2xl sm:text-3xl font-bold text-white font-mono tracking-tight">
                {s.value}
              </div>
              <div className="text-xs font-semibold text-slate-200 mt-1">{s.label}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">{s.detail}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Section: CLI Installation & Project Generation Showcase */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-slate-900">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Scaffold in Seconds
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Watch the official CLI generator initialize, configure, and assemble a complete RovixJS application.
          </p>
        </div>
        <CliAnimation />
      </section>

      {/* Section: Core Framework Capabilities (Feature Matrix) */}
      <section id="features" className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-slate-900">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Engineered for Extreme Performance &amp; Safety
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Every layer of RovixJS is crafted to eliminate overhead while providing strict compile-time guarantees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.features.map((feat) => (
            <div
              key={feat.id}
              className="p-6 rounded-2xl bg-[#0B0F19] border border-slate-800 hover:border-emerald-500/40 transition-all hover:-translate-y-0.5 group shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#070A12] border border-slate-800 flex items-center justify-center group-hover:scale-105 transition-transform">
                    {getFeatureIcon(feat.icon)}
                  </div>
                  {feat.metrics && (
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                      {feat.metrics}
                    </span>
                  )}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                  {feat.title}
                </h3>
                <p className="text-xs text-emerald-400/90 font-medium mt-1 mb-2">
                  {feat.tagline}
                </p>
                <p className="text-xs sm:text-[13px] text-slate-400 leading-relaxed font-normal">
                  {feat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section: Request Lifecycle & Architecture */}
      <section id="architecture" className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-slate-900">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Request Lifecycle &amp; Architecture
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            From raw TCP socket connection to hardened RFC 9110 response with per-request CSP noncing.
          </p>
        </div>
        <ArchitectureDiagram />
      </section>

      {/* Section: Familiar, Elegant Code Examples */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-slate-900">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Familiar, Elegant, Type-Safe Code
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            See how clean and declarative application architecture is in RovixJS.
          </p>
        </div>

        {/* Code Example Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-4">
          {data.codeExamples.map((ex, idx) => (
            <button
              key={ex.id}
              type="button"
              onClick={() => setActiveTab(idx)}
              className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeTab === idx
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                  : "bg-slate-900/60 text-slate-400 hover:text-white border border-slate-800"
              }`}
            >
              {ex.title}
            </button>
          ))}
        </div>

        {/* Code Block Container */}
        <div className="max-w-4xl mx-auto">
          <div className="mb-2 text-xs text-slate-400">
            {data.codeExamples[activeTab]?.description}
          </div>
          <CodeBlock
            code={data.codeExamples[activeTab]?.code || ""}
            language={data.codeExamples[activeTab]?.language}
            filename={data.codeExamples[activeTab]?.filename}
          />
        </div>
      </section>

      {/* Section: 3-Step Quick Start */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-slate-900">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Get Running in Three Steps
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            From zero to fully-configured, production-ready backend in under two minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-[#0B0F19] border border-slate-800 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono font-bold text-emerald-400 mb-2">STEP 01</div>
              <h3 className="text-base font-bold text-white mb-1.5">Scaffold Project</h3>
              <p className="text-xs text-slate-400 mb-3 leading-relaxed">
                Run the official project initializer to configure your database, ORM, and runtime preferences.
              </p>
            </div>
            <div className="p-2.5 rounded-lg bg-[#070A11] border border-slate-800 font-mono text-xs text-emerald-300">
              npx rovix my-app
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#0B0F19] border border-slate-800 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono font-bold text-cyan-400 mb-2">STEP 02</div>
              <h3 className="text-base font-bold text-white mb-1.5">Generate Features</h3>
              <p className="text-xs text-slate-400 mb-3 leading-relaxed">
                Use developer tooling to scaffold type-safe controllers, services, repositories, and guards.
              </p>
            </div>
            <div className="p-2.5 rounded-lg bg-[#070A11] border border-slate-800 font-mono text-xs text-cyan-300">
              pnpm exec rovix g feature users
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#0B0F19] border border-slate-800 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono font-bold text-indigo-400 mb-2">STEP 03</div>
              <h3 className="text-base font-bold text-white mb-1.5">Boot &amp; Verify</h3>
              <p className="text-xs text-slate-400 mb-3 leading-relaxed">
                Run migrations and start your server with instant reload and sub-microsecond routing.
              </p>
            </div>
            <div className="p-2.5 rounded-lg bg-[#070A11] border border-slate-800 font-mono text-xs text-indigo-300">
              pnpm run dev
            </div>
          </div>
        </div>
      </section>

      {/* Section: Documentation CTA Banner */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="p-8 sm:p-12 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-[#0B0F19] to-cyan-950/40 border border-emerald-500/30 text-center relative overflow-hidden shadow-2xl">
          <div className="max-w-2xl mx-auto space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Ready to Build with RovixJS?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Explore the 13 foundational documentation chapters covering constructor DI, radix routing, security hardening, database adapters, and deployment.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/docs/getting-started"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition-all"
              >
                Start with Getting Started
              </Link>
              <Link
                to="/docs/overview"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-sm font-semibold transition-all"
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
