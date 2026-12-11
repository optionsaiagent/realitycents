#!/usr/bin/env node
/**
 * IndexNow submitter
 * ==================
 * Tells Bing (and the engines that share its index, which feed several AI answer
 * engines) which URLs changed, so they re-crawl within minutes instead of days.
 *
 * - Runs at the end of the Vercel production build. Never fails the build.
 * - Default: submits Knowledge Base URLs whose sitemap <lastmod> is within the
 *   last RECENT_DAYS days. Static pages carry the deploy date as lastmod, so they
 *   are left out of automatic runs to avoid re-submitting unchanged pages.
 * - `--all`: submits every sitemap URL (run by hand after a site-wide change).
 * - `--dry-run`: prints what would be sent.
 *
 * The key is public by design: IndexNow verifies ownership by fetching
 * https://realitycents.com/<key>.txt, which lives in client/public.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const HOST = "realitycents.com";
const KEY = "7c380ae9f2bd4eba880f95494a3eee25";
const RECENT_DAYS = 2;
const args = new Set(process.argv.slice(2));
const all = args.has("--all");
const dryRun = args.has("--dry-run");

async function main() {
  const sitemapPath = path.resolve(__dirname, "../client/public/sitemap.xml");
  const xml = fs.readFileSync(sitemapPath, "utf8");
  const entries = [...xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map((m) => ({ loc: m[1], lastmod: m[2] }));
  const cutoff = new Date(Date.now() - RECENT_DAYS * 86400000).toISOString().slice(0, 10);
  const urls = entries
    .filter((e) => all || (e.loc.includes("/knowledge-base/") && e.lastmod >= cutoff))
    .map((e) => e.loc);

  if (!all && !dryRun && process.env.VERCEL_ENV !== "production") {
    console.log(`[indexnow] Skipped (not a production build). ${urls.length} URL(s) would be submitted.`);
    return;
  }
  if (urls.length === 0) {
    console.log("[indexnow] Nothing changed recently; no submission.");
    return;
  }
  if (dryRun) {
    console.log(`[indexnow] Dry run. Would submit ${urls.length} URL(s):\n` + urls.join("\n"));
    return;
  }
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
    signal: AbortSignal.timeout(15000),
  });
  console.log(`[indexnow] Submitted ${urls.length} URL(s): HTTP ${res.status}`);
}

main().catch((err) => {
  // Search-engine pings must never break a deploy.
  console.log(`[indexnow] Skipped after error: ${err.message}`);
});
