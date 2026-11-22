import React, { useEffect } from "react";
import { Link, useLoaderData } from "react-router";
import type { DocsLoaderData } from "../types.js";
import { CodeBlock } from "../components/CodeBlock.js";
import { ChevronLeftIcon, ChevronRightIcon } from "./../components/Icons.js";

export function FormattedText({ text }: { text: string }) {
  if (!text) return null;

  // Tokenize text into inline code `...`, bold **...**, links [label](url), and regular text
  const parts: React.ReactNode[] = [];
  const tokenRegex = /(`[^`\n]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith("`") && token.endsWith("`")) {
      const codeContent = token.slice(1, -1);
      parts.push(
        <code
          key={match.index}
          className="px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-[#151B22] text-blue-700 dark:text-blue-400 border border-slate-200 dark:border-[#253040] font-mono text-base font-medium select-all"
        >
          {codeContent}
        </code>
      );
    } else if (token.startsWith("**") && token.endsWith("**")) {
      const boldContent = token.slice(2, -2);
      parts.push(
        <strong key={match.index} className="font-semibold text-slate-900 dark:text-[#EDEDEF]">
          {boldContent}
        </strong>
      );
    } else if (token.startsWith("[")) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        parts.push(
          <a
            key={match.index}
            href={linkMatch[2]}
            className="text-blue-600 dark:text-blue-400 underline hover:text-blue-700 dark:hover:text-blue-300 transition-colors font-medium"
          >
            {linkMatch[1]}
          </a>
        );
      } else {
        parts.push(token);
      }
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return <>{parts}</>;
}

export function DocsPage() {
  const data = useLoaderData() as DocsLoaderData;
  const { currentDoc, prevDoc, nextDoc } = data;

  useEffect(() => {
    if (typeof document !== "undefined" && currentDoc) {
      document.title = `${currentDoc.title} — RovixJS Documentation`;
    }
  }, [currentDoc]);

  const hasDistinctSection =
    currentDoc.section.toLowerCase().trim() !== currentDoc.title.toLowerCase().trim();

  return (
    <div className="space-y-10 animate-fadeIn max-w-4xl">
      {/* Chapter Breadcrumb Navigation - Deduplicated when section === title */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2.5 text-base text-slate-500 dark:text-[#727D8C]">
        <Link to="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
          Home
        </Link>
        <span className="text-slate-400 dark:text-slate-600">/</span>
        <Link to="/docs/overview" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
          Docs
        </Link>
        {hasDistinctSection && (
          <>
            <span className="text-slate-400 dark:text-slate-600">/</span>
            <span className="text-slate-600 dark:text-[#B0B8C4]">{currentDoc.section}</span>
          </>
        )}
        <span className="text-slate-400 dark:text-slate-600">/</span>
        <span className="text-blue-600 dark:text-blue-400 font-medium truncate">{currentDoc.title}</span>
      </nav>

      {/* Chapter Header Info */}
      <div className="border-b border-slate-200 dark:border-[#222933] pb-8 space-y-4">
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-lg border border-blue-200 dark:border-blue-800/60">
            {currentDoc.section}
          </span>
          {currentDoc.status && (
            <span className="text-xs font-mono uppercase px-3 py-1 rounded-lg bg-slate-100 dark:bg-[#151B22] text-slate-600 dark:text-[#B0B8C4] border border-slate-200 dark:border-[#222933]">
              {currentDoc.status}
            </span>
          )}
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-[#EDEDEF] tracking-tight leading-tight">
          {currentDoc.title}
        </h1>

        <p className="text-lg sm:text-xl text-slate-600 dark:text-[#B0B8C4] leading-relaxed font-normal">
          <FormattedText text={currentDoc.description} />
        </p>
      </div>

      {/* Table of Contents Quick Jump Bar */}
      {currentDoc.headings && currentDoc.headings.length > 0 && (
        <div className="p-6 rounded-2xl bg-white dark:bg-[#0F1318] border border-slate-200 dark:border-[#222933] shadow-xs">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#727D8C] block mb-3">
            In This Chapter:
          </span>
          <div className="flex flex-wrap gap-2.5 text-base">
            {currentDoc.headings.map((h) => (
              <a
                key={h.id}
                href={`#${h.id}`}
                className="px-3.5 py-1.5 rounded-xl bg-slate-50 dark:bg-[#151B22] text-slate-700 dark:text-[#B0B8C4] hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-[#1C232C] border border-slate-200 dark:border-[#222933] transition-colors font-medium"
              >
                {h.text}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Main Chapter Content Sections */}
      <div className="space-y-12">
        {currentDoc.sections.map((sec, idx) => (
          <section key={idx} className="space-y-5">
            {sec.title && (
              <h2
                id={sec.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
                className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#EDEDEF] pt-8 border-t border-slate-200 dark:border-[#222933] tracking-tight"
              >
                {sec.title}
              </h2>
            )}

            {sec.text && (
              <p className="text-base sm:text-lg text-slate-600 dark:text-[#B0B8C4] leading-relaxed font-normal">
                <FormattedText text={sec.text} />
              </p>
            )}

            {sec.callout && (
              <div
                className={`p-5 rounded-r-2xl border-l-4 text-base leading-relaxed ${
                  sec.callout.type === "warning"
                    ? "bg-amber-50/80 dark:bg-[#1F1608]/90 border-amber-500 text-slate-800 dark:text-slate-200"
                    : sec.callout.type === "tip"
                    ? "bg-blue-50/80 dark:bg-[#0C1A24]/90 border-blue-500 text-slate-800 dark:text-slate-200"
                    : "bg-slate-100/80 dark:bg-[#12161E]/90 border-slate-400 dark:border-slate-600 text-slate-800 dark:text-slate-200"
                }`}
              >
                <div
                  className={`font-bold uppercase tracking-wider text-xs mb-1.5 ${
                    sec.callout.type === "warning"
                      ? "text-amber-800 dark:text-amber-400"
                      : sec.callout.type === "tip"
                      ? "text-blue-800 dark:text-blue-400"
                      : "text-slate-700 dark:text-[#B0B8C4]"
                  }`}
                >
                  {sec.callout.type}
                </div>
                <div className="text-base text-slate-700 dark:text-slate-300">
                  <FormattedText text={sec.callout.text} />
                </div>
              </div>
            )}

            {sec.list && (
              <ul className="space-y-3 text-base text-slate-600 dark:text-[#B0B8C4] list-disc list-inside leading-relaxed pl-1">
                {sec.list.map((item, i) => (
                  <li key={i} className="leading-relaxed">
                    <FormattedText text={item} />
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
              <div className="overflow-x-auto my-6 rounded-2xl border border-slate-200 dark:border-[#222933] bg-white dark:bg-[#0F1318] shadow-xs">
                <table className="w-full text-left text-base">
                  <thead className="bg-slate-50 dark:bg-[#151B22] text-slate-900 dark:text-[#EDEDEF] font-semibold border-b border-slate-200 dark:border-[#222933]">
                    <tr>
                      {sec.table.headers.map((h, i) => (
                        <th key={i} className="px-5 py-4 font-semibold text-base">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-[#1C232C] text-slate-600 dark:text-[#B0B8C4]">
                    {sec.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-50/70 dark:hover:bg-[#151B22]/70 transition-colors">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-5 py-4 font-mono text-base">
                            <FormattedText text={cell} />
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
      <div className="pt-10 border-t border-slate-200 dark:border-[#222933] grid grid-cols-1 sm:grid-cols-2 gap-6">
        {prevDoc ? (
          <Link
            to={`/docs/${prevDoc.slug}`}
            className="p-6 rounded-2xl border border-slate-200 dark:border-[#222933] hover:border-blue-300 dark:hover:border-blue-500/40 hover:shadow-md bg-white dark:bg-[#0F1318] hover:bg-slate-50/50 dark:hover:bg-[#151B22] transition-all group flex flex-col justify-between shadow-xs"
          >
            <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-[#727D8C] group-hover:text-blue-600 dark:group-hover:text-blue-400 mb-2 font-medium">
              <ChevronLeftIcon className="w-5 h-5" />
              <span>Previous Chapter</span>
            </div>
            <span className="text-lg font-bold text-slate-900 dark:text-[#EDEDEF] group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {prevDoc.title}
            </span>
          </Link>
        ) : (
          <div />
        )}

        {nextDoc ? (
          <Link
            to={`/docs/${nextDoc.slug}`}
            className="p-6 rounded-2xl border border-slate-200 dark:border-[#222933] hover:border-blue-300 dark:hover:border-blue-500/40 hover:shadow-md bg-white dark:bg-[#0F1318] hover:bg-slate-50/50 dark:hover:bg-[#151B22] transition-all group flex flex-col justify-between sm:text-right shadow-xs"
          >
            <div className="flex items-center justify-end gap-2 text-sm text-slate-500 dark:text-[#727D8C] group-hover:text-blue-600 dark:group-hover:text-blue-400 mb-2 font-medium">
              <span>Next Chapter</span>
              <ChevronRightIcon className="w-5 h-5" />
            </div>
            <span className="text-lg font-bold text-slate-900 dark:text-[#EDEDEF] group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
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
