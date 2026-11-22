import React, { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { DocsSidebar } from "../components/DocsSidebar.js";
import { DocsSearch } from "../components/DocsSearch.js";
import { MenuIcon, CloseIcon, BookOpenIcon } from "../components/Icons.js";

export function DocsLayout() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const location = useLocation();

  // Close mobile sidebar on route change
  useEffect(() => {
    setMobileSidebarOpen(false);
  }, [location.pathname]);

  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && mobileSidebarOpen) {
        setMobileSidebarOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileSidebarOpen]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Documentation Sub-Header & Search Toolbar */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-5 pb-7 mb-8 border-b border-slate-200 dark:border-[#222933]">
        <div className="flex items-center justify-between w-full lg:w-auto gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-blue-50 dark:bg-[#151B22] border border-blue-100 dark:border-[#303A48] flex items-center justify-center shadow-2xs">
              <BookOpenIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <span className="font-bold text-lg text-slate-900 dark:text-[#EDEDEF] block leading-tight">
                Documentation
              </span>
              <span className="text-sm text-slate-500 dark:text-[#B0B8C4] block">
                Official RovixJS Architecture &amp; Developer Guides
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="lg:hidden flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-[#151B22] border border-slate-200 dark:border-[#222933] text-sm font-medium text-slate-700 dark:text-[#EDEDEF] hover:bg-slate-50 dark:hover:bg-[#1C232C] shadow-2xs"
            aria-label="Toggle Docs Sidebar"
          >
            {mobileSidebarOpen ? <CloseIcon className="w-4 h-4" /> : <MenuIcon className="w-4 h-4" />}
            <span>Chapters</span>
          </button>
        </div>

        {/* Functional Search Bar */}
        <DocsSearch />
      </div>

      <div className="flex gap-10 lg:gap-12 items-start">
        {/* Desktop Sticky Sidebar (NestJS / Fastify Style) */}
        <DocsSidebar className="hidden lg:block sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-3 scrollbar-thin" />

        {/* Mobile Sidebar Modal Drawer */}
        {mobileSidebarOpen && (
          <div
            className="lg:hidden fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex animate-fadeIn"
            role="dialog"
            aria-modal="true"
            aria-label="Documentation Navigation"
          >
            <div className="w-80 max-w-[85vw] bg-white dark:bg-[#0F1318] h-full p-6 overflow-y-auto border-r border-slate-200 dark:border-[#222933] shadow-2xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-[#222933]">
                <div className="flex items-center gap-2 font-bold text-base text-slate-900 dark:text-[#EDEDEF]">
                  <BookOpenIcon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>Documentation Topics</span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileSidebarOpen(false)}
                  className="p-1.5 text-slate-500 dark:text-[#B0B8C4] hover:text-slate-800 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-[#151B22]"
                  aria-label="Close sidebar"
                >
                  <CloseIcon className="w-5 h-5" />
                </button>
              </div>
              <DocsSidebar onItemClick={() => setMobileSidebarOpen(false)} />
            </div>
            <div
              className="flex-1 cursor-pointer"
              onClick={() => setMobileSidebarOpen(false)}
              aria-label="Dismiss sidebar"
            />
          </div>
        )}

        {/* Main Documentation Page Content Container */}
        <article className="flex-1 min-w-0 max-w-4xl pb-20">
          <Outlet />
        </article>
      </div>
    </div>
  );
}
