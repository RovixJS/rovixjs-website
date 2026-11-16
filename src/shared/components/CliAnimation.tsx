import React, { useState, useEffect } from "react";
import { TerminalIcon, PlayIcon, PauseIcon, RotateCcwIcon, CheckIcon, BoxIcon } from "./Icons.js";

const STEPS = [
  { id: 1, title: "1. Command", label: "Prompt" },
  { id: 2, title: "2. Initialize", label: "Init" },
  { id: 3, title: "3. Configure", label: "Config" },
  { id: 4, title: "4. Features", label: "Features" },
  { id: 5, title: "5. Assemble", label: "Container" },
  { id: 6, title: "6. Project Ready", label: "Structure" },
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

  // Typing effect on Step 1
  useEffect(() => {
    if (currentStep === 1 && isPlaying && !prefersReducedMotion) {
      if (typedChars < commandText.length) {
        const timer = setTimeout(() => {
          setTypedChars((prev) => prev + 1);
        }, 75);
        return () => clearTimeout(timer);
      } else {
        const timer = setTimeout(() => {
          setCurrentStep(2);
        }, 800);
        return () => clearTimeout(timer);
      }
    }
  }, [currentStep, typedChars, isPlaying, prefersReducedMotion]);

  // Automated step progression (Steps 2 - 5)
  useEffect(() => {
    if (!isPlaying || prefersReducedMotion || currentStep === 1) return;

    if (currentStep < 6) {
      const delay = currentStep === 4 ? 2400 : currentStep === 5 ? 2600 : 2000;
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
    <div className="w-full max-w-4xl mx-auto my-8 rounded-2xl border border-slate-800 bg-[#070B14] shadow-2xl overflow-hidden">
      {/* Terminal Title Bar */}
      <div className="flex flex-wrap items-center justify-between px-4 py-3 bg-[#0D1322] border-b border-slate-800 gap-2">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5 mr-2">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <TerminalIcon className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-mono text-slate-300 font-medium">
            rovix-cli — interactive project generator
          </span>
        </div>

        {/* Step Navigation & Controls */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center bg-slate-900/90 rounded-lg p-0.5 border border-slate-800 text-xs font-mono">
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

      {/* Terminal Viewport */}
      <div className="p-6 font-mono text-xs sm:text-sm min-h-[360px] bg-[#070B14] text-slate-200 overflow-x-auto flex flex-col justify-between">
        <div className="space-y-4">
          {/* Step 1: Command */}
          <div className="flex items-center gap-2">
            <span className="text-emerald-400 font-bold">~</span>
            <span className="text-cyan-400 font-bold">$</span>
            <span className="text-white font-semibold">
              {currentStep === 1
                ? commandText.slice(0, typedChars)
                : commandText}
            </span>
            {currentStep === 1 && (
              <span className="w-2 h-4 bg-emerald-400 animate-pulse inline-block" />
            )}
          </div>

          {/* Step 2: Initialization */}
          {currentStep >= 2 && (
            <div className="space-y-2 text-slate-300 animate-fadeIn">
              <div className="text-emerald-400 font-semibold">
                ▲ RovixJS CLI v1.0.0
              </div>
              <div className="text-slate-400 text-xs">
                Creating high-performance application in <span className="text-white">./my-app</span>
              </div>
              <div className="border-l-2 border-emerald-500/40 pl-3 py-1 space-y-1 text-slate-300 text-xs">
                <div>✔ Target directory resolved</div>
                <div>✔ Node.js runtime compatibility check passed (Node 24+ detected)</div>
                <div>✔ ESM native resolution verified</div>
              </div>
            </div>
          )}

          {/* Step 3: Interactive Configuration Choices */}
          {currentStep >= 3 && (
            <div className="space-y-2 animate-fadeIn pt-2 border-t border-slate-800/80">
              <div className="text-cyan-400 font-semibold text-xs">? Configuration Choices:</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="p-2 rounded bg-slate-900/80 border border-emerald-500/30 flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                  <div>
                    <span className="text-white font-medium">Language: </span>
                    <span className="text-emerald-300">TypeScript (Strict Mode)</span>
                  </div>
                </div>
                <div className="p-2 rounded bg-slate-900/80 border border-emerald-500/30 flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                  <div>
                    <span className="text-white font-medium">Architecture: </span>
                    <span className="text-emerald-300">Modular Hexagonal</span>
                  </div>
                </div>
                <div className="p-2 rounded bg-slate-900/80 border border-emerald-500/30 flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                  <div>
                    <span className="text-white font-medium">HTTP Engine: </span>
                    <span className="text-emerald-300">Native RovixJS Radix Engine</span>
                  </div>
                </div>
                <div className="p-2 rounded bg-slate-900/80 border border-emerald-500/30 flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                  <div>
                    <span className="text-white font-medium">DI Container: </span>
                    <span className="text-emerald-300">Constructor Injection (No Decorators)</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Feature Selection */}
          {currentStep >= 4 && (
            <div className="space-y-2 animate-fadeIn pt-2 border-t border-slate-800/80">
              <div className="text-cyan-400 font-semibold text-xs">? Selected Feature Modules:</div>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-700/50 text-emerald-300 flex items-center gap-1.5">
                  <CheckIcon className="w-3.5 h-3.5" /> Security Suite (CSP + Rate Limiting)
                </span>
                <span className="px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-700/50 text-emerald-300 flex items-center gap-1.5">
                  <CheckIcon className="w-3.5 h-3.5" /> Drizzle ORM Adapter
                </span>
                <span className="px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-700/50 text-emerald-300 flex items-center gap-1.5">
                  <CheckIcon className="w-3.5 h-3.5" /> React 19 SSR & SEO Toolkit
                </span>
                <span className="px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-700/50 text-emerald-300 flex items-center gap-1.5">
                  <CheckIcon className="w-3.5 h-3.5" /> Standard Schema Validation
                </span>
              </div>
            </div>
          )}

          {/* Step 5: Project Container & Emerging Packages */}
          {currentStep >= 5 && (
            <div className="space-y-3 animate-fadeIn pt-2 border-t border-slate-800/80">
              <div className="flex items-center gap-2 text-amber-300 text-xs font-semibold">
                <BoxIcon className="w-4 h-4 text-amber-400 animate-bounce" />
                <span>Assembling Project Package Container:</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                <div className="text-xs text-slate-400 mb-2">Unpacking framework modules into container:</div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                  <div className="p-2 rounded bg-slate-950 border border-slate-800/80 text-emerald-300 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span>@rovixjs/core</span>
                  </div>
                  <div className="p-2 rounded bg-slate-950 border border-slate-800/80 text-emerald-300 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span>@rovixjs/http</span>
                  </div>
                  <div className="p-2 rounded bg-slate-950 border border-slate-800/80 text-emerald-300 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span>@rovixjs/router</span>
                  </div>
                  <div className="p-2 rounded bg-slate-950 border border-slate-800/80 text-cyan-300 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400" />
                    <span>@rovixjs/security</span>
                  </div>
                  <div className="p-2 rounded bg-slate-950 border border-slate-800/80 text-cyan-300 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400" />
                    <span>@rovixjs/node</span>
                  </div>
                  <div className="p-2 rounded bg-slate-950 border border-slate-800/80 text-indigo-300 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-indigo-400" />
                    <span>@rovixjs/db-drizzle</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 6: Generated Project Structure */}
          {currentStep >= 6 && (
            <div className="space-y-3 animate-fadeIn pt-2 border-t border-slate-800/80">
              <div className="text-emerald-400 font-bold text-xs">
                ✔ Scaffold complete! Generated project tree:
              </div>
              <pre className="text-xs text-slate-300 bg-slate-950/80 p-3 rounded-lg border border-slate-800/80 leading-relaxed overflow-x-auto">
{`my-app/
├── src/
│   ├── config/env.ts          # Validated ConfigurationSnapshot
│   ├── features/              # Feature modules & DI services
│   ├── server/
│   │   ├── routes.ts          # Radix tree routes
│   │   └── server.ts          # createNodeHttpServer entry
│   └── index.ts               # Application bootstrap
├── package.json               # 100% ESM NodeNext
└── tsconfig.json              # Strict TypeScript`}
              </pre>
              <div className="p-3 bg-emerald-950/40 border border-emerald-800/60 rounded-lg text-xs space-y-1">
                <div className="text-emerald-300 font-semibold">Next steps to run your application:</div>
                <div className="text-slate-200">
                  <span className="text-cyan-400">$</span> cd my-app
                </div>
                <div className="text-slate-200">
                  <span className="text-cyan-400">$</span> pnpm dev
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer info bar */}
        <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-500">
          <span>Interactive Website Demonstration</span>
          <span>Press 1–6 to jump to any stage</span>
        </div>
      </div>
    </div>
  );
}
