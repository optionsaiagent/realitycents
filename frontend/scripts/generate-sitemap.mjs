#!/usr/bin/env node
/**
 * Sitemap Generator
 * =================
 * Generates sitemap.xml with per-article lastmod dates from article-data.json.
 * Static pages use today's date (they change with each deploy).
 * Article pages use their actual publish date (or lastUpdated if available).
 *
 * Run: node scripts/generate-sitemap.mjs
 * Output: client/public/sitemap.xml
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const articlesPath = path.resolve(__dirname, "article-data.json");
const outputPath = path.resolve(projectRoot, "client/public/sitemap.xml");

const BASE_URL = "https://realitycents.com";
const TODAY = new Date().toISOString().split("T")[0]; // YYYY-MM-DD
/** Mirror of client/src/lib/constants.ts AIO_HUB_UPDATED. Change only at merge. */
const AIO_HUB_UPDATED = "2026-10-19";

const MONTH_MAP = {
  January: "01", February: "02", March: "03", April: "04",
  May: "05", June: "06", July: "07", August: "08",
  September: "09", October: "10", November: "11", December: "12",
};

/** Sitemap lastmod must be YYYY-MM-DD. Prefer ISO lastUpdated, else article.date. */
function toIsoLastmod(lastUpdated, date) {
  if (lastUpdated && /^\d{4}-\d{2}-\d{2}$/.test(lastUpdated)) return lastUpdated;
  // A "Month YYYY" lastUpdated is newer information than the original publish date, so it is
  // checked before falling back to article.date (never earlier than the publish date).
  if (lastUpdated) {
    const m = String(lastUpdated).match(/^(\w+)\s+(\d{4})$/);
    if (m && MONTH_MAP[m[1]]) {
      const monthStart = `${m[2]}-${MONTH_MAP[m[1]]}-01`;
      const isoDate = date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : null;
      return isoDate && isoDate > monthStart ? isoDate : monthStart;
    }
  }
  if (date && /^\d{4}-\d{2}-\d{2}$/.test(date)) return date;
  return TODAY;
}

const allArticles = JSON.parse(fs.readFileSync(articlesPath, "utf-8"));
const articles = allArticles.filter((a) => !a.draft);

// ─── Static pages with their own lastmod and priority ───────────────────────
const STATIC_PAGES = [
  { loc: "/",                        changefreq: "weekly",  priority: "1.0",  lastmod: TODAY },
  { loc: "/about",                   changefreq: "monthly", priority: "0.9",  lastmod: TODAY },
  { loc: "/contact",                 changefreq: "monthly", priority: "0.9",  lastmod: TODAY },
  { loc: "/facts",                   changefreq: "monthly", priority: "0.7",  lastmod: TODAY },
  { loc: "/guide",                   changefreq: "monthly", priority: "0.9",  lastmod: TODAY },
  { loc: "/agents",                  changefreq: "monthly", priority: "0.8",  lastmod: TODAY },
  { loc: "/advisors",                changefreq: "monthly", priority: "0.8",  lastmod: TODAY },
  { loc: "/zero-down-in-paradise",   changefreq: "monthly", priority: "0.9",  lastmod: TODAY },
  { loc: "/va-eligibility-calculator", changefreq: "monthly", priority: "0.8", lastmod: TODAY },
  { loc: "/calculator",              changefreq: "monthly", priority: "0.9",  lastmod: TODAY },
  { loc: "/advanced-calculator",     changefreq: "monthly", priority: "0.8",  lastmod: TODAY },
  { loc: "/affordability-calculator", changefreq: "monthly", priority: "0.8", lastmod: TODAY },
  { loc: "/rent-vs-buy",             changefreq: "monthly", priority: "0.8",  lastmod: TODAY },
  { loc: "/buydown-calculator",      changefreq: "monthly", priority: "0.8",  lastmod: TODAY },
  { loc: "/military-calculator",     changefreq: "monthly", priority: "0.8",  lastmod: TODAY },
  { loc: "/va-approved-condos-oahu",  changefreq: "weekly",  priority: "0.9",  lastmod: TODAY },
  { loc: "/va-loan-schofield-barracks",  changefreq: "monthly",  priority: "0.8",  lastmod: TODAY },
  { loc: "/va-loan-pearl-harbor-hickam",  changefreq: "monthly",  priority: "0.8",  lastmod: TODAY },
  { loc: "/va-loan-kaneohe-mcbh",  changefreq: "monthly",  priority: "0.8",  lastmod: TODAY },
  { loc: "/va-loan-fort-shafter",  changefreq: "monthly",  priority: "0.8",  lastmod: TODAY },
  { loc: "/va-loan-tripler",  changefreq: "monthly",  priority: "0.8",  lastmod: TODAY },
  { loc: "/bah-buy-vs-rent-oahu",  changefreq: "monthly",  priority: "0.8",  lastmod: TODAY },
  { loc: "/loan-compare",  changefreq: "monthly",  priority: "0.8",  lastmod: TODAY },
  { loc: "/dscr-calculator",  changefreq: "monthly",  priority: "0.8",  lastmod: TODAY },
  { loc: "/assumable-calculator",  changefreq: "monthly",  priority: "0.8",  lastmod: TODAY },
  { loc: "/escalation-calculator",  changefreq: "monthly",  priority: "0.8",  lastmod: TODAY },
  { loc: "/heloc-sweep-calculator",  changefreq: "monthly",  priority: "0.8",  lastmod: TODAY },
  { loc: "/first-lien-heloc-hawaii", changefreq: "monthly", priority: "0.8", lastmod: AIO_HUB_UPDATED },
  { loc: "/knowledge-base",          changefreq: "weekly",  priority: "0.9",  lastmod: TODAY },
  { loc: "/frequently-asked-questions", changefreq: "monthly", priority: "0.8",  lastmod: TODAY },
  { loc: "/ai",                          changefreq: "monthly", priority: "0.8",  lastmod: TODAY },
];

// ─── Build XML ──────────────────────────────────────────────────────────────
function urlEntry({ loc, lastmod, changefreq, priority }) {
  return `  <url>
    <loc>${BASE_URL}${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}

const entries = [];

// Static pages
entries.push("  <!-- ── Core Pages ── -->");
for (const page of STATIC_PAGES) {
  entries.push(urlEntry(page));
}

// Article pages
entries.push("  <!-- ── Knowledge Base Articles ── -->");
for (const article of articles) {
  entries.push(
    urlEntry({
      loc: `/knowledge-base/${article.slug}`,
      lastmod: toIsoLastmod(article.lastUpdated, article.date),
      changefreq: "monthly",
      priority: "0.8",
    })
  );
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${entries.join("\n")}
</urlset>
`;

fs.writeFileSync(outputPath, xml, "utf-8");
console.log(`[sitemap] Generated ${STATIC_PAGES.length + articles.length} URLs → ${outputPath}`);
