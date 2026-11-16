import React from "react";
import { Link } from "react-router";

export function NotFoundPage() {
  return (
    <div className="py-24 px-4 text-center max-w-xl mx-auto space-y-6">
      <div className="text-6xl font-black text-emerald-400 font-mono">404</div>
      <h1 className="text-3xl font-extrabold text-white">Page Not Found</h1>
      <p className="text-sm text-slate-400 leading-relaxed">
        The route or documentation topic you requested could not be located in RovixJS.
      </p>
      <div className="pt-4 flex items-center justify-center gap-4">
        <Link
          to="/"
          className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm transition-all"
        >
          Return Home
        </Link>
        <Link
          to="/docs/getting-started"
          className="px-6 py-2.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-600 text-slate-200 text-xs sm:text-sm transition-all"
        >
          View Documentation
        </Link>
      </div>
    </div>
  );
}
