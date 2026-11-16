import React from "react";
import { NavLink } from "react-router";
import { ALL_DOCS_SUMMARY } from "../docs-data.js";

const SECTIONS = [
  "Getting Started",
  "Architecture & Lifecycle",
  "HTTP & Security",
  "Data & Operations",
];

export interface DocsSidebarProps {
  onItemClick?: () => void;
  className?: string;
}

export function DocsSidebar({ onItemClick, className = "" }: DocsSidebarProps) {
  return (
    <aside className={`w-64 shrink-0 space-y-6 ${className}`}>
      {SECTIONS.map((section) => {
        const items = ALL_DOCS_SUMMARY.filter((d) => d.section === section);
        if (items.length === 0) return null;

        return (
          <div key={section} className="space-y-1.5">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3">
              {section}
            </h3>
            <nav className="space-y-0.5">
              {items.map((item) => (
                <NavLink
                  key={item.slug}
                  to={`/docs/${item.slug}`}
                  onClick={onItemClick}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-2 text-xs sm:text-[13px] rounded-lg transition-colors ${
                      isActive
                        ? "bg-emerald-500/15 text-emerald-300 font-semibold border-l-2 border-emerald-400"
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                    }`
                  }
                >
                  <span className="truncate">{item.title}</span>
                  {item.status === "preview" && (
                    <span className="text-[9px] uppercase font-mono px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      preview
                    </span>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>
        );
      })}
    </aside>
  );
}
