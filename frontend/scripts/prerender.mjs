#!/usr/bin/env node
/**
 * Enhanced Post-build Static Pre-rendering Script
 * ================================================
 * Copies index.html to all route directories AND injects per-page SEO metadata
 * PLUS semantic HTML bodies with full article content so Googlebot sees real content.
 *
 * Injected per-page:
 *  - <title>, <meta description>, <meta keywords>
 *  - <link rel="canonical">, OG tags, Twitter Card tags
 *  - <script type="application/ld+json"> (per-page structured data)
 *  - <div id="prerendered-content"> with semantic HTML body (H1, H2s, article content)
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { marked } from "marked";
import { STATIC_PAGE_BODIES } from "./static-page-bodies.mjs";

const AIO_NAME = "All In One Loan™";
const AIO_TM_LINE = "All In One Loan™ is a trademark of CMG Financial.";
/** Mirror of client/src/lib/constants.ts AIO_HUB_UPDATED. Change only at merge. */
const AIO_HUB_UPDATED = "2026-10-19";

// Live condo data so prerendered SEO stays in sync with twice-monthly refreshes
const CONDO_DATA = JSON.parse(
  fs.readFileSync(new URL("../client/src/data/va-approved-condos-oahu.json", import.meta.url), "utf8")
);
const CONDO_TOTAL = CONDO_DATA.totalApproved.toLocaleString("en-US");
const CONDO_CHECKED = (() => {
  const [y, m, d] = CONDO_DATA.lastUpdated.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${months[m - 1]} ${d}, ${y}`;
})();

const FAQ_DATA = JSON.parse(
  fs.readFileSync(new URL("../client/src/data/faq.json", import.meta.url), "utf8")
);
const FAQ_PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_DATA.categories.flatMap((cat) =>
    cat.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    }))
  ),
};

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const distPublic = path.resolve(projectRoot, "dist");
const indexHtmlPath = path.resolve(distPublic, "index.html");
const articleEnhancements = JSON.parse(
  fs.readFileSync(path.join(__dirname, "../client/src/lib/articleEnhancements.json"), "utf8")
);
const ARTICLE_VIDEOS = JSON.parse(
  fs.readFileSync(path.join(__dirname, "../client/src/lib/articleVideos.json"), "utf8")
);

function formatChapterTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

const BASE_URL = "https://realitycents.com";
const PRE_APPROVAL_URL = "https://my.cmghomeloans.com/homehub/signup/jaym@cmghomeloans.com?from_mobile_share=true"; // mirror of client/src/lib/constants.ts
const SITE_NAME = "RealityCents";
const DEFAULT_IMAGE = `${BASE_URL}/og-image.jpg`;
const DEFAULT_IMAGE_ALT = "RealityCents - Hawaii Mortgage Education & Lending";
const BOOK_COVER = `${BASE_URL}/images/zero-down-in-paradise-cover.webp`;

/** Fallback only: dead Manus/CloudFront URLs → default OG. Per-article heroes pass through. */
function resolveOgImage(image) {
  if (!image) return DEFAULT_IMAGE;
  if (
    image.includes("manuscdn.com") ||
    image.includes("cloudfront.net") ||
    image.includes("d2xsxph8kpxj0f")
  ) {
    return DEFAULT_IMAGE;
  }
  if (image.startsWith("http://") || image.startsWith("https://")) return image;
  const path = image.startsWith("/") ? image : `/${image}`;
  return `${BASE_URL}${path}`;
}

// ─── Load article data extracted at build time ──────────────────────────────
const articlesFullPath = path.resolve(__dirname, "article-data-full.json");
const articlesPath = path.resolve(__dirname, "article-data.json");
const schemaDataPath = path.resolve(__dirname, "article-schema-data.json");

let articlesFull = [];
let articles = [];
let articleSchemaData = {};

try {
  articlesFull = JSON.parse(fs.readFileSync(articlesFullPath, "utf-8"));
} catch (e) {
  console.warn(`Warning: Could not load ${articlesFullPath}:`, e.message);
}

try {
  articles = JSON.parse(fs.readFileSync(articlesPath, "utf-8"));
} catch (e) {
  console.warn(`Warning: Could not load ${articlesPath}:`, e.message);
}

try {
  articleSchemaData = JSON.parse(fs.readFileSync(schemaDataPath, "utf-8"));
} catch (e) {
  console.warn(`Warning: Could not load ${schemaDataPath}:`, e.message);
}

// ─── Static page SEO metadata ──────────────────────────────────────────────
const STATIC_PAGES = {
  "/": {
    title: "Hawaii Mortgage Education & Lending",
    description: "Hawaii mortgage education from Jay Miller, NMLS #657301, CMG Home Loans: a free homebuying guide, mortgage calculators, and 25 years in mortgage lending. Serving Oahu, Maui, Kauai, and the Big Island.",
    keywords: "Hawaii mortgage, Hawaii home loans, mortgage lender Honolulu, Jay Miller mortgage, CMG Home Loans Hawaii, FHA loans Hawaii, VA loans Hawaii, first time homebuyer Hawaii, Hawaii mortgage calculator, Oahu home loans",
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          { "@type": "Question", name: "What is the conforming loan limit in Hawaii?", acceptedAnswer: { "@type": "Answer", text: "Hawaii is a high-cost state. The conforming loan limit for a single-family home in Honolulu County is $1,283,100 from January 1, 2027 ($1,249,125 in 2026) — significantly higher than the national baseline of $855,400 ($832,750 in 2026). Loans above this limit are considered jumbo loans and require different qualification standards." } },
          { "@type": "Question", name: "What is the minimum down payment for a home in Hawaii?", acceptedAnswer: { "@type": "Answer", text: "Down payment requirements vary by loan type. VA loans (for eligible veterans and military) require 0% down. FHA loans require 3.5% down with a 580+ credit score. Conventional loans can go as low as 3% down for first-time buyers. Jumbo loans typically require 10–20% down. There are also 0% down portfolio loan options available up to $998,000 for buyers who meet certain requirements — contact Jay for details." } },
          { "@type": "Question", name: "What is a leasehold property in Hawaii and can I get a mortgage on one?", acceptedAnswer: { "@type": "Answer", text: "A leasehold property means you own the structure but lease the land from a landowner (often the Bishop Estate or other large landowners). Mortgages on leasehold properties are available but have additional requirements. For conventional loans, lenders require at least 5 years remaining on the lease term after the loan term expires — meaning a 30-year loan requires at least 35 years remaining on the lease. Some lenders restrict leasehold financing entirely. Fee simple (owning both land and structure) is generally preferred by lenders." } },
          { "@type": "Question", name: "How long does mortgage pre-approval take in Hawaii?", acceptedAnswer: { "@type": "Answer", text: "A standard pre-approval often takes 1–3 business days once all required documents are received. Required documents include pay stubs, W-2s, tax returns, bank statements, and a government-issued ID. A fully underwritten pre-approval (TBD approval) takes longer but provides stronger negotiating power in Hawaii's competitive market." } },
          { "@type": "Question", name: "What are typical closing costs in Hawaii?", acceptedAnswer: { "@type": "Answer", text: "Closing costs in Hawaii typically run 2–5% of the purchase price, and a planning budget of about 3–4% is realistic. Buyers pay lender fees, title insurance, escrow fees, prepaid interest, and property tax impounds. On an $800,000 purchase, a 3–4% budget is roughly $24,000–$32,000, separate from any down payment. Your Loan Estimate shows your actual figures." } },
          { "@type": "Question", name: "Can I use a VA loan to buy a condo in Hawaii?", acceptedAnswer: { "@type": "Answer", text: "Yes, VA loans can be used to purchase condos in Hawaii, but the condo project must be VA-approved. The VA maintains a list of approved condo projects. Many Honolulu condo buildings are VA-approved, but it's important to verify approval status before making an offer. Your lender can check VA approval status and help navigate the process." } },
        ],
      },
    ],
  },
  "/about": {
    title: "About Jay Miller — Hawaii Mortgage Lender",
    description: "Meet Jay Miller, NMLS #657301 — a Hawaii mortgage loan originator at CMG Home Loans with 25 years in mortgage lending. U.S. Army veteran, triathlete, and passionate advocate for informed homebuyers across the Hawaiian Islands.",
    keywords: "Jay Miller mortgage, Hawaii mortgage lender, CMG Home Loans Honolulu, mortgage loan originator Hawaii, NMLS 657301, Hawaii home loan officer",
  },
  "/contact": {
    title: "Contact Jay Miller — Hawaii Mortgage Lender",
    description: "Contact Jay Miller, NMLS #657301, at CMG Home Loans in Honolulu, HI. Get personalized mortgage guidance, request a pre-approval, or ask about Hawaii home loan options. Call (808) 207-1417 or email jaym@cmghomeloans.com.",
    keywords: "contact Hawaii mortgage lender, Jay Miller contact, CMG Home Loans Honolulu, Hawaii mortgage pre-approval, mortgage consultation Hawaii",
  },
  "/facts": {
    title: "Jay Miller Facts: NMLS #657301, CMG Home Loans Honolulu",
    description: "Canonical facts about Jay Miller, Sales Manager and Certified Mortgage Advisor at CMG Home Loans in Honolulu. NMLS #657301, office, phone, email, books, sites, and AI tools.",
    keywords: "Jay Miller NMLS 657301, Jay Miller CMG Home Loans, Jay Miller Honolulu mortgage",
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        "@id": "https://realitycents.com/facts#page",
        url: "https://realitycents.com/facts",
        name: "Jay Miller: the facts",
        dateModified: "2026-10-01",
        isPartOf: { "@id": "https://realitycents.com/#website" },
        mainEntity: { "@id": "https://realitycents.com/#jaymiller" },
      },
    ],
  },
  "/guide": {
    title: "Free Hawaii Homebuying Guide — Download Now",
    description: "Download our free comprehensive Hawaii Homebuying Guide. Learn the step-by-step process of buying a home in Hawaii — from pre-approval to closing day. Covers leasehold vs. fee simple, down payment assistance, VA loans, and more.",
    keywords: "Hawaii homebuying guide, how to buy a home in Hawaii, Hawaii first time homebuyer, Hawaii mortgage guide, free Hawaii real estate guide, Hawaii home purchase steps",
  },

  "/calculator": {
    title: "Hawaii Mortgage Calculator — Estimate Your Monthly Payment",
    description: "Use our free Hawaii mortgage calculator to estimate your monthly payment including principal, interest, property taxes, insurance, HOA fees, and PMI. Includes full amortization schedule and payment breakdown chart.",
    keywords: "Hawaii mortgage calculator, mortgage payment calculator Hawaii, Hawaii home loan calculator, amortization schedule Hawaii, monthly mortgage payment Hawaii",
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Hawaii Mortgage Calculator",
        url: `${BASE_URL}/calculator`,
        applicationCategory: "FinanceApplication",
        operatingSystem: "All",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        description: "Free Hawaii mortgage calculator with amortization schedule, payment breakdown, and PMI estimation.",
      },
    ],
  },
  "/advanced-calculator": {
    title: "Advanced Mortgage Calculator — Conventional, VA, FHA & Jumbo | Hawaii",
    description: "Compare Conventional, VA, FHA, and Jumbo loan payments with our advanced Hawaii mortgage calculator. Includes PMI lookup tables, VA funding fee calculations, FHA MIP rates, and full amortization schedules.",
    keywords: "advanced mortgage calculator Hawaii, VA loan calculator, FHA loan calculator Hawaii, jumbo loan calculator, PMI calculator, VA funding fee calculator, Hawaii mortgage payment",
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Advanced Mortgage Calculator — Conventional, VA, FHA & Jumbo",
        url: `${BASE_URL}/advanced-calculator`,
        applicationCategory: "FinanceApplication",
        operatingSystem: "All",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        description: "Compare Conventional, VA, FHA, and Jumbo loan payments with real PMI rates, VA funding fees, and FHA mortgage insurance.",
      },
    ],
  },
  "/affordability-calculator": {
    title: "What Can I Afford? — Hawaii Home Affordability Calculator",
    description: "Find out how much home you can afford in Hawaii. Enter your income, debts, and down payment to calculate your maximum purchase price based on DTI ratios.",
    keywords: "home affordability calculator Hawaii, how much house can I afford, Hawaii mortgage affordability, DTI calculator, home buying budget Hawaii",
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Hawaii Home Affordability Calculator",
        url: `${BASE_URL}/affordability-calculator`,
        applicationCategory: "FinanceApplication",
        operatingSystem: "All",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
    ],
  },
  "/rent-vs-buy": {
    title: "Rent vs. Buy Calculator — Should You Buy a Home in Hawaii?",
    description: "Compare the true cost of renting vs. buying a home in Hawaii. See break-even year, equity growth, investment opportunity cost, and cumulative cost analysis over time.",
    keywords: "rent vs buy calculator Hawaii, should I buy a home Hawaii, rent or buy Honolulu, home buying cost comparison, break even buying house",
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Rent vs. Buy Calculator — Hawaii",
        url: `${BASE_URL}/rent-vs-buy`,
        applicationCategory: "FinanceApplication",
        operatingSystem: "All",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
    ],
  },
  "/buydown-calculator": {
    title: "Temporary Buydown Calculator — 1/0, 2/1 & 3/2/1 Buydowns | Hawaii Mortgage",
    description: "Calculate seller credits for 1/0, 2/1, and 3/2/1 temporary mortgage buydowns. See exactly how much a seller needs to contribute to reduce your rate in Years 1–3. Free tool for Hawaii homebuyers.",
    keywords: "temporary buydown calculator, 2/1 buydown, 3/2/1 buydown, seller credit calculator, mortgage buydown Hawaii, interest rate buydown",
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Temporary Buydown Calculator",
        url: `${BASE_URL}/buydown-calculator`,
        applicationCategory: "FinanceApplication",
        operatingSystem: "All",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
    ],
  },
  "/knowledge-base": {
    title: "Hawaii Mortgage Knowledge Base — Articles & Guides",
    description: "Articles on Hawaii mortgages, home loans, and the homebuying process. Topics include FHA loans, VA loans, jumbo loans, first-time homebuyer programs, down payment assistance, leasehold vs. fee simple, and more.",
    keywords: "Hawaii mortgage articles, Hawaii home loan guide, FHA loans Hawaii, VA loans Hawaii, first time homebuyer Hawaii, leasehold fee simple Hawaii, down payment assistance Hawaii, Hawaii mortgage tips",
  },

  "/frequently-asked-questions": {
    title: "Hawaii Home Loan FAQ",
    description: "Answers to 20 common questions about home loans, VA loans, conforming limits, closing costs, and buying a home in Honolulu and Hawaii. Answers from Jay Miller, NMLS #657301, a Honolulu loan officer with 25 years in mortgage lending.",
    keywords: "Hawaii mortgage FAQ, Honolulu home loan questions, VA loan Hawaii, conforming loan limits Honolulu, first-time homebuyer Hawaii, condo warrantability, leasehold property Hawaii",
    schema: [
      FAQ_PAGE_SCHEMA,
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: "FAQ", item: `${BASE_URL}/frequently-asked-questions` },
        ],
      },
    ],
  },
  "/military-calculator": {
    title: "Military Buying Power Calculator — Hawaii VA Loan Home Purchase Estimator",
    description: "Estimate your total qualifying income and home purchase power as a Hawaii-based military service member. Uses 2026 base pay, BAH (Honolulu), BAS, and COLA rates with VA loan qualification.",
    keywords: "military buying power calculator Hawaii, VA loan calculator, military home buying Hawaii, BAH Honolulu, military income calculator, VA loan purchase price estimator",
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Military Buying Power Calculator — Hawaii",
        url: `${BASE_URL}/military-calculator`,
        applicationCategory: "FinanceApplication",
        operatingSystem: "All",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        description: "Estimate your total qualifying income and VA loan home purchase power using 2026 military pay tables for Honolulu County.",
      },
    ],
  },
  "/va-approved-condos-oahu": {
    title: `VA-Approved Condos on Oahu — ${CONDO_TOTAL} Projects`,
    description: `${CONDO_TOTAL} VA-accepted condo projects on Oahu from VA's condo list, last checked ${CONDO_CHECKED}. Approvals change; confirm current status with VA.`,
    keywords: "VA approved condos Oahu, VA approved condos Hawaii, VA condo list Honolulu, VA eligible condos Waikiki, VA loan condo Hawaii, VA approved condo projects Oahu 2026, VA condo approval list",
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "Dataset",
        name: "VA-Approved Condo Projects on Oahu, Hawaii",
        description: `${CONDO_TOTAL} VA-accepted condo projects on Oahu (Honolulu County) from VA's condo list, last checked ${CONDO_CHECKED}. Approvals change; confirm current status with VA. Includes project name, address, approval status, review date, and VA ID.`,
        url: `${BASE_URL}/va-approved-condos-oahu`,
        creator: { "@type": "Organization", name: "U.S. Department of Veterans Affairs" },
        dateModified: CONDO_DATA.lastUpdated,
        license: "https://www.usa.gov/government-works",
        spatialCoverage: { "@type": "Place", name: "Honolulu County, Hawaii, USA" },
        distribution: [
          { "@type": "DataDownload", encodingFormat: "application/json", contentUrl: `${BASE_URL}/data/va-approved-condos-hawaii.json` },
          { "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${BASE_URL}/data/va-approved-condos-hawaii.csv` },
        ],
        isAccessibleForFree: true,
        isBasedOn: "https://lgy.va.gov/lgyhub/condo-report",
        publisher: { "@type": "Organization", name: "RealityCents", url: BASE_URL },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          { "@type": "Question", name: "Can I buy a condo in Hawaii with an FHA or VA loan?", acceptedAnswer: { "@type": "Answer", text: "Yes, if the project meets the program's project rules: VA approval for a VA loan, or HUD approval or a single-unit approval for an FHA loan. Search Oahu buildings on this page for VA status, then confirm the current record with VA. FHA project status is a separate HUD list." } },
          { "@type": "Question", name: "What does VA condo approval mean?", acceptedAnswer: { "@type": "Answer", text: "VA condo approval means the Department of Veterans Affairs has reviewed a condominium project's legal documents, financials, and HOA governance and determined it meets VA lending standards. Without this approval, VA-eligible buyers cannot use their VA loan benefit to purchase a unit in that project." } },
          { "@type": "Question", name: "What is the difference between Accepted Without Conditions and Accepted With Conditions?", acceptedAnswer: { "@type": "Answer", text: "Accepted Without Conditions means the project fully meets all VA requirements with no additional stipulations. Accepted With Conditions means the project is approved but the VA identified items to be noted. Both statuses allow VA financing. In practice, there is almost never anything that needs to be resolved — the lender may simply require the Veteran to acknowledge and accept the noted conditions, which are informational in nature." } },
          { "@type": "Question", name: "What if the condo I want is not on the VA-approved list?", acceptedAnswer: { "@type": "Answer", text: "Your lender can submit the full project approval package to the Regional VA Loan Center as part of your purchase transaction — this is called Lender Submitted Condo Approval and typically takes 2–3 weeks, well within a standard 45-day contract. Alternatively, the HOA board or seller can submit a full project approval application directly to the VA, which approves the entire building for all future VA buyers." } },
          { "@type": "Question", name: "Can I use a VA loan for a Waikiki condotel?", acceptedAnswer: { "@type": "Answer", text: "Generally no. The VA does not approve projects that operate primarily as hotels or where units are part of a mandatory rental pool. Some Waikiki buildings that are primarily residential (not hotel-operated) are VA-approved — check the directory to verify." } },
          { "@type": "Question", name: "How many VA-approved condos are on Oahu?", acceptedAnswer: { "@type": "Answer", text: `${CONDO_TOTAL} VA-accepted condo projects on Oahu from VA's condo list, last checked ${CONDO_CHECKED}. Approvals change; confirm current status with VA. This file lists ${CONDO_DATA.withoutConditions.toLocaleString("en-US")} Accepted Without Conditions and ${CONDO_DATA.withConditions.toLocaleString("en-US")} Accepted With Conditions, across ${CONDO_DATA.neighborhoods.length} neighborhoods from Waikiki to Ewa Beach.` } },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: "VA-Approved Condos Oahu", item: `${BASE_URL}/va-approved-condos-oahu` },
        ],
      },
    ],
  },

  // ─── Military Installation Hub Pages ─────────────────────────────────────
  "/va-loan-schofield-barracks": {
    title: "VA Loan Guide for Schofield Barracks — Buy a Home on Oahu with $0 Down",
    description: "PCS'ing to Schofield Barracks? Complete 2026 VA loan guide with BAH rates, payment scenarios by rank, nearby neighborhoods (Mililani, Wahiawa, Kapolei), VA condo rules, and $0-down purchase options for 25th Infantry Division families on Oahu.",
    keywords: "VA loan Schofield Barracks, buying a home near Schofield Barracks, VA loan Wahiawa, VA loan Mililani, 25th Infantry Division home loan",
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": "https://realitycents.com/#business",
        name: "Jay Miller — VA Loan Specialist, CMG Home Loans",
        description: "Army veteran, Sales Manager and Certified Mortgage Advisor, specializing in VA loans for military families PCS'ing to Schofield Barracks and Oahu. 25 years in mortgage lending.",
        url: "https://realitycents.com/va-loan-schofield-barracks",
        telephone: "(808) 207-1417",
        email: "jaym@cmghomeloans.com",
        address: { "@type": "PostalAddress", streetAddress: "500 Ala Moana Blvd, Suite 5-325", addressLocality: "Honolulu", addressRegion: "HI", postalCode: "96813", addressCountry: "US" },
        geo: { "@type": "GeoCoordinates", latitude: 21.3069, longitude: -157.8583 },
        areaServed: { "@type": "Place", name: "Oahu, Hawaii" },
        priceRange: "$$",
        image: "https://realitycents.com/og-image.jpg",
        additionalType: "https://schema.org/MortgageLender",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          { "@type": "Question", name: "I used my VA loan on the mainland. Can I use it again at Schofield?", acceptedAnswer: { "@type": "Answer", text: "Yes, if you have remaining entitlement. Your entitlement in use is based on the original loan amount of any VA loan not yet restored (generally 25% of that original amount); your Certificate of Eligibility shows the exact figure. In Honolulu County, remaining entitlement is 25% of the county conforming limit ($1,283,100 from January 1, 2027, which makes the 25% figure $320,775; in 2026 it was $1,249,125 and $312,281) minus the entitlement in use, and your $0-down ceiling is about four times the remaining entitlement. Above that, the down payment is 25% of the difference only. With full entitlement there is no VA loan limit; how much you can borrow depends on income, credit, residual income, and lender approval." } },
          { "@type": "Question", name: "Can I qualify on BAH alone?", acceptedAnswer: { "@type": "Answer", text: "BAH counts as qualifying income when documented on your LES. Most lenders can gross it up 25% since it's tax-free, which meaningfully improves your DTI. Whether it's sufficient alone depends on your full debt picture." } },
          { "@type": "Question", name: "How long does VA loan approval take? I have a short PCS window.", acceptedAnswer: { "@type": "Answer", text: "A VA loan doesn't take longer than conventional — the appraisal process is comparable. The variable is condo approval status and seller education. Jay closes VA loans on Oahu regularly and knows how to set timelines that work with PCS constraints." } },
          { "@type": "Question", name: "Should I buy or rent if I'm only here 2–3 years?", acceptedAnswer: { "@type": "Answer", text: "It depends on when in the market cycle you're buying and where you think Hawaii appreciation goes. But historically, Oahu values have supported short holds better than most markets." } },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: "VA Loan Schofield Barracks", item: `${BASE_URL}/va-loan-schofield-barracks` },
        ],
      },
    ],
  },
  "/va-loan-pearl-harbor-hickam": {
    title: "VA Loan Guide for Pearl Harbor-Hickam — Buy a Home on Oahu with $0 Down",
    description: "PCS'ing to Joint Base Pearl Harbor-Hickam? Complete 2026 VA loan guide with BAH rates, payment scenarios by rank, nearby neighborhoods (Ewa Beach, Kapolei, Pearl City, Aiea, Salt Lake), VA condo rules, and $0-down purchase options for Navy and Air Force families on Oahu.",
    keywords: "VA loan Pearl Harbor, VA loan Hickam, buying a home near Pearl Harbor, Navy home loan Hawaii, Air Force home loan Oahu",
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": "https://realitycents.com/#business",
        name: "Jay Miller — VA Loan Specialist, CMG Home Loans",
        description: "Army veteran, Sales Manager and Certified Mortgage Advisor, specializing in VA loans for Navy and Air Force families PCS'ing to Joint Base Pearl Harbor-Hickam. 25 years in mortgage lending.",
        url: `${BASE_URL}/va-loan-pearl-harbor-hickam`,
        telephone: "(808) 207-1417",
        email: "jaym@cmghomeloans.com",
        address: { "@type": "PostalAddress", streetAddress: "500 Ala Moana Blvd, Suite 5-325", addressLocality: "Honolulu", addressRegion: "HI", postalCode: "96813", addressCountry: "US" },
        geo: { "@type": "GeoCoordinates", latitude: 21.3069, longitude: -157.8583 },
        areaServed: { "@type": "Place", name: "Oahu, Hawaii" },
        priceRange: "$$",
        image: "https://realitycents.com/og-image.jpg",
        additionalType: "https://schema.org/MortgageLender",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          { "@type": "Question", name: "I'm Navy and used my VA loan in Norfolk. Can I use it again in Hawaii?", acceptedAnswer: { "@type": "Answer", text: "Yes, if you have remaining entitlement. Your entitlement in use is based on the original loan amount of any VA loan not yet restored (generally 25% of that original amount); your Certificate of Eligibility shows the exact figure. In Honolulu County, remaining entitlement is 25% of the county conforming limit ($1,283,100 from January 1, 2027, which makes the 25% figure $320,775; in 2026 it was $1,249,125 and $312,281) minus the entitlement in use, and your $0-down ceiling is about four times the remaining entitlement. Above that, the down payment is 25% of the difference only. With full entitlement there is no VA loan limit; how much you can borrow depends on income, credit, residual income, and lender approval." } },
          { "@type": "Question", name: "Can I qualify on BAH alone?", acceptedAnswer: { "@type": "Answer", text: "BAH counts as qualifying income when documented on your LES. Most lenders can gross it up 25% since it's tax-free, which meaningfully improves your DTI. Whether it's sufficient alone depends on your full debt picture." } },
          { "@type": "Question", name: "My spouse is also active duty. Can we combine VA loans?", acceptedAnswer: { "@type": "Answer", text: "Yes — two eligible borrowers can use joint VA financing on the same property. This is common at JBPHH with dual-military couples. The math gets favorable fast." } },
          { "@type": "Question", name: "Should I buy or rent if I'm only here 2–3 years?", acceptedAnswer: { "@type": "Answer", text: "It depends on when in the market cycle you're buying and where you think Hawaii appreciation goes. But historically, Oahu values have supported short holds better than most markets. Oahu's rental market near JBPHH is extremely strong." } },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: "VA Loan Pearl Harbor-Hickam", item: `${BASE_URL}/va-loan-pearl-harbor-hickam` },
        ],
      },
    ],
  },
  "/va-loan-kaneohe-mcbh": {
    title: "VA Loan Guide for MCBH Kaneohe Bay — Buy a Home on Oahu with $0 Down",
    description: "PCS'ing to Marine Corps Base Hawaii? Complete 2026 VA loan guide with BAH rates, payment scenarios by rank, Windward side neighborhoods (Kailua, Kaneohe, Enchanted Lake, Hawaii Kai, Mililani), VA condo rules, and $0-down purchase options for Marines at MCBH Kaneohe Bay.",
    keywords: "VA loan Kaneohe Bay, VA loan MCBH, buying a home near Kaneohe Bay, Marine Corps Hawaii home loan, VA loan Kailua",
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": "https://realitycents.com/#business",
        name: "Jay Miller — VA Loan Specialist, CMG Home Loans",
        description: "Army veteran, Sales Manager and Certified Mortgage Advisor, specializing in VA loans for Marines and Navy personnel PCS'ing to MCBH Kaneohe Bay. 25 years in mortgage lending.",
        url: `${BASE_URL}/va-loan-kaneohe-mcbh`,
        telephone: "(808) 207-1417",
        email: "jaym@cmghomeloans.com",
        address: { "@type": "PostalAddress", streetAddress: "500 Ala Moana Blvd, Suite 5-325", addressLocality: "Honolulu", addressRegion: "HI", postalCode: "96813", addressCountry: "US" },
        geo: { "@type": "GeoCoordinates", latitude: 21.3069, longitude: -157.8583 },
        areaServed: { "@type": "Place", name: "Oahu, Hawaii" },
        priceRange: "$$",
        image: "https://realitycents.com/og-image.jpg",
        additionalType: "https://schema.org/MortgageLender",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          { "@type": "Question", name: "I used my VA loan at Camp Pendleton. Can I use it again at MCBH?", acceptedAnswer: { "@type": "Answer", text: "Yes, if you have remaining entitlement. Your entitlement in use is based on the original loan amount of any VA loan not yet restored (generally 25% of that original amount); your Certificate of Eligibility shows the exact figure. In Honolulu County, remaining entitlement is 25% of the county conforming limit ($1,283,100 from January 1, 2027, which makes the 25% figure $320,775; in 2026 it was $1,249,125 and $312,281) minus the entitlement in use, and your $0-down ceiling is about four times the remaining entitlement. Above that, the down payment is 25% of the difference only. With full entitlement there is no VA loan limit; how much you can borrow depends on income, credit, residual income, and lender approval." } },
          { "@type": "Question", name: "Can I qualify on BAH alone?", acceptedAnswer: { "@type": "Answer", text: "BAH counts as qualifying income when documented on your LES. Most lenders can gross it up 25% since it's tax-free, which meaningfully improves your DTI. Whether it's sufficient alone depends on your full debt picture." } },
          { "@type": "Question", name: "Kailua homes are expensive. Can I still use VA with $0 down above $1M?", acceptedAnswer: { "@type": "Answer", text: "With full entitlement, there is no VA loan limit for $0 down; how much you can borrow depends on your income, debts, residual income, and lender approval. Honolulu County's conforming limit of $1,283,100 from January 1, 2027 ($1,249,125 in 2026) applies only with reduced entitlement." } },
          { "@type": "Question", name: "Should I buy or rent if I'm only here 2–3 years?", acceptedAnswer: { "@type": "Answer", text: "Windward side homes appreciate well and rent easily to the next wave of MCBH Marines. Kailua especially has strong rental demand from both military and civilian tenants. If you buy at $900K today and rent it for $3,500–$4,000/month when you PCS, the numbers often work." } },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: "VA Loan MCBH Kaneohe Bay", item: `${BASE_URL}/va-loan-kaneohe-mcbh` },
        ],
      },
    ],
  },
  "/va-loan-fort-shafter": {
    title: "VA Loan Guide for Fort Shafter — Buy a Home on Oahu with $0 Down",
    description: "PCS'ing to Fort Shafter? Complete 2026 VA loan guide with BAH rates, payment scenarios by rank, nearby neighborhoods (Salt Lake, Moanalua, Kalihi, Aiea, Manoa/Makiki), VA condo rules, and $0-down purchase options for USARPAC Army personnel on Oahu.",
    keywords: "VA loan Fort Shafter, buying a home near Fort Shafter, VA loan Honolulu, USARPAC home loan, military home loan Honolulu",
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": "https://realitycents.com/#business",
        name: "Jay Miller — VA Loan Specialist, CMG Home Loans",
        description: "Army veteran, Sales Manager and Certified Mortgage Advisor, specializing in VA loans for USARPAC and Fort Shafter personnel PCS'ing to Oahu. 25 years in mortgage lending.",
        url: `${BASE_URL}/va-loan-fort-shafter`,
        telephone: "(808) 207-1417",
        email: "jaym@cmghomeloans.com",
        address: { "@type": "PostalAddress", streetAddress: "500 Ala Moana Blvd, Suite 5-325", addressLocality: "Honolulu", addressRegion: "HI", postalCode: "96813", addressCountry: "US" },
        geo: { "@type": "GeoCoordinates", latitude: 21.3069, longitude: -157.8583 },
        areaServed: { "@type": "Place", name: "Oahu, Hawaii" },
        priceRange: "$$",
        image: "https://realitycents.com/og-image.jpg",
        additionalType: "https://schema.org/MortgageLender",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          { "@type": "Question", name: "I used my VA loan at my last duty station. Can I use it again at Fort Shafter?", acceptedAnswer: { "@type": "Answer", text: "Yes, if you have remaining entitlement. Your entitlement in use is based on the original loan amount of any VA loan not yet restored (generally 25% of that original amount); your Certificate of Eligibility shows the exact figure. In Honolulu County, remaining entitlement is 25% of the county conforming limit ($1,283,100 from January 1, 2027, which makes the 25% figure $320,775; in 2026 it was $1,249,125 and $312,281) minus the entitlement in use, and your $0-down ceiling is about four times the remaining entitlement. Above that, the down payment is 25% of the difference only. With full entitlement there is no VA loan limit; how much you can borrow depends on income, credit, residual income, and lender approval." } },
          { "@type": "Question", name: "Can I qualify on BAH alone?", acceptedAnswer: { "@type": "Answer", text: "BAH counts as qualifying income when documented on your LES. Most lenders can gross it up 25% since it's tax-free, which meaningfully improves your DTI. Shafter personnel tend to be higher-ranking — your BAH covers more of the payment than junior ranks." } },
          { "@type": "Question", name: "I'm a senior officer. Are there homes above the VA loan limit?", acceptedAnswer: { "@type": "Answer", text: "With full entitlement, there is no VA loan limit. With reduced entitlement, Honolulu County's single-family conforming limit is $1,283,100 from January 1, 2027 ($1,249,125 in 2026). Above your remaining $0-down capacity, you'd put 25% down on the difference only. For a $1.4M home with little remaining capacity, that's about $37,700 down instead of the $280,000 conventional would require." } },
          { "@type": "Question", name: "Should I buy or rent if I'm only here 2–3 years?", acceptedAnswer: { "@type": "Answer", text: "At your rank, the math almost always favors buying. Your BAH covers a significant portion of the payment, Oahu appreciation has historically supported short holds, and your rental demand when you PCS is built in." } },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: "VA Loan Fort Shafter", item: `${BASE_URL}/va-loan-fort-shafter` },
        ],
      },
    ],
  },
  "/va-loan-tripler": {
    title: "VA Loan Guide for Tripler Army Medical Center — Buy a Home on Oahu with $0 Down",
    description: "Assigned to Tripler Army Medical Center? Complete 2026 VA loan guide with BAH rates, payment scenarios by rank, nearby neighborhoods (Salt Lake, Moanalua, Aiea, Pearl City, Kalihi), VA condo rules, and $0-down purchase options for military medical staff on Oahu.",
    keywords: "VA loan Tripler, buying a home near Tripler, VA loan Salt Lake, VA loan Moanalua, military medical staff home loan Hawaii",
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": "https://realitycents.com/#business",
        name: "Jay Miller — VA Loan Specialist, CMG Home Loans",
        description: "Army veteran, Sales Manager and Certified Mortgage Advisor, specializing in VA loans for military medical staff PCS'ing to Tripler Army Medical Center. 25 years in mortgage lending.",
        url: `${BASE_URL}/va-loan-tripler`,
        telephone: "(808) 207-1417",
        email: "jaym@cmghomeloans.com",
        address: { "@type": "PostalAddress", streetAddress: "500 Ala Moana Blvd, Suite 5-325", addressLocality: "Honolulu", addressRegion: "HI", postalCode: "96813", addressCountry: "US" },
        geo: { "@type": "GeoCoordinates", latitude: 21.3069, longitude: -157.8583 },
        areaServed: { "@type": "Place", name: "Oahu, Hawaii" },
        priceRange: "$$",
        image: "https://realitycents.com/og-image.jpg",
        additionalType: "https://schema.org/MortgageLender",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          { "@type": "Question", name: "I'm a civilian DoD employee at Tripler. Can I use a VA loan?", acceptedAnswer: { "@type": "Answer", text: "Only if you have VA eligibility from prior military service. Civilian DoD employment alone doesn't qualify for VA financing. If you served and have a DD-214 or are a qualifying reservist, you're eligible regardless of your current civilian status." } },
          { "@type": "Question", name: "Can I qualify on BAH alone?", acceptedAnswer: { "@type": "Answer", text: "BAH counts as qualifying income when documented on your LES. Most lenders can gross it up 25% since it's tax-free, which meaningfully improves your DTI. Whether it's sufficient alone depends on your full debt picture." } },
          { "@type": "Question", name: "I'm on a 2-year medical residency. Is it worth buying?", acceptedAnswer: { "@type": "Answer", text: "It depends on the numbers, but Oahu appreciation has historically supported even short holds. Medical residents often have unique income situations (stipend + BAH + moonlighting) — a good lender can structure the qualifying income to maximize purchasing power." } },
          { "@type": "Question", name: "Should I buy or rent if I'm only here 2–3 years?", acceptedAnswer: { "@type": "Answer", text: "Oahu values have historically supported short holds better than most markets. Tripler always has incoming residents and medical staff who need housing — your rental demand is built in." } },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: "VA Loan Tripler AMC", item: `${BASE_URL}/va-loan-tripler` },
        ],
      },
    ],
  },
  "/bah-buy-vs-rent-oahu": {
    title: "Using Your BAH to Buy vs. Rent on Oahu — The Real Math | RealityCents",
    description: "Every service member asks: should I buy or rent in Hawaii? Here's the actual numbers. 5-year comparison shows buying builds $190K–$260K+ in equity vs. $0 renting. Math-first guide for military buyers.",
    keywords: "BAH buy vs rent Oahu, should I buy or rent Hawaii military, using BAH for mortgage Hawaii, military home buying Oahu, VA loan buy vs rent",
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "Using Your BAH to Buy vs. Rent on Oahu — The Real Math",
        description: "5-year financial comparison showing buying builds $190K–$260K+ in equity vs. renting. Includes rank-by-rank BAH rates, purchase prices, and equity projections.",
        author: { "@type": "Person", name: "Jay Miller", url: `${BASE_URL}/about` },
        datePublished: "2026-05-13",
        dateModified: "2026-05-13",
        publisher: { "@type": "Organization", name: "RealityCents", url: BASE_URL },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          { "@type": "Question", name: "Can I use my BAH as qualifying income for a VA loan?", acceptedAnswer: { "@type": "Answer", text: "Yes. VA allows BAH to be used as qualifying income. Since BAH is tax-free, many lenders gross it up by up to 25% (lender policy) for qualification purposes, which increases your buying power." } },
          { "@type": "Question", name: "What if my BAH doesn't cover the full mortgage payment?", acceptedAnswer: { "@type": "Answer", text: "You make up the difference from your base pay. But your base pay is also tax-free for BAH purposes, and you have other income sources (spouse's income, bonuses, etc.). The math usually works out better than renting." } },
          { "@type": "Question", name: "Can I rent out my home when I PCS?", acceptedAnswer: { "@type": "Answer", text: "Yes. VA requires you to occupy the home as your primary residence for 12 months. After 12 months, you can convert to a rental. Oahu's rental market is strong — many buyers cover their full mortgage payment with rent." } },
          { "@type": "Question", name: "How does the VA funding fee affect the math?", acceptedAnswer: { "@type": "Answer", text: "The VA funding fee (2.15% for first-time users) is financed into the loan. It's still a better deal than PMI on a conventional loan. The 5-year comparison includes the funding fee, so the numbers are realistic." } },
          { "@type": "Question", name: "How do I start the process before I arrive on island?", acceptedAnswer: { "@type": "Answer", text: "Get pre-approved as soon as you have orders in hand. You can tour homes virtually, go under contract, and close before you arrive. VA allows you to close up to 60 days before your reporting date." } },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: "BAH Buy vs Rent", item: `${BASE_URL}/bah-buy-vs-rent-oahu` },
        ],
      },
    ],
  },
  "/loan-compare": {
    title: "Loan Comparison Calculator — Compare VA, FHA & Conventional | RealityCents",
    description: "Compare loan scenarios side by side. See monthly payments, closing costs, APR, and total cost over time for VA, FHA, and conventional loans. Shareable links for your clients.",
    keywords: "loan comparison calculator, VA loan vs conventional, FHA vs VA loan, mortgage comparison Hawaii, loan estimate comparison",
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Loan Comparison Calculator",
        description: "Compare VA, FHA, and conventional loan scenarios side by side with monthly payments, closing costs, APR, and total cost analysis.",
        url: `${BASE_URL}/loan-compare`,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        author: { "@type": "Person", name: "Jay Miller", url: `${BASE_URL}/about` },
        publisher: { "@type": "Organization", name: "RealityCents", url: BASE_URL },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: "Loan Comparison Calculator", item: `${BASE_URL}/loan-compare` },
        ],
      },
    ],
  },
  "/zero-down-in-paradise": {
    title: "Zero Down in Paradise: The Hawaii VA Loan Playbook for Military Homebuyers",
    // This page only: <title> and <meta name="title"> stay the book title.
    omitSiteSuffix: true,
    description: "Hawaii VA loan playbook by Army veteran & NMLS #657301 lender Jay Miller. Zero-down buying, condos, leasehold, BAH, funding fee — plus free RealityCents tools.",
    keywords: "Zero Down in Paradise book, Hawaii VA loan playbook, Jay Miller NMLS 657301, VA loan Hawaii zero down, military homebuying Hawaii, VA condo Hawaii, BAH Hawaii VA loan",
    image: BOOK_COVER,
    imageAlt: "Zero Down in Paradise: The Hawaii VA Loan Playbook for Military Homebuyers — book cover",
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "Book",
        "@id": `${BASE_URL}/zero-down-in-paradise#book`,
        name: "Zero Down in Paradise: The Hawaii VA Loan Playbook for Military Homebuyers",
        author: { "@id": `${BASE_URL}/#jaymiller` },
        isbn: "979-8-9963553-0-3",
        numberOfPages: 164,
        bookFormat: "https://schema.org/Paperback",
        datePublished: "2026-07-03",
        dateModified: "2026-09-06",
        inLanguage: "en-US",
        image: BOOK_COVER,
        url: `${BASE_URL}/zero-down-in-paradise`,
        publisher: { "@id": `${BASE_URL}/#business` },
        offers: {
          "@type": "Offer",
          url: "https://www.amazon.com/dp/B0H7P83W15",
          priceCurrency: "USD",
          price: "19.99",
          availability: "https://schema.org/InStock",
        },
        sameAs: "https://www.amazon.com/dp/B0H7P83W15",
      },
      {
        "@context": "https://schema.org",
        "@type": "Person",
        "@id": `${BASE_URL}/#jaymiller`,
        name: "Jay Miller",
        jobTitle: "Sales Manager and Certified Mortgage Advisor",
        description: "U.S. Army veteran, Sales Manager and Certified Mortgage Advisor at CMG Home Loans. VA loan specialist with 25 years in mortgage lending. NMLS #657301.",
        url: `${BASE_URL}/about`,
        identifier: { "@type": "PropertyValue", name: "NMLS", value: "657301" },
        worksFor: { "@type": "Organization", name: "CMG Home Loans" },
        sameAs: [
          BASE_URL,
          "https://www.linkedin.com/in/jay-miller-534bb5173/",
          "https://www.instagram.com/jaymiller_hawaii/",
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": `${BASE_URL}/#business`,
        name: SITE_NAME,
        url: BASE_URL,
        founder: { "@id": `${BASE_URL}/#jaymiller` },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${BASE_URL}/zero-down-in-paradise#faq`,
        mainEntity: [
          { "@type": "Question", name: "What is Zero Down in Paradise?", acceptedAnswer: { "@type": "Answer", text: "Zero Down in Paradise: The Hawaii VA Loan Playbook for Military Homebuyers is a 164-page paperback (July 2026, ISBN 979-8-9963553-0-3) by Jay Miller that explains how to buy a home in Hawaii using a VA loan." } },
          { "@type": "Question", name: "Who is Jay Miller (NMLS #657301)?", acceptedAnswer: { "@type": "Answer", text: "Jay Miller is a U.S. Army veteran and a Sales Manager and Certified Mortgage Advisor at CMG Home Loans in Honolulu with 25 years in mortgage lending. He is the author of Zero Down in Paradise." } },
          { "@type": "Question", name: "Can I use a VA loan to buy in Hawaii with zero down?", acceptedAnswer: { "@type": "Answer", text: "Yes, if you are eligible and have full entitlement, and you meet lender credit, income, and property requirements. There is no PMI on VA loans. Lender maximums for $0-down amounts may still apply." } },
          { "@type": "Question", name: "Is there a VA loan limit in Hawaii?", acceptedAnswer: { "@type": "Answer", text: "With full entitlement, no VA loan limit for $0 down. With reduced entitlement, county conforming limits apply. Honolulu County's single-family conforming limit is $1,283,100 from January 1, 2027 ($1,249,125 in 2026)." } },
          { "@type": "Question", name: "Are Hawaii condos VA-approved?", acceptedAnswer: { "@type": "Answer", text: "Not automatically. Many Hawaii condos are VA-approved, but you must verify the specific project before writing an offer. Use RealityCents' VA condo tools and have your lender confirm." } },
          { "@type": "Question", name: "Can VA loans be used on Hawaii leasehold property?", acceptedAnswer: { "@type": "Answer", text: "Rarely in practice. VA financing on leasehold requires the lease to meet VA's term requirements, and very few Oahu leasehold properties end up being workable with a VA loan. VA buyers usually do best focusing on fee-simple property; have your lender and a Hawaii real estate attorney review any lease before you sign a Purchase Contract." } },
          { "@type": "Question", name: "Does BAH count as income for a Hawaii VA loan?", acceptedAnswer: { "@type": "Answer", text: "Yes. Basic Allowance for Housing typically counts toward qualification. Hawaii BAH is among the highest in the country, which can materially increase buying power — estimate with the Military Buying Power Calculator." } },
          { "@type": "Question", name: "What is the VA funding fee, and who is exempt?", acceptedAnswer: { "@type": "Answer", text: "The VA funding fee is a one-time fee (often financeable) in place of PMI. First-use $0-down purchasers commonly pay a percentage of the loan amount; veterans receiving VA disability compensation are generally exempt. See the book and Veterans Guide for current percentages and exceptions." } },
          { "@type": "Question", name: "Where can I buy Zero Down in Paradise?", acceptedAnswer: { "@type": "Answer", text: "On Amazon (ASIN B0H7P83W15)." } },
          { "@type": "Question", name: "How is this different from generic VA loan guides?", acceptedAnswer: { "@type": "Answer", text: "It is written for Hawaii: high-cost entitlement math, BAH/COLA, VA condos, leasehold, J-1, local tax exemptions, and island closing realities — by a Hawaii-based VA lender who is also a veteran." } },
          { "@type": "Question", name: "What free tools does RealityCents offer for VA buyers?", acceptedAnswer: { "@type": "Answer", text: "VA remaining eligibility calculator, military buying power calculator, VA condo lookup, Pearl Harbor and Schofield VA pages, and a full Veterans Guide plus related knowledge-base articles on house hacking, assumable VA loans, and funding-fee tax treatment, and the same math runs inside AI assistants through the RealityCents MCP server." } },
          { "@type": "Question", name: "How do I get started with a Hawaii VA loan?", acceptedAnswer: { "@type": "Answer", text: "1) Get your Certificate of Eligibility (COE). 2) Get pre-approved with a VA-experienced Hawaii lender. 3) Work with an agent who understands military / PCS timelines. 4) Verify condo approval and leasehold terms before you commit. Call (808) 207-1417 or start with the Veterans Guide." } },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: "Zero Down in Paradise", item: `${BASE_URL}/zero-down-in-paradise` },
        ],
      },
    ],
  },
  "/va-eligibility-calculator": {
    title: "VA Remaining Eligibility Calculator — Hawaii (2026 and 2027 Limits)",
    description: "Estimate remaining VA $0-down capacity in Hawaii. Honolulu County's single-family conforming limit is $1,283,100 from January 1, 2027 ($1,249,125 in 2026). Educational tool by Jay Miller, NMLS #657301.",
    keywords: "VA remaining eligibility calculator, VA entitlement Hawaii, Honolulu conforming limit 2026, VA remaining entitlement, zero down VA Hawaii",
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "VA Remaining Eligibility Calculator",
        url: `${BASE_URL}/va-eligibility-calculator`,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        author: { "@type": "Person", name: "Jay Miller", url: `${BASE_URL}/about` },
        publisher: { "@type": "Organization", name: SITE_NAME, url: BASE_URL },
      },
    ],
  },
  "/agents": {
    title: "Agent Tools — Real Estate Agent Toolkit",
    description: "Professional-grade tools for real estate agents: DSCR Investment Property Analyzer, Assumable Loan Calculator, and Win the Bid Escalation Calculator. Screen deals, structure assumptions, and win bidding wars.",
    keywords: "real estate agent tools, DSCR calculator, assumable loan calculator, escalation calculator, Hawaii real estate tools, mortgage tools for agents, investment property analyzer",
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Real Estate Agent Toolkit",
        url: `${BASE_URL}/agents`,
        applicationCategory: "FinanceApplication",
        operatingSystem: "All",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        description: "Professional tools for real estate agents: DSCR analyzer, assumable loan calculator, and escalation calculator.",
      },
      {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: "Build the equity, then use it — the All-In-One loan for real estate agents",
        description: "Your past clients from the last four years are mostly at 5.5% or higher. This seven-minute video shows what the All In One Loan™ does to the pace of their equity, and what that means for the next property, the second home, and the move-up. Sample rates in a what-if model; not a paid promotion, not a commitment to lend.",
        thumbnailUrl: "https://i.ytimg.com/vi/7x6JekhTmis/hqdefault.jpg",
        uploadDate: "2026-09-07",
        duration: "PT7M27S",
        embedUrl: "https://www.youtube-nocookie.com/embed/7x6JekhTmis",
        contentUrl: "https://www.youtube.com/watch?v=7x6JekhTmis",
        publisher: { "@type": "Organization", name: SITE_NAME, url: BASE_URL },
      },
    ],
  },
  "/advisors": {
    title: "Financial Advisors — Free Up Client Cash Flow with the All In One Loan™",
    description: "How the All In One Loan™, a first-lien HELOC, can change a client's mortgage cash flow, and who it fits. Watch the 8-minute advisor briefing and partner with Jay Miller at CMG Home Loans.",
    keywords: "financial advisor mortgage partnership, AIO HELOC, first lien HELOC financial planning, client cash flow optimization, mortgage payoff strategy, wealth management mortgage, CMG All In One Loan™",
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: "The Largest Allocation You Don't Manage — The All-In-One Loan, for Financial Advisors",
        description: "An 8-minute briefing for financial advisors on the All In One Loan™, a first-lien HELOC: the mechanics, the math, the rate-risk analysis, and the suitability screen.",
        thumbnailUrl: `${BASE_URL}/aio-advisor-poster.png`,
        uploadDate: "2026-08-22",
        duration: "PT8M34S",
        embedUrl: "https://www.youtube.com/embed/inVfvRG92Uo",
        contentUrl: "https://www.youtube.com/watch?v=inVfvRG92Uo",
        publisher: { "@type": "Organization", name: SITE_NAME, url: BASE_URL },
      },
      {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: "Nine questions financial advisors ask about the All-In-One loan — answered with the numbers",
        description: "Nine questions financial advisors ask about the All In One Loan™, answered in order with the numbers on screen, including what happens if rates rise, three ways, and whether a client will qualify. Sample rates in a what-if model; not investment advice.",
        thumbnailUrl: "https://i.ytimg.com/vi/fN2ipKwyREc/hqdefault.jpg",
        uploadDate: "2026-09-07",
        duration: "PT8M15S",
        embedUrl: "https://www.youtube-nocookie.com/embed/fN2ipKwyREc",
        contentUrl: "https://www.youtube.com/watch?v=fN2ipKwyREc",
        publisher: { "@type": "Organization", name: SITE_NAME, url: BASE_URL },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: "For Financial Advisors", item: `${BASE_URL}/advisors` },
        ],
      },
    ],
  },
  "/dscr-calculator": {
    title: "DSCR Investment Property Analyzer — Hawaii Rental Calculator",
    description: "Screen rental properties for DSCR loan qualification. Get rent estimates, calculate debt service coverage ratio, and determine if a deal pencils for Hawaii investment properties.",
    keywords: "DSCR calculator Hawaii, debt service coverage ratio, rental property analyzer, DSCR loan qualification, investment property calculator Hawaii, rent estimate",
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "DSCR Investment Property Analyzer",
        url: `${BASE_URL}/dscr-calculator`,
        applicationCategory: "FinanceApplication",
        operatingSystem: "All",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
    ],
  },
  "/assumable-calculator": {
    title: "Assumable Loan Calculator — VA/FHA Loan Assumption Analysis",
    description: "Compare assuming an existing VA or FHA loan vs. new financing. Calculate monthly savings, gap financing needs, and total interest savings for Hawaii real estate.",
    keywords: "assumable loan calculator, VA loan assumption, FHA loan assumption, Hawaii assumable mortgage, loan assumption vs new financing, gap financing calculator",
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Assumable Loan Calculator",
        url: `${BASE_URL}/assumable-calculator`,
        applicationCategory: "FinanceApplication",
        operatingSystem: "All",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
    ],
  },
  "/escalation-calculator": {
    title: "Win the Bid — Escalation Calculator | Hawaii Real Estate",
    description: "Reframe bidding wars into real monthly costs. See what each escalation truly costs per month, analyze appraisal gap exposure, and understand the cost of not winning.",
    keywords: "escalation calculator, bidding war calculator, Hawaii real estate offer, appraisal gap, win the bid, offer strategy calculator, monthly cost of escalation",
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Win the Bid Escalation Calculator",
        url: `${BASE_URL}/escalation-calculator`,
        applicationCategory: "FinanceApplication",
        operatingSystem: "All",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
    ],
  },
  "/heloc-sweep-calculator": {
    title: "First-Lien HELOC Sweep Calculator — Mortgage Acceleration Analysis | RealityCents",
    description: "Simulate a first-lien HELOC with a sweep checking account. See day-by-day how depositing your income against your balance changes payoff time and total interest vs. a traditional 30-year mortgage.",
    keywords: "first lien HELOC calculator, HELOC sweep account, mortgage acceleration calculator, All In One Loan™ calculator, velocity banking calculator, HELOC vs mortgage Hawaii",
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "First-Lien HELOC Sweep Calculator",
        description: "Day-by-day simulation of a first-lien HELOC with an integrated sweep checking account, compared against a traditional fixed-rate mortgage.",
        url: `${BASE_URL}/heloc-sweep-calculator`,
        applicationCategory: "FinanceApplication",
        operatingSystem: "All",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        author: { "@type": "Person", name: "Jay Miller", url: `${BASE_URL}/about` },
        publisher: { "@type": "Organization", name: "RealityCents", url: BASE_URL },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: "HELOC Sweep Calculator", item: `${BASE_URL}/heloc-sweep-calculator` },
        ],
      },
    ],
  },
  "/first-lien-heloc-hawaii": {
    title: `${AIO_NAME} in Hawaii: How CMG's First-Lien HELOC Works | RealityCents`,
    description: `How the CMG ${AIO_NAME}, a 30-year first-lien HELOC with a built-in sweep checking account, works in Hawaii; how it compares with a 30-year fixed, other first-lien HELOCs, and velocity banking; and who it fits.`,
    keywords: "All In One Loan™ Hawaii, CMG All In One Loan™, first lien HELOC Hawaii, velocity banking vs HELOC, HELOC sweep account, Jay Miller NMLS 657301",
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${BASE_URL}/first-lien-heloc-hawaii#webpage`,
        name: `${AIO_NAME} in Hawaii: How CMG's First-Lien HELOC Works | RealityCents`,
        description: `How the CMG ${AIO_NAME}, a 30-year first-lien HELOC with a built-in sweep checking account, works in Hawaii; how it compares with a 30-year fixed, other first-lien HELOCs, and velocity banking; and who it fits.`,
        url: `${BASE_URL}/first-lien-heloc-hawaii`,
        dateModified: `${AIO_HUB_UPDATED}T00:00:00-10:00`,
        author: { "@id": "https://realitycents.com/#jaymiller" },
        reviewedBy: { "@id": "https://realitycents.com/#jaymiller" },
        about: {
          "@type": "FinancialProduct",
          name: AIO_NAME,
          category: "First-lien home equity line of credit",
          provider: { "@type": "Organization", name: "CMG Home Loans", identifier: "NMLS #1820" },
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Can I use a first-lien HELOC to buy a home in Hawaii?",
            acceptedAnswer: { "@type": "Answer", text: `Yes. CMG's ${AIO_NAME} is a first-lien HELOC that can replace a purchase mortgage on all four islands. Jay Miller, Sales Manager and Certified Mortgage Advisor at CMG Home Loans in Honolulu (NMLS #657301), sets it up.` },
          },
          {
            "@type": "Question",
            name: `What is the CMG ${AIO_NAME}?`,
            acceptedAnswer: { "@type": "Answer", text: "It is a 30-year first-lien home equity line of credit with a built-in sweep checking account, offered by CMG Home Loans. It replaces a traditional mortgage on a purchase or refinance." },
          },
          {
            "@type": "Question",
            name: `How does the sweep account in the ${AIO_NAME} work?`,
            acceptedAnswer: { "@type": "Answer", text: "Deposits are applied against the loan balance as soon as they post, and you pay bills from the same account. Interest is calculated nightly on the unpaid balance and billed monthly, so money waiting to be spent still lowers the balance interest is charged on." },
          },
          {
            "@type": "Question",
            name: `Is the ${AIO_NAME} rate fixed or variable?`,
            acceptedAnswer: { "@type": "Answer", text: "Variable. The rate is based on the average monthly SOFR index plus a margin. The margin ranges from 2.5% to 4.0%, and you choose it by paying discount points at closing to buy the margin down, much like discount points on a traditional mortgage. The rate can change each monthly billing cycle and stays within a floor and a lifetime cap set when the account opens. Ask for CMG's Important Terms disclosure for the current details." },
          },
          {
            "@type": "Question",
            name: `Can I use the ${AIO_NAME} on a second home or investment property?`,
            acceptedAnswer: { "@type": "Answer", text: "Yes. Primary residences, second homes, and investment properties are all eligible, subject to program guidelines." },
          },
          {
            "@type": "Question",
            name: `Can I use the ${AIO_NAME} on a Hawaii condo?`,
            acceptedAnswer: { "@type": "Answer", text: `Only if the condo is warrantable. ${AIO_NAME} property guidelines follow Fannie Mae property guidelines, so non-warrantable condos are not eligible.` },
          },
          {
            "@type": "Question",
            name: `Can self-employed borrowers qualify for the ${AIO_NAME}?`,
            acceptedAnswer: { "@type": "Answer", text: "Yes. Bank statement qualifying is available for self-employed borrowers, using a minimum 15% expense factor." },
          },
          {
            "@type": "Question",
            name: `Is velocity banking the same as the ${AIO_NAME}?`,
            acceptedAnswer: { "@type": "Answer", text: `No. Velocity banking is a strategy that usually pairs a regular mortgage with a separate HELOC and moves lump sums between them. The ${AIO_NAME} builds the deposit-against-balance idea into one first-lien account. Both depend on steady monthly surplus.` },
          },
          {
            "@type": "Question",
            name: `Will an ${AIO_NAME} pay off my house faster?`,
            acceptedAnswer: { "@type": "Answer", text: "It depends on your income, spending, balance, and the rate path. With a steady surplus the balance can fall faster than on a fixed schedule; without one, or if rates rise, it may not. A side-by-side simulation with your own numbers is the only fair answer." },
          },
          {
            "@type": "Question",
            name: `Who should avoid an ${AIO_NAME}?`,
            acceptedAnswer: { "@type": "Answer", text: "Households without consistent monthly surplus, anyone who would treat the line as spending money, and borrowers who need the certainty of a fixed payment." },
          },
          {
            "@type": "Question",
            name: `Who offers the ${AIO_NAME} in Hawaii?`,
            acceptedAnswer: { "@type": "Answer", text: "CMG Home Loans. In Honolulu, Jay Miller, Sales Manager and Certified Mortgage Advisor, NMLS #657301, can walk you through it: (808) 207-1417 or jaym@cmghomeloans.com." },
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: `${AIO_NAME} in Hawaii`, item: `${BASE_URL}/first-lien-heloc-hawaii` },
        ],
      },
    ],
  },
  "/ai": {
    title: "Hawaii Mortgage & VA Loan Calculator for ChatGPT, Claude & Cursor (MCP) | RealityCents",
    description: "Free, read-only Hawaii mortgage and VA loan calculators for AI assistants. Connect RealityCents' MCP server to ChatGPT, Claude, or Cursor. No personal data.",
    keywords: "Hawaii mortgage MCP server, RealityCents AI assistant, VA loan calculator MCP, Model Context Protocol mortgage Hawaii, Claude custom connector, Jay Miller NMLS 657301",
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Hawaii Mortgage & VA Loan Calculator for ChatGPT, Claude & Cursor (MCP)",
        description: "Free, read-only Hawaii mortgage and VA loan calculators for AI assistants. Connect RealityCents' MCP server to ChatGPT, Claude, or Cursor. No personal data.",
        url: `${BASE_URL}/ai`,
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: BASE_URL },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: "AI assistant tools", item: `${BASE_URL}/ai` },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "RealityCents Hawaii Mortgage & VA Loan MCP Server",
        alternateName: "io.github.jaymiller-cmg/mortgage-hawaii",
        applicationCategory: "FinanceApplication",
        applicationSubCategory: "Model Context Protocol server",
        operatingSystem: "Any MCP client (Claude, ChatGPT, Cursor)",
        url: `${BASE_URL}/ai`,
        installUrl: "https://realitycents-mcp.jaymiller.workers.dev/mcp",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        featureList: ["calculate_mortgage_payment", "calculate_affordability", "va_purchase_power", "va_remaining_entitlement", "compare_loans", "calculate_buydown", "rent_vs_buy", "hawaii_mortgage_guidance", "lookup_va_condo", "get_preapproval_link"],
        author: { "@type": "Person", name: "Jay Miller", identifier: "NMLS #657301", url: `${BASE_URL}/about` },
        publisher: { "@type": "Organization", name: "RealityCents", url: BASE_URL },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          { "@type": "Question", name: "Can I use a Hawaii mortgage calculator in ChatGPT or Claude?", acceptedAnswer: { "@type": "Answer", text: "Yes. Add the RealityCents MCP server (https://realitycents-mcp.jaymiller.workers.dev/mcp) as a custom connector with no authentication, then ask in plain English, for example \"What's the payment on a $900,000 Honolulu home with a VA loan?\"" } },
          { "@type": "Question", name: "What is the RealityCents MCP server?", acceptedAnswer: { "@type": "Answer", text: "A free, read-only Model Context Protocol server with 10 Hawaii mortgage and VA loan tools, including an Oahu VA-approved condo lookup. It is listed in the official MCP Registry as io.github.jaymiller-cmg/mortgage-hawaii." } },
          { "@type": "Question", name: "Does it collect personal information?", acceptedAnswer: { "@type": "Answer", text: "No. The tools never ask for a name, email, phone, SSN, or address, and there is no login." } },
          { "@type": "Question", name: "Is the result a loan offer or pre-approval?", acceptedAnswer: { "@type": "Answer", text: "No. Results are educational estimates, and rates are examples, not quotes. For a real number, get pre-approved with a licensed loan officer." } },
          { "@type": "Question", name: "Where do the numbers come from?", acceptedAnswer: { "@type": "Answer", text: "From the same code and tables as the realitycents.com calculators (FHFA limits and Honolulu BAH for the current year, switching to the 2027 figures on January 1, 2027; VA funding-fee tiers), maintained by Jay Miller, NMLS #657301." } },
        ],
      },
    ],
  },
};

// ─── Build article page metadata ────────────────────────────────────────────
function buildArticleMeta(article) {
  const url = `/knowledge-base/${article.slug}`;
  const meta = articleSchemaData[article.slug] || {};
  const toHST = (d) => (d && d.includes("T") ? d : `${d}T00:00:00-10:00`);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${BASE_URL}/knowledge-base/${article.slug}/#article`,
    headline: article.title,
    description: article.excerpt,
    image: { "@type": "ImageObject", url: resolveOgImage(article.image), width: 1600, height: 900 },
    datePublished: toHST(article.date),
    dateModified: toHST(/^\d{4}-\d{2}-\d{2}$/.test(article.lastUpdated || "") ? article.lastUpdated : article.date),
    wordCount: meta.wordCount || 1500,
    author: {
      "@type": "Person",
      "@id": `${BASE_URL}/#jaymiller`,
      name: "Jay Miller",
      url: `${BASE_URL}/about`,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${BASE_URL}/#business`,
      name: SITE_NAME,
      url: BASE_URL,
      logo: { "@type": "ImageObject", url: `${BASE_URL}/favicon-180x180.png`, width: 300, height: 60 },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${BASE_URL}/knowledge-base/${article.slug}/` },
    isPartOf: { "@type": "WebSite", "@id": `${BASE_URL}/#website`, name: SITE_NAME },
    keywords: meta.keywords || `${article.category}, Hawaii mortgage, ${article.title.toLowerCase()}`,
    inLanguage: "en-US",
    copyrightHolder: { "@id": `${BASE_URL}/#jaymiller` },
    speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".article-intro", ".key-takeaway"] },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Knowledge Base", item: `${BASE_URL}/knowledge-base` },
      { "@type": "ListItem", position: 3, name: article.title, item: `${BASE_URL}/knowledge-base/${article.slug}` },
    ],
  };

  const schemas = [articleSchema, breadcrumbSchema];

  // Add FAQ schema if available
  if (meta.faqSchema && meta.faqSchema.length > 0) {
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: meta.faqSchema.map(item => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer
        }
      }))
    };
    schemas.push(faqSchema);
  }

  const howTo = articleEnhancements[article.slug]?.howTo;
  if (howTo) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: howTo.name,
      description: howTo.description,
      step: howTo.steps.map((step, index) => ({
        "@type": "HowToStep",
        position: index + 1,
        name: step.name,
        text: step.text,
      })),
    });
  }

  const video = ARTICLE_VIDEOS[article.slug];
  if (video) {
    const posterUrl = video.poster.startsWith("http")
      ? video.poster
      : `${BASE_URL}${video.poster}`;
    schemas.push({
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: video.title,
      description: article.excerpt,
      thumbnailUrl: posterUrl,
      uploadDate: toHST(video.uploadDate),
      duration: video.duration,
      embedUrl: `https://www.youtube-nocookie.com/embed/${video.youtubeId}`,
      contentUrl: `https://www.youtube.com/watch?v=${video.youtubeId}`,
      publisher: { "@type": "Organization", name: SITE_NAME, url: BASE_URL },
      hasPart: video.chapters.map((c) => ({
        "@type": "Clip",
        name: c.label,
        startOffset: c.at,
        url: `https://www.youtube.com/watch?v=${video.youtubeId}&t=${c.at}s`,
      })),
    });
  }

  return {
    title: article.title,
    description: `${article.excerpt} Mortgage education from Jay Miller, NMLS #657301, CMG Home Loans Hawaii.`,
    keywords: meta.keywords || `${article.category}, Hawaii mortgage, ${article.title.toLowerCase()}, Jay Miller mortgage, CMG Home Loans Hawaii`,
    image: resolveOgImage(article.image),
    imageAlt: article.title,
    type: "article",
    schema: schemas,
  };
}

// ─── Build complete route registry ──────────────────────────────────────────
function buildRouteRegistry() {
  const registry = {};

  // Static pages
  for (const [route, meta] of Object.entries(STATIC_PAGES)) {
    registry[route] = {
      title: meta.title,
      description: meta.description,
      keywords: meta.keywords || "",
      image: DEFAULT_IMAGE,
      imageAlt: DEFAULT_IMAGE_ALT,
      type: "website",
      schema: meta.schema || [],
      ...meta,
    };
  }

  // Article pages
  for (const article of articles) {
    const route = `/knowledge-base/${article.slug}`;
    registry[route] = buildArticleMeta(article);
  }

  return registry;
}

// ─── HTML injection helpers ─────────────────────────────────────────────────

function canonicalUrl(route) {
  if (route === "/") return `${BASE_URL}/`;
  return `${BASE_URL}${route}`;
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/**
 * Generate semantic HTML body for an article
 */
function generateArticleBody(article) {
  // Convert markdown to HTML
  // The template below emits the title as the page's single <h1>. Some article bodies also open with a
  // markdown "# Heading" (sometimes after the byline line); demote any body-level H1 so each page has one.
  const htmlContent = marked(article.content).replace(/<h1(\s[^>]*)?>/g, "<h2$1>").replace(/<\/h1>/g, "</h2>");
  const enh = articleEnhancements[article.slug];
  const readLabel = `${(article.readTime || '8 min').replace(/\s*read$/i, "")} read`;
  const leadHtml = enh && enh.intro
    ? `<p class="article-intro">${escapeHtml(enh.intro)}</p>\n      <aside class="key-takeaway"><p><strong>${escapeHtml(enh.keyFactsLabel || "Key facts")}</strong></p><ul>${(enh.keyFacts || []).map((fact) => `<li>${escapeHtml(fact)}</li>`).join("")}</ul></aside>`
    : `<p class="excerpt">${escapeHtml(article.excerpt)}</p>`;

  const video = ARTICLE_VIDEOS[article.slug];
  const videoHtml = video
    ? `<nav class="article-video-chapters" aria-label="Video chapters">
        <p><strong>${escapeHtml(video.title)}</strong></p>
        <p>The player on this page uses a self-hosted poster. You can also <a href="https://www.youtube.com/watch?v=${escapeHtml(video.youtubeId)}">watch it on YouTube</a>.</p>
        <p>Jump to a chapter:</p>
        <ol>${video.chapters.map((c) => `<li><a href="https://www.youtube.com/watch?v=${escapeHtml(video.youtubeId)}&amp;t=${c.at}s">${formatChapterTime(c.at)} ${escapeHtml(c.label)}</a></li>`).join("")}</ol>
      </nav>`
    : "";

  return `
    <article class="article-content">
      <h1>${escapeHtml(article.title)}</h1>
      <div class="article-byline" style="font-size: 0.875rem; color: #666; margin: 1rem 0; border-bottom: 1px solid #e0e0e0; padding-bottom: 1rem;">
        <p style="margin: 0;"><strong>Jay Miller</strong> · Sales Manager and Certified Mortgage Advisor, CMG Home Loans · NMLS #657301 · 25 years in mortgage lending · U.S. Army veteran</p>
        <p style="margin: 0.25rem 0 0 0;">Last updated: ${article.lastUpdated || article.date} · ${readLabel}</p>
      </div>
      ${leadHtml}
      ${videoHtml}
      <div class="article-body">
        ${htmlContent}
      </div>
      <div class="article-footer">
        <p>For personalized mortgage guidance, call or text <a href="tel:+18082071417">(808) 207-1417</a>, email <a href="mailto:jaym@cmghomeloans.com">jaym@cmghomeloans.com</a>, or <a href="${PRE_APPROVAL_URL}">apply online with CMG Home Loans</a>. Jay Miller, NMLS #657301.</p>
      </div>
    </article>
  `;
}

/**
 * Generate the knowledge base hub page with a full article listing.
 * Groups articles by category and includes hard <a> links for crawlers.
 */
function generateKnowledgeBaseHub(articleList) {
  // Group articles by category
  const byCategory = {};
  for (const article of articleList) {
    const cat = article.category || "General";
    if (!byCategory[cat]) byCategory[cat] = [];
    byCategory[cat].push(article);
  }

  const categoryBlocks = Object.entries(byCategory)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([category, catArticles]) => {
      const articleLinks = catArticles
        .map(
          (a) =>
            `          <li>
            <a href="${BASE_URL}/knowledge-base/${a.slug}">${escapeHtml(a.title)}</a>
            <p style="margin: 0.25rem 0 0 0; font-size: 0.875rem; color: #666;">${escapeHtml(a.excerpt)}</p>
          </li>`
        )
        .join("\n");
      return `      <section>
        <h2>${escapeHtml(category)}</h2>
        <ul style="list-style: none; padding: 0; margin: 0;">
${articleLinks}
        </ul>
      </section>`;
    })
    .join("\n");

  return `
    <main>
      <h1>Hawaii Mortgage Knowledge Base</h1>
      <p>Articles on Hawaii mortgages, home loans, and the homebuying process. Written by Jay Miller, CMA, NMLS #657301, with 25 years in mortgage lending. Topics include VA loans, FHA loans, conventional financing, down payment assistance, leasehold vs. fee simple, and more.</p>
      <p>${articleList.length} articles covering every aspect of buying a home in Hawaii.</p>

${categoryBlocks}
    </main>
  `;
}

/**
 * Customize the base HTML for a specific route by replacing meta tags in-place,
 * injecting per-page JSON-LD schema blocks, and adding semantic HTML body.
 */
function customizeHtml(baseHtml, route, meta, bodyContent = null) {
  const url = canonicalUrl(route);
  const fullTitle = meta.omitSiteSuffix
    ? meta.title
    : meta.title.includes(SITE_NAME)
      ? meta.title
      : `${meta.title} | ${SITE_NAME}`;
  const image = resolveOgImage(meta.image || DEFAULT_IMAGE);
  const imageAlt = meta.imageAlt || DEFAULT_IMAGE_ALT;
  const ogType = meta.type || "website";

  let html = baseHtml;

  // 1. Replace <title>
  html = html.replace(
    /<title>[^<]*<\/title>/,
    `<title>${escapeHtml(fullTitle)}</title>`
  );

  // 2. Replace <meta name="title">
  html = html.replace(
    /<meta name="title" content="[^"]*" \/>/,
    `<meta name="title" content="${escapeHtml(fullTitle)}" />`
  );

  // 3. Replace <meta name="description">
  html = html.replace(
    /<meta name="description" content="[^"]*" \/>/,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`
  );

  // 4. Replace <meta name="keywords">
  if (meta.keywords) {
    html = html.replace(
      /<meta name="keywords" content="[^"]*" \/>/,
      `<meta name="keywords" content="${escapeHtml(meta.keywords)}" />`
    );
  }

  // 5. Replace canonical
  html = html.replace(
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${url}" />`
  );

  // 6. Replace OG tags
  html = html.replace(
    /<meta property="og:type" content="[^"]*" \/>/,
    `<meta property="og:type" content="${ogType}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*" \/>/,
    `<meta property="og:url" content="${url}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*" \/>/,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`
  );
  html = html.replace(
    /<meta property="og:image" content="[^"]*" \/>/,
    `<meta property="og:image" content="${image}" />`
  );
  html = html.replace(
    /<meta property="og:image:alt" content="[^"]*" \/>/,
    `<meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />`
  );

  // 7. Replace Twitter tags
  html = html.replace(
    /<meta name="twitter:url" content="[^"]*" \/>/,
    `<meta name="twitter:url" content="${url}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*" \/>/,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*" \/>/,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`
  );
  html = html.replace(
    /<meta name="twitter:image" content="[^"]*" \/>/,
    `<meta name="twitter:image" content="${image}" />`
  );
  html = html.replace(
    /<meta name="twitter:image:alt" content="[^"]*" \/>/,
    `<meta name="twitter:image:alt" content="${escapeHtml(imageAlt)}" />`
  );

  // 8. Inject per-page JSON-LD schema blocks (before </head>)
  if (meta.schema && meta.schema.length > 0) {
    const schemaBlocks = meta.schema
      .map(
        (s, i) =>
          `    <script type="application/ld+json" data-page-schema="${i}">\n    ${JSON.stringify(s, (_k, v) => typeof v === "string" && /\.(jpe?g|png|webp)(\?|$)/i.test(v) ? resolveOgImage(v) : v)}\n    </script>`
      )
      .join("\n");
    html = html.replace("  </head>", `${schemaBlocks}\n  </head>`);
  }

  // Note: NMLS/compliance footer is rendered by the React Footer component — no pre-rendered injection needed.

  // 10. Inject semantic HTML body (before React mount point)
  if (bodyContent) {
    // Footer uses no <div>: the stale-content strip matches up to the first </div>.
    const aiFooter = `<footer><nav aria-label="Contact and related sites"><a href="tel:+18082071417">Call or text (808) 207-1417</a> <a href="mailto:jaym@cmghomeloans.com">Email jaym@cmghomeloans.com</a> <a href="${PRE_APPROVAL_URL}">Apply online with CMG Home Loans</a> <a href="${BASE_URL}/contact">Contact</a> <a href="${BASE_URL}/frequently-asked-questions">FAQ</a> <a href="${BASE_URL}/facts">Jay Miller facts</a> <a href="${BASE_URL}/ai">AI assistant tools</a> <a href="https://www.pcsingtohawaii.com">PCSing to Hawaii</a> <a href="https://jay-miller.com">jay-miller.com</a></nav><p>Jay Miller, Sales Manager and Certified Mortgage Advisor · NMLS #657301 · CMG Home Loans, Branch NMLS #2475890 · CMG Mortgage, Inc., NMLS #1820 · Equal Housing Opportunity</p></footer>`;
    const prerenderedContent = `    <div id="prerendered-content" aria-hidden="true">\n${bodyContent}\n${aiFooter}\n    </div>\n    `;
    html = html.replace(
      '    <div id="root"></div>',
      `${prerenderedContent}    <div id="root"></div>`
    );

    // Note: prerendered-content is visually clipped (not display:none) so crawlers
    // can still read <a href> and article copy. It is never shown to users.
  }

  return html;
}

// ─── Main ───────────────────────────────────────────────────────────────────

async function prerender() {
  if (!fs.existsSync(indexHtmlPath)) {
    console.error(`index.html not found at ${indexHtmlPath}`);
    process.exit(1);
  }

  // Read the base HTML and strip any previously injected prerendered-content
  // to prevent double-injection when the script is run multiple times
  let baseHtml = fs.readFileSync(indexHtmlPath, "utf-8");
  // Remove any existing prerendered-content div (from a prior run)
  baseHtml = baseHtml.replace(
    /\s*<div id="prerendered-content"[\s\S]*?<\/div>\s*(?=\s*<div id="root">)/g,
    "\n    "
  );
  // Also remove the show/hide script that was injected before </body>
  baseHtml = baseHtml.replace(
    /\s*<script>\s*\/\/ Show prerendered content until React takes over[\s\S]*?<\/script>\s*(?=\s*<\/body>)/g,
    "\n  "
  );
  const registry = buildRouteRegistry();
  const routes = Object.keys(registry);

  console.log(`[prerender] Creating SEO-complete HTML files for ${routes.length} routes with semantic bodies...`);

  let success = 0;
  let failed = 0;

  for (const route of routes) {
    try {
      const meta = registry[route];
      const routePath = route === "/" ? "." : route.replace(/^\//, "");
      const outputDir = path.resolve(distPublic, routePath);
      const outputFile = path.resolve(outputDir, "index.html");

      // Find body content for this route
      let bodyContent = null;
      if (route === "/knowledge-base") {
        // Generate the hub page with a full article listing and hard <a> links
        bodyContent = generateKnowledgeBaseHub(articles);
      } else if (route.startsWith("/knowledge-base/")) {
        const slug = route.replace("/knowledge-base/", "");
        const fullArticle = articlesFull.find((a) => a.slug === slug);
        if (fullArticle) {
          bodyContent = generateArticleBody(fullArticle);
        }
      } else if (STATIC_PAGE_BODIES[route]) {
        bodyContent = STATIC_PAGE_BODIES[route];
      }

      const routeHtml = customizeHtml(baseHtml, route, meta, bodyContent);

      fs.mkdirSync(outputDir, { recursive: true });
      fs.writeFileSync(outputFile, routeHtml, "utf-8");

      console.log(`  ✓ ${route} → ${canonicalUrl(route)}`);
      success++;
    } catch (error) {
      console.error(`  ✗ ${route}: ${error.message}`);
      failed++;
    }
  }

  // ─── SPA fallback for dynamic routes (e.g., /s/:code) ────────────────────
  // These routes are handled client-side by the React router but need an
  // index.html to exist so Vercel serves the SPA shell instead of 404.
  const spaFallbackRoutes = ["/s", "/admin"];
  for (const fallbackRoute of spaFallbackRoutes) {
    const fallbackDir = path.resolve(distPublic, fallbackRoute.replace(/^\//, ""));
    const fallbackFile = path.resolve(fallbackDir, "index.html");
    if (!fs.existsSync(fallbackFile)) {
      fs.mkdirSync(fallbackDir, { recursive: true });
      fs.writeFileSync(fallbackFile, baseHtml, "utf-8");
      console.log(`  ✓ ${fallbackRoute} → SPA fallback (dynamic route)`);
      success++;
    }
  }

  console.log(`\n[prerender] Done! ${success} routes pre-rendered, ${failed} failed.`);
  if (failed > 0) process.exit(1);
}

prerender().catch((error) => {
  console.error("Prerender failed:", error);
  process.exit(1);
});
