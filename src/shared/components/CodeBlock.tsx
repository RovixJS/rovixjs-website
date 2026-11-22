import React from "react";
import { CopyButton } from "./CopyButton.js";
import { highlightCode, parseFilePath } from "../syntax-highlighter.js";

export interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  className?: string;
  showLineNumbers?: boolean;
}

function FileTypeBadge({ type, label }: { type: string; label: string }) {
  let badgeStyle = "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30";
  if (type === "ts") {
    badgeStyle = "bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30";
  } else if (type === "js") {
    badgeStyle = "bg-yellow-500/15 text-yellow-700 dark:text-yellow-300 border-yellow-500/30";
  } else if (type === "json") {
    badgeStyle = "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30";
  } else if (type === "env") {
    badgeStyle = "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30";
  } else if (type === "docker") {
    badgeStyle = "bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30";
  } else if (type === "shell") {
    badgeStyle = "bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30";
  } else if (type === "sql") {
    badgeStyle = "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30";
  } else if (type === "yaml") {
    badgeStyle = "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30";
  }

  return (
    <span
      className={`px-1.5 py-0.5 text-xs font-mono font-bold rounded border ${badgeStyle} select-none shrink-0`}
    >
      {label}
    </span>
  );
}

export function CodeBlock({
  code,
  language = "bash",
  filename,
  className = "",
  showLineNumbers: forceLineNumbers,
}: CodeBlockProps) {
  const fileMeta = parseFilePath(filename);
  const lines = highlightCode(code, language);
  const showLineNumbers = forceLineNumbers !== undefined ? forceLineNumbers : lines.length > 1;

  return (
    <div
      className={`code-block-container my-6 rounded-2xl overflow-hidden border border-slate-200 dark:border-[#222933] bg-[#F8FAFC] dark:bg-[#07090D] shadow-lg transition-colors ${className}`}
    >
      {/* Code Header Bar / Window Chrome */}
      <div className="flex items-center justify-between px-4 sm:px-5 py-3 bg-slate-100 dark:bg-[#0D1117] border-b border-slate-200 dark:border-[#1E2633] text-base font-mono">
        <div className="flex items-center gap-3 min-w-0">
          {/* macOS / IDE Window Controls */}
          <div className="flex gap-2 mr-1 shrink-0 select-none" aria-hidden="true">
            <span className="w-3 h-3 rounded-full bg-[#EF4444]/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#F59E0B]/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#10B981]/80 inline-block" />
          </div>

          {/* Warm Golden / Amber File Path Header (Fastify Inspiration) */}
          {fileMeta ? (
            <div className="flex items-center gap-2 truncate text-base">
              <FileTypeBadge type={fileMeta.badgeType} label={fileMeta.badgeLabel} />
              <span className="truncate">
                {fileMeta.directory && (
                  <span className="text-slate-500 dark:text-slate-400 font-normal">
                    {fileMeta.directory}
                  </span>
                )}
                <span className="text-amber-700 dark:text-amber-400 font-semibold tracking-tight">
                  {fileMeta.filename}
                </span>
              </span>
            </div>
          ) : (
            <span className="text-slate-500 dark:text-slate-400 uppercase font-mono text-xs font-bold tracking-wider">
              {language}
            </span>
          )}
        </div>

        {/* Right Action: Language indicator & Copy Button */}
        <div className="flex items-center gap-3 shrink-0 ml-3">
          {filename && (
            <span className="hidden sm:inline-block text-xs font-mono uppercase px-2 py-0.5 rounded bg-slate-200/70 dark:bg-[#151B22] text-slate-600 dark:text-slate-400 border border-slate-300/60 dark:border-[#253040]">
              {language}
            </span>
          )}
          <CopyButton text={code} />
        </div>
      </div>

      {/* Code Content Area with Line Numbers and Horizontal Scrolling */}
      <div className="overflow-x-auto p-4 sm:p-5 text-base font-mono leading-relaxed code-block-content bg-white dark:bg-[#07090D]">
        <table className="w-full border-collapse font-mono text-base m-0">
          <tbody>
            {lines.map((line) => (
              <tr
                key={line.lineNumber}
                className="hover:bg-slate-100/60 dark:hover:bg-slate-800/30 transition-colors"
              >
                {showLineNumbers && (
                  <td className="w-10 pr-4 pl-1 text-right select-none text-slate-400 dark:text-slate-600 font-mono text-sm align-top border-r border-slate-200 dark:border-[#1E2633]/60">
                    {line.lineNumber}
                  </td>
                )}
                <td
                  className={`${
                    showLineNumbers ? "pl-4" : "pl-1"
                  } pr-2 align-top whitespace-pre text-slate-900 dark:text-[#EDEDEF]`}
                  dangerouslySetInnerHTML={{ __html: line.html }}
                />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
