import fs from "node:fs";
import path from "node:path";
import { DOCS_DATA } from "../../src/shared/docs-data.ts";
import type { DiscoveredExample, ExampleCatalog, ExampleSourceLocation } from "./types.ts";

function findLineNumber(lines: readonly string[], idOrTitle: string, startIndex = 0): number {
  for (let i = startIndex; i < lines.length; i++) {
    const line = lines[i]!;
    if (line.includes(idOrTitle)) {
      return i + 1;
    }
  }
  return 1;
}

export function discoverDocumentationExamples(rootDir = process.cwd()): ExampleCatalog {
  const docsDataPath = path.resolve(rootDir, "src/shared/docs-data.ts");
  const relativeFile = "src/shared/docs-data.ts";
  const fileContent = fs.existsSync(docsDataPath) ? fs.readFileSync(docsDataPath, "utf-8") : "";
  const lines = fileContent.split("\n");

  const all: DiscoveredExample[] = [];
  let searchLineIndex = 0;

  for (let dIdx = 0; dIdx < DOCS_DATA.length; dIdx++) {
    const doc = DOCS_DATA[dIdx]!;
    // Locate doc in file
    searchLineIndex = findLineNumber(lines, `slug: "${doc.slug}"`, searchLineIndex);

    for (let sIdx = 0; sIdx < doc.sections.length; sIdx++) {
      const section = doc.sections[sIdx]!;
      if (!section.code) continue;

      const code = section.code;
      const exampleId = code.id || `doc:${doc.slug}:${sIdx}`;
      const searchKey = code.id ? `"${code.id}"` : (code.filename ? `"${code.filename}"` : (section.title ? `"${section.title}"` : doc.slug));
      const line = findLineNumber(lines, searchKey, searchLineIndex);

      const source: ExampleSourceLocation = {
        file: relativeFile,
        line,
        docSlug: doc.slug,
        docTitle: doc.title,
        sectionIndex: sIdx,
        sectionTitle: section.title || `Section ${sIdx}`,
      };

      const verificationType = code.verificationType || (code.language === "typescript" ? (code.executable ? "execute" : "compile") : "none");
      const executable = code.executable ?? (verificationType === "execute" || verificationType === "fixture");

      all.push({
        id: exampleId,
        source,
        language: code.language,
        filename: code.filename,
        content: code.content,
        executable,
        verificationType,
        expectedOutput: code.expectedOutput,
        verificationNotes: code.verificationNotes,
      });
    }
  }

  const catalog: ExampleCatalog = {
    all,
    executable: all.filter((e) => e.executable && (e.verificationType === "execute" || e.verificationType === "fixture")),
    compileOnly: all.filter((e) => e.verificationType === "compile"),
    fixture: all.filter((e) => e.verificationType === "fixture"),
    cli: all.filter((e) => e.verificationType === "cli"),
    nonExecutable: all.filter((e) => e.verificationType === "none"),
  };

  return catalog;
}
