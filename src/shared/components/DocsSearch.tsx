import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { ALL_DOCS_SUMMARY, searchDocs, type SearchCategory, type SearchResult } from "../docs-index.js";
import { preloadDocBySlug } from "../docs-loaders.js";
import { SearchIcon, BookOpenIcon, ChevronRightIcon } from "./Icons.js";

function HighlightMatch({ text, query }: { readonly text: string; readonly query: string }) {
  const trimmed = query.trim();
  if (!trimmed) return <>{text}</>;
  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const terms = escaped.split(/\s+/).filter(Boolean);
  if (terms.length === 0) return <>{text}</>;
  const regex = new RegExp(`(${terms.join("|")})`, "ig");
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, idx) =>
        terms.some((t) => new RegExp(`^${t}$`, "i").test(part)) ? (
          <mark
            key={idx}
            className="rounded bg-[#D95D39]/20 px-0.5 text-[#B84625] dark:bg-[#E47755]/25 dark:text-[#F5F2ED]"
          >
            {part}
          </mark>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        ),
      )}
    </>
  );
}

const SEARCH_CATEGORIES: readonly { readonly id: SearchCategory; readonly label: string }[] = [
  { id: "all", label: "All" },
  { id: "guides", label: "Guides" },
  { id: "styles", label: "Styles" },
  { id: "tutorials", label: "Tutorials" },
  { id: "api", label: "API" },
  { id: "cli", label: "CLI" },
  { id: "troubleshooting", label: "FAQ" },
];

export function DocsSearch() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<SearchCategory>("all");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const results: SearchResult[] = query.trim().length > 0 ? searchDocs(query, category) : [];

  useEffect(() => {
    setActiveIndex(-1);
    for (const r of results.slice(0, 5)) {
      preloadDocBySlug(r.slug);
    }
  }, [query, category]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    function handleGlobalKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
    }
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  const handleSelect = (slug: string, anchorId?: string) => {
    setIsOpen(false);
    setQuery("");
    setActiveIndex(-1);
    navigate(anchorId ? `/docs/${slug}#${anchorId}` : `/docs/${slug}`);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      setIsOpen(false);
      inputRef.current?.blur();
      return;
    }
    if (!isOpen && results.length > 0 && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      setIsOpen(true);
    }
    if (results.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? results.length - 1 : prev - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const chosen = results[activeIndex >= 0 ? activeIndex : 0];
      if (chosen) {
        handleSelect(chosen.slug, chosen.anchorId);
      }
    }
  };

  return (
    <div ref={containerRef} className="relative w-full lg:max-w-md">
      <div className="relative">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-[#858A93] dark:text-[#777D88] pointer-events-none">
          <SearchIcon className="w-4 h-4" />
        </span>
        <input
          ref={inputRef}
          type="search"
          role="combobox"
          aria-label="Search documentation pages"
          aria-expanded={isOpen && query.trim().length > 0}
          aria-controls="docs-search-results"
          aria-activedescendant={activeIndex >= 0 && results[activeIndex] ? `docs-search-opt-${results[activeIndex].slug}` : undefined}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleInputKeyDown}
          placeholder={`Search documentation (${ALL_DOCS_SUMMARY.length} pages)...`}
          className="w-full pl-10 pr-16 py-2.5 text-sm bg-white dark:bg-[#262A33] border border-[#EAE7E1] dark:border-[#3B3F49] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D95D39]/25 focus:border-[#D95D39] dark:focus:border-[#E47755] text-[#181A1F] dark:text-[#F5F2ED] placeholder-[#858A93] dark:placeholder-[#777D88] transition-all shadow-xs"
        />
        <kbd className="hidden sm:inline-flex items-center gap-0.5 absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[11px] font-mono text-[#646A73] dark:text-[#A6A8B0] bg-[#FAF8F5] dark:bg-[#1E2128] border border-[#EAE7E1] dark:border-[#3B3F49] rounded">
          Ctrl K
        </kbd>
      </div>

      {isOpen && query.trim().length > 0 && (
        <div
          id="docs-search-results"
          role="listbox"
          aria-label="Documentation search results"
          className="absolute z-50 left-0 right-0 mt-2 bg-white dark:bg-[#262A33] border border-[#EAE7E1] dark:border-[#3B3F49] rounded-2xl shadow-card overflow-hidden max-h-96 overflow-y-auto"
        >
          <div className="flex flex-wrap gap-1.5 px-3 py-2 border-b border-[#EAE7E1] dark:border-[#3B3F49] bg-[#FAF8F5] dark:bg-[#1E2128]">
            {SEARCH_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  category === cat.id
                    ? "bg-[#D95D39] text-white"
                    : "bg-white dark:bg-[#262A33] text-[#646A73] dark:text-[#A6A8B0] border border-[#EAE7E1] dark:border-[#3B3F49] hover:border-[#D95D39]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
          {results.length === 0 ? (
            <div className="p-5 text-sm text-[#646A73] dark:text-[#A6A8B0] text-center space-y-1">
              <div className="font-semibold text-[#181A1F] dark:text-[#F5F2ED]">
                No documentation matches &ldquo;{query.trim()}&rdquo;
              </div>
              <div className="text-xs">
                Try searching for a package name (e.g., core, router, validation), CLI flag, or error class.
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-[#EAE7E1]/60 dark:divide-[#3B3F49]/60">
              {results.map((res, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={`${res.slug}:${res.anchorId ?? ""}`} id={`docs-search-opt-${res.slug}`} role="option" aria-selected={isActive}>
                    <button
                      type="button"
                      onMouseEnter={() => preloadDocBySlug(res.slug)}
                      onFocus={() => preloadDocBySlug(res.slug)}
                      onClick={() => handleSelect(res.slug, res.anchorId)}
                      className={`w-full text-left px-4 py-3.5 transition-colors flex items-start gap-3 group cursor-pointer ${
                        isActive
                          ? "bg-[#FDF1ED] dark:bg-[#3A2724]"
                          : "hover:bg-[#FDF1ED]/70 dark:hover:bg-[#3A2724]/60"
                      }`}
                    >
                      <BookOpenIcon className="w-4 h-4 text-[#D95D39] dark:text-[#E47755] shrink-0 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-sm text-[#181A1F] dark:text-[#F5F2ED] group-hover:text-[#D95D39] dark:group-hover:text-[#E47755] transition-colors">
                            <HighlightMatch text={res.title} query={query} />
                          </span>
                          <span className="text-xs font-mono text-[#646A73] dark:text-[#A6A8B0] bg-[#FAF8F5] dark:bg-[#1E2128] px-2 py-0.5 rounded border border-[#EAE7E1] dark:border-[#3B3F49]">
                            {res.section}
                          </span>
                        </div>
                        <p className="text-xs text-[#646A73] dark:text-[#A6A8B0] mt-1 line-clamp-2">
                          <HighlightMatch text={res.matchContext} query={query} />
                        </p>
                      </div>
                      <ChevronRightIcon className="w-4 h-4 text-[#646A73] dark:text-[#A6A8B0] group-hover:text-[#D95D39] dark:group-hover:text-[#E47755] shrink-0 mt-1 transition-colors" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
