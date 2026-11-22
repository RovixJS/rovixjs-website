import React from "react";
import { isRouteErrorResponse, type StaticHandlerContext } from "react-router";
import { SEOHead, createBreadcrumbSchema } from "react-ssr-seo-toolkit";
import { websiteJsonLd, organizationJsonLd } from "./seo.js";

// Non-JSON data normalizer
export function normalizeLoaderData(value: unknown, seen = new WeakSet<object>()): unknown {
  if (value === null || value === undefined) {
    return value;
  }
  const type = typeof value;
  if (type === "boolean" || type === "number" || type === "string") {
    return value;
  }
  if (type === "bigint") {
    return (value as bigint).toString();
  }
  if (value instanceof Date) {
    return value.toISOString();
  }
  if (value instanceof Set) {
    return Array.from(value).map((item) => normalizeLoaderData(item, seen));
  }
  if (value instanceof Map) {
    const obj: Record<string, unknown> = {};
    for (const [k, v] of value.entries()) {
      obj[String(k)] = normalizeLoaderData(v, seen);
    }
    return obj;
  }
  if (type === "function" || type === "symbol") {
    return undefined;
  }
  if (type === "object") {
    const obj = value as object;
    if (seen.has(obj)) {
      return "[Circular]";
    }
    seen.add(obj);

    if (Array.isArray(obj)) {
      return obj.map((item) => normalizeLoaderData(item, seen));
    }

    const result: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(obj)) {
      result[key] = normalizeLoaderData(val, seen);
    }
    return result;
  }
  return String(value);
}

// React Router 7 serializeErrors matching official protocol
export function serializeErrors(
  errors: StaticHandlerContext["errors"]
): Record<string, unknown> | null {
  if (!errors) return null;
  const serialized: Record<string, unknown> = {};
  for (const [key, val] of Object.entries(errors)) {
    if (isRouteErrorResponse(val)) {
      serialized[key] = {
        status: val.status,
        statusText: val.statusText,
        data: normalizeLoaderData(val.data),
        internal: (val as { internal?: boolean }).internal === true,
        __type: "RouteErrorResponse",
      };
    } else if (val instanceof Error) {
      serialized[key] = {
        message: val.message,
        __type: "Error",
        ...(val.name && val.name !== "Error" ? { __subType: val.name } : {}),
      };
    } else {
      serialized[key] = normalizeLoaderData(val);
    }
  }
  return serialized;
}

const ESCAPE_LOOKUP: Record<string, string> = {
  "&": "\\u0026",
  ">": "\\u003e",
  "<": "\\u003c",
  "\u2028": "\\u2028",
  "\u2029": "\\u2029",
};
const ESCAPE_REGEX = /[&><\u2028\u2029]/g;
export function escapeHtml(html: string): string {
  return html.replace(ESCAPE_REGEX, (match) => ESCAPE_LOOKUP[match] || match);
}

export interface DocumentProps {
  children: React.ReactNode;
  nonce: string;
  assets: { js: string; css?: string };
  title?: string;
  description?: string;
  canonical?: string;
  context: StaticHandlerContext;
}

export function Document({
  children,
  nonce,
  assets,
  title = "RovixJS — High-Performance Node.js Framework",
  description = "Native Node.js framework with dual radix routing, constructor DI, and hardened security.",
  canonical = "https://rovixjs.dev",
  context,
}: DocumentProps) {
  const normalizedData = {
    loaderData: normalizeLoaderData(context.loaderData),
    actionData: normalizeLoaderData(context.actionData),
    errors: serializeErrors(context.errors),
  };

  const hydrationJson = escapeHtml(JSON.stringify(JSON.stringify(normalizedData)));

  const isDocPage = canonical.includes("/docs/");
  const docBreadcrumb = isDocPage
    ? createBreadcrumbSchema([
        { name: "Home", url: "https://rovixjs.dev" },
        { name: "Documentation", url: "https://rovixjs.dev/docs/overview" },
        { name: title.replace(" — RovixJS Documentation", ""), url: canonical },
      ])
    : null;

  const jsonLdSchemas = docBreadcrumb
    ? [websiteJsonLd, organizationJsonLd, docBreadcrumb]
    : [websiteJsonLd, organizationJsonLd];

  return (
    <html lang="en" className="dark">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <SEOHead
          title={title}
          description={description}
          canonical={canonical}
          openGraph={{
            siteName: "RovixJS",
            type: "website",
            title,
            description,
            url: canonical,
          }}
          twitter={{
            card: "summary_large_image",
            site: "@rovixjs",
            title,
            description,
          }}
          jsonLd={jsonLdSchemas}
          nonce={nonce}
        />
        <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%230F172A'/%3E%3Cpath d='M16 7 L25 24 L7 24 Z' fill='%232563EB'/%3E%3C/svg%3E" />
        {/* Anti-FOUC Zero-Flash Theme Bootstrapper (Executes synchronously before first paint) */}
        <script
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var k='rovix-theme-preference';var p=localStorage.getItem(k)||'dark';var isDark=p==='dark'||(p==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;r.classList.remove('light','dark');r.classList.add(isDark?'dark':'light');r.setAttribute('data-theme',isDark?'dark':'light');r.setAttribute('data-theme-preference',p);r.style.colorScheme=isDark?'dark':'light';}catch(e){document.documentElement.classList.add('dark');}})();`,
          }}
        />
        {assets.css && <link rel="stylesheet" href={assets.css} />}
      </head>
      <body className="bg-[#F8FAFC] text-[#0F172A] dark:bg-[#090A0D] dark:text-[#EDEDEF] min-h-screen antialiased selection:bg-blue-600/10 selection:text-[#0F172A] dark:selection:bg-blue-500/20 dark:selection:text-blue-400">
        {/* Pure Application Container */}
        <div id="root">{children}</div>

        {/* Hydration Script - In <body> outside #root */}
        <script
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html: `window.__staticRouterHydrationData = JSON.parse(${hydrationJson});`,
          }}
        />

        {/* Client Entry Module */}
        <script type="module" src={assets.js} nonce={nonce} />
      </body>
    </html>
  );
}
