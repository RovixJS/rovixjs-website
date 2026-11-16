import { randomBytes } from "node:crypto";
import { compileSecurityHeaders } from "@rovixjs-internal/security";

export function generateCspNonce(): string {
  return randomBytes(16).toString("base64");
}

export function createPerRequestCsp(nonce: string): Readonly<Record<string, string>> {
  return compileSecurityHeaders({
    contentSecurityPolicy: {
      directives: {
        "default-src": ["'self'"],
        "script-src": ["'self'", `'nonce-${nonce}'`, "'strict-dynamic'"],
        "style-src": ["'self'"],
        "style-src-attr": ["'none'"],
        "img-src": ["'self'", "data:", "https:"],
        "font-src": ["'self'"],
        "connect-src": ["'self'"],
        "base-uri": ["'self'"],
        "form-action": ["'self'"],
        "frame-ancestors": ["'none'"],
        "object-src": ["'none'"],
      },
    },
    frameOptions: "DENY",
    xContentTypeOptions: "nosniff",
    referrerPolicy: "strict-origin-when-cross-origin",
    strictTransportSecurity: { maxAge: 31536000, includeSubDomains: true },
  });
}
