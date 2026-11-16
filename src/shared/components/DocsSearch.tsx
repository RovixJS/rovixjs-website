import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router";
import { SearchIcon, CloseIcon, ChevronRightIcon } from "./Icons.js";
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
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
          <SearchIcon className="w-4 h-4" />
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
          className="w-full pl-9 pr-9 py-2 text-xs sm:text-sm bg-slate-900/90 border border-slate-700/80 rounded-lg text-slate-100 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-white"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Results Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl z-50 max-h-80 overflow-y-auto divide-y divide-slate-800">
          {results.length === 0 ? (
            <div className="p-4 text-xs text-slate-400 text-center">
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
                className="block p-3 hover:bg-slate-800/80 transition-colors group"
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-semibold text-emerald-400 group-hover:text-emerald-300">
                    {res.title}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">
                    {res.section}
                  </span>
                </div>
                <div className="text-xs text-slate-300 line-clamp-1">{res.matchContext}</div>
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
}
