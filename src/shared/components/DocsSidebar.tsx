import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router";
import { ALL_DOCS_SUMMARY } from "../docs-data.js";
import {
  ChevronDownIcon,
  TerminalIcon,
  LayersIcon,
  ShieldIcon,
  DatabaseIcon,
  BookOpenIcon,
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

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      try {
        if (typeof window.scrollTo === "function" && typeof window.matchMedia === "function") {
          window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
        }
      } catch {
        // Safe fallback
      }
      if (document.documentElement) document.documentElement.scrollTop = 0;
      if (document.body) document.body.scrollTop = 0;
    }
  };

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

  const handleParentClick = (section: string) => {
    toggleSection(section);
  };

  const handleChapterClick = () => {
    scrollToTop();
    onItemClick?.();
  };

  const isFiltering = filterQuery.trim().length > 0;
  const lowerFilter = filterQuery.toLowerCase().trim();

  return (
    <aside className={`w-72 shrink-0 select-none ${className}`}>
      {/* Quick Chapter Filter Input */}
      <div className="mb-5">
        <div className="relative">
          <input
            type="text"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder="Filter chapters..."
            className="w-full px-3.5 py-2 pl-9 pr-8 text-sm rounded-xl bg-[#F8F6F2] dark:bg-[#1E2128] border border-[#EAE7E1] dark:border-[#3B3F49] text-[#181A1F] dark:text-[#F5F2ED] placeholder-[#858A93] dark:placeholder-[#777D88] focus:outline-none focus:ring-2 focus:ring-[#D95D39]/30 focus:border-[#D95D39] transition-colors"
          />
          <span className="absolute left-3 top-2.5 text-[#858A93] dark:text-[#777D88] pointer-events-none">
            <BookOpenIcon className="w-4 h-4" />
          </span>
          {filterQuery && (
            <button
              type="button"
              onClick={() => setFilterQuery("")}
              className="absolute right-2.5 top-2.5 text-xs text-[#858A93] hover:text-[#181A1F] dark:hover:text-[#F5F2ED] focus:outline-none"
              aria-label="Clear filter"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      <div className="space-y-3">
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
          const isSectionActive = items.some(
            (item) => location.pathname === `/docs/${item.slug}`
          );

          return (
            <div key={section} className="space-y-0.5">
              {/* Parent Nav Item: Clicking anywhere toggles smooth collapse & expand */}
              <button
                type="button"
                onClick={() => handleParentClick(section)}
                aria-expanded={isExpanded}
                aria-label={isExpanded ? `Collapse ${section} section` : `Expand ${section} section`}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-colors duration-200 ${
                  isSectionActive
                    ? "bg-[#FDF1ED]/80 dark:bg-[#2D211E]/80 text-[#D95D39] dark:text-[#E47755]"
                    : "text-[#181A1F] dark:text-[#F5F2ED] hover:bg-[#F8F6F2] dark:hover:bg-[#232730]"
                } focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D95D39]/40 group`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <SectionIcon
                    className={`w-4 h-4 shrink-0 transition-colors ${
                      isSectionActive
                        ? "text-[#D95D39] dark:text-[#E47755]"
                        : "text-[#858A93] dark:text-[#777D88] group-hover:text-[#D95D39] dark:group-hover:text-[#E47755]"
                    }`}
                  />
                  <span
                    className={`text-xs uppercase tracking-wider truncate transition-colors ${
                      isSectionActive
                        ? "font-bold text-[#181A1F] dark:text-[#F5F2ED]"
                        : "font-semibold text-[#646A73] dark:text-[#A6A8B0] group-hover:text-[#181A1F] dark:group-hover:text-[#F5F2ED]"
                    }`}
                  >
                    {section}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <ChevronDownIcon
                    className={`w-3.5 h-3.5 text-[#858A93] dark:text-[#777D88] group-hover:text-[#D95D39] dark:group-hover:text-[#E47755] transition-transform duration-300 ease-in-out ${
                      isExpanded ? "rotate-0" : "-rotate-90"
                    }`}
                  />
                </div>
              </button>

              {/* Nested Chapter Links with Hardware-Accelerated Smooth Accordion Animation */}
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                  isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
                }`}
              >
                <div className="overflow-hidden">
                  <nav className="mt-1 space-y-0.5 ml-3 pl-3 border-l border-[#EAE7E1] dark:border-[#2E333F] py-0.5">
                    {items.map((item) => (
                      <NavLink
                        key={item.slug}
                        to={`/docs/${item.slug}`}
                        onClick={handleChapterClick}
                        className={({ isActive }) =>
                          `group flex items-center justify-between px-3 py-2 text-sm rounded-xl transition-all ${
                            isActive
                              ? "bg-[#FDF1ED] dark:bg-[#342421] text-[#D95D39] dark:text-[#E47755] font-semibold border border-[#D95D39]/30 dark:border-[#D95D39]/40 shadow-xs"
                              : "text-[#646A73] dark:text-[#A6A8B0] hover:text-[#181A1F] dark:hover:text-[#F5F2ED] hover:bg-[#F8F6F2] dark:hover:bg-[#232730]"
                          }`
                        }
                      >
                        <span className="truncate">{item.title}</span>
                        {item.status === "preview" && (
                          <span className="text-[10px] uppercase font-mono font-medium px-1.5 py-0.5 rounded bg-[#FDF1ED] dark:bg-[#3A2724] text-[#D95D39] dark:text-[#E47755] border border-[#D95D39]/30 dark:border-[#D95D39]/40 ml-2 shrink-0">
                            preview
                          </span>
                        )}
                      </NavLink>
                    ))}
                  </nav>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
