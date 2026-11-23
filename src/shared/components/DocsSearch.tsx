import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router";
import { SearchIcon, CloseIcon } from "./Icons.js";
import { searchDocs, type SearchResult } from "../docs-data.js";

export function DocsSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query.trim().length > 0) {
      const hits = searchDocs(query);
      setResults(hits);
      setIsOpen(true);
    } else {
      setResults([]);
      setIsOpen(false);
    }
  }, [query]);

  // Click outside listener
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative w-full max-w-md">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#858A93] dark:text-[#777D88]">
          <SearchIcon className="w-5 h-5 text-[#D95D39] dark:text-[#E47755]" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => {
            if (results.length > 0) setIsOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setIsOpen(false);
            }
          }}
          role="combobox"
          aria-expanded={isOpen}
          aria-autocomplete="list"
          aria-label="Search documentation"
          placeholder="Search documentation (13 pages)..."
          className="w-full pl-11 pr-11 py-2.5 text-base bg-white dark:bg-[#1E2128] border border-[#EAE7E1] dark:border-[#3B3F49] rounded-xl text-[#181A1F] dark:text-[#F5F2ED] placeholder-[#858A93] dark:placeholder-[#777D88] focus:outline-none focus:border-[#D95D39] dark:focus:border-[#E47755] focus:ring-1 focus:ring-[#D95D39] dark:focus:ring-[#E47755] shadow-xs transition-colors"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#858A93] dark:text-[#777D88] hover:text-[#181A1F] dark:hover:text-[#F5F2ED]"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Results Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-[#262A33] border border-[#EAE7E1] dark:border-[#3B3F49] rounded-2xl shadow-card z-50 max-h-96 overflow-y-auto divide-y divide-[#EAE7E1] dark:divide-[#3B3F49]">
          {results.length === 0 ? (
            <div className="p-5 text-base text-[#646A73] dark:text-[#777D88] text-center">
              No matching documentation topics found for "{query}".
            </div>
          ) : (
            results.map((res) => (
              <Link
                key={res.slug}
                to={`/docs/${res.slug}`}
                onClick={() => {
                  setIsOpen(false);
                  setQuery("");
                }}
                className="block p-4 hover:bg-[#FDF1ED] dark:hover:bg-[#30343E] transition-colors group"
              >
                <div className="flex items-center justify-between text-base mb-1.5">
                  <span className="font-semibold text-[#181A1F] dark:text-[#F5F2ED] group-hover:text-[#D95D39] dark:group-hover:text-[#E47755] transition-colors">
                    {res.title}
                  </span>
                  <span className="text-xs uppercase tracking-wider text-[#D95D39] dark:text-[#E47755] bg-[#FDF1ED] dark:bg-[#3A2724] px-2 py-0.5 rounded border border-[#D95D39]/30 dark:border-[#D95D39]/40 font-semibold font-mono">
                    {res.section}
                  </span>
                </div>
                <div className="text-sm text-[#646A73] dark:text-[#A6A8B0] line-clamp-1">{res.matchContext}</div>
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
}
