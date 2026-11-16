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
      <div className="py-24 px-4 max-w-xl mx-auto text-center space-y-6">
        <div className="p-6 rounded-2xl bg-rose-950/40 border border-rose-800/80 text-rose-200">
          <div className="text-4xl font-black font-mono mb-2">{error.status}</div>
          <h2 className="text-xl font-bold">{error.statusText || "Request Error"}</h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-300">
            {typeof error.data === "string" ? error.data : "The requested resource could not be loaded."}
          </p>
        </div>
        <div className="flex items-center justify-center gap-4">
          <Link
            to="/"
            className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm transition-all"
          >
            Return Home
          </Link>
          <Link
            to="/docs/getting-started"
            className="px-6 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-xs sm:text-sm transition-all"
          >
            Documentation
          </Link>
        </div>
      </div>
    );
  }

  const errMessage = error instanceof Error ? error.message : "An unexpected server error occurred.";

  return (
    <div className="py-24 px-4 max-w-xl mx-auto text-center space-y-6">
      <div className="p-6 rounded-2xl bg-rose-950/40 border border-rose-800/80 text-rose-200">
        <div className="text-4xl font-black font-mono mb-2">500</div>
        <h2 className="text-xl font-bold">Internal Application Error</h2>
        <p className="mt-2 text-xs sm:text-sm text-slate-300 font-mono">{errMessage}</p>
      </div>
      <div className="flex items-center justify-center gap-4">
        <Link
          to="/"
          className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm transition-all"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
