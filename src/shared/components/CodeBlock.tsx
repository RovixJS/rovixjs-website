import React from "react";
import { CopyButton } from "./CopyButton.js";

export interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  className?: string;
}

export function CodeBlock({ code, language = "bash", filename, className = "" }: CodeBlockProps) {
  return (
    <div className={`my-4 rounded-xl overflow-hidden border border-slate-800 bg-[#070A12] shadow-xl ${className}`}>
      {/* Code Header Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#0D121F] border-b border-slate-800/80 text-xs text-slate-400 font-mono">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5 mr-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70 inline-block" />
          </div>
          {filename && <span className="text-slate-200 font-medium">{filename}</span>}
          {!filename && <span className="text-slate-400 uppercase text-[11px]">{language}</span>}
        </div>
        <CopyButton text={code} />
      </div>

      {/* Code Content */}
      <div className="p-4 overflow-x-auto text-xs sm:text-[13px] font-mono leading-relaxed text-slate-200">
        <pre className="m-0 font-mono">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}
