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
