import React, { useState, useRef, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router";
import {
  MenuIcon,
  CloseIcon,
  GitHubIcon,
  TerminalIcon,
  ChevronDownIcon,
  ZapIcon,
  LayersIcon,
  ShieldIcon,
  DatabaseIcon,
  BookOpenIcon,
  NetworkIcon,
  RovixLogo,
} from "./Icons.js";
import { ThemeSwitcher, MobileThemeSegmented } from "./ThemeSwitcher.js";

interface DropdownItem {
  to: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  isExternal?: boolean;
}

const GUIDES_ITEMS: DropdownItem[] = [
  {
    to: "/docs/core-concepts",
    title: "Zero-Decorator DI",
    description: "Pure constructor injection tokens without metadata",
    icon: LayersIcon,
  },
  {
    to: "/docs/http-and-routing",
    title: "Dual Radix Router",
    description: "Sub-microsecond resolution for static & dynamic routes",
    icon: ZapIcon,
  },
  {
    to: "/docs/application-lifecycle",
    title: "Application Lifecycle",
    description: "Deterministic boot, register, and graceful shutdown",
    icon: NetworkIcon,
  },
  {
    to: "/docs/security",
    title: "Security Suite",
    description: "Per-request CSP noncing, CIDR trust, rate limiting",
    icon: ShieldIcon,
  },
  {
    to: "/docs/database-integration",
    title: "Database Ecosystem",
    description: "First-party Drizzle ORM bindings & health registry",
    icon: DatabaseIcon,
  },
];

const ECOSYSTEM_ITEMS: DropdownItem[] = [
  {
    to: "/docs/overview",
    title: "Modular Packages",
    description: "Explore the @rovixjs/* decoupled internal ecosystem",
    icon: BookOpenIcon,
  },
  {
    to: "/docs/installation",
    title: "CLI Generator",
    description: "Scaffold ready-to-run projects in seconds with npx",
    icon: TerminalIcon,
  },
  {
    to: "/docs/configuration",
    title: "Configuration Engine",
    description: "Validated environment variables & secret shielding",
    icon: LayersIcon,
  },
  {
    to: "/api/health",
    title: "Health Telemetry API",
    description: "Inspect live JSON runtime telemetry & uptime",
    icon: ZapIcon,
    isExternal: true,
  },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"guides" | "ecosystem" | null>(null);
  const location = useLocation();

  const guidesTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const ecosystemTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  // Click outside listener for dropdowns
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as HTMLElement;
      if (!target.closest("[data-navbar-dropdown]")) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleDropdownHover = (menu: "guides" | "ecosystem", isOpen: boolean) => {
    const timeoutRef = menu === "guides" ? guidesTimeoutRef : ecosystemTimeoutRef;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    if (isOpen) {
      setOpenDropdown(menu);
    } else {
      timeoutRef.current = setTimeout(() => {
        setOpenDropdown((current) => (current === menu ? null : current));
      }, 150);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/90 dark:bg-[#090A0D]/90 border-b border-slate-200/80 dark:border-[#222933] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo with Official Roadrunner Mark */}
        <Link
          to="/"
          className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-blue-500/40 rounded-xl p-1"
        >
          <div className="w-11 h-11 rounded-xl bg-slate-950 dark:bg-[#07090D] border border-slate-800/80 dark:border-[#222933] flex items-center justify-center p-1 shadow-sm group-hover:border-blue-500/50 group-hover:shadow-blue-500/20 group-hover:scale-105 transition-all">
            <RovixLogo className="w-full h-full object-contain" />
          </div>
          <div className="flex items-center gap-2.5">
            <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-slate-900 dark:text-[#EDEDEF] group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              Rovix<span className="text-blue-600 dark:text-blue-400">JS</span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 font-mono text-xs px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800/60 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
              v1.0.0
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links & Polished Dropdown Menus */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2 text-base font-medium">
          {/* Home Link */}
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `px-3.5 py-2 rounded-xl transition-all ${
                isActive
                  ? "text-blue-600 dark:text-blue-400 font-semibold bg-blue-50/70 dark:bg-blue-950/30"
                  : "text-slate-600 dark:text-[#B0B8C4] hover:text-slate-900 dark:hover:text-[#EDEDEF] hover:bg-slate-100 dark:hover:bg-[#151B22]"
              }`
            }
          >
            Home
          </NavLink>

          {/* Documentation Direct Link */}
          <NavLink
            to="/docs/getting-started"
            className={({ isActive }) =>
              `px-3.5 py-2 rounded-xl transition-all ${
                isActive
                  ? "text-blue-600 dark:text-blue-400 font-semibold bg-blue-50/70 dark:bg-blue-950/30"
                  : "text-slate-600 dark:text-[#B0B8C4] hover:text-slate-900 dark:hover:text-[#EDEDEF] hover:bg-slate-100 dark:hover:bg-[#151B22]"
              }`
            }
          >
            Documentation
          </NavLink>

          {/* Guides & Architecture Dropdown */}
          <div
            data-navbar-dropdown
            className="relative"
            onMouseEnter={() => handleDropdownHover("guides", true)}
            onMouseLeave={() => handleDropdownHover("guides", false)}
          >
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === "guides" ? null : "guides")}
              aria-expanded={openDropdown === "guides"}
              aria-haspopup="true"
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl transition-all ${
                openDropdown === "guides" || location.pathname.startsWith("/docs/core-concepts")
                  ? "text-blue-600 dark:text-blue-400 font-semibold bg-blue-50/70 dark:bg-blue-950/30"
                  : "text-slate-600 dark:text-[#B0B8C4] hover:text-slate-900 dark:hover:text-[#EDEDEF] hover:bg-slate-100 dark:hover:bg-[#151B22]"
              }`}
            >
              <span>Guides</span>
              <ChevronDownIcon
                className={`w-4 h-4 transition-transform duration-200 ${
                  openDropdown === "guides" ? "rotate-180 text-blue-600 dark:text-blue-400" : "text-slate-400"
                }`}
              />
            </button>

            {/* Guides Dropdown Menu Pane */}
            {openDropdown === "guides" && (
              <div className="absolute top-full left-0 mt-1.5 w-84 p-2.5 rounded-2xl bg-white dark:bg-[#0F1318] border border-slate-200 dark:border-[#222933] shadow-2xl z-50 animate-fadeIn">
                <div className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-[#727D8C]">
                  Architecture &amp; Guides
                </div>
                <div className="space-y-1 mt-1">
                  {GUIDES_ITEMS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-[#151B22] transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-[#1C232C] border border-blue-100 dark:border-[#303A48] flex items-center justify-center shrink-0 mt-0.5 group-hover:border-blue-400/40">
                        <item.icon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-base font-semibold text-slate-800 dark:text-[#EDEDEF] group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {item.title}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-[#727D8C] leading-snug line-clamp-1">
                          {item.description}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* API Reference & Ecosystem Dropdown */}
          <div
            data-navbar-dropdown
            className="relative"
            onMouseEnter={() => handleDropdownHover("ecosystem", true)}
            onMouseLeave={() => handleDropdownHover("ecosystem", false)}
          >
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === "ecosystem" ? null : "ecosystem")}
              aria-expanded={openDropdown === "ecosystem"}
              aria-haspopup="true"
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl transition-all ${
                openDropdown === "ecosystem" || location.pathname.startsWith("/docs/http-and-routing")
                  ? "text-blue-600 dark:text-blue-400 font-semibold bg-blue-50/70 dark:bg-blue-950/30"
                  : "text-slate-600 dark:text-[#B0B8C4] hover:text-slate-900 dark:hover:text-[#EDEDEF] hover:bg-slate-100 dark:hover:bg-[#151B22]"
              }`}
            >
              <span>API Reference</span>
              <ChevronDownIcon
                className={`w-4 h-4 transition-transform duration-200 ${
                  openDropdown === "ecosystem" ? "rotate-180 text-blue-600 dark:text-blue-400" : "text-slate-400"
                }`}
              />
            </button>

            {/* Ecosystem Dropdown Menu Pane */}
            {openDropdown === "ecosystem" && (
              <div className="absolute top-full left-0 mt-1.5 w-84 p-2.5 rounded-2xl bg-white dark:bg-[#0F1318] border border-slate-200 dark:border-[#222933] shadow-2xl z-50 animate-fadeIn">
                <div className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-[#727D8C]">
                  Reference &amp; Tooling
                </div>
                <div className="space-y-1 mt-1">
                  {ECOSYSTEM_ITEMS.map((item) =>
                    item.isExternal ? (
                      <a
                        key={item.to}
                        href={item.to}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-[#151B22] transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-[#1C232C] border border-blue-100 dark:border-[#303A48] flex items-center justify-center shrink-0 mt-0.5 group-hover:border-blue-400/40">
                          <item.icon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-base font-semibold text-slate-800 dark:text-[#EDEDEF] group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex items-center gap-1.5">
                            <span>{item.title}</span>
                            <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-normal">
                              live
                            </span>
                          </div>
                          <div className="text-xs text-slate-500 dark:text-[#727D8C] leading-snug line-clamp-1">
                            {item.description}
                          </div>
                        </div>
                      </a>
                    ) : (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-[#151B22] transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-[#1C232C] border border-blue-100 dark:border-[#303A48] flex items-center justify-center shrink-0 mt-0.5 group-hover:border-blue-400/40">
                          <item.icon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-base font-semibold text-slate-800 dark:text-[#EDEDEF] group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {item.title}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-[#727D8C] leading-snug line-clamp-1">
                            {item.description}
                          </div>
                        </div>
                      </Link>
                    )
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Telemetry Indicator */}
          <a
            href="/api/health"
            target="_blank"
            rel="noreferrer"
            title="Inspect Live Server Telemetry"
            className="hidden xl:flex text-sm font-mono px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#151B22] border border-slate-200 dark:border-[#222933] text-slate-600 dark:text-[#B0B8C4] hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-200 dark:hover:border-blue-800/60 transition-colors items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Health API</span>
          </a>
        </nav>

        {/* Action Controls, Theme Switcher & External Links */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          {/* Functional Theme Switcher (Required for Theme Tests) */}
          <ThemeSwitcher />

          {/* GitHub Repository Link */}
          <a
            href="https://github.com/rovixjs/rovix"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Repository"
            className="hidden lg:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-[#151B22] hover:bg-slate-50 dark:hover:bg-[#1C232C] border border-slate-200 dark:border-[#222933] text-base font-medium text-slate-700 dark:text-[#B0B8C4] hover:text-slate-900 dark:hover:text-[#EDEDEF] transition-all shadow-xs"
          >
            <GitHubIcon className="w-5 h-5 text-slate-600 dark:text-slate-400" />
            <span>GitHub</span>
          </a>

          {/* Get Started Button */}
          <Link
            to="/docs/getting-started"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-base font-semibold transition-all shadow-sm hover:shadow hover:-translate-y-0.5 active:translate-y-0"
          >
            <TerminalIcon className="w-4 h-4" />
            <span>Get Started</span>
          </Link>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2.5 rounded-xl bg-white dark:bg-[#151B22] border border-slate-200 dark:border-[#222933] text-slate-700 dark:text-[#EDEDEF] hover:text-slate-900 hover:bg-slate-50 dark:hover:bg-[#1C232C] focus:outline-none focus:ring-2 focus:ring-blue-500/40"
          >
            {mobileMenuOpen ? <CloseIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 dark:border-[#222933] bg-white dark:bg-[#0F1318] px-5 pt-4 pb-7 space-y-4 shadow-xl animate-fadeIn">
          {/* Mobile Theme Segmented Controller */}
          <MobileThemeSegmented className="pb-3 border-b border-slate-100 dark:border-[#222933]" />

          <nav className="flex flex-col space-y-1.5 text-base font-medium">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-[#151B22] text-slate-800 dark:text-[#EDEDEF]"
            >
              Home
            </Link>
            <Link
              to="/docs/getting-started"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 font-semibold border border-blue-200 dark:border-blue-800/60"
            >
              Documentation
            </Link>
            <Link
              to="/docs/core-concepts"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-[#151B22] text-slate-700 dark:text-[#B0B8C4]"
            >
              Guides &amp; Core Concepts
            </Link>
            <Link
              to="/docs/http-and-routing"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-[#151B22] text-slate-700 dark:text-[#B0B8C4]"
            >
              API Reference
            </Link>
            <Link
              to="/docs/overview"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-[#151B22] text-slate-700 dark:text-[#B0B8C4]"
            >
              Documentation Index
            </Link>
            <a
              href="/api/health"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-[#151B22] text-blue-700 dark:text-blue-400 font-mono flex items-center gap-2"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span>/api/health (JSON Telemetry)</span>
            </a>
            <a
              href="https://github.com/rovixjs/rovix"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-[#151B22] text-slate-700 dark:text-[#B0B8C4] flex items-center gap-2.5"
            >
              <GitHubIcon className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              <span>GitHub Repository</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
