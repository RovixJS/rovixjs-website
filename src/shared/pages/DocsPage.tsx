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
          className="px-1.5 py-0.5 rounded-md bg-[#F8F6F2] dark:bg-[#1E2128] text-[#B84625] dark:text-[#E47755] border border-[#EAE7E1] dark:border-[#3B3F49] font-mono text-sm font-medium select-all"
        >
          {codeContent}
        </code>
      );
    } else if (token.startsWith("**") && token.endsWith("**")) {
      const boldContent = token.slice(2, -2);
      parts.push(
        <strong key={match.index} className="font-semibold text-[#181A1F] dark:text-[#F5F2ED]">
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
            className="text-[#D95D39] dark:text-[#E47755] underline hover:text-[#B84625] dark:hover:text-[#FDF1ED] transition-colors font-medium"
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
      <nav aria-label="Breadcrumb" className="flex items-center gap-2.5 text-sm text-[#858A93] dark:text-[#777D88]">
        <Link to="/" className="hover:text-[#D95D39] dark:hover:text-[#E47755] transition-colors">
          Home
        </Link>
        <span className="text-[#D5D1C7] dark:text-[#3B3F49]">/</span>
        <Link to="/docs/overview" className="hover:text-[#D95D39] dark:hover:text-[#E47755] transition-colors">
          Docs
        </Link>
        {hasDistinctSection && (
          <>
            <span className="text-[#D5D1C7] dark:text-[#3B3F49]">/</span>
            <span className="text-[#646A73] dark:text-[#A6A8B0]">{currentDoc.section}</span>
          </>
        )}
        <span className="text-[#D5D1C7] dark:text-[#3B3F49]">/</span>
        <span className="text-[#D95D39] dark:text-[#E47755] font-medium truncate">{currentDoc.title}</span>
      </nav>

      {/* Chapter Header Info */}
      <div className="border-b border-[#EAE7E1] dark:border-[#3B3F49] pb-8 space-y-4">
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#D95D39] dark:text-[#E47755] bg-[#FDF1ED] dark:bg-[#3A2724] px-3 py-1 rounded-lg border border-[#D95D39]/30 dark:border-[#D95D39]/40">
            {currentDoc.section}
          </span>
          {currentDoc.status && (
            <span className="text-xs font-mono uppercase px-3 py-1 rounded-lg bg-[#F8F6F2] dark:bg-[#1E2128] text-[#646A73] dark:text-[#A6A8B0] border border-[#EAE7E1] dark:border-[#3B3F49]">
              {currentDoc.status}
            </span>
          )}
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#181A1F] dark:text-[#F5F2ED] tracking-tight leading-tight">
          {currentDoc.title}
        </h1>

        <p className="text-lg sm:text-xl text-[#646A73] dark:text-[#A6A8B0] leading-relaxed font-normal">
          <FormattedText text={currentDoc.description} />
        </p>
      </div>

      {/* Table of Contents Quick Jump Bar */}
      {currentDoc.headings && currentDoc.headings.length > 0 && (
        <div className="p-6 rounded-2xl bg-[#F8F6F2] dark:bg-[#1E2128] border border-[#EAE7E1] dark:border-[#3B3F49] shadow-soft">
          <span className="text-xs font-bold uppercase tracking-wider text-[#858A93] dark:text-[#777D88] block mb-3">
            In This Chapter:
          </span>
          <div className="flex flex-wrap gap-2.5 text-sm sm:text-base">
            {currentDoc.headings.map((h) => (
              <a
                key={h.id}
                href={`#${h.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  const target = document.getElementById(h.id);
                  if (target) {
                    target.scrollIntoView({ behavior: "smooth", block: "start" });
                    window.history.pushState(null, "", `#${h.id}`);
                  }
                }}
                className="px-3.5 py-1.5 rounded-xl bg-white dark:bg-[#262A33] text-[#181A1F] dark:text-[#F5F2ED] hover:text-[#D95D39] dark:hover:text-[#E47755] hover:bg-[#FDF1ED] dark:hover:bg-[#30343E] border border-[#EAE7E1] dark:border-[#3B3F49] transition-colors font-medium shadow-xs"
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
                className="text-2xl sm:text-3xl font-bold text-[#181A1F] dark:text-[#F5F2ED] pt-8 border-t border-[#EAE7E1] dark:border-[#3B3F49] tracking-tight scroll-mt-28"
              >
                {sec.title}
              </h2>
            )}

            {sec.text && (
              <p className="text-base sm:text-lg text-[#646A73] dark:text-[#A6A8B0] leading-relaxed font-normal">
                <FormattedText text={sec.text} />
              </p>
            )}

            {sec.callout && (
              <div
                className={`p-5 rounded-r-2xl border-l-4 text-base leading-relaxed ${
                  sec.callout.type === "warning"
                    ? "bg-[#FFFBEB] dark:bg-[#2A2018] border-[#C59B6D] text-[#181A1F] dark:text-[#F5F2ED]"
                    : sec.callout.type === "tip"
                    ? "bg-[#FDF1ED] dark:bg-[#3A2724] border-[#D95D39] text-[#181A1F] dark:text-[#F5F2ED]"
                    : "bg-[#F8F6F2] dark:bg-[#1E2128] border-[#646A73] dark:border-[#777D88] text-[#181A1F] dark:text-[#F5F2ED]"
                }`}
              >
                <div
                  className={`font-bold uppercase tracking-wider text-xs mb-1.5 ${
                    sec.callout.type === "warning"
                      ? "text-[#C59B6D] dark:text-[#C59B6D]"
                      : sec.callout.type === "tip"
                      ? "text-[#D95D39] dark:text-[#E47755]"
                      : "text-[#646A73] dark:text-[#A6A8B0]"
                  }`}
                >
                  {sec.callout.type}
                </div>
                <div className="text-base text-[#181A1F] dark:text-[#F5F2ED]">
                  <FormattedText text={sec.callout.text} />
                </div>
              </div>
            )}

            {sec.list && (
              <ul className="space-y-3 text-base text-[#646A73] dark:text-[#A6A8B0] list-disc list-inside leading-relaxed pl-1">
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
              <div className="overflow-x-auto my-6 rounded-2xl border border-[#EAE7E1] dark:border-[#3B3F49] bg-white dark:bg-[#262A33] shadow-soft">
                <table className="w-full text-left text-base">
                  <thead className="bg-[#F8F6F2] dark:bg-[#1E2128] text-[#181A1F] dark:text-[#F5F2ED] font-semibold border-b border-[#EAE7E1] dark:border-[#3B3F49]">
                    <tr>
                      {sec.table.headers.map((h, i) => (
                        <th key={i} className="px-5 py-4 font-semibold text-base">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAE7E1] dark:divide-[#3B3F49] text-[#646A73] dark:text-[#A6A8B0]">
                    {sec.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-[#FDF1ED]/40 dark:hover:bg-[#30343E]/50 transition-colors">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-5 py-4 font-mono text-sm sm:text-base">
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
      <div className="pt-10 border-t border-[#EAE7E1] dark:border-[#3B3F49] grid grid-cols-1 sm:grid-cols-2 gap-6">
        {prevDoc ? (
          <Link
            to={`/docs/${prevDoc.slug}`}
            className="p-6 rounded-2xl border border-[#EAE7E1] dark:border-[#3B3F49] hover:border-[#D95D39]/40 dark:hover:border-[#D95D39]/40 hover:shadow-card bg-white dark:bg-[#262A33] hover:bg-[#FDF1ED]/30 dark:hover:bg-[#30343E] transition-all group flex flex-col justify-between shadow-soft"
          >
            <div className="flex items-center gap-2 text-sm text-[#858A93] dark:text-[#777D88] group-hover:text-[#D95D39] dark:group-hover:text-[#E47755] mb-2 font-medium">
              <ChevronLeftIcon className="w-5 h-5" />
              <span>Previous Chapter</span>
            </div>
            <span className="text-lg font-bold text-[#181A1F] dark:text-[#F5F2ED] group-hover:text-[#D95D39] dark:group-hover:text-[#E47755] transition-colors">
              {prevDoc.title}
            </span>
          </Link>
        ) : (
          <div />
        )}

        {nextDoc ? (
          <Link
            to={`/docs/${nextDoc.slug}`}
            className="p-6 rounded-2xl border border-[#EAE7E1] dark:border-[#3B3F49] hover:border-[#D95D39]/40 dark:hover:border-[#D95D39]/40 hover:shadow-card bg-white dark:bg-[#262A33] hover:bg-[#FDF1ED]/30 dark:hover:bg-[#30343E] transition-all group flex flex-col justify-between sm:text-right shadow-soft"
          >
            <div className="flex items-center justify-end gap-2 text-sm text-[#858A93] dark:text-[#777D88] group-hover:text-[#D95D39] dark:group-hover:text-[#E47755] mb-2 font-medium">
              <span>Next Chapter</span>
              <ChevronRightIcon className="w-5 h-5" />
            </div>
            <span className="text-lg font-bold text-[#181A1F] dark:text-[#F5F2ED] group-hover:text-[#D95D39] dark:group-hover:text-[#E47755] transition-colors">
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
