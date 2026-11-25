import React from "react";
import { Link } from "react-router";
import { GitHubIcon, RovixLogo } from "./Icons.js";

export function Footer() {
  return (
    <footer className="w-full bg-[#181A1F] border-t border-[#262A33] text-[#A6A8B0] py-16 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 mb-14">
        {/* Col 1: Brand & Identity */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#262A33] to-[#1E2128] border border-[#3B3F49] flex items-center justify-center p-1.5 shadow-soft">
              <RovixLogo className="w-full h-full" />
            </div>
            <span className="font-extrabold text-[#F5F2ED] text-xl tracking-tight">
              Rovix<span className="text-[#D95D39]">JS</span>
            </span>
          </div>
          <p className="text-base text-[#A6A8B0] leading-relaxed">
            The native, high-performance Node.js application framework with
            constructor dependency injection, dual radix-tree routing, and
            defense-in-depth security.
          </p>
          <div className="flex items-center gap-2.5 text-sm font-mono text-[#E47755]">
            <span className="w-2 h-2 rounded-full bg-[#D95D39]" />
            <span>Framework Preview</span>
          </div>
          <div className="pt-2 text-sm text-[#777D88]">
            Private development build &bull; Verified on Node.js 24.20.0
          </div>
        </div>

        {/* Col 2: Getting Started */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold uppercase tracking-wider text-[#F5F2ED]">
            Getting Started
          </h4>
          <ul className="space-y-2.5 text-base">
            <li>
              <Link
                to="/docs/overview"
                className="text-[#A6A8B0] hover:text-[#D95D39] transition-colors"
              >
                Documentation Overview
              </Link>
            </li>
            <li>
              <Link
                to="/docs/getting-started"
                className="text-[#A6A8B0] hover:text-[#D95D39] transition-colors"
              >
                Getting Started
              </Link>
            </li>
            <li>
              <Link
                to="/docs/installation"
                className="text-[#A6A8B0] hover:text-[#D95D39] transition-colors"
              >
                Installation &amp; Setup
              </Link>
            </li>
            <li>
              <Link
                to="/docs/project-structure"
                className="text-[#A6A8B0] hover:text-[#D95D39] transition-colors"
              >
                Project Structure
              </Link>
            </li>
            <li>
              <Link
                to="/docs/core-concepts"
                className="text-[#A6A8B0] hover:text-[#D95D39] transition-colors"
              >
                Core Concepts (DI &amp; Tokens)
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Architecture & Security */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold uppercase tracking-wider text-[#F5F2ED]">
            Architecture
          </h4>
          <ul className="space-y-2.5 text-base">
            <li>
              <Link
                to="/docs/http-and-routing"
                className="text-[#A6A8B0] hover:text-[#D95D39] transition-colors"
              >
                HTTP &amp; Radix Routing
              </Link>
            </li>
            <li>
              <Link
                to="/docs/application-lifecycle"
                className="text-[#A6A8B0] hover:text-[#D95D39] transition-colors"
              >
                Application Lifecycle
              </Link>
            </li>
            <li>
              <Link
                to="/docs/configuration"
                className="text-[#A6A8B0] hover:text-[#D95D39] transition-colors"
              >
                Configuration Snapshots
              </Link>
            </li>
            <li>
              <Link
                to="/docs/security"
                className="text-[#A6A8B0] hover:text-[#D95D39] transition-colors"
              >
                Security Suite
              </Link>
            </li>
            <li>
              <Link
                to="/docs/database-integration"
                className="text-[#A6A8B0] hover:text-[#D95D39] transition-colors"
              >
                Database &amp; Drizzle ORM
              </Link>
            </li>
            <li>
              <Link
                to="/docs/deployment"
                className="text-[#A6A8B0] hover:text-[#D95D39] transition-colors"
              >
                Production Deployment
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 4: Ecosystem & External */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold uppercase tracking-wider text-[#F5F2ED]">
            Ecosystem
          </h4>
          <ul className="space-y-2.5 text-base">
            <li>
              <a
                href="https://github.com/RovixJS/rovixjs"
                target="_blank"
                rel="noreferrer"
                className="text-[#A6A8B0] hover:text-[#D95D39] transition-colors flex items-center gap-2"
              >
                <GitHubIcon className="w-4 h-4 text-[#777D88]" />
                <span>GitHub Repository</span>
              </a>
            </li>
            <li>
              <a
                href="/api/health"
                target="_blank"
                rel="noreferrer"
                className="text-[#A6A8B0] hover:text-[#D95D39] transition-colors flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Server Health Telemetry</span>
              </a>
            </li>
            <li>
              <Link
                to="/docs/testing"
                className="text-[#A6A8B0] hover:text-[#D95D39] transition-colors"
              >
                Testing Guide
              </Link>
            </li>
            <li>
              <Link
                to="/docs/logging-and-error-handling"
                className="text-[#A6A8B0] hover:text-[#D95D39] transition-colors"
              >
                Logging &amp; Error Hierarchy
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto pt-8 border-t border-[#262A33] flex flex-col sm:flex-row items-center justify-between text-sm text-[#777D88] gap-4">
        <div>
          &copy; {new Date().getFullYear()} RovixJS Project. License pending (Private Preview 0.0.0).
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
