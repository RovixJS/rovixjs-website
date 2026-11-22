import React from "react";
import { Link, useRouteError, isRouteErrorResponse } from "react-router";
import { NotFoundPage } from "./NotFoundPage.js";

export function ErrorBoundary() {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    if (error.status === 404) {
      return <NotFoundPage />;
    }

    return (
      <div className="py-28 px-4 max-w-xl mx-auto text-center space-y-6">
        <div className="p-8 rounded-3xl bg-white dark:bg-[#0F1318] border border-rose-200 dark:border-rose-900/60 shadow-sm text-slate-900 dark:text-[#EDEDEF] space-y-3">
          <div className="text-5xl font-black font-mono mb-2 text-rose-500">{error.status}</div>
          <h2 className="text-2xl font-bold">{error.statusText || "Request Error"}</h2>
          <p className="mt-3 text-base text-slate-600 dark:text-[#B0B8C4]">
            {typeof error.data === "string" ? error.data : "The requested resource could not be loaded."}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-semibold text-base shadow-sm hover:shadow transition-all"
          >
            Return Home
          </Link>
          <Link
            to="/docs/getting-started"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white dark:bg-[#151B22] border border-slate-200 dark:border-[#222933] text-slate-700 dark:text-[#EDEDEF] text-base font-semibold transition-all hover:bg-slate-50 dark:hover:bg-[#1C232C] shadow-xs"
          >
            Documentation
          </Link>
        </div>
      </div>
    );
  }

  const errMessage = error instanceof Error ? error.message : "An unexpected server error occurred.";

  return (
    <div className="py-28 px-4 max-w-xl mx-auto text-center space-y-6">
      <div className="p-8 rounded-3xl bg-white dark:bg-[#0F1318] border border-rose-200 dark:border-rose-900/60 shadow-sm text-slate-900 dark:text-[#EDEDEF] space-y-3">
        <div className="text-5xl font-black font-mono mb-2 text-rose-500">500</div>
        <h2 className="text-2xl font-bold">Internal Application Error</h2>
        <p className="mt-3 text-base text-slate-600 dark:text-[#B0B8C4] font-mono">{errMessage}</p>
      </div>
      <div className="flex items-center justify-center gap-4">
        <Link
          to="/"
          className="px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-semibold text-base shadow-sm hover:shadow transition-all"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
