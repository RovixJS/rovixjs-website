import ts from "typescript";
import path from "node:path";
import type { CompilationResult, DiagnosticItem } from "./types.ts";

function getCompilerOptions(extra?: Partial<ts.CompilerOptions>): ts.CompilerOptions {
  return {
    target: ts.ScriptTarget.ES2023,
    module: ts.ModuleKind.NodeNext,
    moduleResolution: ts.ModuleResolutionKind.NodeNext,
    strict: true,
    noImplicitAny: true,
    strictNullChecks: true,
    noUncheckedIndexedAccess: true,
    erasableSyntaxOnly: true,
    skipLibCheck: true,
    esModuleInterop: true,
    noEmit: true,
    ...extra,
  };
}

export function compileVirtualProject(
  files: Record<string, string>,
  rootDir = process.cwd(),
  extraOptions?: Partial<ts.CompilerOptions>,
): CompilationResult {
  const t0 = performance.now();
  const options = getCompilerOptions(extraOptions);
  const defaultHost = ts.createCompilerHost(options);

  // Normalize file paths to absolute with forward slashes
  const virtualFiles = new Map<string, string>();
  const virtualDirs = new Set<string>();
  const rootFilenames: string[] = [];

  for (const [relPath, content] of Object.entries(files)) {
    const absPath = path.resolve(rootDir, relPath).replace(/\\/g, "/");
    virtualFiles.set(absPath.toLowerCase(), content);
    rootFilenames.push(absPath);

    let dir = path.dirname(absPath).replace(/\\/g, "/").toLowerCase();
    while (dir && dir.length > 3) {
      virtualDirs.add(dir);
      const parent = path.dirname(dir).replace(/\\/g, "/").toLowerCase();
      if (parent === dir) break;
      dir = parent;
    }
  }

  const customHost: ts.CompilerHost = {
    ...defaultHost,
    getSourceFile(fileName, languageVersion, onError, shouldCreateNewSourceFile) {
      const normalized = fileName.replace(/\\/g, "/").toLowerCase();
      if (virtualFiles.has(normalized)) {
        return ts.createSourceFile(fileName, virtualFiles.get(normalized)!, languageVersion);
      }
      return defaultHost.getSourceFile(fileName, languageVersion, onError, shouldCreateNewSourceFile);
    },
    fileExists(fileName) {
      const normalized = fileName.replace(/\\/g, "/").toLowerCase();
      if (virtualFiles.has(normalized)) return true;
      return defaultHost.fileExists(fileName);
    },
    readFile(fileName) {
      const normalized = fileName.replace(/\\/g, "/").toLowerCase();
      if (virtualFiles.has(normalized)) return virtualFiles.get(normalized);
      return defaultHost.readFile(fileName);
    },
    directoryExists(dirName) {
      const normalized = dirName.replace(/\\/g, "/").toLowerCase();
      if (virtualDirs.has(normalized)) return true;
      return defaultHost.directoryExists ? defaultHost.directoryExists(dirName) : true;
    },
  };

  const program = ts.createProgram(rootFilenames, options, customHost);
  const rawDiagnostics = ts.getPreEmitDiagnostics(program);

  const diagnostics: DiagnosticItem[] = rawDiagnostics.map((d) => {
    let line: number | undefined;
    let column: number | undefined;
    let fileName: string | undefined;

    if (d.file) {
      fileName = d.file.fileName.replace(/\\/g, "/");
      if (d.start !== undefined) {
        const pos = d.file.getLineAndCharacterOfPosition(d.start);
        line = pos.line + 1;
        column = pos.character + 1;
      }
    }

    const message = ts.flattenDiagnosticMessageText(d.messageText, "\n");
    return {
      file: fileName,
      line,
      column,
      code: d.code,
      message,
    };
  });

  const durationMs = performance.now() - t0;
  return {
    id: Object.keys(files).join(", "),
    filename: rootFilenames[0] ?? "virtual",
    success: diagnostics.length === 0,
    diagnostics,
    durationMs,
  };
}

export function compileSnippet(
  content: string,
  options?: { filename?: string; prelude?: string; rootDir?: string },
): CompilationResult {
  const filename = options?.filename || "snippet.ts";
  const prelude = options?.prelude || "";
  const fullContent = prelude ? `${prelude}\n${content}` : content;
  return compileVirtualProject({ [filename]: fullContent }, options?.rootDir);
}
