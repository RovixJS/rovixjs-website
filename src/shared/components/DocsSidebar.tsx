import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { ALL_DOCS_SUMMARY } from "../docs-index.js";
import type { DocNavSummary } from "../types.js";
import { ChevronDownIcon, ChevronRightIcon } from "./Icons.js";

interface SectionGroup {
  id: string;
  label: string;
  items: DocNavSummary[];
}

const SECTION_ORDER = [
  "Introduction",
  "Getting Started",
  "Core Concepts",
  "Programming Styles",
  "HTTP & Routing",
  "Validation & Security",
  "Database",
  "Observability",
  "CLI & Tooling",
  "Tutorials",
  "Operations",
  "API Reference",
];

function buildSections(): SectionGroup[] {
  const bySection = new Map<string, DocNavSummary[]>();
  for (const item of ALL_DOCS_SUMMARY) {
    const list = bySection.get(item.section) ?? [];
    list.push(item);
    bySection.set(item.section, list);
  }
  const ordered: SectionGroup[] = [];
  for (const sec of SECTION_ORDER) {
    const items = bySection.get(sec);
    if (items && items.length > 0) {
      ordered.push({
        id: sec.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        label: sec,
        items,
      });
    }
  }
  return ordered;
}

const DOC_SECTIONS = buildSections();

export interface DocsSidebarProps {
  onItemClick?: () => void;
  className?: string;
}

export function DocsSidebar({ onItemClick, className = "" }: DocsSidebarProps) {
  const { topic } = useParams();
  const activeSlug = topic || "overview";

  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});

  // Auto-expand the section matching the currently active doc
  useEffect(() => {
    const matchingGroup = DOC_SECTIONS.find((sec) =>
      sec.items.some((item) => item.slug === activeSlug),
    );
    if (matchingGroup) {
      setCollapsedSections((prev) =>
        prev[matchingGroup.id] ? { ...prev, [matchingGroup.id]: false } : prev,
      );
    }
  }, [activeSlug]);

  const toggleSection = (id: string) => {
    setCollapsedSections((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <aside className={`select-none ${className || "w-full"}`} aria-label="Documentation Navigation">
      <nav className="space-y-4">
        {DOC_SECTIONS.map((section) => {
          const isCollapsed = collapsedSections[section.id] === true;

          return (
            <div key={section.id} className="space-y-1.5">
              <button
                type="button"
                onClick={() => toggleSection(section.id)}
                aria-expanded={!isCollapsed}
                aria-controls={`sidebar-group-${section.id}`}
                className="w-full flex items-center justify-between px-3 py-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#646A73] dark:text-[#A6A8B0] hover:text-[#181A1F] dark:hover:text-[#F5F2ED] rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D95D39]/50 transition-colors cursor-pointer"
              >
                <span>{section.label}</span>
                {isCollapsed ? (
                  <ChevronRightIcon className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <ChevronDownIcon className="w-3.5 h-3.5 shrink-0" />
                )}
              </button>

              {!isCollapsed && (
                <ul id={`sidebar-group-${section.id}`} className="space-y-1 pl-1">
                  {section.items.map((item) => {
                    const isActive = activeSlug === item.slug;
                    return (
                      <li key={item.slug}>
                        <Link
                          to={`/docs/${item.slug}`}
                          onClick={onItemClick}
                          aria-current={isActive ? "page" : undefined}
                          className={`block px-3 py-2 text-sm rounded-xl transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D95D39]/50 ${
                            isActive
                              ? "bg-[#FDF1ED] dark:bg-[#3A2724] text-[#D95D39] dark:text-[#E47755] font-semibold border border-[#D95D39]/25 dark:border-[#D95D39]/40 shadow-xs"
                              : "text-[#646A73] dark:text-[#A6A8B0] hover:text-[#181A1F] dark:hover:text-[#F5F2ED] hover:bg-[#FAF8F5] dark:hover:bg-[#262A33] font-medium"
                          }`}
                        >
                          {item.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
