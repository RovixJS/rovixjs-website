import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router";
import { ALL_DOCS_SUMMARY } from "../docs-data.js";
import {
  ChevronDownIcon,
  ChevronRightIcon,
  TerminalIcon,
  LayersIcon,
  ShieldIcon,
  DatabaseIcon,
  BookOpenIcon,
  CheckIcon,
} from "./Icons.js";

interface SectionConfig {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
}

const SECTION_CONFIGS: SectionConfig[] = [
  {
    title: "Getting Started",
    icon: TerminalIcon,
  },
  {
    title: "Architecture & Lifecycle",
    icon: LayersIcon,
  },
  {
    title: "HTTP & Security",
    icon: ShieldIcon,
  },
  {
    title: "Data & Operations",
    icon: DatabaseIcon,
  },
];

export interface DocsSidebarProps {
  onItemClick?: () => void;
  className?: string;
}

export function DocsSidebar({ onItemClick, className = "" }: DocsSidebarProps) {
  const location = useLocation();
  const [filterQuery, setFilterQuery] = useState("");

  // All sections expanded by default for full discoverability
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    "Getting Started": true,
    "Architecture & Lifecycle": true,
    "HTTP & Security": true,
    "Data & Operations": true,
  });

  // Automatically expand the section of the currently active page if collapsed
  useEffect(() => {
    const currentSlug = location.pathname.replace(/^\/docs\/?/, "");
    if (currentSlug) {
      const activeDoc = ALL_DOCS_SUMMARY.find((d) => d.slug === currentSlug);
      if (activeDoc && !expandedSections[activeDoc.section]) {
        setExpandedSections((prev) => ({ ...prev, [activeDoc.section]: true }));
      }
    }
  }, [location.pathname]);

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const isFiltering = filterQuery.trim().length > 0;
  const lowerFilter = filterQuery.toLowerCase().trim();

  return (
    <aside className={`w-72 shrink-0 select-none ${className}`}>
      {/* Quick Chapter Filter Input (NestJS Doc Pattern) */}
      <div className="mb-5">
        <div className="relative">
          <input
            type="text"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder="Filter chapters..."
            className="w-full px-3.5 py-2 pl-9 text-sm rounded-xl bg-slate-100 dark:bg-[#12161E] border border-slate-200 dark:border-[#222933] text-slate-800 dark:text-[#EDEDEF] placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-colors"
          />
          <span className="absolute left-3 top-2.5 text-slate-400 dark:text-slate-500">
            <BookOpenIcon className="w-4 h-4" />
          </span>
          {filterQuery && (
            <button
              type="button"
              onClick={() => setFilterQuery("")}
              className="absolute right-2.5 top-2.5 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      <div className="space-y-4">
        {SECTION_CONFIGS.map(({ title: section, icon: SectionIcon }) => {
          let items = ALL_DOCS_SUMMARY.filter((d) => d.section === section);
          if (items.length === 0) return null;

          if (isFiltering) {
            items = items.filter(
              (d) =>
                d.title.toLowerCase().includes(lowerFilter) ||
                d.description.toLowerCase().includes(lowerFilter) ||
                d.slug.toLowerCase().includes(lowerFilter)
            );
            if (items.length === 0) return null;
          }

          const isExpanded = isFiltering || !!expandedSections[section];

          return (
            <div key={section} className="space-y-1">
              {/* Collapsible Section Header Button */}
              <button
                type="button"
                onClick={() => toggleSection(section)}
                aria-expanded={isExpanded}
                className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-left transition-colors hover:bg-slate-100 dark:hover:bg-[#151B22] focus:outline-none focus:ring-2 focus:ring-blue-500/40 group"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <SectionIcon className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                  <span className="text-xs font-bold tracking-wider uppercase text-slate-500 dark:text-[#727D8C] group-hover:text-slate-900 dark:group-hover:text-[#EDEDEF] truncate">
                    {section}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-xs font-mono px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-[#151B22] text-slate-400 dark:text-slate-500 border border-slate-200/60 dark:border-[#222933]">
                    {items.length}
                  </span>
                  <span className="text-slate-400 dark:text-slate-500 transition-transform duration-200">
                    {isExpanded ? (
                      <ChevronDownIcon className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    ) : (
                      <ChevronRightIcon className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                    )}
                  </span>
                </div>
              </button>

              {/* Nested Chapter Links with Active Indicator & Guide Line */}
              {isExpanded && (
                <nav className="space-y-0.5 ml-3 pl-3 border-l border-slate-200 dark:border-[#222933] py-1">
                  {items.map((item) => (
                    <NavLink
                      key={item.slug}
                      to={`/docs/${item.slug}`}
                      onClick={onItemClick}
                      className={({ isActive }) =>
                        `group flex items-center justify-between px-3 py-2 text-base rounded-xl transition-all relative ${
                          isActive
                            ? "bg-blue-50/90 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 font-semibold border-l-2 border-blue-600 dark:border-blue-400 -ml-[13px] pl-3.5 shadow-2xs"
                            : "text-slate-600 dark:text-[#B0B8C4] hover:text-slate-900 dark:hover:text-[#EDEDEF] hover:bg-slate-100/80 dark:hover:bg-[#151B22]"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <div className="flex items-center gap-2 truncate">
                            {isActive ? (
                              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 shrink-0" />
                            ) : (
                              <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600 group-hover:bg-slate-400 dark:group-hover:bg-slate-500 shrink-0" />
                            )}
                            <span className="truncate">{item.title}</span>
                          </div>
                          {item.status === "preview" && (
                            <span className="text-xs uppercase font-mono px-1.5 py-0.5 rounded bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/60 ml-2 shrink-0">
                              preview
                            </span>
                          )}
                        </>
                      )}
                    </NavLink>
                  ))}
                </nav>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
