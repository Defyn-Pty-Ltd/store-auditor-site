// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Public site URL — replace with the real domain once purchased.
// Vercel will inject the actual host at build time when deployed.
const SITE = process.env.PUBLIC_SITE_URL || "https://storeauditor.au";

export default defineConfig({
  site: SITE,
  trailingSlash: "never",
  // Astro 7 defaults to "jsx", which strips spaces between inline elements.
  compressHTML: true,
  integrations: [
    sitemap({
      changefreq: "weekly",
      priority: 0.7,
      lastmod: new Date(),
    }),
  ],
  build: {
    // Inline small assets, optimize for cold-start performance
    inlineStylesheets: "auto",
  },
  vite: {
    build: {
      // Keep CSS readable by older Safari. Astro 7 minifies for the newest browsers
      // by default, which drops max-width media queries on Safari before 16.4.
      cssTarget: ["chrome107", "edge107", "firefox104", "safari15", "ios15"],
    },
  },
});
