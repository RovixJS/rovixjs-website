import React, { useState } from "react";
import { Link, NavLink } from "react-router";
import { MenuIcon, CloseIcon, GitHubIcon, TerminalIcon } from "./Icons.js";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#07090E]/90 border-b border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo with Official Triangle Icon */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-500 to-cyan-400 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
            ▲
          </div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg sm:text-xl tracking-tight text-white group-hover:text-emerald-300 transition-colors">
              Rovix<span className="text-emerald-400">JS</span>
            </span>
            <span className="hidden sm:inline-block text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
              v1.0
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `transition-colors ${isActive ? "text-emerald-400 font-semibold" : "text-slate-300 hover:text-white"}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/docs/getting-started"
            className={({ isActive }) =>
              `transition-colors ${isActive ? "text-emerald-400 font-semibold" : "text-slate-300 hover:text-white"}`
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
            className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-900 border border-slate-700/70 text-slate-300 hover:text-emerald-300 hover:border-emerald-500/40 transition-colors flex items-center gap-1.5"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Health API</span>
          </a>
        </nav>

        {/* Action Controls & External GitHub Link */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/rovixjs/rovix"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-800 text-xs font-medium text-slate-300 hover:text-white transition-all shadow-sm"
          >
            <GitHubIcon className="w-4 h-4 text-slate-400" />
            <span>GitHub</span>
          </a>

          <Link
            to="/docs/getting-started"
            className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-xs font-semibold text-emerald-300 transition-colors"
          >
            <TerminalIcon className="w-3.5 h-3.5" />
            <span>Get Started</span>
          </Link>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white focus:outline-none"
          >
            {mobileMenuOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-800 bg-[#090D16] px-4 pt-3 pb-6 space-y-3">
          <nav className="flex flex-col space-y-2 text-sm font-medium">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-800 text-slate-200"
            >
              Home
            </Link>
            <Link
              to="/docs/getting-started"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg bg-emerald-500/10 text-emerald-300 font-semibold border border-emerald-500/20"
            >
              Documentation
            </Link>
            <Link
              to="/docs/overview"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-800 text-slate-200"
            >
              Chapter Index
            </Link>
            <a
              href="/#features"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-800 text-slate-200"
            >
              Features
            </a>
            <a
              href="/#architecture"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-800 text-slate-200"
            >
              Architecture
            </a>
            <a
              href="/api/health"
              target="_blank"
              rel="noreferrer"
              className="px-3 py-2 rounded-lg hover:bg-slate-800 text-emerald-400 font-mono text-xs flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>/api/health (JSON Status)</span>
            </a>
            <a
              href="https://github.com/rovixjs/rovix"
              target="_blank"
              rel="noreferrer"
              className="px-3 py-2 rounded-lg hover:bg-slate-800 text-slate-300 flex items-center gap-2"
            >
              <GitHubIcon className="w-4 h-4 text-slate-400" />
              <span>GitHub Repository</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
