import React, { useEffect, useState } from "react";
import { Link, useLoaderData, useLocation } from "react-router";
import type { DocItem, DocListItem, DocSectionContent, DocsLoaderData } from "../types.js";
import { syncClientSeoMetadata } from "../seo.js";
import { CodeBlock } from "../components/CodeBlock.js";
import { DocInteractiveCompanion } from "../components/InteractiveLearningWidgets.js";
import { OnThisPage } from "../components/OnThisPage.js";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  HashIcon,
  ListIcon,
  SparklesIcon,
  ShieldIcon,
  BookOpenIcon,
  CheckIcon,
} from "./../components/Icons.js";

function formatInlineCode(text: string): React.ReactNode {
  if (!text.includes("`")) return text;
  const parts: React.ReactNode[] = [];
  const regex = /(`[^`\n]+`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    parts.push(
      <code
        key={match.index}
        className="px-1.5 py-0.5 rounded-md bg-[#F8F6F2] dark:bg-[#1E2128] text-[#B84625] dark:text-[#E47755] border border-[#EAE7E1] dark:border-[#3B3F49] font-mono text-sm font-medium select-all"
      >
        {match[0].slice(1, -1)}
      </code>,
    );
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return <>{parts}</>;
}

export function FormattedText({ text }: { text: string }) {
  if (!text) return null;

  // Tokenize text into inline code `...`, bold **...** (allowing inner `...`),
  // word-bounded italic _..._ or *...*, links [label](url), and plain text.
  const parts: React.ReactNode[] = [];
  const tokenRegex =
    /(`[^`\n]+`|\*\*[^*\n]+?\*\*|(?<![A-Za-z0-9_])_[^_\n]+?_(?![A-Za-z0-9_])|(?<![A-Za-z0-9*])\*[^*\n]+?\*(?![A-Za-z0-9*])|\[[^\]]+\]\([^)]+\))/g;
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
        </code>,
      );
    } else if (token.startsWith("**") && token.endsWith("**")) {
      const boldContent = token.slice(2, -2);
      parts.push(
        <strong key={match.index} className="font-semibold text-[#181A1F] dark:text-[#F5F2ED]">
          {formatInlineCode(boldContent)}
        </strong>,
      );
    } else if (
      (token.startsWith("_") && token.endsWith("_")) ||
      (token.startsWith("*") && token.endsWith("*") && !token.startsWith("**"))
    ) {
      const emContent = token.slice(1, -1);
      parts.push(
        <em key={match.index} className="italic">
          {formatInlineCode(emContent)}
        </em>,
      );
    } else if (token.startsWith("[")) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const href = linkMatch[2];
        const label = formatInlineCode(linkMatch[1]);
        if (href.startsWith("/")) {
          parts.push(
            <Link
              key={match.index}
              to={href}
              className="text-[#D95D39] dark:text-[#E47755] underline hover:text-[#B84625] dark:hover:text-[#FDF1ED] transition-colors font-medium"
            >
              {label}
            </Link>,
          );
        } else {
          parts.push(
            <a
              key={match.index}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D95D39] dark:text-[#E47755] underline hover:text-[#B84625] dark:hover:text-[#FDF1ED] transition-colors font-medium"
            >
              {label}
            </a>,
          );
        }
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
  const location = useLocation();
  const [copiedAnchor, setCopiedAnchor] = useState<string | null>(null);
  const [readProgress, setReadProgress] = useState<number>(0);

  useEffect(() => {
    if (currentDoc) {
      syncClientSeoMetadata({
        title: `${currentDoc.title} — RovixJS Documentation`,
        description: currentDoc.description,
        canonicalPath: `/docs/${currentDoc.slug}`,
      });
    }
  }, [currentDoc]);

  useEffect(() => {
    if (typeof window === "undefined" || !location.hash) return;
    const targetId = location.hash.replace(/^#/, "");
    if (!targetId) return;
    const raf = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [currentDoc.slug, location.hash]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setReadProgress(100);
        return;
      }
      setReadProgress(Math.min(100, Math.max(0, Math.round((window.scrollY / scrollable) * 100))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [currentDoc.slug]);

  const hasDistinctSection =
    currentDoc.section.toLowerCase().trim() !== currentDoc.title.toLowerCase().trim();

  function countSectionWords(sectionsList: readonly DocSectionContent[]): number {
    return sectionsList.reduce((acc, s) => {
      const textWords = s.text ? s.text.split(/\s+/).length : 0;
      const listWords = s.list ? s.list.join(" ").split(/\s+/).length : 0;
      const tableWords = s.table
        ? [...s.table.headers, ...s.table.rows.flat()].join(" ").split(/\s+/).filter(Boolean).length
        : 0;
      const codeWords = s.code
        ? Math.max(
            s.code.content.split(/\s+/).filter(Boolean).length,
            s.code.content.split(/\r?\n/).length * 6,
          )
        : 0;
      const detailsWords = s.details ? countSectionWords(s.details.sections) : 0;
      return acc + textWords + listWords + tableWords + codeWords + detailsWords;
    }, 0);
  }

  // Calculate estimated reading time
  const totalWords =
    (currentDoc.description?.split(/\s+/).length || 0) +
    countSectionWords(currentDoc.sections);
  const estimatedReadMinutes = Math.max(2, Math.ceil(totalWords / 170));

  // Build resolved headings for TOC: prefer explicit headings, or derive from sections
  const resolvedHeadings =
    currentDoc.headings && currentDoc.headings.length > 0
      ? currentDoc.headings
      : currentDoc.sections
          .filter((s) => !!s.title)
          .map((s) => ({
            id: s.title!.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
            text: s.title!,
            level: 2,
          }));

  const copyAnchorLink = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (typeof window === "undefined") return;

    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      try {
        window.history.pushState(null, "", `#${id}`);
      } catch {
        // Safe fallback
      }
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        navigator.clipboard
          .writeText(`${window.location.origin}${window.location.pathname}#${id}`)
          .then(() => {
            setCopiedAnchor(id);
            setTimeout(() => setCopiedAnchor(null), 2000);
          })
          .catch(() => {});
      }
    }
  };

  const claimedHeadingIds = new Set<string>();
  const claimedDomIds = new Set<string>(resolvedHeadings.map((h) => h.id));

  const allocateUniqueId = (base: string): string => {
    const stem = base || "section";
    let candidate = stem;
    let idx = 2;
    while (claimedDomIds.has(candidate)) {
      candidate = `${stem}-${idx++}`;
    }
    claimedDomIds.add(candidate);
    return candidate;
  };

  const renderListBlock = (
    list: readonly string[],
    listItems: readonly DocListItem[] | undefined,
    listOrdered: boolean | undefined,
  ): React.ReactNode => {
    const ListTag = listOrdered ? "ol" : "ul";
    const listClass = `space-y-3 text-base text-[#646A73] dark:text-[#A6A8B0] ${
      listOrdered ? "list-decimal" : "list-disc"
    } list-outside pl-6 leading-relaxed max-w-[75ch]`;

    if (listItems && listItems.length > 0) {
      return (
        <ListTag className={listClass}>
          {listItems.map((item, i) => {
            const SubTag = item.childrenOrdered ? "ol" : "ul";
            return (
              <li key={i} className="leading-relaxed">
                <FormattedText text={item.text} />
                {item.children && item.children.length > 0 && (
                  <SubTag
                    className={`mt-2 space-y-1.5 ${
                      item.childrenOrdered ? "list-decimal" : "list-[circle]"
                    } list-outside pl-6`}
                  >
                    {item.children.map((subItem, subIdx) => (
                      <li key={subIdx} className="leading-relaxed">
                        <FormattedText text={subItem} />
                      </li>
                    ))}
                  </SubTag>
                )}
              </li>
            );
          })}
        </ListTag>
      );
    }

    return (
      <ListTag className={listClass}>
        {list.map((item, i) => (
          <li key={i} className="leading-relaxed">
            <FormattedText text={item} />
          </li>
        ))}
      </ListTag>
    );
  };

  const renderSectionBlock = (
    sec: DocSectionContent,
    keyId: string,
    indexNum: number,
    allowAnchorIds: boolean,
  ): React.ReactNode => {
    const headingMatch =
      allowAnchorIds && sec.title && sec.headingLevel !== 4
        ? currentDoc.headings?.find((h) => h.text === sec.title && !claimedHeadingIds.has(h.id))
        : undefined;
    if (headingMatch) {
      claimedHeadingIds.add(headingMatch.id);
    }
    const resolvedLevel =
      sec.headingLevel ?? (headingMatch?.level === 3 ? 3 : 2);
    const headingId = headingMatch?.id;
    const genId = sec.title
      ? sec.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
      : `section-${indexNum}`;
    const primaryId = allowAnchorIds ? (headingId ?? allocateUniqueId(genId)) : genId;
    const secondaryId =
      allowAnchorIds && genId && genId !== primaryId && !claimedDomIds.has(genId)
        ? (claimedDomIds.add(genId), genId)
        : null;

    const stepMatch = sec.title?.match(/^(Step\s+\d+|Part\s+\d+):?\s*(.*)$/i);
    const stepBadge = stepMatch ? stepMatch[1] : null;
    const cleanTitle = stepMatch ? stepMatch[2] : sec.title;
    const titleContent = <FormattedText text={cleanTitle || sec.title || ""} />;

    return (
      <section key={keyId} className="space-y-5">
        {secondaryId && (
          <span id={secondaryId} className="block -mt-28 pt-28 pointer-events-none invisible" />
        )}

        {sec.title && (
          <div
            className={
              resolvedLevel >= 3
                ? "pt-4"
                : "pt-8 border-t border-[#EAE7E1] dark:border-[#3B3F49]"
            }
          >
            {stepBadge && (
              <span className="inline-block text-xs font-mono font-bold uppercase tracking-wider text-[#D95D39] dark:text-[#E47755] bg-[#FDF1ED] dark:bg-[#3A2724] px-2.5 py-0.5 rounded-md mb-2 border border-[#D95D39]/30">
                {stepBadge}
              </span>
            )}

            {resolvedLevel === 4 ? (
              <h4
                id={allowAnchorIds ? primaryId : undefined}
                className="text-base sm:text-lg font-bold text-[#181A1F] dark:text-[#F5F2ED] tracking-tight scroll-mt-28"
              >
                {titleContent}
              </h4>
            ) : resolvedLevel === 3 ? (
              <h3
                id={allowAnchorIds ? primaryId : undefined}
                className="group flex items-center gap-2 text-lg sm:text-xl font-bold text-[#181A1F] dark:text-[#F5F2ED] tracking-tight scroll-mt-28"
              >
                <span>{titleContent}</span>
                {allowAnchorIds && (
                  <button
                    type="button"
                    onClick={(e) => copyAnchorLink(primaryId, e)}
                    className="opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity p-1 text-[#858A93] dark:text-[#777D88] hover:text-[#D95D39] dark:hover:text-[#E47755] cursor-pointer"
                    aria-label={`Copy link to ${sec.title}`}
                    title="Copy direct anchor link"
                  >
                    {copiedAnchor === primaryId ? (
                      <CheckIcon className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <HashIcon className="w-4 h-4" />
                    )}
                  </button>
                )}
              </h3>
            ) : (
              <h2
                id={allowAnchorIds ? primaryId : undefined}
                className="group flex items-center gap-2 text-2xl sm:text-3xl font-bold text-[#181A1F] dark:text-[#F5F2ED] tracking-tight scroll-mt-28"
              >
                <span>{titleContent}</span>
                {allowAnchorIds && (
                  <button
                    type="button"
                    onClick={(e) => copyAnchorLink(primaryId, e)}
                    className="opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity p-1 text-[#858A93] dark:text-[#777D88] hover:text-[#D95D39] dark:hover:text-[#E47755] cursor-pointer"
                    aria-label={`Copy link to ${sec.title}`}
                    title="Copy direct anchor link"
                  >
                    {copiedAnchor === primaryId ? (
                      <CheckIcon className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <HashIcon className="w-4 h-4" />
                    )}
                  </button>
                )}
              </h2>
            )}
          </div>
        )}

        {sec.text && (
          <p className="text-base sm:text-lg text-[#646A73] dark:text-[#A6A8B0] leading-relaxed font-normal max-w-[75ch]">
            <FormattedText text={sec.text} />
          </p>
        )}

        {sec.callout && (
          <div
            className={`p-5 rounded-2xl border-l-4 text-base leading-relaxed max-w-[75ch] ${
              sec.callout.type === "warning"
                ? "bg-[#FFFBEB] dark:bg-[#2A2018] border-[#C59B6D] text-[#181A1F] dark:text-[#F5F2ED]"
                : sec.callout.type === "tip" || sec.callout.type === "important"
                  ? "bg-[#FDF1ED] dark:bg-[#3A2724] border-[#D95D39] text-[#181A1F] dark:text-[#F5F2ED]"
                  : "bg-[#F8F6F2] dark:bg-[#1E2128] border-[#646A73] dark:border-[#777D88] text-[#181A1F] dark:text-[#F5F2ED]"
            }`}
          >
            <div className="flex items-center gap-2 font-bold uppercase tracking-wider text-xs mb-1.5">
              {sec.callout.type === "warning" ? (
                <>
                  <ShieldIcon className="w-4 h-4 text-[#C59B6D]" />
                  <span className="text-[#C59B6D]">WARNING</span>
                </>
              ) : sec.callout.type === "tip" ? (
                <>
                  <SparklesIcon className="w-4 h-4 text-[#D95D39] dark:text-[#E47755]" />
                  <span className="text-[#D95D39] dark:text-[#E47755]">PRO TIP</span>
                </>
              ) : sec.callout.type === "important" ? (
                <>
                  <ShieldIcon className="w-4 h-4 text-[#D95D39] dark:text-[#E47755]" />
                  <span className="text-[#D95D39] dark:text-[#E47755]">IMPORTANT</span>
                </>
              ) : (
                <>
                  <BookOpenIcon className="w-4 h-4 text-[#646A73] dark:text-[#A6A8B0]" />
                  <span className="text-[#646A73] dark:text-[#A6A8B0]">NOTE</span>
                </>
              )}
            </div>
            <div className="text-base text-[#181A1F] dark:text-[#F5F2ED]">
              <FormattedText text={sec.callout.text} />
            </div>
          </div>
        )}

        {sec.list && renderListBlock(sec.list, sec.listItems, sec.listOrdered)}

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
                      <FormattedText text={h} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE7E1] dark:divide-[#3B3F49] text-[#646A73] dark:text-[#A6A8B0]">
                {sec.table.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="hover:bg-[#FDF1ED]/40 dark:hover:bg-[#30343E]/50 transition-colors"
                  >
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="px-5 py-4 text-sm sm:text-base">
                        <FormattedText text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {sec.details && (
          <details className="group rounded-2xl border border-[#EAE7E1] dark:border-[#3B3F49] bg-[#F8F6F2]/70 dark:bg-[#1E2128]/80 overflow-hidden shadow-soft">
            <summary className="flex items-center justify-between gap-3 px-5 py-4 cursor-pointer select-none font-semibold text-base text-[#181A1F] dark:text-[#F5F2ED] hover:bg-[#FDF1ED]/60 dark:hover:bg-[#30343E]/60 transition-colors list-none">
              <span>
                <FormattedText text={sec.details.summary} />
              </span>
              <ChevronRightIcon className="w-4 h-4 text-[#D95D39] dark:text-[#E47755] transition-transform duration-200 group-open:rotate-90 shrink-0" />
            </summary>
            <div className="px-5 pb-5 pt-3 border-t border-[#EAE7E1] dark:border-[#3B3F49] space-y-5 bg-white/70 dark:bg-[#262A33]/70">
              {sec.details.sections.map((subSec, subIdx) =>
                renderSectionBlock(subSec, `${keyId}-d-${subIdx}`, subIdx, false),
              )}
            </div>
          </details>
        )}
      </section>
    );
  };

  return (
    <div className="w-full flex gap-8 lg:gap-12 xl:gap-14 items-start justify-between">
      {/* Center Documentation Content Column — EXPANDED CONTAINER */}
      <div className="flex-1 min-w-0 space-y-10 animate-fadeIn">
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
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#D95D39] dark:text-[#E47755] bg-[#FDF1ED] dark:bg-[#3A2724] px-3 py-1 rounded-lg border border-[#D95D39]/30 dark:border-[#D95D39]/40">
              {currentDoc.section}
            </span>
            {currentDoc.status && (
              <span className="text-xs font-mono uppercase px-3 py-1 rounded-lg bg-[#F8F6F2] dark:bg-[#1E2128] text-[#646A73] dark:text-[#A6A8B0] border border-[#EAE7E1] dark:border-[#3B3F49]">
                {currentDoc.status}
              </span>
            )}
            <span className="text-xs font-mono text-[#858A93] dark:text-[#777D88]">
              {estimatedReadMinutes} min read
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#181A1F] dark:text-[#F5F2ED] tracking-tight leading-tight">
            {currentDoc.title}
          </h1>

          <p className="text-lg sm:text-xl text-[#646A73] dark:text-[#A6A8B0] leading-relaxed font-normal">
            <FormattedText text={currentDoc.description} />
          </p>

          <div className="pt-2">
            <progress
              aria-label="Reading progress"
              max={100}
              value={readProgress}
              className="h-1.5 w-full overflow-hidden rounded-full [&::-webkit-progress-bar]:bg-[#EAE7E1] dark:[&::-webkit-progress-bar]:bg-[#3B3F49] [&::-webkit-progress-value]:bg-[#D95D39]"
            />
          </div>
        </div>

        {/* Interactive Learning Companion for Supported Chapters */}
        <DocInteractiveCompanion slug={currentDoc.slug} />

        {/* Mobile & Tablet "On This Page" Quick Jump Bar (Visible below xl) */}
        {resolvedHeadings && resolvedHeadings.length > 0 && (
          <div className="xl:hidden p-5 rounded-2xl bg-[#F8F6F2] dark:bg-[#1E2128] border border-[#EAE7E1] dark:border-[#3B3F49] shadow-soft">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#858A93] dark:text-[#777D88] mb-3">
              <ListIcon className="w-3.5 h-3.5 text-[#D95D39] dark:text-[#E47755]" />
              <span>On this page</span>
            </div>
            <div className="flex flex-wrap gap-2 text-sm sm:text-base">
              {resolvedHeadings.map((h) => (
                <a
                  key={h.id}
                  href={`#${h.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    const target = document.getElementById(h.id);
                    if (target) {
                      target.scrollIntoView({ behavior: "smooth", block: "start" });
                      try {
                        window.history.pushState(null, "", `#${h.id}`);
                      } catch {
                        // Safe fallback
                      }
                    }
                  }}
                  className="px-3 py-1 rounded-xl bg-white dark:bg-[#262A33] text-[#181A1F] dark:text-[#F5F2ED] hover:text-[#D95D39] dark:hover:text-[#E47755] hover:bg-[#FDF1ED] dark:hover:bg-[#30343E] border border-[#EAE7E1] dark:border-[#3B3F49] transition-colors font-medium text-sm shadow-2xs"
                >
                  {h.text.replace(/`([^`]+)`/g, "$1")}
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Main Chapter Content Sections */}
        <div className="space-y-12">
          {currentDoc.sections.map((sec, idx) =>
            renderSectionBlock(sec, String(idx), idx, true),
          )}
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

      {/* Right Desktop Sticky "On This Page" Table of Contents (like NestJS) */}
      <OnThisPage
        headings={resolvedHeadings}
        className="hidden xl:block w-64 shrink-0"
      />
    </div>
  );
}

