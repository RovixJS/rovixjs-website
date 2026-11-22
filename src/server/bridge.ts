import type { NodeHttpRequest } from "@rovixjs-internal/node";
import type { HttpResponse, HttpResponseHeaderValue } from "@rovixjs-internal/http";
import { compileProxyTrust, type ProxyTrustConfig } from "@rovixjs-internal/security";

const VALID_HOST_PATTERN = /^[a-zA-Z0-9.-]+(?::[0-9]{1,5})?$/;

const proxyTrustCache = new Map<string, (ip: string) => boolean>();

function getCachedProxyTrust(trustConfig: ProxyTrustConfig): (ip: string) => boolean {
  if (typeof trustConfig === "boolean") {
    const key = String(trustConfig);
    let fn = proxyTrustCache.get(key);
    if (!fn) {
      fn = compileProxyTrust(trustConfig);
      proxyTrustCache.set(key, fn);
    }
    return fn;
  }
  const key = Array.isArray(trustConfig) ? trustConfig.join(",") : String(trustConfig);
  let fn = proxyTrustCache.get(key);
  if (!fn) {
    fn = compileProxyTrust(trustConfig);
    proxyTrustCache.set(key, fn);
  }
  return fn;
}

export function toFetchRequest(
  req: NodeHttpRequest,
  trustConfig: ProxyTrustConfig = false
): Request {
  // 1. Resolve socket remote IP
  const rawSocket = req.raw.socket;
  const socketIp = rawSocket?.remoteAddress || "127.0.0.1";

  // Check if immediate proxy is trusted
  const isTrustedProxy = getCachedProxyTrust(trustConfig);
  const isSocketTrusted = isTrustedProxy(socketIp);

  // 2. Resolve protocol
  let proto = "http";
  if (isSocketTrusted && req.headers["x-forwarded-proto"]) {
    const raw = Array.isArray(req.headers["x-forwarded-proto"])
      ? req.headers["x-forwarded-proto"][0]
      : req.headers["x-forwarded-proto"];
    const firstProto = String(raw).split(",")[0]?.trim().toLowerCase();
    if (firstProto === "https" || firstProto === "http") {
      proto = firstProto;
    }
  } else if (rawSocket && (rawSocket as unknown as { encrypted?: boolean }).encrypted) {
    proto = "https";
  }

  // 3. Resolve and validate host
  let host = "localhost:3000";
  let candidateHost = "";

  if (isSocketTrusted && req.headers["x-forwarded-host"]) {
    const raw = Array.isArray(req.headers["x-forwarded-host"])
      ? req.headers["x-forwarded-host"][0]
      : req.headers["x-forwarded-host"];
    candidateHost = String(raw).split(",")[0]?.trim() || "";
  } else if (req.headers["host"]) {
    candidateHost = Array.isArray(req.headers["host"])
      ? req.headers["host"][0]
      : String(req.headers["host"]);
  }

  if (candidateHost && VALID_HOST_PATTERN.test(candidateHost)) {
    host = candidateHost;
  }

  const fullUrl = new URL(req.url, `${proto}://${host}`);

  // 4. Map headers
  const fetchHeaders = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (value !== undefined) {
      try {
        if (Array.isArray(value)) {
          for (const v of value) fetchHeaders.append(key, String(v));
        } else {
          fetchHeaders.set(key, String(value));
        }
      } catch {
        // Ignore headers with invalid characters (e.g. CRLF injection)
      }
    }
  }

  // 5. Method and body restriction
  const method = (req.method || "GET").toUpperCase();
  const isBodyAllowed = method !== "GET" && method !== "HEAD";

  const init: RequestInit = {
    method,
    headers: fetchHeaders,
    signal: req.signal, // Propagates socket disconnection to cancel React Router loaders
  };

  if (isBodyAllowed && req.body) {
    init.body = req.body as unknown as BodyInit;
    (init as unknown as { duplex: string }).duplex = "half";
  }

  return new Request(fullUrl.href, init);
}

export async function convertFetchResponse(
  webResponse: Response,
  originalMethod: string = "GET"
): Promise<HttpResponse> {
  const headers: Record<string, HttpResponseHeaderValue> = {};
  const status = webResponse.status;

  for (const [key, value] of webResponse.headers.entries()) {
    const lowerKey = key.toLowerCase();
    if (lowerKey !== "set-cookie") {
      headers[lowerKey] = value;
    }
  }

  // Extract multiple Set-Cookie headers
  if (typeof webResponse.headers.getSetCookie === "function") {
    const cookies = webResponse.headers.getSetCookie();
    if (cookies.length > 0) {
      headers["set-cookie"] = Object.freeze(cookies);
    }
  } else {
    const rawCookie = webResponse.headers.get("set-cookie");
    if (rawCookie) {
      headers["set-cookie"] = rawCookie;
    }
  }

  // Strict empty-body handling for 204 No Content, 304 Not Modified
  if (status === 204 || status === 304) {
    return {
      statusCode: status,
      headers: Object.freeze(headers),
      body: undefined,
    };
  }

  // Strict HEAD handling: MUST NOT return a body, but preserves Content-Length
  if (originalMethod.toUpperCase() === "HEAD") {
    if (!headers["content-length"]) {
      // If Content-Length not set by upstream, compute it from body without emitting body
      const buf = await webResponse.arrayBuffer();
      headers["content-length"] = String(buf.byteLength);
    }
    return {
      statusCode: status,
      headers: Object.freeze(headers),
      body: undefined,
    };
  }

  // Normal body read
  const body = await webResponse.text();
  if (!headers["content-length"]) {
    headers["content-length"] = String(Buffer.byteLength(body, "utf8"));
  }

  return {
    statusCode: status,
    headers: Object.freeze(headers),
    body,
  };
}
