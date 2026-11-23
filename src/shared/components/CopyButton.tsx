import React, { useState } from "react";
import { CopyIcon, CheckIcon } from "./Icons.js";

export interface CopyButtonProps {
  text: string;
  className?: string;
  label?: string;
}

export function CopyButton({ text, className = "", label }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label="Copy code to clipboard"
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs sm:text-sm font-mono rounded-lg transition-all border ${
        copied
          ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/40"
          : "bg-white dark:bg-[#262A33] text-[#646A73] dark:text-[#A6A8B0] border-[#EAE7E1] dark:border-[#3B3F49] hover:bg-[#FDF1ED] hover:text-[#D95D39] hover:border-[#D95D39]/40 dark:hover:bg-[#30343E] dark:hover:text-[#F5F2ED] dark:hover:border-[#D95D39]/40 shadow-xs"
      } ${className}`}
    >
      {copied ? <CheckIcon className="w-3.5 h-3.5 text-emerald-500" /> : <CopyIcon className="w-3.5 h-3.5" />}
      <span>{copied ? "Copied!" : label || "Copy"}</span>
    </button>
  );
}
