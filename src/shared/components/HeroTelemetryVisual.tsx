import React, { useState, useEffect } from "react";
import {
  ZapIcon,
  ShieldIcon,
  LayersIcon,
  TerminalIcon,
  NetworkIcon,
  CheckIcon,
} from "./Icons.js";

type TelemetryTab = "lifecycle" | "radix" | "metrics";

interface LifecycleStage {
  id: string;
  name: string;
  phase: string;
  duration: string;
  detail: string;
  icon: React.ComponentType<{ className?: string }>;
  tag: string;
}

const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    id: "socket",
    name: "Native TCP Ingest",
    phase: "Node.js Socket Adapter",
    duration: "0.2 µs",
    detail: "Direct TCP stream with client AbortSignal listener",
    icon: NetworkIcon,
    tag: "RFC 9110",
  },
  {
    id: "security",
    name: "Security Armor",
    phase: "Defense-in-Depth Layer",
    duration: "0.4 µs",
    detail: "Dynamic CSP noncing & sliding-window rate limit",
    icon: ShieldIcon,
    tag: "OWASP",
  },
  {
    id: "router",
    name: "Dual Radix Dispatch",
    phase: "Sub-Microsecond Routing",
    duration: "1.4 µs",
    detail: "O(1) hash map or parametric wildcard trie walk",
    icon: ZapIcon,
    tag: "Zero-RegEx",
  },
  {
    id: "di",
    name: "Constructor DI",
    phase: "Type-Safe Container",
    duration: "0.0 µs",
    detail: "Token<T> resolution without reflection metadata",
    icon: LayersIcon,
    tag: "Compile-Time",
  },
  {
    id: "response",
    name: "Hardened Egress",
    phase: "Zero-Body Optimization",
    duration: "0.1 µs",
    detail: "Strict headers, instant socket cleanup on client abort",
    icon: TerminalIcon,
    tag: "HTTP/1.1 & 2",
  },
];

const SIMULATED_REQUEST_STREAM = [
  { method: "GET", path: "/api/health", status: 200, time: "0.9 µs", type: "static" },
  { method: "GET", path: "/api/users/:id", status: 200, time: "2.1 µs", type: "radix" },
  { method: "POST", path: "/api/auth/token", status: 201, time: "3.4 µs", type: "secure" },
  { method: "GET", path: "/api/orders/latest", status: 200, time: "1.8 µs", type: "static" },
];

export function HeroTelemetryVisual() {
  const [activeTab, setActiveTab] = useState<TelemetryTab>("lifecycle");
  const [activeStageIndex, setActiveStageIndex] = useState(2);
  const [streamIndex, setStreamIndex] = useState(0);

  // Subtle animated cycling of lifecycle active stage
  useEffect(() => {
    const stageInterval = setInterval(() => {
      setActiveStageIndex((prev) => (prev + 1) % LIFECYCLE_STAGES.length);
    }, 2800);
    return () => clearInterval(stageInterval);
  }, []);

  // Subtle request stream cycling
  useEffect(() => {
    const streamInterval = setInterval(() => {
      setStreamIndex((prev) => (prev + 1) % SIMULATED_REQUEST_STREAM.length);
    }, 3200);
    return () => clearInterval(streamInterval);
  }, []);

  const currentStreamItem = SIMULATED_REQUEST_STREAM[streamIndex];

  return (
    <div className="w-full rounded-3xl bg-white dark:bg-[#0C0F14] border border-slate-200/90 dark:border-[#222933] shadow-xl overflow-hidden transition-all duration-200">
      {/* Telemetry Header Bar */}
      <div className="px-5 py-3.5 bg-slate-50 dark:bg-[#07090D] border-b border-slate-200/80 dark:border-[#1E2633] flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Window dots */}
          <div className="flex gap-2 shrink-0 select-none" aria-hidden="true">
            <span className="w-3 h-3 rounded-full bg-[#EF4444]/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#F59E0B]/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#10B981]/80 inline-block" />
          </div>
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#727D8C] truncate">
            ROVIX RUNTIME ENGINE
          </span>
        </div>

        {/* Explicit Simulated / Illustrative Telemetry Indicator */}
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
            SIMULATED TELEMETRY
          </span>
        </div>
      </div>

      {/* Interactive Mode Tabs */}
      <div className="px-4 pt-3 pb-2 bg-slate-50/50 dark:bg-[#090C10] border-b border-slate-200/70 dark:border-[#1E2633] flex items-center justify-between gap-2 overflow-x-auto">
        <div className="flex items-center gap-1.5 text-xs font-mono shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab("lifecycle")}
            className={`whitespace-nowrap px-2.5 py-1.5 rounded-lg transition-colors font-medium text-xs ${
              activeTab === "lifecycle"
                ? "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 font-semibold border border-blue-200 dark:border-blue-800"
                : "text-slate-600 dark:text-[#B0B8C4] hover:text-slate-900 dark:hover:text-[#EDEDEF] hover:bg-slate-100 dark:hover:bg-[#151B22]"
            }`}
          >
            Pipeline Flow
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("radix")}
            className={`whitespace-nowrap px-2.5 py-1.5 rounded-lg transition-colors font-medium text-xs ${
              activeTab === "radix"
                ? "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 font-semibold border border-blue-200 dark:border-blue-800"
                : "text-slate-600 dark:text-[#B0B8C4] hover:text-slate-900 dark:hover:text-[#EDEDEF] hover:bg-slate-100 dark:hover:bg-[#151B22]"
            }`}
          >
            Dual Radix
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("metrics")}
            className={`whitespace-nowrap px-2.5 py-1.5 rounded-lg transition-colors font-medium text-xs ${
              activeTab === "metrics"
                ? "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 font-semibold border border-blue-200 dark:border-blue-800"
                : "text-slate-600 dark:text-[#B0B8C4] hover:text-slate-900 dark:hover:text-[#EDEDEF] hover:bg-slate-100 dark:hover:bg-[#151B22]"
            }`}
          >
            Architecture
          </button>
        </div>

        {/* Quick simulated ping */}
        <span className="hidden sm:inline-block font-mono text-xs text-slate-500 dark:text-[#727D8C]">
          p50: <span className="text-blue-600 dark:text-blue-400 font-semibold">2.1 µs</span>
        </span>
      </div>

      {/* Main Visual Display Area */}
      <div className="p-5 sm:p-6 min-h-[340px] flex flex-col justify-between">
        {activeTab === "lifecycle" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-[#727D8C] mb-2">
              <span>REQUEST LIFECYCLE STAGES</span>
              <span>TOTAL ESTIMATED: ~2.1 µs</span>
            </div>

            {/* Stages Flow */}
            <div className="space-y-2">
              {LIFECYCLE_STAGES.map((stage, idx) => {
                const isActive = activeStageIndex === idx;
                const StageIcon = stage.icon;

                return (
                  <div
                    key={stage.id}
                    onClick={() => setActiveStageIndex(idx)}
                    className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isActive
                        ? "bg-blue-50/80 dark:bg-blue-950/30 border-blue-300 dark:border-blue-500/50 shadow-xs"
                        : "bg-slate-50/60 dark:bg-[#0E1218]/60 border-slate-200/70 dark:border-[#1E2633] hover:border-slate-300 dark:hover:border-[#303A48]"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
                          isActive
                            ? "bg-blue-600 text-white border-blue-500"
                            : "bg-white dark:bg-[#151B22] border-slate-200 dark:border-[#2A3442] text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        <StageIcon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-sm font-bold truncate ${
                              isActive
                                ? "text-blue-700 dark:text-blue-400"
                                : "text-slate-800 dark:text-[#EDEDEF]"
                            }`}
                          >
                            {stage.name}
                          </span>
                          <span className="text-2xs font-mono px-1.5 py-0.5 rounded bg-slate-200/70 dark:bg-[#1E2633] text-slate-600 dark:text-slate-400">
                            {stage.tag}
                          </span>
                        </div>
                        <div className="text-xs text-slate-500 dark:text-[#B0B8C4] truncate">
                          {stage.detail}
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="font-mono text-xs font-bold text-slate-700 dark:text-slate-300 block">
                        {stage.duration}
                      </span>
                      {isActive && (
                        <span className="text-2xs font-mono text-emerald-600 dark:text-emerald-400 block">
                          ACTIVE
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === "radix" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-[#727D8C] mb-1">
              <span>DUAL RADIX DISPATCH ARCHITECTURE</span>
              <span>ZERO REGEX SCANNING</span>
            </div>

            {/* Static Route Path */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0E1218] border border-slate-200 dark:border-[#1E2633] space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span className="font-bold text-sm text-slate-900 dark:text-[#EDEDEF]">
                    Branch A: Static Hash Route
                  </span>
                </div>
                <span className="font-mono text-xs px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 font-semibold">
                  O(1) Direct Lookup
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-white dark:bg-[#07090D] border border-slate-200 dark:border-[#222933] font-mono text-xs text-slate-700 dark:text-slate-300 flex items-center justify-between">
                <span>GET /api/health</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">&lt; 0.8 µs</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-[#B0B8C4]">
                Literal paths resolve immediately via hash table index without traversing route trees.
              </p>
            </div>

            {/* Parametric Route Path */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0E1218] border border-slate-200 dark:border-[#1E2633] space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                  <span className="font-bold text-sm text-slate-900 dark:text-[#EDEDEF]">
                    Branch B: Parametric Radix Trie
                  </span>
                </div>
                <span className="font-mono text-xs px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-700 dark:text-blue-400 border border-blue-500/20 font-semibold">
                  O(k) Radix Walk
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-white dark:bg-[#07090D] border border-slate-200 dark:border-[#222933] font-mono text-xs text-slate-700 dark:text-slate-300 flex items-center justify-between">
                <span>GET /api/users/:id/profile</span>
                <span className="text-blue-600 dark:text-blue-400 font-bold">~ 2.0 µs</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-[#B0B8C4]">
                Wildcard and parameterized endpoints step through a compressed radix trie with zero regex backtracking.
              </p>
            </div>
          </div>
        )}

        {activeTab === "metrics" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-[#727D8C]">
              <span>SIMULATED PERFORMANCE BENCHMARKS</span>
              <span>NATIVE RUNTIME</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#0E1218] border border-slate-200 dark:border-[#1E2633]">
                <div className="text-xs text-slate-500 dark:text-[#727D8C] font-mono">
                  Dispatch Overhead
                </div>
                <div className="text-xl sm:text-2xl font-black text-blue-600 dark:text-blue-400 mt-1">
                  2.0 µs
                </div>
                <div className="text-2xs text-slate-500 dark:text-slate-400 mt-1">
                  Sub-microsecond route walk
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#0E1218] border border-slate-200 dark:border-[#1E2633]">
                <div className="text-xs text-slate-500 dark:text-[#727D8C] font-mono">
                  Decorator Overhead
                </div>
                <div className="text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
                  0 ms
                </div>
                <div className="text-2xs text-slate-500 dark:text-slate-400 mt-1">
                  Pure constructor injection
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#0E1218] border border-slate-200 dark:border-[#1E2633]">
                <div className="text-xs text-slate-500 dark:text-[#727D8C] font-mono">
                  Idle Memory Heap
                </div>
                <div className="text-xl sm:text-2xl font-black text-slate-800 dark:text-[#EDEDEF] mt-1">
                  18.2 MB
                </div>
                <div className="text-2xs text-slate-500 dark:text-slate-400 mt-1">
                  Zero reflect polyfills
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#0E1218] border border-slate-200 dark:border-[#1E2633]">
                <div className="text-xs text-slate-500 dark:text-[#727D8C] font-mono">
                  CSP Nonce Generation
                </div>
                <div className="text-xl sm:text-2xl font-black text-amber-600 dark:text-amber-400 mt-1">
                  0.04 ms
                </div>
                <div className="text-2xs text-slate-500 dark:text-slate-400 mt-1">
                  Native crypto per-request
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-100/70 dark:bg-[#07090D] border border-slate-200 dark:border-[#1E2633] text-2xs text-slate-500 dark:text-[#727D8C] font-mono text-center">
              *Simulated metrics for architectural visualization. Measured in isolated native environment.
            </div>
          </div>
        )}

        {/* Live Simulated Activity Stream Bar (Velocity Ticker) */}
        <div className="mt-4 pt-3.5 border-t border-slate-200/80 dark:border-[#1E2633] flex items-center justify-between text-xs font-mono">
          <div className="flex items-center gap-2 truncate">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="text-slate-400 dark:text-slate-500 select-none">STREAM:</span>
            <span className="font-semibold text-blue-600 dark:text-blue-400">
              {currentStreamItem.method}
            </span>
            <span className="text-slate-700 dark:text-slate-300 truncate">
              {currentStreamItem.path}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-bold text-2xs">
              {currentStreamItem.status} OK
            </span>
            <span className="text-slate-500 dark:text-slate-400 font-semibold">
              {currentStreamItem.time}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
