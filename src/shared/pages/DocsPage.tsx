import React, { useEffect } from "react";
import { Link, useLoaderData } from "react-router";
import type { DocsLoaderData } from "../types.js";
import { CodeBlock } from "../components/CodeBlock.js";
import { ChevronLeftIcon, ChevronRightIcon } from "../components/Icons.js";

export function DocsPage() {
  const data = useLoaderData() as DocsLoaderData;
  const { currentDoc, prevDoc, nextDoc } = data;

  useEffect(() => {
    if (typeof document !== "undefined" && currentDoc) {
      document.title = `${currentDoc.title} — RovixJS Documentation`;
    }
  }, [currentDoc]);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Info */}
      <div className="border-b border-slate-800 pb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            {currentDoc.section}
          </span>
          {currentDoc.status && (
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-800 text-slate-300">
              {currentDoc.status}
            </span>
          )}
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          {currentDoc.title}
        </h1>
        <p className="mt-3 text-base text-slate-300 leading-relaxed">
          {currentDoc.description}
        </p>
      </div>

      {/* Table of Contents Pill Bar */}
      {currentDoc.headings.length > 0 && (
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
            In This Chapter:
          </span>
          <div className="flex flex-wrap gap-2 text-xs">
            {currentDoc.headings.map((h) => (
              <a
                key={h.id}
                href={`#${h.id}`}
                className="px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 hover:text-emerald-300 hover:bg-slate-700/80 transition-colors"
              >
                {h.text}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Content Sections */}
      <div className="space-y-10">
        {currentDoc.sections.map((sec, idx) => (
          <section key={idx} className="space-y-4">
            {sec.title && (
              <h2
                id={sec.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
                className="text-xl sm:text-2xl font-bold text-white pt-2 border-t border-slate-900"
              >
                {sec.title}
              </h2>
            )}

            {sec.text && (
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {sec.text}
              </p>
            )}

            {sec.callout && (
              <div
                className={`p-4 rounded-xl border text-xs sm:text-sm leading-relaxed ${
                  sec.callout.type === "warning"
                    ? "bg-rose-950/40 border-rose-800/60 text-rose-200"
                    : sec.callout.type === "tip"
                    ? "bg-cyan-950/40 border-cyan-800/60 text-cyan-200"
                    : "bg-emerald-950/40 border-emerald-800/60 text-emerald-200"
                }`}
              >
                <span className="font-bold uppercase tracking-wider mr-2 text-xs">
                  {sec.callout.type}:
                </span>
                <span>{sec.callout.text}</span>
              </div>
            )}

            {sec.list && (
              <ul className="space-y-2 text-sm text-slate-300 list-disc list-inside">
                {sec.list.map((item, i) => (
                  <li key={i} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            )}

            {sec.table && (
              <div className="overflow-x-auto rounded-xl border border-slate-800 my-4">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-900 border-b border-slate-800 text-slate-300">
                    <tr>
                      {sec.table.headers.map((h) => (
                        <th key={h} className="p-3 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80 bg-slate-950/60">
                    {sec.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-900/40">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`p-3 text-slate-300 ${
                              cIdx === 0 ? "font-mono font-medium text-emerald-400" : ""
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {sec.code && (
              <CodeBlock
                code={sec.code.content}
                language={sec.code.language}
                filename={sec.code.filename}
              />
            )}
          </section>
        ))}
      </div>

      {/* Bottom Pagination Links (Previous / Next) */}
      <div className="pt-10 mt-12 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        {prevDoc ? (
          <Link
            to={`/docs/${prevDoc.slug}`}
            className="w-full sm:w-auto p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-emerald-500/40 flex items-center gap-3 text-left transition-all group"
          >
            <ChevronLeftIcon className="w-5 h-5 text-slate-400 group-hover:text-emerald-400 shrink-0" />
            <div>
              <div className="text-[10px] uppercase font-mono text-slate-400">Previous</div>
              <div className="text-sm font-semibold text-white group-hover:text-emerald-300">
                {prevDoc.title}
              </div>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextDoc && (
          <Link
            to={`/docs/${nextDoc.slug}`}
            className="w-full sm:w-auto p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-emerald-500/40 flex items-center justify-end gap-3 text-right transition-all group sm:ml-auto"
          >
            <div>
              <div className="text-[10px] uppercase font-mono text-slate-400">Next</div>
              <div className="text-sm font-semibold text-white group-hover:text-emerald-300">
                {nextDoc.title}
              </div>
            </div>
            <ChevronRightIcon className="w-5 h-5 text-slate-400 group-hover:text-emerald-400 shrink-0" />
          </Link>
        )}
      </div>
    </div>
  );
}
