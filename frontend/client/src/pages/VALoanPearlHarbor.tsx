/*
 * Pacific Modernism — VA Loan Pearl Harbor-Hickam — Dedicated Enhanced Page
 * Navy/Air Force, Joint Base Pearl Harbor-Hickam (JBPHH)
 * Standalone comprehensive page with JSON-LD schema, quarterly update flags,
 * and detailed content for all sections.
 */
import { Link } from "wouter";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import SEO from "@/components/SEO";
import ShareGuide from "@/components/ShareGuide";
import { LENDER, PRE_APPROVAL_URL } from "@/lib/constants";
import { getBAH, type PayGrade } from "@/lib/militaryPayData";
import ContactActions from "@/components/ContactActions";
import PCSCallout from "@/components/PCSCallout";
import {
  MapPin,
  Shield,
  Clock,
  DollarSign,
  Home,
  ExternalLink,
  CheckCircle2,
  Building2,
  Calculator,
  Users,
  Star,
  RefreshCw,
  Anchor,
} from "lucide-react";

// ─── Quarterly Update Badge ─────────────────────────────────────────────────
function QuarterlyBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 text-amber-700 dark:text-amber-300 rounded-full text-xs font-body font-medium">
      <RefreshCw className="w-3 h-3" />
      {label}
    </span>
  );
}

// ─── BAH Table Data — 2026 Honolulu County ──────────────────────────────────
const money0 = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const BAH_ROWS: { label: string; grade: PayGrade }[] = [
  { label: "E-4 & below", grade: "E-4" },
  { label: "E-5", grade: "E-5" },
  { label: "E-6", grade: "E-6" },
  { label: "E-7", grade: "E-7" },
  { label: "O-3", grade: "O-3" },
  { label: "O-4", grade: "O-4" },
  { label: "O-5", grade: "O-5" },
];
const BAH_TABLE = BAH_ROWS.map(({ label, grade }) => ({
  rank: label,
  dep: money0(getBAH(grade, true)),
  noDep: money0(getBAH(grade, false)),
}));

// ─── Payment Scenarios ──────────────────────────────────────────────────────
const PAYMENT_SCENARIOS = [
  { scenario: "E-5 w/ dependents", price: "$750,000", piti: "~$5,100", bahCovers: "~72%" },
  { scenario: "E-7 w/ dependents", price: "$850,000", piti: "~$5,800", bahCovers: "~71%" },
  { scenario: "O-3 w/ dependents", price: "$950,000", piti: "~$6,500", bahCovers: "~68%" },
  { scenario: "O-5 w/ dependents", price: "$1,100,000", piti: "~$7,500", bahCovers: "~66%" },
];

// ─── Neighborhoods ──────────────────────────────────────────────────────────
const NEIGHBORHOODS = [
  {
    name: "Ewa Beach",
    commute: "15–20 min",
    priceSFH: "$700K–$1M",
    priceTH: null,
    whyFamilies:
      "Newer construction, Ocean Pointe, Hoakalei. Beach access.",
    vaNote:
      "Mostly fee simple, newer builds pass VA appraisal easily. Strong resale to next wave of military buyers.",
  },
  {
    name: "Kapolei",
    commute: "20–25 min",
    priceSFH: "$750K–$1.05M",
    priceTH: null,
    whyFamilies:
      "Oahu's second city, newer developments, Ka Makana Ali'i mall, growing restaurant scene. Ho'opili and new phases actively seek VA approval.",
    vaNote:
      "Ho'opili and new phases actively pursue VA approval. Mostly fee simple, newer construction means clean appraisals.",
  },
  {
    name: "Pearl City",
    commute: "10–15 min",
    priceSFH: "$750K–$1M",
    priceTH: null,
    whyFamilies:
      "Established, close to base, larger lots, local community feel. Pearl City Shopping Center and Pearl Highlands nearby.",
    vaNote:
      "Mix of older and newer homes — MPR awareness on older stock. Budget for pre-inspection on 1960s–70s homes.",
  },
  {
    name: "Aiea",
    commute: "10–15 min",
    priceSFH: "$800K–$1.1M",
    priceTH: null,
    whyFamilies:
      "Close to Pearlridge, easy freeway access, slightly more urban feel. Mountain views from upper Aiea, quiet residential streets.",
    vaNote:
      "Some leasehold — confirm fee simple before making an offer. Upper Aiea homes can have steep driveways VA appraisers sometimes flag.",
  },
  {
    name: "Salt Lake / Aliamanu",
    commute: "5–10 min",
    priceSFH: "$600K–$850K (condos/townhomes)",
    priceTH: null,
    whyFamilies:
      "Military housing adjacent, very convenient to Hickam gate. Affordable condos great for single sailors or junior officers. Aloha Stadium redevelopment will transform this area.",
    vaNote:
      "Many condos — must verify VA project approval. Some buildings have deferred maintenance that can block VA. Single-family homes in Moanalua are clean for VA.",
  },
];

// ─── FAQ Data ───────────────────────────────────────────────────────────────
const FAQS = [
  {
    q: "I'm Navy and used my VA loan in Norfolk. Can I use it again in Hawaii?",
    a: "Yes, if you have remaining entitlement. Your entitlement in use is based on the original loan amount of any VA loan not yet restored (generally 25% of that original amount); your Certificate of Eligibility shows the exact figure. In Honolulu County, remaining entitlement is 25% of the county conforming limit ($1,283,100 from January 1, 2027, which makes the 25% figure $320,775; in 2026 it was $1,249,125 and $312,281) minus the entitlement in use, and your $0-down ceiling is about four times the remaining entitlement. Above that, the down payment is 25% of the difference only. With full entitlement there is no VA loan limit; how much you can borrow depends on income, credit, residual income, and lender approval.",
    hasLink: true,
  },
  {
    q: "Can I qualify on BAH alone?",
    a: "BAH counts as qualifying income when documented on your LES. Most lenders — including me — can gross it up 25% since it's tax-free, which meaningfully improves your DTI. Whether it's sufficient alone depends on your full debt picture. Call me and we'll run it in 10 minutes.",
    hasLink: false,
  },
  {
    q: "My spouse is also active duty. Can we combine VA loans?",
    a: "Yes — two eligible borrowers can use joint VA financing on the same property. This is common at JBPHH with dual-military couples. The math gets favorable fast — call me and we'll map it out.",
    hasLink: false,
  },
  {
    q: "Should I buy or rent if I'm only here 2–3 years?",
    a: "It depends on when in the market cycle you're buying and where you think Hawaii appreciation goes. But historically, Oahu values have supported short holds better than most markets. Oahu's rental market near JBPHH is extremely strong — many clients cover their full mortgage with rent when they PCS. I'll give you a straight opinion when we talk — not a sales pitch.",
    hasLink: false,
  },
];

// ─── JSON-LD Schema ─────────────────────────────────────────────────────────
const PAGE_SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://realitycents.com/#business",
    name: "Jay Miller — VA Loan Specialist, CMG Home Loans",
    description:
      "Army veteran, Sales Manager and Certified Mortgage Advisor, specializing in VA loans for Navy and Air Force families PCS'ing to Joint Base Pearl Harbor-Hickam. 25 years in mortgage lending.",
    url: "https://realitycents.com/va-loan-pearl-harbor-hickam",
    telephone: "(808) 207-1417",
    email: "jaym@cmghomeloans.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "500 Ala Moana Blvd, Suite 5-325",
      addressLocality: "Honolulu",
      addressRegion: "HI",
      postalCode: "96813",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 21.3069,
      longitude: -157.8583,
    },
    areaServed: {
      "@type": "Place",
      name: "Oahu, Hawaii",
    },
    priceRange: "$$",
    image: "https://realitycents.com/og-image.jpg",
    additionalType: "https://schema.org/MortgageLender",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://realitycents.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "VA Loan Pearl Harbor-Hickam",
        item: "https://realitycents.com/va-loan-pearl-harbor-hickam",
      },
    ],
  },
];

// ─── Page Component ─────────────────────────────────────────────────────────
export default function VALoanPearlHarbor() {
  const HERO_IMAGE =
    "/images/heroes/page-military-calculator.webp";

  return (
    <Layout>
      <SEO
        title="VA Loan Guide for Pearl Harbor-Hickam — Buy a Home on Oahu with $0 Down"
        description="PCS'ing to Joint Base Pearl Harbor-Hickam? Complete 2026 VA loan guide with BAH rates, payment scenarios by rank, nearby neighborhoods (Ewa Beach, Kapolei, Pearl City, Aiea, Salt Lake), VA condo rules, and $0-down purchase options for Navy and Air Force families on Oahu."
        url="https://realitycents.com/va-loan-pearl-harbor-hickam"
        keywords="VA loan Pearl Harbor, VA loan Hickam, buying a home near Pearl Harbor, Navy home loan Hawaii, Air Force home loan Oahu"
        type="website"
        schema={PAGE_SCHEMA}
      />

      <PageHero
        title="VA Loan Guide for Pearl Harbor-Hickam"
        subtitle="Buy a Home on Oahu with $0 Down"
        image={HERO_IMAGE}
      />

      {/* ─── Opening Section ─────────────────────────────────────────────── */}
      <section className="py-12 md:py-16">
        <div className="container max-w-4xl">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
            VA Loan Guide for Pearl Harbor-Hickam — Buy a Home on Oahu with $0 Down
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 leading-relaxed font-body">
            You just got orders to Joint Base Pearl Harbor-Hickam and you're weighing the Hawaii
            housing market. Whether you're Navy or Air Force, your VA benefit works the same way
            here — and with Oahu's appreciation history, buying often beats renting if you're
            staying 2+ years. Here's your complete guide.{" "}
            <Link href="/zero-down-in-paradise" className="text-teal font-semibold hover:underline">
              Read the full playbook — <em>Zero Down in Paradise</em>
            </Link>
            .
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-teal/10 text-teal rounded-full text-sm font-body font-medium">
              <Anchor className="w-4 h-4" /> U.S. Navy
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gold/10 text-gold rounded-full text-sm font-body font-medium">
              <Shield className="w-4 h-4" /> U.S. Air Force
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-navy/10 text-navy rounded-full text-sm font-body font-medium dark:bg-white/10 dark:text-sand">
              <DollarSign className="w-4 h-4" /> $0 Down VA Loan
            </span>
          </div>
        </div>
      </section>

      {/* ─── BAH Table Section ───────────────────────────────────────────── */}
      <section className="py-12 md:py-16 bg-muted/30">
        <div className="container max-w-4xl">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">
              The Quick Numbers — What Your BAH Buys Near JBPHH
            </h2>
            <QuarterlyBadge label="Updated Q1 2026" />
          </div>
          <p className="text-foreground/70 font-body mb-6">
            All Oahu installations use the same Honolulu County BAH rate. Here's what that looks
            like by rank in 2026.
          </p>

          <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="px-4 py-3 text-left font-body font-semibold">Rank</th>
                  <th className="px-4 py-3 text-right font-body font-semibold">
                    With Dependents
                  </th>
                  <th className="px-4 py-3 text-right font-body font-semibold">
                    Without Dependents
                  </th>
                </tr>
              </thead>
              <tbody>
                {BAH_TABLE.map((row, i) => (
                  <tr
                    key={row.rank}
                    className={i % 2 === 0 ? "bg-card" : "bg-muted/30"}
                  >
                    <td className="px-4 py-3 font-body font-semibold text-foreground">
                      {row.rank}
                    </td>
                    <td className="px-4 py-3 text-right font-body text-foreground">
                      {row.dep}
                    </td>
                    <td className="px-4 py-3 text-right font-body text-foreground/70">
                      {row.noDep}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-sm text-foreground/60 font-body">
            Source:{" "}
            <a
              href="https://www.defensetravel.dod.mil/site/bahCalc.cfm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal hover:underline"
            >
              DoD BAH Calculator
            </a>
            , Honolulu County 2026. Always verify at militaryonesource.mil.
          </p>

          <div className="mt-6 p-4 bg-gold/10 border border-gold/30 rounded-lg">
            <p className="text-sm font-body text-foreground/80">
              <strong className="text-gold">Key insight:</strong> BAH is tax-free. Many VA
              lenders gross it up by up to 25% for qualifying purposes (lender policy), meaning your effective
              qualifying income is higher than the dollar amount shown. Ask me how this affects
              your purchase power.
            </p>
          </div>
        </div>
      </section>

      {/* ─── Payment Scenarios Section ───────────────────────────────────── */}
      <section className="py-12 md:py-16">
        <div className="container max-w-4xl">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">
              What Does BAH Actually Buy Near Pearl Harbor-Hickam Right Now?
            </h2>
            <QuarterlyBadge label="Rate-dependent · Q1 2026" />
          </div>
          <p className="text-foreground/70 font-body mb-2">
            With full entitlement, there is no VA loan limit for a $0-down purchase; how much you can borrow depends on your income, debts, residual income, and lender approval. Honolulu County's single-family
            conforming limit of <strong className="text-foreground">$1,283,100</strong> from January 1, 2027 ($1,249,125 in 2026) applies
            only with reduced entitlement. Here's how BAH maps to realistic scenarios by rank.
          </p>
          <div className="flex items-center gap-2 mb-6">
            <QuarterlyBadge label="Loan limit updates Jan 2026" />
          </div>

          <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="px-4 py-3 text-left font-body font-semibold">Scenario</th>
                  <th className="px-4 py-3 text-right font-body font-semibold">
                    Purchase Price
                  </th>
                  <th className="px-4 py-3 text-right font-body font-semibold">
                    Est. Monthly PITI
                  </th>
                  <th className="px-4 py-3 text-right font-body font-semibold">
                    BAH Covers...
                  </th>
                </tr>
              </thead>
              <tbody>
                {PAYMENT_SCENARIOS.map((row, i) => (
                  <tr
                    key={row.scenario}
                    className={i % 2 === 0 ? "bg-card" : "bg-muted/30"}
                  >
                    <td className="px-4 py-3 font-body font-semibold text-foreground">
                      {row.scenario}
                    </td>
                    <td className="px-4 py-3 text-right font-body font-semibold text-teal">
                      {row.price}
                    </td>
                    <td className="px-4 py-3 text-right font-body text-foreground">
                      {row.piti}
                    </td>
                    <td className="px-4 py-3 text-right font-body text-foreground/70">
                      {row.bahCovers}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-sm text-foreground/60 font-body">
            Estimates assume 6.75% rate, VA funding fee financed, Honolulu County property tax
            0.35%, $200/mo insurance. Not a rate quote.
          </p>

          <div className="mt-6 p-5 bg-teal/5 border border-teal/20 rounded-lg">
            <p className="text-sm font-body text-foreground/80 leading-relaxed">
              The gap between BAH and PITI is real — but context matters. Honolulu's owner-occupant property tax rate of about 0.35% is among the lowest in the nation. On a $900,000 home, that's roughly
              $263/month in property tax — compare that to $845/month in San Diego on the same
              home. COLA also supplements your take-home in ways that make the math more workable
              than it first appears.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/military-calculator"
              className="inline-flex items-center gap-2 bg-teal hover:bg-teal-dark text-white px-5 py-2.5 rounded-lg text-sm font-body font-semibold transition-all hover:shadow-lg"
            >
              <Calculator className="w-4 h-4" />
              Run Your Numbers →
            </Link>
            <a
              href={PRE_APPROVAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-navy px-5 py-2.5 rounded-lg text-sm font-body font-semibold transition-all hover:shadow-lg"
            >
              Get Pre-Approved
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ─── Neighborhoods Section ───────────────────────────────────────── */}
      <section className="py-12 md:py-16 bg-muted/30">
        <div className="container max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4">
            Neighborhoods Near Pearl Harbor-Hickam: Commute, Housing, and Price
          </h2>
          <p className="text-foreground/70 font-body mb-8">
            Pearl Harbor-Hickam families have the widest neighborhood spread on the island. The
            trade-off is always commute vs. home size vs. school district. Here's how the closest
            neighborhoods stack up.
          </p>

          <div className="space-y-6">
            {NEIGHBORHOODS.map((hood) => (
              <div
                key={hood.name}
                className="bg-card border border-border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                  <h3 className="text-lg font-display font-bold text-foreground">
                    {hood.name}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-sm text-foreground/60 font-body">
                    <Clock className="w-4 h-4 text-teal" />
                    {hood.commute}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-teal/10 text-teal rounded-md text-xs font-body font-medium">
                    <Home className="w-3 h-3" />
                    {hood.priceSFH}
                  </span>
                  {hood.priceTH && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-navy/10 text-navy dark:bg-white/10 dark:text-sand rounded-md text-xs font-body font-medium">
                      <Building2 className="w-3 h-3" />
                      TH: {hood.priceTH}
                    </span>
                  )}
                </div>
                <p className="text-sm text-foreground/70 font-body mb-2">
                  <strong>Why families choose it:</strong> {hood.whyFamilies}
                </p>
                <p className="text-sm text-foreground/60 font-body">
                  <strong className="text-teal">VA consideration:</strong> {hood.vaNote}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-sm text-foreground/70 font-body">
            For school assignments, use the <a href="https://www.hawaiipublicschools.org" className="text-teal hover:underline" target="_blank" rel="noopener noreferrer">Hawaii State Department of Education school finder</a>.
          </p>

          <div className="mt-8 p-4 bg-navy/5 border border-navy/10 rounded-lg dark:bg-white/5 dark:border-white/10">
            <p className="text-sm font-body text-foreground/70 italic">
              One note: Pearl Harbor-Hickam families have the widest neighborhood spread on
              the island. If your spouse works in town, Aiea/Salt Lake wins. If you want space and
              new construction, Ewa Beach or Kapolei. The trade-off is always commute vs. home
              size vs. school district.
            </p>
          </div>
        </div>
      </section>

      {/* ─── VA Condo Section ────────────────────────────────────────────── */}
      <section className="py-12 md:py-16">
        <div className="container max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4">
            VA Condo Loans Near Pearl Harbor-Hickam — What You Need to Know
          </h2>
          <p className="text-foreground/70 font-body mb-4">
            Condos are common in the Salt Lake, Aiea, and Pearl City areas near JBPHH, but VA
            financing requires the entire condo project to be VA-approved — not just the
            individual unit. This is a step many buyers skip and then lose deals over.
          </p>

          <div className="flex flex-wrap gap-3 mb-6">
            <Link
              href="/va-approved-condos-oahu"
              className="inline-flex items-center gap-2 bg-teal hover:bg-teal-dark text-white px-5 py-2.5 rounded-lg text-sm font-body font-semibold transition-all hover:shadow-lg"
            >
              <Building2 className="w-4 h-4" />
              Search VA-Approved Condos on Oahu →
            </Link>
          </div>

          <div className="p-4 bg-gold/10 border border-gold/30 rounded-lg">
            <p className="text-sm font-body text-foreground/80">
              <strong className="text-gold">Before you fall in love with a condo:</strong> Send
              me the address. I'll check VA approval status before you write an offer.
            </p>
          </div>
        </div>
      </section>

      {/* ─── FAQ Section ─────────────────────────────────────────────────── */}
      <section className="py-12 md:py-16 bg-muted/30">
        <div className="container max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-8">
            Using Your VA Loan at Pearl Harbor-Hickam — Common Questions
          </h2>

          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <div
                key={i}
                className="bg-card border border-border rounded-xl p-6 shadow-sm"
              >
                <h3 className="text-base font-display font-bold text-foreground mb-2">
                  {faq.q}
                </h3>
                <p className="text-sm text-foreground/70 font-body leading-relaxed">
                  {faq.a}
                  {faq.hasLink && (
                    <>
                      {" "}
                      <Link
                        href="/knowledge-base/va-second-tier-entitlement-hawaii"
                        className="text-teal hover:underline font-medium"
                      >
                        Learn more about using multiple VA loans →
                      </Link>
                    </>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Why Work With a Local VA Lender ─────────────────────────────── */}
      <section className="py-12 md:py-16">
        <div className="container max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4">
            Why Work With a Local VA Lender at Pearl Harbor-Hickam?
          </h2>
          <div className="prose prose-lg max-w-none font-body text-foreground/80">
            <p className="leading-relaxed">
              I'm Jay Miller, NMLS #657301, with CMG Home Loans in Honolulu. I'm an Army veteran
              — my wife Michelle and I both served, and we chose to plant roots here after our
              time in uniform. I have 25 years in mortgage lending. I work with Navy
              and Air Force families from JBPHH every week — I know what the VA appraiser will
              flag on a Salt Lake condo and what passes clean in Ewa Beach.
            </p>
            <p className="leading-relaxed mt-4">
              When you're PCS'ing to Hawaii from the mainland, you don't need a call center. You
              need someone who knows the difference between the Pearl Harbor gate commute and the
              Hickam gate commute — and can tell you why the Kapolei house is worth the drive or
              isn't.
            </p>
          </div>
        </div>
      </section>

      {/* ─── Cross-links / Other Bases ───────────────────────────────────── */}
      <section className="py-12 md:py-16 bg-muted/30">
        <div className="container max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-6">
            More VA Loan Resources
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Link
              href="/zero-down-in-paradise"
              className="group p-4 bg-card border border-border rounded-xl hover:border-teal/40 hover:shadow-md transition-all"
            >
              <h3 className="text-sm font-display font-bold text-foreground group-hover:text-teal transition-colors">
                Read the full playbook — Zero Down in Paradise
              </h3>
              <p className="text-xs text-foreground/60 font-body mt-1">
                Jay Miller’s Hawaii VA loan playbook for military homebuyers.
              </p>
            </Link>
            <Link
              href="/knowledge-base/va-loans-hawaii-military"
              className="group p-4 bg-card border border-border rounded-xl hover:border-teal/40 hover:shadow-md transition-all"
            >
              <h3 className="text-sm font-display font-bold text-foreground group-hover:text-teal transition-colors">
                How to Buy a House in Hawaii With a VA Loan and $0 Down
              </h3>
              <p className="text-xs text-foreground/60 font-body mt-1">
                The step-by-step process, the Hawaii costs to budget, and the rules, from COE to closing.
              </p>
            </Link>
            <Link
              href="/knowledge-base/va-loan-house-hacking-hawaii"
              className="group p-4 bg-card border border-border rounded-xl hover:border-teal/40 hover:shadow-md transition-all"
            >
              <h3 className="text-sm font-display font-bold text-foreground group-hover:text-teal transition-colors">
                VA House Hacking in Hawaii
              </h3>
              <p className="text-xs text-foreground/60 font-body mt-1">
                Buy a multi-unit property with $0 down and let tenants cover your mortgage.
              </p>
            </Link>
            <Link
              href="/knowledge-base/va-funding-fee-hawaii"
              className="group p-4 bg-card border border-border rounded-xl hover:border-teal/40 hover:shadow-md transition-all"
            >
              <h3 className="text-sm font-display font-bold text-foreground group-hover:text-teal transition-colors">
                VA Funding Fee Explained
              </h3>
              <p className="text-xs text-foreground/60 font-body mt-1">
                What it costs, who's exempt, and whether to finance or pay upfront.
              </p>
            </Link>
            <Link
              href="/knowledge-base/va-second-tier-entitlement-hawaii"
              className="group p-4 bg-card border border-border rounded-xl hover:border-teal/40 hover:shadow-md transition-all"
            >
              <h3 className="text-sm font-display font-bold text-foreground group-hover:text-teal transition-colors">
                Using Multiple VA Loans
              </h3>
              <p className="text-xs text-foreground/60 font-body mt-1">
                Second-tier entitlement, bonus entitlement, and how to use your VA loan more
                than once.
              </p>
            </Link>
          </div>

          {/* Other bases */}
          <div className="mt-8">
            <h3 className="text-lg font-display font-bold text-foreground mb-4">
              Other Oahu Installations
            </h3>
            <div className="flex flex-wrap gap-2">
              {[
                { name: "Schofield Barracks", href: "/va-loan-schofield-barracks" },
                { name: "Kaneohe MCBH", href: "/va-loan-kaneohe-mcbh" },
                { name: "Fort Shafter", href: "/va-loan-fort-shafter" },
                { name: "Tripler AMC", href: "/va-loan-tripler" },
              ].map((base) => (
                <Link
                  key={base.href}
                  href={base.href}
                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-muted border border-border rounded-lg text-sm font-body font-medium text-foreground/70 hover:text-teal hover:border-teal/40 transition-all"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  {base.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PCSCallout baseSlug="va-loan-pearl-harbor-hickam" />

      {/* ─── Share This Guide ────────────────────────────────────────────── */}
      <section className="py-8">
        <div className="container max-w-4xl">
          <ShareGuide
            installationName="Pearl Harbor-Hickam"
            url="https://realitycents.com/va-loan-pearl-harbor-hickam"
          />
        </div>
      </section>

      {/* CTA Section */}
      <ContactActions
        variant="full"
        headline="Ready to Run the Numbers?"
        subtext="Send me your orders, your rank, and whether you have dependents. I'll put together a real pre-approval scenario — usually same day — so you know exactly what you're working with before you start touring homes."
        preApprovalLabel="Get Pre-Approved"
        showNmls
      />

      {/* ─── External Resources Footer ───────────────────────────────────── */}
      <section className="py-8 border-t border-border">
        <div className="container max-w-4xl">
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-body">
            <a
              href="https://www.defensetravel.dod.mil/site/bahCalc.cfm"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-foreground/60 hover:text-teal transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              DoD BAH Calculator
            </a>
            <span className="text-foreground/30">|</span>
            <a
              href="https://www.va.gov/housing-assistance/home-loans/how-to-apply/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-foreground/60 hover:text-teal transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              VA.gov Certificate of Eligibility
            </a>
            <span className="text-foreground/30">|</span>
            <a
              href="https://lgy.va.gov/lgyhub/condo-report"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-foreground/60 hover:text-teal transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              VA Condo Lookup (Official)
            </a>
          </div>
          <p className="text-center text-xs text-foreground/40 font-body mt-4">
            Last updated September 14, 2026. BAH table, payment scenarios, and the 2026 loan limit are
            reviewed quarterly; the next FHFA limit update is expected January 2027.
          </p>
        </div>
      </section>
    </Layout>
  );
}
