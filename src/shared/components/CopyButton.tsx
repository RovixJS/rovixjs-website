import React, { useState } from "react";
import { CopyIcon, CheckIcon } from "./Icons.js";

export interface CopyButtonProps {
  text: string;
  className?: string;
  label?: string;
}

export function CopyButton({ text, className = "", label }: CopyButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  const copyViaFallback = (value: string): boolean => {
    if (typeof document === "undefined") return false;
    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    textarea.style.pointerEvents = "none";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    } finally {
      document.body.removeChild(textarea);
    }
    return ok;
  };

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    let succeeded = false;
    if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(text);
        succeeded = true;
      } catch {
        succeeded = copyViaFallback(text);
      }
    } else {
      succeeded = copyViaFallback(text);
    }
    setStatus(succeeded ? "copied" : "failed");
    setTimeout(() => setStatus("idle"), succeeded ? 2000 : 2500);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={status === "failed" ? "Copy to clipboard failed" : "Copy code to clipboard"}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs sm:text-sm font-mono rounded-lg transition-all border ${
        status === "copied"
          ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/40"
          : status === "failed"
            ? "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/40"
            : "bg-white dark:bg-[#262A33] text-[#646A73] dark:text-[#A6A8B0] border-[#EAE7E1] dark:border-[#3B3F49] hover:bg-[#FDF1ED] hover:text-[#D95D39] hover:border-[#D95D39]/40 dark:hover:bg-[#30343E] dark:hover:text-[#F5F2ED] dark:hover:border-[#D95D39]/40 shadow-xs"
      } ${className}`}
    >
      {status === "copied" ? (
        <CheckIcon className="w-3.5 h-3.5 text-emerald-500" />
      ) : (
        <CopyIcon className="w-3.5 h-3.5" />
      )}
      <span>{status === "copied" ? "Copied!" : status === "failed" ? "Copy failed" : label || "Copy"}</span>
    </button>
  );
}
