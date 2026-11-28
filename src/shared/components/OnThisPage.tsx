import React, { useState, useEffect } from "react";
import {
  ListIcon,
  ArrowUpIcon,
  GitHubIcon,
  ExternalLinkIcon,
} from "./Icons.js";

export interface HeadingItem {
  id: string;
  text: string;
  level?: number;
}

export interface OnThisPageProps {
  headings?: HeadingItem[];
  className?: string;
}

export function OnThisPage({ headings = [], className = "" }: OnThisPageProps) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id || "");

  // Update activeId when headings change on navigation
  useEffect(() => {
    if (headings.length > 0) {
      // Check if current URL has a hash matching a heading
      if (typeof window !== "undefined" && window.location.hash) {
        const hashId = window.location.hash.replace(/^#/, "");
        if (headings.some((h) => h.id === hashId)) {
          setActiveId(hashId);
          return;
        }
      }
      setActiveId(headings[0].id);
    }
  }, [headings]);

  // Setup scroll spy using IntersectionObserver with scroll fallback
  useEffect(() => {
    if (typeof window === "undefined" || headings.length === 0) return;

    // Fallback handler based on scroll position
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140; // Offset for sticky navbar
      for (let i = headings.length - 1; i >= 0; i--) {
        const item = headings[i];
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveId(item.id);
          return;
        }
      }
    };

    if (typeof IntersectionObserver !== "undefined") {
      const observerCallback: IntersectionObserverCallback = (entries) => {
        // Find visible entries
        const visibleEntries = entries.filter((e) => e.isIntersecting);
        if (visibleEntries.length > 0) {
          // Take the one closest to the top of viewport
          visibleEntries.sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );
          setActiveId(visibleEntries[0].target.id);
        }
      };

      const observer = new IntersectionObserver(observerCallback, {
        rootMargin: "-90px 0px -70% 0px",
        threshold: [0, 1],
      });

      headings.forEach((h) => {
        const el = document.getElementById(h.id);
        if (el) observer.observe(el);
      });

      window.addEventListener("scroll", handleScroll, { passive: true });

      return () => {
        observer.disconnect();
        window.removeEventListener("scroll", handleScroll);
      };
    } else {
      window.addEventListener("scroll", handleScroll, { passive: true });
      return () => window.removeEventListener("scroll", handleScroll);
    }
  }, [headings]);

  const scrollToHeading = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (typeof window === "undefined") return;

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      try {
        window.history.pushState(null, "", `#${id}`);
      } catch {
        // Safe fallback for restricted environments
      }
      setActiveId(id);
    }
  };

  const scrollToTop = () => {
    if (typeof window === "undefined") return;
    try {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    } catch {
      // Safe fallback
    }
    if (document.documentElement) document.documentElement.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
  };

  if (!headings || headings.length === 0) {
    return null;
  }

  return (
    <aside
      className={`select-none text-left sticky top-28 self-start ${className}`}
      aria-label="Table of contents"
    >
      <div className="max-h-[calc(100vh-8rem)] overflow-y-auto pl-5 border-l border-[#EAE7E1] dark:border-[#3B3F49] scrollbar-thin">
        {/* Header */}
        <div className="flex items-center gap-2 pb-3 mb-2 font-mono text-xs font-bold uppercase tracking-wider text-[#181A1F] dark:text-[#F5F2ED]">
          <ListIcon className="w-3.5 h-3.5 text-[#D95D39] dark:text-[#E47755]" />
          <span>On this page</span>
        </div>

        {/* Headings List */}
        <nav className="space-y-1">
          {headings.map((heading) => {
            const isActive = activeId === heading.id;
            const isSub = heading.level === 3;

            return (
              <a
                key={heading.id}
                href={`#${heading.id}`}
                onClick={(e) => scrollToHeading(heading.id, e)}
                className={`group flex items-start py-1.5 transition-all text-sm leading-snug -ml-[21px] pl-5 border-l-2 ${
                  isSub ? "text-xs pl-7" : ""
                } ${
                  isActive
                    ? "font-semibold text-[#D95D39] dark:text-[#E47755] border-[#D95D39] dark:border-[#E47755] bg-gradient-to-r from-[#FDF1ED]/80 dark:from-[#3A2724]/40 to-transparent rounded-r-md"
                    : "text-[#646A73] dark:text-[#A6A8B0] hover:text-[#181A1F] dark:hover:text-[#F5F2ED] border-transparent hover:border-[#D5D1C7] dark:hover:border-[#4A505C]"
                }`}
              >
                <span className="truncate">{heading.text.replace(/`([^`]+)`/g, "$1")}</span>
              </a>
            );
          })}
        </nav>

        {/* Bottom Utility Actions */}
        <div className="mt-8 pt-5 border-t border-[#EAE7E1] dark:border-[#3B3F49] space-y-3 font-mono text-xs text-[#858A93] dark:text-[#777D88]">
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-2 text-[#646A73] dark:text-[#A6A8B0] hover:text-[#D95D39] dark:hover:text-[#E47755] transition-colors cursor-pointer group"
          >
            <ArrowUpIcon className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
            <span>Back to top</span>
          </button>

          <a
            href="https://github.com/RovixJS/rovixjs"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-[#646A73] dark:text-[#A6A8B0] hover:text-[#181A1F] dark:hover:text-[#F5F2ED] transition-colors"
          >
            <GitHubIcon className="w-3.5 h-3.5" />
            <span>Edit on GitHub</span>
            <ExternalLinkIcon className="w-3 h-3 opacity-60 ml-auto" />
          </a>
        </div>
      </div>
    </aside>
  );
}
