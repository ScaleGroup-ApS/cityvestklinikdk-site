/**
 * sitemap[.]xml route — served at /sitemap.xml
 *
 * Static sitemap generated from the app's route table (app/routes.ts).
 * The site is fully code-defined, so routes are enumerated here directly.
 * Paths match the live cityvestklinik.dk slugs (canonical, no trailing slash).
 */
import { getSiteUrl, localeUrl } from "~/lib/seo";
import { ACTIVE_LOCALES, EN_READY, SV_READY, HTML_LANG, pageHasLocale } from "~/lib/i18n";
import type { Route } from "./+types/sitemap[.]xml";

/** Public, indexable routes with sitemap priority. Keep in sync with app/routes.ts. */
const ROUTES: Array<{ path: string; priority: string; changefreq: string }> = [
  { path: "", priority: "1.0", changefreq: "weekly" },
  { path: "om-omskaering", priority: "0.8", changefreq: "monthly" },
  { path: "priser", priority: "0.8", changefreq: "monthly" },
  { path: "booking", priority: "0.8", changefreq: "monthly" },
  { path: "omskaering-med-ringmetoden", priority: "0.7", changefreq: "monthly" },
  { path: "omskaering-ved-klassisk-metode", priority: "0.7", changefreq: "monthly" },
  { path: "forberedelse-foer-indgrebet", priority: "0.7", changefreq: "monthly" },
  { path: "om-os", priority: "0.6", changefreq: "monthly" },
  { path: "faq", priority: "0.6", changefreq: "monthly" },
  { path: "find-os", priority: "0.6", changefreq: "monthly" },
  { path: "kontakt", priority: "0.6", changefreq: "monthly" },
  { path: "privatlivspolitik", priority: "0.3", changefreq: "yearly" },
  { path: "cookiepolitik", priority: "0.3", changefreq: "yearly" },
];

export async function loader({ request }: Route.LoaderArgs) {
  const siteUrl = getSiteUrl(request);
  const lastmod = new Date().toISOString().split("T")[0];

  const urls: string[] = [];
  for (const r of ROUTES) {
    const danishPath = r.path ? `/${r.path}` : "/";

    // The language alternates this page offers (da always; en where ready),
    // plus x-default → Danish. Shared by every language version of the page.
    const alternates = [
      ...ACTIVE_LOCALES.filter((l) => pageHasLocale(danishPath, l)).map(
        (l) => `    <xhtml:link rel="alternate" hreflang="${HTML_LANG[l]}" href="${escapeXml(localeUrl(siteUrl, danishPath, l))}"/>`,
      ),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(localeUrl(siteUrl, danishPath, "da"))}"/>`,
    ].join("\n");

    const entry = (loc: string) => `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
${alternates}
  </url>`;

    urls.push(entry(localeUrl(siteUrl, danishPath, "da")));
    if (EN_READY.has(danishPath)) urls.push(entry(localeUrl(siteUrl, danishPath, "en")));
    if (SV_READY.has(danishPath)) urls.push(entry(localeUrl(siteUrl, danishPath, "sv")));
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    "</urlset>",
  ].join("\n");

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
