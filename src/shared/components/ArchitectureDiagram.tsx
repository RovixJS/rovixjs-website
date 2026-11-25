import React, { useState } from "react";
import { CheckIcon } from "./Icons.js";

const ARCHITECTURE_LAYERS = [
  {
    step: "01",
    phase: "Ingress & Socket",
    name: "Native Node.js Transport",
    pkg: "@rovixjs/node",
    metric: "Non-Blocking",
    desc: "Lightweight Node.js TCP socket listener with native AbortSignal propagation to immediately reclaim abandoned client resources.",
    badge: "RFC 9110",
    details: [
      "Native Node.js HTTP/HTTPS server integration",
      "Immediate socket teardown on client abort",
      "Zero buffering of streaming payloads",
    ],
  },
  {
    step: "02",
    phase: "Security Gate",
    name: "Defense-in-Depth Suite",
    pkg: "@rovixjs/security",
    metric: "OWASP Hardened",
    desc: "CIDR socket validation, sliding rate limiters, host header validation, and cryptographic per-request CSP dynamic noncing.",
    badge: "Zero-Overhead",
    details: [
      "Dynamic CSP nonces without 'unsafe-inline'",
      "CIDR trusted-proxy IP matching",
      "Multi-layered path traversal defenses",
    ],
  },
  {
    step: "03",
    phase: "Dispatch",
    name: "Dual Radix-Tree Router",
    pkg: "@rovixjs/router",
    metric: "0.002 ms Trie Match",
    desc: "Method-specific compiled radix dispatch separating static segments, parametric routes, and named wildcards (*path) with zero regex overhead.",
    badge: "Dual Tree",
    details: [
      "Static hash table for O(1) literal paths",
      "Radix tree for :param and *wildcard branches",
      "Strict HTTP method segregation",
    ],
  },
  {
    step: "04",
    phase: "Resolution",
    name: "Constructor DI Container",
    pkg: "@rovixjs/core",
    metric: "Zero Decorators",
    desc: "Deterministic dependency graph resolution using explicit InjectionToken without experimental decorators or runtime reflect-metadata.",
    badge: "Compile-Time",
    details: [
      "Type-safe Token<T> phantom inference",
      "Cycle detection and strict lifecycle states",
      "Instant cold-boot with no reflect-metadata polyfills",
    ],
  },
  {
    step: "05",
    phase: "Data Engine",
    name: "Database & Drizzle Bindings",
    pkg: "@rovixjs/database",
    metric: "Health Probed",
    desc: "Official database registry with automated health checks, secret redaction in logs, and first-party Drizzle ORM feature bindings.",
    badge: "Drizzle Verified",
    details: [
      "Connection pooling with readiness probes",
      "Automatic secret masking in error traces",
      "Type-safe SQL schemas & migrations",
    ],
  },
  {
    step: "06",
    phase: "Egress",
    name: "RFC 9110 HTTP Response",
    pkg: "@rovixjs/http",
    metric: "Standard Compliant",
    desc: "Strict compliance with RFC 9110: zero-body HEAD responses with matching Content-Length, Set-Cookie array preservation, and immutable cache headers.",
    badge: "RFC 9110",
    details: [
      "Zero-body HEAD delivery with Content-Length",
      "Preservation of multiple distinct cookies",
      "Typed HTTP error hierarchy (400-500)",
    ],
  },
];

export function ArchitectureDiagram() {
  const [activeLayer, setActiveLayer] = useState(0);

  return (
    <div className="w-full my-10">
      {/* Visual Pipeline Flow Header */}
      <div className="mb-8 p-8 rounded-2xl bg-white dark:bg-[#262A33] border border-[#EAE7E1] dark:border-[#3B3F49] shadow-soft">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2.5 text-sm text-[#D95D39] dark:text-[#E47755] font-mono mb-2 font-semibold">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D95D39] dark:bg-[#E47755] animate-pulse" />
              <span>REQUEST EXECUTION PIPELINE</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#181A1F] dark:text-[#F5F2ED] tracking-tight">
              How RovixJS Processes Every Request
            </h3>
            <p className="text-base text-[#646A73] dark:text-[#A6A8B0] mt-2 max-w-2xl leading-relaxed">
              From raw socket connection to validated RFC 9110 response with
              measured microsecond routing and zero runtime decorators.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 bg-[#F8F6F2] dark:bg-[#1E2128] p-1.5 rounded-xl border border-[#EAE7E1] dark:border-[#3B3F49]">
            {ARCHITECTURE_LAYERS.map((layer, idx) => (
              <button
                key={layer.step}
                type="button"
                onClick={() => setActiveLayer(idx)}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-mono font-medium transition-colors ${
                  activeLayer === idx
                    ? "bg-[#D95D39] text-white shadow-soft font-semibold"
                    : "text-[#646A73] dark:text-[#A6A8B0] hover:text-[#181A1F] dark:hover:text-[#F5F2ED] hover:bg-[#FDF1ED] dark:hover:bg-[#262A33]"
                }`}
              >
                P{layer.step}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Architecture Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ARCHITECTURE_LAYERS.map((layer, idx) => (
          <div
            key={layer.step}
            onClick={() => setActiveLayer(idx)}
            className={`p-7 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
              activeLayer === idx
                ? "bg-white dark:bg-[#262A33] border-2 border-[#D95D39] dark:border-[#D95D39] shadow-card ring-4 ring-[#D95D39]/10 scale-[1.01]"
                : "bg-white dark:bg-[#1E2128] border-[#EAE7E1] dark:border-[#3B3F49] hover:border-[#D95D39]/40 hover:shadow-soft hover:bg-[#FDF1ED]/30 dark:hover:bg-[#262A33]/60"
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-bold tracking-wider text-[#D95D39] dark:text-[#E47755]">
                  PHASE {layer.step} &bull; {layer.phase}
                </span>
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-md bg-[#F8F6F2] dark:bg-[#181A1F] border border-[#EAE7E1] dark:border-[#3B3F49] text-[#646A73] dark:text-[#A6A8B0]">
                  {layer.pkg}
                </span>
              </div>

              <h4 className="text-xl font-bold text-[#181A1F] dark:text-[#F5F2ED] mb-2.5">
                {layer.name}
              </h4>
              <p className="text-sm sm:text-base text-[#646A73] dark:text-[#A6A8B0] leading-relaxed mb-4">
                {layer.desc}
              </p>

              {/* Verified Architectural Details */}
              <ul className="space-y-2 mb-4">
                {layer.details.map((detail, dIdx) => (
                  <li
                    key={dIdx}
                    className="flex items-center gap-2 text-sm text-[#646A73] dark:text-[#A6A8B0]"
                  >
                    <CheckIcon className="w-4 h-4 text-[#D95D39] dark:text-[#E47755] shrink-0" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#EAE7E1] dark:border-[#3B3F49] flex items-center justify-between text-sm">
              <span className="font-mono text-[#D95D39] dark:text-[#E47755] font-semibold">
                {layer.metric}
              </span>
              <span className="text-xs uppercase font-mono px-2.5 py-0.5 rounded bg-[#FDF1ED] dark:bg-[#3A2724] text-[#D95D39] dark:text-[#E47755] border border-[#D95D39]/30 dark:border-[#D95D39]/40 font-semibold">
                {layer.badge}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
