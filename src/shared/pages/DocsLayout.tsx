import React, { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { DocsSidebar } from "../components/DocsSidebar.js";
import { DocsSearch } from "../components/DocsSearch.js";
import { MenuIcon, CloseIcon, BookOpenIcon } from "../components/Icons.js";

export function DocsLayout() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const location = useLocation();

  // Scroll to top smoothly and close mobile sidebar on route change
  useEffect(() => {
    setMobileSidebarOpen(false);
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
    <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-8 sm:py-10">
      {/* Documentation Sub-Header & Search Toolbar */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-5 pb-7 mb-8 border-b border-[#EAE7E1] dark:border-[#3B3F49]">
        <div className="flex items-center justify-between w-full lg:w-auto gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#FDF1ED] dark:bg-[#3A2724] border border-[#D95D39]/30 dark:border-[#D95D39]/40 flex items-center justify-center shadow-xs">
              <BookOpenIcon className="w-5 h-5 text-[#D95D39] dark:text-[#E47755]" />
            </div>
            <div>
              <span className="font-bold text-lg text-[#181A1F] dark:text-[#F5F2ED] block leading-tight">
                Documentation
              </span>
              <span className="text-sm text-[#646A73] dark:text-[#A6A8B0] block">
                Official RovixJS Architecture &amp; Developer Guides
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="lg:hidden flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-[#262A33] border border-[#EAE7E1] dark:border-[#3B3F49] text-sm font-medium text-[#181A1F] dark:text-[#F5F2ED] hover:bg-[#F8F6F2] dark:hover:bg-[#30343E] shadow-2xs"
            aria-label="Toggle Docs Sidebar"
          >
            {mobileSidebarOpen ? <CloseIcon className="w-4 h-4" /> : <MenuIcon className="w-4 h-4" />}
            <span>Chapters</span>
          </button>
        </div>

        {/* Functional Search Bar */}
        <DocsSearch />
      </div>

      <div className="flex gap-8 lg:gap-10 xl:gap-12 items-start">
        {/* Desktop Sticky Sidebar */}
        <DocsSidebar className="hidden lg:block w-64 xl:w-72 shrink-0 sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-3 scrollbar-thin" />

        {/* Mobile Sidebar Modal Drawer */}
        {mobileSidebarOpen && (
          <div
            className="lg:hidden fixed inset-0 z-50 bg-[#181A1F]/70 backdrop-blur-sm flex animate-fadeIn"
            role="dialog"
            aria-modal="true"
            aria-label="Documentation Navigation"
          >
            <div className="w-80 max-w-[85vw] bg-white dark:bg-[#181A1F] h-full p-6 overflow-y-auto border-r border-[#EAE7E1] dark:border-[#3B3F49] shadow-2xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#EAE7E1] dark:border-[#3B3F49]">
                <div className="flex items-center gap-2 font-bold text-base text-[#181A1F] dark:text-[#F5F2ED]">
                  <BookOpenIcon className="w-4 h-4 text-[#D95D39] dark:text-[#E47755]" />
                  <span>Documentation Topics</span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileSidebarOpen(false)}
                  className="p-1.5 text-[#858A93] dark:text-[#777D88] hover:text-[#181A1F] dark:hover:text-[#F5F2ED] rounded-lg hover:bg-[#F8F6F2] dark:hover:bg-[#262A33]"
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

        {/* Main Documentation Page Content Container - EXPANDED CONTAINER */}
        <article className="flex-1 min-w-0 pb-20">
          <Outlet />
        </article>
      </div>
    </div>
  );
}
