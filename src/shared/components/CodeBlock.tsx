import React from "react";
import { CopyButton } from "./CopyButton.js";
import { highlightCode, resolveFileMeta, type FileMetadata } from "../syntax-highlighter.js";

export interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  className?: string;
  showLineNumbers?: boolean;
}

/* -------------------------------------------------------------------------- */
/* Upgraded Vector SVG Logos for Supported Development File Types             */
/* -------------------------------------------------------------------------- */

export function TypeScriptLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="4" fill="#3178C6" />
      <path
        d="M4.5 10.5h6v1.8h-2.1v6.2h-1.8v-6.2h-2.1V10.5zm6.5 5.2c.4.8 1.1 1.2 2.1 1.2.9 0 1.5-.4 1.5-1 0-.6-.5-.9-1.4-1.2l-.7-.2c-1.3-.4-2.1-1.1-2.1-2.3 0-1.5 1.2-2.4 2.8-2.4 1.3 0 2.2.4 2.8 1.4l-1.3 1c-.3-.5-.7-.8-1.5-.8-.7 0-1.1.3-1.1.8 0 .5.4.7 1.2.9l.7.2c1.6.5 2.3 1.3 2.3 2.5 0 1.6-1.2 2.6-3.1 2.6-1.6 0-2.6-.6-3.2-1.7l1.3-1z"
        fill="white"
      />
    </svg>
  );
}

export function JavaScriptLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="4" fill="#F7DF1E" />
      <path
        d="M6.5 15.5l1.5-.9c.3.6.7.9 1.4.9.7 0 1.1-.3 1.1-.9v-5.2h1.8v5.2c0 1.6-1 2.5-2.8 2.5-1.5 0-2.5-.7-3-1.6zm7 0l1.4-.9c.4.7.9 1 1.8 1 .8 0 1.3-.4 1.3-.9 0-.6-.5-.8-1.4-1.2l-.5-.2c-1.4-.6-2.3-1.3-2.3-2.6 0-1.5 1.2-2.5 2.8-2.5 1.4 0 2.3.5 2.9 1.5l-1.3.9c-.3-.6-.7-.8-1.5-.8-.7 0-1.1.3-1.1.8 0 .5.4.7 1.2 1l.5.2c1.6.6 2.5 1.3 2.5 2.8 0 1.6-1.3 2.6-3.1 2.6-1.8 0-2.9-.8-3.4-1.9z"
        fill="#000000"
      />
    </svg>
  );
}

export function DockerLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="4" fill="#08233A" />
      <rect x="6.5" y="6" width="2" height="1.8" rx="0.3" fill="#2496ED" />
      <rect x="9.5" y="6" width="2" height="1.8" rx="0.3" fill="#2496ED" />
      <rect x="12.5" y="6" width="2" height="1.8" rx="0.3" fill="#2496ED" />
      <rect x="3.5" y="8.5" width="2" height="1.8" rx="0.3" fill="#2496ED" />
      <rect x="6.5" y="8.5" width="2" height="1.8" rx="0.3" fill="#2496ED" />
      <rect x="9.5" y="8.5" width="2" height="1.8" rx="0.3" fill="#2496ED" />
      <rect x="12.5" y="8.5" width="2" height="1.8" rx="0.3" fill="#2496ED" />
      <rect x="15.5" y="8.5" width="2" height="1.8" rx="0.3" fill="#2496ED" />
      <path
        d="M21.5 11.2c-.3-.2-1-.2-1.5 0-.1-.6-.5-1.1-1.1-1.4l-.5-.2-.3.4c-.4.6-.4 1.4-.2 2-.8.4-1.9.6-3.4.6H2.5c-.3 1.7.3 3.3 1.3 4.4 1.2 1.3 2.9 2 5.1 2 4.1 0 7.3-1.9 8.7-5.3.9 0 2.2-.4 3.4-1.8.2-.3.2-.5 0-.7z"
        fill="#2496ED"
      />
      <circle cx="5.5" cy="13.2" r="0.6" fill="#08233A" />
    </svg>
  );
}

export function JsonLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="4" fill="#2D2112" />
      <path
        d="M8 7c-1.1 0-2 .9-2 2v1.5c0 .8-.7 1.5-1.5 1.5.8 0 1.5.7 1.5 1.5V15c0 1.1.9 2 2 2h1v-1.5H8c-.3 0-.5-.2-.5-.5v-1.8c0-.9-.6-1.7-1.5-1.7.9 0 1.5-.8 1.5-1.7V9c0-.3.2-.5.5-.5h1V7H8zm8 0c1.1 0 2 .9 2 2v1.5c0 .8.7 1.5 1.5 1.5-.8 0-1.5.7-1.5 1.5V15c0 1.1-.9 2-2 2h-1v-1.5h1c.3 0 .5-.2.5-.5v-1.8c0-.9.6-1.7 1.5-1.7-.9 0-1.5-.8-1.5-1.7V9c0-.3-.2-.5-.5-.5h-1V7h1z"
        fill="#F59E0B"
      />
    </svg>
  );
}

export function ShellLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="4" fill="#2A1B18" />
      <path d="M6 8l4 4-4 4" stroke="#E47755" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 16h6" stroke="#E47755" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function EnvLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="4" fill="#0E2E23" />
      <path d="M7 6v12M12 6v12M17 6v12" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="7" cy="10" r="2" fill="#10B981" />
      <circle cx="12" cy="14" r="2" fill="#10B981" />
      <circle cx="17" cy="8" r="2" fill="#10B981" />
    </svg>
  );
}

export function SqlLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="4" fill="#1E1B4B" />
      <ellipse cx="12" cy="7" rx="6" ry="2.5" fill="#6366F1" />
      <path d="M6 7v4.5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V7" stroke="#818CF8" strokeWidth="1.5" />
      <path d="M6 11.5V16c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-4.5" stroke="#818CF8" strokeWidth="1.5" />
    </svg>
  );
}

export function YamlLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="4" fill="#3B1219" />
      <path d="M7 8l3 4.5V16h2v-3.5L15 8h-2.1l-1.9 3.2L9.1 8H7z" fill="#FB7185" />
      <circle cx="17" cy="15" r="1.2" fill="#FB7185" />
    </svg>
  );
}

export function HtmlLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="4" fill="#381912" />
      <path
        d="M8.5 8.5L5 12l3.5 3.5M15.5 8.5L19 12l-3.5 3.5M13.5 6.5l-3 11"
        stroke="#F97316"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CssLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="4" fill="#131C3D" />
      <path d="M9 7l-1.5 10M16.5 7L15 17M6.5 10.5h11M5.5 13.5h11" stroke="#60A5FA" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function MarkdownLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="4" fill="#0C263D" />
      <path
        d="M5 8.5v7h2.2v-3.8l1.8 2.2 1.8-2.2v3.8H13v-7h-2l-2 2.5-2-2.5H5zm10 0v4.2h-1.8L16 16l2.8-3.3H17V8.5h-2z"
        fill="#38BDF8"
      />
    </svg>
  );
}

export function FolderLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="4" fill="#2A1B18" />
      <path
        d="M5 7.5A1.5 1.5 0 016.5 6h3.1c.4 0 .8.2 1.1.5L12 8h5.5A1.5 1.5 0 0119 9.5v7a1.5 1.5 0 01-1.5 1.5h-11A1.5 1.5 0 015 16.5v-9z"
        fill="#E47755"
      />
    </svg>
  );
}

export function GenericFileLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="4" fill="#262A33" />
      <path d="M7 6h6l4 4v8a1 1 0 01-1 1H7a1 1 0 01-1-1V7a1 1 0 011-1z" stroke="#9CA3AF" strokeWidth="1.5" />
      <path d="M13 6v4h4" stroke="#9CA3AF" strokeWidth="1.5" />
    </svg>
  );
}

export function FileIcon({ type }: { type: FileMetadata["badgeType"] }) {
  switch (type) {
    case "ts":
      return <TypeScriptLogo className="w-4 h-4 shrink-0 shadow-2xs rounded-[4px]" />;
    case "js":
      return <JavaScriptLogo className="w-4 h-4 shrink-0 shadow-2xs rounded-[4px]" />;
    case "docker":
      return <DockerLogo className="w-4 h-4 shrink-0 shadow-2xs rounded-[4px]" />;
    case "json":
      return <JsonLogo className="w-4 h-4 shrink-0 shadow-2xs rounded-[4px]" />;
    case "shell":
      return <ShellLogo className="w-4 h-4 shrink-0 shadow-2xs rounded-[4px]" />;
    case "env":
      return <EnvLogo className="w-4 h-4 shrink-0 shadow-2xs rounded-[4px]" />;
    case "sql":
      return <SqlLogo className="w-4 h-4 shrink-0 shadow-2xs rounded-[4px]" />;
    case "yaml":
      return <YamlLogo className="w-4 h-4 shrink-0 shadow-2xs rounded-[4px]" />;
    case "html":
      return <HtmlLogo className="w-4 h-4 shrink-0 shadow-2xs rounded-[4px]" />;
    case "css":
      return <CssLogo className="w-4 h-4 shrink-0 shadow-2xs rounded-[4px]" />;
    case "md":
      return <MarkdownLogo className="w-4 h-4 shrink-0 shadow-2xs rounded-[4px]" />;
    case "folder":
      return <FolderLogo className="w-4 h-4 shrink-0 shadow-2xs rounded-[4px]" />;
    default:
      return <GenericFileLogo className="w-4 h-4 shrink-0 shadow-2xs rounded-[4px]" />;
  }
}

export function CodeBlock({
  code,
  language = "bash",
  filename,
  className = "",
  showLineNumbers: forceLineNumbers,
}: CodeBlockProps) {
  const fileMeta = resolveFileMeta(filename, language);
  const lines = highlightCode(code, language);
  const showLineNumbers = forceLineNumbers !== undefined ? forceLineNumbers : lines.length > 1;

  return (
    <div
      className={`code-block-container my-6 rounded-2xl overflow-hidden border border-[#EAE7E1] dark:border-[#3B3F49] bg-[#FAF9F6] dark:bg-[#20232B] shadow-soft transition-colors ${className}`}
    >
      {/* Editor Header Bar / VS Code Window Chrome */}
      <div className="flex items-center justify-between px-3.5 sm:px-4 py-2.5 bg-[#F0ECE4] dark:bg-[#181A1F] border-b border-[#EAE7E1] dark:border-[#30343E] text-sm font-mono">
        <div className="flex items-center gap-3 min-w-0">
          {/* macOS / IDE Window Controls */}
          <div className="flex items-center gap-1.5 mr-1 shrink-0 select-none" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/85 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/85 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/85 inline-block" />
          </div>

          {/* Active File Tab with Upgraded Logo */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#FAF9F6] dark:bg-[#20232B] border border-[#EAE7E1] dark:border-[#30343E] shadow-xs text-xs sm:text-sm">
            <FileIcon type={fileMeta.badgeType} />
            <div className="flex items-center truncate">
              {fileMeta.directory && (
                <span className="text-[#858A93] dark:text-[#777D88] font-normal truncate">
                  {fileMeta.directory}
                </span>
              )}
              <span className="text-[#181A1F] dark:text-[#F5F2ED] font-semibold tracking-tight">
                {fileMeta.filename}
              </span>
            </div>
          </div>
        </div>

        {/* Right Action: Language indicator & Copy Button */}
        <div className="flex items-center gap-2.5 shrink-0 ml-3">
          {(Boolean(filename?.trim()) || fileMeta.filename.toUpperCase() !== fileMeta.badgeLabel.toUpperCase()) && (
            <span className="hidden sm:inline-block text-[11px] font-mono uppercase px-2 py-0.5 rounded bg-[#EAE7E1] dark:bg-[#262A33] text-[#646A73] dark:text-[#A6A8B0] border border-[#DDD9D1] dark:border-[#3B3F49]">
              {fileMeta.badgeLabel}
            </span>
          )}
          <CopyButton text={code} />
        </div>
      </div>

      {/* Code Content Area with Line Numbers and Horizontal Scrolling */}
      <div className="overflow-x-auto p-4 sm:p-5 text-sm sm:text-base font-mono leading-relaxed code-block-content bg-[#FAF9F6] dark:bg-[#20232B]">
        <table className="w-full border-collapse font-mono text-sm sm:text-base m-0">
          <tbody>
            {lines.map((line) => (
              <tr
                key={line.lineNumber}
                className="hover:bg-[#F0ECE4]/60 dark:hover:bg-[#262A33]/60 transition-colors"
              >
                {showLineNumbers && (
                  <td className="w-10 pr-4 pl-1 text-right select-none text-[#858A93] dark:text-[#777D88] font-mono text-xs sm:text-sm align-top border-r border-[#EAE7E1] dark:border-[#30343E]">
                    {line.lineNumber}
                  </td>
                )}
                <td
                  className={`${
                    showLineNumbers ? "pl-4" : "pl-1"
                  } pr-2 align-top whitespace-pre text-[#181A1F] dark:text-[#D6D8DE]`}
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
