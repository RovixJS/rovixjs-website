import React, { useState, useRef, useEffect } from "react";
import { useTheme, type ThemePreference } from "../theme.js";
import { SunIcon, MoonIcon, MonitorIcon, CheckIcon, ChevronDownIcon } from "./Icons.js";

const THEME_OPTIONS: { id: ThemePreference; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "light", label: "Light", icon: SunIcon },
  { id: "dark", label: "Dark", icon: MoonIcon },
  { id: "system", label: "System", icon: MonitorIcon },
];

export interface ThemeSwitcherProps {
  className?: string;
}

export function ThemeSwitcher({ className = "" }: ThemeSwitcherProps) {
  const { preference, resolvedTheme, setPreference } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState<number>(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isOpen]);

  // Focus management when dropdown opens
  useEffect(() => {
    if (isOpen) {
      const activeIdx = THEME_OPTIONS.findIndex((opt) => opt.id === preference);
      const targetIdx = activeIdx >= 0 ? activeIdx : 0;
      setFocusedIndex(targetIdx);
      setTimeout(() => {
        itemRefs.current[targetIdx]?.focus();
      }, 50);
    }
  }, [isOpen, preference]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) {
      if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setIsOpen(true);
      }
      return;
    }

    if (e.key === "Escape") {
      e.preventDefault();
      setIsOpen(false);
      triggerRef.current?.focus();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = (focusedIndex + 1) % THEME_OPTIONS.length;
      setFocusedIndex(next);
      itemRefs.current[next]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = (focusedIndex - 1 + THEME_OPTIONS.length) % THEME_OPTIONS.length;
      setFocusedIndex(prev);
      itemRefs.current[prev]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      setFocusedIndex(0);
      itemRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      setFocusedIndex(THEME_OPTIONS.length - 1);
      itemRefs.current[THEME_OPTIONS.length - 1]?.focus();
    }
  };

  const handleSelect = (pref: ThemePreference) => {
    setPreference(pref);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div ref={containerRef} className={`relative inline-block text-left ${className}`}>
      {/* Desktop & Compact Trigger Button */}
      <button
        ref={triggerRef}
        type="button"
        id="theme-switcher-button"
        onClick={() => setIsOpen(!isOpen)}
        onKeyDown={handleKeyDown}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label={`Current theme: ${preference} (${resolvedTheme}). Select theme`}
        title={`Current theme: ${preference} (${resolvedTheme})`}
        className="flex items-center gap-2 p-2 sm:px-3 sm:py-2 rounded-xl bg-white dark:bg-[#262A33] border border-[#EAE7E1] dark:border-[#3B3F49] text-[#181A1F] dark:text-[#F5F2ED] hover:bg-[#FDF1ED] dark:hover:bg-[#30343E] hover:border-[#D95D39]/40 dark:hover:border-[#D95D39]/40 focus:outline-none focus:ring-2 focus:ring-[#D95D39]/40 shadow-xs transition-all duration-200"
      >
        <span className="relative flex items-center justify-center w-5 h-5">
          {resolvedTheme === "dark" ? (
            <MoonIcon className="w-5 h-5 text-[#C59B6D] dark:text-[#E47755] transition-transform duration-200 transform scale-100 rotate-0" />
          ) : (
            <SunIcon className="w-5 h-5 text-[#D95D39] transition-transform duration-200 transform scale-100 rotate-0" />
          )}
        </span>
        <span className="hidden sm:inline-block text-sm font-medium capitalize">
          {preference}
        </span>
        <ChevronDownIcon
          className={`w-3.5 h-3.5 text-[#858A93] dark:text-[#777D88] transition-transform duration-200 ${
            isOpen ? "transform rotate-180" : ""
          }`}
        />
      </button>

      {/* Accessible Dropdown Menu */}
      {isOpen && (
        <div
          role="menu"
          aria-orientation="vertical"
          aria-labelledby="theme-switcher-button"
          className="absolute right-0 mt-2 w-44 rounded-2xl bg-white dark:bg-[#262A33] border border-[#EAE7E1] dark:border-[#3B3F49] shadow-card py-1.5 z-50 focus:outline-none animate-fadeIn backdrop-blur-md"
        >
          <div className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#858A93] dark:text-[#777D88] border-b border-[#EAE7E1] dark:border-[#3B3F49]">
            Select Theme
          </div>
          {THEME_OPTIONS.map((opt, idx) => {
            const Icon = opt.icon;
            const isSelected = preference === opt.id;
            return (
              <button
                key={opt.id}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                role="menuitemradio"
                aria-checked={isSelected}
                tabIndex={focusedIndex === idx ? 0 : -1}
                onClick={() => handleSelect(opt.id)}
                onKeyDown={handleKeyDown}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 text-sm transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-[#FDF1ED] dark:bg-[#3A2724] text-[#D95D39] dark:text-[#E47755] font-semibold"
                    : "text-[#181A1F] dark:text-[#A6A8B0] hover:bg-[#F8F6F2] dark:hover:bg-[#30343E] hover:text-[#181A1F] dark:hover:text-[#F5F2ED]"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon
                    className={`w-4 h-4 ${
                      opt.id === "light"
                        ? "text-[#D95D39]"
                        : opt.id === "dark"
                        ? "text-[#C59B6D] dark:text-[#E47755]"
                        : "text-[#858A93] dark:text-[#777D88]"
                    }`}
                  />
                  <span>{opt.label}</span>
                </div>
                {isSelected && <CheckIcon className="w-4 h-4 text-[#D95D39] dark:text-[#E47755]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function MobileThemeSegmented({ className = "" }: { className?: string }) {
  const { preference, setPreference } = useTheme();

  return (
    <div className={`space-y-2 ${className}`}>
      <div className="text-xs font-semibold uppercase tracking-wider text-[#858A93] dark:text-[#777D88]">
        Theme Preference
      </div>
      <div
        role="radiogroup"
        aria-label="Theme preference"
        className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#F8F6F2] dark:bg-[#1E2128] border border-[#EAE7E1] dark:border-[#3B3F49]"
      >
        {THEME_OPTIONS.map((opt) => {
          const Icon = opt.icon;
          const isSelected = preference === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => setPreference(opt.id)}
              className={`flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-sm font-medium transition-all ${
                isSelected
                  ? "bg-white dark:bg-[#262A33] text-[#D95D39] dark:text-[#E47755] shadow-xs border border-[#EAE7E1] dark:border-[#3B3F49] font-semibold"
                  : "text-[#646A73] dark:text-[#A6A8B0] hover:text-[#181A1F] dark:hover:text-[#F5F2ED]"
              }`}
            >
              <Icon
                className={`w-4 h-4 ${
                  opt.id === "light"
                    ? "text-[#D95D39]"
                    : opt.id === "dark"
                    ? "text-[#C59B6D] dark:text-[#E47755]"
                    : "text-[#858A93] dark:text-[#777D88]"
                }`}
              />
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
