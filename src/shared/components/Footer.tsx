import React from "react";
import { Link } from "react-router";
import { GitHubIcon, RovixLogo } from "./Icons.js";

export function Footer() {
  return (
    <footer className="w-full bg-[#0F172A] border-t border-slate-800 text-slate-300 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 mb-14">
        {/* Col 1: Brand & Identity */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center p-1 shadow-sm">
              <RovixLogo className="w-full h-full object-contain" />
            </div>
            <span className="font-extrabold text-white text-xl">
              Rovix<span className="text-blue-500">JS</span>
            </span>
          </div>
          <p className="text-base text-slate-400 leading-relaxed">
            The native, high-performance Node.js application framework with constructor dependency injection, dual radix-tree routing, and defense-in-depth security.
          </p>
          <div className="flex items-center gap-2.5 text-base font-mono text-blue-400">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
            <span>Phase 01 Production Foundation</span>
          </div>
          <div className="pt-2 text-base text-slate-400">
            MIT License &bull; Designed for Node.js 20+
          </div>
        </div>

        {/* Col 2: Getting Started */}
        <div className="space-y-4">
          <h4 className="text-base font-bold uppercase tracking-wider text-white">
            Getting Started
          </h4>
          <ul className="space-y-2.5 text-base">
            <li>
              <Link to="/docs/overview" className="text-slate-400 hover:text-blue-400 transition-colors">
                Documentation Overview
              </Link>
            </li>
            <li>
              <Link to="/docs/getting-started" className="text-slate-400 hover:text-blue-400 transition-colors">
                Getting Started
              </Link>
            </li>
            <li>
              <Link to="/docs/installation" className="text-slate-400 hover:text-blue-400 transition-colors">
                Installation &amp; Setup
              </Link>
            </li>
            <li>
              <Link to="/docs/project-structure" className="text-slate-400 hover:text-blue-400 transition-colors">
                Project Structure
              </Link>
            </li>
            <li>
              <Link to="/docs/core-concepts" className="text-slate-400 hover:text-blue-400 transition-colors">
                Core Concepts (DI &amp; Tokens)
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Architecture & Security */}
        <div className="space-y-4">
          <h4 className="text-base font-bold uppercase tracking-wider text-white">
            Architecture
          </h4>
          <ul className="space-y-2.5 text-base">
            <li>
              <Link to="/docs/http-and-routing" className="text-slate-400 hover:text-blue-400 transition-colors">
                HTTP &amp; Radix Routing
              </Link>
            </li>
            <li>
              <Link to="/docs/application-lifecycle" className="text-slate-400 hover:text-blue-400 transition-colors">
                Application Lifecycle
              </Link>
            </li>
            <li>
              <Link to="/docs/configuration" className="text-slate-400 hover:text-blue-400 transition-colors">
                Configuration Snapshots
              </Link>
            </li>
            <li>
              <Link to="/docs/security" className="text-slate-400 hover:text-blue-400 transition-colors">
                Security Suite
              </Link>
            </li>
            <li>
              <Link to="/docs/database-integration" className="text-slate-400 hover:text-blue-400 transition-colors">
                Database &amp; Drizzle ORM
              </Link>
            </li>
            <li>
              <Link to="/docs/deployment" className="text-slate-400 hover:text-blue-400 transition-colors">
                Production Deployment
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 4: Ecosystem & External */}
        <div className="space-y-4">
          <h4 className="text-base font-bold uppercase tracking-wider text-white">
            Ecosystem
          </h4>
          <ul className="space-y-2.5 text-base">
            <li>
              <a
                href="https://github.com/rovixjs/rovix"
                target="_blank"
                rel="noreferrer"
                className="text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-2"
              >
                <GitHubIcon className="w-5 h-5 text-slate-400" />
                <span>GitHub Repository</span>
              </a>
            </li>
            <li>
              <a
                href="/api/health"
                target="_blank"
                rel="noreferrer"
                className="text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-2"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span>Server Health Telemetry</span>
              </a>
            </li>
            <li>
              <Link to="/docs/testing" className="text-slate-400 hover:text-blue-400 transition-colors">
                Testing Guide
              </Link>
            </li>
            <li>
              <Link to="/docs/logging-and-error-handling" className="text-slate-400 hover:text-blue-400 transition-colors">
                Logging &amp; Error Hierarchy
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-base text-slate-400 gap-4">
        <div>
          &copy; {new Date().getFullYear()} RovixJS Project. Released under the MIT License.
        </div>
        <div className="flex flex-wrap items-center gap-4">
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
