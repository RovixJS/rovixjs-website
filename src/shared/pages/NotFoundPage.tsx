import React from "react";
import { Link } from "react-router";

export function NotFoundPage() {
  return (
    <div className="py-28 px-4 text-center max-w-xl mx-auto space-y-6">
      <div className="p-8 rounded-3xl bg-white dark:bg-[#0F1318] border border-slate-200 dark:border-[#222933] shadow-sm space-y-4">
        <div className="text-7xl font-black text-blue-600 dark:text-blue-400 font-mono">404</div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-[#EDEDEF]">Page Not Found</h1>
        <p className="text-lg text-slate-600 dark:text-[#B0B8C4] leading-relaxed">
          The route or documentation topic you requested could not be located in RovixJS.
        </p>
      </div>
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link
          to="/"
          className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-semibold text-base shadow-sm hover:shadow transition-all"
        >
          Return Home
        </Link>
        <Link
          to="/docs/getting-started"
          className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white dark:bg-[#151B22] border border-slate-200 dark:border-[#222933] hover:bg-slate-50 dark:hover:bg-[#1C232C] text-slate-700 dark:text-[#EDEDEF] text-base font-semibold transition-all shadow-xs"
        >
          View Documentation
        </Link>
      </div>
    </div>
  );
}
