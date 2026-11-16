import { open, realpath, stat } from "node:fs/promises";
import { isAbsolute, normalize, relative, resolve, sep } from "node:path";
import type { NodeHttpRequest } from "@rovixjs-internal/node";
import type { HttpResponse } from "@rovixjs-internal/http";

const STATIC_ROOT = resolve(process.cwd(), "dist", "client");
const STATIC_ASSET_ROOT = resolve(STATIC_ROOT, "assets");

const MIME_TYPES: Readonly<Record<string, string>> = Object.freeze({
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".woff2": "font/woff2",
  ".json": "application/json; charset=utf-8",
  ".ico": "image/x-icon",
});

const MAX_STATIC_FILE_BYTES = 10 * 1024 * 1024; // 10MB hard ceiling

export function isPathContained(baseDir: string, candidatePath: string): boolean {
  const rel = relative(baseDir, candidatePath);
  return rel !== "" && !rel.startsWith("..") && !isAbsolute(rel) && !rel.includes(".." + sep);
}

export async function serveStaticAsset(req: NodeHttpRequest): Promise<HttpResponse> {
  const requestUrl = req.url;

  if (typeof requestUrl !== "string") {
    return { statusCode: 400, body: "Bad Request: Invalid URL" };
  }

  // Reject null bytes immediately
  if (requestUrl.includes("\0") || requestUrl.includes("%00")) {
    return { statusCode: 400, body: "Bad Request: Null byte detected" };
  }

  // Reject Windows backslashes
  if (requestUrl.includes("\\") || requestUrl.includes("%5c") || requestUrl.includes("%5C")) {
    return { statusCode: 400, body: "Bad Request: Backslash forbidden" };
  }

  const queryIndex = requestUrl.indexOf("?");
  const rawPath = queryIndex === -1 ? requestUrl : requestUrl.slice(0, queryIndex);

  // Reject raw or decoded traversal sequences
  if (/(?:^|\/|\.)\.\.(?:\/|$|\\)/.test(rawPath)) {
    return { statusCode: 403, body: "Forbidden: Traversal detected" };
  }

  let decodedPath: string;
  try {
    decodedPath = decodeURIComponent(rawPath);
  } catch {
    return { statusCode: 400, body: "Bad Request: Malformed URI encoding" };
  }

  if (/(?:^|\/|\.)\.\.(?:\/|$|\\)/.test(decodedPath)) {
    return { statusCode: 403, body: "Forbidden: Traversal detected" };
  }

  // Must begin with /assets/
  if (!decodedPath.startsWith("/assets/")) {
    return { statusCode: 404, body: "Not Found: Not an asset route" };
  }

  const assetSubpath = decodedPath.slice("/assets/".length);
  if (!assetSubpath || assetSubpath.endsWith("/")) {
    return { statusCode: 404, body: "Not Found: Directory access forbidden" };
  }

  // Lexical containment check against STATIC_ASSET_ROOT
  const candidatePath = resolve(STATIC_ASSET_ROOT, normalize(assetSubpath));
  if (!isPathContained(STATIC_ASSET_ROOT, candidatePath)) {
    return { statusCode: 403, body: "Forbidden: Lexical containment violation" };
  }

  // Canonical containment check (prevents symlink escape)
  let realFilePath: string;
  let canonicalAssetRoot: string;
  try {
    realFilePath = await realpath(candidatePath);
    canonicalAssetRoot = await realpath(STATIC_ASSET_ROOT);
  } catch {
    return { statusCode: 404, body: "Not Found: File does not exist" };
  }

  if (!isPathContained(canonicalAssetRoot, realFilePath)) {
    return { statusCode: 403, body: "Forbidden: Symlink escape violation" };
  }

  // Safe file open and bounded read (guards against TOCTOU and memory bloat)
  let fileHandle;
  try {
    fileHandle = await open(realFilePath, "r");
    const fileStat = await fileHandle.stat();

    if (!fileStat.isFile()) {
      return { statusCode: 403, body: "Forbidden: Not a regular file" };
    }

    if (fileStat.size > MAX_STATIC_FILE_BYTES) {
      return { statusCode: 413, body: "Payload Too Large: Static asset exceeds memory limit" };
    }

    const buffer = Buffer.alloc(fileStat.size);
    const { bytesRead } = await fileHandle.read(buffer, 0, fileStat.size, 0);

    const filename = candidatePath.slice(candidatePath.lastIndexOf(sep) + 1);
    const isHashed = /[-.][a-zA-Z0-9_-]{8,}\./.test(filename);
    const cacheControl = isHashed
      ? "public, max-age=31536000, immutable"
      : "public, max-age=3600, stale-while-revalidate=86400";

    const ext = realFilePath.slice(realFilePath.lastIndexOf(".")).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";

    return {
      statusCode: 200,
      headers: {
        "content-type": contentType,
        "content-length": String(bytesRead),
        "cache-control": cacheControl,
        "x-content-type-options": "nosniff",
      },
      body: buffer,
    };
  } catch {
    return { statusCode: 500, body: "Internal Server Error: Failed reading asset" };
  } finally {
    if (fileHandle) {
      await fileHandle.close();
    }
  }
}
