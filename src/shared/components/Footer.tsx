import React from "react";
import { Link } from "react-router";
import { GitHubIcon } from "./Icons.js";

export function Footer() {
  return (
    <footer className="w-full bg-[#05070C] border-t border-slate-800/80 text-slate-400 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-12">
        {/* Col 1: Brand & Identity */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-emerald-500 to-cyan-400 flex items-center justify-center text-slate-950 font-black text-xs shadow-md shadow-emerald-500/20">
              ▲
            </div>
            <span className="font-bold text-white text-base">
              Rovix<span className="text-emerald-400">JS</span>
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            The native, high-performance Node.js application framework with constructor dependency injection, radix-tree routing, and defense-in-depth security.
          </p>
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Phase 01 Production Foundation</span>
          </div>
          <div className="pt-2 text-xs text-slate-500">
            MIT License &bull; Designed for Node.js 20+
          </div>
        </div>

        {/* Col 2: Documentation Chapters */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
            Getting Started
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <Link to="/docs/overview" className="hover:text-emerald-300 transition-colors">
                Documentation Overview
              </Link>
            </li>
            <li>
              <Link to="/docs/getting-started" className="hover:text-emerald-300 transition-colors">
                Getting Started
              </Link>
            </li>
            <li>
              <Link to="/docs/installation" className="hover:text-emerald-300 transition-colors">
                Installation &amp; Setup
              </Link>
            </li>
            <li>
              <Link to="/docs/project-structure" className="hover:text-emerald-300 transition-colors">
                Project Structure
              </Link>
            </li>
            <li>
              <Link to="/docs/core-concepts" className="hover:text-emerald-300 transition-colors">
                Core Concepts (DI &amp; Tokens)
              </Link>
            </li>
            <li>
              <Link to="/docs/http-and-routing" className="hover:text-emerald-300 transition-colors">
                HTTP &amp; Radix Routing
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Architecture & Security */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
            Architecture
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <Link to="/docs/application-lifecycle" className="hover:text-emerald-300 transition-colors">
                Application Lifecycle
              </Link>
            </li>
            <li>
              <Link to="/docs/configuration" className="hover:text-emerald-300 transition-colors">
                Configuration Snapshots
              </Link>
            </li>
            <li>
              <Link to="/docs/security" className="hover:text-emerald-300 transition-colors">
                Security Suite
              </Link>
            </li>
            <li>
              <Link to="/docs/database-integration" className="hover:text-emerald-300 transition-colors">
                Database &amp; Drizzle ORM
              </Link>
            </li>
            <li>
              <Link to="/docs/logging-and-error-handling" className="hover:text-emerald-300 transition-colors">
                Logging &amp; Error Hierarchy
              </Link>
            </li>
            <li>
              <Link to="/docs/testing" className="hover:text-emerald-300 transition-colors">
                Testing Guide
              </Link>
            </li>
            <li>
              <Link to="/docs/deployment" className="hover:text-emerald-300 transition-colors">
                Production Deployment
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 4: Ecosystem & External */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
            Ecosystem
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <a
                href="https://github.com/rovixjs/rovix"
                target="_blank"
                rel="noreferrer"
                className="hover:text-emerald-300 transition-colors flex items-center gap-1.5"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
                <span>GitHub Repository</span>
              </a>
            </li>
            <li>
              <a
                href="/api/health"
                target="_blank"
                rel="noreferrer"
                className="hover:text-emerald-300 transition-colors flex items-center gap-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Server Health Telemetry</span>
              </a>
            </li>
            <li>
              <a
                href="https://fastify.dev/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-emerald-300 transition-colors"
              >
                Fastify (Design Reference)
              </a>
            </li>
            <li>
              <span className="text-slate-500 font-mono">create-rovixjs</span>
            </li>
            <li>
              <span className="text-slate-500 font-mono">@rovixjs/cli</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <div>
          &copy; {new Date().getFullYear()} RovixJS Project. Released under the MIT License.
        </div>
        <div className="flex items-center gap-4">
          <span>NodeNext ESM Compliant</span>
          <span>&bull;</span>
          <span>Zero Decorators</span>
          <span>&bull;</span>
          <span>RFC 9110</span>
        </div>
      </div>
    </footer>
  );
}
