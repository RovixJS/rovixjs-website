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
        <div className="p-8 rounded-3xl bg-white dark:bg-[#262A33] border border-rose-200 dark:border-rose-900/60 shadow-soft text-[#181A1F] dark:text-[#F5F2ED] space-y-3">
          <div className="text-5xl font-black font-mono mb-2 text-rose-500">{error.status}</div>
          <h2 className="text-2xl font-bold">{error.statusText || "Request Error"}</h2>
          <p className="mt-3 text-base text-[#646A73] dark:text-[#A6A8B0]">
            {typeof error.data === "string" ? error.data : "The requested resource could not be loaded."}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#D95D39] hover:bg-[#B84625] dark:bg-[#D95D39] dark:hover:bg-[#E47755] text-white font-semibold text-base shadow-soft hover:shadow-glow transition-all"
          >
            Return Home
          </Link>
          <Link
            to="/docs/getting-started"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white dark:bg-[#262A33] border border-[#EAE7E1] dark:border-[#3B3F49] text-[#181A1F] dark:text-[#F5F2ED] text-base font-semibold transition-all hover:bg-[#F8F6F2] dark:hover:bg-[#30343E] shadow-xs"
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
      <div className="p-8 rounded-3xl bg-white dark:bg-[#262A33] border border-rose-200 dark:border-rose-900/60 shadow-soft text-[#181A1F] dark:text-[#F5F2ED] space-y-3">
        <div className="text-5xl font-black font-mono mb-2 text-rose-500">500</div>
        <h2 className="text-2xl font-bold">Internal Application Error</h2>
        <p className="mt-3 text-base text-[#646A73] dark:text-[#A6A8B0] font-mono">{errMessage}</p>
      </div>
      <div className="flex items-center justify-center gap-4">
        <Link
          to="/"
          className="px-7 py-3.5 rounded-xl bg-[#D95D39] hover:bg-[#B84625] dark:bg-[#D95D39] dark:hover:bg-[#E47755] text-white font-semibold text-base shadow-soft hover:shadow-glow transition-all"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
