import React, { useState } from "react";
import { Outlet, Link } from "react-router";
import { DocsSidebar } from "../components/DocsSidebar.js";
import { DocsSearch } from "../components/DocsSearch.js";
import { MenuIcon, CloseIcon, BookOpenIcon } from "../components/Icons.js";

export function DocsLayout() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Mobile Toolbar & Search Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-800">
        <div className="flex items-center justify-between w-full sm:w-auto gap-4">
          <div className="flex items-center gap-2 text-slate-300">
            <BookOpenIcon className="w-5 h-5 text-emerald-400" />
            <span className="font-bold text-sm sm:text-base text-white">Documentation</span>
          </div>

          <button
            type="button"
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-300 hover:text-white"
            aria-label="Toggle Docs Sidebar"
          >
            {mobileSidebarOpen ? <CloseIcon className="w-4 h-4" /> : <MenuIcon className="w-4 h-4" />}
            <span>Menu</span>
          </button>
        </div>

        {/* Functional Search Bar */}
        <DocsSearch />
      </div>

      <div className="flex gap-10 items-start">
        {/* Desktop Sticky Sidebar */}
        <DocsSidebar className="hidden lg:block sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2" />

        {/* Mobile Sidebar Modal Drawer */}
        {mobileSidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex">
            <div className="w-72 bg-[#0A0E1A] h-full p-6 overflow-y-auto border-r border-slate-800 shadow-2xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <span className="font-bold text-sm text-white">Documentation Topics</span>
                <button
                  type="button"
                  onClick={() => setMobileSidebarOpen(false)}
                  className="p-1 text-slate-400 hover:text-white"
                >
                  <CloseIcon className="w-5 h-5" />
                </button>
              </div>
              <DocsSidebar onItemClick={() => setMobileSidebarOpen(false)} />
            </div>
            <div className="flex-1" onClick={() => setMobileSidebarOpen(false)} />
          </div>
        )}

        {/* Main Documentation Page Content */}
        <article className="flex-1 min-w-0 max-w-4xl pb-16">
          <Outlet />
        </article>
      </div>
    </div>
  );
}
