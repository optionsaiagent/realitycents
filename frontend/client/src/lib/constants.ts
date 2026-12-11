// RealityCents Site Constants
// Pacific Modernism Design — Deep navy authority, teal trust, warm sand approachability

export const AIO_NAME = "All In One Loan™";
export const AIO_TM_LINE = "All In One Loan™ is a trademark of CMG Financial.";
/** Hub byline, schema dateModified, and sitemap lastmod. Change only at merge. */
export const AIO_HUB_UPDATED = "2026-10-19";

export const SITE = {
  name: "RealityCents",
  tagline: "Hawaii Mortgage Education and Lending",
  description: "Mortgage education, tools, and lending services for Hawaii homebuyers and real estate professionals.",
  url: "https://realitycents.com",
} as const;

export const LENDER = {
  name: "Jay Miller",
  title: "Sales Manager and Certified Mortgage Advisor",
  nmls: "657301",
  company: "CMG Home Loans",
  branchNmls: "2475890",
  companyNmls: "1820",
  phone: "(808) 207-1417",
  phoneE164: "+18082071417",
  email: "jaym@cmghomeloans.com",
  website: "jay-miller.com",
  address: {
    street: "500 Ala Moana Blvd, Suite 5-325",
    city: "Honolulu",
    state: "HI",
    zip: "96813",
    full: "500 Ala Moana Blvd, Suite 5-325, Honolulu, HI 96813",
  },
  experience: "25",
} as const;

export const IMAGES = {
  heroHome: "/images/heroes/page-home.webp",
  heroAbout: "/images/heroes/page-about.webp",
  heroCalculator: "/images/heroes/page-calculator.webp",
  heroGuide: "/images/heroes/page-guide.webp",
  heroAgents: "/images/heroes/page-agents.webp",
  heroAdvisors: "/images/heroes/page-advisors.webp",
  heroZeroDown: "/images/heroes/page-zero-down-in-paradise.webp",
  headshot: "/images/jay-miller-headshot.webp",
  cmgLogo: "/images/cmg-home-loans-logo.png",
  logo: "/images/realitycents-logo.png",
} as const;

export const IMAGE_ALTS = {
  heroHome: "Honolulu and Diamond Head seen from the water along the Waikiki coastline",
  heroAbout: "Modest single-story Hawaii home with glowing windows at dusk, framed by palm trees",
  heroCalculator: "Hawaii home workspace with a desk, notebook, and a window view of tropical hills",
  heroGuide: "Hawaii beach at sunset seen from a beachfront home patio with palm trees and lounge chairs",
  heroAgents: "Bright Hawaii home office with a laptop and potted plants looking out onto palm trees",
  heroAdvisors: "Bright, uncluttered Hawaii home office with a white desk, black chair, and daylight through window blinds",
  heroMilitary: "Quiet sunlit residential street in Hawaii lined with plantation-style homes and palm trees",
  heroZeroDown: "Modest plantation-style Hawaii home with a lanai, palms, and Koʻolau mountains in late-afternoon light",
} as const;

/** 2026 FHFA single-family conforming limits used for reduced-entitlement VA math. */
export const HONOLULU_CONFORMING_LIMIT_2026 = 1_249_125;

/** HUD CY2026 FHA Forward Limits (CHUMS file hud.gov/pub/chums/cy2026-forward-limits.txt, Urban Honolulu HI003 1-unit $828,000), HUD ML 2025-23, effective case numbers on/after Jan 1 2026. HUD's CY2027 lookup (run 2026-12-10) keeps Honolulu at $828,000, so this value also holds for 2027. */
export const HONOLULU_FHA_LIMIT_2026 = 828_000;

export const HAWAII_COUNTY_CONFORMING_LIMITS_2026 = [
  { id: "honolulu", name: "Honolulu County (Oahu)", limit: 1_249_125 },
  { id: "maui", name: "Maui County", limit: 1_299_500 },
  { id: "kalawao", name: "Kalawao County", limit: 1_299_500 },
  { id: "kauai", name: "Kauai County", limit: 1_249_125 },
  { id: "hawaii", name: "Hawaii County (Big Island)", limit: 1_249_125 },
] as const;

/** 2027 FHFA single-family conforming limits (FHFA announcement of November 24, 2026), effective January 1, 2027. */
export const HONOLULU_CONFORMING_LIMIT_2027 = 1_283_100;

export const HAWAII_COUNTY_CONFORMING_LIMITS_2027 = [
  { id: "honolulu", name: "Honolulu County (Oahu)", limit: 1_283_100 },
  { id: "maui", name: "Maui County", limit: 1_299_500 },
  { id: "kalawao", name: "Kalawao County", limit: 1_299_500 },
  { id: "kauai", name: "Kauai County", limit: 1_283_100 },
  { id: "hawaii", name: "Hawaii County (Big Island)", limit: 1_283_100 },
] as const;

export type HawaiiCountyId = (typeof HAWAII_COUNTY_CONFORMING_LIMITS_2026)[number]["id"];
export type HawaiiCountyLimit = { readonly id: HawaiiCountyId; readonly name: string; readonly limit: number };

/** FHFA limits run by calendar year. The 2027 figures apply from midnight January 1, 2027, Hawaii time. */
const LIMITS_2027_START_MS = Date.parse("2027-01-01T00:00:00-10:00");

/** The limit year in force at `now`. Calculators call this at run time so they switch over on January 1 without a deploy. */
export function conformingLimitYear(now: Date = new Date()): 2026 | 2027 {
  return now.getTime() >= LIMITS_2027_START_MS ? 2027 : 2026;
}

export function currentHonoluluConformingLimit(now: Date = new Date()): number {
  return conformingLimitYear(now) === 2027 ? HONOLULU_CONFORMING_LIMIT_2027 : HONOLULU_CONFORMING_LIMIT_2026;
}

export function currentHawaiiCountyConformingLimits(now: Date = new Date()): readonly HawaiiCountyLimit[] {
  return conformingLimitYear(now) === 2027 ? HAWAII_COUNTY_CONFORMING_LIMITS_2027 : HAWAII_COUNTY_CONFORMING_LIMITS_2026;
}

/** For static copy that must read correctly on both sides of January 1, 2027. */
export const HONOLULU_LIMIT_BOTH_YEARS = "$1,283,100 from January 1, 2027 ($1,249,125 in 2026)";

export const PRE_APPROVAL_URL = "https://my.cmghomeloans.com/homehub/signup/jaym@cmghomeloans.com?from_mobile_share=true";

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Knowledge Base", href: "/knowledge-base" },
  { label: "The Book: Zero Down in Paradise", href: "/zero-down-in-paradise" },
  { label: "Agent Tools", href: "/agents" },
  { label: "Calculator", href: "/calculator" },
  { label: "Advanced Calculator", href: "/advanced-calculator" },
  { label: "Military Buying Power", href: "/military-calculator" },
  { label: "VA Remaining Eligibility", href: "/va-eligibility-calculator" },
  { label: "VA Condo Lookup", href: "/va-approved-condos-oahu" },
  { label: "Homebuying Guide", href: "/guide" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/frequently-asked-questions" },
] as const;
