import React from "react";
import { ZapIcon, ShieldIcon, LayersIcon, DatabaseIcon } from "./Icons.js";

const PIPELINE_STAGES = [
  {
    step: "01",
    name: "Incoming Socket",
    pkg: "@rovixjs/node",
    desc: "Lightweight Node.js TCP socket listener with native AbortSignal propagation.",
    color: "from-blue-500/20 to-blue-600/10 border-blue-500/30 text-blue-400",
  },
  {
    step: "02",
    name: "Proxy Trust & Security",
    pkg: "@rovixjs/security",
    desc: "CIDR socket validation, sliding rate limiters, host header verification, and per-request CSP noncing.",
    color: "from-emerald-500/20 to-emerald-600/10 border-emerald-500/30 text-emerald-400",
  },
  {
    step: "03",
    name: "Dual Radix Router",
    pkg: "@rovixjs/router",
    desc: "Sub-microsecond route dispatch dividing literal paths from parametric wildcard subtrees.",
    color: "from-cyan-500/20 to-cyan-600/10 border-cyan-500/30 text-cyan-400",
  },
  {
    step: "04",
    name: "Constructor DI",
    pkg: "@rovixjs/core",
    desc: "Type-safe token injection without experimental reflect-metadata or decorator overhead.",
    color: "from-purple-500/20 to-purple-600/10 border-purple-500/30 text-purple-400",
  },
  {
    step: "05",
    name: "React SSR & SEO",
    pkg: "react-ssr-seo-toolkit",
    desc: "React 19 SSR HTML markup generation, double-JSON hydration script, Open Graph & JSON-LD.",
    color: "from-amber-500/20 to-amber-600/10 border-amber-500/30 text-amber-400",
  },
  {
    step: "06",
    name: "RFC 9110 Response",
    pkg: "@rovixjs/http",
    desc: "Zero-body HEAD semantics, multiple Set-Cookie preservation, and immutable asset cache headers.",
    color: "from-rose-500/20 to-rose-600/10 border-rose-500/30 text-rose-400",
  },
];

export function ArchitectureDiagram() {
  return (
    <div className="w-full my-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {PIPELINE_STAGES.map((stage) => (
          <div
            key={stage.step}
            className={`p-5 rounded-xl border bg-gradient-to-br ${stage.color} backdrop-blur-sm transition-all hover:scale-[1.01]`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold tracking-wider opacity-70">
                PHASE {stage.step}
              </span>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-900/80 border border-slate-700/50">
                {stage.pkg}
              </span>
            </div>
            <h4 className="text-base font-bold text-white mb-1.5">{stage.name}</h4>
            <p className="text-xs text-slate-300 leading-relaxed">{stage.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
