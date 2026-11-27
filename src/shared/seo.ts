import { createSEOConfig, createWebsiteSchema, createOrganizationSchema } from "react-ssr-seo-toolkit";

export const siteSEOConfig = createSEOConfig({
  titleTemplate: "%s — RovixJS",
  title: "RovixJS — High-Performance Node.js Framework",
  description:
    "Lightweight, native Node.js web framework with radix-tree routing, constructor dependency injection, zero-decorator architecture, and defense-in-depth security.",
  canonical: "https://rovixjs.dev",
  openGraph: {
    siteName: "RovixJS",
    type: "website",
    locale: "en_US",
    url: "https://rovixjs.dev",
    title: "RovixJS — High-Performance Node.js Framework",
    description:
      "Enterprise-grade Node.js framework with dual radix routing, constructor DI, and native SSR.",
  },
  twitter: {
    card: "summary_large_image",
    site: "@rovixjs",
    creator: "@tonmoy",
    title: "RovixJS — High-Performance Node.js Framework",
    description: "Lightweight, native Node.js web framework.",
  },
  robots: {
    index: true,
    follow: true,
  },
});

export const websiteJsonLd = createWebsiteSchema({
  name: "RovixJS",
  url: "https://rovixjs.dev",
  description: "High-Performance Node.js Web Framework with Radix Routing & Constructor DI",
});

export const organizationJsonLd = createOrganizationSchema({
  name: "RovixJS Core Team",
  url: "https://rovixjs.dev",
  logo: "https://rovixjs.dev/assets/rovixjs-logo.svg",
});

function setMetaContent(selector: string, content: string): void {
  const el = document.head.querySelector<HTMLMetaElement>(selector);
  if (el) {
    el.setAttribute("content", content);
  }
}

export function syncClientSeoMetadata(opts: {
  readonly title: string;
  readonly description: string;
  readonly canonicalPath: string;
}): void {
  if (typeof document === "undefined") return;
  const canonicalUrl = `https://rovixjs.dev${opts.canonicalPath}`;
  document.title = opts.title;
  setMetaContent('meta[name="description"]', opts.description);
  setMetaContent('meta[property="og:title"]', opts.title);
  setMetaContent('meta[property="og:description"]', opts.description);
  setMetaContent('meta[property="og:url"]', canonicalUrl);
  setMetaContent('meta[name="twitter:title"]', opts.title);
  setMetaContent('meta[name="twitter:description"]', opts.description);
  const canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonicalLink) {
    canonicalLink.setAttribute("href", canonicalUrl);
  }
}
