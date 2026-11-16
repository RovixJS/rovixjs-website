import React, { useState, useEffect } from "react";
import {
  TerminalIcon,
  PlayIcon,
  PauseIcon,
  RotateCcwIcon,
  CheckIcon,
  BoxIcon,
  LayersIcon,
  ShieldIcon,
  DatabaseIcon,
  ZapIcon,
  CpuIcon,
  GitBranchIcon,
  NetworkIcon,
} from "./Icons.js";

const STEPS = [
  { id: 1, title: "1. Prompt", label: "Command" },
  { id: 2, title: "2. Init", label: "Initialize" },
  { id: 3, title: "3. Config", label: "Interactive Setup" },
  { id: 4, title: "4. Container", label: "Package Box" },
  { id: 5, title: "5. Packages", label: "Emergence" },
  { id: 6, title: "6. Ready", label: "Scaffolded" },
];

const EMERGING_PACKAGES = [
  {
    name: "@rovixjs/core",
    version: "v0.0.0",
    role: "Application Lifecycle & Container DI",
    accent: "border-emerald-500/40 text-emerald-300 bg-emerald-950/40",
    icon: <CpuIcon className="w-4 h-4 text-emerald-400 shrink-0" />,
    delay: "0ms",
  },
  {
    name: "@rovixjs/http",
    version: "v0.0.0",
    role: "RFC 9110 HTTP Engine & Error Hierarchy",
    accent: "border-teal-500/40 text-teal-300 bg-teal-950/40",
    icon: <NetworkIcon className="w-4 h-4 text-teal-400 shrink-0" />,
    delay: "150ms",
  },
  {
    name: "@rovixjs/router",
    version: "v0.0.0",
    role: "Dual Radix-Tree Microsecond Router",
    accent: "border-cyan-500/40 text-cyan-300 bg-cyan-950/40",
    icon: <GitBranchIcon className="w-4 h-4 text-cyan-400 shrink-0" />,
    delay: "300ms",
  },
  {
    name: "@rovixjs/security",
    version: "v0.0.0",
    role: "Per-Request CSP Nonces & Rate Limiting",
    accent: "border-sky-500/40 text-sky-300 bg-sky-950/40",
    icon: <ShieldIcon className="w-4 h-4 text-sky-400 shrink-0" />,
    delay: "450ms",
  },
  {
    name: "@rovixjs/database",
    version: "v0.0.0",
    role: "Database Registry & Connection Probes",
    accent: "border-indigo-500/40 text-indigo-300 bg-indigo-950/40",
    icon: <DatabaseIcon className="w-4 h-4 text-indigo-400 shrink-0" />,
    delay: "600ms",
  },
  {
    name: "@rovixjs/db-drizzle",
    version: "v0.0.0",
    role: "Type-Safe Drizzle ORM PostgreSQL Adapter",
    accent: "border-amber-500/40 text-amber-300 bg-amber-950/40",
    icon: <ZapIcon className="w-4 h-4 text-amber-400 shrink-0" />,
    delay: "750ms",
  },
];

export function CliAnimation() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [typedChars, setTypedChars] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const commandText = "npx rovix my-app";

  useEffect(() => {
    if (typeof window !== "undefined") {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      setPrefersReducedMotion(mediaQuery.matches);
      if (mediaQuery.matches) {
        setIsPlaying(false);
        setCurrentStep(6);
      }
    }
  }, []);

  // Step 1: Character-by-character typing effect
  useEffect(() => {
    if (currentStep === 1 && isPlaying && !prefersReducedMotion) {
      if (typedChars < commandText.length) {
        const timer = setTimeout(() => {
          setTypedChars((prev) => prev + 1);
        }, 65);
        return () => clearTimeout(timer);
      } else {
        const timer = setTimeout(() => {
          setCurrentStep(2);
        }, 900);
        return () => clearTimeout(timer);
      }
    }
  }, [currentStep, typedChars, isPlaying, prefersReducedMotion]);

  // Automated progression across steps 2 through 6
  useEffect(() => {
    if (!isPlaying || prefersReducedMotion || currentStep === 1) return;

    if (currentStep < 6) {
      const durations: Record<number, number> = {
        2: 2200,
        3: 2800,
        4: 2600,
        5: 3200,
      };
      const delay = durations[currentStep] || 2500;
      const timer = setTimeout(() => {
        setCurrentStep((prev) => prev + 1);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [currentStep, isPlaying, prefersReducedMotion]);

  const handleReplay = () => {
    setTypedChars(0);
    setCurrentStep(1);
    setIsPlaying(true);
  };

  const handleStepSelect = (step: number) => {
    setCurrentStep(step);
    if (step === 1) {
      setTypedChars(commandText.length);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-8 rounded-2xl border border-slate-800 bg-[#090D16] shadow-2xl overflow-hidden">
      {/* Terminal Header Bar */}
      <div className="flex flex-wrap items-center justify-between px-4 py-3 bg-[#0D121F] border-b border-slate-800/80 gap-2">
        <div className="flex items-center gap-2.5">
          <div className="flex gap-1.5 mr-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-500/70 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500/70 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/70 inline-block" />
          </div>
          <TerminalIcon className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-mono text-slate-300 font-medium">
            rovix — official project generator &amp; scaffolding
          </span>
        </div>

        {/* Step Navigation Tabs & Controls */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center bg-[#070A11] rounded-lg p-0.5 border border-slate-800 text-xs font-mono">
            {STEPS.map((step) => (
              <button
                key={step.id}
                type="button"
                onClick={() => handleStepSelect(step.id)}
                className={`px-2 py-1 rounded transition-colors ${
                  currentStep === step.id
                    ? "bg-emerald-500/20 text-emerald-300 font-semibold"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {step.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              title={isPlaying ? "Pause animation" : "Play animation"}
              className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            >
              {isPlaying ? <PauseIcon className="w-3.5 h-3.5" /> : <PlayIcon className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={handleReplay}
              title="Replay from start"
              className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            >
              <RotateCcwIcon className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Terminal Viewport Body */}
      <div className="p-6 font-mono text-xs sm:text-sm min-h-[440px] bg-[#070A11] text-slate-200 overflow-x-auto flex flex-col justify-between">
        <div className="space-y-4">
          {/* STEP 1: Command Introduction */}
          <div className="flex items-center gap-2">
            <span className="text-emerald-400 font-bold">developer@workspace</span>
            <span className="text-slate-500">:</span>
            <span className="text-cyan-400 font-bold">~</span>
            <span className="text-slate-400 font-bold">$</span>
            <span className="text-white font-semibold">
              {currentStep === 1
                ? commandText.slice(0, typedChars)
                : commandText}
            </span>
            {currentStep === 1 && (
              <span className="w-2 h-4 bg-emerald-400 animate-pulse inline-block" />
            )}
          </div>

          {/* STEP 2: Realistic CLI Initialization Process */}
          {currentStep >= 2 && (
            <div className="space-y-2 animate-fadeIn">
              <div className="flex items-center gap-2">
                <span className="font-bold text-emerald-400">▲ RovixJS</span>
                <span className="text-slate-400">— Official Project Initializer (create-rovixjs v1.0.0)</span>
              </div>
              <div className="border-l-2 border-emerald-500/50 pl-3 py-1 space-y-1 text-xs text-slate-300">
                <div className="text-slate-400">Target destination: <span className="text-white font-semibold">./my-app</span></div>
                <div className="flex items-center gap-1.5 text-emerald-300">
                  <CheckIcon className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Validated Node.js runtime environment (v24.20.0 LTS detected)</span>
                </div>
                <div className="flex items-center gap-1.5 text-emerald-300">
                  <CheckIcon className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Native ECMAScript Module (ESM NodeNext) resolution confirmed</span>
                </div>
                <div className="flex items-center gap-1.5 text-emerald-300">
                  <CheckIcon className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Transactional filesystem staging session prepared</span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Interactive Project Configuration */}
          {currentStep >= 3 && (
            <div className="space-y-2.5 animate-fadeIn pt-2 border-t border-slate-800/80">
              <div className="text-cyan-400 font-semibold text-xs flex items-center gap-1.5">
                <span>?</span>
                <span>Interactive Configuration Wizard:</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-lg bg-[#0C111C] border border-slate-800 flex items-start gap-2">
                  <CheckIcon className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-slate-400 font-medium">Starter Template:</div>
                    <div className="text-white font-semibold">Database Starter <span className="text-slate-500 font-normal">(With ORM/ODM)</span></div>
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-[#0C111C] border border-slate-800 flex items-start gap-2">
                  <CheckIcon className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-slate-400 font-medium">Database Integration:</div>
                    <div className="text-white font-semibold">Drizzle ORM <span className="text-emerald-400 font-normal">(PostgreSQL)</span></div>
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-[#0C111C] border border-slate-800 flex items-start gap-2">
                  <CheckIcon className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-slate-400 font-medium">Package Manager:</div>
                    <div className="text-white font-semibold">pnpm <span className="text-slate-500 font-normal">(Auto-detected)</span></div>
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-[#0C111C] border border-slate-800 flex items-start gap-2">
                  <CheckIcon className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-slate-400 font-medium">Tooling &amp; Git:</div>
                    <div className="text-white font-semibold">Install Dependencies: Yes | Git Init: Yes</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Project Generation Container Box */}
          {currentStep >= 4 && (
            <div className="space-y-3 animate-fadeIn pt-2 border-t border-slate-800/80">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-amber-300 font-semibold">
                  <BoxIcon className="w-4 h-4 text-amber-400" />
                  <span>Assembling Project Package Container:</span>
                </div>
                <span className="text-slate-400 font-mono text-[11px]">
                  {currentStep === 4 ? "Opening Container Box..." : "6 Packages Verified & Ready"}
                </span>
              </div>

              {/* Isometric Package Container Box Visual */}
              <div className="relative rounded-xl border border-slate-800 bg-gradient-to-b from-[#0E1524] to-[#080C16] p-4 overflow-hidden shadow-inner">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  {/* Visual 3D-styled Package Box */}
                  <div className="relative flex items-center justify-center p-3">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500/20 via-slate-800 to-cyan-500/20 border-2 border-emerald-500/50 flex flex-col items-center justify-center shadow-xl relative animate-box-glow">
                      {/* Box Top Flap Indicator */}
                      <div className="absolute -top-2 w-12 h-3 rounded-t-md bg-emerald-500/40 border-t border-emerald-400/60" />
                      <BoxIcon className="w-9 h-9 text-emerald-300" />
                      <span className="text-[10px] font-mono font-bold text-emerald-400 mt-0.5">ROVIX</span>
                    </div>
                  </div>

                  {/* Container Status & Staging Pipeline Details */}
                  <div className="flex-1 space-y-1.5 text-xs">
                    <div className="text-white font-semibold flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>RovixJS Verified Registry Container</span>
                    </div>
                    <p className="text-slate-400 leading-relaxed text-[12px]">
                      Packaging high-throughput runtime modules, schema contracts, and constructor DI providers into isolated application workspace.
                    </p>
                    <div className="flex items-center gap-2 pt-1 text-[11px] text-emerald-400 font-mono">
                      <span>✔ Sibling staging directory created</span>
                      <span>•</span>
                      <span>✔ 100% Tree-shakable ESM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: Package Emergence Animation */}
          {currentStep >= 5 && (
            <div className="space-y-3 animate-fadeIn pt-2 border-t border-slate-800/80">
              <div className="flex items-center justify-between text-xs">
                <div className="text-emerald-400 font-semibold flex items-center gap-1.5">
                  <LayersIcon className="w-4 h-4 text-emerald-400" />
                  <span>Selected RovixJS Packages Emerging from Container:</span>
                </div>
                <span className="text-slate-400 text-[11px]">Transactional Injection</span>
              </div>

              {/* Emerging Package Cards with Staggered Entrance */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {EMERGING_PACKAGES.map((pkg, idx) => (
                  <div
                    key={pkg.name}
                    style={{ animationDelay: pkg.delay }}
                    className={`p-2.5 rounded-xl border ${pkg.accent} animate-box-emerge transition-all hover:scale-[1.02] shadow-sm flex flex-col justify-between`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-1.5">
                        {pkg.icon}
                        <span className="font-bold text-white text-xs">{pkg.name}</span>
                      </div>
                      <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-900/80 border border-slate-700/60">
                        {pkg.version}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-tight">
                      {pkg.role}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 6: Generated Project Structure & Successful Completion */}
          {currentStep >= 6 && (
            <div className="space-y-3.5 animate-fadeIn pt-2 border-t border-slate-800/80">
              <div className="flex items-center justify-between">
                <div className="text-emerald-400 font-bold text-xs sm:text-sm flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-emerald-400" />
                  <span>Project created successfully! (14 files created in ./my-app)</span>
                </div>
                <span className="text-xs font-mono text-slate-400">NodeNext / ESM</span>
              </div>

              {/* Verified Generated Project Structure */}
              <pre className="text-xs text-slate-300 bg-[#06080E] p-3.5 rounded-xl border border-slate-800 leading-relaxed overflow-x-auto font-mono">
{`my-app/
├── src/
│   ├── server.ts              # HTTP server entry and lifecycle management
│   ├── app.ts                 # Application factory, container DI, feature registration
│   ├── config.ts              # Type-safe configuration and environment snapshot
│   └── features/              # Feature modules (health, users, business domains)
│       ├── health/            # Liveness and readiness health probes
│       └── users/             # Domain service, repository, and routes
├── drizzle.config.ts          # Drizzle schema config
├── package.json               # Pure ESM NodeNext
├── tsconfig.json              # Strict TypeScript
└── vitest.config.ts           # Vitest test runner configuration`}
              </pre>

              {/* Actionable Next Steps */}
              <div className="p-3.5 bg-emerald-950/30 border border-emerald-800/50 rounded-xl text-xs space-y-1.5">
                <div className="text-emerald-300 font-semibold">Next steps to run your application:</div>
                <div className="flex items-center gap-2 text-slate-200 font-mono">
                  <span className="text-cyan-400 select-none">$</span>
                  <span>cd my-app</span>
                </div>
                <div className="flex items-center gap-2 text-slate-200 font-mono">
                  <span className="text-cyan-400 select-none">$</span>
                  <span>pnpm run db:generate &amp;&amp; pnpm run db:migrate</span>
                </div>
                <div className="flex items-center gap-2 text-slate-200 font-mono">
                  <span className="text-cyan-400 select-none">$</span>
                  <span>pnpm run dev</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigation Bar */}
        <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-500">
          <span>Interactive RovixJS Scaffolding Process</span>
          <span>Click any step tab above or use controls to replay</span>
        </div>
      </div>
    </div>
  );
}
