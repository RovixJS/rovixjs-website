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
      className={`inline-flex items-center gap-2 px-3 py-1.5 text-base font-mono rounded-lg transition-colors border ${
        copied
          ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/40"
          : "bg-slate-800 dark:bg-[#151B22] text-slate-300 dark:text-[#B0B8C4] border-slate-700 dark:border-[#303A48] hover:bg-slate-700 dark:hover:bg-[#1C232C] hover:text-white dark:hover:text-[#EDEDEF]"
      } ${className}`}
    >
      {copied ? <CheckIcon className="w-4 h-4 text-emerald-400" /> : <CopyIcon className="w-4 h-4" />}
      <span>{copied ? "Copied!" : label || "Copy"}</span>
    </button>
  );
}
