import React, { useState } from "react";
import { Link, NavLink } from "react-router";
import { MenuIcon, CloseIcon, GitHubIcon, TerminalIcon } from "./Icons.js";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#070B14]/85 border-b border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-500 to-cyan-400 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
            ▲
          </div>
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white group-hover:text-emerald-300 transition-colors">
              Rovix<span className="text-emerald-400">JS</span>
            </span>
            <span className="hidden sm:inline-block text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
              v1.0 (Phase 01)
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `transition-colors ${isActive ? "text-emerald-400" : "text-slate-300 hover:text-white"}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/docs/getting-started"
            className={({ isActive }) =>
              `transition-colors ${isActive ? "text-emerald-400" : "text-slate-300 hover:text-white"}`
            }
          >
            Documentation
          </NavLink>
          <a
            href="/#features"
            className="text-slate-300 hover:text-white transition-colors"
          >
            Features
          </a>
          <a
            href="/#architecture"
            className="text-slate-300 hover:text-white transition-colors"
          >
            Architecture
          </a>
          <a
            href="/api/health"
            target="_blank"
            rel="noreferrer"
            className="text-xs font-mono text-slate-400 hover:text-emerald-300 px-2 py-1 rounded bg-slate-900 border border-slate-800 transition-colors"
          >
            Live Health API
          </a>
        </nav>

        {/* Right Action Icons & Mobile Menu Button */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/rovixjs/rovix"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700/60 hover:border-slate-600 transition-all shadow-sm"
          >
            <GitHubIcon className="w-4 h-4" />
            <span className="hidden sm:inline">GitHub</span>
          </a>

          {/* Mobile hamburger toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#070B14] border-b border-slate-800 px-4 pt-3 pb-6 space-y-3">
          <NavLink
            to="/"
            end
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-800"
          >
            Home
          </NavLink>
          <NavLink
            to="/docs/getting-started"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-800"
          >
            Documentation (13 Guides)
          </NavLink>
          <a
            href="/#features"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-800"
          >
            Framework Features
          </a>
          <a
            href="/#architecture"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-800"
          >
            Architecture Pipeline
          </a>
          <a
            href="/api/health"
            target="_blank"
            rel="noreferrer"
            className="block px-3 py-2 rounded-lg text-sm font-mono text-emerald-400 bg-slate-900 border border-slate-800"
          >
            Check Live Server Health
          </a>
        </div>
      )}
    </header>
  );
}
