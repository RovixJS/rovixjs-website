import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router";
import {
  MenuIcon,
  CloseIcon,
  GitHubIcon,
  TerminalIcon,
  RovixLogo,
} from "./Icons.js";
import { ThemeSwitcher, MobileThemeSegmented } from "./ThemeSwitcher.js";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/95 dark:bg-[#181A1F]/95 border-b border-[#EAE7E1] dark:border-[#3B3F49] transition-colors duration-200 shadow-soft">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo with Official Roadrunner Mark */}
        <Link
          to="/"
          className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-[#D95D39]/40 rounded-xl p-1"
        >
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-white to-[#FDF1ED] dark:from-[#262A33] dark:to-[#1E2128] border border-[#EAE7E1] dark:border-[#3B3F49] flex items-center justify-center p-1.5 shadow-soft group-hover:border-[#D95D39]/60 group-hover:shadow-glow group-hover:scale-105 transition-all duration-300">
            <RovixLogo className="w-full h-full" />
          </div>
          <div className="flex items-center gap-2.5">
            <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-[#181A1F] dark:text-[#F5F2ED] group-hover:text-[#D95D39] dark:group-hover:text-[#E47755] transition-colors">
              Rovix<span className="text-[#D95D39]">JS</span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-0.5 rounded-full bg-[#FDF1ED] dark:bg-[#3A2724] text-[#D95D39] dark:text-[#E47755] border border-[#D95D39]/30 dark:border-[#D95D39]/40 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D95D39] dark:bg-[#E47755]" />
              preview
            </span>
          </div>
        </Link>

        {/* Clean, Essential Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1.5 xl:gap-3 text-base font-medium">
          <NavLink
            to="/docs/getting-started"
            className={({ isActive }) =>
              `px-3.5 py-2 rounded-xl transition-all ${
                isActive
                  ? "text-[#D95D39] dark:text-[#E47755] font-semibold bg-[#FDF1ED] dark:bg-[#3A2724]"
                  : "text-[#646A73] dark:text-[#A6A8B0] hover:text-[#181A1F] dark:hover:text-[#F5F2ED] hover:bg-[#F8F6F2] dark:hover:bg-[#262A33]"
              }`
            }
          >
            Documentation
          </NavLink>

          <NavLink
            to="/docs/core-concepts"
            className={({ isActive }) =>
              `px-3.5 py-2 rounded-xl transition-all ${
                isActive
                  ? "text-[#D95D39] dark:text-[#E47755] font-semibold bg-[#FDF1ED] dark:bg-[#3A2724]"
                  : "text-[#646A73] dark:text-[#A6A8B0] hover:text-[#181A1F] dark:hover:text-[#F5F2ED] hover:bg-[#F8F6F2] dark:hover:bg-[#262A33]"
              }`
            }
          >
            Guides
          </NavLink>

          <Link
            to="/#architecture"
            className="px-3.5 py-2 rounded-xl transition-all text-[#646A73] dark:text-[#A6A8B0] hover:text-[#181A1F] dark:hover:text-[#F5F2ED] hover:bg-[#F8F6F2] dark:hover:bg-[#262A33]"
          >
            Architecture
          </Link>

          <NavLink
            to="/docs/overview"
            className={({ isActive }) =>
              `px-3.5 py-2 rounded-xl transition-all ${
                isActive
                  ? "text-[#D95D39] dark:text-[#E47755] font-semibold bg-[#FDF1ED] dark:bg-[#3A2724]"
                  : "text-[#646A73] dark:text-[#A6A8B0] hover:text-[#181A1F] dark:hover:text-[#F5F2ED] hover:bg-[#F8F6F2] dark:hover:bg-[#262A33]"
              }`
            }
          >
            Ecosystem
          </NavLink>
        </nav>

        {/* Action Controls, Theme Switcher & GitHub CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          {/* Functional Theme Switcher (Required for Theme Tests) */}
          <ThemeSwitcher />

          {/* GitHub Repository Link */}
          <a
            href="https://github.com/RovixJS/rovixjs"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Repository"
            className="hidden lg:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-[#262A33] hover:bg-[#F8F6F2] dark:hover:bg-[#30343E] border border-[#EAE7E1] dark:border-[#3B3F49] text-base font-medium text-[#181A1F] dark:text-[#F5F2ED] hover:text-[#D95D39] dark:hover:text-[#E47755] transition-all shadow-xs"
          >
            <GitHubIcon className="w-5 h-5 text-[#646A73] dark:text-[#A6A8B0]" />
            <span>GitHub</span>
          </a>

          {/* Get Started Button */}
          <Link
            to="/docs/getting-started"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#D95D39] hover:bg-[#B84625] dark:bg-[#D95D39] dark:hover:bg-[#E47755] text-white text-base font-semibold transition-all shadow-soft hover:shadow-glow hover:-translate-y-0.5 active:translate-y-0"
          >
            <TerminalIcon className="w-4 h-4" />
            <span>Get Started</span>
          </Link>

          {/* Mobile / Tablet Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2.5 rounded-xl bg-white dark:bg-[#262A33] border border-[#EAE7E1] dark:border-[#3B3F49] text-[#181A1F] dark:text-[#F5F2ED] hover:bg-[#F8F6F2] dark:hover:bg-[#30343E] focus:outline-none focus:ring-2 focus:ring-[#D95D39]/40"
          >
            {mobileMenuOpen ? (
              <CloseIcon className="w-6 h-6" />
            ) : (
              <MenuIcon className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Clean Mobile & Tablet Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-[#EAE7E1] dark:border-[#3B3F49] bg-white dark:bg-[#181A1F] px-5 pt-4 pb-7 space-y-4 shadow-xl animate-fadeIn">
          {/* Mobile Theme Segmented Controller */}
          <MobileThemeSegmented className="pb-3 border-b border-[#EAE7E1] dark:border-[#3B3F49]" />

          <nav className="flex flex-col space-y-1.5 text-base font-medium">
            <Link
              to="/docs/getting-started"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl bg-[#FDF1ED] dark:bg-[#3A2724] text-[#D95D39] dark:text-[#E47755] font-semibold border border-[#D95D39]/30 dark:border-[#D95D39]/40"
            >
              Documentation
            </Link>
            <Link
              to="/docs/core-concepts"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl hover:bg-[#F8F6F2] dark:hover:bg-[#262A33] text-[#646A73] dark:text-[#A6A8B0]"
            >
              Guides &amp; Architecture
            </Link>
            <Link
              to="/#architecture"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl hover:bg-[#F8F6F2] dark:hover:bg-[#262A33] text-[#646A73] dark:text-[#A6A8B0]"
            >
              Request Lifecycle
            </Link>
            <Link
              to="/docs/overview"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl hover:bg-[#F8F6F2] dark:hover:bg-[#262A33] text-[#646A73] dark:text-[#A6A8B0]"
            >
              Ecosystem Packages
            </Link>
            <a
              href="https://github.com/RovixJS/rovixjs"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-xl hover:bg-[#F8F6F2] dark:hover:bg-[#262A33] text-[#646A73] dark:text-[#A6A8B0] flex items-center gap-2.5"
            >
              <GitHubIcon className="w-5 h-5 text-[#858A93]" />
              <span>GitHub Repository</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
