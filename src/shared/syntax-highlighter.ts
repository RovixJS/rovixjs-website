import Prism from "prismjs";
import "prismjs/components/prism-javascript.js";
import "prismjs/components/prism-typescript.js";
import "prismjs/components/prism-jsx.js";
import "prismjs/components/prism-tsx.js";
import "prismjs/components/prism-bash.js";
import "prismjs/components/prism-json.js";
import "prismjs/components/prism-yaml.js";
import "prismjs/components/prism-sql.js";
import "prismjs/components/prism-css.js";
import "prismjs/components/prism-docker.js";

// Custom grammar for Environment / .env files
if (!Prism.languages.env) {
  Prism.languages.env = {
    comment: /#.*/,
    key: {
      pattern: /^[a-zA-Z_][a-zA-Z0-9_]*(?=\s*=)/m,
      alias: "attr-name",
    },
    operator: /=/,
    string: {
      pattern: /(=\s*)(?:"[^"]*"|'[^']*'|[^\r\n#]+)/,
      lookbehind: true,
    },
    number: /\b\d+\b/,
    boolean: /\b(true|false)\b/i,
  };
}

export type SupportedLanguage =
  | "typescript"
  | "javascript"
  | "jsx"
  | "tsx"
  | "bash"
  | "json"
  | "yaml"
  | "sql"
  | "css"
  | "dockerfile"
  | "env"
  | "text";

/**
 * Maps common aliases to supported Prism grammar keys
 */
export function normalizeLanguage(lang?: string): string {
  if (!lang) return "bash";
  const normalized = lang.toLowerCase().trim();
  switch (normalized) {
    case "ts":
    case "typescript":
      return "typescript";
    case "js":
    case "javascript":
      return "javascript";
    case "tsx":
      return "tsx";
    case "jsx":
      return "jsx";
    case "sh":
    case "shell":
    case "bash":
    case "zsh":
      return "bash";
    case "json":
      return "json";
    case "yml":
    case "yaml":
      return "yaml";
    case "sql":
      return "sql";
    case "css":
      return "css";
    case "docker":
    case "dockerfile":
      return "docker";
    case "env":
    case "dotenv":
    case ".env":
      return "env";
    case "text":
    case "txt":
    case "plain":
    case "plaintext":
      return "text";
    default:
      return Prism.languages[normalized] ? normalized : "text";
  }
}

export interface HighlightedLine {
  lineNumber: number;
  html: string;
}

/**
 * Highlights raw code into line-by-line HTML strings with Prism CSS classes.
 * Produces zero inline style attributes (100% strict CSP compatible).
 */
export function highlightCode(code: string, language?: string): HighlightedLine[] {
  const normLang = normalizeLanguage(language);
  const grammar = Prism.languages[normLang] || Prism.languages.text;

  // Highlight using Prism
  const highlighted = Prism.highlight(code, grammar, normLang);

  // Split into lines preserving formatting
  const rawLines = highlighted.split(/\r?\n/);
  // If the last line is empty and code has multiple lines, remove trailing empty string
  if (rawLines.length > 1 && rawLines[rawLines.length - 1] === "") {
    rawLines.pop();
  }

  return rawLines.map((lineHtml, index) => ({
    lineNumber: index + 1,
    html: lineHtml || " ", // ensure space for empty lines to maintain vertical height
  }));
}

export interface FileMetadata {
  directory: string;
  filename: string;
  extension: string;
  badgeLabel: string;
  badgeType: "ts" | "js" | "json" | "env" | "docker" | "shell" | "sql" | "yaml" | "generic";
}

/**
 * Parses file paths like "src/config/app.config.ts" into directory, filename, and extension
 * with appropriate badge types for IDE styling.
 */
export function parseFilePath(filePath?: string): FileMetadata | null {
  if (!filePath) return null;

  const normalized = filePath.trim();
  if (!normalized) return null;

  const lastSlash = Math.max(normalized.lastIndexOf("/"), normalized.lastIndexOf("\\"));
  const directory = lastSlash >= 0 ? normalized.slice(0, lastSlash + 1) : "";
  const filename = lastSlash >= 0 ? normalized.slice(lastSlash + 1) : normalized;

  // Extract extension
  const dotIndex = filename.lastIndexOf(".");
  const extension = dotIndex >= 0 ? filename.slice(dotIndex).toLowerCase() : "";

  let badgeLabel = extension.replace(".", "").toUpperCase();
  let badgeType: FileMetadata["badgeType"] = "generic";

  if (extension === ".ts" || extension === ".tsx") {
    badgeLabel = extension === ".tsx" ? "TSX" : "TS";
    badgeType = "ts";
  } else if (extension === ".js" || extension === ".jsx" || extension === ".mjs" || extension === ".cjs") {
    badgeLabel = extension.includes("x") ? "JSX" : "JS";
    badgeType = "js";
  } else if (extension === ".json") {
    badgeLabel = "{ }";
    badgeType = "json";
  } else if (filename.startsWith(".env") || extension === ".env") {
    badgeLabel = "ENV";
    badgeType = "env";
  } else if (filename.toLowerCase().includes("dockerfile")) {
    badgeLabel = "DOCKER";
    badgeType = "docker";
  } else if (extension === ".sh" || extension === ".bash") {
    badgeLabel = "$_";
    badgeType = "shell";
  } else if (extension === ".sql") {
    badgeLabel = "SQL";
    badgeType = "sql";
  } else if (extension === ".yaml" || extension === ".yml") {
    badgeLabel = "YAML";
    badgeType = "yaml";
  } else if (!badgeLabel) {
    badgeLabel = "FILE";
  }

  return {
    directory,
    filename,
    extension,
    badgeLabel,
    badgeType,
  };
}
