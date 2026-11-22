import { randomBytes } from "node:crypto";

export function generateCspNonce(): string {
  return randomBytes(16).toString("base64");
}

const CSP_PREFIX = "default-src 'self'; script-src 'self' 'nonce-";
const CSP_SUFFIX = "' 'strict-dynamic'; style-src 'self'; style-src-attr 'none'; img-src 'self' data: https:; font-src 'self'; connect-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; object-src 'none'";

const BASE_SECURITY_HEADERS: Readonly<Record<string, string>> = Object.freeze({
  "x-content-type-options": "nosniff",
  "x-frame-options": "DENY",
  "referrer-policy": "strict-origin-when-cross-origin",
  "cross-origin-opener-policy": "same-origin",
  "cross-origin-resource-policy": "same-origin",
  "origin-agent-cluster": "?1",
  "x-dns-prefetch-control": "off",
  "x-download-options": "noopen",
  "x-permitted-cross-domain-policies": "none",
  "strict-transport-security": "max-age=31536000; includeSubDomains",
});

export function createPerRequestCsp(nonce: string): Readonly<Record<string, string>> {
  return {
    ...BASE_SECURITY_HEADERS,
    "content-security-policy": `${CSP_PREFIX}${nonce}${CSP_SUFFIX}`,
  };
}
