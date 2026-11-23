import fs from "node:fs";
import path from "node:path";

export function ensureRovixSymlinks(rootDir = process.cwd()): void {
  const internalDir = path.resolve(rootDir, "node_modules/@rovixjs-internal");
  const publicDir = path.resolve(rootDir, "node_modules/@rovixjs");

  if (!fs.existsSync(internalDir)) {
    // If not found in current directory, check if running from inside test or subfolder
    const parentInternal = path.resolve(rootDir, "../node_modules/@rovixjs-internal");
    if (fs.existsSync(parentInternal)) {
      return ensureRovixSymlinks(path.resolve(rootDir, ".."));
    }
    // Cannot link if internal packages are not installed
    return;
  }

  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const packages = fs.readdirSync(internalDir);
  const isWindows = process.platform === "win32";

  for (const pkg of packages) {
    const target = path.join(internalDir, pkg);
    const link = path.join(publicDir, pkg);

    if (!fs.existsSync(link)) {
      try {
        if (isWindows) {
          fs.symlinkSync(target, link, "junction");
        } else {
          fs.symlinkSync(target, link, "dir");
        }
      } catch (err) {
        // If symlink fails, try copying package or ignore if already linked
        if (!fs.existsSync(link)) {
          console.warn(`[WARN] Could not link ${target} to ${link}:`, err);
        }
      }
    }
  }
}
