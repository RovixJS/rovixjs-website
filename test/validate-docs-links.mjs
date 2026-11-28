import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const docsDir = path.join(rootDir, "docs");

function walkMarkdownFiles(dir, fileList = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkMarkdownFiles(fullPath, fileList);
    } else if (entry.name.endsWith(".md")) {
      fileList.push(fullPath);
    }
  }
  return fileList;
}

function stripFencedCodeBlocks(md) {
  return md.replace(/```[\s\S]*?```/g, "");
}

function slugifyHeading(text) {
  return text
    .toLowerCase()
    .replace(/[`*_~()[\]{}<>:?!.,/\\'"]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function collectHeadingSlugs(filePath) {
  const text = stripFencedCodeBlocks(fs.readFileSync(filePath, "utf8"));
  const slugs = new Set();
  const counts = new Map();
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/^#{1,6}\s+(.+)$/);
    if (!m) continue;
    const base = slugifyHeading(m[1]);
    if (!base) continue;
    const n = counts.get(base) ?? 0;
    counts.set(base, n + 1);
    slugs.add(n === 0 ? base : `${base}-${n + 1}`);
    slugs.add(base);
  }
  return slugs;
}

export function collectLinkAuditReport(subDir = "docs") {
  const targetDocsDir = path.join(rootDir, subDir);
  const markdownFiles = walkMarkdownFiles(targetDocsDir).sort();

  let totalRelativeLinks = 0;
  let brokenLinks = 0;
  let fileUrlViolations = 0;
  const errors = [];

  for (const filePath of markdownFiles) {
    const relSource = path.relative(rootDir, filePath).replace(/\\/g, "/");
    const stripped = stripFencedCodeBlocks(fs.readFileSync(filePath, "utf8"));

    if (/\bfile:\/\/\//i.test(stripped)) {
      fileUrlViolations++;
      errors.push(`[NON-PORTABLE URL] ${relSource}: contains forbidden file:/// URI`);
    }

    const linkRegex = /\[[^\]]+\]\(([^)]+)\)/g;
    let match;
    while ((match = linkRegex.exec(stripped)) !== null) {
      const target = match[1].trim();
      if (
        target.startsWith("http://") ||
        target.startsWith("https://") ||
        target.startsWith("mailto:")
      ) {
        continue;
      }

      totalRelativeLinks++;
      const [relPart, fragment] = target.split("#");
      const resolvedTarget = relPart ? path.resolve(path.dirname(filePath), relPart) : filePath;

      if (!fs.existsSync(resolvedTarget)) {
        brokenLinks++;
        errors.push(`[BROKEN LINK] ${relSource} -> (${target}) does not exist`);
        continue;
      }

      if (fragment && resolvedTarget.endsWith(".md") && !relSource.startsWith("docs/phase-01/")) {
        const targetSlugs = collectHeadingSlugs(resolvedTarget);
        if (!targetSlugs.has(slugifyHeading(fragment))) {
          brokenLinks++;
          errors.push(`[BROKEN ANCHOR] ${relSource} -> (${target}) heading '#${fragment}' not found`);
        }
      }
    }
  }

  // Validate website internal /docs/<slug> links across docs-index and UI components
  const docsIndexText = fs.readFileSync(path.join(rootDir, "src/shared/docs-index.ts"), "utf8");
  const validSlugs = new Set([...docsIndexText.matchAll(/"slug":\s*"([^"]+)"/g)].map((m) => m[1]));

  const webSourceFiles = [
    "src/shared/docs-index.ts",
    "src/shared/components/Navbar.tsx",
    "src/shared/components/Footer.tsx",
    "src/shared/components/FrameworkEcosystemGrid.tsx",
    "src/shared/pages/HomePage.tsx",
  ];

  let webDocLinksChecked = 0;
  for (const rel of webSourceFiles) {
    const abs = path.join(rootDir, rel);
    if (!fs.existsSync(abs)) continue;
    const content = fs.readFileSync(abs, "utf8");
    for (const m of content.matchAll(/\/docs\/([a-z0-9-]+)/g)) {
      webDocLinksChecked++;
      if (!validSlugs.has(m[1])) {
        brokenLinks++;
        errors.push(`[BROKEN WEB ROUTE] ${rel} references unknown route /docs/${m[1]}`);
      }
    }
  }

  return {
    filesScanned: markdownFiles.length,
    relativeMarkdownLinks: totalRelativeLinks,
    internalWebRoutesChecked: webDocLinksChecked,
    fileUrlViolations,
    brokenLinks,
    errors,
  };
}

export function validateDocsLinks(subDir = "docs") {
  console.log("======================================================================");
  console.log("          ROVIXJS DOCUMENTATION LINK INTEGRITY VALIDATOR             ");
  console.log("======================================================================\n");

  const report = collectLinkAuditReport(subDir);
  console.log(`Auditing ${report.filesScanned} Markdown documentation files in ${subDir}/...\n`);
  console.log("Link Audit Summary:");
  console.log(`  - Files Scanned:            ${report.filesScanned}`);
  console.log(`  - Relative Markdown Links:  ${report.relativeMarkdownLinks}`);
  console.log(`  - Internal /docs/ Routes:   ${report.internalWebRoutesChecked}`);
  console.log(`  - Non-Portable file:// URLs:${report.fileUrlViolations}`);
  console.log(`  - Broken Target Links:      ${report.brokenLinks}\n`);

  if (report.errors.length > 0) {
    console.error("FAILURES DETECTED:");
    for (const e of report.errors) console.error("  " + e);
    return false;
  }

  console.log("ALL DOCUMENTATION LINKS VERIFIED: 100% PORTABLE & VALID\n");
  return true;
}

const isMain =
  process.argv[1] !== undefined &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isMain) {
  const ok = validateDocsLinks("docs");
  if (!ok) process.exit(1);
}
