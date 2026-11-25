import React, { useState, useEffect } from "react";
import {
  ZapIcon,
  ShieldIcon,
  LayersIcon,
  TerminalIcon,
  NetworkIcon,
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
    duration: "Not isolated",
    detail: "Direct TCP stream with client AbortSignal listener",
    icon: NetworkIcon,
    tag: "RFC 9110",
  },
  {
    id: "security",
    name: "Security Armor",
    phase: "Defense-in-Depth Layer",
    duration: "Not isolated",
    detail: "Dynamic CSP noncing & sliding-window rate limit",
    icon: ShieldIcon,
    tag: "OWASP",
  },
  {
    id: "router",
    name: "Compiled Radix Dispatch",
    phase: "Precompiled Routing",
    duration: "2.0 µs (trie)",
    detail: "Isolated static route lookup mean (HTTP GET 4.81 ms mean)",
    icon: ZapIcon,
    tag: "Zero-RegEx",
  },
  {
    id: "di",
    name: "Constructor DI",
    phase: "Type-Safe Container",
    duration: "See DI suite",
    detail: "Token<T> resolution without reflection metadata",
    icon: LayersIcon,
    tag: "Compile-Time",
  },
  {
    id: "response",
    name: "Hardened Egress",
    phase: "Zero-Body Optimization",
    duration: "Not isolated",
    detail: "Strict headers, instant socket cleanup on client abort",
    icon: TerminalIcon,
    tag: "HTTP/1.1 & 2",
  },
];

const SIMULATED_REQUEST_STREAM = [
  {
    method: "GET",
    path: "/api/health",
    status: 200,
    time: "0.9 µs",
    type: "static",
  },
  {
    method: "GET",
    path: "/api/users/:id",
    status: 200,
    time: "2.1 µs",
    type: "radix",
  },
  {
    method: "POST",
    path: "/api/auth/token",
    status: 201,
    time: "3.4 µs",
    type: "secure",
  },
  {
    method: "GET",
    path: "/api/orders/latest",
    status: 200,
    time: "1.8 µs",
    type: "static",
  },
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
    <div className="w-full rounded-3xl bg-white dark:bg-[#1E2128] border border-[#EAE7E1] dark:border-[#3B3F49] shadow-card overflow-hidden transition-all duration-200">
      {/* Telemetry Header Bar */}
      <div className="px-5 py-3.5 bg-[#F8F6F2] dark:bg-[#181A1F] border-b border-[#EAE7E1] dark:border-[#30343E] flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Window dots */}
          <div className="flex gap-2 shrink-0 select-none" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/80 inline-block" />
          </div>
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#858A93] dark:text-[#777D88] truncate">
            ROVIX RUNTIME ENGINE
          </span>
        </div>

        {/* Explicit Simulated / Illustrative Telemetry Indicator */}
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
            SIMULATED TELEMETRY
          </span>
        </div>
      </div>

      {/* Interactive Mode Tabs */}
      <div className="px-4 pt-3 pb-2 bg-[#FAF9F6] dark:bg-[#1A1D23] border-b border-[#EAE7E1] dark:border-[#30343E] flex items-center justify-between gap-2 overflow-x-auto">
        <div className="flex items-center gap-1.5 text-xs font-mono shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab("lifecycle")}
            className={`whitespace-nowrap px-2.5 py-1.5 rounded-lg transition-colors font-medium text-xs ${
              activeTab === "lifecycle"
                ? "bg-[#FDF1ED] dark:bg-[#3A2724] text-[#D95D39] dark:text-[#E47755] font-semibold border border-[#D95D39]/30 dark:border-[#D95D39]/40"
                : "text-[#646A73] dark:text-[#A6A8B0] hover:text-[#181A1F] dark:hover:text-[#F5F2ED] hover:bg-[#F8F6F2] dark:hover:bg-[#262A33]"
            }`}
          >
            Pipeline Flow
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("radix")}
            className={`whitespace-nowrap px-2.5 py-1.5 rounded-lg transition-colors font-medium text-xs ${
              activeTab === "radix"
                ? "bg-[#FDF1ED] dark:bg-[#3A2724] text-[#D95D39] dark:text-[#E47755] font-semibold border border-[#D95D39]/30 dark:border-[#D95D39]/40"
                : "text-[#646A73] dark:text-[#A6A8B0] hover:text-[#181A1F] dark:hover:text-[#F5F2ED] hover:bg-[#F8F6F2] dark:hover:bg-[#262A33]"
            }`}
          >
            Dual Radix
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("metrics")}
            className={`whitespace-nowrap px-2.5 py-1.5 rounded-lg transition-colors font-medium text-xs ${
              activeTab === "metrics"
                ? "bg-[#FDF1ED] dark:bg-[#3A2724] text-[#D95D39] dark:text-[#E47755] font-semibold border border-[#D95D39]/30 dark:border-[#D95D39]/40"
                : "text-[#646A73] dark:text-[#A6A8B0] hover:text-[#181A1F] dark:hover:text-[#F5F2ED] hover:bg-[#F8F6F2] dark:hover:bg-[#262A33]"
            }`}
          >
            Architecture
          </button>
        </div>

        {/* Quick simulated ping */}
        <span className="hidden sm:inline-block font-mono text-xs text-[#858A93] dark:text-[#777D88]">
          p50:{" "}
          <span className="text-[#D95D39] dark:text-[#E47755] font-semibold">
            2.1 µs
          </span>
        </span>
      </div>

      {/* Main Visual Display Area */}
      <div className="p-5 sm:p-6 min-h-[340px] flex flex-col justify-between">
        {activeTab === "lifecycle" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-[#858A93] dark:text-[#777D88] mb-2">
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
                        ? "bg-[#FDF1ED] dark:bg-[#3A2724]/70 border-[#D95D39]/40 dark:border-[#D95D39]/50 shadow-xs"
                        : "bg-[#F8F6F2]/80 dark:bg-[#262A33]/60 border-[#EAE7E1] dark:border-[#30343E] hover:border-[#D95D39]/30 dark:hover:border-[#3B3F49]"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
                          isActive
                            ? "bg-[#D95D39] text-white border-[#B84625]"
                            : "bg-white dark:bg-[#1E2128] border-[#EAE7E1] dark:border-[#3B3F49] text-[#646A73] dark:text-[#A6A8B0]"
                        }`}
                      >
                        <StageIcon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-sm font-bold truncate ${
                              isActive
                                ? "text-[#D95D39] dark:text-[#E47755]"
                                : "text-[#181A1F] dark:text-[#F5F2ED]"
                            }`}
                          >
                            {stage.name}
                          </span>
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#EAE7E1] dark:bg-[#181A1F] text-[#646A73] dark:text-[#A6A8B0]">
                            {stage.tag}
                          </span>
                        </div>
                        <div className="text-xs text-[#646A73] dark:text-[#A6A8B0] truncate">
                          {stage.detail}
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="font-mono text-xs font-bold text-[#181A1F] dark:text-[#F5F2ED] block">
                        {stage.duration}
                      </span>
                      {isActive && (
                        <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 block">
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
            <div className="flex items-center justify-between text-xs font-mono text-[#858A93] dark:text-[#777D88] mb-1">
              <span>DUAL RADIX DISPATCH ARCHITECTURE</span>
              <span>ZERO REGEX SCANNING</span>
            </div>

            {/* Static Route Path */}
            <div className="p-4 rounded-2xl bg-[#F8F6F2] dark:bg-[#262A33] border border-[#EAE7E1] dark:border-[#3B3F49] space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span className="font-bold text-sm text-[#181A1F] dark:text-[#F5F2ED]">
                    Branch A: Static Hash Route
                  </span>
                </div>
                <span className="font-mono text-xs px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 font-semibold">
                  O(1) Direct Lookup
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-white dark:bg-[#1E2128] border border-[#EAE7E1] dark:border-[#3B3F49] font-mono text-xs text-[#181A1F] dark:text-[#F5F2ED] flex items-center justify-between">
                <span>GET /api/health</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                  &lt; 0.8 µs
                </span>
              </div>
              <p className="text-xs text-[#646A73] dark:text-[#A6A8B0]">
                Literal paths resolve immediately via hash table index without
                traversing route trees.
              </p>
            </div>

            {/* Parametric Route Path */}
            <div className="p-4 rounded-2xl bg-[#F8F6F2] dark:bg-[#262A33] border border-[#EAE7E1] dark:border-[#3B3F49] space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D95D39]" />
                  <span className="font-bold text-sm text-[#181A1F] dark:text-[#F5F2ED]">
                    Branch B: Parametric Radix Trie
                  </span>
                </div>
                <span className="font-mono text-xs px-2 py-0.5 rounded-md bg-[#FDF1ED] dark:bg-[#3A2724] text-[#D95D39] dark:text-[#E47755] border border-[#D95D39]/30 dark:border-[#D95D39]/40 font-semibold">
                  O(k) Radix Walk
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-white dark:bg-[#1E2128] border border-[#EAE7E1] dark:border-[#3B3F49] font-mono text-xs text-[#181A1F] dark:text-[#F5F2ED] flex items-center justify-between">
                <span>GET /api/users/:id/profile</span>
                <span className="text-[#D95D39] dark:text-[#E47755] font-bold">
                  Trie Dispatch
                </span>
              </div>
              <p className="text-xs text-[#646A73] dark:text-[#A6A8B0]">
                Wildcard and parameterized endpoints step through a compressed
                radix trie with zero regex backtracking.
              </p>
            </div>
          </div>
        )}

        {activeTab === "metrics" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-mono text-[#858A93] dark:text-[#777D88]">
              <span>PERFORMANCE ARCHITECTURE METRICS</span>
              <span>NATIVE RUNTIME</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-2xl bg-[#F8F6F2] dark:bg-[#262A33] border border-[#EAE7E1] dark:border-[#3B3F49]">
                <div className="text-xs text-[#646A73] dark:text-[#A6A8B0] font-mono">
                  Static Trie Mean
                </div>
                <div className="text-xl sm:text-2xl font-black text-[#D95D39] dark:text-[#E47755] mt-1 font-mono">
                  2.0 µs
                </div>
                <div className="text-[11px] text-[#858A93] dark:text-[#777D88] mt-1">
                  Isolated microbenchmark lookup
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#F8F6F2] dark:bg-[#262A33] border border-[#EAE7E1] dark:border-[#3B3F49]">
                <div className="text-xs text-[#646A73] dark:text-[#A6A8B0] font-mono">
                  Decorator Overhead
                </div>
                <div className="text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1 font-mono">
                  None
                </div>
                <div className="text-[11px] text-[#858A93] dark:text-[#777D88] mt-1">
                  Pure constructor injection
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#F8F6F2] dark:bg-[#262A33] border border-[#EAE7E1] dark:border-[#3B3F49]">
                <div className="text-xs text-[#646A73] dark:text-[#A6A8B0] font-mono">
                  Idle Memory Heap
                </div>
                <div className="text-xl sm:text-2xl font-black text-[#181A1F] dark:text-[#F5F2ED] mt-1 font-mono">
                  See raw JSON
                </div>
                <div className="text-[11px] text-[#858A93] dark:text-[#777D88] mt-1">
                  Zero reflect polyfills
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#F8F6F2] dark:bg-[#262A33] border border-[#EAE7E1] dark:border-[#3B3F49]">
                <div className="text-xs text-[#646A73] dark:text-[#A6A8B0] font-mono">
                  CSP Nonce Generation
                </div>
                <div className="text-xl sm:text-2xl font-black text-[#C59B6D] mt-1 font-mono">
                  Not isolated
                </div>
                <div className="text-[11px] text-[#858A93] dark:text-[#777D88] mt-1">
                  Native crypto per-request
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#F8F6F2] dark:bg-[#181A1F] border border-[#EAE7E1] dark:border-[#30343E] text-[11px] text-[#858A93] dark:text-[#777D88] font-mono text-center">
              *Simulated metrics for architectural visualization. Measured in
              isolated native environment.
            </div>
          </div>
        )}

        {/* Live Simulated Activity Stream Bar (Velocity Ticker) */}
        <div className="mt-4 pt-3.5 border-t border-[#EAE7E1] dark:border-[#30343E] flex items-center justify-between text-xs font-mono">
          <div className="flex items-center gap-2 truncate">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="text-[#858A93] dark:text-[#777D88] select-none">
              STREAM:
            </span>
            <span className="font-semibold text-[#D95D39] dark:text-[#E47755]">
              {currentStreamItem.method}
            </span>
            <span className="text-[#181A1F] dark:text-[#F5F2ED] truncate">
              {currentStreamItem.path}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-bold text-[10px]">
              {currentStreamItem.status} OK
            </span>
            <span className="text-[#646A73] dark:text-[#A6A8B0] font-semibold">
              {currentStreamItem.time}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
