import React from "react";
import { ZapIcon, ShieldIcon, LayersIcon, DatabaseIcon, CpuIcon, NetworkIcon, GitBranchIcon } from "./Icons.js";

const PIPELINE_STAGES = [
  {
    step: "01",
    name: "Incoming Socket & Transport",
    pkg: "@rovixjs/node",
    metric: "< 0.5 ms",
    desc: "Lightweight Node.js TCP socket listener with native AbortSignal propagation to immediately reclaim abandoned client resources.",
    badge: "RFC 9110",
  },
  {
    step: "02",
    name: "Defense-in-Depth Security",
    pkg: "@rovixjs/security",
    metric: "0-Overhead",
    desc: "CIDR socket validation, sliding rate limiters, host header validation, and cryptographic per-request CSP dynamic noncing.",
    badge: "OWASP Hardened",
  },
  {
    step: "03",
    name: "Dual Radix-Tree Router",
    pkg: "@rovixjs/router",
    metric: "2.0 µs",
    desc: "Sub-microsecond route dispatch dividing literal paths from parametric wildcard subtrees with zero regular expression overhead.",
    badge: "Dual Tree",
  },
  {
    step: "04",
    name: "Constructor DI Container",
    pkg: "@rovixjs/core",
    metric: "Compile-Time",
    desc: "Deterministic dependency graph resolution using explicit InjectionToken without experimental decorators or runtime reflect-metadata.",
    badge: "Zero Decorators",
  },
  {
    step: "05",
    name: "React 19 SSR & SEO Engine",
    pkg: "react-ssr-seo-toolkit",
    metric: "6.5 ms p50",
    desc: "React 19 server rendering, isolated double-JSON hydration script placement outside #root, Open Graph, and JSON-LD breadcrumbs.",
    badge: "React 19",
  },
  {
    step: "06",
    name: "RFC 9110 HTTP Response",
    pkg: "@rovixjs/http",
    metric: "Zero-Body HEAD",
    desc: "Strict compliance with RFC 9110: zero-body HEAD responses with matching Content-Length, Set-Cookie array preservation, and immutable cache headers.",
    badge: "RFC 9110",
  },
];

export function ArchitectureDiagram() {
  return (
    <div className="w-full my-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {PIPELINE_STAGES.map((stage) => (
          <div
            key={stage.step}
            className="p-5 rounded-2xl border border-slate-800 bg-[#0B0F19] hover:border-emerald-500/40 transition-all hover:-translate-y-0.5 group shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold tracking-wider text-slate-400 group-hover:text-emerald-400 transition-colors">
                  PHASE {stage.step}
                </span>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#070A12] border border-slate-800 text-slate-300">
                  {stage.pkg}
                </span>
              </div>
              <h4 className="text-base font-bold text-white mb-1.5 group-hover:text-emerald-300 transition-colors">
                {stage.name}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                {stage.desc}
              </p>
            </div>

            <div className="pt-4 mt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
              <span className="font-mono text-emerald-400 font-semibold">{stage.metric}</span>
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                {stage.badge}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
