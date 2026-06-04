import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

// TODO: replace with your project URL once a project name or custom domain is set.
const BASE_URL = "";

const paths = ["/", "/brokerek", "/kalkulatorok", "/etf-utmutato", "/tbsz", "/blog"];
const blogSlugs = ["vwce-vs-iwda", "tbsz-utmutato", "lightyear-velemeny", "etf-vagy-allampapir", "havi-50000-ft", "kamatos-kamat"];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const all = [...paths, ...blogSlugs.map(s => `/blog/${s}`)];
        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...all.map(p => `  <url><loc>${BASE_URL}${p}</loc><changefreq>weekly</changefreq></url>`),
          `</urlset>`,
        ].join("\n");
        return new Response(xml, { headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" } });
      },
    },
  },
});
