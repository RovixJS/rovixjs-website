import React, { useEffect } from "react";
import { Link, useLoaderData } from "react-router";
import type { DocsLoaderData } from "../types.js";
import { CodeBlock } from "../components/CodeBlock.js";
import { ChevronLeftIcon, ChevronRightIcon, BookOpenIcon, CheckIcon } from "../components/Icons.js";

export function DocsPage() {
  const data = useLoaderData() as DocsLoaderData;
  const { currentDoc, prevDoc, nextDoc } = data;

  useEffect(() => {
    if (typeof document !== "undefined" && currentDoc) {
      document.title = `${currentDoc.title} — RovixJS Documentation`;
    }
  }, [currentDoc]);

  return (
    <div className="space-y-8 animate-fadeIn max-w-3xl">
      {/* Chapter Header Info */}
      <div className="border-b border-slate-800 pb-6 space-y-3">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            {currentDoc.section}
          </span>
          {currentDoc.status && (
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/60">
              {currentDoc.status}
            </span>
          )}
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
          {currentDoc.title}
        </h1>

        <p className="text-base text-slate-300 leading-relaxed font-normal">
          {currentDoc.description}
        </p>
      </div>

      {/* Table of Contents Quick Jump Bar */}
      {currentDoc.headings && currentDoc.headings.length > 0 && (
        <div className="p-3.5 rounded-xl bg-[#090D17] border border-slate-800/80">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
            In This Chapter:
          </span>
          <div className="flex flex-wrap gap-1.5 text-xs">
            {currentDoc.headings.map((h) => (
              <a
                key={h.id}
                href={`#${h.id}`}
                className="px-2.5 py-1 rounded-md bg-slate-900/90 text-slate-300 hover:text-emerald-300 hover:bg-slate-800 border border-slate-800 transition-colors"
              >
                {h.text}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Main Chapter Content Sections */}
      <div className="space-y-10">
        {currentDoc.sections.map((sec, idx) => (
          <section key={idx} className="space-y-4">
            {sec.title && (
              <h2
                id={sec.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
                className="text-xl sm:text-2xl font-bold text-white pt-4 border-t border-slate-900 tracking-tight"
              >
                {sec.title}
              </h2>
            )}

            {sec.text && (
              <p className="text-[15px] sm:text-base text-slate-300 leading-7 font-normal">
                {sec.text}
              </p>
            )}

            {sec.callout && (
              <div
                className={`p-4 rounded-xl border text-xs sm:text-sm leading-relaxed ${
                  sec.callout.type === "warning"
                    ? "bg-rose-950/30 border-rose-800/50 text-rose-200"
                    : sec.callout.type === "tip"
                    ? "bg-cyan-950/30 border-cyan-800/50 text-cyan-200"
                    : "bg-emerald-950/30 border-emerald-800/50 text-emerald-200"
                }`}
              >
                <div className="font-bold uppercase tracking-wider text-[11px] mb-1">
                  {sec.callout.type}
                </div>
                <div>{sec.callout.text}</div>
              </div>
            )}

            {sec.list && (
              <ul className="space-y-2 text-sm sm:text-[15px] text-slate-300 list-disc list-inside leading-relaxed pl-1">
                {sec.list.map((item, i) => (
                  <li key={i} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            )}

            {sec.code && (
              <CodeBlock
                code={sec.code.content}
                language={sec.code.language}
                filename={sec.code.filename}
              />
            )}

            {sec.table && (
              <div className="overflow-x-auto my-4 rounded-xl border border-slate-800 bg-[#080C14]">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-[#0D121F] text-slate-300 font-semibold border-b border-slate-800">
                    <tr>
                      {sec.table.headers.map((h, i) => (
                        <th key={i} className="px-4 py-3 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70 text-slate-300">
                    {sec.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-900/40 transition-colors">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-4 py-3 font-mono text-xs">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Previous & Next Chapter Navigation Cards */}
      <div className="pt-8 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {prevDoc ? (
          <Link
            to={`/docs/${prevDoc.slug}`}
            className="p-4 rounded-xl border border-slate-800 hover:border-emerald-500/40 bg-[#090D17] hover:bg-slate-900/60 transition-all group flex flex-col justify-between"
          >
            <div className="flex items-center gap-1.5 text-xs text-slate-400 group-hover:text-emerald-400 mb-1">
              <ChevronLeftIcon className="w-4 h-4" />
              <span>Previous Chapter</span>
            </div>
            <span className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
              {prevDoc.title}
            </span>
          </Link>
        ) : (
          <div />
        )}

        {nextDoc ? (
          <Link
            to={`/docs/${nextDoc.slug}`}
            className="p-4 rounded-xl border border-slate-800 hover:border-emerald-500/40 bg-[#090D17] hover:bg-slate-900/60 transition-all group flex flex-col justify-between sm:text-right"
          >
            <div className="flex items-center justify-end gap-1.5 text-xs text-slate-400 group-hover:text-emerald-400 mb-1">
              <span>Next Chapter</span>
              <ChevronRightIcon className="w-4 h-4" />
            </div>
            <span className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
              {nextDoc.title}
            </span>
          </Link>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}
