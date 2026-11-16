import React from "react";
import { Link } from "react-router";
import { GitHubIcon } from "./Icons.js";

export function Footer() {
  return (
    <footer className="w-full bg-[#05080F] border-t border-slate-800/80 text-slate-400 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-12">
        {/* Col 1: Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-emerald-500 to-cyan-400 flex items-center justify-center text-slate-950 font-black text-sm">
              ▲
            </div>
            <span className="font-extrabold text-white text-base">
              Rovix<span className="text-emerald-400">JS</span>
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            The native, high-performance Node.js application framework with constructor dependency injection, radix-tree routing, and defense-in-depth security.
          </p>
          <div className="text-xs font-mono text-emerald-400">
            Phase 01 Production Foundation
          </div>
        </div>

        {/* Col 2: Documentation */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
            Documentation
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <Link to="/docs/getting-started" className="hover:text-emerald-300 transition-colors">
                Getting Started
              </Link>
            </li>
            <li>
              <Link to="/docs/installation" className="hover:text-emerald-300 transition-colors">
                Installation & Setup
              </Link>
            </li>
            <li>
              <Link to="/docs/project-structure" className="hover:text-emerald-300 transition-colors">
                Project Structure
              </Link>
            </li>
            <li>
              <Link to="/docs/core-concepts" className="hover:text-emerald-300 transition-colors">
                Core Concepts (DI & Tokens)
              </Link>
            </li>
            <li>
              <Link to="/docs/http-and-routing" className="hover:text-emerald-300 transition-colors">
                HTTP & Radix Routing
              </Link>
            </li>
            <li>
              <Link to="/docs/security" className="hover:text-emerald-300 transition-colors">
                Security Suite
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Architecture & Guides */}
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
              <Link to="/docs/database-integration" className="hover:text-emerald-300 transition-colors">
                Database & Drizzle ORM
              </Link>
            </li>
            <li>
              <Link to="/docs/logging-and-error-handling" className="hover:text-emerald-300 transition-colors">
                Logging & Error Hierarchy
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

        {/* Col 4: Community & Legal */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
            Community & Ecosystem
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <a
                href="https://github.com/rovixjs/rovix"
                target="_blank"
                rel="noreferrer"
                className="hover:text-emerald-300 transition-colors flex items-center gap-1.5"
              >
                <GitHubIcon className="w-3.5 h-3.5" /> GitHub Repository
              </a>
            </li>
            <li>
              <a
                href="https://npmjs.com/package/@rovixjs/core"
                target="_blank"
                rel="noreferrer"
                className="hover:text-emerald-300 transition-colors"
              >
                npm Packages
              </a>
            </li>
            <li>
              <a
                href="https://react-ssr-seo-toolkit.tonmoykhan.site"
                target="_blank"
                rel="noreferrer"
                className="hover:text-emerald-300 transition-colors"
              >
                react-ssr-seo-toolkit
              </a>
            </li>
            <li>
              <span className="text-slate-400">License: MIT (Open Source)</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
        <div>
          © {new Date().getFullYear()} RovixJS Project. Built with native RovixJS backend, React 19 SSR, and Tailwind CSS v4.
        </div>
        <div className="flex items-center gap-4">
          <Link to="/docs/overview" className="hover:text-slate-300">
            Overview
          </Link>
          <Link to="/docs/security" className="hover:text-slate-300">
            Security Policy
          </Link>
          <a
            href="https://github.com/rovixjs/rovix"
            target="_blank"
            rel="noreferrer"
            className="hover:text-slate-300"
          >
            Contribute
          </a>
        </div>
      </div>
    </footer>
  );
}
