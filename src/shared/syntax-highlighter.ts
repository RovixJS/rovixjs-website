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
import "prismjs/components/prism-markup.js";
import "prismjs/components/prism-markdown.js";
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
  | "markup"
  | "markdown"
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
    case "html":
    case "htm":
    case "xml":
    case "svg":
    case "markup":
      return "markup";
    case "md":
    case "markdown":
      return "markdown";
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
  badgeType:
    | "ts"
    | "js"
    | "json"
    | "env"
    | "docker"
    | "shell"
    | "sql"
    | "yaml"
    | "html"
    | "css"
    | "md"
    | "folder"
    | "generic";
}

/**
 * Parses file paths like "src/config/app.config.ts" into directory, filename, and extension
 * with appropriate badge types for VS Code IDE styling.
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

  if (filename.toLowerCase() === "project structure" || filename.toLowerCase().includes("tree")) {
    badgeLabel = "TREE";
    badgeType = "folder";
  } else if (filename.toLowerCase().includes("dockerfile") || filename.toLowerCase().includes("docker-compose")) {
    badgeLabel = "DOCKER";
    badgeType = "docker";
  } else if (extension === ".ts" || extension === ".tsx") {
    badgeLabel = extension === ".tsx" ? "TSX" : "TS";
    badgeType = "ts";
  } else if (extension === ".js" || extension === ".jsx" || extension === ".mjs" || extension === ".cjs") {
    badgeLabel = extension.includes("x") ? "JSX" : "JS";
    badgeType = "js";
  } else if (extension === ".json") {
    badgeLabel = "JSON";
    badgeType = "json";
  } else if (filename.startsWith(".env") || extension === ".env") {
    badgeLabel = "ENV";
    badgeType = "env";
  } else if (extension === ".sh" || extension === ".bash") {
    badgeLabel = "BASH";
    badgeType = "shell";
  } else if (extension === ".sql") {
    badgeLabel = "SQL";
    badgeType = "sql";
  } else if (extension === ".yaml" || extension === ".yml") {
    badgeLabel = "YAML";
    badgeType = "yaml";
  } else if (extension === ".html" || extension === ".htm") {
    badgeLabel = "HTML";
    badgeType = "html";
  } else if (extension === ".css") {
    badgeLabel = "CSS";
    badgeType = "css";
  } else if (extension === ".md" || extension === ".markdown") {
    badgeLabel = "MD";
    badgeType = "md";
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

/**
 * Resolves full file and badge metadata from either a filename or language specification.
 */
export function resolveFileMeta(filePath?: string, language?: string): FileMetadata {
  if (filePath) {
    const parsed = parseFilePath(filePath);
    if (parsed) return parsed;
  }

  const normLang = normalizeLanguage(language);
  switch (normLang) {
    case "typescript":
    case "tsx":
      return {
        directory: "",
        filename: normLang === "tsx" ? "Component.tsx" : "TypeScript",
        extension: normLang === "tsx" ? ".tsx" : ".ts",
        badgeLabel: normLang === "tsx" ? "TSX" : "TS",
        badgeType: "ts",
      };
    case "javascript":
    case "jsx":
      return {
        directory: "",
        filename: normLang === "jsx" ? "Component.jsx" : "JavaScript",
        extension: normLang === "jsx" ? ".jsx" : ".js",
        badgeLabel: normLang === "jsx" ? "JSX" : "JS",
        badgeType: "js",
      };
    case "docker":
      return {
        directory: "",
        filename: "Dockerfile",
        extension: "",
        badgeLabel: "DOCKER",
        badgeType: "docker",
      };
    case "bash":
      return {
        directory: "",
        filename: "Terminal",
        extension: ".sh",
        badgeLabel: "BASH",
        badgeType: "shell",
      };
    case "json":
      return {
        directory: "",
        filename: "data.json",
        extension: ".json",
        badgeLabel: "JSON",
        badgeType: "json",
      };
    case "yaml":
      return {
        directory: "",
        filename: "config.yaml",
        extension: ".yaml",
        badgeLabel: "YAML",
        badgeType: "yaml",
      };
    case "sql":
      return {
        directory: "",
        filename: "query.sql",
        extension: ".sql",
        badgeLabel: "SQL",
        badgeType: "sql",
      };
    case "html":
    case "markup":
      return {
        directory: "",
        filename: "index.html",
        extension: ".html",
        badgeLabel: "HTML",
        badgeType: "html",
      };
    case "css":
      return {
        directory: "",
        filename: "styles.css",
        extension: ".css",
        badgeLabel: "CSS",
        badgeType: "css",
      };
    case "markdown":
      return {
        directory: "",
        filename: "README.md",
        extension: ".md",
        badgeLabel: "MD",
        badgeType: "md",
      };
    case "env":
      return {
        directory: "",
        filename: ".env",
        extension: ".env",
        badgeLabel: "ENV",
        badgeType: "env",
      };
    default:
      return {
        directory: "",
        filename: (language || "Text").toUpperCase(),
        extension: "",
        badgeLabel: (language || "TEXT").toUpperCase(),
        badgeType: "generic",
      };
  }
}
