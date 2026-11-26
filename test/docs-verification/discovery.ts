import fs from "node:fs";
import path from "node:path";
import { DOCS_MANIFEST, parseMarkdownToDoc } from "../../scripts/sync-docs.mjs";
import type { DiscoveredExample, ExampleCatalog } from "./types.ts";

interface ParsedDocSection {
  readonly title?: string;
  readonly code?: {
    readonly id: string;
    readonly language: string;
    readonly filename?: string;
    readonly content: string;
    readonly executable?: boolean;
    readonly verificationType: DiscoveredExample["verificationType"];
    readonly expectedOutput?: string;
    readonly verificationNotes?: string;
  };
  readonly details?: {
    readonly summary: string;
    readonly sections: readonly ParsedDocSection[];
  };
}

interface ParsedDocItem {
  readonly slug: string;
  readonly title: string;
  readonly sections: readonly ParsedDocSection[];
}

const MANIFEST_BY_SLUG = new Map(DOCS_MANIFEST.map((m) => [m.slug, m]));

function findCodeIdLine(fileText: string, snippetLineHint: string): number {
  const lines = fileText.split(/\r?\n/);
  const trimmedHint = snippetLineHint.trim();
  if (trimmedHint) {
    const idx = lines.findIndex((l) => l.includes(trimmedHint));
    if (idx !== -1) return idx + 1;
  }
  return 1;
}

export function discoverAllDocumentationExamples(rootDir = process.cwd()): ExampleCatalog {
  const all: DiscoveredExample[] = [];
  const executable: DiscoveredExample[] = [];
  const compileOnly: DiscoveredExample[] = [];
  const fixture: DiscoveredExample[] = [];
  const cli: DiscoveredExample[] = [];
  const nonExecutable: DiscoveredExample[] = [];

  const docsData: ParsedDocItem[] = DOCS_MANIFEST.map((m) => parseMarkdownToDoc(m) as ParsedDocItem);
  for (let dIdx = 0; dIdx < docsData.length; dIdx++) {
    const doc = docsData[dIdx]!;
    const manifestEntry = MANIFEST_BY_SLUG.get(doc.slug);
    const relativeMdFile = manifestEntry ? `docs/${manifestEntry.mdFile}` : `src/shared/docs-pages/${doc.slug}.ts`;
    const fullPath = path.resolve(rootDir, relativeMdFile);
    const sourceText = fs.existsSync(fullPath) ? fs.readFileSync(fullPath, "utf8") : "";

    function visitSections(sectionsList: readonly ParsedDocSection[], parentTitle?: string) {
      for (let sIdx = 0; sIdx < sectionsList.length; sIdx++) {
        const sec = sectionsList[sIdx]!;
        const effectiveTitle = sec.title || parentTitle || `Section ${sIdx + 1}`;
        if (sec.code) {
          const firstLine = sec.code.content.split(/\r?\n/)[0] ?? "";
          const line = sourceText ? findCodeIdLine(sourceText, firstLine) : 1;
          const example: DiscoveredExample = {
            id: sec.code.id,
            source: {
              file: relativeMdFile,
              line,
              docSlug: doc.slug,
              docTitle: doc.title,
              sectionIndex: sIdx,
              sectionTitle: effectiveTitle,
            },
            language: sec.code.language,
            filename: sec.code.filename,
            content: sec.code.content,
            executable: Boolean(sec.code.executable),
            verificationType: sec.code.verificationType,
            expectedOutput: sec.code.expectedOutput,
            verificationNotes: sec.code.verificationNotes,
          };

          all.push(example);
          switch (example.verificationType) {
            case "execute":
              executable.push(example);
              break;
            case "compile":
              compileOnly.push(example);
              break;
            case "fixture":
              fixture.push(example);
              break;
            case "cli":
              cli.push(example);
              break;
            case "none":
            default:
              nonExecutable.push(example);
              break;
          }
        }
        if (sec.details?.sections) {
          visitSections(sec.details.sections, `${effectiveTitle} (${sec.details.summary})`);
        }
      }
    }

    visitSections(doc.sections);
  }

  return {
    all,
    executable,
    compileOnly,
    fixture,
    cli,
    nonExecutable,
  };
}
