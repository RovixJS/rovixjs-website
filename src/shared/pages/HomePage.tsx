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
} from "../components/Icons.js";

export function HomePage() {
  const data = useLoaderData() as HomeLoaderData;
  const [activeTab, setActiveTab] = useState(0);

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

  return (
    <div className="relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[-150px] left-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[140px]" />
        <div className="absolute top-[-100px] right-1/4 w-[450px] h-[450px] bg-cyan-500/10 rounded-full blur-[140px]" />
      </div>

      {/* Hero Section */}
      <section className="pt-20 pb-16 sm:pt-28 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-emerald-500/30 text-xs font-mono text-emerald-300 mb-8 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>RovixJS v1.0.0 — Native Node.js High-Performance Framework</span>
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.1]">
          The Native, High-Performance{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
            Node.js Web Framework
          </span>
        </h1>

        <p className="mt-6 text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
          Sub-microsecond radix-tree routing, zero-decorator constructor dependency injection, pure ESM NodeNext architecture, and defense-in-depth security built right in.
        </p>

        {/* Action Buttons & CLI Snippet */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/docs/getting-started"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02]"
          >
            <span>Get Started</span>
            <ChevronRightIcon className="w-4 h-4" />
          </Link>

          <Link
            to="/docs/overview"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-slate-200 hover:text-white font-semibold text-sm transition-all"
          >
            <BookOpenIcon className="w-4 h-4 text-slate-400" />
            <span>Read Documentation</span>
          </Link>

          <a
            href="https://github.com/rovixjs/rovix"
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-slate-200 hover:text-white font-semibold text-sm transition-all"
          >
            <GitHubIcon className="w-4 h-4 text-slate-400" />
            <span>Star on GitHub</span>
          </a>
        </div>

        {/* Installation Command Bar */}
        <div className="mt-8 inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-slate-950/90 border border-slate-800 font-mono text-xs sm:text-sm text-slate-300 shadow-xl">
          <span className="text-emerald-400 select-none">$</span>
          <span>{data.installCommand}</span>
          <CopyButton text={data.installCommand} />
        </div>

        {/* Verified Performance Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {data.stats.map((s) => (
            <div
              key={s.label}
              className="p-4 rounded-xl bg-slate-900/50 border border-slate-800/80 backdrop-blur-sm"
            >
              <div className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 font-mono">
                {s.value}
              </div>
              <div className="text-xs font-semibold text-white mt-1">{s.label}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">{s.detail}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CLI Installation Animation Demonstration */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Scaffold in Seconds
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Watch the official CLI generator initialize, configure, and assemble a complete RovixJS application.
          </p>
        </div>
        <CliAnimation />
      </section>

      {/* Key Framework Features */}
      <section id="features" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-900">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Engineered for Extreme Performance & Safety
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Every layer of RovixJS is crafted to eliminate overhead while providing strict compile-time guarantees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.features.map((feat) => (
            <div
              key={feat.id}
              className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 hover:border-emerald-500/40 transition-all hover:-translate-y-1 group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-center justify-center group-hover:scale-110 transition-transform">
                  {getFeatureIcon(feat.icon)}
                </div>
                {feat.metrics && (
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                    {feat.metrics}
                  </span>
                )}
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                {feat.title}
              </h3>
              <p className="text-xs text-emerald-400/90 font-medium mt-1 mb-2">
                {feat.tagline}
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                {feat.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture & Workflow Section */}
      <section id="architecture" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-900">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Request Lifecycle & Architecture
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            From raw TCP socket connection to hardened RFC 9110 response with per-request CSP noncing.
          </p>
        </div>
        <ArchitectureDiagram />
      </section>

      {/* Interactive Code Examples */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-900">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Familiar, Elegant, Type-Safe Code
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            See how clean and declarative application architecture is in RovixJS.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {data.codeExamples.map((ex, idx) => (
            <button
              key={ex.id}
              type="button"
              onClick={() => setActiveTab(idx)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                activeTab === idx
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm"
                  : "bg-slate-900/60 text-slate-400 hover:text-white border border-slate-800"
              }`}
            >
              {ex.title}
            </button>
          ))}
        </div>

        {/* Active Code Block */}
        <div className="max-w-4xl mx-auto">
          <div className="mb-2 text-xs text-slate-400 italic">
            {data.codeExamples[activeTab]?.description}
          </div>
          <CodeBlock
            code={data.codeExamples[activeTab]?.code || ""}
            language={data.codeExamples[activeTab]?.language}
            filename={data.codeExamples[activeTab]?.filename}
          />
        </div>
      </section>

      {/* Documentation Call to Action Banner */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-emerald-950/60 via-slate-900 to-cyan-950/60 border border-emerald-500/30 text-center relative overflow-hidden shadow-2xl">
          <div className="max-w-2xl mx-auto space-y-4">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              Ready to Build with RovixJS?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Explore the 13 foundational documentation chapters covering constructor DI, radix routing, security hardening, database adapters, and deployment.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/docs/getting-started"
                className="w-full sm:w-auto px-7 py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold text-sm transition-all"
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
