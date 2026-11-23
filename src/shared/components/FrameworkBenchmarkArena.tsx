import React, { useState } from "react";
import { Link } from "react-router";
import { ChevronRightIcon, ZapIcon } from "./Icons.js";

type BenchmarkView = "http" | "router" | "architecture";

interface BenchmarkItem {
  readonly name: string;
  readonly label: string;
  readonly widthClass: string;
  readonly badge: string;
  readonly highlight?: boolean;
}

interface BenchmarkGroup {
  readonly title: string;
  readonly description: string;
  readonly items: readonly BenchmarkItem[];
}

const benchmarks: Record<BenchmarkView, BenchmarkGroup> = {
  http: {
    title: "Live HTTP Throughput",
    description:
      "20 concurrent keep-alive connections, 1.5 second measurement window after warmup. Higher is better.",
    items: [
      {
        name: "RovixJS static route",
        label: "4,141.24 req/s",
        widthClass: "w-full",
        badge: "4.81 ms mean latency",
        highlight: true,
      },
      {
        name: "RovixJS dynamic route",
        label: "3,935.93 req/s",
        widthClass: "w-[95%]",
        badge: "5.06 ms mean latency",
      },
      {
        name: "Native node:http baseline",
        label: "3,263.14 req/s",
        widthClass: "w-[79%]",
        badge: "6.09 ms mean latency",
      },
      {
        name: "POST + params + query + JSON",
        label: "3,130.39 req/s",
        widthClass: "w-[76%]",
        badge: "6.36 ms mean latency",
      },
    ],
  },
  router: {
    title: "Precompiled Router Hot Paths",
    description:
      "In-process trie matching from the Phase 10 optimized telemetry. Higher operation throughput is better.",
    items: [
      {
        name: "Static route match",
        label: "457,966 ops/s",
        widthClass: "w-full",
        badge: "2.0 Âµs mean",
        highlight: true,
      },
      {
        name: "Multi-parameter match",
        label: "309,178 ops/s",
        widthClass: "w-[68%]",
        badge: "3.1 Âµs mean",
      },
      {
        name: "Catch-all route match",
        label: "293,129 ops/s",
        widthClass: "w-[64%]",
        badge: "3.2 Âµs mean",
      },
      {
        name: "Single-parameter match",
        label: "222,266 ops/s",
        widthClass: "w-[49%]",
        badge: "4.3 Âµs mean",
      },
    ],
  },
  architecture: {
    title: "Functional and Class Parity",
    description:
      "Equivalent controller workloads measured in the same Phase 10 run. Both authoring styles remain first-class.",
    items: [
      {
        name: "Class controller + DI",
        label: "1,468,361 ops/s",
        widthClass: "w-full",
        badge: "0.5 Âµs mean",
        highlight: true,
      },
      {
        name: "Functional controller",
        label: "1,440,079 ops/s",
        widthClass: "w-[98%]",
        badge: "0.5 Âµs mean",
      },
      {
        name: "Single middleware layer",
        label: "1,139,900 ops/s",
        widthClass: "w-[78%]",
        badge: "0.7 Âµs mean",
      },
      {
        name: "Validation middleware",
        label: "847,409 ops/s",
        widthClass: "w-[58%]",
        badge: "1.0 Âµs mean",
      },
    ],
  },
};

export function FrameworkBenchmarkArena() {
  const [view, setView] = useState<BenchmarkView>("http");
  const current = benchmarks[view];

  return (
    <div className="rounded-3xl bg-[#181A1F] border border-[#2E333D] p-6 sm:p-10 shadow-2xl relative overflow-hidden">
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#D95D39]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-[#C59B6D]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#262A33] relative z-10">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#E47755] uppercase tracking-wider font-semibold bg-[#3A2724] px-3 py-1 rounded-full border border-[#D95D39]/30">
            <ZapIcon className="w-3.5 h-3.5" />
            <span>Reproducible Phase 10 Evidence</span>
          </div>
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#F5F2ED] tracking-tight">
            Measured framework hot paths
          </h3>
          <p className="text-sm sm:text-base text-[#A6A8B0] leading-relaxed">
            {current.description}
          </p>
          <p className="text-xs font-mono text-[#777D88]">
            Windows 11 x64 Â· Node.js 24.20.0 Â· committed raw JSON telemetry
          </p>
        </div>

        <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-[#131519] border border-[#2E333D] shrink-0 font-mono text-xs">
          {(["http", "router", "architecture"] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setView(option)}
              className={`px-3.5 py-2 rounded-xl transition-all font-semibold capitalize ${
                view === option
                  ? "bg-[#D95D39] text-white shadow-glow"
                  : "text-[#858A93] hover:text-[#F5F2ED] hover:bg-[#20232B]"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div
        className="pt-8 space-y-6 relative z-10 font-mono"
        aria-label={current.title}
      >
        {current.items.map((item) => (
          <div key={item.name} className="space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs sm:text-sm gap-1 sm:gap-4">
              <div className="flex items-center gap-2.5 min-w-0">
                {item.highlight && (
                  <ZapIcon className="w-4 h-4 text-[#D95D39] shrink-0" />
                )}
                <span
                  className={`font-bold ${item.highlight ? "text-[#F5F2ED] text-base" : "text-[#A6A8B0]"}`}
                >
                  {item.name}
                </span>
                <span className="text-[11px] px-2 py-0.5 rounded-md border truncate bg-[#20232B] text-[#A6A8B0] border-[#2E333D]">
                  {item.badge}
                </span>
              </div>
              <span
                className={`text-base sm:text-lg font-black ${item.highlight ? "text-[#E47755]" : "text-[#F5F2ED]"}`}
              >
                {item.label}
              </span>
            </div>
            <div className="w-full h-4 rounded-xl bg-[#131519] border border-[#2E333D] overflow-hidden p-0.5">
              <div
                className={`h-full rounded-lg transition-all duration-700 ease-out ${item.widthClass} ${
                  item.highlight
                    ? "bg-gradient-to-r from-[#D95D39] via-[#E47755] to-[#F5A38B] shadow-glow"
                    : "bg-[#2E333D]"
                }`}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 pt-6 border-t border-[#262A33] flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs font-mono text-[#858A93] relative z-10">
        <div className="flex items-center gap-2 truncate">
          <span className="text-[#E47755] font-bold">REPRODUCE:</span>
          <code className="text-[#A6A8B0] bg-[#131519] px-2 py-1 rounded border border-[#2E333D] truncate">
            pnpm benchmark
          </code>
        </div>
        <Link
          to="/docs/http-and-routing"
          className="inline-flex items-center gap-1.5 text-[#E47755] hover:text-[#F5A38B] transition-colors shrink-0 font-medium"
        >
          <span>Explore the routing architecture</span>
          <ChevronRightIcon className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
