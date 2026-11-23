import React from "react";
import { Link } from "react-router";

export function NotFoundPage() {
  return (
    <div className="py-28 px-4 text-center max-w-xl mx-auto space-y-6">
      <div className="p-8 rounded-3xl bg-white dark:bg-[#262A33] border border-[#EAE7E1] dark:border-[#3B3F49] shadow-soft space-y-4">
        <div className="text-7xl font-black text-[#D95D39] dark:text-[#E47755] font-mono">404</div>
        <h1 className="text-3xl font-extrabold text-[#181A1F] dark:text-[#F5F2ED]">Page Not Found</h1>
        <p className="text-lg text-[#646A73] dark:text-[#A6A8B0] leading-relaxed">
          The route or documentation topic you requested could not be located in RovixJS.
        </p>
      </div>
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link
          to="/"
          className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#D95D39] hover:bg-[#B84625] dark:bg-[#D95D39] dark:hover:bg-[#E47755] text-white font-semibold text-base shadow-soft hover:shadow-glow transition-all"
        >
          Return Home
        </Link>
        <Link
          to="/docs/getting-started"
          className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white dark:bg-[#262A33] border border-[#EAE7E1] dark:border-[#3B3F49] hover:bg-[#F8F6F2] dark:hover:bg-[#30343E] text-[#181A1F] dark:text-[#F5F2ED] text-base font-semibold transition-all shadow-xs"
        >
          View Documentation
        </Link>
      </div>
    </div>
  );
}
