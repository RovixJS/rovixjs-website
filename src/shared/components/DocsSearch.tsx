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
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
          <SearchIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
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
          className="w-full pl-11 pr-11 py-2.5 text-base bg-white dark:bg-[#151B22] border border-slate-200 dark:border-[#222933] rounded-xl text-slate-900 dark:text-[#EDEDEF] placeholder-slate-400 dark:placeholder-[#727D8C] focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 focus:ring-1 focus:ring-blue-500 dark:focus:ring-blue-400 shadow-xs transition-colors"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-[#EDEDEF]"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Results Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-[#151B22] border border-slate-200 dark:border-[#222933] rounded-2xl shadow-xl dark:shadow-black/60 z-50 max-h-96 overflow-y-auto divide-y divide-slate-100 dark:divide-[#222933]">
          {results.length === 0 ? (
            <div className="p-5 text-base text-slate-500 dark:text-[#727D8C] text-center">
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
                className="block p-4 hover:bg-slate-50 dark:hover:bg-[#1C232C] transition-colors group"
              >
                <div className="flex items-center justify-between text-base mb-1.5">
                  <span className="font-semibold text-slate-900 dark:text-[#EDEDEF] group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {res.title}
                  </span>
                  <span className="text-xs uppercase tracking-wider text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-2 py-0.5 rounded border border-blue-200 dark:border-blue-800/60 font-semibold font-mono">
                    {res.section}
                  </span>
                </div>
                <div className="text-base text-slate-500 dark:text-[#B0B8C4] line-clamp-1">{res.matchContext}</div>
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
}
