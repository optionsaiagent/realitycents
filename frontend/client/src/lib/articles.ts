// Knowledge Base Articles Data
// 15 substantive articles covering Hawaii mortgage topics
//
// Honolulu FHA and BAH dollar figures inside these template literals are hardcoded.
// scripts/extract-article-content.mjs copies template text verbatim, so ${} interpolation
// would be published as source text. Keep FHA in sync with HONOLULU_FHA_LIMIT_2026
// (lib/constants.ts, $828,000). Other HUD CY2026 1-unit limits: Maui and Kalawao
// $1,299,500, Kauai $1,110,900, Hawaii County $586,500. National floor $541,287.
// HUD CY2027 (lookup run 2026-12-10): Honolulu $828,000 and Maui/Kalawao $1,299,500 unchanged,
// Kauai $1,121,250, Hawaii County $638,250, national floor $556,010, ceiling $1,283,100.
// Keep BAH in sync with militaryPayData.getBAH. E-1..E-3 match E-4, so "E-4 and below" is accurate.

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  lastUpdated?: string;
  featured?: boolean;
  /** Set to true to hide from all public surfaces (KB listing, homepage, sitemap, llms-full.txt) */
  draft?: boolean;
  image: string;
  content: string;
}

export const CATEGORIES = [
  "All",
  "First-Time Buyers",
  "Loan Types",
  "Investment",
  "Credit & Finance",
  "Hawaii Specific",
  "Process & Tips",
  "VA Loans",
  "Market Insights",
] as const;

const allArticles: Article[] = [
  {
    slug: "va-second-tier-entitlement-hawaii",
    title: "Keep Your Current Home, Buy the Next One: VA Second-Tier Entitlement and Fannie Mae's New Departing-Residence Rule for Hawaii Move-Up Buyers",
    excerpt: "You do not have to sell your low-rate Hawaii home to buy the next one. Two paths let you keep it as a rental and still qualify: VA second-tier entitlement (two VA loans at once, $0 down up to your remaining-entitlement ceiling) and Fannie Mae's September 2026 departing-residence rule (75% of market rent offsets the old payment, no lease required). The math for both, side by side.",
    category: "VA Loans",
    readTime: "11 min read",
    date: "2026-08-10",
    featured: true,
    lastUpdated: "2026-10-07",
    image: "/images/heroes/va-second-tier-entitlement-hawaii.webp",
    content: `*By Jay Miller — NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise](/zero-down-in-paradise) · Updated October 7, 2026*

# Keep Your Current Home, Buy the Next One: Two Ways Hawaii Move-Up Buyers Do It

**You do not have to sell your current Hawaii home to buy the next one. There are two financing paths that let you keep it as a rental and still qualify: VA second-tier entitlement, which lets an eligible veteran hold two VA loans at once and buy the next home with little or no money down, and Fannie Mae's rewritten departing-residence rule (effective September 2, 2026), which lets a conventional buyer count 75% of documented market rent against the old payment with no signed lease required.** Which path fits depends on three things: whether you have VA entitlement, how much of it is still available, and whether 75% of your home's market rent covers its full payment. Here is the math for both, side by side.

## Why selling the low-rate home is usually the expensive move

If you bought or refinanced on Oahu between 2019 and 2022, you are likely holding a mortgage in the high 2s or low 3s with a payment that today's rents comfortably exceed. Selling that home to buy the next one means giving up an asset with a historically low carrying cost, paying a commission and closing costs, and re-entering the market at today's rates on the whole purchase. Keeping it means your first home becomes a rental that someone else pays down while you move into the next one.

The reason most people sell anyway is qualifying: carrying two full payments rarely fits a debt-to-income ratio. Both paths below exist to solve exactly that problem — one through the VA guaranty, one through how the rent on the departing home is counted.

---

## Path 1: VA second-tier entitlement (keep the VA-financed home, buy again with $0 down)

### How entitlement actually works

Your VA entitlement is the amount the VA guarantees to the lender. With **full entitlement** — no VA loan currently open — there is no VA loan limit: you can buy at any price a lender approves with no down payment. The moment a VA loan is open, you have **reduced entitlement**, and the county conforming limit comes back into play. The VA guarantees 25% of that limit; what you have left after your first loan is your **remaining entitlement**, and four times that figure is your $0-down ceiling on the next home.

| County | 2026 conforming limit | 2027 conforming limit | VA maximum guaranty (25%), 2026 / 2027 |
|---|---|---|---|
| Honolulu (Oahu) | $1,249,125 | $1,283,100 | $312,281 / $320,775 |
| Kauai | $1,249,125 | $1,283,100 | $312,281 / $320,775 |
| Hawaii (Big Island) | $1,249,125 | $1,283,100 | $312,281 / $320,775 |
| Maui and Kalawao | $1,299,500 | $1,299,500 | $324,875 / $324,875 |

*FHFA limits; the 2027 figures take effect January 1, 2027. The [VA Remaining Eligibility Calculator](/va-eligibility-calculator) runs this math for each county.*

### A Hawaii example

In 2021 an active-duty family bought an Ewa Beach townhome for $450,000 with a VA loan at 2.75%. In 2026 they are reassigned from Tripler to Schofield Barracks and want a $950,000 single-family home in Mililani — while keeping Ewa Beach as a rental.

1. **Entitlement used on home #1:** 25% × $450,000 = **$112,500**
2. **Remaining entitlement:** $312,281 − $112,500 = **$199,781**
3. **$0-down ceiling on home #2:** $199,781 × 4 = **$799,124**

Because the Mililani home costs more than the ceiling, they put down 25% of the *difference only*: ($950,000 − $799,124) × 25% = **$37,719** — about 4% of the price, with no PMI, while keeping the 2.75% rental.

**Worth knowing:** nudging that down payment to 5% ($47,500, about $9,800 more) drops the subsequent-use VA funding fee from 3.3% to 1.5% — on a $902,500 loan, more than $16,000 saved. Full tiers are on [the VA funding fee page](/knowledge-base/va-funding-fee-hawaii).

### The VA rules that apply

- **Occupancy.** You must intend to occupy the *new* home as your primary residence, generally within 60 days. The home you leave becomes the rental; second-tier entitlement cannot buy a pure investment property or a vacation home.
- **The move has to make sense.** A new duty station, a longer commute, a family that outgrew a two-bedroom condo — lenders expect a reason. Buying a near-identical home down the street is a hard sell.
- **Rental income on the departing home.** VA loans follow VA's own rules, not Fannie Mae's. Lenders typically document the rent with a signed lease, count 75% of it against the departing payment, and may look for landlord experience or reserves. Fannie Mae's new no-lease rule, below, does **not** apply here.
- **Funding fee on subsequent use.** 3.3% with less than 5% down, 1.5% with 5%–9.99%, 1.25% with 10% or more; waived entirely for veterans receiving VA disability compensation.

A caution from experience: mainland lenders regularly miscalculate Hawaii's high-cost county limits when they work out remaining entitlement. Have the math run by someone who closes VA loans on Oahu.

---

## Path 2: Fannie Mae's new departing-residence rule (conventional, effective September 2, 2026)

### The old problem

Under the previous guideline, counting rent on the home you were leaving required a tenant with a signed lease before you closed on the new home — usually with a deposit or first month's rent in hand. Most people cannot hand over keys before they move out, and cannot move out before they close. So move-up buyers qualified carrying both full payments, sold first, or gave up.

### What changed (Selling Guide B3-3.8-05)

1. **No lease. Period.** Lease agreements are not permitted for a departing residence. The lender documents *market rent* instead: an appraisal with a market-rent addendum, a Single-Family Comparable Rent Schedule (Form 1007), or market tools such as the MLS, Zillow, or Redfin with at least three comparable rentals, from the same neighborhood or building when possible.
2. **Rent is haircut to 75%**, then your full departing payment — principal, interest, taxes, insurance, and AOAO/HOA dues (PITIA) — is subtracted.
3. **The result can only offset.** If 75% of rent covers the PITIA, that payment leaves your debt ratio. Any surplus does **not** count as extra income; any shortfall is added to your debts.
4. **Reserves for first-time landlords.** With less than 12 months of property-management experience, you need six months of the departing home's PITIA in verified reserves, on top of other requirements.
5. **Timing.** Optional for lenders now; mandatory for applications dated November 1, 2026 or later.

### A Hawaii example

*Illustrative only; your numbers will differ.* A Mililani townhome:

| Item | Amount |
|---|---|
| Market rent (three MLS/Zillow comps) | $3,400 |
| × 75% | $2,550 |
| PITIA (P&I $1,600 + taxes $250 + insurance $100 + AOAO $350) | $2,300 |
| Result | **+$250 — payment fully offset** |

Reserves if you have never been a landlord: 6 × $2,300 = **$13,800**, in addition to down payment and closing costs. Change one number — comps supporting only $2,800 — and 75% is $2,100, a **$200 shortfall** added to your debts. Still far better than carrying $2,300, but the comps drive everything. Two Hawaii-specific cautions: AOAO dues count in PITIA and tighten the math on condos, and six months of Honolulu PITIA is real money.

---

## Which path — and can you combine them?

| | VA second-tier | Fannie Mae departing residence |
|---|---|---|
| Who can use it | VA-eligible buyers with remaining entitlement | Any conventional borrower |
| Down payment on the next home | $0 up to the entitlement ceiling; 25% of the amount above it | Typically 5%–20% |
| Mortgage insurance | None; one-time funding fee (3.3% subsequent use, waived for disabled veterans) | PMI with less than 20% down |
| How the old home's rent is counted | Signed lease, 75%, per VA and lender rules | Market-rent comps, 75%, no lease allowed |
| Reserves | Lender-specific | Six months of departing PITIA if under 12 months of landlord experience |
| Best fit | Military families keeping a VA-financed first home and buying the next primary with minimal cash | Civilian owners, or VA-eligible owners whose first home was financed conventionally or whose remaining entitlement is small |

They are not mutually exclusive. A VA-eligible owner whose first home carries a *conventional* loan has full entitlement and can buy the next home VA with $0 down at any price. An owner whose remaining entitlement caps the $0-down figure well below the target price may find a 5%-down conventional loan under the new rule cheaper overall than a large partial VA down payment plus a 3.3% fee. Run both.

## An alternative for the new home: the All In One Loan™

Some buyers keeping a rental choose a different structure for the *next* home: a first-lien HELOC — CMG's All In One Loan™. It replaces the 30-year fixed with a line of credit that doubles as your checking account; deposits lower the daily balance that interest is charged on, and principal you pay down stays available to draw for the full 30-year term. The rate is variable, tied to the 30-day average SOFR index plus a fixed margin, so it moves in both directions. For a household with steady surplus it can reduce total interest compared with an amortizing loan; in year one, interest typically runs close to a comparable fixed loan before the balance effect compounds, and it can cost more if rates rise or the surplus shrinks. Using it on the new home also preserves remaining VA entitlement for a later purchase. The only fair test is a side-by-side simulation on your numbers: [see how it works](/first-lien-heloc-hawaii).

## What I'd do in your shoes

- **Pull your COE first** if you have ever had a VA loan. It shows exactly how much entitlement is open and settles Path 1 in minutes.
- **Run the rent comps before you shop.** Three current rentals in your neighborhood or building. If 75% covers your PITIA, both paths open up; if not, you know the shortfall before you fall in love with a listing.
- **Know your PITIA to the dollar** — mortgage statement, tax bill, insurance declarations, AOAO statement. Do not estimate.
- **Count reserves without rounding up.** First-time landlord on the conventional path means six months of PITIA; VA lenders have their own view.
- **Be a landlord for real.** Both paths assume the first home actually rents. If it does not, you are carrying two payments.
- **Ask your lender which rule set it is on.** Until November 1 some conventional lenders are still on the old lease requirement.

## Frequently asked questions

**Can I have two VA loans at the same time?** Yes. With remaining entitlement you can keep a VA-financed home as a rental and buy a new primary residence with a second VA loan. Your $0-down ceiling is four times your remaining entitlement, based on the county's conforming limit.

**Do I need a signed lease on my current home to qualify for the new one?** On a VA or FHA loan, usually yes. On a Fannie Mae conventional loan as of September 2, 2026, a lease is not allowed — the lender uses market-rent comps and counts 75%.

**Did VA change its departing-residence rule in 2026?** No. The September 2 change was Fannie Mae's. VA's rental-income treatment did not change with that announcement.

**What if 75% of the rent does not cover my current payment?** The shortfall is added to your monthly debts. That is still far better than carrying the whole payment, but it reduces what you qualify for on the next home.

**Does the funding fee go up on a second VA loan?** Yes — 3.3% with less than 5% down on subsequent use, 1.5% with 5%–9.99%, 1.25% with 10% or more. Disabled veterans are exempt.

**Can I buy the next home above my $0-down ceiling?** Yes. You put 25% down on the amount above the ceiling only, which is usually far less cash than people expect.

*Related: [VA loans in Hawaii — the complete guide](/knowledge-base/va-loans-hawaii-military) · [VA loan limits in Hawaii for 2026](/knowledge-base/va-loan-limits-hawaii-2026) · [VA house hacking in Hawaii](/knowledge-base/va-loan-house-hacking-hawaii) · [Fannie Mae's 2026 condo rules](/knowledge-base/fannie-mae-condo-guidelines-2026-hawaii) · [Advanced Mortgage Calculator](/advanced-calculator)*

Want the math run on your home? [Get pre-approved with Jay Miller](https://www.jay-miller.com) — the COE, the comps, and the PITIA together take about 15 minutes.

---
*Sources: VA Pamphlet 26-7 (entitlement and guaranty); FHFA 2026 conforming loan limits; Fannie Mae Selling Guide Announcement SEL-2026-08 (September 2, 2026) and B3-3.8-05, Rental Income from Non-Subject Property: Departing Residence; B3-6-06, Qualifying Impact of Other Real Estate Owned. Examples are illustrative, not quotes.*

*Jay Miller · NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise: The Hawaii VA Loan Playbook for Military Homebuyers](/zero-down-in-paradise) (ISBN 979-8-9963553-0-3, [Amazon](https://www.amazon.com/dp/B0H7P83W15)). [About Jay](/about) · [NMLS Consumer Access](https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/657301).*

*Equal Housing Lender. Educational content only — not a commitment to lend and not an offer of credit; approvals are not guaranteed. A $0-down VA purchase requires VA eligibility, sufficient entitlement, and lender approval. Program rules, fees, and limits change; verify current figures with VA.gov, FHFA, and Fannie Mae. All In One Loan™ is a trademark of CMG Financial.*

*Last Updated: October 7, 2026*`,
  },
  {
    slug: "zero-down-home-buying-hawaii",
    title: "Can I buy a house in Hawaii with zero down?",
    excerpt: "Sometimes. Eligible veterans can buy in Hawaii with $0 down on a VA loan, and other buyers can sometimes cover most of their cash to close. Jay Miller, NMLS #657301, CMG Home Loans.",
    category: "First-Time Buyers",
    readTime: "9 min",
    date: "2026-07-04",
    featured: true,
    lastUpdated: "2026-11-26",
    image: "/images/heroes/zero-down-home-buying-hawaii.webp",
    content: `# Can I buy a house in Hawaii with zero down?

**Sometimes. Eligible veterans and service members with enough VA entitlement can buy in Hawaii with $0 down, subject to income, credit, and lender approval, and other buyers can sometimes cover most or all of their cash to close with gift funds, seller concessions, or assistance programs. Jay Miller, Sales Manager and Certified Mortgage Advisor at CMG Home Loans in Honolulu (NMLS #657301), explains each path and its trade-offs below.**

Every week, someone sits across from me and says some version of the same thing: "I know I can't buy yet — I don't have the down payment saved."

And every week, I get to show them a path they didn't know existed.

Not because there's some secret loophole or too-good-to-be-true scheme. But because the mortgage industry offers several legitimate, well-established paths to homeownership that don't require you to drain your savings account. Some require no down payment at all. Others combine low down payments with gift funds, assistance programs, and seller credits to get the total cash-to-close to zero or close to it.

These aren't theoretical. We close these deals in Hawaii every month. Here's how each path works, who qualifies, and what the real trade-offs are.

---

## Do I need $100,000 down to buy a home in Hawaii?

No. Twenty percent down is what you need to avoid PMI on a conventional loan, not a requirement to buy. If you qualify, a VA loan can be 0% down, USDA can be 0% down in eligible rural areas, and FHA can be 3.5% down, and gift funds or seller concessions can cover part of the cash a non-VA buyer would otherwise bring.

When the median Oahu condo is around $500,000 and the median single-family home pushes $1.1 million, the mental math is brutal. Twenty percent of $500,000 is $100,000. Twenty percent of $1.1 million is $220,000.

But 20% down hasn't been a requirement for decades. It's what you need to avoid PMI on a conventional loan — that's it. The actual minimum down payments are:

- **VA Loan: 0%** (zero down payment)
- **USDA Loan: 0%** (limited to eligible rural areas — parts of the Big Island, Maui, and Kauai qualify; income limits and a guarantee fee apply)
- **FHA Loan: 3.5%** ($17,500 on a $500,000 home)
- **Conventional: 3–5%** ($15,000–$25,000 on a $500,000 home; the 3% option generally requires at least one borrower to be a first-time homebuyer or to qualify under an affordable program like HomeReady, per the Fannie Mae Selling Guide)

And when you layer in gift funds, down payment assistance programs, and seller concessions to cover closing costs, the actual cash a buyer needs to bring to the table can be reduced to zero.

---

## Path 1: Can a VA loan be used to buy in Hawaii with zero down?

If you are a veteran, active-duty service member, National Guard/Reserve member with qualifying service, or an eligible surviving spouse, the VA loan is the first zero-down option to compare, with full entitlement and if you qualify.

Here's what VA gives you:

- **Zero down payment — with no loan limit if you have full entitlement.** This is the part almost nobody gets right, including a lot of loan officers. Since the Blue Water Navy Vietnam Veterans Act took effect in 2020, veterans with *full entitlement* have **no VA loan limit**. You can buy a $1.5 million home on Oahu with $0 down if your income and credit support the payment. Honolulu County's FHFA conforming limit ($1,249,125 in 2026 and $1,283,100 from January 1, 2027) only comes into play if you have *reduced* entitlement, for example an existing VA loan you haven't paid off. (Maui and Kalawao counties are higher at $1,299,500.)
- **No private mortgage insurance (PMI) — ever**
- **Competitive interest rates** — historically at or below comparable conventional rates
- **Seller-paid normal closing costs don't count toward the 4%**: the seller can pay your normal closing costs, and they are not counted toward the 4% concession limit
- **Up to 4% in additional seller concessions** — covering the VA funding fee, prepaids, discount points beyond normal, and even paying off buyer debts (VA Pamphlet 26-7, Chapter 8)

The math: on an $800,000 home, a VA buyer can purchase with $0 down. If the seller agrees to cover normal closing costs (not counted toward the 4%) plus concessions up to 4% of the property's reasonable value (up to $32,000 at an $800,000 reasonable value), the buyer can walk into the home with literally nothing out of pocket.

This isn't theoretical. Hawaii has one of the largest military populations in the country — Joint Base Pearl Harbor-Hickam, Schofield Barracks, Marine Corps Base Hawaii, Fort Shafter, Tripler Army Medical Center. We structure these zero-out-of-pocket VA purchases every month.

**The one cost to be aware of:** the VA Funding Fee — 2.15% for first-time use with less than 5% down, 3.3% for subsequent use (current VA fee table, locked in by statute through November 2031). It can be financed into the loan or paid by the seller — just know that a seller-paid funding fee counts against the 4% concession allowance. Two more pieces of good news here:

1. **Veterans receiving VA disability compensation are fully exempt** from the funding fee. So are active-duty Purple Heart recipients and surviving spouses receiving Dependency and Indemnity Compensation (DIC). With roughly a third of veterans receiving disability compensation, a huge share of Hawaii's VA buyers pay no funding fee at all.
2. **New for 2026: the funding fee is tax-deductible** for borrowers who itemize, treated like an upfront mortgage insurance premium. Talk to your tax professional about whether you qualify.

For the full breakdown of how VA seller concessions work, see our guide to [getting the seller to pay your closing costs](/knowledge-base/seller-concessions-closing-costs-hawaii).

For the step-by-step process, see [how to buy a house in Hawaii with a VA loan and $0 down](/knowledge-base/va-loans-hawaii-military).

---

## Path 2: Down Payment Assistance and Below-Market Rate Programs

For non-VA buyers, Hawaii offers assistance programs that can meaningfully lower your cost of entry. These programs change frequently — funding runs out, rules get amended, rates adjust — so always verify current terms with a participating lender. Here's the current landscape:

**HHFDC Hale Kamaʻaina Mortgage Program:** Relaunched in December 2025 by the Hawaii Housing Finance and Development Corporation (this is the old Hula Mae program, revived after 12 years dormant), Hale Kamaʻaina's headline benefit is a **below-market 30-year fixed rate**. Rates are set by HHFDC and change over time. See [HHFDC](https://dbedt.hawaii.gov/hhfdc/) for current program terms.

A note on its down payment assistance option: under the program's current rules, the DPA loan requires the buyer to contribute 5% down from their own funds — so today, Hale Kamaʻaina is primarily a *payment-lowering* tool rather than a *cash-eliminating* tool. Legislation has been proposed to reduce the buyer contribution requirement, so this may improve. Even without the DPA, a rate more than a point below market can cut hundreds of dollars off your monthly payment — which often matters more than the down payment itself.

Eligibility basics: first-time buyers (generally, no home ownership in the past three years, with exceptions for targeted census tracts), Hawaii residents, owner-occupants, income limits that vary by household size — larger households can earn well into six figures and still qualify. Details and participating lenders at HHFDC's program page.

**County-Level Programs:** Honolulu, Maui, and Hawaii County have periodically offered their own assistance programs, often funded through federal HOME or CDBG allocations. These tend to be smaller dollar amounts but can stack with other strategies when funded.

**Employer Assistance Programs:** Some large Hawaii employers (military-adjacent contractors, healthcare systems, state/county government) offer homebuyer assistance as an employee benefit. Always worth asking HR.

---

## Can the seller pay my closing costs on a Hawaii purchase?

Often, within each loan program's limits. Closing costs in Hawaii typically run 2% to 5% of the purchase price, and a seller concession can cover some or all of them. The limits by loan type are in the table below. On a $700,000 home, a planning budget of about 3% to 4% is roughly $21,000 to $28,000.

Seller concessions can eliminate this entirely. And right now, the leverage is on your side: per Redfin, sellers gave concessions in 46.2% of U.S. home sales in May 2026 — the highest share for any May on record — because there are far more sellers than buyers in the market. On Oahu, the condo market in particular has shifted firmly into buyer's territory, making concession requests increasingly successful.

The limits by loan type:

| Loan Type | Maximum Seller Concession |
|---|---|
| VA | Normal closing costs (not counted toward the 4%) + concessions up to 4% of the property's reasonable value |
| FHA | 6% of purchase price (HUD Handbook 4000.1) |
| Conventional, <10% down | 3% (Fannie Mae Selling Guide B3-4.1-02) |
| Conventional, 10–25% down | 6% |
| Conventional, 25%+ down | 9% |

The strategy is simple: offer at or near list price, but include a seller credit toward your closing costs in the purchase contract. The seller's net proceeds are the same as a lower offer without a credit — but you keep your cash.

For the full breakdown of how to structure this ask, including exact contract language and negotiation strategies, see our detailed guide: [What Hawaii Buyers Don't Know About Closing Costs — And How to Get the Seller to Pay Them](/knowledge-base/seller-concessions-closing-costs-hawaii).

---

## Path 4: FHA + Gift Funds + Seller Concessions

FHA loans allow your entire 3.5% down payment to come from gift funds — money given to you by a family member, employer, or approved organization. The gift does not need to be repaid. (Conventional loans allow this too: on a one-unit primary residence, the entire down payment can also come from gifts with no minimum contribution from your own funds (Fannie Mae Selling Guide B3-4.3-04) — no minimum borrower contribution applies.)

Here's how a zero-out-of-pocket FHA purchase can work:

- **Down payment (3.5%):** Covered by a gift from a family member
- **Closing costs + prepaids:** Covered by a seller concession (FHA allows up to 6%)
- **Cash from buyer: $0**

The requirements: the gift donor must provide a signed gift letter confirming the funds are a gift (not a loan), plus documentation of the transfer. The donor cannot be someone with a financial interest in the transaction (like the seller or real estate agent).

This path works particularly well for first-time buyers whose parents or grandparents want to help but whose help wouldn't cover a full 20% down payment. At 3.5%, a gift of $17,500–$25,000 (depending on purchase price) combined with seller concessions gets the buyer into the home with nothing from their own savings.

---

## Path 5: Combining Strategies for True Zero

Many zero-down purchases combine several strategies:

**VA + Seller Concessions:**
- Down payment: $0 (VA benefit)
- Closing costs: Seller pays all (no VA cap on normal closing costs)
- Funding fee + prepaids: Seller pays from 4% concession allowance (or waived entirely if you're exempt)
- **Total buyer cash: $0**

**FHA + Gift Funds + Seller Concessions:**
- Down payment (3.5%): Gift from family
- Closing costs: Seller concession (up to 6% allowed on FHA)
- **Total buyer cash: $0**

**Conventional + Gift Funds + Seller Concessions:**
- Down payment (3–5%): Gift funds (one-unit primary residence)
- Closing costs: Seller concession (3% allowed with <10% down)
- **Total buyer cash: $0 or near-zero** (tighter, because conventional's 3% concession cap is smaller)

**Hale Kamaʻaina + Any of the Above:**
- The below-market rate stacks with FHA or conventional structures for eligible first-time buyers — lowering the *monthly payment* while gifts and concessions handle the *cash to close*.

---

## The Trade-Offs: What Zero Down Actually Costs

Zero down doesn't mean zero cost. It means the costs are structured differently. Here's what you're trading:

**Higher monthly payments.** Less money down means a larger loan balance. On a $600,000 home, the $120,000 difference between 0% down and 20% down adds roughly $750–$800 per month in principal and interest at today's rates in the mid-6% range.

**Mortgage insurance (non-VA).** FHA loans carry an upfront mortgage insurance premium of 1.75% (usually financed into the loan) plus an annual MIP — currently 0.55% for most buyers putting the minimum down — that lasts for the life of the loan when your down payment is under 10% (HUD 4000.1). On a $580,000 FHA base loan, that annual MIP is approximately $266/month. Conventional loans with less than 20% down carry PMI, which can be removed once you build sufficient equity. VA loans have no monthly mortgage insurance at all — one of their biggest advantages.

**The VA Funding Fee.** First-time VA users pay 2.15% of the loan amount ($17,200 on $800,000); subsequent use is 3.3%. It can be financed or seller-paid, but financing it increases your loan balance. Veterans receiving disability compensation are exempt, and starting in 2026 the fee is tax-deductible for those who itemize.

**Less equity cushion.** If the market dips, a zero-down buyer is underwater faster than someone who put 20% down. In Hawaii's historically appreciating market this has rarely been a long-term problem, but it's a real short-term risk if you might need to sell within 2–3 years.

**The plain assessment:** for most Hawaii buyers, the alternative to buying with zero down isn't buying with 20% down — it's not buying at all and continuing to rent while prices appreciate. Every year you spend saving toward a bigger down payment is a year the target can move further away.

---

## Where can I read the full Hawaii VA zero-down playbook?

Jay Miller's book, Zero Down in Paradise: The Hawaii VA Loan Playbook for Military Homebuyers (ISBN 979-8-9963553-0-3), covers the VA path in more detail than a single article can. This article covers the framework; the book covers the details.

I wrote an entire book on this — [*Zero Down in Paradise: The Hawaii VA Loan Playbook for Military Homebuyers*](https://www.amazon.com/dp/B0H7P83W15) — because the strategies are too detailed for a single article. It covers every zero-down path available to Hawaii buyers, with step-by-step breakdowns, real scenarios, and the exact language to use in purchase contracts. If you're serious about buying in Hawaii without draining your savings, it's the playbook.

---

## How do I find out which zero-down path fits my situation?

Jay Miller, Sales Manager and Certified Mortgage Advisor at CMG Home Loans in Honolulu (NMLS #657301), can walk through VA eligibility, assistance programs, and how much seller concession is realistic for your property and timeline.

If you want to know which zero-down path works for your specific situation — VA eligibility, program qualification, how much seller concession you can realistically ask for in today's market — I'm happy to walk through it. Every buyer's path is different, and the right structure depends on your income, debts, property type, and timeline.

Reach out anytime at 📞 808-207-1417 or 📧 jaym@cmghomeloans.com. No pressure, no obligation — just your real options.

*Jay Miller, NMLS #657301 | CMG Home Loans*

---

### Frequently Asked Questions

**Can you really buy a home in Hawaii with zero down payment?**
Yes, for eligible buyers. VA loans require no down payment, and with full entitlement there is no VA loan limit, so this works even above Honolulu County's conforming limit ($1,249,125 in 2026, $1,283,100 from January 1, 2027) if your income qualifies. USDA loans also offer zero down in eligible rural areas. For non-VA and non-USDA buyers, FHA's 3.5% minimum combined with gift funds, plus seller concessions for closing costs, can cover most or all of the cash to close.

**Is there a maximum VA loan amount in Hawaii?**
Not if you have full entitlement. Since 2020, the VA places no loan limit on borrowers with full entitlement, so the loan amount is limited only by what you qualify for. The county conforming limit ($1,249,125 for Honolulu County in 2026, $1,283,100 from January 1, 2027) only matters if you have reduced entitlement, such as an active VA loan you haven't paid off or restored.

**What is the VA funding fee and can it be avoided?**
The VA funding fee is 2.15% of the loan amount for first-time use with less than 5% down (3.3% for subsequent use). It can be financed into the loan or paid by the seller within the 4% concession allowance. Veterans receiving VA compensation for a service-connected disability are fully exempt, as are active-duty Purple Heart recipients and surviving spouses receiving DIC. As of 2026, the fee is also tax-deductible for borrowers who itemize — ask your tax professional.

**Do I have to be active-duty military to use a VA loan?**
No. VA loan eligibility extends to veterans who have separated from service (with qualifying service length), National Guard and Reserve members (with qualifying service), and eligible surviving spouses.

**What down payment assistance programs are available in Hawaii?**
The flagship program is HHFDC's Hale Kamaʻaina Mortgage Program, which offers below-market fixed rates to eligible first-time buyers (see [HHFDC](https://dbedt.hawaii.gov/hhfdc/) for current program terms), with an optional down payment assistance loan. Note that the DPA option currently requires a 5% buyer contribution, so its main value today is the rate. County programs exist but funding varies. Programs change frequently — verify current availability with a participating lender.

**Can I use gift money for my entire down payment?**
On FHA loans, yes — your entire 3.5% down payment can come from gift funds from a family member or approved source. On conventional loans for a one-unit primary residence, the entire down payment can also come from gifts with no minimum contribution from your own funds (Fannie Mae Selling Guide B3-4.3-04). A minimum borrower contribution only applies to certain multi-unit properties and second homes.

**What's the catch with zero-down buying?**
Higher monthly payments (larger loan balance), mortgage insurance on FHA/conventional loans, the VA funding fee, and less equity cushion if the market dips. Zero down doesn't mean free — it means structuring the deal so cash doesn't leave your pocket at closing. The costs are spread over time rather than paid upfront.

---

*Sources: FHFA 2026 Conforming Loan Limit announcement; FHFA 2027 Conforming Loan Limit announcement (November 24, 2026); VA funding fee tables (VA.gov / 38 U.S.C. §3729); VA Pamphlet 26-7, Ch. 8 (seller concessions); HUD Handbook 4000.1 (FHA MIP and interested party contributions); Fannie Mae Selling Guide B3-4.1-02 (IPC limits) and B3-4.3-04 (gift funds); HHFDC Hale Kamaʻaina Mortgage Program; Redfin seller concessions report, June 2026. Program terms change — verify current guidelines before relying on any figure.*

---

### Related Articles
- [What Hawaii Buyers Don't Know About Closing Costs — And How to Get the Seller to Pay Them](/knowledge-base/seller-concessions-closing-costs-hawaii)
- [How to buy a house in Hawaii with a VA loan and $0 down](/knowledge-base/va-loans-hawaii-military)
- [Down Payment Assistance Programs in Hawaii](/knowledge-base/down-payment-assistance-hawaii)
- [FHA Loans in Hawaii Explained](/knowledge-base/fha-loans-hawaii-explained)
- [The Hale Kamaʻaina Mortgage Program](/knowledge-base/hale-kamaaina-mortgage-program-hawaii)

---

*Published by Jay Miller, CMA | NMLS #657301 | CMG Home Loans, Honolulu, Hawaii | RealityCents.com*`,
  },
  {
    slug: "first-lien-heloc-vs-traditional-mortgage-hawaii",
    title: "First-Lien HELOCs vs. Traditional Mortgages: Why the Interest Rate Isn't the Number That Matters",
    excerpt: "Most Hawaii homeowners focus on the interest rate. For disciplined savers, a first-lien HELOC with a sweep account can lower total interest and keep equity accessible. Here's how to compare it fairly.",
    category: "Loan Types",
    readTime: "10 min",
    date: "2026-07-01",
    featured: true,
    lastUpdated: "July 2026",
    image: "/images/heroes/first-lien-heloc-vs-traditional-mortgage-hawaii.webp",
    content: `# First-Lien HELOCs vs. Traditional Mortgages: Why the Interest Rate Isn't the Number That Matters

*Last Updated: July 2026*

Most homeowners assume the only way to pay off a mortgage faster is to make extra principal payments — a strategy that traps your cash inside the walls of your house. But there's an entirely different math engine available in the mortgage market: the first-lien HELOC with an integrated sweep-checking account, sometimes called an "offset mortgage" — a structure that's been common overseas for decades and is offered by a small number of U.S. lenders.

For disciplined savers with strong cash flow, this structure can meaningfully accelerate a payoff timeline while keeping equity fully liquid.

Here's the key idea to walk away with: the number that matters isn't your interest rate. It's the total interest you actually pay. Those are not the same thing, and the difference between them is where this loan category lives.

---

## The Two Math Engines: Monthly Amortization vs. Daily Calculation

If you ask the average Hawaii homeowner how their mortgage interest is calculated, they'll tell you it's based on their rate. That's only half the story. The other half — the part that dictates how much you pay the bank over 30 years — is the math engine running behind the scenes.

A traditional mortgage uses an amortized schedule. Interest is front-loaded: in the early years, the majority of every payment goes to interest, and the principal balance barely moves. You make your payment on the 1st, the bank takes its cut, and you wait 30 days to do it again. If you get a bonus and pay down principal, great — but that cash is now trapped in your equity. Getting it back means selling the house or paying closing costs on a refinance or a second lien.

A first-lien HELOC works differently. It's not a closed-end mortgage at all — it's a home equity line of credit sitting in first lien position on your home's title. Instead of a fixed amortization schedule, interest is calculated on your actual outstanding balance as it moves. On the products built for this strategy, interest is computed daily — often on each day's ending balance — then totaled and billed once a month.

That daily calculation is the whole game. If you can keep your daily balance suppressed, you directly reduce the interest charged that month — without changing your rate and without changing your budget.

![Infographic comparing traditional mortgage amortization vs first-lien HELOC with sweep account showing accelerated payoff timeline](/images/articles/heloc-sweep-infographic.webp)

*Same income. Same expenses. Different math engine. Different outcome.*

---

## The Integrated Sweep-Checking Account

How do you suppress the daily balance? This is what separates a purpose-built offset product from an ordinary HELOC: the loan includes an integrated sweep-checking account designed to replace your everyday banking.

Your paycheck is direct-deposited into the account. The moment it lands, the funds are swept against your loan principal. Your money isn't sitting idle in a checking account earning next to nothing — every dollar is working against your mortgage balance from day one.

Here's what that looks like. Say your loan balance is $600,000. On the 1st, your household's $12,000 in take-home pay hits the account. Your balance drops to $588,000 that night. For the rest of the month, interest is calculated daily on that lower balance. As you pay your normal living expenses — groceries, utilities, the car — you spend directly from the account using a debit card, checks, or online bill pay, and the balance slowly draws back up.

The result is a "sawtooth" pattern: sharp drop on payday, slow creep as you spend. Your average daily balance stays meaningfully lower than it ever would under a traditional structure — and whatever you don't spend stays swept against principal permanently.

No extra payments. No budgeting apps. No behavior change beyond routing your banking through the account. The structure does the work.

---

## The Hawaii Math: Who Benefits Most?

This isn't magic — it's arithmetic, and it requires one specific ingredient: positive monthly cash flow. The bigger the gap between what you earn and what you spend, the larger the effect.

That's exactly why this structure is so relevant here. With Oahu home prices commonly running $600,000 to over $1 million, loan balances are large — and the larger the balance, the more every day of interest suppression is worth. The strongest candidates:

- Dual-income professional households with reliable monthly surplus
- High earners in medicine, law, tech, and federal careers
- Small business owners with consistent monthly distributions
- Real estate investors — some products in this category are available on investment properties, meaning tenant rent deposits can suppress the balance the same way a paycheck does

---

## A Hypothetical Hawaii Scenario

Consider a homeowner with this profile:

- **Loan balance:** $600,000
- **Net monthly income:** $12,000 (direct-deposited into the sweep account)
- **Monthly expenses:** $7,000 (drawn from the account throughout the month)
- **Monthly surplus:** $5,000

In a traditional setup, that $5,000 surplus sits in checking earning almost nothing — or in a taxable high-yield savings account — while the borrower pays full interest on a static $600,000 amortizing balance.

In the sweep structure, the entire $12,000 suppresses the balance the day it arrives. The $7,000 in expenses draws it partially back up. The $5,000 surplus stays swept against principal, month after month, compounding the effect.

For a borrower who maintains that discipline, depending on income, spending, balance, and rates, this structure can shorten the payoff timeline; it can also cost more if rates rise or surplus shrinks. Actual results depend entirely on your income, spending, balance, and rate environment. The only reliable way to evaluate it is a side-by-side simulation of your numbers against a traditional mortgage — comparing total interest paid and payoff date, not note rates.

---

## The Liquidity Advantage: Your Equity Stays Yours

The biggest hesitation homeowners have about aggressive payoff strategies is liquidity. Put an extra $2,000 a month toward a 30-year fixed and yes, you'll pay it off faster — but if you need a new roof, face a medical emergency, or lose a job, that money is locked in the house.

A first-lien HELOC solves this structurally. Because it's a revolving line of credit, every dollar of principal you pay down remains accessible through the account, subject to your credit limit. Your paydown functions like a large, liquid reserve secured by your home. Pay the balance down $100,000 over three years, then decide to fund a child's college or an investment property down payment? You write the check.

One design detail matters a lot when comparing products: the draw period. A standard second-lien HELOC usually gives you 10 years of draw access before it converts to repayment. Products purpose-built for this strategy can offer far longer draw periods — in some cases the full 30-year term — and keep the full credit limit available for an extended stretch before it begins stepping down. When you evaluate any product in this category, ask specifically: how long is my draw period, and when does my available credit start shrinking?

In Hawaii's high-cost environment, having accessible capital without selling or refinancing is a genuine financial advantage — especially for investors watching for the next opportunity.

---

## The Rate Trade-Off, Stated Plainly

If this structure can lower interest, why doesn't everyone use it? Because you have to clear a psychological hurdle: the rate.

First-lien HELOCs are variable-rate products — a published index plus a lender's margin. The starting rate will generally sit above prevailing 30-year fixed rates, and that gap alone stops most borrowers from looking further. Compare the two note rates side-by-side and the fixed rate "wins" every time — on paper. But that comparison is the wrong one.

The comparison that matters is total interest paid and payoff timeline. A higher rate applied to a constantly suppressed, rapidly shrinking daily balance can cost less in actual dollars than a lower rate applied to a static, slowly amortizing balance. That's not opinion — it's arithmetic, and it's exactly what a proper simulation will show you, in either direction.

Is variable-rate risk real? Yes. If rates spike, your rate adjusts upward. But well-structured products in this category build in protections worth asking about:

- Lifetime rate caps that limit how far the rate can rise above your starting rate
- Fixed margins that never change over the life of the loan
- Floor rates, and on some products, initial fixed-rate periods with capped adjustments afterward
- No prepayment penalty and no balloon payment — features you should confirm on any specific product

The other hedge is the strategy itself: rapid principal reduction means a higher rate is being applied to a smaller and smaller balance. And if market rates fall, a variable rate floats down automatically — no refinance, no closing costs, no friction.

---

## Who This Is NOT For

Here's what I'd tell you in my office, because this structure is a precision tool and the wrong borrower in it will get hurt:

- **Paycheck-to-paycheck households.** If expenses equal or exceed income, there's no surplus to drive the balance down. You'd carry a variable rate with none of the benefit. A traditional fixed-rate loan is the better fit.
- **Undisciplined spenders.** Your home equity becomes accessible through a debit card. If that access would become a slush fund, this structure will work against you — you could spend your way backward.
- **Borrowers who need absolute payment certainty.** If a variable rate would keep you up at night regardless of the math, take the 30-year fixed and sleep well. Peace of mind has real value.

Qualification also tends to be more selective than a standard mortgage — lenders offering these products are underwriting for strong credit and demonstrated positive cash flow, since the entire strategy depends on it. Whether you qualify, and whether the math actually favors you, is a conversation with a licensed professional, not a headline.

---

## The Bottom Line

For decades, the mortgage industry has trained buyers and homeowners to shop one number: the rate. But the rate is just an input. Total interest paid is the output — and the output is what you actually write checks for.

If you consistently spend less than you earn, parking your surplus in a low-yield checking account while paying interest on a full, slowly amortizing mortgage balance is mathematically inefficient. A first-lien HELOC with a daily sweep account puts every idle dollar to work against your balance, can accelerate your payoff when your monthly surplus is steady, and keeps paid-down equity accessible.

It's not for everyone. But for the right Hawaii household, it's a fundamentally different way to own a home.

Here's what I'd do in your shoes: don't decide based on an article — this one or anyone else's. Run your actual numbers. Take your loan balance, take-home income, and monthly spending to a licensed loan officer, and ask for a side-by-side simulation showing total interest and payoff date against a traditional mortgage. If the lender can't or won't show you that comparison, keep looking.

Curious whether this strategy fits your situation? I've been running these comparisons for Hawaii homeowners. With 25 years in mortgage lending, I'm happy to walk through your numbers with you — no pressure, no obligation. Reach out anytime at (808) 207-1417 or jaym@cmghomeloans.com.

---

### Frequently Asked Questions

**What is a first-lien HELOC?**
It's a home equity line of credit that replaces your primary mortgage, sitting in first lien position on your home's title. Instead of a traditional amortized loan, it functions as a revolving credit line — often paired with integrated banking features and available for both purchases and refinances.

**How does a sweep-checking account work with a mortgage?**
Your income is deposited directly into an account integrated with the loan, immediately reducing the principal balance. The money remains available for bills and everyday expenses through debit card, checks, and bill pay — but until you spend it, it's lowering the balance your daily interest is calculated on.

**How is interest calculated?**
On products built for this strategy, interest is computed daily on the outstanding balance — often each day's ending balance — then totaled and billed monthly. This is why lowering the daily balance matters more here than on a traditional mortgage's monthly amortization schedule.

**Is the rate fixed or variable?**
Variable — an index plus a margin. Product features vary, so ask any specific lender about lifetime rate caps, whether the margin is fixed for the life of the loan, initial fixed-rate options, prepayment penalties, and balloon payments before you commit.

**Can I access my equity after I pay the balance down?**
Yes — that's the core liquidity advantage. Principal you pay down remains available as open credit during the draw period, subject to your credit limit. Draw period length varies significantly by product, so confirm how long yours lasts and when the available credit begins to reduce.

**Who should avoid a first-lien HELOC?**
Households without consistent positive monthly cash flow, borrowers who lack spending discipline, and anyone who needs the absolute payment certainty of a fixed-rate mortgage. The strategy only works with a genuine monthly surplus.

**How do I find out if it makes sense for me?**
Ask a licensed loan officer to run a side-by-side simulation using your actual balance, income, and spending — comparing total interest paid and payoff timeline against a traditional mortgage. That comparison, not the note rate, is the decision. If you'd like help running your numbers, reach out at (808) 207-1417 or jaym@cmghomeloans.com.

---

### Related Articles
- [Why Haven't You Heard of the All In One Loan™? A $700,000 Condo, Priced at the Worst Rate CMG Offers](/knowledge-base/all-in-one-loan-simulator-example-hawaii)
- [The All In One Loan™ in Hawaii: how it works and who it fits](/first-lien-heloc-hawaii)
- [When and How to Refinance Your Hawaii Mortgage](/knowledge-base/refinancing-hawaii-homeowners)
- [Understanding Closing Costs in Hawaii](/knowledge-base/understanding-closing-costs-hawaii)
- [How Lenders Calculate Income for Mortgage Qualifying](/knowledge-base/how-lenders-calculate-income)

---

*Published by Jay Miller, CMA | NMLS #657301 | CMG Home Loans, Honolulu, Hawaii | RealityCents.com*`,
  },
  {
    slug: "all-in-one-loan-simulator-example-hawaii",
    title: "Why Haven't You Heard of the All In One Loan™? A $700,000 Condo, Priced at the Worst Rate CMG Offers",
    excerpt: "A new video runs a $700,000 Oahu condo purchase through CMG's Interactive Comparison Simulator twice — a 30-year fixed at 7.375% against the All In One Loan™ priced at its highest margin, on purpose, as a worst case. The result: paid off in 11.2 years instead of 30, and $556,097.31 less interest. Here's every number, and the direct answer to the three questions people actually ask.",
    category: "Loan Types",
    readTime: "13 min",
    date: "2026-10-20",
    featured: true,
    lastUpdated: "October 2026",
    image: "/aio-explainer-poster.png",
    content: `# Why Haven't You Heard of the All In One Loan™? A $700,000 Condo, Priced at the Worst Rate CMG Offers

*Last Updated: October 2026*

If you've never heard of this loan, you're in good company — most people in the mortgage business haven't either. It's a proprietary CMG product, not something every lender can originate, which is the short answer to the first question most people ask about it.

A new explainer video walks through it using one sample scenario — a $700,000 Oahu condo, 20% down — run twice through CMG's own Interactive Comparison Simulator: once as a standard 30-year fixed mortgage, once as the All In One Loan™, priced at the highest margin CMG offers. That second choice is deliberate. The video isn't showing you a best-case sales pitch; it's showing you the floor.

[![Watch: the All In One Loan™, explained with a $700,000 condo example](https://i.ytimg.com/vi/w3SdobExE4E/maxresdefault.jpg)](https://youtu.be/w3SdobExE4E)

**[▶ Watch the full video on YouTube](https://youtu.be/w3SdobExE4E)** — then come back here for every number from it laid out in table form, with sourcing notes on which figures came from the simulator, which came from its CSV export, and which are arithmetic performed on the same inputs.

---

## The Loan You Already Know

Start with the baseline, because the comparison only means something once you've seen what a traditional mortgage actually does in year one.

On a $560,000 loan (the amount financed on a $700,000 condo with 20% down, or $140,000) at a 30-year fixed rate of 7.375%, the first year looks like this:

| | Year 1 |
|---|---|
| Total paid | $46,413.36 |
| Of which, interest | $41,123.56 |
| Of which, principal | $5,289.80 |

Over the full 30-year term, that loan pays **148.6% of the original loan amount in interest alone** — not a typo, not a worst-case assumption, just what a standard amortization schedule does when the first several years are almost entirely interest. This is the loan most Hawaii buyers already know. It's not a bad loan. It's just the only math engine most people have ever been shown.

---

## Where This Idea Came From

The structure in the video isn't new, and it isn't exotic. Offset mortgages — pairing a mortgage with a checking account so idle deposits reduce the balance interest is calculated on — have been common outside the U.S. for decades. CMG has built and offered this structure domestically as a first-lien home equity line of credit with an integrated checking account since 2005. It's not a workaround or a hack on top of a normal mortgage; it's a different loan category entirely, in first-lien position on the title, replacing the mortgage rather than sitting behind it.

---

## The Sample, Priced on Purpose at CMG's Worst Rate

Here's what went into the simulator run behind the video:

- **Purchase price:** $700,000 condo, 20% down ($140,000 down, $560,000 financed)
- **Household income:** $12,000/month in
- **HOA dues, property taxes, and insurance:** $800/month combined
- **Living expenses:** $4,932.22/month
- **Left unspent:** an estimated 20% of net income — roughly $2,400 a month — remains after all living expenses and the estimated housing payment, and stays in the account working against the balance
- **Fixed-rate comparison:** 7.375%
- **All In One Loan™ rate:** 7.746% — the 30-day average SOFR index at 3.746% plus a 4.000% margin

That 4.000% margin is the highest margin CMG offers on this product. It was chosen on purpose, as worst-case pricing, not because it's what every borrower gets. The margin on this product can be bought down with points at closing to as low as 2.500% — more on what that buys you later. The rate floats within a floor of 3.750% and a lifetime cap of 13.746%.

---

## How the Balance Actually Moves

The mechanism is simple, even if it's unfamiliar: deposits lower the balance the day they land. Spending draws it back up as you use the account for everyday bills. Interest is calculated nightly on whatever the balance happens to be that day, and the prior month's total interest is drafted from the account once a month, around the 21st. In the first full month of the sample, that draft came to $3,542.81.

---

## A Typical Month, Day by Day

December in the sample is a clean illustration of the pattern: the paycheck deposit drops the balance sharply, then the balance creeps back up day by day as ordinary expenses — groceries, utilities, the HOA payment — draw against the account. By December 31, the balance sits $2,724.97 lower than where the month started. That's arithmetic performed on the sample's own inputs, not a separate simulator run — the same "sawtooth" pattern repeats every month, and it's the entire mechanism driving everything below.

---

## Year One, Side by Side

| | All In One Loan™ | 30-Year Fixed |
|---|---|---|
| Interest paid, year 1 | $40,113.73 | $41,123.56 |
| Principal retired, year 1 | $36,248 | $5,290 |

Even at worst-case pricing — a higher note rate than the fixed loan — the All In One Loan™ pays down roughly seven times as much principal in the first year, because every idle dollar in the account is working against the balance every night instead of sitting in a checking account waiting to be spent.

---

## The Full Projection

This is the part that actually matters: not year one, but the full run.

| | All In One Loan™ | 30-Year Fixed |
|---|---|---|
| Balance, year 3 | $450,702 | $542,889 |
| Balance, year 5 | $364,122 | $529,195 |
| Balance, year 10 | $80,988 | $484,704 |
| Payoff | 11.2 years (134 payments) | 30 years (360 payments) |
| Total interest paid | $276,304.57 | $832,401.89 |
| Average minimum payment | $2,061.97 | $3,867.78 |
| Effective rate | 2.874% | 7.375% (note rate) |

The gap between the two totals is **$556,097.31** in interest — on a loan priced at a higher sticker rate than the fixed mortgage it's being compared against. The "effective rate" of 2.874% isn't a different note rate; it's what 7.746% turns into once you account for how much of the balance is suppressed, night after night, by the sweep.

---

## Equity You Can Actually Reach

Every dollar of that faster paydown stays liquid. At years 3, 5, and 10, the sample shows $109,000, $196,000, and $479,000 paid down — and because this is a revolving line, not a closed-end loan, all of it sits there as available credit, not equity you'd have to sell the condo or refinance to reach. Borrowers keep access to the line for the full 30-year term; the credit limit does begin stepping down incrementally after year 10, so if you're counting on that access deep into the loan's life, ask your lender exactly how that step-down schedule applies to your account.

---

## The Rate, and 25 Years of the Index

The rate on this product resets monthly: 30-day average SOFR plus your fixed margin. CMG's own historical snapshot of that index, dated October 1, 2026, covers 25 years. Against that history, here's the breakeven: the index would need to sit at 7.997% — making the all-in rate 11.997% against this sample's 4.000% margin — before the All In One Loan™ stopped beating the fixed loan on total interest. That level is above anything the index has shown in 25 years of history. It doesn't mean it can't happen; it means the margin for error, at this worst-case pricing, is considerably wider than the sticker-rate comparison suggests.

---

## Three Paths for the Next Decade (Not Forecasts)

None of this is a prediction. These are three what-if paths, modeled with a daily calculation calibrated to within one payment of the simulator's own output, holding the 4.000% margin fixed and varying only where the index goes from here:

| Path | Payoff | Total interest |
|---|---|---|
| Index tracks its historical average | 10.1 years | ≈$200,000 |
| Index follows a typical rate cycle | 10.9 years | ≈$254,000 |
| Worst case: index returns to its 25-year high and stays there | 12.4 years | ≈$371,000 |

Even in that worst case — the index sitting at a level it has only touched briefly in 25 years, and staying there for the life of the loan — the total interest is still roughly $461,000 less than the fixed loan's $832,401.89. The cap (13.746%) is the hard ceiling past which the rate cannot rise further, no matter what the index does.

---

## The Margin Lever

The 4.000% margin used throughout this example is the one CMG uses for worst-case pricing — not the only margin available. The margin can be bought down with points paid at closing, down to 2.500%. Modeled at that lower margin, the same sample pays off in roughly 10.0 years with roughly $194,000 in total interest — meaningfully better than the worst-case numbers above, using the same income, same spending, same purchase. The margin you actually qualify for and choose to buy down is a conversation with your loan officer, not a number this article can set for you.

---

## The Three Questions, Answered

**Why haven't I heard of this?** Because it's a proprietary CMG product. Not every lender offers it, and loan officers who don't offer it generally don't bring it up — not out of concealment, just because it isn't in their product shelf.

**What's in it for the lender?** CMG is paid the same way any lender is paid on a line of credit: interest on the outstanding nightly balance, at the index plus the margin.

**Is this too good to be true?** Start with the fair objection. The comparison above lets the fixed-loan household's roughly $2,400 monthly surplus sit idle. A household that sent every one of those dollars to extra principal on a fixed loan, especially at a lower fixed rate, could match this payoff and likely pay somewhat less interest, depending on where rates go over the life of the loan. The simulator comparison doesn't model that, and you should know it.

What that version of the math leaves out is what it takes to actually do it, and what you give up along the way:

- **The money you pay down stays reachable.** Extra principal on a fixed loan is gone until you sell or borrow again, through a cash-out refinance or a separate HELOC, each with its own application and costs. On the All In One Loan™, everything you pay down stays available as credit on the same line, with no new loan.
- **Lower rates arrive without a refinance.** A fixed-loan borrower who wants a lower rate has to refinance: thousands of dollars in closing costs, and often a fresh 30-year clock or a new term picked to match where the payoff already stands. The All In One Loan™ rate follows the index every month. That works in both directions, which is the risk covered above.
- **It doesn't depend on willpower.** Matching this payoff on a fixed loan means writing a large extra check every month for 130 to 170 months straight. In my experience, plenty of borrowers add a couple hundred dollars here and there; far fewer send every spare dollar, every month, for more than a decade. On the All In One Loan™ the paydown happens because your pay lands in the account and your bills go out of it. You earn and spend the way you already do.

There are households for whom a fixed loan plus disciplined extra payments is the better answer, especially when fixed rates are much lower than they are today. With 30-year fixed rates in the low-to-mid 7% range, though, a household with a steady surplus should model the All In One Loan™ side by side with a fixed loan before choosing. Whether it's right for yours is still a real question, covered next.

---

## Who This Fits (and Who It Doesn't)

Everything above depends on one ingredient: a genuine, steady monthly surplus running through the account. The larger and more reliable that surplus, the larger the effect. It fits dual-income households with real monthly cash flow left over after expenses, and it does not fit households living paycheck to paycheck, or anyone who would treat open access to the balance as spending money rather than parked savings. For the fuller breakdown of who should and shouldn't consider this structure, see [First-Lien HELOCs vs. Traditional Mortgages](/knowledge-base/first-lien-heloc-vs-traditional-mortgage-hawaii).

---

## How These Numbers Were Produced

Transparency on sourcing matters more than usual on a loan this unfamiliar, so here's exactly where every figure above came from:

- **Quoted directly from CMG's Interactive Comparison Simulator:** payoff timeline, total interest paid, the average minimum payment, the effective rate, and the breakeven rate.
- **From the simulator's CSV export:** year-one interest, the monthly draft amounts, and the loan balances at the year 3/5/10 marks.
- **Arithmetic performed on the same inputs — not separate simulator runs, and not forecasts:** the day-level December example, the three what-if rate paths, and the 2.500%-margin figures.
- **The 25-year index chart:** CMG's own historical snapshot, dated October 1, 2026, with reference lines added.

Simulator key code **Bzz-Rcc-Eyf** (saved October 18, 2026). Enter it at [allinoneloan.com](https://www.allinoneloan.com) to change any input to your own numbers — income, expenses, purchase price, down payment, margin — and see your own comparison, not this article's.

---

## Assumptions and Disclosures

Both rates were held flat for the simulator run shown here (All In One Loan™ at 7.746%, fixed at 7.375%), and deposits and spending were held steady throughout — this is a snapshot of one set of inputs, not a projection of where rates or your own finances will actually go. The All In One Loan™ is a variable-rate, first-lien home equity line of credit tied to 30-day average SOFR plus a fixed margin, with a floor of 3.750% and a lifetime cap of 13.746%; margins from 2.500% to 4.000% are bought down with points paid at closing. Rates and terms are subject to change and to credit approval. Borrowers keep access to the line for the full 30-year term; the credit limit begins to step down incrementally after year 10.

---

## The Bottom Line

The sales version of this story would have run the comparison at the cheapest margin CMG offers and called it a day. This video, and this article, didn't do that — it ran the worst margin on purpose, held both rates flat, showed the breakeven point against 25 years of index history, and handed over the key to check the math yourself. At that worst-case pricing, the sample household still paid off the condo in 11.2 years instead of 30, and kept $556,097.31 that the fixed loan would have paid in interest.

That doesn't make it the right loan for every household — it depends entirely on having a real, steady monthly surplus and the discipline to run your banking through the account. But it does make the first question — why haven't I heard of this? — worth asking your own lender directly.

Want your own numbers run the same way, at your own purchase price and margin? Reach out anytime at (808) 207-1417 or jaym@cmghomeloans.com, or [get pre-approved with Jay Miller →](https://my.cmghomeloans.com/homehub/signup/jaym@cmghomeloans.com?from_mobile_share=true)

---

### Frequently Asked Questions

**What is CMG's Interactive Comparison Simulator?**
It's the tool CMG uses to run a side-by-side comparison between the All In One Loan™ and a traditional mortgage using a household's actual income, expenses, purchase price, and rate inputs. The simulator key code in this article (Bzz-Rcc-Eyf) lets you reload this exact scenario at [allinoneloan.com](https://www.allinoneloan.com) and change any input to see your own numbers.

**Why did the video use CMG's highest margin instead of a lower one?**
To show the floor, not the ceiling. A 4.000% margin is worst-case pricing for this product — if the math still works out favorably there, it only improves with a lower, bought-down margin. The margin lever section above shows the same scenario at 2.500%.

**Is the All In One Loan's rate ever fixed?**
No — it's a variable rate, 30-day average SOFR plus a fixed margin, resetting monthly within a floor (3.750% in this example) and a lifetime cap (13.746% in this example). The margin itself is fixed for the life of the loan once you choose it; only the index component moves.

**What happens if the index rises sharply and stays there?**
The "three paths" section above models exactly that: even if the index returns to its 25-year high and stays there for the life of the loan, this sample still pays roughly $461,000 less in total interest than the fixed-rate alternative — though the payoff timeline stretches from 11.2 years to about 12.4 years. The lifetime cap (13.746%) is the hard limit past which the rate cannot climb further.

**Does this example apply to my situation?**
No two households have the same income, spending, or purchase price, and the entire structure depends on having a genuine, steady monthly surplus. Use the simulator key to load this scenario and then change the inputs to your own numbers — that comparison, not this one, is the one that should inform your decision.

**Couldn't I get the same result by paying extra on a fixed-rate loan?**
Possibly, if you send your entire monthly surplus to principal every month for more than a decade, and especially if your fixed rate is low. The trade-offs: money paid into a fixed loan can't be reached again without selling or taking out a new loan, a lower rate later requires a paid refinance, and the result depends on making a large extra payment every month rather than happening automatically as you earn and spend.

**Who should not consider this loan?**
Households without consistent positive monthly cash flow, anyone who would treat open credit access as spending money, and borrowers who need the absolute payment certainty of a fixed rate regardless of the math. See [First-Lien HELOCs vs. Traditional Mortgages](/knowledge-base/first-lien-heloc-vs-traditional-mortgage-hawaii) for the fuller breakdown.

---

### Related Articles
- [First-Lien HELOCs vs. Traditional Mortgages: Why the Interest Rate Isn't the Number That Matters](/knowledge-base/first-lien-heloc-vs-traditional-mortgage-hawaii)
- [The All In One Loan™ in Hawaii: how it works and who it fits](/first-lien-heloc-hawaii)
- [When and How to Refinance Your Hawaii Mortgage](/knowledge-base/refinancing-hawaii-homeowners)
- [Understanding Closing Costs in Hawaii](/knowledge-base/understanding-closing-costs-hawaii)

---

*Published by Jay Miller, CMA | NMLS #657301 | CMG Home Loans, Honolulu, Hawaii | RealityCents.com*`,
  },
  {
    slug: "seller-concessions-closing-costs-hawaii",
    title: "What Hawaii Buyers Don't Know About Closing Costs — And How to Get the Seller to Pay Them",
    excerpt: "In May 2026, 46% of home sellers nationally gave concessions to buyers — the highest rate in years. Yet most Hawaii buyers still don't know how to structure the ask. Here's the exact playbook for getting the seller to cover your closing costs, by loan type.",
    category: "Process & Tips",
    readTime: "9 min",
    date: "2026-06-28",
    featured: true,
    lastUpdated: "June 2026",
    image: "/images/heroes/seller-concessions-closing-costs-hawaii.webp",
    content: `# What Hawaii Buyers Don't Know About Closing Costs — And How to Get the Seller to Pay Them

*Last Updated: June 2026*

**In May 2026, 46% of home sellers nationally gave concessions to buyers — the highest rate on record for that time of year, according to Redfin. Yet in Hawaii, where closing costs are the second-biggest barrier to homeownership after the down payment, most buyers are still leaving the table without asking the seller to cover them. If you know how to structure the ask — especially with a VA loan — you can effectively walk into a Hawaii home with zero out-of-pocket costs.**

Most Hawaii homebuyers obsess over two numbers: the purchase price and the down payment. They spend months saving for a down payment, get pre-approved, and then — when the lender issues the Loan Estimate within three business days of a live purchase transaction — they see the full picture for the first time: closing costs and prepaids that can add another $12,000 to $16,000 on top of their down payment.

That number is not a surprise if you plan for it. But most buyers don't plan for it, because nobody told them to. And right now, the market is shifting. On Oahu, condo inventory is rising and the market is moving decisively into buyer's territory. Harcourts Island Real Estate's June 2026 market analysis shows condos sliding toward a buyer's market while single-family homes remain competitive. Nationally, nearly half of all sellers are offering concessions to get deals done.

The move for Hawaii buyers right now is not just negotiating the price — it is negotiating the cash to close. Here is exactly how seller concessions work, what the limits are for each loan type, and the specific strategy to get the seller to pay your closing costs in today's Hawaii market.

---

## What You Are Actually Paying For

For a full breakdown of what closing costs include, see our guide to [understanding closing costs in Hawaii](/knowledge-base/understanding-closing-costs-hawaii). But here is the summary: when you buy a home in Hawaii, your total closing costs and prepaids typically run between **1.5% and 2% of the purchase price**. On an $800,000 property, that is approximately $12,000 to $16,000 in cash you need *on top of* your down payment.

These costs fall into two categories:

**Non-Recurring Costs (one-time fees):** Loan origination fee (typically 0.5–1% of loan amount), appraisal ($600–$1,000), title insurance, escrow fees, recording fees, and credit report fees.

**Prepaids and Impounds:** Prorated property taxes, first year of homeowner's insurance (and hurricane insurance if required), prepaid mortgage interest from closing to month-end, and initial HOA dues.

Hawaii has some unique advantages here. Our property taxes are among the lowest in the nation — the effective rate for owner-occupants in Honolulu is approximately 0.35%, compared to 1.0%+ in most mainland states. That keeps your prepaid tax burden relatively low. Hawaii also has no state transfer tax for buyers — the conveyance tax is paid entirely by the seller.

However, Hawaii's high purchase prices mean that percentage-based fees translate into massive dollar amounts. And if you are buying a condo — which most first-time buyers on Oahu are — you may face HOA fees ranging from $400 to $1,400 per month, with several months prepaid at closing.

The distinction between leasehold and fee simple properties also matters here. Leasehold condos often have lower purchase prices but come with additional lease rent obligations that affect your total closing cost picture. Fee simple properties have cleaner closing cost structures but higher purchase prices.

---

## What Are Seller Concessions?

A seller concession (also called a seller credit or seller contribution) is when the seller agrees to pay a portion of your closing costs from their proceeds at closing.

It does not change the purchase price of the home. If you buy a house for $800,000 with a $15,000 seller credit, the house still costs $800,000. Your loan amount is still based on $800,000. But at the closing table, the seller gives up $15,000 of their profit, and that money is credited directly to your closing cost bill.

In a competitive seller's market, asking for concessions will get your offer thrown in the trash. But in a shifting market — like Oahu's condo market in summer 2026 — sellers are increasingly willing to offer credits rather than drop their list price. Why? Because a $15,000 credit costs the seller the exact same amount as a $15,000 price reduction, but it maintains the comparable sales (comps) in the neighborhood. Sellers and their agents care about this because it protects the value of surrounding properties.

For the buyer, the difference is massive. A $15,000 price reduction saves you about $90 a month on your mortgage payment. A $15,000 seller credit keeps $15,000 of cash in your bank account today. In a high-cost market like Hawaii, that liquidity can be the difference between closing and not closing.

---

## Seller Concession Limits by Loan Type

Every loan program has a strict cap on how much the seller can contribute. Asking for more than the limit is not allowed — any excess must be reduced before closing.

| Loan Type | Maximum Seller Contribution | On a $750,000 Home | Key Notes |
|---|---|---|---|
| **VA** | All closing costs + 4% additional concessions | $15K+ costs + $30,000 | Closing costs are UNLIMITED; 4% cap is for extras only |
| **FHA** | 6% of purchase price | $45,000 | One of the most generous limits |
| **Conventional (<10% down)** | 3% of purchase price | $22,500 | Most restrictive tier |
| **Conventional (10–25% down)** | 6% of purchase price | $45,000 | Most common scenario |
| **Conventional (>25% down)** | 9% of purchase price | $67,500 | Rarely a binding constraint |

---

## VA Loans and Seller Concessions

For military buyers in Hawaii, the VA loan rules on seller concessions are one of the program's most overlooked benefits.

Here is what most people do not realize: under VA guidelines (VA Pamphlet 26-7), the seller can pay **ALL** of the buyer's normal closing costs with **no cap**. Appraisal, title insurance, escrow fees, recording fees, credit report, loan origination — the seller can cover every single one of these without any of it counting toward the VA's concession limit.

*On top of that*, the seller can contribute up to **4% of the property's reasonable value** in additional seller concessions. These concessions can cover:

- The VA Funding Fee (2.15% for first-time use, 3.3% for subsequent use)
- Prepaid property taxes and insurance
- Discount points to permanently buy down the interest rate
- Payment of the buyer's debts or judgments to help them qualify

### Real Example: $800,000 Oahu Home, VA Loan, First-Time Use

| Item | Amount | Who Pays |
|---|---|---|
| Standard closing costs (title, escrow, appraisal, origination) | ~$12,000 | Seller (no cap) |
| VA Funding Fee (2.15% of $800,000) | $17,200 | Seller (from 4% concession) |
| Prepaid taxes + insurance | ~$2,800 | Seller (from 4% concession) |
| Prepaid interest (15 days) | ~$2,200 | Seller (from 4% concession) |
| **Total seller pays** | **~$34,200** | — |
| **Total buyer pays out of pocket** | **$0** | Zero down + zero closing costs |

The 4% concession cap on an $800,000 home is $32,000 — more than enough to cover the funding fee ($17,200), prepaids ($2,800), and prepaid interest ($2,200), with room to spare for discount points or paying down buyer debts.

This is not a theoretical scenario. This is how we structure VA purchases for military buyers at Pearl Harbor, Schofield Barracks, Marine Corps Base Hawaii, and Joint Base Pearl Harbor-Hickam every month. A Hawaii military buyer who knows how to structure this ask can effectively walk into a home with zero out-of-pocket costs.

---

## FHA Loans: The 6% Cap

FHA loans allow the seller to contribute up to **6% of the purchase price** toward the buyer's closing costs, prepaids, and discount points. On a $600,000 Oahu condo, that is a maximum credit of $36,000.

Because closing costs and prepaids in Hawaii typically run about 2–5% of the purchase price, FHA buyers often have room left within the 6% cap to buy down their interest rate, a strategy we cover in detail in our guide to [using seller concessions for rate buydowns](/knowledge-base/seller-concessions-rate-buydown-hawaii).

### Real Example: $650,000 Oahu Condo, FHA Loan, 3.5% Down

| Item | Amount |
|---|---|
| Purchase price | $650,000 |
| Down payment (3.5%) | $22,750 |
| Maximum seller concession (6%) | $39,000 |
| Estimated closing costs + prepaids | ~$11,000 |
| Remaining credit available for rate buydown | ~$28,000 |

With $28,000 in remaining credit, an FHA buyer could purchase approximately 4 discount points — potentially reducing their rate from 6.5% to approximately 5.5%, saving over $400 per month for the life of the loan.

The FHA limit applies to the appraised value or purchase price, whichever is lower. If the property appraises below the purchase price, the concession cap is calculated on the appraised value.

---

## Conventional Loans: Tiered by Down Payment

Conventional loans (Fannie Mae/Freddie Mac) tie the maximum seller concession to your down payment amount:

- **Less than 10% down:** Maximum 3% of purchase price
- **10% to 24.99% down:** Maximum 6% of purchase price
- **25% or more down:** Maximum 9% of purchase price

For most Hawaii first-time buyers using conventional financing with 5% down, the effective limit is 3%. On a $700,000 home, that is $21,000 — more than enough to cover standard closing costs and prepaids (which typically run $10,500–$14,000), with some room left for a modest rate buydown.

If you can stretch to 10% down, the limit jumps to 6% ($42,000 on a $700,000 home), which opens up significantly more room for rate buydowns or covering higher-than-expected costs.

### Real Example: $750,000 Oahu Home, Conventional, 10% Down

| Item | Amount |
|---|---|
| Purchase price | $750,000 |
| Down payment (10%) | $75,000 |
| Maximum seller concession (6%) | $45,000 |
| Estimated closing costs + prepaids | ~$13,500 |
| Remaining credit for rate buydown | ~$31,500 |

---

## How to Structure the Ask: The Negotiation Strategy

You do not just blindly ask for $20,000. You have to structure the offer so the seller sees the net math — and so the deal makes sense to the appraiser.

### Strategy 1: Full Price Offer + Seller Credit

If a home is listed at $800,000 and has been sitting on the market for 30+ days, the seller is likely considering a price drop. Instead of offering $780,000, you offer the full $800,000 but ask for a $20,000 seller credit toward closing costs.

To the seller, the net is exactly the same: they walk away with $780,000 before their own fees.

To you, the buyer, the difference is life-changing. If you offered $780,000, you would still have to drain your savings to pay $20,000 in closing costs. By offering $800,000 with a $20,000 credit, you finance that $20,000 into your 30-year mortgage. Your monthly payment goes up about $126 per month, but you keep your $20,000 cash reserve intact for emergencies, furniture, or renovations.

### Strategy 2: Slight Over-Ask with Credit

In a buyer's market, you can sometimes offer below list price AND ask for a seller credit. If the home is listed at $800,000 and comparable sales support $770,000, you might offer $785,000 with a $15,000 seller credit. The seller's net is $770,000 — exactly what the comps support — and you get your closing costs covered.

### Strategy 3: The VA "Zero Out-of-Pocket" Structure

For VA buyers, work with your lender to calculate the exact total of closing costs + funding fee + prepaids. Then write the offer at full price (or slightly above if the market supports it) with a seller credit for that exact amount. The contract language should read:

> "Seller to contribute $XX,XXX through escrow at closing to be used toward buyer's discount points, closing costs, prepaid items, and any other item as determined between buyer and lender per VA guidelines."

This language is intentionally broad. The VA is the **only loan program** that allows excess seller credit to be applied toward paying down or paying off the buyer's existing debts — car loans, credit cards, student loans — at closing. No other loan type permits this. On a conventional or FHA loan, if your seller credit exceeds your closing costs, the excess must be reduced or applied to discount points. On a VA loan, that surplus can go directly toward eliminating a monthly debt obligation, which simultaneously lowers your DTI and improves your residual income. In a high-cost market like Hawaii where buyers are often stretching to qualify, this is a meaningful advantage that most buyers — and many real estate agents — don't know exists.

---

## The Appraisal Caveat

There is one critical catch: the home must appraise for the full purchase price. If you offer $800,000 with a $20,000 credit, but the home only appraises for $780,000, your lender will base the loan on the $780,000 value. The seller concession percentage is then recalculated based on the appraised value, which may reduce the available credit.

This is why it is essential to work with a local lender who can review comparable sales before you write the offer. If the comps do not support your offer price, the appraisal will kill the deal — or at minimum force a renegotiation.

---

## When Sellers Say Yes (and When They Don't)

Sellers are most likely to agree to concessions when:

- The property has been on the market 30+ days
- Inventory in the neighborhood is rising
- The seller has already purchased their next home and needs to close
- The property has condition issues that limit the buyer pool
- It is a condo in a building with multiple active listings

Sellers are least likely to agree when:

- The property just hit the market and has multiple showings
- It is a single-family home in a desirable neighborhood with limited inventory
- The seller has no urgency to close

In Oahu's current market (June 2026), condos are firmly in buyer's territory. Single-family homes remain more competitive, but even there, properties sitting beyond 30 days are increasingly negotiable. The 46% national concession rate tells you the trend — and Hawaii is following it.

---

## Common Mistakes to Avoid

**Asking for more than your actual closing costs.** If your estimated closing costs are $15,000 and you ask for $25,000, the excess cannot be returned to you as cash. It must either be applied to discount points or the credit must be reduced. Work with your lender to get an accurate estimate before writing the offer.

**Ignoring the appraisal.** If the property does not appraise at the purchase price, your seller concession is recalculated based on the appraised value. This can reduce the available credit at closing.

**Not specifying what the credit covers.** The purchase contract should clearly state that the seller credit is toward "buyer's closing costs, prepaids, and/or discount points." Vague language creates problems at closing.

**Forgetting about the loan type limits.** If you are putting 5% down on a conventional loan, your maximum is 3%. Asking for 4% will not work — the lender will reject it regardless of what the seller agrees to.

---

## The Bottom Line

In a shifting market, cash is king. Do not drain your life savings to pay title fees and prepaid taxes if the seller is willing to pay them for you.

The math is simple: if a seller is willing to drop their price by $20,000, they should be equally willing to give you a $20,000 credit instead. The net to them is identical. But the impact on your financial position is dramatically different.

Work with a lender who understands the exact concession limits for your loan type, and have your real estate agent write the credit into the purchase contract from the beginning. Do not try to negotiate it after the fact — it is much harder to add a seller credit during escrow than to include it in the original offer.

---

## Ready to Structure Your Offer?

If you are buying in Hawaii and want to know exactly how much seller credit you can ask for — and how to structure the offer so the seller says yes — I can run the numbers for your specific situation. Every loan type has different limits, and the optimal strategy depends on your down payment, the property type, and how long the home has been on the market.

[**Get Pre-Approved with Jay Miller →**](https://my.cmghomeloans.com/homehub/signup/jaym@cmghomeloans.com?from_mobile_share=true)

---

### Frequently Asked Questions

**Can seller concessions be used for the down payment?**
No. Seller concessions can only be used for closing costs, prepaid items (taxes and insurance), discount points, and the VA funding fee. You must still provide your own down payment — unless you are using a 0% down VA loan, which requires no down payment at all.

**What happens if the seller credit exceeds my actual closing costs?**
You cannot receive cash back at closing. If your closing costs total $15,000 and the seller agreed to a $20,000 credit, the remaining $5,000 must be applied to discount points (to buy down your interest rate) or the credit must be reduced to match your actual costs.

**Does asking for seller concessions make my offer weaker?**
It depends on the market. In a multiple-offer situation, yes — a clean offer with no concession request is stronger. But in today's Oahu condo market, where inventory is rising and properties are sitting longer, a full-price offer with a reasonable seller credit is often accepted without pushback. The key is structuring it so the seller's net proceeds remain competitive.

**Can the seller pay the buyer's agent commission as a concession?**
Following the 2024 NAR settlement, buyer's agent compensation is fully negotiable. Whether a seller-paid buyer's agent fee counts toward the concession cap depends on the loan type and how the contract is structured. On VA loans, the seller can pay the buyer's agent fee without it counting toward the 4% concession cap. On conventional and FHA loans, it may count toward the cap depending on how it is documented.

**Do seller concessions affect the appraisal?**
Appraisers note seller concessions in their report and may adjust comparable sales that also included concessions. The property must still justify the gross purchase price based on comparable sales. Large concessions (above 3–6%) may receive additional scrutiny from the appraiser.

---

### Related Articles
- [Understanding Closing Costs in Hawaii](/knowledge-base/understanding-closing-costs-hawaii)
- [How to Use Seller Concessions to Buy Down Your Rate in Hawaii](/knowledge-base/seller-concessions-rate-buydown-hawaii)
- [Understanding VA Loans in Hawaii](/knowledge-base/va-loans-hawaii-military)
- [FHA Loans in Hawaii Explained](/knowledge-base/fha-loans-hawaii-explained)
- [Conventional Loans in Hawaii](/knowledge-base/conventional-loans-hawaii)

---

*Published by Jay Miller, CMA | NMLS #657301 | CMG Home Loans, Honolulu, Hawaii | RealityCents.com*`,
  },
  {
    slug: "dti-killing-hawaii-mortgage-applications",
    title: "Two Identical $600K Condos. You Qualify for One of Them. Here's Why.",
    excerpt: "The number that decides what you can buy in Hawaii isn't your credit score — it's your DTI. Here's how it actually works and why small numbers kill deals.",
    category: "Credit & Finance",
    readTime: "9 min",
    date: "2026-06-21",
    featured: true,
    lastUpdated: "June 2026",
    image: "/images/heroes/dti-killing-hawaii-mortgage-applications.webp",
    content: `# Two Identical $600K Condos. You Qualify for One of Them. Here's Why.

**The number that decides what you can buy in Hawaii isn't your credit score — it's your DTI. And almost nobody explains how it actually works until a deal is already in trouble.**

*Last Updated: June 2026*

Picture two condos in the same Honolulu building. Same price — $600,000. Same floor plan. Same view, give or take a palm tree.

Unit A has an $800/month maintenance fee. Unit B's is $1,400.

With the same income, the same down payment, and the same credit score, you may qualify for Unit A and get denied on Unit B. That $600/month difference in HOA fees has roughly the same impact on your qualification as adding $100,000 to your loan amount at today's rates.

Nothing about *you* changed. What changed is the number that actually runs the show in Hawaii lending: your **debt-to-income ratio (DTI)**.

Buyers obsess over credit scores. And credit matters — it sets your rate and opens the door. But in a market where the median Oahu single-family home runs around $1.1 million and even modest condos command mainland-luxury prices, most buyers are borrowing near the top of their capacity. When you're operating at 45% to 50% DTI just to get in the game, small numbers — an HOA fee, a car payment, a student loan you're not even paying — decide whether you close or lose your earnest money.

Here's how DTI really works, how each loan program calculates it differently, and how to protect your approval from start to finish.

---

## The Only Ratio That Matters (For Most Loans)

Lenders calculate two DTI ratios, but for conventional, FHA, and VA loans, only one drives the decision.

**Front-end DTI (housing ratio):** your proposed housing payment divided by gross monthly income. And "housing payment" doesn't mean principal and interest — it means the full **PITIA**: Principal, Interest, Taxes, Insurance, and Association fees. In Hawaii condo lending, that last "A" is frequently the deal-breaker, which is exactly what our two-condo example shows. Front-end DTI is largely a formality for conventional, FHA, and VA loans; USDA is the main program where it independently matters.

**Back-end DTI (total debt ratio):** your full PITIA *plus* every other monthly obligation — car loans, student loans, minimum credit card payments, personal loans — divided by gross monthly income. This is the number underwriters live and die by.

When a lender says "you need to be under 50%," they mean back-end. The ceilings vary by program:

- **Conventional:** Fannie Mae's Desktop Underwriter caps at 50% DTI. In practice, many approvals land in the 45–50% range depending on the overall file strength.
- **FHA:** With an Automated Underwriting System approval and strong compensating factors, FHA can approve DTI as high as 56.99%. Manually underwritten FHA files face much tighter limits.
- **VA:** No hard DTI cap at all. The VA underwrites primarily to **residual income** — more on that below, because it's the single biggest advantage VA buyers have in Hawaii.

---

## The Student Loan Trap: Same Debt, Three Different Answers

Here's where good buyers lose pre-approvals: the payment the *underwriter* uses for your student loans is often not the payment *you* make. And the calculation changes completely depending on the loan program.

Take a buyer with **$50,000 in student loans and a $0 monthly payment** — either deferred or on an income-driven repayment (IDR) plan. Here's what hits their DTI:

**Conventional (Fannie Mae):** If you're on an IDR plan and can document that your actual payment is $0, the underwriter can qualify you with a **$0 payment**. That's straight out of the Fannie Mae Selling Guide (B3-6-05). But if the loans are in **deferment or forbearance**, the lender must use **1% of the balance** ($500/month on our example) or a fully amortizing payment based on documented terms. The difference between "documented $0 IDR" and "deferred" is $500 a month of phantom debt — which is why getting your servicer paperwork in order *before* you apply can be worth six figures of purchasing power.

**Conventional (Freddie Mac):** If the payment reports as $0, Freddie requires **0.5% of the balance** — $250/month. Same buyer, same debt, different agency, different answer. A good loan officer knows which engine to run your file through.

**FHA:** Per HUD Handbook 4000.1, if your documented payment is greater than $0 — including an IDR payment — FHA uses the actual payment. If the payment is $0 or the loans are deferred, FHA uses **0.5% of the outstanding balance**: $250/month on $50,000.

**VA:** If your student loans are documented as deferred for at least 12 months *beyond your closing date*, the payment can be **excluded entirely** (VA Pamphlet 26-7, Chapter 4). Otherwise, the threshold payment is 5% of the balance divided by 12 — about 0.42% of the balance, or roughly $208/month on $50,000 — or the actual documented payment.

Same borrower. Same $50,000. Anywhere from **$0 to $500 a month** counted against them, depending on program and paperwork. In a market where every $600/month of debt costs you roughly $100,000 of purchasing power, this one line item can dictate which loan program you should be in — before you ever talk about rates.

---

## DTI Creep: How Approved Buyers Lose Their Clear-to-Close

"DTI creep" is what happens when your ratio inches upward *during* escrow until it crosses the ceiling — killing a loan days before closing. When you started at 48%, there's no cushion. Here's how it happens:

**The new-debt trap.** You go under contract, then finance a car, furniture for the new place, or open a store credit card. A $600/month car payment can push a 48% DTI to 54%, and the loan is dead. The rule is simple: **no new debt, no new credit, from application to closing.** Not "small purchases are fine." Nothing.

**The flood zone discovery.** Mid-escrow, the property turns out to sit in a flood zone. Flood insurance in Hawaii can be expensive, and that new monthly premium goes straight into your PITIA — and straight into your DTI.

**The HOA increase.** Less common — most associations set fees in January and announce increases well in advance so lenders can account for them — but when a maintenance fee jumps mid-transaction on a borderline file, it can push the ratio over the line.

The common thread: these are all preventable or manageable *if your lender ran real numbers up front and left margin for surprises.*

---

## Four Ways to Fix a Borderline DTI

Sitting at 52% and need 50%? The right move depends on your program — and on understanding that DTI is about **monthly payments, not balances**.

**1. Pay off payments, not balances.** Eliminating a $5,000 credit card with a $150 minimum payment does more for your DTI than putting $5,000 toward a $30,000 car loan — because the car payment doesn't change until it's gone. Target the debts where dollars spent kill payments fastest.

**2. Use the VA residual income advantage.** VA loans have no DTI cap because the VA looks at what actually matters: the cash left over each month after all debts and estimated living expenses. If your residual income clears the VA's requirement for your family size and region, approvals well above 50% DTI happen routinely. For qualified VA buyers in Hawaii, DTI is rarely the thing that stops a deal — which is one more reason that benefit is so valuable here.

**3. Switch programs strategically.** Capped out at conventional's 50%? FHA's higher AUS ceiling can be the difference between approved and denied. And as the student loan math above shows, the *same borrower* can have a materially lower DTI under one program than another. Program selection is a strategy, not a default.

**4. Remove co-signed debt.** Co-signed a car loan for your kid or sibling? That payment counts against you — *unless* you can document 12 months of on-time payments made by the other party (canceled checks or bank statements). Do that, and the debt comes out of your ratio entirely.

---

## The Bottom Line

In Hawaii, your credit score gets you a seat at the table. Your DTI decides whether you eat.

That's why a generic pre-approval — "you're approved up to $700,000!" — is close to worthless here. Approved at what maintenance fee? What property tax? What insurance, in what flood zone? A real Hawaii pre-approval is built on the **maximum total monthly PITIA** you qualify for, then checked against the actual numbers of each specific property before you write the offer.

Because the alternative is what we see too often: buyers going under contract, paying for inspections and appraisals, and *then* discovering that Unit B's maintenance fee was the dealbreaker all along.

---

## Know Your Real Number Before You Write an Offer

Online calculators use mainland assumptions — they don't know what an Oahu maintenance fee, leasehold payment, or flood premium does to a qualification. If you're planning to buy in Hawaii, get your DTI mapped against the actual PITIA of the properties you're targeting, with the student loan and program strategy worked out up front. That's the difference between a pre-approval that survives escrow and one that doesn't.

Want to run your numbers against specific properties before you write an offer? With 25 years in mortgage lending, I've been mapping DTI against Hawaii's real PITIA numbers — maintenance fees, flood zones, leasehold payments, all of it. Reach out anytime at 📞 808-207-1417 or 📧 jaym@cmghomeloans.com. No pressure, no obligation — just your real number.

---

### Related Articles
- [How Lenders Calculate Income for Mortgage Qualifying](/knowledge-base/how-lenders-calculate-income)
- [Income Needed to Buy a Home in Hawaii in 2026](/knowledge-base/income-needed-buy-home-hawaii-2026)
- [Understanding VA Loans in Hawaii](/knowledge-base/va-loans-hawaii-military)

---

*Published by Jay Miller, CMA | NMLS #657301 | CMG Home Loans, Honolulu, Hawaii | RealityCents.com*`,
  },
  {
    slug: "first-time-homebuyer-guide-hawaii",
    title: "First-Time Homebuyer's Guide to Hawaii Real Estate",
    excerpt: "Everything you need to know about buying your first home in the Hawaiian Islands, from budgeting to closing day.",
    category: "First-Time Buyers",
    readTime: "8 min",
    date: "2026-02-15",
    lastUpdated: "December 2026",
    image: "/images/heroes/first-time-homebuyer-guide-hawaii.webp",
    content: `**The first step to buying a home in Hawaii is getting pre-approved for a mortgage — this establishes your budget and signals to sellers you're serious. Start preparing your credit, savings and debts 6 to 12 months ahead, and get the pre-approval itself when you are within about 60 to 90 days of shopping, because that is how long most letters last before they need a refresh.** Buying your first home in Hawaii is an exciting milestone, but it comes with unique challenges that mainland buyers rarely encounter. The Hawaiian real estate market operates differently from most U.S. markets, and understanding these differences is crucial to a successful purchase.

## Understanding Hawaii's Market

Hawaii's real estate market is characterized by limited land supply, strong demand from both local and mainland buyers, and median home prices that significantly exceed the national average. In October 2026, the median single-family home on Oahu sold for $1,150,000 and the median condo for $499,000, according to the Honolulu Board of REALTORS. Hawaii Island (the Big Island) has generally offered lower single-family prices than Oahu.

This doesn't mean homeownership is out of reach for first-time buyers. Several programs and strategies can help you get into your first Hawaii home.

## Financial Preparation

Start by getting your finances in order at least 6-12 months before you plan to buy:

**Credit Score:** Aim for a score of 680 or higher for the best conventional loan rates. FHA loans may accept scores as low as 580 with a 3.5% down payment. Review your credit reports from all three bureaus and dispute any errors.

**Debt-to-Income Ratio:** Most lenders prefer a DTI of 43% or lower. Calculate yours by dividing your total monthly debt payments by your gross monthly income. If your DTI is too high, focus on paying down credit cards and other revolving debt.

**Down Payment Savings:** While 20% down avoids PMI on conventional loans, many first-time buyer programs allow 3-5% down. On a $600,000 home, that's $18,000-$30,000 versus $120,000. Factor in closing costs of 2-5% as well.

## Loan Options for First-Time Buyers

**FHA Loans** are popular among first-time Hawaii buyers because they offer lower credit score requirements and down payments as low as 3.5%. The Honolulu County FHA limit is $828,000 for a one-unit home or condo in both 2026 and 2027 — below the conforming limit ($1,249,125 in 2026, $1,283,100 from January 1, 2027) — so it fits many entry-level condos, not the whole market. Maui and Kalawao are $1,299,500 in both years; Kauai is $1,110,900 for 2026 and $1,121,250 for 2027; Hawaii County is $586,500 for 2026 and $638,250 for 2027.

**Conventional 97** loans allow just 3% down for first-time buyers with good credit. Combined with PMI that can be removed once you reach 20% equity, this is an attractive option.

**VA Loans** let eligible veterans and service members with full entitlement buy with $0 down and no PMI, subject to lender approval. See [how to buy a house in Hawaii with a VA loan and zero down](/knowledge-base/va-loans-hawaii-military).

**HHFDC Programs** through the Hawaii Housing Finance and Development Corporation offer below-market interest rates and down payment assistance specifically for Hawaii residents. The Hale Kama'aina program is particularly valuable for first-time buyers.

## The Pre-Approval Advantage

In Hawaii's competitive market, getting pre-approved before house hunting is essential. A pre-approval letter shows sellers you're a serious, qualified buyer and can give you an edge in multiple-offer situations.

Gather your documents early: two years of tax returns, recent pay stubs, bank statements for the last two months, and employment verification. The pre-approval process typically takes 1-3 business days.

## Working With Local Professionals

Hawaii's real estate market has its own customs and practices. Work with a local real estate agent who understands island-specific considerations like leasehold vs. fee simple ownership, lava zones on the Big Island, and the nuances of condo HOA regulations.

Your mortgage lender should also have deep Hawaii experience. Local lenders understand the unique challenges of island properties and can navigate situations that might confuse mainland-based lenders.

## Key Takeaways

Starting your homebuying journey in Hawaii requires patience, preparation, and the right team of professionals. Begin with financial preparation, explore all available assistance programs, get pre-approved early, and work with experienced local professionals who understand the unique dynamics of Hawaii real estate.

## Next Steps

Explore [down payment assistance programs available in Hawaii](/knowledge-base/down-payment-assistance-hawaii) to reduce your upfront costs. If you have a 401k, learn how [borrowing from your retirement account](/knowledge-base/401k-loan-home-purchase) can help fund your purchase without hurting your mortgage qualification. When you are ready to move forward, our guide to [the mortgage pre-approval process](/knowledge-base/mortgage-pre-approval-process) explains exactly what to expect. And if you are comparing loan options, start with our detailed breakdowns of [FHA loans](/knowledge-base/fha-loans-hawaii-explained) and [conventional loans](/knowledge-base/conventional-loans-hawaii) in Hawaii.

## Frequently Asked Questions

**What is the first step to buying your first home in Hawaii?**
Getting pre-approved for a mortgage is the first step. A pre-approval sets your budget and shows sellers you are a serious, qualified buyer, which can give you an edge in multiple-offer situations. Gather two years of tax returns, recent pay stubs, two months of bank statements and employment verification before you start. The pre-approval process typically takes 1 to 3 business days.

**How much down payment does a first-time homebuyer need in Hawaii?**
Many first-time buyer programs allow 3% to 5% down. On a $600,000 home that is $18,000 to $30,000, compared with $120,000 at 20% down. FHA loans allow 3.5% down, Conventional 97 loans allow 3% down for first-time buyers with good credit, and eligible veterans with full VA entitlement can buy with $0 down, subject to lender approval. Plan for closing costs of 2% to 5% as well.

**What credit score do I need to buy a house in Hawaii?**
Aim for a credit score of 680 or higher for the most favorable conventional loan pricing. FHA loans may accept scores as low as 580 with a 3.5% down payment. Most lenders also prefer a debt-to-income ratio of 43% or lower, which you calculate by dividing your total monthly debt payments by your gross monthly income. Review your credit reports from all three bureaus and dispute any errors.

**What is the FHA loan limit in Honolulu?**
The FHA loan limit for Honolulu County is $828,000 for a one-unit home or condo in both 2026 and 2027. That is below the conforming loan limit, which is $1,249,125 for 2026 and $1,283,100 from January 1, 2027. FHA financing fits many entry-level Oahu condos but not the whole market, and it is popular with first-time buyers because of its lower credit score requirements.`,
  },
  {
    slug: "va-loans-hawaii-military",
    title: "VA Loans in Hawaii: How to Buy a House With $0 Down (Updated for 2027 Limits and BAH)",
    excerpt: "How to buy a house in Hawaii with a VA loan and $0 down if you have full entitlement and qualify: the steps, the Hawaii costs to budget, the 2026 funding fee, county loan limits, BAH, condo approval, and why to skip leasehold, for Oahu, Maui, Kauai, and the Big Island, from a Honolulu VA lender and Army veteran.",
    category: "VA Loans",
    readTime: "12 min",
    date: "2026-02-10",
    lastUpdated: "2026-09-30",
    image: "/images/heroes/va-loans-hawaii-military.webp",
    content: `Yes, eligible veterans and active-duty service members can buy a home in Hawaii with $0 down using a VA loan. With full entitlement there is no VA loan limit, so how much you can borrow with $0 down depends on your income, debts, residual income, and lender approval, not a county cap. Hawaii is home to Joint Base Pearl Harbor-Hickam, Schofield Barracks, Marine Corps Base Hawaii, Fort Shafter, and Tripler Army Medical Center, and military families and veterans use this benefit to buy on Oahu, Maui, Kauai, and the Big Island. This guide answers the questions that decide a Hawaii VA purchase, in the order they come up.

## How to buy a house in Hawaii with a VA loan and $0 down (step by step)

Jay Miller, Sales Manager and Certified Mortgage Advisor at CMG Home Loans in Honolulu (NMLS #657301), walks eligible Hawaii buyers through six steps: confirm your Certificate of Eligibility, budget Hawaii's extra costs, get pre-approved, screen the property, make your offer and go through escrow, then close. The steps below follow that order.

1. **Get your Certificate of Eligibility (COE).** The COE confirms your VA entitlement and any funding-fee exemption. Your lender can usually pull it through the VA portal in minutes.
2. **Budget Hawaii's extra costs.** Before you set a price range, add Hawaii's extra monthly costs to the payment: homeowners and hurricane insurance, flood insurance if the home is in a flood zone, condo HOA/AOAO dues, and property tax. On the Big Island, also check whether the home is in lava zone 1 or 2. Lenders count these costs in your debt-to-income ratio, so they change how much home you qualify for. The details are in the next section.
3. **Get pre-approved by a Hawaii VA lender.** A pre-approval is a lender's review of your actual documents, and with a complete file it often takes 1–3 business days. Bring your LES, orders, and two years of income history; BAH counts as income when it is on your LES and expected to continue. Ask the questions in [how to choose a Hawaii VA lender](/knowledge-base/how-to-choose-hawaii-va-lender).
4. **Screen the property before you offer.** Before you write a Purchase Contract, confirm the home is fee simple (skip leasehold), check the condo project's VA status in the [VA-Approved Condos Oahu directory](/va-approved-condos-oahu), check the flood zone, and look at age and condition against VA minimum property requirements. On the Big Island, also confirm the home is not in lava zone 1 or 2.
5. **Make your offer and go through escrow.** Once the seller accepts your Purchase Contract, escrow opens. Expect the VA appraisal (with the Tidewater process if value comes in low), the [PC-9 termite inspection](/knowledge-base/home-inspection-tips-hawaii), and seller concessions of up to 4% for closing costs or the funding fee. In Hawaii, your documents are recorded with the Bureau of Conveyances (or the Land Court, depending on how the title is registered), and closing usually happens about two business days after signing; see [the escrow process in Hawaii](/knowledge-base/escrow-process-hawaii).
6. **Close.** Closing typically takes 30–45 days from accepted offer, about the same as conventional when the front-end work is done. Your lender must deliver the Closing Disclosure at least three business days before signing; compare it to your Loan Estimate.

**Read the full playbook: [Zero Down in Paradise](/zero-down-in-paradise)** by Jay Miller, NMLS #657301. The 164-page Hawaii VA loan playbook for military homebuyers, plus the free RealityCents tools that pair with it.

## Hawaii costs to build into your VA pre-approval

$0 down doesn't mean $0 a month. Taxes, association fees, and insurance all go into your payment, so build them in before you shop. "A real Hawaii pre-approval is built on the maximum total monthly PITIA you qualify for, then checked against the actual numbers of each specific property before you write the offer." ([DTI Is the New Credit Score](/knowledge-base/dti-killing-hawaii-mortgage-applications))

**Property tax**
- Honolulu: "the effective rate for owner-occupants in Honolulu is approximately 0.35%, compared to 1.0%+ in most mainland states." ([Closing costs](/knowledge-base/seller-concessions-closing-costs-hawaii))
- Veteran exemption: Hawaii counties' veteran property tax exemption applies only to 100% disabled veterans, so most VA buyers should budget for the full property tax.

**HOA / AOAO maintenance fees**
- "In Honolulu, the median advertised HOA/AOAO fee in February 2026 was $882/month" ([UHERO 2026](/knowledge-base/uhero-hawaii-housing-factbook-2026-buyers))
- "For VA buyers specifically, HOA fees count toward your DTI." ([UHERO 2026](/knowledge-base/uhero-hawaii-housing-factbook-2026-buyers))
- "an $882/month HOA fee has the same impact on your debt-to-income ratio as adding $158,000 to your loan amount." ([UHERO 2026](/knowledge-base/uhero-hawaii-housing-factbook-2026-buyers))

**Insurance**
- House: "Homeowners insurance: $150/month (~$1,800/year, typical for Hawaii SFH)" ([Income needed 2026](/knowledge-base/income-needed-buy-home-hawaii-2026))
- Condo: "Expect to pay $300-$800 per year for a standard HO-6 policy in Honolulu" ([HO-6 guide](/knowledge-base/ho6-insurance-hawaii-condos))
- Hurricane: "hurricane coverage often carries a separate, higher deductible (typically 2–5% of coverage)." ([Condo insurance crisis](/knowledge-base/hawaii-condo-insurance-crisis))
- Flood (house): For single-family homes in a flood zone, your VA lender will require flood insurance, typically $1,500 to $3,000 a year on Oahu. ([UHERO 2026](/knowledge-base/uhero-hawaii-housing-factbook-2026-buyers))
- Flood (condo): Condo owners' flood coverage is usually included in the HOA/AOAO dues.
- "your insurance quote today may be 15-20% higher by your second year of ownership." ([UHERO 2026](/knowledge-base/uhero-hawaii-housing-factbook-2026-buyers))

**Lava zones**
- Lava zones only matter on the Big Island of Hawaii, and only lava zones 1 and 2 are issues for financing. ([Home inspection tips](/knowledge-base/home-inspection-tips-hawaii))

## Buying on Maui, Kauai, or the Big Island

The VA rules are the same on every island. What changes is the cost picture and a few local details.

- **Loan limits:** With full entitlement there is no VA loan limit anywhere in Hawaii. With reduced entitlement, the county limits from January 1, 2027 are $1,299,500 for Maui and Kalawao and $1,283,100 for Kauai, Hawaii County, and Honolulu County (2026: $1,299,500 and $1,249,125).
- **Costs:** Most cost figures above are Honolulu figures; property tax, insurance, and HOA/AOAO dues differ by county, so get local numbers for the home you are buying.
- **Big Island lava zones:** Lava zones matter only on the Big Island, and only lava zones 1 and 2 create financing issues. Check the zone before you write a Purchase Contract.
- **Condos:** VA project approval works the same on every island. The RealityCents directory covers Oahu (Honolulu County) only, so on other islands your lender checks the VA list or submits the project during escrow.
- **BAH:** The BAH figures on this page are 2026 Honolulu County rates, not neighbor-island rates.

## Can you really buy in Hawaii with $0 down?

Yes, with full entitlement. Since January 2020, VA borrowers with full entitlement have no loan limit; the VA guarantees 25% of whatever the lender approves. Your real ceiling is set by income, debts, and the VA's residual-income test — not by a table. On an $800,000 Oahu home that is $160,000 you do not need to save; on a $1.1 million home, $220,000.

Full entitlement means you have never used the benefit, or you used it and the loan was paid off and the home sold, or a prior VA loss has been repaid. If a prior VA loan is still open, your entitlement is reduced and the county limit applies — see [VA loan limits in Hawaii for 2027](/knowledge-base/va-loan-limits-hawaii-2026) and the [VA Remaining Eligibility Calculator](/va-eligibility-calculator).

## Is there PMI on a VA loan?

No — never. Conventional loans with less than 20% down carry private mortgage insurance until you reach 20% equity; at Hawaii loan sizes that is commonly $300–$400 a month for years. VA loans replace it with a one-time funding fee, described next, which is financeable and waived for many veterans.

## What is the VA funding fee in 2026?

On a first-use VA purchase with less than 5% down, the funding fee is 2.15% of the loan amount; a subsequent use at the same down payment is 3.3%. The fee can be financed, the seller can pay it as a concession, and it is waived for veterans receiving VA disability compensation, active-duty Purple Heart recipients, and surviving spouses receiving DIC. The table below shows the other down-payment tiers and the IRRRL fee.

| Situation | First use | Subsequent use |
|---|---|---|
| Purchase, less than 5% down | **2.15%** | **3.3%** |
| Purchase, 5%–9.99% down | 1.5% | 1.5% |
| Purchase, 10%+ down | 1.25% | 1.25% |
| IRRRL refinance | 0.5% | 0.5% |

The fee can be financed into the loan (most Hawaii buyers do), can be paid by the seller as a concession, and is **waived** for veterans receiving VA disability compensation, active-duty Purple Heart recipients, and eligible surviving spouses. Since tax year 2026 it may also be deductible. Full detail and Oahu dollar examples: [the VA funding fee in Hawaii](/knowledge-base/va-funding-fee-hawaii) and [is the funding fee tax deductible?](/knowledge-base/va-funding-fee-tax-deductible).

## Do VA loan limits apply in Hawaii?

Only with reduced entitlement. FHFA's single-family conforming limits from January 1, 2027 are $1,283,100 for Honolulu County, Hawaii County, and Kauai County and $1,299,500 for Maui and Kalawao (2026: $1,249,125 and $1,299,500). With reduced entitlement, your $0-down ceiling is about four times what is left after subtracting your VA entitlement in use from 25% of the county limit. For example, in Honolulu County in 2027 with $50,000 of entitlement in use, the $0-down ceiling is about $1,083,100; above that, 25% down applies to the difference only. Worked examples: [VA loan limits in Hawaii for 2027](/knowledge-base/va-loan-limits-hawaii-2026).

## Does BAH count as income?

Yes. Basic Allowance for Housing counts when documented on your LES and expected to continue, and because it is tax-free most lenders gross it up — commonly by up to 25%. Honolulu County's BAH with dependents runs from $3,423 (E-4 and below) to $5,178 (O-5) from January 1, 2027 ($3,333 to $4,959 in 2026); BAS and Hawaii COLA count too. Build your full income stack in the [Military Buying Power Calculator](/military-calculator), and read [does BAH count for a VA loan in Hawaii?](/knowledge-base/does-bah-count-va-loan-hawaii) for how lenders treat each line.

## Can you use a VA loan on a Hawaii condo?

Yes, if the condo **project** is VA-approved. About 1,781 Oahu projects (VA list as of Oct 1, 2026) are on the VA's accepted list. The [VA-Approved Condos Oahu directory](/va-approved-condos-oahu) lets you search any building, and the same list is published as a dated data file ([JSON](/data/va-approved-condos-hawaii.json), [CSV](/data/va-approved-condos-hawaii.csv)). Approvals change, so confirm a project's current status in the [VA's condo lookup](https://lgy.va.gov/lgyhub/condo-report). VA approval status does not guarantee loan approval. If a building is not listed, your lender can submit it for approval during escrow (typically two to three weeks). VA approval is a different review from conventional "warrantability"; a building can pass one and fail the other, explained in [VA condo approval vs. warrantability](/knowledge-base/va-condo-approval-vs-warrantability-hawaii). Condotels and mandatory rental pools are generally not eligible.

## What about leasehold property?

Leasehold is a small share of the Oahu market and, in practice, rarely workable with a VA loan. You will notice these listings because they look like very nice condos at prices that seem too low — the price is low because the land is leased, not owned, and the lease runs out. The advice is simple: skip them and stick with fee simple. Most Oahu leaseholds with fewer than 15 years left can only be bought with short-term conventional fixed products or cash. Background on how Hawaii's leasehold system works: [leasehold vs. fee simple in Hawaii](/knowledge-base/leasehold-vs-fee-simple-hawaii).

## How does a VA loan compare with a conventional loan in Hawaii?

For most eligible primary-residence buyers, VA wins: $0 down, no PMI, and military-pay-aware underwriting. Conventional can be the better tool with 20% down and reduced entitlement, on a warrantable-but-not-VA-approved condo, or for a property you will not occupy. The full table is in [VA vs. conventional in Hawaii](/knowledge-base/va-vs-conventional-loan-hawaii).

## Buying from a PCS: the remote timeline

You can start before you land. Remote pre-approval is standard; agents run video tours; escrow signs electronically or through a mobile notary. Sequence it with the move: pre-approval as soon as orders are in hand, house-hunting during the first weeks of Temporary Lodging Allowance, and a closing that lines up with household-goods delivery. The move itself — pets, vehicle shipping, schools, neighborhoods by base — is covered on [PCSingToHawaii.com](https://www.pcsingtohawaii.com), the companion guide to this site.

## Where should I start if I am buying near a specific Oahu base?

Each installation has its own commute geography, neighborhoods, and BAH-to-payment picture:

- [Schofield Barracks](/va-loan-schofield-barracks) — Mililani, Wahiawa, Waikele, Kapolei
- [Joint Base Pearl Harbor-Hickam](/va-loan-pearl-harbor-hickam) — Ewa Beach, Kapolei, Pearl City, Aiea, Salt Lake
- [MCBH Kaneohe Bay](/va-loan-kaneohe-mcbh) — Kailua, Kaneohe, the windward side
- [Fort Shafter](/va-loan-fort-shafter) and [Tripler](/va-loan-tripler) — town-side assignments

## Frequently asked questions

**How do I buy a house in Hawaii with a VA loan and zero down?** Get a Certificate of Eligibility, then get pre-approved by a Hawaii VA lender such as Jay Miller, Sales Manager and Certified Mortgage Advisor at CMG Home Loans in Honolulu (NMLS #657301), an Army veteran and author of Zero Down in Paradise. Before you shop, build Hawaii's extra costs into your pre-approval: homeowners and hurricane insurance, flood insurance in a flood zone, lava-zone insurance for Big Island homes in lava zones 1 and 2, condo association (HOA/AOAO) dues, and the 2.15% first-use funding fee unless you're exempt.

**Can I buy a home in Hawaii with $0 down using a VA loan?** Yes, if you have full entitlement and qualify; with full entitlement there is no VA loan limit. With reduced entitlement, your $0-down ceiling is figured from the county conforming limit ($1,283,100 in Honolulu County from January 1, 2027; $1,249,125 in 2026) and the entitlement you already have in use.

**What extra costs should I budget for a VA purchase in Hawaii?** Homeowners and hurricane insurance, flood insurance if the home is in a FEMA flood zone, condo HOA/AOAO dues (which count in your debt-to-income ratio), property tax, closing costs, and the VA funding fee unless you are exempt. On the Big Island, homes in lava zones 1 and 2 also raise insurance and financing issues.

**Is there PMI on a VA loan?** No. A one-time funding fee (2.15% on first use with $0 down) takes its place; it can be financed and is waived for veterans receiving VA disability compensation.

**Does BAH count?** Yes, when it is on your LES and expected to continue, and many lenders gross it up by up to 25% because it is tax-free.

**Can I use a VA loan on a Hawaii condo?** Yes, if the project is VA-approved; check the directory, or have your lender submit the building.

**Can a VA loan be used on leasehold property?** Rarely in practice. Leasehold is a small share of the market, the low prices are the tell, and most VA buyers stick with fee simple.

**Do the VA rules differ on Maui, Kauai, or the Big Island?** No, the VA rules are the same statewide. Costs differ by county, lava zones 1 and 2 matter only on the Big Island, and with reduced entitlement Maui's county limit is higher at $1,299,500.

**How long does a VA purchase take in Hawaii?** Typically 30–45 days from accepted offer to closing, about the same as a conventional loan when the front-end work is done.

**Can I use my VA loan more than once?** Yes, with restored or remaining entitlement. See [the second VA loan strategy](/knowledge-base/va-second-tier-entitlement-hawaii) and [VA house hacking in Hawaii](/knowledge-base/va-loan-house-hacking-hawaii).

## Related resources

[Hawaii VA field notes (monthly)](/knowledge-base/hawaii-va-field-note-2026-12) · [VA assumable loans](/knowledge-base/va-assumable-loans-pros-cons) · [The VA IRRRL in Hawaii](/knowledge-base/va-irrrl-refinance-hawaii) · [Why mortgage rates hit a 2026 high, and what Hawaii buyers can do](/knowledge-base/mortgage-rates-2026-high-hawaii-buyers) · [About Jay Miller](/about)

---
*Jay Miller · NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise: The Hawaii VA Loan Playbook for Military Homebuyers](/zero-down-in-paradise) (ISBN 979-8-9963553-0-3, [Amazon](https://www.amazon.com/dp/B0H7P83W15)). [About Jay](/about) · [NMLS Consumer Access](https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/657301).*

*Equal Housing Opportunity. Educational content only — not a commitment to lend and not an offer of credit; approvals are not guaranteed. A $0-down VA purchase requires VA eligibility, sufficient entitlement, and lender approval. Program rules, fees, and limits change; verify current figures with VA.gov and FHFA.*

*Last Updated: September 30, 2026*
`,
  },
  {
    slug: "fha-loans-hawaii-explained",
    title: "FHA Loans in Hawaii: Lower Barriers to Homeownership",
    excerpt: "Understanding FHA loan requirements, benefits, and limits for Hawaii homebuyers seeking affordable financing options.",
    category: "Loan Types",
    readTime: "6 min",
    date: "2026-02-05",
    lastUpdated: "March 2026",
    image: "/images/heroes/fha-loans-hawaii-explained.webp",
    content: `FHA loans have long been a gateway to homeownership for buyers who might not qualify for conventional financing. In Hawaii, where property values are among the highest in the nation, FHA loans play a particularly important role in making homeownership accessible.

## FHA Loan Basics

The Federal Housing Administration insures FHA loans, which are originated by approved lenders like CMG Home Loans. This government backing allows lenders to offer more favorable terms to borrowers who might otherwise struggle to qualify.

**Down Payment:** Just 3.5% with a credit score of 580 or higher. With a score between 500-579, a 10% down payment is required. On a $600,000 home, that's $21,000 at 3.5% — significantly less than the $120,000 needed for 20% down on a conventional loan.

**Credit Score Flexibility:** FHA loans are more forgiving of past credit issues. Borrowers with scores as low as 580 can qualify for the minimum down payment, and those with scores between 500-579 may still qualify with more money down.

**Debt-to-Income Ratios:** FHA allows DTI ratios up to 50% in some cases with compensating factors, compared to the typical 43% limit for conventional loans.

## Hawaii FHA Loan Limits (2026)

FHA loan limits are set by county, not at one statewide ceiling. For 2026, the single-family FHA loan limit for Honolulu County is **$828,000** — below the **$1,249,125** conforming limit and below the national high-cost FHA ceiling of $1,249,125. (FHFA's conforming limit for Honolulu County rises to $1,283,100 on January 1, 2027.) Honolulu is still above the national floor of $541,287. From the same HUD CY2026 forward limits, Maui and Kalawao are $1,299,500, Kauai is $1,110,900, and Hawaii County is $586,500. HUD's CY2027 limits, which apply to FHA case numbers assigned on or after January 1, 2027, keep Honolulu at $828,000 and Maui and Kalawao at $1,299,500, and raise Kauai to $1,121,250 and Hawaii County to $638,250. The national floor rises to $556,010 and the national high-cost ceiling to $1,283,100. The Hawaii/Alaska special-exception ceiling is $1,873,625 (HUD ML 2025-23), which is why Maui and Kalawao can sit above the national high-cost ceiling. A Honolulu condo uses that same 1-unit limit of $828,000. With 3.5% down, an FHA purchase in Honolulu tops out around $858,000; above that, buyers need conventional, VA, or jumbo financing.

Honolulu's $828,000 cap is still well above the FHA floor used in most mainland counties, which matters because even modest Hawaii homes can exceed those standard limits. It does not cover the higher end of the Oahu market.

## FHA Mortgage Insurance

FHA loans require two types of mortgage insurance:

**Upfront Mortgage Insurance Premium (UFMIP):** 1.75% of the loan amount, typically financed into the loan. On a $500,000 loan, that's $8,750.

**Annual Mortgage Insurance Premium (MIP):** For 2026, the annual MIP for most 30-year FHA loans is **0.55%** of the loan amount (for LTV above 90%), paid monthly. This rate was reduced by HUD in 2023 and remains at this level for 2026. On a $500,000 loan, that's approximately $229/month. For LTV at or below 90%, the annual MIP is 0.50%.

Unlike conventional PMI, FHA MIP remains for the life of the loan if you put less than 10% down. This is an important consideration when comparing FHA to conventional options.

## When FHA Makes Sense in Hawaii

FHA loans are ideal for Hawaii buyers who have limited savings for a down payment, have credit scores in the 580-680 range, have higher debt-to-income ratios, or are recovering from a past financial setback like bankruptcy or foreclosure (with appropriate waiting periods met).

However, if you have a credit score above 720 and can put 5% or more down, a conventional loan might offer better terms and the ability to remove PMI once you reach 20% equity.

## FHA and Hawaii Condos

Many Hawaii buyers look at condos as an affordable entry point. FHA has specific requirements for condo projects, and not all Hawaii condos are FHA-approved. Before making an offer on a condo, verify its FHA approval status. Your lender can help with this research.

## Getting Started with FHA

The first step is getting pre-approved with an FHA-experienced lender. Bring your recent pay stubs, two years of tax returns, bank statements, and identification. A knowledgeable lender will help you understand exactly how much home you can afford and whether FHA is the best option for your situation.

For help with the down payment, explore [Hawaii's down payment assistance programs](/knowledge-base/down-payment-assistance-hawaii) and learn about [using gift funds](/knowledge-base/gift-funds-home-purchase). If you are new to the process, our [First-Time Homebuyer's Guide to Hawaii](/knowledge-base/first-time-homebuyer-guide-hawaii) covers everything from budgeting to closing.`,
  },
  {
    slug: "conventional-loans-hawaii",
    title: "Conventional Loans: The Standard Path to Hawaii Homeownership",
    excerpt: "A deep dive into conventional loan options, requirements, and strategies for buying property in Hawaii.",
    category: "Loan Types",    readTime: "6 min",
    date: "2026-01-28",
    lastUpdated: "March 2026",
    image: "/images/heroes/conventional-loans-hawaii.webp",
    content: `Conventional loans remain the most popular mortgage type in the United States, and they're a strong choice for Hawaii homebuyers who have solid credit and some savings for a down payment. Understanding how conventional loans work in Hawaii's high-cost market is essential for making informed financing decisions.

## What Is a Conventional Loan?

A conventional loan is any mortgage that isn't insured or guaranteed by a government agency (like FHA, VA, or USDA). These loans are backed by private lenders and typically sold to Fannie Mae or Freddie Mac on the secondary market.

## Conforming vs. Non-Conforming

**Conforming loans** meet the guidelines set by Fannie Mae and Freddie Mac, including loan amount limits. From January 1, 2027, the national baseline conforming loan limit is **$855,400** for a single-family home ($832,750 in 2026). In Honolulu County, Hawaii, the limit is the Hawaii baseline of **$1,283,100**, 1.5x the national baseline ($1,249,125 in 2026). Maui and Kalawao counties are higher at $1,299,500.

**Non-conforming loans** (jumbo loans) exceed these limits and have different qualification requirements. Given Hawaii's property values, many buyers will need jumbo financing, which we cover in a separate article.

## Down Payment Options

Conventional loans offer several down payment tiers, each with different implications. With 20% or more down, you avoid PMI entirely. With 10-19% down, you'll pay PMI but at lower rates than with less money down. Programs like Conventional 97 allow as little as 3% down for first-time buyers, and HomeReady and Home Possible programs offer 3% down with income limits.

## Credit Score Impact

Your credit score significantly affects your conventional loan terms. Scores of 740 and above earn the best interest rates. Scores between 700-739 see slightly higher rates. Scores of 680-699 are still competitive but with modest rate increases. The minimum for most conventional programs is 620, though rates at this level will be notably higher.

## PMI and How to Remove It

Private Mortgage Insurance protects the lender if you default. On conventional loans, PMI is required when your down payment is less than 20%. The good news is that unlike FHA MIP, conventional PMI can be removed. You can request removal when your loan balance reaches 80% of the original home value, and it's automatically removed at 78%.

## Conventional Loans for Hawaii Properties

Conventional financing works well for single-family homes in fee simple ownership, approved condominiums, townhomes, and multi-unit properties up to 4 units. For leasehold properties, conventional lenders may have specific requirements about remaining lease terms. Work with a Hawaii-experienced lender who understands these nuances.

## Is Conventional Right for You?

Conventional loans are typically the best choice when you have a credit score of 680 or higher, you can put at least 5% down (ideally 20%), your DTI is 43% or lower, and you want the flexibility to remove PMI over time. Compare conventional options with FHA and VA (if eligible) to determine the best fit for your specific situation.

For a side-by-side comparison, see our guides to [FHA loans in Hawaii](/knowledge-base/fha-loans-hawaii-explained) and [VA loans for military homebuyers](/knowledge-base/va-loans-hawaii-military). If your purchase price exceeds the conforming limit, our [jumbo loans guide](/knowledge-base/jumbo-loans-hawaii-luxury) covers strategies for financing Hawaii's premium properties.`,
  },
  {
    slug: "jumbo-loans-hawaii-luxury",
    title: "Jumbo Loans: Financing Hawaii's Premium Properties",
    excerpt: "How jumbo loans work for Hawaii's high-value real estate market, including qualification requirements and strategies.",
    category: "Loan Types",
    readTime: "6 min",
    date: "2026-01-20",
    image: "/images/heroes/jumbo-loans-hawaii-luxury.webp",
    content: `In Hawaii, where median home prices on several islands exceed $1 million, jumbo loans are not just for luxury buyers — they're a practical necessity for many homebuyers. Understanding jumbo loan requirements and strategies is essential for navigating Hawaii's premium real estate market.

## What Is a Jumbo Loan?

A jumbo loan is a mortgage that exceeds the conforming loan limits set by the Federal Housing Finance Agency (FHFA). Because these loans can't be purchased by Fannie Mae or Freddie Mac, they carry more risk for lenders and typically have stricter qualification requirements.

## Why Jumbo Loans Matter in Hawaii

The conforming loan limit for Honolulu County is **$1,283,100** for a single-family home from January 1, 2027 ($1,249,125 in 2026). Any loan above this amount is classified as a jumbo loan. Even with this elevated limit, many properties — particularly in Honolulu's desirable neighborhoods, Maui's resort areas, and waterfront properties on any island — exceed this threshold. If your purchase price requires a loan above the limit, you'll need jumbo financing.

## Qualification Requirements

Jumbo loans typically require a higher credit score, with most lenders requiring 700 or above, and the best rates reserved for 740 and above. A larger down payment of 10-20% is standard, though some programs offer as low as 5% for well-qualified borrowers. Lower DTI ratios, typically 43% or lower, are expected. Significant cash reserves of 6-12 months of mortgage payments are usually required.

## Interest Rates

Contrary to popular belief, jumbo loan rates are often competitive with conforming rates — and sometimes even lower. This is because jumbo borrowers tend to be lower-risk clients with excellent credit, substantial assets, and stable income.

## Jumbo Loan Strategies for Hawaii

Consider a piggyback loan structure, where you combine a conforming first mortgage with a smaller second mortgage (HELOC) to avoid jumbo loan territory. This can sometimes result in better overall terms.

For self-employed buyers or those with complex income, bank statement loans and asset-based lending programs can provide jumbo financing based on deposits or investment portfolios rather than traditional income documentation.

## Working With the Right Lender

Not all lenders offer competitive jumbo products, and Hawaii's unique property types (leasehold, condo-hotels, agricultural zoning) can complicate jumbo underwriting. Choose a lender with deep experience in Hawaii jumbo lending and access to multiple investor programs.

## Frequently Asked Questions

**What loan amount counts as a jumbo loan in Hawaii?**
Any loan above the conforming loan limit is a jumbo loan. For a one-unit home in Honolulu, Kauai and Hawaii counties, that limit is $1,249,125 for 2026 and $1,283,100 from January 1, 2027. In Maui and Kalawao counties it is $1,299,500 in both years. What matters is the loan amount: if your purchase requires a loan above the limit, you need jumbo financing.

**What credit score and down payment do you need for a jumbo loan in Hawaii?**
Most lenders require a credit score of 700 or above for a jumbo loan, with the most favorable rates typically reserved for 740 and above. A down payment of 10% to 20% is standard, though some programs go as low as 5% for well-qualified borrowers. Lenders also typically expect a debt-to-income ratio of 43% or lower and cash reserves equal to 6 to 12 months of mortgage payments.

**Are jumbo loan rates higher than conforming loan rates?**
Not necessarily. Jumbo loan rates are often competitive with conforming rates and are sometimes lower. The reason is that jumbo borrowers tend to be lower-risk, with excellent credit, substantial assets and stable income. Not all lenders offer competitive jumbo products, and the most favorable rates are typically reserved for credit scores of 740 and above.

**How can I avoid a jumbo loan when buying a home in Hawaii?**
One option is a piggyback structure. You combine a conforming first mortgage with a smaller second mortgage, such as a HELOC, so the first loan stays out of jumbo territory. This can sometimes result in better overall terms than a single jumbo loan. It does not work out better in every case, so compare both structures side by side with your lender.`,
  },
  {
    slug: "credit-tips-mortgage-approval",
    title: "3 Critical Credit Mistakes to Avoid When Buying a Home",
    excerpt: "Common credit errors that can derail your Hawaii mortgage application — and how to avoid them.",
    category: "Credit & Finance",
    readTime: "5 min",
    date: "2026-01-15",
    lastUpdated: "March 2026",
    image: "/images/heroes/credit-tips-mortgage-approval.webp",
    content: `Your credit score is the gatekeeper to your mortgage approval, and even small missteps during the homebuying process can have outsized consequences. Here are three critical credit mistakes that Hawaii homebuyers must avoid — and what to do instead.

## Mistake #1: Making Large Purchases Before Closing

This is the most common and most damaging mistake homebuyers make. Once you're pre-approved or in escrow, resist the urge to buy new furniture, a car, or any other large purchase on credit.

**Why it matters:** Lenders pull your credit again just before closing. New debt increases your DTI ratio and can drop your credit score, potentially disqualifying you from the loan you were approved for. Even if you can "afford" the new purchase, the timing can kill your mortgage.

**What to do instead:** Wait until after closing to make any significant purchases. That beautiful new couch will still be available after you get the keys to your new Hawaii home.

## Mistake #2: Opening or Closing Credit Accounts

During the mortgage process, your credit profile should remain as stable as possible. Opening new credit cards — even store cards with tempting discounts — creates hard inquiries that lower your score and changes your credit utilization ratios.

Equally dangerous is closing old credit accounts. This reduces your total available credit, which can increase your utilization ratio and shorten your credit history — both negative factors for your score.

**What to do instead:** Keep your credit accounts exactly as they are from pre-approval through closing. Don't open anything new, and don't close anything existing.

## Mistake #3: Paying Off Collections Without Guidance

It seems counterintuitive, but paying off old collection accounts without proper guidance can actually lower your credit score temporarily. When you make a payment on an old collection, it updates the "last activity" date, making the negative item appear more recent to scoring models.

**What to do instead:** Consult with your mortgage lender before paying off any collections or charged-off accounts. Your lender can advise on the best strategy — sometimes a "pay for delete" arrangement is better than a simple payment, and sometimes it's best to leave old collections alone until after closing.

## Bonus Tip: Monitor Your Credit

Sign up for free credit monitoring through your bank or a service like Credit Karma. Check your reports regularly for errors and unauthorized accounts. If you find errors, dispute them through the credit bureaus — this is one of the fastest ways to improve your score legitimately.

## The Bottom Line

Your credit score is a living, breathing number that responds to your financial behavior in real-time. During the homebuying process, treat it like a fragile artifact: protect it, don't disturb it, and consult your lender before making any financial moves that could affect it.

## Frequently Asked Questions

**Can I buy a car or furniture on credit while I am in escrow on a home in Hawaii?**
No, wait until after closing. Lenders pull your credit again just before closing, and new debt raises your debt-to-income ratio and can lower your credit score. That combination can disqualify you from the loan you were already approved for, even if you can afford the payment. Hold off on any large purchase on credit from pre-approval until you have the keys.

**Should I open or close a credit card before closing on a house?**
No, do neither. Opening a new card, including a store card, creates a hard inquiry that lowers your score and changes your credit utilization. Closing an old account reduces your total available credit, which can raise your utilization ratio and shorten your credit history. Keep your accounts exactly as they are from pre-approval through closing.

**Should I pay off old collections before applying for a mortgage?**
Not without talking to your mortgage lender first. A payment on an old collection updates its last-activity date, which can make the negative item look more recent to scoring models and temporarily lower your score. Your lender can advise on the approach, and sometimes it is better to leave old collections alone until after closing.

**How can I improve my credit score before buying a home in Hawaii?**
Check your credit reports regularly and dispute any errors or unauthorized accounts through the credit bureaus. Correcting errors is one of the fastest legitimate ways to improve your score. Free credit monitoring through your bank can help you spot problems early. Once you are pre-approved, keep your credit profile stable and ask your lender before any financial move that could affect it.`,
  },
  {
    slug: "down-payment-assistance-hawaii",
    title: "Down Payment Assistance Programs in Hawaii",
    excerpt: "Overview of HHFDC, Honolulu DPA, and other programs that can help Hawaii homebuyers with their down payment.",
    category: "First-Time Buyers",
    readTime: "5 min",
    date: "2026-01-10",
    lastUpdated: "March 2026",
    image: "/images/heroes/down-payment-assistance-hawaii.webp",
    content: `One of the biggest barriers to homeownership in Hawaii is the down payment. With median home prices well above the national average, even a modest 3.5% down payment can represent a significant sum. Fortunately, several assistance programs exist to help bridge this gap.

## HHFDC Hale Kama'aina Mortgage Program

The Hawaii Housing Finance and Development Corporation (HHFDC) offers the Hale Kama'aina program, which provides below-market interest rates and optional down payment assistance for eligible Hawaii residents. Key features include competitive fixed interest rates below conventional market rates, down payment assistance available as a second mortgage, income limits based on area median income, and availability for first-time and repeat buyers who meet income requirements.

## Honolulu Down Payment Loan Program

The City and County of Honolulu offers a down payment assistance program that can provide eligible applicants with up to $40,000 in assistance. This comes as a zero-fee, zero-interest loan with a 20-year term, making it one of the most generous municipal programs in the state.

Eligibility requirements include being a first-time homebuyer (or not having owned a home in the past 3 years), meeting income limits, purchasing a home within the City and County of Honolulu, and completing a homebuyer education course.

## FHA Down Payment Sources

FHA loans allow down payment funds from several sources including gift funds from family members (with proper documentation), employer assistance programs, state and local government programs, and non-profit organizations.

## VA and USDA Zero-Down Options

For eligible borrowers, VA loans and USDA loans offer 100% financing — meaning no down payment at all. VA loans are available to veterans, active-duty service members, and eligible spouses. USDA loans are available for properties in designated rural areas of Hawaii.

## Strategies to Maximize Assistance

Combine programs where allowed — for example, using HHFDC financing with a Honolulu down payment loan. Complete required homebuyer education courses early, as many programs require them. Work with a lender experienced in Hawaii assistance programs who can identify all available options for your situation.

## Getting Started

The landscape of down payment assistance programs changes regularly. Contact a knowledgeable Hawaii mortgage lender to get current information on available programs and determine which ones you qualify for. Starting this research early gives you the best chance of taking advantage of every available resource.

For additional strategies to fund your purchase, learn how [using gift funds from family members](/knowledge-base/gift-funds-home-purchase) works with different loan types, or explore whether [borrowing from your 401k](/knowledge-base/401k-loan-home-purchase) could help bridge the gap. New to the homebuying process? Start with our [First-Time Homebuyer's Guide to Hawaii](/knowledge-base/first-time-homebuyer-guide-hawaii).

## Frequently Asked Questions

**How much down payment assistance can I get in Honolulu?**
Up to $40,000. The City and County of Honolulu down payment loan program provides eligible applicants a zero-fee, zero-interest loan with a 20-year term. You must be a first-time homebuyer or not have owned a home in the past 3 years, meet income limits, buy a home within the City and County of Honolulu, and complete a homebuyer education course.

**Does Hawaii have a state down payment assistance program?**
Yes. The Hawaii Housing Finance and Development Corporation, or HHFDC, offers a mortgage program for eligible Hawaii residents with fixed interest rates below conventional market rates and optional down payment assistance in the form of a second mortgage. Income limits are based on area median income, and the program is open to first-time and repeat buyers who meet the income requirements.

**Can I buy a home in Hawaii with no down payment?**
Yes, if you are eligible for a VA or USDA loan. Both offer 100% financing, meaning no down payment at all. VA loans are available to veterans, active-duty service members and eligible spouses. USDA loans are available for properties in designated rural areas of Hawaii. Other buyers typically need a down payment, which assistance programs or gift funds may help cover.

**Can you combine down payment assistance programs in Hawaii?**
Yes, where the programs allow it. One example is using HHFDC financing together with a Honolulu down payment loan. Many programs require a homebuyer education course, so complete it early. Because the available programs change regularly, confirm current options and your eligibility with a lender experienced in Hawaii assistance programs before you count on a specific amount.`,
  },
  {
    slug: "gift-funds-home-purchase",
    title: "Using Gift Funds for Your Hawaii Home Purchase",
    excerpt: "How to properly document and use gift money from family members for your down payment in Hawaii.",
    category: "First-Time Buyers",
    readTime: "4 min",
    date: "2026-01-05",
    lastUpdated: "December 2026",
    image: "/images/heroes/gift-funds-home-purchase.webp",
    content: `Given Hawaii's high property values, many homebuyers receive financial help from family members to cover their down payment. Using gift funds is perfectly acceptable for most loan types, but there are specific rules and documentation requirements that must be followed carefully.

## Gift Fund Rules by Loan Type

**Conventional Loans:** Gift funds can cover the entire down payment if you're putting 20% or more down. For down payments less than 20%, at least 5% must come from your own funds on some programs, though many now allow 100% gift funds. The gift must come from a family member, domestic partner, or fiancé.

**FHA Loans:** Gift funds can cover 100% of the 3.5% down payment. Acceptable donors include family members, employers, labor unions, close friends with a documented interest, and charitable organizations.

**VA Loans:** Since VA loans require no down payment, gift funds are less commonly needed but can be used for closing costs. There are fewer restrictions on who can provide gift funds for VA loans.

## The Gift Letter

Every gift fund transaction requires a formal gift letter that includes the donor's name, address, and relationship to the borrower, the dollar amount of the gift, a statement that no repayment is expected, the property address, the donor's signature, and the date.

Your lender will provide a gift letter template. Both the donor and borrower should sign it.

## Documentation and Paper Trail

Lenders need to verify the source of gift funds. This typically requires the donor's bank statement showing the withdrawal, the borrower's bank statement showing the deposit, and a copy of the check or wire transfer confirmation.

**Critical timing tip:** Gift funds should be deposited into your account at least one full bank statement cycle before applying for the mortgage, if possible. This creates a cleaner paper trail and can simplify underwriting.

## Common Mistakes to Avoid

Never deposit cash gifts — always use checks or wire transfers that create a paper trail. Don't commingle gift funds with other large deposits. Ensure the gift letter is completed before the funds are transferred. Don't accept gifts from non-allowable sources for your loan type.

## Tax Implications

The annual gift tax exclusion is **$19,000 per recipient for 2025 and 2026, and $20,000 for 2027**. Gifts above this amount may require the donor to file a gift tax return, though they likely won't owe any tax due to the lifetime exemption. Consult a tax professional for specific guidance.

## Working With Your Lender

Discuss gift funds with your lender early in the process. They can guide you on the specific requirements for your loan type and help ensure the documentation is handled correctly from the start. Proper planning prevents last-minute scrambles that can delay closing.

For other ways to fund your down payment, explore [Hawaii's down payment assistance programs](/knowledge-base/down-payment-assistance-hawaii) or learn about [borrowing from your 401k for a home purchase](/knowledge-base/401k-loan-home-purchase). For a broader overview of the buying process, see our [First-Time Homebuyer's Guide to Hawaii](/knowledge-base/first-time-homebuyer-guide-hawaii).

## Frequently Asked Questions

**Can I use gift money for a down payment on a house in Hawaii?**
Yes, gift funds are acceptable on most loan types. FHA loans allow a gift to cover 100% of the 3.5% down payment. Conventional loans allow gift funds toward the down payment, and many programs now allow the down payment to be entirely gifted. VA loans require no down payment, so gifts are less commonly needed but can be used for closing costs.

**Who is allowed to give gift funds for a mortgage?**
It depends on the loan type. For a conventional loan, the gift must come from a family member, domestic partner or fiancé. FHA loans accept gifts from family members, employers, labor unions, close friends with a documented interest, and charitable organizations. VA loans have fewer restrictions on who can give. Do not accept a gift from a source your loan type does not allow.

**What needs to be in a mortgage gift letter?**
A gift letter must include the donor's name, address and relationship to you, the dollar amount of the gift, a statement that no repayment is expected, the property address, the donor's signature and the date. Your lender will provide a template, and both the donor and the borrower should sign it. Complete the letter before the funds are transferred.

**When should gift funds be deposited before I apply for a mortgage?**
If possible, at least one full bank statement cycle before you apply. That creates a cleaner paper trail and can simplify underwriting. Use a check or wire transfer, never cash, and do not mix the gift with other large deposits. Lenders typically ask for the donor's statement showing the withdrawal, your statement showing the deposit, and a copy of the check or wire confirmation.`,
  },
  {
    slug: "escrow-process-hawaii",
    title: "The Escrow Process in Hawaii: What to Expect",
    excerpt: "Hawaii's escrow process differs from mainland states. Learn the timeline, key players, and what happens at each stage.",
    category: "Process & Tips",
    readTime: "5 min",
    date: "2025-12-28",
    lastUpdated: "March 2026",
    image: "/images/heroes/escrow-process-hawaii.webp",
    content: `The escrow process in Hawaii is distinctly different from many mainland states, and understanding these differences is crucial for a smooth transaction. Whether you're a first-time buyer or relocating from the mainland, here's what you need to know about how escrow works in the Aloha State.

## What Is Escrow?

In Hawaii, escrow is a neutral third-party process where a licensed escrow company holds funds, documents, and instructions from both the buyer and seller until all conditions of the purchase contract are satisfied. Think of the escrow company as a trusted referee ensuring fair play for both sides.

## Hawaii vs. Mainland Escrow

The most significant difference is that Hawaii uses escrow companies rather than attorneys for real estate closings. While some mainland states require attorney involvement, Hawaii's escrow officers handle the coordination of the entire closing process.

Another key difference is the closing timeline. In Hawaii, closing occurs two full business days after all documents are signed. This is different from many mainland states where signing and closing happen on the same day. This "gap" allows time for document recording with the Bureau of Conveyances.

## The Escrow Timeline

A typical Hawaii escrow runs 30-45 days from accepted offer to closing. Here's the general flow:

**Days 1-3:** Escrow is opened. The buyer's earnest money deposit is delivered to the escrow company. Title search begins.

**Days 3-14:** Home inspection period. The buyer conducts inspections (general, termite, and any specialized inspections). Negotiations on repairs or credits may occur.

**Days 7-21:** Loan processing. Your lender orders the appraisal, processes your application, and works toward final approval.

**Days 21-30:** Final loan approval and preparation of closing documents. The escrow company prepares the settlement statement.

**Days 30-35:** Document signing. Both parties sign closing documents at the escrow office or through mobile notary.

**Days 32-37:** Recording and closing. Documents are recorded with the Bureau of Conveyances. Funds are disbursed. Keys are transferred.

## Land Court vs. Regular System

Hawaii has two systems for recording property titles. The Land Court (Torrens system) provides a government-guaranteed title, making title searches straightforward. The Regular System is similar to recording systems used in most mainland states. Your escrow officer will determine which system applies to your property and handle the recording accordingly.

## Closing Costs in Hawaii

Typical closing costs in Hawaii range from 2-5% of the purchase price and include escrow fees (split between buyer and seller), title insurance, recording fees, transfer taxes, prorated property taxes, and lender fees.

Your lender will provide a detailed Closing Disclosure at least three business days before signing, outlining every cost.

## Tips for a Smooth Escrow

Respond promptly to requests from your escrow officer and lender. Don't make any major financial changes during escrow. Keep all parties informed of any issues or delays. Review all documents carefully before signing. Ask questions — your escrow officer and lender are there to help.

## Frequently Asked Questions

**How long does escrow take in Hawaii?**
A typical Hawaii escrow runs 30 to 45 days from accepted offer to closing. Escrow opens and your earnest money deposit is delivered in the first few days, inspections generally happen within the first two weeks, and loan processing and the appraisal run through about week three. Final loan approval and closing documents follow, then signing and recording.

**Do you need an attorney to close on a house in Hawaii?**
No. Hawaii uses licensed escrow companies rather than attorneys for real estate closings. The escrow company is a neutral third party that holds funds, documents and instructions from both buyer and seller until every condition of the purchase contract is met. The escrow officer coordinates the entire closing, including the settlement statement and recording.

**How much are closing costs in Hawaii?**
Typical closing costs in Hawaii range from 2% to 5% of the purchase price. They include escrow fees, which are split between buyer and seller, plus title insurance, recording fees, transfer taxes, prorated property taxes and lender fees. Your lender provides a Closing Disclosure listing every cost at least three business days before you sign.

**When do you get the keys after signing closing documents in Hawaii?**
Typically two full business days after signing. In Hawaii, signing and closing do not happen on the same day as they do in many mainland states. The gap allows time for the documents to be recorded with the Bureau of Conveyances. Once recording is complete, funds are disbursed and the keys are transferred to you.`,
  },
  {
    slug: "leasehold-vs-fee-simple-hawaii",
    title: "Leasehold vs. Fee Simple in Hawaii: Should You Buy a Leasehold Condo?",
    excerpt: "A leasehold condo in Hawaii looks like a bargain because you buy the unit but only rent the land, and the lease has an end date. Leasehold is a very small share of the Oahu market, almost impossible with a VA loan, and hard to finance as the lease runs down. Stick with fee simple.",
    category: "Hawaii Specific",
    readTime: "4 min",
    date: "2025-12-20",
    lastUpdated: "2026-12-10",
    image: "/images/heroes/leasehold-vs-fee-simple-hawaii.webp",
    content: `*By Jay Miller — NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise](/zero-down-in-paradise) · Updated December 10, 2026*

**Skip it. A leasehold condo in Hawaii looks like a bargain because you are buying the unit but only renting the land under it, and that lease has an end date. Leasehold is a very small share of the Oahu market, it is almost impossible to buy with a VA loan, and financing of any kind gets harder as the lease runs down. Stick with fee simple.**

## What the two terms mean

**Fee simple** is what most people mean by owning a home. You own the unit and your interest in the land under it, with no end date. The large majority of Oahu listings are fee simple.

**Leasehold** means you own the unit for the remaining term of a ground lease and pay lease rent to the landowner, on top of your mortgage, maintenance fees, and property tax. When the lease ends, the unit goes back to the landowner unless the lease is extended or the owners are offered the chance to buy the fee.

A listing shows which one you are looking at under land tenure: FS for fee simple, LH for leasehold.

## Why the price looks so good

You will notice these listings because the building is attractive, the location is good, and the price is far below the fee simple condo down the street. The discount is the lease. Every year the remaining term gets shorter, fewer lenders will touch it, and the number of people who can buy it from you later gets smaller. The low price is the market telling you that.

## Fee simple vs. leasehold at a glance

| | Fee simple | Leasehold |
| --- | --- | --- |
| What you own | The unit and an interest in the land, with no end date | The unit only, until the lease expires |
| Share of the Oahu market | The large majority | Very small |
| VA loan | Yes, in a VA-approved condo project | Almost impossible in practice |
| Other financing | The full range of loan programs | In most cases only a shorter-term conventional fixed loan; typically all cash when fewer than 15 years remain on the lease |
| Cost of the land | Included in what you bought | Lease rent every month, which can step up |
| Resale | The normal pool of buyers | A pool that shrinks as the lease gets shorter |
| At the end | You still own it | The unit goes back to the landowner unless the lease is extended or the fee is sold |

## What I tell buyers

When a listing looks too good for the building and the neighborhood, check the land tenure line first. If it says leasehold, my advice is the same almost every time: keep looking, and stay with fee simple. The lower price does not make up for financing that narrows every year and a home that will be hard to sell when it is your turn to move.

In most cases on Oahu, a leasehold purchase can only be financed with a shorter-term conventional fixed loan, which means a higher payment than the price suggests. Once fewer than 15 years remain before the lease expires, it is typically an all-cash purchase.

## If you are using a VA loan

Plan on fee simple. For a condo, the project also has to be on the VA's approved list, which you can check in the [VA-Approved Condos Oahu directory](/va-approved-condos-oahu). The full picture for military and veteran buyers is in [VA Loans in Hawaii](/knowledge-base/va-loans-hawaii-military) and the [Zero Down in Paradise](/zero-down-in-paradise) hub. To see what a fee simple price means as a monthly payment, use the [Advanced Mortgage Calculator](/advanced-calculator).

## Frequently Asked Questions

**Why are leasehold condos in Hawaii so cheap?**
Because you are buying the unit but not the land. The land is leased, the lease has an end date, and you pay lease rent on top of your mortgage and maintenance fees. As the remaining term gets shorter, fewer lenders will finance the unit and fewer buyers can purchase it, so the price is far below a comparable fee simple condo.

**Can I buy a leasehold condo in Hawaii with a VA loan?**
In practice, almost never. Leasehold is very rarely workable with VA financing, so VA buyers should plan on fee simple property. For a condo, the project also needs to be on the VA's approved list.

**Can you get a mortgage on a leasehold property on Oahu?**
Sometimes, with limits. In most cases a leasehold purchase on Oahu can only be financed with a shorter-term conventional fixed loan. When fewer than 15 years remain before the lease expires, it is typically an all-cash purchase.

**How do I tell whether a Hawaii listing is leasehold or fee simple?**
Look at the land tenure line on the listing: FS means fee simple and LH means leasehold. If it is leasehold, ask your agent for the lease expiration date and the current lease rent before you spend any more time on it.

**What happens when a leasehold ends?**
The unit goes back to the landowner unless the lease is extended or the owners are offered the chance to buy the fee. That end date is the reason leasehold units sell at a steep discount and the reason most buyers are better off with fee simple.

---
*Jay Miller · NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise: The Hawaii VA Loan Playbook for Military Homebuyers](/zero-down-in-paradise) (ISBN 979-8-9963553-0-3, [Amazon](https://www.amazon.com/dp/B0H7P83W15)). [About Jay](/about) · [NMLS Consumer Access](https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/657301).*

*Equal Housing Opportunity. Educational content only — not a commitment to lend and not an offer of credit; approvals are not guaranteed. Lease terms and loan program rules vary by property and change over time; review the lease documents and confirm current guidelines before you make an offer.*

*Last Updated: December 10, 2026*`,
  },
  {
    slug: "hoa-considerations-hawaii-condos",
    title: "HOA Considerations When Buying a Hawaii Condo",
    excerpt: "What every Hawaii condo buyer needs to know about homeowners associations, fees, rules, and financial health.",
    category: "Hawaii Specific",
    readTime: "5 min",
    date: "2025-12-15",
    lastUpdated: "March 2026",
    image: "/images/heroes/hoa-considerations-hawaii-condos.webp",
    content: `Condominiums represent a significant portion of Hawaii's housing market, particularly on Oahu. If you're considering a condo purchase, understanding the role and impact of the Homeowners Association (HOA) is essential — it will affect your monthly costs, lifestyle, and even your ability to get financing.

## What the HOA Does

The HOA manages the common areas and shared systems of the condo complex, including building maintenance and repairs, landscaping, pool and recreation areas, security, insurance for common areas, and reserve funds for future major repairs.

## Monthly HOA Fees

HOA fees in Hawaii condos vary widely, from a few hundred dollars to over $1,000 per month for luxury buildings. These fees cover operating expenses and contributions to the reserve fund.

**Important:** Your lender includes HOA fees in your debt-to-income calculation. A $600/month HOA fee has the same impact on your qualification as $600 in other monthly debt. Factor this into your budget from the start.

## Reviewing HOA Documents

Before purchasing a Hawaii condo, you'll receive (and should carefully review) the Declaration of Condominium Property Regime (CC&Rs), the HOA bylaws, recent board meeting minutes, the current operating budget, the reserve study, and any pending or recent special assessments.

## Red Flags to Watch For

**Underfunded Reserves:** The reserve fund should be adequately funded to cover anticipated major repairs (roof replacement, elevator modernization, plumbing upgrades). An underfunded reserve often leads to special assessments — unexpected bills that can run into thousands or tens of thousands of dollars.

**High Delinquency Rates:** If many owners are behind on HOA dues, the association may struggle to maintain the property and fund reserves.

**Pending Litigation:** Lawsuits involving the HOA can affect property values and may complicate financing.

**Excessive Restrictions:** Some HOAs have strict rules about rentals, pets, renovations, and other aspects of daily life. Make sure you can live with the rules before you buy.

## HOA and Mortgage Approval

Lenders evaluate the HOA as part of the mortgage approval process. Issues that can prevent financing include high delinquency rates (more than 15% of units behind on dues), pending litigation, inadequate insurance coverage, single-entity ownership of too many units, and FHA or VA non-approval status.

## Special Assessments

Special assessments are one-time charges levied by the HOA for unexpected or major expenses not covered by the reserve fund. In Hawaii's tropical climate, these can include building envelope repairs due to salt air corrosion, plumbing system replacements, and post-storm damage repairs.

Ask about any pending or recently completed special assessments, and review the reserve study to gauge the likelihood of future assessments.

## The Bottom Line

A well-managed HOA adds value to your condo investment by maintaining the property and protecting your interests. A poorly managed one can become a financial burden. Do your homework before buying, and don't let a beautiful unit distract you from the financial health of the association behind it.

## Frequently Asked Questions

**Do HOA fees affect how much mortgage I can qualify for in Hawaii?**
Yes. Your lender includes the monthly HOA fee in your debt-to-income calculation, so a $600 monthly fee has the same effect on your qualification as $600 of other monthly debt. Fees for Hawaii condos range from a few hundred dollars to over $1,000 a month for luxury buildings, so build the fee into your budget from the start.

**Why would a lender refuse to finance a condo in Hawaii?**
A lender can decline a condo loan because of problems with the association itself, since the HOA is reviewed as part of mortgage approval. Examples include more than 15% of units behind on dues, pending litigation, inadequate insurance coverage, a single entity owning too many units, and, for FHA or VA loans, a building that lacks FHA or VA approval.

**What is a special assessment on a Hawaii condo?**
A special assessment is a one-time charge the HOA levies for unexpected or major expenses that the reserve fund does not cover. In Hawaii these can include building envelope repairs from salt air corrosion, plumbing system replacements and post-storm repairs. Assessments can run into thousands or tens of thousands of dollars, and underfunded reserves make them more likely.

**What HOA documents should I review before buying a condo in Hawaii?**
Review the Declaration of Condominium Property Regime, the bylaws, recent board meeting minutes, the current operating budget, the reserve study, and any pending or recent special assessments. Look for underfunded reserves, a high share of owners behind on dues, pending lawsuits, and rules on rentals, pets or renovations that you could not live with.`,
  },
  {
    slug: "home-inspection-tips-hawaii",
    title: "Home Inspection Tips for Hawaii Properties",
    excerpt: "Hawaii's tropical climate creates unique inspection challenges. Know what to look for and which specialized inspections to request.",
    category: "Process & Tips",
    readTime: "5 min",
    date: "2025-12-10",
    lastUpdated: "December 2026",
    image: "/images/heroes/home-inspection-tips-hawaii.webp",
    content: `A thorough home inspection is critical anywhere, but Hawaii's tropical environment creates unique challenges that require specialized attention. Understanding what to look for — and which additional inspections to request — can save you from costly surprises after closing.

## The General Home Inspection

Every Hawaii home purchase should include a comprehensive general inspection covering the structure and foundation, roof condition and remaining life, electrical systems, plumbing, HVAC systems, windows and doors, and interior and exterior condition.

In Hawaii, pay special attention to signs of moisture intrusion, as the humid tropical climate can accelerate deterioration in ways that might not be obvious to mainland transplants.

## Termite Inspection: Non-Negotiable

Termites are a fact of life in Hawaii. Both drywood and subterranean termites are prevalent, and damage can be extensive and expensive to repair. A professional termite inspection is absolutely essential for any Hawaii property purchase.

Look for evidence of active infestations, past damage and repairs, and preventive treatment history. Many Hawaii homes have ongoing termite treatment contracts — ask if one exists and whether it's transferable.

## Mold and Moisture

Hawaii's humidity creates ideal conditions for mold growth. During the inspection, pay attention to musty odors (especially in closets and bathrooms), visible mold on walls, ceilings, or in cabinets, water stains indicating past or current leaks, and the condition of bathroom ventilation.

If mold is suspected, a specialized mold inspection with air quality testing may be warranted.

## Lava Zone Assessment (Big Island)

Properties on the Big Island are categorized into lava zones (1-9) based on the likelihood of lava flow. Zone 1 has the highest risk, while Zone 9 has the lowest. Lava zone designation affects insurance availability and cost, property values, and building permit requirements.

If you're buying on the Big Island, understand the lava zone of your property and its implications.

## Flood Zone Considerations

Many Hawaii properties, particularly those near the coast or in low-lying areas, are in designated flood zones. A home in a high-risk flood zone with a federally backed mortgage must carry flood insurance, which can be a significant additional expense. Check the FEMA flood maps for your property's designation. Oahu's maps changed on June 10, 2026; see our article on [FEMA's updated Oahu flood zone maps](/knowledge-base/fema-oahu-flood-zone-maps-2026).

## Hurricane and Wind Resistance

Hawaii is susceptible to hurricanes and tropical storms. During inspection, evaluate the roof's wind resistance rating, the condition of hurricane clips or straps, window and door impact resistance, and the overall structural integrity for high-wind events.

## Salt Air Corrosion

Properties near the ocean are subject to salt air corrosion, which can affect metal components including roofing materials, railings, and structural elements, electrical systems and panels, HVAC equipment, and plumbing fixtures.

## Choosing Your Inspector

Hawaii does not license home inspectors, so the state will not screen one for you. Look for a recognized credential such as ASHI or InterNACHI certification, and choose an inspector with experience in the specific type of property you're buying. Ask about their familiarity with Hawaii-specific issues like termites, tropical moisture, and lava zones. A good inspector will not only identify problems but also help you understand which issues are serious and which are normal for Hawaii properties.

For more on how flood zone designations affect your mortgage and insurance costs, read our detailed guide on [FEMA's updated Oahu flood zone maps, in effect since June 10, 2026](/knowledge-base/fema-oahu-flood-zone-maps-2026).

## Frequently Asked Questions

**Do I need a termite inspection when buying a house in Hawaii?**
Yes. Both drywood and subterranean termites are prevalent in Hawaii, and the damage can be extensive and expensive to repair, so a professional termite inspection is essential for any purchase. The inspection should look for active infestations, past damage and repairs, and treatment history. Ask whether the home has an ongoing termite treatment contract and whether it is transferable.

**What do lava zones mean when buying a home on the Big Island?**
Big Island properties are categorized into lava zones 1 through 9 based on the likelihood of lava flow. Zone 1 carries the highest risk and Zone 9 the lowest. The zone affects insurance availability and cost as well as property values, so find out which zone a property is in and what that means before you commit to buying it.

**What does a home inspection cover in Hawaii?**
A general home inspection covers the structure and foundation, roof condition and remaining life, electrical, plumbing, HVAC, windows and doors, and the interior and exterior. In Hawaii, pay extra attention to moisture intrusion and mold: musty odors, visible mold, water stains and poor bathroom ventilation. If mold is suspected, a specialized mold inspection with air quality testing may be warranted.

**What should I check on a home near the ocean in Hawaii?**
Check for salt air corrosion, wind resistance and flood zone status. Salt air can corrode roofing, railings, structural metal, electrical panels, HVAC equipment and plumbing fixtures. Have the inspector look at the roof's wind resistance, hurricane clips or straps, and window and door impact resistance. Look up the property on the FEMA flood maps, because flood insurance can be a significant added expense.`,
  },
  {
    slug: "mortgage-pre-approval-process",
    title: "The Mortgage Pre-Approval Process: Your Competitive Edge",
    excerpt: "Why pre-approval matters in Hawaii's competitive market and how to prepare for a smooth pre-approval experience.",
    category: "Process & Tips",
    readTime: "5 min",
    date: "2025-12-05",
    lastUpdated: "March 2026",
    image: "/images/heroes/mortgage-pre-approval-process.webp",
    content: `In Hawaii's competitive real estate market, a mortgage pre-approval isn't just helpful — it's essential. Sellers and their agents take pre-approved buyers more seriously, and in multiple-offer situations, a strong pre-approval can be the difference between winning and losing your dream home.

## Pre-Qualification vs. Pre-Approval

These terms are often confused, but they're very different. Pre-qualification is a quick, informal estimate of what you might be able to borrow, based on self-reported financial information. It carries little weight with sellers.

Pre-approval is a thorough review of your actual financial documents by a lender, resulting in a conditional commitment to lend you a specific amount. This is what sellers want to see.

## Documents You'll Need

Gather these documents before starting the pre-approval process: two years of federal tax returns (all pages and schedules), W-2s or 1099s for the past two years, recent pay stubs covering at least 30 days, bank statements for the last two months (all pages), investment and retirement account statements, a valid government-issued ID, and if self-employed, profit and loss statements and business tax returns.

## The Pre-Approval Process

Your lender will review your credit reports and scores, verify your income and employment, analyze your assets and savings, calculate your debt-to-income ratio, and determine your maximum loan amount.

The process typically takes 1-3 business days, though having all documents ready can speed things up.

## How Long Is Pre-Approval Valid?

Most pre-approval letters are valid for 60-90 days. If your letter expires before you find a home, your lender can usually update it quickly, assuming your financial situation hasn't changed significantly.

## Strengthening Your Pre-Approval

To make your pre-approval as strong as possible, provide complete and accurate documentation upfront. Avoid making any major financial changes during the process. Be transparent about any potential issues (past bankruptcy, irregular income, etc.). Ask your lender about rate lock options if you're concerned about rising rates.

## Multiple Pre-Approvals

You can get pre-approved by multiple lenders to compare offers. Credit inquiries for mortgage purposes within a 14-45 day window (depending on the scoring model) count as a single inquiry, so shopping around won't hurt your score.

## The Bottom Line

In Hawaii's market, a strong pre-approval letter from a reputable local lender signals to sellers that you're serious, qualified, and ready to close. It's the first concrete step in your homebuying journey and one of the most important.

To understand exactly how lenders will evaluate your income during pre-approval, read our guide on [how lenders calculate income for mortgage qualifying](/knowledge-base/how-lenders-calculate-income). For a broader overview of the buying process, see our [First-Time Homebuyer's Guide to Hawaii](/knowledge-base/first-time-homebuyer-guide-hawaii).

## Frequently Asked Questions

**What is the difference between pre-qualification and pre-approval?**
Pre-qualification is a quick, informal estimate of what you might borrow, based on financial information you report yourself, and it carries little weight with sellers. Pre-approval is a thorough review of your actual financial documents by a lender that results in a conditional commitment to lend a specific amount. In Hawaii's competitive market, sellers want to see a pre-approval.

**What documents do I need for a mortgage pre-approval in Hawaii?**
You need two years of federal tax returns with all pages and schedules, W-2s or 1099s for the past two years, pay stubs covering at least 30 days, the last two months of bank statements, investment and retirement account statements, and a valid government-issued ID. If you are self-employed, add profit and loss statements and business tax returns.

**How long is a mortgage pre-approval letter good for?**
Most pre-approval letters are valid for 60 to 90 days. If yours expires before you find a home, your lender can usually update it quickly, as long as your financial situation has not changed significantly. Getting the original pre-approval typically takes 1 to 3 business days, and having your documents ready can speed that up.

**Does getting pre-approved by more than one lender hurt my credit score?**
Typically no, as long as you shop within a short window. Credit inquiries for mortgage purposes made within a 14 to 45 day window, depending on the scoring model, count as a single inquiry. That means you can get pre-approved by multiple lenders to compare offers without each application counting separately against your score.`,
  },
  {
    slug: "understanding-closing-costs-hawaii",
    title: "Understanding Closing Costs in Hawaii",
    excerpt: "A detailed breakdown of what closing costs to expect when buying a home in Hawaii and strategies to manage them.",
    category: "Process & Tips",
    readTime: "5 min",
    date: "2025-11-28",
    lastUpdated: "December 2026",
    image: "/images/heroes/understanding-closing-costs-hawaii.webp",
    content: `Closing costs are the fees and expenses you pay to finalize your home purchase, above and beyond your down payment. In Hawaii, these costs typically range from 2-5% of the purchase price, and understanding them helps you budget accurately and avoid surprises at the closing table.

## Common Closing Costs for Hawaii Buyers

**Lender Fees** include the loan origination fee (typically 0.5-1% of the loan amount), the appraisal fee (on Oahu, typically about $700 to $1,100 for a conventional loan; the VA's fee schedule is $950 for a single-family home or condo on Oahu and Hawaii Island as of May 2026), the credit report fee (which has risen sharply; a three-bureau report runs about $47 per applicant in 2026, and lenders often pull it more than once), and underwriting and processing fees.

**Title and Escrow Fees** include the title search and title insurance, escrow fees (typically split between buyer and seller), and document preparation fees. In Hawaii, title insurance rates are regulated and based on the property's sale price.

**Government Fees** include recording fees for the deed and mortgage and any applicable county fees. Hawaii's transfer tax, called the conveyance tax, is customarily the seller's cost, not the buyer's.

**Prepaid Items** include prorated property taxes, homeowner's insurance premium (first year), HOA dues (prorated), and prepaid interest (from closing to the end of the month).

## Hawaii-Specific Costs

**Conveyance Tax:** Hawaii charges a conveyance tax when real property changes hands, and the standard Hawaii purchase contract has the seller pay it. Buyers should still know how it works, because the rate depends on the price and on whether the buyer qualifies for a county homeowner exemption: a sale to an owner-occupant is taxed at a lower rate than a sale to an investor or second-home buyer. Confirm in your contract that the seller is paying it.

**Hurricane Insurance:** Depending on the property's location and the lender's requirements, you may need separate hurricane/windstorm insurance, which adds to your prepaid costs at closing.

## Strategies to Reduce Closing Costs

Negotiate seller credits — in some market conditions, sellers may agree to pay a portion of your closing costs. Compare lender fees by getting Loan Estimates from multiple lenders. Ask about lender credits, where you accept a slightly higher interest rate in exchange for the lender covering some closing costs. Look into closing cost assistance programs offered through HHFDC and other organizations.

## The Closing Disclosure

Your lender is required to provide a Closing Disclosure at least three business days before your signing date. This document details every cost associated with your loan. Review it carefully and compare it to the Loan Estimate you received when you applied. If anything looks different or unclear, ask your lender to explain before signing.

## Budgeting for Closing Costs

As a rule of thumb, budget 3-4% of your purchase price for closing costs in addition to your down payment. On a $700,000 home, that's $21,000-$28,000. Having this money set aside — separate from your down payment funds — ensures a smooth closing process.

To understand the full escrow timeline in Hawaii, read our guide to [the escrow process](/knowledge-base/escrow-process-hawaii). If you are exploring ways to reduce your early-year payments, learn about [temporary buydowns](/knowledge-base/temporary-buydown-guide) — a negotiating tool that converts seller concessions into lower payments during the first one to three years.

## Frequently Asked Questions

**How much are closing costs in Hawaii?**
Closing costs in Hawaii typically range from 2% to 5% of the purchase price, paid in addition to your down payment. A common rule of thumb is to budget 3% to 4%. On a $700,000 home, that works out to $21,000 to $28,000. Keep this money set aside separately from your down payment funds so closing goes smoothly.

**What fees are included in closing costs when you buy a home in Hawaii?**
Closing costs fall into four groups: lender fees, title and escrow fees, government fees and prepaid items. Lender fees include an origination fee, typically 0.5% to 1% of the loan amount, plus appraisal, credit report, underwriting and processing fees. Title and escrow fees cover the title search, title insurance and escrow. Prepaid items include prorated property taxes, the first year of homeowner's insurance, prorated HOA dues and prepaid interest.

**How can I lower my closing costs on a Hawaii home purchase?**
You have four main ways to reduce closing costs. Negotiate seller credits, since in some market conditions sellers may agree to pay a portion. Get Loan Estimates from multiple lenders and compare their fees. Ask about lender credits, where you accept a slightly higher interest rate in exchange for the lender covering some costs. Look into closing cost assistance programs offered through HHFDC and other organizations.

**When do I receive the Closing Disclosure before I sign?**
Your lender must provide the Closing Disclosure at least three business days before your signing date. It details every cost associated with your loan. Review it carefully and compare it with the Loan Estimate you received when you applied. If anything looks different or unclear, ask your lender to explain it before you sign.`,
  },
  {
    slug: "refinancing-hawaii-homeowners",
    title: "When and How to Refinance Your Hawaii Mortgage",
    excerpt: "A guide to mortgage refinancing for Hawaii homeowners, including when it makes sense and how to maximize your savings.",
    category: "Credit & Finance",
    readTime: "5 min",
    date: "2025-11-20",
    lastUpdated: "December 2026",
    image: "/images/heroes/refinancing-hawaii-homeowners.webp",
    content: `Refinancing your mortgage can be a useful financial tool, but it's not always the right move. For Hawaii homeowners, understanding when refinancing makes sense — and when it doesn't — can save thousands of dollars over the life of your loan.

## Types of Refinancing

**Rate-and-Term Refinance:** You replace your current mortgage with a new one at a different interest rate, loan term, or both. The goal is typically to lower your monthly payment or pay off your home faster.

**Cash-Out Refinance:** You borrow more than you currently owe and receive the difference in cash. This can be used for home improvements, debt consolidation, or other financial needs.

**Streamline Refinance:** Available for FHA and VA loans, these programs offer simplified underwriting with less documentation. They're designed to make refinancing faster and easier for borrowers who are current on their existing government-backed loans.

## When Refinancing Makes Sense

The classic rule of thumb is that refinancing is worthwhile when you can reduce your interest rate by at least 0.5-0.75%. However, the decision is more nuanced than that.

Consider refinancing when current rates are significantly lower than your existing rate, you want to switch from an adjustable-rate to a fixed-rate mortgage, you want to remove PMI by refinancing into a conventional loan with 20%+ equity, you need cash for major home improvements or debt consolidation, or you want to shorten your loan term to build equity faster.

## The Break-Even Calculation

Refinancing has costs, typically 2-3% of the loan amount. To determine if refinancing makes sense, calculate your break-even point: divide the total closing costs by your monthly savings. If you plan to stay in the home longer than the break-even period, refinancing likely makes financial sense.

For example, if refinancing costs $8,000 and saves you $200/month, your break-even point is 40 months (about 3.3 years).

## Hawaii-Specific Considerations

Hawaii's high property values mean refinancing costs can be substantial in absolute terms. However, the potential savings are also larger. Consider that appraisal costs may be higher for unique Hawaii properties, and title insurance rates are based on the loan amount. Conveyance tax does not apply to a standard refinance, because the property is not changing hands.

## Cash-Out Refinance Caution

While cash-out refinancing can be tempting — especially with Hawaii's strong appreciation providing significant equity — be cautious about using your home as an ATM. Only tap equity for purposes that improve your financial position, such as high-ROI home improvements or consolidating high-interest debt.

## Getting Started

Contact your current lender and at least two others to compare refinancing offers. Provide the same information to each lender for an apples-to-apples comparison. A good lender will help you analyze whether refinancing truly benefits your specific situation.

## Frequently Asked Questions

**How much does my rate need to drop before refinancing is worth it?**
The classic rule of thumb is a rate reduction of at least 0.5 to 0.75 of a percentage point, but the break-even point matters more. Divide your total closing costs by your monthly savings. If refinancing costs $8,000 and saves $200 a month, you break even in 40 months. If you plan to stay longer than that, refinancing likely makes financial sense.

**How much does it cost to refinance a mortgage in Hawaii?**
Refinancing typically costs 2% to 3% of the loan amount. Because Hawaii property values are high, that can be a substantial sum in absolute dollars, though the potential savings are larger too. Appraisal costs may be higher for unique Hawaii properties, and title insurance rates are based on the loan amount. Compare offers from your current lender and at least two others.

**What is the difference between a rate-and-term, cash-out and streamline refinance?**
A rate-and-term refinance replaces your mortgage with a new one at a different rate, term or both, usually to lower the payment or pay off the home faster. A cash-out refinance borrows more than you owe and gives you the difference in cash. A streamline refinance, available for FHA and VA loans, uses simplified underwriting and less documentation for borrowers who are current on their loans.

**Is a cash-out refinance a good idea for Hawaii homeowners?**
Only when the cash improves your financial position. A cash-out refinance lets you borrow more than you owe and take the difference in cash, and Hawaii's appreciation has given many owners significant equity. Suitable uses include high-return home improvements or consolidating high-interest debt. Be cautious about treating your home as an ATM for other spending.`,
  },
  {
    slug: "hawaii-condo-insurance-crisis",
    title: "Hawaii's Condo Insurance Crisis: What Buyers and Owners Need to Know",
    excerpt: "Rising premiums, departing insurers, and new state legislation are reshaping the Honolulu condo market. Here's how the insurance crisis affects your mortgage, property value, and buying strategy.",
    category: "Hawaii Specific",
    readTime: "9 min",
    date: "2026-03-15",
    lastUpdated: "2026-12-11",
    image: "/images/heroes/hawaii-condo-insurance-crisis.webp",
    content: `Hawaii's condominium market is navigating one of its most significant challenges in decades. A convergence of rising reinsurance costs, insurer withdrawals, climate-related risk repricing, and deferred building maintenance has created what industry observers and state lawmakers describe as a property insurance crisis — one that directly affects mortgage lending, property values, HOA fees, and the ability of buyers to finance condo purchases across the islands.

This article explains what is driving the crisis, how the state is responding, and what current and prospective condo owners should do to protect their investments.

## What Is Driving the Crisis

Several factors have combined to create a "hard" insurance market in Hawaii, meaning coverage is more expensive, harder to obtain, and subject to stricter underwriting standards.

**Rising Reinsurance Costs:** Insurance companies purchase their own insurance — called reinsurance — to spread catastrophic risk. Global reinsurance prices have surged since 2022 due to a series of costly natural disasters worldwide. Because Hawaii's insurance market is small and geographically isolated, local insurers are especially sensitive to these global cost increases.

**Climate-Related Risk Repricing:** The devastating Maui wildfires of August 2023, which caused over $2.3 billion in insured losses, fundamentally changed how insurers assess risk across all Hawaiian islands. Combined with ongoing hurricane, flood, and earthquake exposure, insurers have dramatically increased premiums or reduced their appetite for Hawaii property coverage altogether.

**Insurer Withdrawals:** Several major insurance carriers have reduced their Hawaii exposure or stopped writing new condominium master policies entirely. Those that remain often limit their hurricane coverage to $10–25 million per building — far below the full replacement cost for most high-rise buildings. This forces condo associations to fill the gap through surplus lines insurers, which charge higher, unregulated rates.

**Deferred Maintenance:** Many of Hawaii's older condo buildings — particularly those built during the 1960s and 1970s construction boom — have fallen behind on critical maintenance such as plumbing replacement, electrical upgrades, and fire sprinkler installation. Insurers view these buildings as higher risk, resulting in steeper premiums or outright coverage denials. The 2017 Marco Polo high-rise fire, which killed four people and caused over $100 million in damage, led Honolulu to pass a city ordinance in 2018 requiring older high-rises to pass a life safety evaluation or install fire sprinklers. The ordinance has been amended several times; under the current version, an association must file its plan with the Honolulu Fire Department by May 3, 2030 and must pass the evaluation or have sprinklers by May 3, 2038. That is another cost for associations to fund.

## The Numbers Tell the Story

The scale of premium increases has been staggering. According to Hawaii Business Magazine, many condo associations saw insurance premium increases of 300% to 600% within two years at the height of the crisis. In one widely cited example, a Waikiki building saw its master policy premium jump from $235,000 to over $1.2 million, while its deductible increased tenfold.

The Hawaii Appleseed Center for Law and Economic Justice reported in December 2025 that homeowners across the state saw average premium increases of 12% between 2021 and 2024, while condominium associations faced even steeper increases averaging 16% during the same period. Statewide, homeowners' multiperil premiums rose 13.38% in 2024 alone, reaching $562.2 million.

These costs flow directly to unit owners through higher monthly HOA fees. According to the Honolulu Board of Realtors, condo HOA fees in Hawaii now range from $350 to over $1,000 per month, with insurance representing an increasingly large share of that total. Real estate analysts estimate that for every $100 increase in monthly fees, a condo loses approximately $20,000 in market value.

## How the Crisis Affects Mortgage Lending

The insurance crisis has created a direct and serious problem for mortgage lending. Fannie Mae and Freddie Mac — the government-sponsored enterprises that purchase approximately 70% of residential mortgages from primary lenders — require that condominium buildings carry master insurance policies providing 100% replacement cost coverage. In March 2026 both agencies eased some related rules: roofs may now be insured on an actual-cash-value basis, and a per-unit master deductible is capped at $50,000 for applications from July 1, 2026. The 100% replacement cost requirement itself, including hurricane coverage, did not change.

When a building cannot obtain or afford full replacement coverage, the consequences cascade through the lending system. Lenders cannot sell those mortgages on the secondary market, which means they either stop lending on units in that building or impose significantly stricter terms. Buyers who want to purchase a unit in an underinsured building may find it impossible to obtain a conventional mortgage.

A 2024 estimate put the number of Hawaii condominium buildings carrying less than 100% hurricane coverage at about 400, and the 2025 state law discussed below cites an industry estimate of 375 to 390. No newer official count has been published. Fannie Mae has also been maintaining a list of buildings with known insurance or structural deficiencies — sometimes called a "blacklist" — that further restricts lending. If a building appears on this list, obtaining a mortgage for any unit in that building becomes extremely difficult, which in turn depresses property values for all owners.

The market data reflects this pressure. The Honolulu Board of Realtors reported that the median condo sales price on Oahu fell 4.4% from April 2024 to April 2025. The median number of days condos spent on the market before selling increased from 12 days in April 2022 to 43 days in April 2025. Available inventory expanded from 1.5 months to 6.8 months during the same period — a dramatic shift from a seller's market to a buyer's market for condos. The pressure has continued: in October 2026 the Board reported a median condo price of $499,000, down 6.7% from a year earlier, a median of 49 days on the market, and 2,506 active condo listings.

## The State's Legislative Response: SB 1044

Recognizing the severity of the crisis, Governor Green convened a Joint Executive and Legislative Condo and Property Insurance Task Force in 2024. The task force's recommendations informed Senate Bill 1044, which was enacted on July 7, 2025, and represents the state's most comprehensive effort to stabilize the property insurance market.

The legislation has several key components:

**Hawaii Property Insurance Association (HPIA) Expansion:** HPIA, the state's insurer of last resort, is now authorized to write property insurance (excluding hurricane coverage) for eligible condominium buildings statewide. This provides a safety net for buildings that cannot obtain coverage in the private market. The law limits this coverage to one five-year period per building. As of the last public update, in April 2026, HPIA's product for condo buildings was still in development and its rollout had been delayed, so ask your association's insurance agent whether it is available yet.

**Hawaii Hurricane Relief Fund (HHRF) Reactivation:** The HHRF, which had been dormant, was reactivated and authorized to offer hurricane insurance policies to high-rise condominiums for the first time. The HHRF began accepting applications on June 24, 2025. It sells hurricane-only coverage that sits above a building's primary hurricane policy, with a maximum limit of $140 million. It had 106 policies in force at its peak in May 2026 and 94 in October 2026, as private insurers won some accounts back. To fund its operations, the HHRF can impose a temporary flat recording fee of up to $44 per property document and assess licensed property and casualty insurers.

**Condominium Loan Program:** SB 1044 created a new loan program administered by the Hawaii Green Infrastructure Authority, providing low-cost financing for critical building repairs such as pipe replacement, fire sprinklers, and roofing. The program is backed by $20 million in general obligation bonds and $5 million transferred from the HHRF. The program launched on May 11, 2026, but as of December 2026 its page lists it as on hold, and the law allows no new loans after June 30, 2027. Additionally, C-PACER (Commercial Property Assessed Clean Energy and Resilience) loans were authorized for condo associations to fund resilience improvements.

**Insurance Market Study:** The legislation directs the Insurance Commissioner to conduct a comprehensive study on long-term strategies to stabilize Hawaii's property insurance market, with reports due before the 2026 and 2027 legislative sessions. The interim report, filed in December 2025, said rates were decreasing but that it was too soon to judge whether the law's measures were working. The final report is due before the 2027 session.

## Early Signs of Relief

By late 2025, there were encouraging signs that the legislative response was beginning to have its intended effect. Hawaii News Now reported in December 2025 that condo owners were seeing significant reductions in insurance premiums as the state-run insurance products created new competition in the market. The availability of a state backstop appears to be giving private insurers more confidence to remain in or re-enter the Hawaii market, which in turn is putting downward pressure on premiums.

The easing continued through 2026. At an April 2026 legislative briefing, hurricane coverage that had cost some buildings more than $1 per $100 of insured value at the peak was reported at 20 to 30 cents for some buildings, compared with roughly 8 to 9 cents before the 2023 Lahaina fire. In November 2026 the hurricane fund's board noted that the private surplus-lines market had softened substantially and that the fund was losing renewals to private insurers. Premiums are coming down, but they remain well above where they were before 2023.

However, the recovery is uneven. Buildings that have addressed deferred maintenance and can demonstrate good risk management are seeing the most improvement. Older buildings with significant deferred maintenance or structural issues continue to face challenging insurance conditions.

## What Condo Buyers Should Do

If you are considering purchasing a condo in Hawaii, the insurance landscape demands additional due diligence beyond what was necessary just a few years ago.

**Review the Master Policy:** Before making an offer, request a copy of the building's master insurance policy and current Certificate of Insurance. Verify that the building carries 100% replacement cost coverage. If it does not, understand that obtaining a conventional mortgage may be difficult or impossible.

**Understand the Policy Type:** Master policies come in two types — "bare walls-in" (covering only the building structure) and "all-in" (covering original fixtures and installations). This distinction determines how much personal HO-6 coverage you need for your individual unit.

**Examine HOA Financials:** Review the association's operating budget, reserve study, and recent meeting minutes. Look specifically at insurance line items to understand how much of your monthly fees go toward insurance and whether significant increases are anticipated. Ask about any pending or recently completed special assessments related to insurance or building repairs.

**Check Lending Eligibility:** Ask your lender whether the building is approved for conventional, FHA, or VA financing. If the building has known insurance deficiencies or appears on Fannie Mae's restricted list, financing options may be limited.

**Assess Building Condition:** Buildings that have kept up with maintenance — particularly plumbing, electrical systems, fire safety, and building envelope — are in the best position for favorable insurance terms. Ask about the building's maintenance history and any planned capital improvements.

**Budget for Insurance Costs:** Factor in both your share of the master policy (through HOA fees) and your personal HO-6 unit-owners policy. Standard HO-6 policies in Hawaii typically do not cover floods or earthquakes, and hurricane coverage often carries a separate, higher deductible (typically 2–5% of coverage). Consider additional loss assessment coverage, which protects you if the association levies a special assessment after a disaster that exceeds the master policy limits.

**Check the Flood Maps:** FEMA's updated Flood Insurance Rate Maps for Oahu took effect on June 10, 2026. Properties newly placed in high-risk flood zones must carry flood insurance when they have a federally backed mortgage. Look up the building before you make an offer and factor any flood premium into your budget.

## What Current Condo Owners Should Do

If you already own a condo in Hawaii, staying proactive is essential.

**Stay Informed:** Attend board meetings and review all communications about insurance renewals, premium changes, and special assessments. Understand how your building's insurance costs compare to similar properties.

**Advocate for Maintenance:** Support timely building maintenance and capital improvements. Buildings in good condition are more attractive to insurers and command better premium rates. Deferred maintenance is one of the primary factors driving coverage denials and premium spikes.

**Review Your HO-6 Policy:** Ensure your personal unit-owners policy provides adequate coverage for your interior improvements, personal property, and liability. Consider increasing your loss assessment coverage given the current environment.

**Explore State Programs:** If your building is struggling to obtain affordable coverage, encourage your board to explore HPIA and HHRF options, as well as the new Condominium Loan Program for needed repairs.

## The Mortgage Perspective

From a lending standpoint, the condo insurance crisis underscores the importance of working with a lender who has deep experience in the Hawaii market. A knowledgeable local lender can help you navigate building-specific insurance issues, identify which buildings are eligible for conventional financing, and structure your loan to account for the full cost of ownership — including potentially elevated HOA fees.

If you are considering a condo purchase or refinance and have questions about how insurance conditions might affect your specific situation, I am happy to review the details with you and provide guidance tailored to your circumstances.

For details on your personal unit-owners policy, read our guide to [HO-6 insurance for Hawaii condos](/knowledge-base/ho6-insurance-hawaii-condos). And because FEMA's updated Oahu flood maps took effect on June 10, 2026, understand how [the new flood zone designations](/knowledge-base/fema-oahu-flood-zone-maps-2026) can affect your insurance costs and mortgage qualification.

## Key Takeaways

Hawaii's condo insurance crisis is a complex, evolving situation driven by global reinsurance costs, climate risk, insurer withdrawals, and deferred building maintenance. The state's legislative response through SB 1044 has created new safety nets and early signs of premium relief are emerging. However, buyers and owners must exercise heightened due diligence — reviewing master policies, understanding HOA financials, verifying lending eligibility, and budgeting for the full spectrum of insurance costs. Working with experienced local professionals who understand these dynamics is more important than ever.

## Frequently Asked Questions

**Why is condo insurance so expensive in Hawaii?**
Four factors are driving it. Global reinsurance prices have surged since 2022, and Hawaii's small, isolated market is especially sensitive to them. Insurers repriced risk across the islands after the August 2023 Maui wildfires. Several major carriers reduced their Hawaii exposure or stopped writing new condo master policies. Many older buildings from the 1960s and 1970s have deferred maintenance, which insurers treat as higher risk.

**Can I get a mortgage on a Hawaii condo that does not have full insurance coverage?**
It may be difficult or impossible with a conventional loan. Fannie Mae and Freddie Mac require the building's master policy to provide 100% replacement cost coverage. When a building falls short, lenders cannot sell those mortgages on the secondary market, so they either stop lending in the building or impose significantly stricter terms. Ask your lender whether the building is approved for conventional, FHA or VA financing.

**What does SB 1044 do for Hawaii condo buildings?**
SB 1044, enacted July 7, 2025, creates state backstops for condo insurance. It lets the Hawaii Property Insurance Association write non-hurricane property coverage for eligible condo buildings, limited to 60 months per building. It reactivated the Hawaii Hurricane Relief Fund to offer hurricane policies to high-rise condos. It also created a Condominium Loan Program for repairs such as pipe replacement, fire sprinklers and roofing.

**What insurance documents should I review before buying a condo in Hawaii?**
Request the building's master insurance policy and current Certificate of Insurance before you make an offer, and verify that the building carries 100% replacement cost coverage. Check whether the master policy is bare walls-in or all-in, since that determines how much HO-6 coverage you need. Also review the association's operating budget, reserve study and recent meeting minutes, and ask about pending or recent special assessments.`,
  },
  {
    slug: "how-lenders-calculate-income",
    title: "How Lenders Calculate Income for Mortgage Qualifying",
    excerpt: "A comprehensive guide to how mortgage lenders evaluate W-2, self-employment, rental, and other income sources to determine your qualifying income.",
    category: "Credit & Finance",
    readTime: "8 min",
    date: "2026-03-15",
    lastUpdated: "March 2026",
    image: "/images/heroes/how-lenders-calculate-income.webp",
    content: `One of the most common questions I hear from borrowers is: "I make good money — why doesn't the lender see it that way?" The answer lies in how mortgage lenders calculate qualifying income, which is often very different from what you see on your pay stub or deposit into your bank account each month.

Understanding how lenders evaluate income is critical because it directly determines how much house you can afford. This guide breaks down the income calculation methods for every major income type, explains the debt-to-income ratios that govern your approval, and highlights the mistakes that most commonly reduce a borrower's qualifying power.

## W-2 Employees: Base Salary

For salaried W-2 employees, base income calculation is relatively straightforward. Lenders verify your current salary through your most recent pay stubs (typically covering the last 30 days) and your W-2 forms from the past two years. They confirm employment directly with your employer through a Verification of Employment (VOE).

If you recently changed jobs but stayed in the same field, most lenders will accept your new salary without requiring a two-year history at the new employer. However, if you changed industries or took a significant pay cut, expect additional scrutiny.

The key calculation is simple: your annual salary divided by 12 equals your gross monthly qualifying income. For example, a $96,000 annual salary yields $8,000 per month in qualifying income.

## Variable Income: Overtime, Bonuses, and Commissions

This is where income calculation gets more nuanced. Overtime, bonuses, and commission income are considered "variable" income, and lenders treat them differently from base salary.

The fundamental rule is the **two-year averaging requirement**. Lenders will average your variable income over the most recent 24 months to determine a stable monthly figure. If you earned $12,000 in overtime in Year 1 and $18,000 in Year 2, your qualifying overtime income would be ($12,000 + $18,000) / 24 = $1,250 per month.

Critically, lenders also look at the **trend**. If your variable income is declining year over year, the lender may use the lower of the two years or exclude the income entirely. If it is increasing, they will typically use the two-year average. Some lenders may use a 12-month average if the trend is clearly upward and the borrower has a longer history.

For commission income to be used, it must represent more than 25% of your total earnings, and you must have a documented two-year history of receiving it. If commission makes up less than 25% of your income, it is generally treated like bonus income.

## Self-Employed Borrowers

Self-employment income calculation is the most complex area of mortgage qualifying, and it is where the most borrowers are surprised by their qualifying income.

Lenders require your **personal and business tax returns for the most recent two years**, including all schedules. For sole proprietors, this means Schedule C of your Form 1040. For S-corporation owners, it means your personal return plus the corporate Form 1120-S. For partnerships, it means your personal return plus the partnership Form 1065 and your K-1.

The critical concept self-employed borrowers must understand is that **lenders use your taxable income, not your gross revenue**. Every business deduction you take on your tax return reduces your qualifying income. That home office deduction, vehicle depreciation, meals and entertainment write-off, and equipment expense that saved you thousands in taxes? They all reduce the income a lender will count.

Here is a simplified example:

- Gross business revenue: $250,000
- Business expenses and deductions: -$120,000
- Net profit (Schedule C, Line 31): $130,000
- Depreciation add-back: +$15,000
- Qualifying income: $145,000 / 12 = **$12,083/month**

Lenders do add back certain non-cash deductions like depreciation and depletion because these reduce taxable income without representing actual cash outflow. However, most other deductions are not added back.

The two-year average applies here as well. If your net income was $130,000 in Year 1 and $150,000 in Year 2, the lender averages the two: ($130,000 + $150,000) / 24 = $11,667 per month. If Year 2 is lower than Year 1, expect the lender to use the lower year or require an explanation for the decline.

## Rental Income

If you own rental properties, lenders use **Schedule E** of your tax return to calculate qualifying rental income. The standard approach follows what is known as the **75% rule**: lenders count only 75% of your gross rental income to account for vacancies and maintenance expenses.

However, the actual calculation is more nuanced. For properties you already own, lenders look at your Schedule E net rental income (after expenses), add back depreciation and any mortgage interest already deducted, and then use that figure. For properties you are purchasing as investment properties, lenders use 75% of the projected market rent (supported by an appraisal) and offset it against the full PITIA (principal, interest, taxes, insurance, and association dues) for that property.

If your rental properties show a net loss on Schedule E, that loss is **added to your monthly debts** in the DTI calculation, reducing your qualifying power. This is a common surprise for real estate investors who show paper losses for tax purposes.

## Social Security, Pension, and Retirement Income

Non-taxable income sources like Social Security benefits, certain disability payments, and some pension income receive favorable treatment in mortgage qualifying. Lenders are permitted to **"gross up" non-taxable income by 25%** to account for the fact that the borrower does not pay federal income tax on these funds.

For example, if you receive $3,000 per month in Social Security benefits that are not subject to federal income tax, the lender can count $3,750 per month ($3,000 x 1.25) as your qualifying income. This gross-up makes a meaningful difference in purchasing power.

To use retirement income, lenders must verify that the income will continue for at least three years from the date of the mortgage application. For Social Security, this is typically straightforward. For pension or annuity income, the lender will request documentation showing the payment terms.

## Part-Time and Second Job Income

Part-time employment and second job income can be used for qualifying, but the borrower must demonstrate a **two-year history** of maintaining the additional employment alongside their primary job. The lender needs to see that the borrower has consistently worked both positions and that the additional income is likely to continue.

If you recently started a part-time job, that income generally cannot be used for qualifying until you have a 24-month track record. There are limited exceptions — for example, if the part-time work is in the same field as your primary employment and you have a strong overall employment history.

## Employment Gaps

Lenders scrutinize any gaps in employment during the most recent two years. A gap of 30 days or less typically requires no explanation. Gaps of one to six months require a written explanation and evidence that you have been back at work for at least six months with stable income. Gaps longer than six months raise significant red flags and may require the borrower to demonstrate a longer period of re-employment before qualifying.

Common acceptable explanations include seasonal employment (with documented history), maternity or paternity leave, medical leave with full recovery, and education or training that led to higher-paying employment. Unexplained gaps or gaps due to termination require more documentation and may limit your loan options.

## Debt-to-Income Ratios: The Final Gatekeeper

Once your qualifying income is calculated, lenders apply it against your monthly debts using two DTI ratios:

**Front-End DTI (Housing Ratio):** This measures your proposed monthly housing payment (principal, interest, taxes, insurance, HOA, and PMI if applicable) as a percentage of your gross monthly income.

**Back-End DTI (Total Debt Ratio):** This measures all of your monthly debt obligations — housing payment plus car loans, student loans, credit card minimum payments, personal loans, child support, and alimony — as a percentage of your gross monthly income.

The maximum DTI limits vary by loan type:

- **Conventional loans:** The standard guideline is 28% front-end and 36% back-end, but Fannie Mae's Desktop Underwriter (DU) will approve borrowers with back-end DTIs up to 50% with strong compensating factors such as high credit scores, significant reserves, or large down payments.
- **FHA loans:** The standard guideline is 31% front-end and 43% back-end, but FHA's automated underwriting system (AUS) can approve borrowers up to 56.99% back-end DTI with compensating factors.
- **VA loans:** VA does not impose a strict front-end ratio. The guideline back-end DTI is 41%, but VA lenders routinely approve borrowers above 41% — sometimes up to 60% or higher — if residual income requirements are met. VA's residual income test is unique and often more generous than DTI alone.

In Hawaii's high-cost market, DTI ratios are particularly important because housing costs consume a larger share of income than in most mainland markets. A borrower earning $10,000 per month with a $4,500 housing payment already has a 45% front-end ratio before any other debts are counted.

## Common Mistakes That Reduce Qualifying Income

After years of helping borrowers through the qualification process, these are the mistakes I see most frequently:

**Aggressive tax deductions before applying.** Self-employed borrowers who maximize deductions to minimize taxes often discover they have significantly reduced their qualifying income. If you plan to buy a home in the next two years, discuss your tax strategy with both your CPA and your mortgage lender.

**Unreported cash income.** Income that does not appear on your tax returns does not exist for mortgage qualifying purposes. If you receive cash payments, tips, or side income that you do not report, a lender cannot count it.

**Changing jobs during the process.** Switching from salaried to commission-based compensation, moving from W-2 to self-employment, or changing industries can disrupt your qualification. Always consult your lender before making employment changes during the mortgage process.

**Not documenting rental income properly.** If you have rental properties, ensure your Schedule E accurately reflects your rental income and that you have signed leases to support the figures.

**Ignoring the impact of new debt.** Taking on a car payment, opening new credit cards, or co-signing a loan for a family member all increase your monthly obligations and reduce the mortgage amount you qualify for.

**Forgetting about student loan payments.** Even if your student loans are in deferment or on an income-driven repayment plan, lenders must count a monthly payment in your DTI. For conventional loans, if no payment is reported, the lender uses 0.5% of the outstanding balance as the monthly payment. For FHA loans, it is 1% of the outstanding balance.

## Hawaii-Specific Considerations

Hawaii's high cost of living and unique employment landscape create additional considerations for income qualification. Many Hawaii residents work multiple jobs or have seasonal employment tied to the tourism industry. Military members stationed in Hawaii may receive Basic Allowance for Housing (BAH), which is counted as qualifying income for VA loans and can significantly boost purchasing power given Hawaii's high BAH rates.

Additionally, Hawaii's high property values mean that even borrowers with strong incomes may find themselves pushing DTI limits. Working with a lender who understands how to structure loans for Hawaii's market — including using the higher conforming loan limits available in Honolulu County — can make the difference between an approval and a denial.

## Key Takeaways

Your qualifying income is determined by documented, stable, and likely-to-continue income as reflected on your tax returns and verified by your employer. Variable income requires a two-year history and is averaged. Self-employed income is based on taxable income, not gross revenue. Non-taxable income can be grossed up by 25%. And your DTI ratio — the relationship between your income and your debts — is the final test that determines how much home you can afford.

If you are planning to buy a home and want to understand exactly how your income will be calculated, I am happy to run the numbers with you. A pre-approval conversation is the fastest way to know where you stand and what steps you can take to maximize your qualifying power.

If you have a 401k, learn how [borrowing from your retirement account](/knowledge-base/401k-loan-home-purchase) can provide down payment funds without counting against your DTI. Military members should also review our [VA Loans in Hawaii guide](/knowledge-base/va-loans-hawaii-military) for details on how BAH and other allowances boost qualifying income.

## Frequently Asked Questions

**How do mortgage lenders calculate income if I am self-employed?**
Lenders use your taxable income, not your gross revenue. They require personal and business tax returns for the most recent two years and average the net income, adding back non-cash deductions such as depreciation. Most other write-offs reduce your qualifying income. If the second year is lower than the first, expect the lender to use the lower year or ask for an explanation of the decline.

**Does overtime, bonus or commission income count toward a mortgage in Hawaii?**
Yes, if you have a two-year history of receiving it. Lenders typically average variable income over the most recent 24 months, so $12,000 of overtime one year and $18,000 the next counts as $1,250 a month. They also look at the trend. If the income is declining, the lender may use the lower year or exclude it entirely.

**What debt-to-income ratio do I need to qualify for a mortgage?**
It depends on the loan type. Conventional guidelines are 28% for housing and 36% for total debt, though automated underwriting may approve total ratios up to 50% with strong compensating factors. FHA guidelines are 31% and 43%, with approvals possible up to 56.99% with compensating factors. VA loans have no strict housing ratio and a 41% guideline for total debt.

**Can I use a second job or part-time income to qualify for a mortgage in Hawaii?**
Yes, if you can show a two-year history of working the additional job alongside your primary job. The lender needs to see that you have consistently held both positions and that the income is likely to continue. Income from a part-time job you recently started generally cannot be used until you have a 24-month track record, with limited exceptions for work in the same field.`,
  },
  {
    slug: "va-assumable-loans-pros-cons",
    title: "VA Assumable Loans: The Pros and Cons",
    excerpt: "Everything you need to know about assuming a VA loan — from locking in a low rate to navigating the entitlement trap and equity gap.",
    category: "VA Loans",
    readTime: "9 min",
    date: "2026-03-15",
    image: "/images/heroes/va-assumable-loans-pros-cons.webp",
    content: `**Yes — a VA loan in Hawaii can be assumed by a qualified buyer, veteran or not, with the servicer's approval: the buyer takes over the existing balance and rate, pays a 0.5% VA funding fee (unless exempt), and must occupy the home. The catch on Oahu is the equity gap — the buyer must cover the difference between the price and the loan balance in cash or secondary financing — and the seller's entitlement stays tied up unless the buyer is a veteran who substitutes their own.** Here is how the process works, who it suits, and where it goes wrong.

*By Jay Miller — NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise](/zero-down-in-paradise) · Updated September 14, 2026*

When today's rates are well above the rate on an existing loan, the idea of taking over someone else's 2.75% or 3.25% VA loan sounds almost too good to be true. And while VA loan assumption is a real strategy, it comes with complexities that every buyer and seller should understand before pursuing it.

This article explains how VA loan assumptions work, who can assume them, and the critical trade-offs involved — including the entitlement trap that catches many sellers off guard.

## What Is a VA Loan Assumption?

A loan assumption is a transaction where a buyer takes over the seller's existing mortgage — including the remaining balance, the interest rate, and the repayment terms. Instead of originating a new loan at today's rates, the buyer steps into the seller's shoes and continues making payments under the original loan terms.

Most conventional and FHA loans have "due-on-sale" clauses that prevent assumption (with limited exceptions for FHA loans originated before December 1989). VA loans, however, are **assumable by design**. This feature is built into every VA-guaranteed mortgage, a VA benefit many buyers and sellers overlook.

## Why VA Assumable Loans Are in High Demand

The math tells the story. According to Veterans United, approximately 74% of VA homeowners currently hold mortgage rates below 5%, and a significant portion hold rates below 3.5% — locked in during the historically low-rate environment of 2020-2022.

Consider this comparison on a $500,000 loan balance:

- **Assumed VA loan at 2.75% (30-year):** $2,041/month principal and interest
- **New conventional loan at 6.75% (30-year):** $3,243/month principal and interest
- **Monthly savings:** $1,202
- **Savings over remaining loan term:** Potentially $300,000+

That monthly savings of over $1,200 represents enormous purchasing power. That can mean qualifying for more home or lowering your housing cost. It is why VA assumable loans draw attention when rates are high.

## Who Can Assume a VA Loan?

Here is a fact that surprises many people: **both veterans and non-veterans can assume a VA loan**. You do not need to be VA-eligible to assume a VA mortgage. However, the implications differ significantly depending on the assuming buyer's veteran status, and this is where the entitlement trap comes into play.

**Veteran assumes from veteran:** If the assuming buyer is a VA-eligible veteran with sufficient remaining entitlement, they can substitute their own entitlement for the seller's. This releases the seller's entitlement, allowing the seller to use their VA benefit again for a future home purchase. This is the cleanest scenario for both parties.

**Non-veteran assumes from veteran:** A non-veteran buyer can assume the VA loan, but they cannot substitute VA entitlement because they have none. This means the **seller's VA entitlement remains tied to the assumed loan** until it is paid off in full. The seller cannot use their VA loan benefit again until the assumed loan is satisfied — which could be decades.

## The Entitlement Trap

The entitlement trap is the single most important consideration for sellers contemplating a VA loan assumption by a non-veteran buyer.

When a non-veteran assumes your VA loan, your entitlement — the VA's guarantee that backs the loan — stays attached to that property. You effectively lose access to one of the most valuable benefits of your military service until the assuming buyer pays off the loan, refinances into a different loan product, or sells the property.

For a seller who plans to buy another home using a VA loan, this is a dealbreaker unless they have sufficient remaining entitlement (which is possible for veterans with full entitlement who are assuming a loan below the county loan limit). For a seller who does not plan to use their VA benefit again — perhaps a retiree who is downsizing to a paid-off property — the entitlement trap may be less concerning.

The key question every seller must ask: **"Will I need my VA loan benefit in the future?"** If the answer is yes, only consider assumptions by VA-eligible buyers who can substitute their own entitlement.

## The Equity Gap Problem

The equity gap is the other major challenge with VA loan assumptions. The assuming buyer must cover the difference between the home's sale price and the remaining loan balance — and this gap is often substantial.

Example:
- Home sale price: $750,000
- Remaining VA loan balance: $450,000
- Equity gap: **$300,000**

The buyer must bring $300,000 to the table. This can come from cash savings, proceeds from selling another property, or a second mortgage. However, finding a lender willing to provide a second mortgage behind an assumed VA loan can be challenging, and the combined payments may negate some of the interest rate savings.

As home values have appreciated significantly since 2020-2022 (when most of these low-rate VA loans were originated), the equity gaps have grown larger. A home purchased for $600,000 in 2021 with a VA loan might now be worth $750,000 or more, but the loan balance has only been paid down modestly — creating a gap of $250,000-$350,000 that the assuming buyer must bridge.

## The Assumption Process

VA loan assumption is not automatic. The assuming buyer must qualify with the existing lender (the servicer of the VA loan), and the process typically takes 60-90 days — significantly longer than a standard purchase transaction.

The steps include:

1. **Request assumption package:** The seller contacts their loan servicer to request an assumption application package.
2. **Buyer applies:** The assuming buyer completes the application, providing income documentation, credit reports, and asset verification — similar to a standard mortgage application.
3. **Lender underwrites:** The servicer underwrites the assuming buyer to ensure they can afford the payments. The buyer must meet the lender's credit and income requirements.
4. **VA approval:** The VA must approve the assumption. If the buyer is a veteran substituting entitlement, the VA processes the entitlement transfer.
5. **Closing:** The assumption closes, the buyer takes over the loan, and the seller receives their equity (sale price minus remaining loan balance).

The VA charges a **0.5% funding fee** on assumptions, which is significantly lower than the 2.15% (or higher) funding fee on new VA purchase loans. This represents additional savings for the buyer.

## Pros and Cons Summary

**Pros for the Buyer:**
- Lock in a significantly lower interest rate than currently available
- Lower monthly payments compared to a new loan at market rates
- Lower VA funding fee (0.5% vs. 2.15%+)
- No appraisal required in many cases (the original appraisal stands)
- Non-veterans can access VA loan terms

**Cons for the Buyer:**
- Large equity gap requiring substantial cash or a second mortgage
- Longer closing timeline (60-90 days)
- Must qualify with the existing servicer, which may have stricter requirements
- Cannot negotiate loan terms — you inherit the existing terms
- Second mortgage rates may be high, reducing net savings

**Pros for the Seller:**
- Attractive selling feature that can command a higher sale price
- Buyer pool expands to include those seeking below-market rates
- Faster sale in a competitive market
- Release of liability (if properly processed)

**Cons for the Seller:**
- Entitlement trap if assumed by a non-veteran
- Longer closing process may deter time-sensitive sellers
- Seller remains liable if release of liability is not obtained
- Limited control over the assumption process (servicer-driven)

## Practical Advice for Buyers

If you are considering assuming a VA loan, start by calculating the true cost savings. Factor in the equity gap, any second mortgage costs, and the assumption fees. Compare the total cost of assumption against simply obtaining a new loan at current rates. In many cases, the savings are substantial — but not always.

Work with a real estate agent who has experience with VA assumptions, as the process is unfamiliar to many agents. Ensure your purchase contract includes appropriate timelines and contingencies for the assumption process.

## Practical Advice for Sellers

If you are selling a home with a low-rate VA loan, your assumable mortgage is a genuine competitive advantage. Market it prominently in your listing. However, before agreeing to an assumption, consult with a VA-knowledgeable lender to understand the entitlement implications.

If preserving your entitlement is important, consider requiring that the assuming buyer be VA-eligible with sufficient entitlement to substitute. This protects your future VA loan benefit while still leveraging the assumable feature to attract buyers.

## The Hawaii Context

In Hawaii's high-cost market, VA loan assumptions are particularly relevant. Hawaii has one of the highest concentrations of military personnel and veterans in the country, and many service members purchased homes during the 2020-2022 low-rate window. With Hawaii's median home prices well above $700,000 on Oahu, the equity gaps can be significant — but so are the monthly savings from assuming a sub-3% rate versus originating a new loan near 7%.

For military families PCSing (receiving Permanent Change of Station orders) out of Hawaii, offering their VA loan for assumption can help a listing stand out and may support a higher price. For buyers — both military and civilian — assuming a VA loan in Hawaii can mean the difference between affording a home and being priced out of the market.

If you are considering a VA loan assumption — whether as a buyer or seller — I can help you evaluate the numbers, understand the entitlement implications, and navigate the process. This is one of the most complex but potentially rewarding transactions in real estate, and having experienced guidance makes all the difference.

For a broader overview of VA loan benefits in Hawaii, see our [complete VA loans guide](/knowledge-base/va-loans-hawaii-military). If you are purchasing with a new VA loan rather than assuming one, learn whether [your VA funding fee may be tax deductible](/knowledge-base/va-funding-fee-tax-deductible).

## Frequently Asked Questions

**Can a non-veteran assume a VA loan in Hawaii?**
Yes. Both veterans and non-veterans can assume a VA loan, and you do not need to be VA-eligible. You must qualify with the loan's existing servicer, which reviews your income, credit and assets, and the assumption must be approved before closing. You take over the remaining balance, the interest rate and the repayment terms, and you must occupy the home.

**What happens to the seller's VA entitlement when a VA loan is assumed?**
It depends on who assumes the loan. If the buyer is a VA-eligible veteran with sufficient remaining entitlement, they can substitute their own entitlement and release the seller's. If the buyer is a non-veteran, the seller's entitlement stays tied to the assumed loan until it is paid off in full, which could be decades. Sellers who need their VA benefit again should consider only VA-eligible buyers.

**How much cash do I need to assume a VA loan on Oahu?**
You need enough to cover the equity gap, which is the difference between the sale price and the remaining loan balance. On a $750,000 sale with a $450,000 VA loan balance, that gap is $300,000. It can come from cash savings, proceeds from another property or a second mortgage, though finding a lender for a second mortgage behind an assumed VA loan can be challenging.

**How long does a VA loan assumption take and what is the funding fee?**
A VA loan assumption typically takes 60 to 90 days, significantly longer than a standard purchase. The seller requests an assumption package from the loan servicer, the buyer applies and is underwritten, and the assumption is approved before closing. The VA charges a 0.5% funding fee on assumptions, compared with 2.15% on a first-use VA purchase loan with less than 5% down.`,
  },
  {
    slug: "ho6-insurance-hawaii-condos",
    title: "HO-6 Insurance: What Every Hawaii Condo Buyer Needs to Know",
    excerpt: "Understanding your unit-owners insurance policy — what it covers, why lenders require it, and how Hawaii's insurance crisis makes it more important than ever.",
    category: "Hawaii Specific",
    readTime: "7 min",
    date: "2026-03-15",
    image: "/images/heroes/ho6-insurance-hawaii-condos.webp",
    content: `If you are buying a condominium in Hawaii, you will need two types of insurance protection: the master policy maintained by your condo association (known as the AOAO — Association of Apartment Owners — in Hawaii), and your personal unit-owners policy, known as an HO-6 policy. While most buyers focus on the purchase price and mortgage rate, understanding your HO-6 insurance is essential — especially in Hawaii's current insurance environment.

This article is a companion to our coverage of Hawaii's condo insurance crisis and focuses specifically on the HO-6 policy that protects your individual unit.

## What Is an HO-6 Policy?

An HO-6 policy — sometimes called "condo insurance" or "walls-in coverage" — is a homeowners insurance policy designed specifically for condominium unit owners. It covers the interior of your unit, your personal belongings, your personal liability, and additional living expenses if your unit becomes uninhabitable due to a covered event.

The HO-6 policy works in tandem with the building's master insurance policy. The master policy covers the building's structure, common areas, and shared systems. Your HO-6 policy covers everything inside your unit that the master policy does not.

## Master Policy Types: Bare Walls-In vs. All-In

The amount of HO-6 coverage you need depends heavily on the type of master policy your building carries. There are two primary types:

**Bare Walls-In (also called "studs out" or "walls out"):** This is the most common type in Hawaii. The master policy covers only the building's structural elements — the exterior walls, roof, floors, and common areas. Everything inside your unit from the drywall inward — including flooring, cabinets, countertops, plumbing fixtures, appliances, electrical wiring, and any improvements or upgrades you have made — is your responsibility to insure through your HO-6 policy.

With a bare walls-in master policy, your HO-6 dwelling coverage needs to be substantial. You are essentially insuring everything it would cost to rebuild the interior of your unit from the studs. For a typical two-bedroom condo in Honolulu, this could range from $50,000 to $150,000 or more depending on the unit's size, finishes, and any renovations.

**All-In (also called "single entity"):** This type of master policy covers the building structure plus the original fixtures, installations, and improvements as they were when the building was first built or as described in the original plans. Your HO-6 policy then only needs to cover your personal property, any upgrades or improvements you have made beyond the original condition, and your personal liability.

With an all-in master policy, your HO-6 dwelling coverage can be lower because the master policy already covers the original interior components. However, if you have renovated your kitchen, upgraded your bathrooms, or made other improvements, you need to ensure your HO-6 covers the cost of those upgrades.

**How to determine your building's policy type:** Request a copy of the building's master insurance policy or Certificate of Insurance from the AOAO. The policy type is specified in the declarations page. Your property manager or AOAO board should be able to provide this information.

## What Your HO-6 Policy Covers

A standard HO-6 policy in Hawaii provides several types of coverage:

**Dwelling Coverage (Building Property):** Covers the interior structure of your unit — walls, floors, ceilings, built-in fixtures, and improvements. The amount needed depends on whether your building has a bare walls-in or all-in master policy.

**Personal Property Coverage:** Protects your furniture, electronics, clothing, appliances, and other personal belongings against covered perils such as fire, theft, vandalism, and water damage. Standard policies cover personal property on a "named perils" basis, meaning only specifically listed events are covered.

**Loss of Use (Additional Living Expenses):** If your unit becomes uninhabitable due to a covered event, this coverage pays for temporary housing, meals, and other additional living expenses while your unit is being repaired. In Hawaii, where hotel and rental costs are high, adequate loss-of-use coverage is particularly important.

**Personal Liability:** Provides financial protection if someone is injured in your unit or if you accidentally cause damage to another unit (for example, a water leak from your unit damages the unit below). Standard liability coverage is typically $100,000, but increasing to $300,000 or $500,000 is recommended.

**Medical Payments to Others:** Covers minor medical expenses for guests injured in your unit, regardless of fault. Standard coverage is typically $1,000-$5,000.

**Loss Assessment Coverage:** This is one of the most important and often overlooked coverages for condo owners. If the AOAO levies a special assessment on unit owners — for example, to cover a deductible on the master policy after a major loss, or to fund repairs that exceed the master policy limits — loss assessment coverage helps pay your share. Standard HO-6 policies include $1,000 in loss assessment coverage, but in Hawaii's current insurance environment, increasing this to $25,000-$50,000 or more is strongly recommended.

## Why Lenders Require HO-6 Coverage

Mortgage lenders require HO-6 insurance as a condition of your loan because the condo unit serves as collateral for the mortgage. If the unit is damaged or destroyed and you cannot afford to repair it, the lender's collateral is at risk.

Lender requirements typically include:

- **Dwelling coverage** equal to at least the replacement cost of the unit's interior (the amount varies by lender and master policy type)
- **The lender named as mortgagee** on the policy so they receive notice of any changes or cancellations
- **Continuous coverage** maintained for the life of the loan

Fannie Mae and Freddie Mac guidelines specify that the HO-6 policy must provide coverage for at least the unit owner's insurable interest in the unit. The maximum deductible allowed is generally 5% of the dwelling coverage amount.

If you allow your HO-6 policy to lapse, your lender will purchase "force-placed" insurance on your behalf — which is significantly more expensive and provides minimal coverage. Maintaining your own HO-6 policy is always the better financial choice.

## How Hawaii's Insurance Crisis Affects Your HO-6

Hawaii's condo insurance crisis, which we cover in detail in our companion article, has direct implications for your HO-6 policy in several ways.

**Higher master policy deductibles mean more exposure for you.** As master policy premiums have skyrocketed, many AOAOs have increased their deductibles to keep premiums manageable. A building that previously had a $25,000 deductible might now carry a $250,000 or even $500,000 deductible. If a covered event occurs and the AOAO must pay that deductible, it will likely be assessed proportionally to unit owners. Your loss assessment coverage is your protection against this scenario.

**Gaps in master policy coverage create personal risk.** If your building's master policy does not provide 100% replacement cost coverage — a situation affecting approximately 400 buildings in Hawaii as of mid-2024 — there is a coverage gap. In the event of a major loss, the shortfall would be assessed to unit owners. Again, robust loss assessment coverage is your safety net.

**HO-6 premiums are rising.** While HO-6 premium increases have been more modest than master policy increases, they are still trending upward in Hawaii. Expect to pay $300-$800 per year for a standard HO-6 policy in Honolulu, depending on your coverage levels, building age, and location. Policies with higher loss assessment coverage or additional endorsements will cost more.

## Tips for Shopping HO-6 Coverage in Hawaii

**Get quotes from multiple insurers.** The Hawaii insurance market is competitive for HO-6 policies even as the master policy market has tightened. Compare quotes from at least three carriers.

**Increase your loss assessment coverage.** Given the current environment, $1,000 in loss assessment coverage is woefully inadequate. Increasing to $25,000-$50,000 typically costs only $25-$75 more per year and provides meaningful protection against special assessments.

**Consider an umbrella policy.** If you want liability coverage beyond the $300,000-$500,000 available on your HO-6, a personal umbrella policy provides an additional $1 million or more in liability protection for a relatively modest premium.

**Understand your flood and earthquake exposure.** Standard HO-6 policies do not cover flood or earthquake damage. If your building is in a flood zone (check FEMA's updated Oahu maps, in effect since June 10, 2026), you may need separate flood insurance. Earthquake coverage is available as an endorsement or separate policy.

**Review your policy annually.** As your building's master policy changes and as you make improvements to your unit, your HO-6 coverage needs may change. Review your policy each year at renewal time.

## How HO-6 Premiums Affect Your Mortgage

Your HO-6 premium is included in your total housing cost when lenders calculate your debt-to-income ratio. While HO-6 premiums are typically modest compared to your mortgage payment and HOA fees, they are part of the equation.

If your lender requires an escrow account (common for loans with less than 20% down), your HO-6 premium will be collected monthly as part of your mortgage payment and paid by the servicer when due. If you do not have an escrow account, you are responsible for paying the premium directly to your insurer.

When budgeting for a Hawaii condo purchase, factor in the full insurance picture: your share of the master policy premium (included in your HOA fees), your HO-6 premium, and any additional flood or earthquake coverage. In today's market, insurance costs represent a larger share of total housing expense than they did just a few years ago.

## Key Takeaways

Your HO-6 policy is your personal safety net as a condo owner. It protects your interior improvements, your personal property, and your financial exposure to building-wide assessments. In Hawaii's current insurance environment — with rising master policy costs, higher deductibles, and coverage gaps in many buildings — adequate HO-6 coverage is more important than it has ever been.

Before purchasing a condo, review the building's master policy type, understand what it does and does not cover, and work with an insurance agent to structure an HO-6 policy that provides comprehensive protection. And as always, factor the full cost of insurance into your homebuying budget.

If you have questions about how insurance costs affect your mortgage qualification or want to discuss the insurance landscape for a specific building you are considering, I am happy to help you work through the details.

For a broader view of the insurance challenges facing Hawaii condos, read our in-depth guide to [Hawaii's condo insurance crisis](/knowledge-base/hawaii-condo-insurance-crisis). FEMA's updated Oahu flood maps took effect on June 10, 2026, so check our article on [the new flood zone designations](/knowledge-base/fema-oahu-flood-zone-maps-2026) to understand how they may affect your building's insurance costs.

## Frequently Asked Questions

**Is HO-6 insurance required to buy a condo in Hawaii?**
Yes, if you have a mortgage. Lenders require HO-6 insurance as a condition of the loan because the unit is their collateral. They typically require dwelling coverage at least equal to the replacement cost of the unit's interior, the lender named as mortgagee and continuous coverage for the life of the loan. If your policy lapses, the lender will buy force-placed insurance, which costs significantly more and provides minimal coverage.

**What is the difference between a bare walls-in and an all-in master policy?**
A bare walls-in master policy covers only the building's structure and common areas, so your HO-6 must insure everything from the drywall inward, including flooring, cabinets, fixtures and appliances. An all-in policy also covers the original fixtures and installations, so your HO-6 mainly covers personal property, your own upgrades and liability. The master policy's declarations page shows which type your building has.

**How much loss assessment coverage should a Hawaii condo owner carry?**
Standard HO-6 policies include only $1,000 of loss assessment coverage, and increasing it to $25,000 to $50,000 or more is strongly recommended in Hawaii. This coverage helps pay your share when the association assesses owners, for example to cover the master policy deductible after a major loss. A building that once carried a $25,000 deductible may now carry $250,000 or even $500,000.

**Is HO-6 insurance included in my monthly mortgage payment?**
It is if your lender requires an escrow account, which is common for loans with less than 20% down. In that case the premium is collected monthly with your mortgage payment and paid by the servicer when due. Without an escrow account, you pay the insurer directly. Either way, lenders include the HO-6 premium in your housing cost when they calculate your debt-to-income ratio.`,
  },
  {
    slug: "temporary-buydown-guide",
    title: "What Is a Temporary Buydown and Should You Ask for One?",
    category: "Loan Types",
    readTime: "8 min read",
    date: "2026-03-16",
    excerpt: "A temporary buydown lets you negotiate a lower rate in the early years of your loan — at the seller's expense. Here's how it works and when to ask for one.",
    image: "/images/heroes/temporary-buydown-guide.webp",
    content: `## What Is a Temporary Buydown?

A **temporary buydown** is a financing arrangement in which the buyer's effective interest rate is reduced for the first one to three years of the loan, then reverts to the full note rate for the remaining term. The cost of the buydown — equal to the total monthly payment savings over the reduced-rate period — is typically paid upfront as a seller concession at closing.

Think of it as a negotiating tool that converts a seller's price reduction into something far more tangible: lower monthly payments during the years when your cash flow is tightest.

## The Three Main Types

There are three standard buydown structures, each named for the rate reductions they provide:

| Buydown Type | Year 1 Rate | Year 2 Rate | Year 3+ Rate |
|---|---|---|---|
| **1/0 Buydown** | Note Rate − 1% | Note Rate | Note Rate |
| **2/1 Buydown** | Note Rate − 2% | Note Rate − 1% | Note Rate |
| **3/2/1 Buydown** | Note Rate − 3% | Note Rate − 2% | Note Rate − 1% (Year 3), then Note Rate |

The "1/0" reduces the rate by 1% for the first year only. The "2/1" reduces by 2% in Year 1 and 1% in Year 2. The "3/2/1" reduces by 3%, then 2%, then 1% in successive years before reverting to the note rate.

## Real Numbers: A $700,000 Loan at 6.25%

To make this concrete, here is what each buydown structure looks like on a $700,000 loan at a 6.25% note rate on a 30-year term:

| Buydown Type | Year 1 Payment | Year 1 Savings/Mo | Seller Credit Needed |
|---|---|---|---|
| **1/0 Buydown** | $3,865 at 5.25% | $445/mo | ~$5,335 |
| **2/1 Buydown** | $3,444 at 4.25% | $866/mo | ~$15,732 |
| **3/2/1 Buydown** | $3,046 at 3.25% | $1,264/mo | ~$30,895 |
| **No Buydown** | $4,310 at 6.25% | — | — |

The note rate payment of $4,310 per month is what the buyer pays from Year 2 (1/0), Year 3 (2/1), or Year 4 (3/2/1) onward. The buydown simply shifts those higher payments into the future — at the seller's expense.

**[→ Run your own numbers with the RealityCents Buydown Calculator](/buydown-calculator)**

## Who Pays for the Buydown?

In the vast majority of cases, the **seller or builder pays** for the buydown as a closing cost concession. The buyer negotiates the seller credit as part of the purchase contract, and the funds are deposited into an escrow account at closing. The mortgage servicer draws from that account each month to make up the difference between the buydown payment and the full note rate payment.

The buyer does not pay a higher rate or a higher loan balance in exchange for the buydown. The note rate on the loan remains unchanged — the buydown is purely a payment subsidy funded by the seller credit.

In some cases, a lender may offer a lender-paid buydown as part of a promotional program, though seller-paid buydowns are far more common in purchase transactions.

## How the Seller Credit Is Calculated

The math is straightforward: the seller credit equals the total monthly savings over the entire buydown period.

For a 2/1 buydown on a $700,000 loan at 6.25%:

- **Year 1:** $866/mo savings × 12 months = $10,397
- **Year 2:** $445/mo savings × 12 months = $5,335
- **Total seller credit:** $15,732

This is the exact amount the buyer should ask the seller to credit at closing. The seller is essentially prepaying the interest rate differential for the buydown period — and the buyer captures every dollar of it in lower monthly payments.

## Why Ask for a Buydown Instead of a Price Reduction?

This is the question most buyers do not think to ask — and it is one of the most important in today's market.

Consider a $700,000 purchase. The seller offers a $16,000 price reduction, bringing the price to $684,000. At 6.25%, the monthly P&I payment drops from $4,310 to approximately $4,212 — a savings of about $98 per month.

Now compare that to a $16,000 seller credit applied as a 2/1 buydown. In Year 1, the buyer saves $866 per month. In Year 2, they save $445 per month. The total seller concession is identical, but the **timing** is radically different.

A price reduction spreads the savings thinly over 30 years. A buydown front-loads the savings into the years when buyers need cash flow the most — when they are moving in, furnishing a home, and adjusting to new expenses.

> **The psychology matters.** A buyer who is stretching to qualify at 6.25% may be far more comfortable knowing their first-year payment is $866 lower per month. That breathing room in Year 1 and Year 2 can be the difference between a confident buyer and a stressed one.

## The Cash Flow Argument

Most buyers are cash-constrained in the early years of homeownership. Down payment, closing costs, moving expenses, and immediate home needs all compete for the same dollars. A buydown addresses this directly by reducing the monthly obligation during the period of maximum financial stress.

By Year 3 or Year 4, when the full note rate kicks in, most buyers have settled in, potentially received raises, and adjusted their budget. The higher payment is more manageable at that point than it would have been on day one.

## When a Buydown Makes Sense — and When It Doesn't

A temporary buydown is a strong negotiating tool in the right circumstances, but it is not always the optimal choice.

**A buydown makes the most sense when:**
- You expect your income to grow over the next two to three years
- You are cash-flow constrained in the early years of ownership
- You plan to stay in the home for at least three to five years
- The seller is motivated and willing to offer concessions
- Rates are elevated and you expect to refinance within three to five years — the buydown savings are yours to keep regardless of whether you refinance

**A buydown may not be the best choice when:**
- You plan to sell or refinance within the first year (you may not recoup the full benefit)
- The seller is unwilling to offer a large enough credit to fund a meaningful buydown
- You would benefit more from a price reduction that lowers your loan amount and long-term interest cost
- You are already at the top of your budget and the note rate payment is unaffordable regardless of the buydown

## Hawaii-Specific Context: How Seller Credits Work

In Hawaii real estate transactions, seller credits (also called seller concessions) are a standard and accepted part of the purchase contract. They are negotiated in the purchase agreement and appear on the closing disclosure as a credit toward the buyer's closing costs.

Conventional loan guidelines generally allow seller credits of up to 3% of the purchase price for loans with less than 10% down, and up to 6% for loans with 10% or more down. VA loans allow up to 4% in seller concessions. FHA loans allow up to 6%.

In Hawaii's high-cost market, where median home prices in Honolulu regularly exceed $700,000, a 2/1 buydown seller credit of $16,000 to $25,000 is well within the allowable concession limits for most loan types. Buyers should work with their lender to confirm the specific concession limits for their loan program before negotiating.

It is also worth noting that in Hawaii's slower market segments — particularly higher-priced condos and single-family homes that have been sitting on the market — sellers are increasingly open to concession requests. A buydown ask is often more palatable to a seller than a price reduction because it does not affect the recorded sale price, which matters for comparable sales in the neighborhood.

## Practical Advice for Hawaii Buyers

If you are purchasing a home in Hawaii and rates are elevated, here is a practical approach to incorporating a buydown into your negotiation:

**Step 1: Calculate your buydown cost before making an offer.** Use the [RealityCents Buydown Calculator](/buydown-calculator) to determine the exact seller credit needed for a 1/0, 2/1, or 3/2/1 buydown based on your specific loan amount and rate. This gives you a precise number to include in your offer.

**Step 2: Frame the ask as a seller concession, not a price cut.** Sellers are often more receptive to a credit than a price reduction. Present it as a closing cost credit equal to the buydown cost — most listing agents understand this structure.

**Step 3: Confirm concession limits with your lender.** Before finalizing the offer, verify with your lender that the seller credit amount is within the allowable limits for your loan type and down payment.

**Step 4: Understand the note rate.** The buydown does not change your note rate — the rate on your loan documents remains the full rate. Your qualifying payment for DTI purposes is also calculated at the note rate, not the buydown rate, for most loan programs.

**Step 5: Plan for Year 3 (or Year 4).** Know what your full note rate payment will be and make sure it is comfortably within your budget. If rates have dropped by then, you may be refinancing anyway — but plan as if you will not.

## The Bottom Line

A temporary buydown is one of the most underutilized tools in a buyer's negotiating toolkit. In a high-rate environment, it converts seller concessions into immediate, meaningful payment relief during the years when buyers need it most. The math is transparent, the structure is straightforward, and the benefit is real.

If you are purchasing a home in Hawaii and want to understand whether a buydown makes sense for your specific scenario, I can run the numbers with you and help you structure the ask.

## Frequently Asked Questions

**Should I ask for a temporary buydown or a price reduction?**
A buydown usually does more for your early cash flow, while a price reduction lowers your loan amount and long-term interest cost. In one worked example, a $16,000 price cut on a $700,000 purchase lowered the payment by about $98 a month, while the same credit used for a 2/1 buydown saved about $866 a month in year one and $445 in year two.

**How much does a 2/1 buydown cost and who pays for it?**
The cost equals the total monthly payment savings over the buydown period, and in most cases the seller or builder pays it as a closing cost concession. In a worked example on a $700,000 30-year loan, the seller credit for a 2/1 buydown came to about $15,732. The funds sit in an escrow account and the servicer draws from it each month.

**How much can a seller contribute toward a buydown in Hawaii?**
Conventional loan guidelines generally allow seller credits of up to 3% of the purchase price with less than 10% down and up to 6% with 10% or more down. VA loans allow up to 4% in seller concessions, and FHA loans allow up to 6%. Confirm the specific limit for your loan program and down payment with your lender before you write the offer.

**Do I qualify at the buydown rate or the full note rate?**
You qualify at the full note rate for most loan programs. A temporary buydown does not change the rate on your loan documents. It only subsidizes your payment for the first one to three years, after which the payment returns to the full note rate amount. Know what that full payment will be and make sure it fits comfortably in your budget.

---

**[→ Calculate Your Buydown Savings](/buydown-calculator)**

Use the RealityCents Buydown Calculator to compare 1/0, 2/1, and 3/2/1 buydown structures side-by-side — with exact seller credit amounts and year-by-year payment tables.

---

*Ready to get pre-approved and start negotiating? [Apply with Jay Miller at CMG Home Loans](https://my.cmghomeloans.com/homehub/signup/jaym@cmghomeloans.com?from_mobile_share=true) or call Jay Miller at (808) 207-1417.*

For a complete breakdown of all the costs involved in a Hawaii home purchase, see our guide to [understanding closing costs in Hawaii](/knowledge-base/understanding-closing-costs-hawaii). If you are a first-time buyer, our [First-Time Homebuyer's Guide to Hawaii](/knowledge-base/first-time-homebuyer-guide-hawaii) covers the full process from pre-approval to closing.`,
  },
  {
    slug: "dscr-loans-hawaii",
    title: "DSCR Loans for Hawaii Vacation Rental and Investment Properties",
    excerpt: "How real estate investors can use Debt Service Coverage Ratio loans to finance Hawaii vacation rentals and investment properties without relying on personal income or tax returns.",
    featured: true,
    category: "Investment",
    readTime: "8 min",
    date: "2026-04-05",
    lastUpdated: "April 2026",
    image: "/images/heroes/dscr-loans-hawaii.webp",
    content: `*Last Updated: April 2026*

Hawaii is one of the most unique real estate investment markets in the United States. Driven by limited housing supply, strong tourism demand, and high rental rates, the islands offer incredible opportunities for investors. However, with median home prices routinely exceeding $800,000 to $1 million, qualifying for traditional investment property financing can be a significant hurdle.

If you are looking to purchase a vacation rental or investment property in Hawaii but are struggling to qualify based on your personal income or tax returns, a **Debt Service Coverage Ratio (DSCR) loan** might be the solution you need.

## What Is a DSCR Loan?

A DSCR loan is a specialized type of mortgage designed specifically for real estate investors. Unlike a Conventional Loan, which requires lenders to scrutinize your personal income, W-2s, tax returns, and debt-to-income (DTI) ratio, a DSCR loan focuses almost entirely on the cash flow of the property itself.

The lender calculates the Debt Service Coverage Ratio by dividing the property's expected monthly rental income by its monthly debt obligations — Principal, Interest, Taxes, Insurance, and HOA fees, collectively known as PITIA.

**The formula is simple:**

> **DSCR = Monthly Rental Income ÷ Monthly PITIA**

For example, if a condo in Waikiki is expected to generate $4,000 per month in rental income, and the total monthly mortgage payment and expenses equal $3,200, the DSCR would be **1.25** ($4,000 ÷ $3,200).

As long as the property generates enough income to cover the mortgage payment — typically a DSCR of 1.0 or higher — you can qualify for the loan regardless of your personal income.

## Why DSCR Loans Make Sense for Hawaii Investors

Hawaii's high-priced real estate market presents unique challenges for investors. Here is why DSCR loans are particularly relevant for purchasing property on the islands:

### 1. Bypassing High Personal Income Requirements

In a market where a standard investment property can easily cost $1 million or more, qualifying for a conventional mortgage requires a massive personal income to maintain an acceptable DTI ratio. DSCR loans remove this barrier entirely. If the property's rental income supports the loan, your personal income is largely irrelevant.

### 2. Leveraging Vacation Rental Income

Hawaii is a major vacation destination, and short-term rental (STR) income can exceed long-term rental income where STRs are legal (check county rules first). Many DSCR programs allow you to qualify using projected short-term rental income or market rent analysis, making it easier to finance properties that generate high seasonal revenue.

### 3. Scaling Your Portfolio Without DTI Limits

Because DSCR loans do not rely on your personal DTI, they do not limit the number of properties you can finance. This allows ambitious investors to scale their Hawaii real estate portfolios much faster than they could using traditional financing methods.

### 4. Ideal for Self-Employed Borrowers

Many Hawaii investors are self-employed business owners, entrepreneurs, or professionals whose tax returns show significant write-offs that reduce their qualifying income on paper. DSCR loans bypass this problem entirely — no tax returns, no W-2s, no personal income verification required.

## Navigating Hawaii's 2026 Short-Term Rental Laws

It is impossible to discuss Hawaii investment properties in 2026 without addressing the significant shifts in short-term rental regulations. If you are planning to use a DSCR loan to purchase a vacation rental, you must understand the legal landscape before you make an offer.

### Oahu (City and County of Honolulu)

Honolulu enforces some of the strictest STR regulations in the country. Following the implementation of Bill 41 and subsequent updates, all non-exempt residential properties are subject to a strict **90-day minimum rental period**. Short-term rentals (under 90 days) are generally only permitted in designated resort-zoned areas — such as specific parts of Waikiki and Ko Olina — or properties holding a grandfathered Non-Conforming Use Certificate (NUC).

### Maui County

Maui County has taken aggressive steps to phase out short-term vacation rentals in apartment-zoned areas. Bill 9, signed in late 2025, targets over 7,000 properties (commonly referred to as the "Minatoya List"), requiring them to transition out of the short-term rental market by 2029 (West Maui) or 2031 (South Maui). While legal challenges and rezoning resolutions are currently in play, investors must proceed with extreme caution.

### The Critical DSCR Impact

When applying for a DSCR loan on a Hawaii property, the lender's appraiser will verify the property's zoning and legal use. **If you are buying a property with the intent to operate a short-term rental, but the property is not legally zoned for STR activity, the lender will only use the lower long-term market rent to calculate your DSCR.** This could result in a ratio below 1.0, potentially killing the deal.

Always verify zoning, permit status, and STR eligibility with a local real estate attorney before making an offer on any Hawaii investment property.

## Typical DSCR Loan Requirements in 2026

While guidelines vary by lender, here is what you can generally expect when applying for a DSCR loan in Hawaii as of April 2026:

| Requirement | Typical Standard |
| :--- | :--- |
| **Minimum DSCR Ratio** | 1.00 (property income equals property debt). Some lenders accept ratios as low as 0.75 with higher down payments. |
| **Down Payment** | 20%–25% for standard approvals. Foreign nationals may require 25%–30% down. |
| **Minimum Credit Score** | 660–680. Scores above 720 secure the best interest rates. |
| **Reserves** | 3–6 months of PITIA payments in liquid reserves. |
| **Eligible Properties** | Single-family homes, 2–4 unit multi-family, condos, and sometimes condotels. |
| **Interest Rates (April 2026)** | Typically 6.25%–7.25%, depending on credit score, down payment, and DSCR ratio. |

*Note: DSCR loan rates are generally 0.5%–1.0% higher than conventional primary residence rates, reflecting the additional risk associated with investment property lending.*

## Pros and Cons of DSCR Loans for Hawaii Investors

Before committing to a DSCR loan, it is important to weigh both sides:

**Advantages:**
- No personal income verification, W-2s, or tax returns required
- Qualify based entirely on the property's cash flow
- Excellent for self-employed investors or those with complex tax situations
- No limit on the number of properties you can finance
- Can be closed under an LLC or corporate entity for liability protection

**Disadvantages:**
- Interest rates are higher than conventional loans
- Requires a larger down payment (typically 20% minimum)
- Often includes prepayment penalties (though these can sometimes be bought out at closing)
- Strict appraisal requirements regarding market rent and zoning compliance
- Hawaii's STR law complexity adds an extra layer of due diligence

## How to Get Started

Purchasing an investment property in Hawaii requires a strategic approach to financing, especially given the state's high property values and complex zoning laws. A DSCR loan can be the key to unlocking your real estate investment goals without the headache of traditional income verification — but getting the numbers right from the start is critical.

Before you fall in love with a property, run the numbers. Confirm the property's legal rental use, get a realistic rental income estimate from a local property manager, and then talk to a lender who understands Hawaii's unique market.

That is exactly where I come in.

## Frequently Asked Questions

**Can I use short-term rental income to qualify for a DSCR loan in Hawaii?**
Only if the property can legally operate as a short-term rental. Many DSCR programs allow projected short-term rental income or a market rent analysis, but the lender's appraiser verifies zoning and legal use. If the property is not legally zoned for short-term rentals, the lender uses the lower long-term market rent, which can push the ratio below 1.0. Verify zoning and permit status before you make an offer.

**What credit score and down payment do I need for a DSCR loan in Hawaii?**
Lenders typically look for a minimum credit score of 660 to 680 and a down payment of 20% to 25%. Foreign nationals may need 25% to 30% down. Expect to show 3 to 6 months of PITIA payments in liquid reserves. Guidelines vary by lender, and some accept a DSCR as low as 0.75 with a higher down payment.

**Do DSCR loans require tax returns or proof of personal income?**
No. A DSCR loan requires no tax returns, W-2s or personal income verification. You qualify on the property's cash flow, measured by dividing expected monthly rent by the monthly payment of principal, interest, taxes, insurance and HOA dues. That makes it a fit for self-employed investors whose write-offs reduce their income on paper. The loan can also be closed under an LLC or corporate entity.

**What are the downsides of a DSCR loan for a Hawaii investment property?**
The main trade-offs are cost and due diligence. Interest rates are higher than on conventional loans, and you typically need at least 20% down. DSCR loans often include prepayment penalties, though these can sometimes be bought out at closing. Appraisal requirements on market rent and zoning compliance are strict, and Hawaii's short-term rental rules add another layer of checking.

---

**Ready to explore your Hawaii investment financing options?**

[**Get Pre-Approved Today →**](https://my.cmghomeloans.com/homehub/signup/jaym@cmghomeloans.com?from_mobile_share=true)

Contact me at RealityCents for personalized guidance on DSCR loans, investment property financing, and Hawaii-specific mortgage strategy. With deep knowledge of the local market and access to a wide range of investor loan programs, I can help you determine whether a DSCR loan is the right tool for your next Hawaii acquisition.

For a deeper understanding of how lenders evaluate income in traditional mortgage programs, see our guide on [how lenders calculate income for mortgage qualifying](/knowledge-base/how-lenders-calculate-income). If you are comparing DSCR financing against conventional options, our [conventional loans guide](/knowledge-base/conventional-loans-hawaii) covers the standard qualification path.

*Jay Miller | NMLS #657301 | CMG Home Loans | Honolulu, Hawaii*`,
  },
  {
    slug: "va-funding-fee-tax-deductible",
    title: "Did You Know Your VA Funding Fee May Be Tax Deductible? Here's What You Need to Know This Tax Season",
    excerpt: "Starting with tax year 2026, Veterans and service members can once again deduct the VA funding fee on their federal tax return. Here's how to claim it and what Hawaii homeowners need to know.",
    category: "VA Loans",
    readTime: "7 min read",
    date: "2026-04-10",
    featured: true,
    image: "/images/heroes/va-funding-fee-tax-deductible.webp",
    content: `# Did You Know Your VA Funding Fee May Be Tax Deductible? Here's What You Need to Know This Tax Season

It's tax season, and if you purchased or refinanced a home with a VA loan, there's a deduction you might be leaving on the table. Starting with tax year 2026, Veterans, service members, and surviving spouses can once again deduct the VA funding fee on their federal tax return. This is a big deal — and I want to make sure you don't miss it.

Let me break it down the way I would if you were sitting across from me.

## What Is the VA Funding Fee?

The VA funding fee is a one-time charge that most Veterans and service members pay when they use a VA-backed home loan. It helps keep the VA loan program running so future generations of military families can use it too. The fee varies based on your loan type, down payment, and whether it's your first time using the VA benefit.

For a standard purchase with no money down, first-time users currently pay **2.15%** of the loan amount. On a $700,000 home here in Honolulu, that's over **$15,000**. Subsequent use with no money down bumps up to **3.30%**. If you're doing an IRRRL (streamline refinance), the fee is just **0.5%** (per VA Pamphlet 26-7, Chapter 8).

That's real money — and now it can work for you at tax time.

![Tax documents and VA loan paperwork on a desk](/images/articles/va-tax-docs.webp)

## The Deduction Is Back

The mortgage insurance premium deduction — which covers the VA funding fee — had expired after 2021. But recent legislation restored it, and the VA confirmed in February 2026 that funding fees are once again deductible. This applies whether you paid the fee upfront at closing or financed it into your loan.

This is especially meaningful for buyers in high-cost markets like Honolulu County, where loan amounts are larger and that 2.15% adds up fast.

## How to Claim It

Here's what you need to know to take advantage of this:

**You must itemize your deductions.** The VA funding fee deduction goes on Schedule A of your federal return. If you're taking the standard deduction — which for 2025 is $15,750 for single filers and $31,500 for married filing jointly — you won't see a benefit from this specific deduction unless your total itemized deductions exceed those amounts.

Many Hawaii homeowners already itemize because of higher mortgage interest and property taxes, so this could be a natural fit.

**How you paid the fee matters.** If you paid the funding fee upfront at closing, you can generally deduct the full amount in the tax year you paid it. If you rolled the fee into your loan — which most VA borrowers do — the IRS may require you to spread (amortize) the deduction over the life of the loan. That means you'd deduct a portion each year rather than all at once.

**Your loan must be secured by your primary residence or second home.** Investment properties don't qualify for this deduction.

## Who's Exempt From the Fee Entirely?

Before you worry about deducting it, check whether you even owe the fee. Veterans receiving VA disability compensation — at any rating level — are exempt from paying the funding fee altogether. Purple Heart recipients on active duty are also exempt. If that's you, this shows up on your Certificate of Eligibility, and the fee should have been waived at closing.

If your disability rating came through after you closed, you may be eligible for a refund of the funding fee you already paid. That's a separate process through the VA, and it's worth looking into.

## The Bottom Line

If you closed on a VA loan and paid a funding fee, talk to your tax professional about whether itemizing makes sense for you this year. The savings could be meaningful — especially here in Hawaii where home prices push those fees higher.

And if you're thinking about buying with a VA loan this year, this is one more reason to look closely at the VA benefit: no down payment with full entitlement (if you qualify), no PMI, competitive rates — and now a potential tax deduction on the funding fee.

Questions about your VA loan options or how the funding fee works? I'm always happy to chat.

---

*Jay Miller | Sales Manager and Certified Mortgage Advisor | NMLS #657301*
*Licensed in Hawaii | Specializing in VA & Conventional Lending*

*This article is for informational purposes only and does not constitute tax advice. Consult a qualified tax professional for guidance specific to your situation.*

---

For a complete overview of VA loan benefits in Hawaii, see our [VA Loans in Hawaii guide](/knowledge-base/va-loans-hawaii-military). Considering buying a multi-family property with your VA benefit? Read our guide to [VA house hacking in Hawaii](/knowledge-base/va-loan-house-hacking-hawaii). And if you are exploring the secondary market, learn [how VA assumable loans work](/knowledge-base/va-assumable-loans-pros-cons).`,
  },
  {
    slug: "va-loan-house-hacking-hawaii",
    title: "VA Loan House Hacking in Hawaii: What the Viral Videos Get Wrong (And What Actually Works)",
    featured: true,
    excerpt: "Hawaii veterans can buy a duplex, triplex, or fourplex with $0 down using a VA loan — but the viral \"hacks\" circulating on Instagram get the rules dangerously wrong. Here is what actually works, including the real math on BAH gross-ups, rental income qualification, and the Honolulu loan limit ($1,249,125 in 2026, $1,283,100 in 2027).",
    category: "VA Loans",
    readTime: "7 min",
    date: "2026-04-19",
    image: "/images/heroes/va-loan-house-hacking-hawaii.webp",
    content: `If you spend any time on Instagram or TikTok looking at Hawaii real estate, you have probably seen the viral videos. A "guru" stands in front of a Honolulu duplex and claims you can use a "secret VA loan hack" to buy a 6-unit property with four buddies, zero money down, and let the rental income pay your entire mortgage while you live for free.

As a licensed mortgage loan officer here in Hawaii, I need to set the record straight.

The truth is that VA loan "house hacking" — buying a multi-family property with a VA loan, living in one unit, and renting out the others — is a very real, highly effective strategy for building wealth in Hawaii. It can be a strong move for a service member stationed at Pearl Harbor, Schofield Barracks, or Kaneohe Bay.

But the viral videos get the rules wrong. If you try to execute their "hacks" without understanding actual VA underwriting guidelines, your loan will be denied.

Here is the reality of how VA multi-family loans actually work in Hawaii in 2026, what the rules really are, and how you can legitimately use your Basic Allowance for Housing (BAH) to buy a duplex, triplex, or fourplex.

## The Real Rules of VA Multi-Family Purchases

The Department of Veterans Affairs allows eligible veterans and active-duty service members to use their VA loan benefit to purchase a multi-unit property. However, there are strict limitations that separate a legitimate VA purchase from a pure investment property.

**The 4-Unit Maximum**

The VA will guarantee a loan for a property with up to four residential units (a fourplex). The viral claims about buying 5, 6, or 8-unit properties using a VA loan are entirely false. Any property with five or more units is considered commercial real estate and is not eligible for standard VA residential financing.

**The Occupancy Requirement**

This is the most critical rule: you must intend to occupy one of the units as your primary residence. You generally must move in within 60 days of closing and live there for at least 12 months. You cannot use a VA loan to buy a duplex in Ewa Beach while you live in a different house in Kailua. If you are deployed, your spouse can satisfy the occupancy requirement, but the property cannot be a pure, non-owner-occupied investment.

**The "Joint VA Loan" Reality**

Can you team up with another veteran to buy a property? Yes. This is called a joint VA loan. However, teaming up does not increase the maximum unit count. Even with two veterans co-borrowing, the property is still capped at four units. Furthermore, if only one veteran intends to occupy the property, the VA will only guarantee the occupying veteran's portion of the loan, which typically means the non-occupying veteran will need to bring a substantial down payment to the closing table.

## How Rental Income Actually Counts

The biggest appeal of house hacking is using the rental income from the other units to help you qualify for the mortgage. The viral videos make this sound automatic: "Just add the projected rent to your income and you qualify!"

In reality, underwriting is much more conservative.

Lenders will generally allow you to use projected rental income from the non-owner-occupied units to help offset the mortgage payment, but they will not count 100% of it. Typically, lenders will use 75% of the appraiser's fair market rent opinion (or 75% of documented prior rents) to account for potential vacancies and maintenance costs.

Furthermore, to use this projected rental income, lenders usually require you to have cash reserves — often equal to six months of the total mortgage payment (Principal, Interest, Taxes, and Insurance, or PITI). Some lenders may also require you to demonstrate prior experience managing rental properties.

## Navigating Hawaii Loan Limits

The conforming loan limits for Honolulu County are:

| Property Type | 2026 Honolulu County Loan Limit | 2027 (from January 1) |
|---|---|---|
| 1-Unit (Single-Family) | $1,249,125 | $1,283,100 |
| 2-Unit (Duplex) | $1,599,375 | $1,642,875 |
| 3-Unit (Triplex) | $1,933,200 | $1,985,850 |
| 4-Unit (Fourplex) | $2,402,625 | $2,468,025 |

If you have your **full VA entitlement** — meaning you have never used a VA loan, or you have paid off a previous VA loan and sold the property — there is no county loan limit. The VA will back the loan for whatever amount you can qualify for based on your income and credit.

However, if you have **partial entitlement** (meaning you currently have an active VA loan on another property), the county loan limits apply. And here is the catch for multi-family buyers: even if you are buying a duplex or fourplex, the VA uses the *single-unit* conforming limit ($1,249,125 in 2026, $1,283,100 from January 1, 2027) to calculate your remaining guaranty. If the purchase price exceeds your remaining entitlement limit, you will have to make a down payment covering 25% of the difference.

**Zoning and Permitting: A Critical Due Diligence Step**

Before counting rental income from additional units in your qualification, the property must be legally zoned and permitted for multi-family use. In Hawaii, some properties have unpermitted ohana units or accessory dwelling units (ADUs) that are not legally recognized. If a unit is not legally permitted, the lender cannot count its rental income toward your qualifying figures, and the VA appraiser may flag it as a property condition issue. Always verify the legal unit count with the City and County of Honolulu's permitting records before making an offer.

For more on how VA entitlement works, see our [VA Loans in Hawaii guide](/knowledge-base/va-loans-hawaii-military). For a comparison of VA versus conventional financing, see our [Conventional Loans guide](/knowledge-base/conventional-loans-hawaii).

## The Real Math: A Hawaii House Hacking Example

Here is a realistic scenario for an O-3 with dependents buying a duplex in the Honolulu area for $1,500,000 using a VA loan at 5.75%.

| Line Item | Amount |
|---|---|
| Purchase Price | $1,500,000 |
| Down Payment | $0 |
| VA Funding Fee (2.15%, first use) | $32,250 (financed) |
| Total Loan Amount | ~$1,532,250 |
| Estimated Monthly PITI (5.75%, 30-yr) | ~$10,200 |
| O-3 Base Pay | ~$6,500/mo |
| O-3 BAH | $4,428/mo |
| COLA (HI009, O-3 with dependents) | $738/mo |
| BAS (Basic Allowance for Subsistence) | $328/mo |
| Projected Rent — Second Unit (market) | $4,800/mo |
| Countable Rental Income (75%) | $3,600/mo |
| **Total Qualifying Income** | **~$15,594/mo** |
| **Upfront Cash to Close (funding fee + closing costs)** | **~$15,000** |
| **Effective Monthly Cost (PITI − rent collected)** | **~$5,400/mo** |

COLA and BAS are both non-taxable allowances that VA lenders are permitted to count as qualifying income, which meaningfully improves the picture. The officer's effective monthly housing cost — $10,200 PITI minus $4,800 in rent collected — is approximately $5,400 per month. The only cash required at closing is roughly $15,000 to cover the VA funding fee and closing costs. That is a compelling entry point on a $1.5M asset in one of the most supply-constrained markets in the country. This scenario works best for an O-3 with minimal other debt obligations.

This scenario assumes full VA entitlement, the property is legally zoned and permitted as a two-unit dwelling, and the veteran meets VA residual income requirements and has the cash reserves required for multi-unit underwriting.

## The PCS Exit Strategy

What happens when you receive Permanent Change of Station (PCS) orders?

Once you have fulfilled your 12-month primary residency requirement, you are free to move out and rent your unit to a new tenant. At that point, the property becomes a fully income-producing asset. You can then use your remaining second-tier VA entitlement to purchase a new primary residence at your next duty station — meaning you can potentially hold the Hawaii property as a rental while buying again with $0 down at your next base.

This can be an effective long-term wealth-building strategy for military families, and Hawaii's persistent housing demand and strong rental market make it particularly compelling.

## What to Look for in a Hawaii Multi-Family Property

Not every multi-family property in Hawaii will qualify for VA financing. The property must meet VA Minimum Property Requirements (MPRs), which means it needs to be in safe, sound, and sanitary condition. In Hawaii, this is especially important because older homes can have issues with moisture, termites, and deferred maintenance that can complicate a VA appraisal.

Practically speaking, the best candidates for a Hawaii VA house hack are 2-to-4-unit properties in stable condition with realistic market rents, located in areas with strong tenant demand — neighborhoods near Pearl Harbor, Schofield Barracks, Kaneohe Bay, or in commuter-friendly communities like Aiea, Pearl City, Ewa Beach, and Mililani.

## Let's Run Your Numbers

VA house hacking is not a viral secret — it is a legitimate, well-documented strategy that the VA has always allowed. But it is a complex transaction that requires a lender who understands Hawaii's multi-family market, rental income underwriting, zoning requirements, and VA reserve requirements.

Do not rely on TikTok advice to structure one of the largest financial decisions of your life. Let's look at your Leave and Earnings Statement (LES), calculate your exact buying power, and build a real strategy to secure your piece of the island.

Want to estimate your total qualifying income right now? Use our [Military Buying Power Calculator](/military-calculator) to see your Base Pay, BAH, BAS, and COLA breakdown and estimated VA loan purchase price — all based on 2026 Honolulu rates.

[**Get Pre-Approved with Jay Miller at CMG Home Loans →**](https://my.cmghomeloans.com/homehub/signup/jaym@cmghomeloans.com?from_mobile_share=true)

*Have questions about how VA multi-family rules apply to your specific situation? Contact Jay Miller at RealityCents for personalized, Hawaii-specific mortgage guidance.*

*Last Updated: April 2026*

## Frequently Asked Questions

**How many units can you buy with a VA loan in Hawaii?**
Up to four. The VA will guarantee a loan on a property with as many as four residential units, and anything with five or more units is commercial real estate that is not eligible for standard VA residential financing. Teaming up with another veteran on a joint VA loan does not raise the cap. You must also live in one of the units as your primary residence.

**Does rent from the other units count as income on a VA loan?**
Yes, partly. Lenders typically count 75% of the appraiser's fair market rent opinion, or 75% of documented prior rents, for the units you do not live in. To use that income, lenders usually require cash reserves, often six months of the total mortgage payment. The unit must also be legally permitted, so rent from an unpermitted ohana unit or ADU cannot be counted.

**Is there a VA loan limit for a duplex or fourplex on Oahu?**
Not if you have full VA entitlement. With partial entitlement, the VA uses the single-unit conforming limit to calculate your remaining guaranty, even on a duplex or fourplex. For Honolulu County that limit is $1,249,125 in 2026 and $1,283,100 from January 1, 2027. If the price exceeds your remaining entitlement limit, you make a down payment of 25% of the difference.

**Can I rent out my VA-financed home after I PCS from Hawaii?**
Yes, once you have met the occupancy requirement. You generally must move in within 60 days of closing and live in the property for at least 12 months. After that you are free to move out and rent your unit to a tenant. You may then be able to use your remaining VA entitlement to buy a primary residence at your next duty station.`,
  },
  {
    slug: "401k-loan-home-purchase",
    title: "Your 401k Can Help You Buy a Home — Here's How",
    excerpt: "Most buyers don't know this option exists. Here's what you need to understand about using your 401k to help buy a home.",
    category: "Credit & Finance",
    readTime: "5 min",
    date: "2026-04-16",
    image: "/images/heroes/401k-loan-home-purchase.webp",
    content: `You've been saving for retirement. Your employer matches your contributions. The account has been quietly growing for years. What most homebuyers don't realize is that money doesn't have to just sit there while you're trying to scrape together funds to close on a house.

Borrowing from your own 401k is a legitimate, IRS-recognized strategy to access cash for a home purchase — and it comes with some surprisingly favorable terms compared to other borrowing options. It's not right for everyone, but it's a tool that far too many buyers never consider because nobody told them it existed.

Let's fix that.

## How a 401k Loan Actually Works

When you take a loan from your 401k, you're borrowing from yourself. You're not making an early withdrawal — which would trigger taxes and a 10% penalty. You're taking a loan, which means the money must be repaid, typically through payroll deductions over up to five years.

The interest you pay? It goes back into your own account. You're essentially paying interest to yourself.

Here are the key IRS parameters:

- **Maximum loan amount:** Up to 50% of your vested balance
- **IRS cap:** $50,000 total regardless of balance
- **Repayment term:** Typically up to 5 years

So if you have a vested 401k balance of $80,000, you could potentially borrow up to $40,000. If your balance is $120,000 or more, the maximum loan caps at $50,000 regardless.

## What Can the Funds Be Used For?

Unlike some specialized programs, a 401k loan can be used for virtually any purpose once you receive the funds — including down payment, closing costs, prepaid items, or reserves. There's no restriction that limits it to first-time buyers or specific loan types.

This flexibility makes it useful across the board — whether you're buying with a VA loan, FHA, conventional, or any other mortgage product.

## The Mortgage Qualification Advantage

Here's one detail that surprises most buyers: **the repayment on a 401k loan is generally not counted against your debt-to-income ratio (DTI)** when qualifying for a mortgage.

Think about what that means. If you borrowed $30,000 from your 401k and were repaying $500/month, a traditional lender would count that $500 as a monthly debt. With most mortgage programs, that repayment is excluded — meaning borrowing from your 401k doesn't eat into your buying power the way a personal loan or car payment would.

**Why This Matters**

A personal loan of $30,000 at 8% over 5 years costs roughly **$608/month** — and that full payment counts against your DTI. A 401k loan of the same amount, repaid at a similar rate, often **does not count against your DTI at all**. That's a meaningful difference in what you can qualify for.

## How to Access the Funds

**Step 1: Check your plan documents**

Not every employer plan allows loans. Log into your 401k portal or contact your plan administrator to confirm loans are permitted and understand the terms.

**Step 2: Know your vested balance**

You can only borrow against vested funds. If your employer match isn't fully vested yet, your borrowing limit may be lower than your total account balance suggests.

**Step 3: Submit the loan request**

Most plans process this online. Funds are typically distributed within a few business days — fast enough to work with most purchase timelines.

**Step 4: Document it for your lender**

Your lender will need to see the loan statement and deposit into your account. Source-of-funds documentation is standard in any purchase transaction.

## What to Watch Out For

**Important:** If you leave your job — voluntarily or otherwise — before the loan is repaid, most plans require full repayment within 60–90 days. If you can't repay it, the outstanding balance is treated as a distribution, triggering income tax and potentially a 10% early withdrawal penalty. Know your job stability before pulling this lever.

Additionally, while your loan is outstanding, those funds are out of the market. If the market grows during your repayment period, you miss that growth on the borrowed portion. It's a real cost — even if it's invisible.

That said, for buyers who have adequate retirement savings, stable employment, and a clear plan to repay the loan, this strategy can be a smart bridge to homeownership.

## Should You Do It?

That depends on your full financial picture — retirement savings trajectory, job stability, how much you actually need, and what other options are available to you. This isn't a one-size answer.

What I will tell you is this: most buyers who could benefit from this option never explore it because they assume their retirement savings are off-limits. They're not. And knowing that this tool exists — and how it works — puts you in a better position to make a smart decision.

If you're working through your numbers for a home purchase in Hawaii, I'm happy to walk through this with you alongside your overall qualification picture.

## Frequently Asked Questions

**Can I use a 401k loan for my down payment on a home in Hawaii?**
Yes. Once you receive the funds, a 401k loan can be used for your down payment, closing costs, prepaid items or reserves. It is not limited to first-time buyers or to a specific loan type, so it can work alongside a VA, FHA or conventional mortgage. Your employer's plan has to allow loans, so check your plan documents first.

**How much can I borrow from my 401k to buy a house?**
Up to 50% of your vested balance, with an IRS cap of $50,000 total. With a vested balance of $80,000, you could potentially borrow up to $40,000. With $120,000 or more, the loan caps at $50,000. Only vested funds count, so if your employer match is not fully vested, your limit may be lower than your total account balance suggests.

**Does a 401k loan count against my debt-to-income ratio when I apply for a mortgage?**
Generally no. With most mortgage programs, the repayment on a 401k loan is excluded from your debt-to-income ratio, so it does not reduce your buying power the way a personal loan or car payment would. Your lender will still need to see the loan statement and the deposit into your account as source-of-funds documentation.

**What are the risks of borrowing from my 401k to buy a home?**
The main risk is leaving your job before the loan is repaid. Most plans then require full repayment within a short window, and any balance you cannot repay is treated as a distribution, triggering income tax and potentially a 10% early withdrawal penalty. The borrowed funds are also out of the market, so you miss any growth on that portion while the loan is outstanding.

---

*Ready to run the numbers? [Get your pre-approval started with Jay Miller at CMG Home Loans](https://my.cmghomeloans.com/homehub/signup/jaym@cmghomeloans.com?from_mobile_share=true) or call (808) 207-1417.*

*This content is for educational purposes only and does not constitute financial or tax advice. Consult your plan administrator and a qualified financial advisor before making retirement account decisions.*

For more on how lenders evaluate your income and debts, read our guide on [how lenders calculate income for mortgage qualifying](/knowledge-base/how-lenders-calculate-income). Exploring other ways to fund your down payment? Check out [Hawaii's down payment assistance programs](/knowledge-base/down-payment-assistance-hawaii) and our guide to [using gift funds](/knowledge-base/gift-funds-home-purchase). If you are new to the process, start with our [First-Time Homebuyer's Guide to Hawaii](/knowledge-base/first-time-homebuyer-guide-hawaii).`,
  },
  {
    slug: "fema-oahu-flood-zone-maps-2026",
    title: "FEMA's Oahu Flood Zone Maps Changed on June 10, 2026: What Hawaii Buyers and Homeowners Need to Know",
    excerpt: "FEMA's updated Flood Insurance Rate Maps for Oahu took effect June 10, 2026 and placed roughly 3,500 parcels into high-risk flood zones for the first time. Here is how that affects your mortgage and monthly payment, how to check a property, and how the Newly Mapped discount works before its June 10, 2027 deadline.",
    category: "Hawaii Specific",
    readTime: "6 min read",
    date: "2026-04-13",
    lastUpdated: "2026-12-11",
    featured: true,
    image: "/images/heroes/fema-oahu-flood-zone-maps-2026.webp",
    content: `*By Jay Miller — NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise](/zero-down-in-paradise) · Updated December 11, 2026*

# FEMA's Oahu Flood Zone Maps Changed on June 10, 2026: What Hawaii Buyers and Homeowners Need to Know

FEMA's updated Flood Insurance Rate Maps for the City and County of Honolulu took effect on **June 10, 2026**. The update redrew flood zones along nearly 100 miles of Oahu streams and placed roughly **3,500 parcels** into a Special Flood Hazard Area (SFHA) for the first time. The city's count was 3,492, and later reports ranged up to about 4,000. The city lists Laie, Kaneohe, Waianae and East Honolulu among the most affected areas.

If you are buying on Oahu, or you own a home near a stream or canal, these are the maps your lender uses today. Here is what they mean for your mortgage, how to check a property, and what to do if a home was newly mapped into a high-risk zone.

## How Flood Zones Dictate Your Mortgage Requirements

When you take out a mortgage, the property is the collateral for the loan. Federal law requires lenders to make sure that collateral is insured against flood when it sits in a high-risk area.

If a property is in a low-to-moderate risk flood zone (typically Zone X), flood insurance is optional. If FEMA maps it into a Special Flood Hazard Area (typically Zones A, AE, V, or VE), the rules change.

**Any federally backed mortgage, which includes conventional loans (Fannie Mae/Freddie Mac), FHA loans, VA loans, and USDA loans, requires a flood insurance policy if the home sits in an SFHA.**

This is not a lender overlay or a bank-specific rule. It is a federal requirement. If you are buying a home that is now in a high-risk zone, your lender cannot clear the loan to close without proof of flood insurance.

## If You Already Own and Your Home Was Newly Mapped

Loan servicers check their portfolios against new maps. If your home is now in a high-risk zone and you do not have flood insurance, your servicer will send a notice giving you 45 days to obtain a policy.

If you do not buy your own policy within those 45 days, the servicer can buy one for you and add the premium to your monthly mortgage payment. This is called **force-placed insurance**. A force-placed policy usually costs more than one you buy yourself, and it typically protects only the lender's interest in the structure, not your belongings. If you received a notice, call an insurance agent before the 45 days run out.

## How to Check an Oahu Property

You do not need to wait for a letter. It takes a minute to look up an address:

- The City and County of Honolulu's **Resilient Oahu** pages at [resilientoahu.org/firm-update](https://resilientoahu.org/firm-update) and [resilientoahu.org/getfloodready](https://www.resilientoahu.org/getfloodready) show the maps now in effect and explain what changed.
- The [FEMA Flood Map Service Center](https://msc.fema.gov) is the national repository of official flood maps.

## The Newly Mapped Discount: The Window Closes June 10, 2027

If your primary residence moved from a low-or-moderate-risk zone into a high-risk zone, the National Flood Insurance Program (NFIP) offers a **Newly Mapped discount**. For the Oahu map change, FEMA's flyer, which the Hawaii Insurance Commissioner attached to Memorandum 2026-3A, lists the discount as 70% on the first $35,000 of building coverage and the first $10,000 of contents coverage.

Timing matters. To get the discount, the policy generally has to be purchased within 12 months of the maps' effective date, which means by **June 10, 2027**, or within 45 days of a lender's notice if that notice comes within 24 months of the effective date. After the first year, the premium steps up toward the full-risk rate, and FEMA limits most annual increases to 18%. The discount applies to NFIP policies, not private flood policies. (The older Preferred Risk Policy that some guides still mention is no longer offered.)

Two more things to ask your insurance agent:

- **The waiting period.** The standard NFIP waiting period before a new policy takes effect is 30 days. There are exceptions, including coverage bought in connection with a mortgage closing, so ask which waiting period applies to you.
- **Whether the NFIP is writing new policies.** The program can sell new policies only while Congress has it authorized. When this article was updated, the authorization ran through December 11, 2026, and an extension was pending in Congress. If you have a closing date, ask your agent about the program's status and about private flood coverage as a backup.

## What This Means for Hawaii Homebuyers

When we calculate your debt-to-income (DTI) ratio, we include the monthly cost of property taxes, homeowners insurance, and, where it is required, flood insurance. A flood premium raises the payment you have to qualify for, and in Hawaii's price range that can change which home fits.

Before you make an offer, look up the address. If the home is in a Special Flood Hazard Area, get a flood insurance quote during your inspection period and send it to your lender, so your payment and your approval reflect it. Do not rely on what the seller paid or on an older listing: a home that was newly mapped in June 2026 may never have carried flood insurance before.

## Frequently Asked Questions

**When did FEMA's new Oahu flood maps take effect?**
June 10, 2026. FEMA issued its Letter of Final Determination on December 10, 2025, and the revised Flood Insurance Rate Maps for the City and County of Honolulu became effective six months later. The update covers stream flooding along nearly 100 miles of Oahu streams and added roughly 3,500 parcels to Special Flood Hazard Areas.

**Do I need flood insurance if my Oahu home is in a flood zone?**
If the home is in a Special Flood Hazard Area (typically Zones A, AE, V or VE) and you have a federally backed mortgage, yes. That covers conventional, FHA, VA and USDA loans. In a low-to-moderate risk zone, typically Zone X, flood insurance is optional. If a required policy is not in place, the servicer can force-place one after a 45-day notice.

**How do I check whether an Oahu property is in a flood zone?**
Look up the address on the city's Resilient Oahu pages (resilientoahu.org/firm-update) or the FEMA Flood Map Service Center (msc.fema.gov). Both show the maps that took effect June 10, 2026. Check before you make an offer, because flood insurance counts in your debt-to-income ratio.

**What is the Newly Mapped discount, and how long do I have to use it?**
It is an NFIP discount for a primary residence newly mapped into a high-risk zone. For the Oahu change, FEMA lists it as 70% on the first $35,000 of building coverage and the first $10,000 of contents coverage. The policy generally must be bought by June 10, 2027, or within 45 days of a lender's notice. After the first year the premium rises toward the full-risk rate, with most annual increases limited to 18%.

---

If you are buying a condo on Oahu, see how insurance affects financing in our guides to [Hawaii's condo insurance crisis](/knowledge-base/hawaii-condo-insurance-crisis) and [HO-6 insurance for condo buyers](/knowledge-base/ho6-insurance-hawaii-condos). For inspections, our [home inspection tips for Hawaii properties](/knowledge-base/home-inspection-tips-hawaii) covers flood zones alongside termites, mold and hurricane readiness. To see what a flood premium does to your payment, use the [mortgage calculator](/calculator). Military buyers can start with [how to buy a house in Hawaii with a VA loan](/knowledge-base/va-loans-hawaii-military).

[**Get Pre-Approved with Jay Miller at CMG Home Loans**](https://my.cmghomeloans.com/homehub/signup/jaym@cmghomeloans.com?from_mobile_share=true)

---
*Jay Miller · NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise: The Hawaii VA Loan Playbook for Military Homebuyers](/zero-down-in-paradise) (ISBN 979-8-9963553-0-3, [Amazon](https://www.amazon.com/dp/B0H7P83W15)). [About Jay](/about) · [NMLS Consumer Access](https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/657301).*

*Equal Housing Opportunity. Educational content only — not a commitment to lend and not an offer of credit; approvals are not guaranteed. Flood zones, NFIP rules and discounts change; confirm a property's zone on the official maps and confirm coverage terms with a licensed insurance agent.*

*Last Updated: December 11, 2026*`,
  },
  {
    slug: "income-needed-buy-home-hawaii-2026",
    title: "What Income Do You Actually Need to Buy a Home in Hawaii in 2026?",
    excerpt: "A real-numbers breakdown of the gross income required at every price point from $600K to $1M+, across conventional, FHA, and VA loans — with full PITIA math.",
    category: "First-Time Buyers",
    readTime: "10 min",
    date: "2026-04-26",
    lastUpdated: "December 2026",
    featured: true,
    image: "/images/heroes/income-needed-buy-home-hawaii-2026.webp",
    content: `If you spend any time on r/Hawaii, you have seen the posts. "How are we supposed to live here?" "Who can actually afford to buy?" The frustration is real, and the numbers behind it are sobering. The median single-family home on Oahu sold for $1,150,000 in October 2026, and the median condo for $499,000, according to the Honolulu Board of REALTORS.

But here is the thing: the question is not really "can anyone afford it?" The question is "what does it actually take?" And once you see the real math — broken down by price point, loan type, and DTI threshold — the picture becomes clearer. Not necessarily easier, but clearer.

I am going to walk you through the actual numbers. No vague advice, no hand-waving. Just the math that determines whether a lender says yes or no.

## How Lenders Decide What You Can Afford

Before we get to the income tables, you need to understand the one ratio that controls everything: your **debt-to-income ratio (DTI)**.

DTI is simple. Take your total monthly debt payments (including your future mortgage payment) and divide by your gross monthly income. Lenders use this to determine the maximum mortgage payment you can qualify for.

Different loan programs allow different DTI limits:

- **Conventional loans:** Typically cap at 43-45% DTI
- **FHA loans:** Can go up to 50% DTI with compensating factors (good credit, cash reserves)
- **VA loans:** No hard DTI cap — the VA uses a residual income test instead, though 41% is the guideline most lenders follow

The other piece of the equation is **PITIA** — your total monthly housing payment. That stands for Principal, Interest, Taxes, Insurance, and Association dues. Lenders do not just look at your mortgage payment. They look at the full PITIA because that is what you actually owe every month.

For all the calculations below, I am using these current Hawaii assumptions:

- **Interest rate:** 7.25% on a 30-year fixed, used for every table. It is an example for the math, close to Freddie Mac's national weekly average of 7.23% on December 10, 2026. It is not a rate quote, and your rate will depend on your loan type, credit and the day you lock
- **Property tax:** 0.35% of assessed value (Honolulu residential rate)
- **Homeowners insurance:** $150/month (~$1,800/year, typical for Hawaii SFH)
- **HOA:** $0 for single-family home scenarios

Let us run the numbers.

## Conventional Loan: The 20% Down Baseline

Conventional loans with 20% down are the cleanest scenario — no mortgage insurance, straightforward qualification. The tradeoff is you need a significant down payment.

| Purchase Price | Down Payment | Loan Amount | P&I | Tax | Insurance | Total PITIA | Income Needed (43% DTI) | Income Needed (45% DTI) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $600,000 | $120,000 | $480,000 | $3,274 | $175 | $150 | $3,599 | $100,450 | $95,985 |
| $700,000 | $140,000 | $560,000 | $3,820 | $204 | $150 | $4,174 | $116,494 | $111,316 |
| $800,000 | $160,000 | $640,000 | $4,366 | $233 | $150 | $4,749 | $132,538 | $126,647 |
| $900,000 | $180,000 | $720,000 | $4,912 | $262 | $150 | $5,324 | $148,581 | $141,978 |
| $1,000,000 | $200,000 | $800,000 | $5,457 | $292 | $150 | $5,899 | $164,625 | $157,309 |

**The takeaway:** To buy a $700,000 home with 20% down on a conventional loan, you need roughly $116,500 in gross household income at a 43% DTI. For a $900,000 home, that jumps to about $148,600. These are household numbers — two incomes count.

Remember, these assume zero other debt. If you have a $500/month car payment, your required income goes up by roughly $14,000/year at 43% DTI. Every dollar of existing debt reduces your buying power.

Want to see exactly how your specific numbers play out? Use our [Advanced Mortgage Calculator](/calculator) to plug in your actual rate, taxes, and insurance.

## FHA Loan: Lower Down Payment, Higher Monthly Cost

FHA loans let you get in with just 3.5% down — a game-changer when you are trying to save $120,000+ for a conventional down payment. The tradeoff is mortgage insurance premium (MIP) that adds to your monthly payment for the life of the loan.

FHA also finances the upfront MIP (1.75% of the loan amount) into the loan balance, which increases your principal and interest payment slightly.

**FHA loan limit for Honolulu County (2026 and 2027): $828,000** (1-unit, including condos) — below the conforming limit ($1,249,125 in 2026, $1,283,100 from January 1, 2027). With 3.5% down, Honolulu FHA purchases top out around $858,000; above that, buyers need conventional, VA, or jumbo. The $900,000 and $1,000,000 rows below are payment math only and are not available as FHA loans in Honolulu County.

| Purchase Price | Down (3.5%) | Loan Amount | P&I (incl. UFMIP) | Tax | Insurance | Monthly MIP | Total PITIA | Income Needed (43% DTI) | Income Needed (50% DTI) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $600,000 | $21,000 | $579,000 | $4,019 | $175 | $150 | $265 | $4,609 | $128,632 | $110,623 |
| $700,000 | $24,500 | $675,500 | $4,689 | $204 | $150 | $310 | $5,353 | $149,372 | $128,460 |
| $800,000 | $28,000 | $772,000 | $5,359 | $233 | $150 | $482 | $6,224 | $173,704 | $149,386 |
| $900,000 | $31,500 | $868,500 | $6,028 | $262 | $150 | $543 | $6,984 | $194,894 | $167,609 |
| $1,000,000 | $35,000 | $965,000 | $6,698 | $292 | $150 | $603 | $7,743 | $216,084 | $185,832 |

Monthly MIP uses HUD's annual rates for a 30-year loan with less than 5% down: 0.55% of the base loan up to $726,200 and 0.75% above it, which is why the MIP steps up at the $800,000 row.

**The takeaway:** FHA requires less cash upfront but more income to qualify at the same price point because of MIP. A $700,000 home needs about $149,400 in income at 43% DTI — roughly $33,000 more than the conventional scenario. However, FHA allows up to 50% DTI with compensating factors, which drops the requirement to about $128,500.

The real advantage of FHA is the down payment. You need $24,500 to buy a $700,000 home instead of $140,000. That is a $115,500 difference in cash you need to bring to closing.

For a deeper dive into FHA specifics, read our [complete FHA loan guide for Hawaii](/knowledge-base/fha-loans-hawaii-explained).

## VA Loan: The Military Advantage

If you are active-duty military, a veteran, or an eligible surviving spouse, VA loans can make the biggest difference: no down payment with full entitlement (if you qualify) and no monthly mortgage insurance — in a market where those two factors can be the difference between buying and renting forever.

The VA funding fee (2.15% for first-time use) gets financed into the loan, which increases your payment slightly. But the savings from no PMI and no down payment more than compensate.

| Purchase Price | Down Payment | Loan + Funding Fee | P&I | Tax | Insurance | Total PITIA | Income Needed (41% DTI) | Income Needed (45% DTI) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $600,000 | $0 | $612,900 | $4,181 | $175 | $150 | $4,506 | $131,885 | $120,162 |
| $700,000 | $0 | $715,050 | $4,878 | $204 | $150 | $5,232 | $153,134 | $139,522 |
| $800,000 | $0 | $817,200 | $5,575 | $233 | $150 | $5,958 | $174,383 | $158,882 |
| $900,000 | $0 | $919,350 | $6,272 | $262 | $150 | $6,684 | $195,632 | $178,242 |
| $1,000,000 | $0 | $1,021,500 | $6,968 | $292 | $150 | $7,410 | $216,881 | $197,603 |

**The takeaway:** A military family buying a $700,000 home needs about $139,500-$153,100 in income depending on the DTI threshold used. The huge advantage is the $0 down payment — you do not need $140,000 in savings to get started.

For military members, remember that **BAH counts as qualifying income.** An E-7 with dependents stationed at JBPHH receives $4,212/month in BAH at 2027 rates ($4,098 in 2026), which adds $50,544 a year to your qualifying income. COLA counts too. Our [Military Buying Power Calculator](/military-calculator) is built specifically to show you how your military income translates to purchasing power in Hawaii.

Veterans with a service-connected disability get the funding fee waived entirely, which saves $12,900-$21,500 on these price points. Read more in our guide to [whether the VA funding fee is tax deductible](/knowledge-base/va-funding-fee-tax-deductible).

For the complete picture on VA loans in Hawaii, see our [VA loan guide for military homebuyers](/knowledge-base/va-loans-hawaii-military).

## What About Condos? The HOA Factor

Condos are often the entry point for Hawaii buyers, especially on Oahu. But HOA dues significantly change the math. A typical Honolulu condo HOA runs $400-$800/month, and that entire amount counts toward your DTI.

Here is what a condo purchase looks like with a $500/month HOA (conventional, 20% down):

| Purchase Price | Down (20%) | P&I | Tax | Insurance | HOA | Total PITIA | Income Needed (43% DTI) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $500,000 | $100,000 | $2,729 | $146 | $150 | $500 | $3,525 | $98,359 |
| $600,000 | $120,000 | $3,274 | $175 | $150 | $500 | $4,099 | $114,403 |
| $700,000 | $140,000 | $3,820 | $204 | $150 | $500 | $4,674 | $130,447 |

**The takeaway:** A $500 HOA adds roughly $14,000 to the income you need. A $500,000 condo with HOA requires almost the same income as a $600,000 single-family home without one. This is why I always tell buyers to factor HOA into their search criteria from day one — it is not a minor detail.

Before buying any condo, read our guides on [HOA considerations for Hawaii condos](/knowledge-base/hoa-considerations-hawaii-condos) and [Hawaii's condo insurance crisis](/knowledge-base/hawaii-condo-insurance-crisis) to understand the full cost picture.

## Programs That Close the Gap

The numbers above can feel daunting. But several programs exist specifically to help Hawaii residents bridge the affordability gap:

**Down Payment Assistance:**
Hawaii's Individual Housing Account (IHA) program allows first-time buyers to save for a down payment in a tax-advantaged account. The state legislature enhanced this program in 2026 through SB2552. Additionally, the Hawaii HomeOwnership Center offers counseling and connects buyers with local DPA programs. See our full guide to [down payment assistance programs in Hawaii](/knowledge-base/down-payment-assistance-hawaii).

**USDA Rural Development Loans:**
If you are looking outside urban Honolulu — parts of the North Shore, Windward side, Big Island, Maui, and Kauai — USDA loans offer zero down payment with no loan limits for eligible rural areas. Income limits apply, but they are adjusted for Hawaii's high cost of living.

**Gift Funds:**
All three loan types (conventional, FHA, VA) allow gift funds for down payment and closing costs. In Hawaii, it is common for family members to contribute. Our guide on [using gift funds for your home purchase](/knowledge-base/gift-funds-home-purchase) explains the documentation requirements.

**House Hacking:**
Buying a multi-unit property (duplex, triplex, fourplex) and living in one unit while renting the others can dramatically change the math. Rental income from the other units counts toward your qualifying income. VA loans can help here because eligible buyers can purchase up to a fourplex with no down payment, with full entitlement and if they qualify. Read our guide on [VA loan house hacking in Hawaii](/knowledge-base/va-loan-house-hacking-hawaii).

**Employer Assistance:**
Some Hawaii employers — particularly in healthcare, education, and government — offer housing assistance or forgivable loans. Ask your HR department.

## The Real Talk: What These Numbers Mean

Here is what this data shows.

The median household income in Honolulu is roughly $110,000. At the example rate, that means a typical household can qualify for somewhere around a $660,000-$690,000 home with 20% down, conventional financing and no other debt. The median single-family home at about $1.15 million is out of reach for most individual households without significant savings, dual high incomes, or military benefits.

But that does not mean homeownership is impossible. It means you need a strategy:

**Start with condos.** A condo in the $500,000s is achievable at median household income, depending on the HOA dues. Build equity, then trade up.

**Maximize your loan program.** If you qualify for VA, use it. The zero-down, no-PMI combination can be worth a large amount over the life of the loan; run your numbers to see how much.

**Reduce other debt first.** Paying off a $500/month car loan before applying is equivalent to earning $14,000 more per year in terms of buying power.

**Consider Hawaii Island.** The Big Island has had much lower median single-family prices than Oahu, and a $600,000 single-family home is realistic in many communities there. Maui and Kauai medians have been at or above Oahu's.

**Use the right tools.** Run your actual numbers through our [Mortgage Calculator](/calculator) or [Military Buying Power Calculator](/military-calculator) before you start shopping. Knowing your real budget prevents heartbreak.

## Next Steps

If you are serious about buying in Hawaii, here is your action plan:

1. **Know your numbers.** Use the [RealityCents Mortgage Calculator](/calculator) to model your specific scenario with your actual income, debts, and target price range.
2. **Get pre-approved.** A pre-approval letter tells you exactly what you qualify for and shows sellers you are serious. Our guide to [the mortgage pre-approval process](/knowledge-base/mortgage-pre-approval-process) walks you through what to expect.
3. **Explore your loan options.** Compare [conventional](/knowledge-base/conventional-loans-hawaii), [FHA](/knowledge-base/fha-loans-hawaii-explained), and [VA](/knowledge-base/va-loans-hawaii-military) to find the best fit for your situation.
4. **Talk to a local lender.** National rate quotes do not account for Hawaii-specific factors like leasehold properties, condo reserves, and island-specific insurance requirements.

The question is not whether you can afford to buy in Hawaii. The question is which path gets you there. The math is the math — but the math has more solutions than most people realize.

---
*Jay Miller | NMLS #657301 | CMG Home Loans Branch NMLS #2475890*
*Have questions about your specific situation? [Get pre-approved](https://my.cmghomeloans.com/homehub/signup/jaym@cmghomeloans.com?from_mobile_share=true) or call (808) 207-1417.*

---
*Last Updated: December 2026*`,
  },
  {
    slug: "seller-concessions-rate-buydown-hawaii",
    title: "How to Use Seller Concessions to Buy Down Your Rate in Hawaii",
    excerpt: "With rates at 6.35%+ and Hawaii's extreme price-to-income ratio, a seller-funded rate buydown can be the difference between qualifying and not qualifying. Most Hawaii buyers negotiate list price when they should be negotiating the rate.",
    category: "Process & Tips",
    readTime: "9 min read",
    date: "2026-05-03",
    lastUpdated: "May 2026",
    image: "/images/heroes/seller-concessions-rate-buydown-hawaii.webp",
    featured: true,
    content: `Most Hawaii buyers spend their negotiating energy in the wrong place.

They argue over $10,000 on a $900,000 list price — a reduction that saves them about $56 per month on their mortgage payment. Meanwhile, they leave the table without asking for something that could save them $700, $800, or even $1,000 per month: a seller-funded rate buydown.

With 30-year fixed rates sitting at 6.35% or higher as of May 2026, and Oahu's median single-family home price at $1.1 million, the math on seller concessions has never been more compelling. In many cases, a properly structured seller credit is the difference between a buyer qualifying for a loan and not qualifying at all.

This guide explains exactly how seller concessions work in Hawaii, what the limits are for each loan type, how to write them into an offer, and how to run the real numbers at Hawaii price points.

## What Are Seller Concessions?

Seller concessions — also called seller credits or seller contributions — are funds that the seller agrees to pay toward the buyer's closing costs and/or prepaid items at closing. The buyer asks for the credit as part of the purchase offer, and if the seller agrees, the amount is reflected in the purchase contract and applied at closing.

In practice, seller concessions can cover:

- **Loan origination fees and discount points** (used to permanently reduce the interest rate)
- **Prepaid interest, property taxes, and homeowner's insurance**
- **Temporary buydown escrow costs** (funding a 2/1 or 3/2/1 buydown)
- **Title insurance, escrow fees, and recording fees**
- **VA funding fee** (for VA loans, often a high-value use)

The key distinction: seller concessions do not reduce the purchase price. The loan amount stays the same. The seller simply contributes cash at closing that the buyer would otherwise have to bring out of pocket — or that gets applied to reduce the buyer's interest rate.

## The Two Types of Rate Buydowns

When buyers use seller concessions to reduce their mortgage rate, they have two fundamentally different options:

### Permanent Rate Buydown (Discount Points)

A permanent buydown uses seller concessions to purchase discount points at closing, which permanently reduces the interest rate for the life of the loan. Each discount point costs 1% of the loan amount and typically reduces the rate by 0.25% (though this varies by lender and market conditions).

On a $800,000 loan, one discount point costs $8,000 and might reduce the rate from 6.50% to 6.25%. Two points ($16,000) might get you to 6.00%. The rate reduction is permanent — it applies to every payment for 30 years.

**When it makes sense:** If you plan to stay in the home long-term and want the lowest possible payment for the life of the loan, a permanent buydown maximizes total savings. The break-even point — where cumulative monthly savings exceed the upfront cost — is typically 3 to 5 years.

### Temporary Rate Buydown (2/1 or 3/2/1)

A temporary buydown uses seller concessions to fund an escrow account that subsidizes your monthly payment for the first 1, 2, or 3 years of the loan. The most common structure is the **2/1 buydown**: your rate is effectively 2% lower in Year 1 and 1% lower in Year 2, then reverts to the full note rate in Year 3 and beyond.

The note rate on your loan does not change — the buydown is purely a payment subsidy. For a detailed breakdown of how temporary buydowns are calculated, see our guide to [temporary buydowns](/knowledge-base/temporary-buydown-guide).

**When it makes sense:** If you expect rates to fall within 2 to 3 years (allowing you to refinance before the buydown expires), or if you need lower payments in the early years to manage cash flow, a temporary buydown front-loads the savings when you need them most.

## Seller Concession Limits by Loan Type

Every loan program has a maximum cap on seller concessions. Asking for more than the limit is not allowed — any excess must be reduced before closing. Here are the current limits:

| Loan Type | Concession Limit | Notes |
|---|---|---|
| **VA Loan** | 4% of purchase price | Covers all concessions including VA funding fee |
| **FHA Loan** | 6% of purchase price | One of the most generous limits |
| **Conventional — 25%+ down** | 9% of purchase price | Rarely a binding constraint |
| **Conventional — 10–24.99% down** | 6% of purchase price | Most common scenario |
| **Conventional — less than 10% down** | 3% of purchase price | Most restrictive |
| **USDA Loan** | 6% of purchase price | Similar to FHA |

These limits exist because lenders worry about inflated purchase prices. If a seller can contribute unlimited funds, a buyer and seller could agree on an artificially high price with a large seller credit — effectively allowing the buyer to finance their closing costs. The caps prevent this.

### VA Concession Limits: The 4% Rule

VA loans allow sellers to contribute up to **4% of the purchase price** toward concessions. On a $750,000 home, that is $30,000. On a $1,000,000 home, that is $40,000.

Critically, the VA definition of "concessions" is broader than other loan types. It includes the VA funding fee (which can be as high as 3.3% of the loan amount for subsequent use borrowers), prepaid items, and discount points. This means a VA buyer with a first-time use funding fee of 2.15% on a $750,000 loan ($16,125) could ask the seller to cover the entire funding fee plus additional closing costs — all within the 4% cap.

For a complete breakdown of VA loan benefits and requirements in Hawaii, see our guide to [VA loans for Hawaii military families](/knowledge-base/va-loans-hawaii-military).

### FHA Concession Limits: Up to 6%

FHA loans allow sellers to contribute up to **6% of the purchase price** toward the buyer's closing costs and prepaid items. On a $600,000 Oahu condo, that is $36,000 — a substantial sum that can cover most or all of a buyer's closing costs and fund a meaningful rate buydown.

The FHA limit applies to the appraised value or purchase price, whichever is lower. If the property appraises below the purchase price, the concession cap is calculated on the appraised value.

For more on FHA loan requirements in Hawaii, including the condo approval requirements that affect many Oahu purchases, see our [FHA loans Hawaii guide](/knowledge-base/fha-loans-hawaii-explained).

### Conventional Concession Limits: Tiered by Down Payment

Conventional loans have a tiered structure that ties the concession limit to the buyer's down payment:

- **Less than 10% down:** 3% maximum
- **10% to 24.99% down:** 6% maximum
- **25% or more down:** 9% maximum

For most Hawaii buyers using conventional financing with 10–20% down, the effective limit is 6%. On a $900,000 purchase, that is $54,000 — more than enough to fund a permanent rate buydown or a temporary buydown plus cover closing costs.

For a full comparison of conventional loan requirements in Hawaii, see our [conventional loans Hawaii guide](/knowledge-base/conventional-loans-hawaii).

## Real Math: What Seller Concessions Actually Buy You in Hawaii

Let's run the numbers at three common Hawaii price points. All examples assume a 30-year fixed rate of 6.50% (the note rate before any buydown).

### Scenario 1: $650,000 Oahu Condo — FHA Buyer, 3.5% Down

**Loan amount:** $627,250 (after 3.5% down payment of $22,750)
**Note rate payment (P&I):** $3,966/month
**Maximum seller concession (6%):** $39,000

| Strategy | Seller Credit | Year 1 Payment | Monthly Savings | Break-Even |
|---|---|---|---|---|
| No concession | $0 | $3,966 | — | — |
| 2/1 Buydown | ~$14,200 | $3,192 (at 4.50%) | $774/mo | N/A (temporary) |
| 1 Discount Point | $6,273 | $3,888 (at 6.25%) | $78/mo | ~6.7 years |
| 2 Discount Points | $12,545 | $3,810 (at 6.00%) | $156/mo | ~6.7 years |
| Cover Closing Costs + 1 Point | ~$22,000 | $3,888 | $78/mo + $0 out of pocket | Immediate |

For an FHA buyer stretching to qualify, a 2/1 buydown can help. Reducing the first-year payment by $774 per month can be the difference between a 45% DTI (which FHA allows) and a 55% DTI (which it does not). The qualifying rate for a 2/1 buydown is the note rate, not the buydown rate — but the lower payment can help buyers who are close to the DTI limit.

### Scenario 2: $850,000 Oahu Single-Family — Conventional, 10% Down

**Loan amount:** $765,000 (after 10% down payment of $85,000)
**Note rate payment (P&I):** $4,834/month
**Maximum seller concession (6%):** $51,000

| Strategy | Seller Credit | Year 1 Payment | Monthly Savings | Notes |
|---|---|---|---|---|
| No concession | $0 | $4,834 | — | — |
| 2/1 Buydown | ~$17,300 | $3,892 (at 4.50%) | $942/mo | Reverts Year 3 |
| 1.5 Discount Points | $11,475 | $4,691 (at 6.125%) | $143/mo | Permanent |
| 2 Discount Points | $15,300 | $4,548 (at 5.875%) | $286/mo | Permanent |
| Cover Closing Costs + 2 Points | ~$30,000 | $4,548 | $286/mo + $0 out of pocket | Strong value |

For a conventional buyer with 10% down, the 6% concession cap gives significant flexibility. A buyer who plans to stay long-term might prefer 2 permanent discount points ($15,300) over a 2/1 buydown — especially if they are not counting on refinancing in the next two years.

### Scenario 3: $950,000 Oahu Home — VA Loan, 0% Down

**Loan amount:** $950,000 (zero down) + VA funding fee of $20,425 (2.15% first use) = $970,425
**Note rate payment (P&I):** $6,136/month
**Maximum seller concession (4%):** $38,000

| Strategy | Seller Credit | Year 1 Payment | Monthly Savings | Notes |
|---|---|---|---|---|
| No concession | $0 | $6,136 | — | — |
| Cover VA Funding Fee | $20,425 | $5,997 | $139/mo | Reduces loan balance |
| 2/1 Buydown | ~$21,900 | $4,944 (at 4.50%) | $1,192/mo | Reverts Year 3 |
| Funding Fee + 1 Point | $29,930 | $5,760 | $376/mo | Permanent + fee covered |

For VA buyers, having the seller cover the funding fee is often the highest-value use of concessions. It reduces the loan balance by $20,425, which lowers every payment for 30 years. Combined with a partial rate buydown, a VA buyer can reduce their monthly obligation without bringing additional cash to closing.

For more on how VA loans work in Hawaii and how to maximize your military benefits, see our [VA loans Hawaii guide](/knowledge-base/va-loans-hawaii-military).

## Buydown vs. Price Reduction: Which Is Better?

This is the question most buyers and their agents get wrong.

Consider a $900,000 home. The seller offers a $20,000 price reduction, bringing the price to $880,000. At 6.50%, the monthly P&I payment drops from $5,693 to $5,567 — a savings of $126 per month.

Now compare that to a $20,000 seller credit applied as a 2/1 buydown on the $900,000 purchase. In Year 1, the buyer saves approximately $1,000 per month. In Year 2, they save approximately $500 per month.

The seller's cost is identical — $20,000 either way. But the **timing and magnitude** of the buyer's benefit are radically different.

| Comparison | $20K Price Reduction | $20K Seller Credit (2/1 Buydown) |
|---|---|---|
| Year 1 monthly savings | $126 | ~$1,000 |
| Year 2 monthly savings | $126 | ~$500 |
| Year 3+ monthly savings | $126 | $0 (reverts to note rate) |
| Total savings over 5 years | $7,560 | ~$18,000 |
| Qualifying impact | Minimal | Significant cash flow relief |

A price reduction spreads the savings thinly over 30 years. A buydown front-loads the savings into the years when buyers need cash flow the most — when they are moving in, furnishing a home, and adjusting to new expenses.

The exception: if you plan to stay in the home for 20+ years and rates do not drop, a permanent rate buydown (discount points) can outperform both. The break-even on 2 discount points at current rates is approximately 5 to 7 years, after which the permanent rate reduction saves more than a price reduction would have.

## How to Write Seller Concessions Into a Hawaii Offer

In Hawaii, seller concessions are negotiated as part of the purchase contract. Here is how the process works:

**Step 1: Determine the maximum allowable concession.** Before writing the offer, confirm with your lender the maximum concession allowed for your loan type and down payment. Asking for more than the limit will require a contract amendment before closing.

**Step 2: Structure the offer price.** Some buyers increase the offer price slightly to offset the seller concession — effectively financing the concession into the loan. This only works if the property appraises at the higher price. In a buyer's market, you may be able to ask for concessions without increasing the price.

**Step 3: Specify the concession in the contract.** In the Hawaii Association of Realtors purchase contract, seller concessions are typically written as a dollar amount or percentage of the purchase price in the "Seller Contributions" section. Be specific: "Seller to contribute $X toward buyer's closing costs, prepaid items, and/or discount points."

**Step 4: Confirm with your lender how the credit will be applied.** Your lender will determine the most beneficial allocation — whether toward discount points, a buydown escrow, or closing costs — based on your specific loan structure and goals.

**Step 5: Verify at closing.** Review the Closing Disclosure carefully to confirm the seller credit is applied as agreed. Unused seller credits cannot be returned to the buyer as cash — they must be applied to allowable closing costs.

## The Current Oahu Market: Why Buyers Have Leverage Now

The negotiating environment in Oahu's condo market has shifted significantly since 2022. According to data from the Honolulu Board of Realtors, the median days on market for condos increased from 12 days in April 2022 to over 40 days by early 2025. Available condo inventory expanded from approximately 1.5 months of supply to nearly 7 months — a dramatic shift from a seller's market to a buyer's market.

This inventory expansion gives buyers real negotiating leverage, particularly for:

- **Condos priced above $700,000** where the buyer pool is thinner
- **Properties with deferred maintenance** or upcoming special assessments
- **Buildings with high investor ratios** that limit conventional financing
- **Listings that have been on the market 30+ days** without offers

In this environment, asking for 3–5% in seller concessions is not aggressive — it is standard practice. A seller who has been sitting on a listing for 45 days is far more likely to accept a concession request than they would have been in 2022.

For context on how income requirements interact with current Hawaii prices, see our analysis of [how much income you need to buy a home in Hawaii in 2026](/knowledge-base/income-needed-buy-home-hawaii-2026).

## Common Mistakes to Avoid

**Asking for more than the loan limit allows.** This creates a last-minute contract amendment and can delay closing. Always confirm the maximum with your lender before writing the offer.

**Not specifying how the credit will be used.** A generic "seller credit" can be applied in different ways. Work with your lender to determine the optimal allocation before closing.

**Choosing a temporary buydown without a refinance plan.** A 2/1 buydown makes the most sense if you expect to refinance before Year 3. If rates stay elevated, you will face the full note rate payment in Year 3 without the relief of refinancing. Make sure you can afford the note rate payment before committing.

**Ignoring the appraisal.** If the property does not appraise at the purchase price, the seller concession is recalculated based on the appraised value, not the contract price. This can reduce the available credit at closing.

**Treating all concessions as equal.** A dollar toward discount points has a different long-term value than a dollar toward prepaid property taxes. Work with your lender to prioritize the highest-value use of the seller credit.

## Next Steps

If you are buying in Hawaii and want to explore how seller concessions could work for your specific situation:

1. **Run your numbers.** Use the [RealityCents Mortgage Calculator](/calculator) or [Buydown Calculator](/buydown-calculator) to model different rate scenarios and see how much a buydown would save you.

2. **Get pre-approved.** Understanding your maximum loan amount and DTI headroom is essential before negotiating concessions. Our guide to [the mortgage pre-approval process](/knowledge-base/mortgage-pre-approval-process) explains what to expect.

3. **Know your loan type.** The concession limits and optimal strategy differ significantly between VA, FHA, and conventional loans. Make sure you are using the right loan for your situation.

4. **Talk to a local lender.** Seller concession strategy is highly specific to your loan type, down payment, rate environment, and how long you plan to stay. A 15-minute conversation can clarify which approach saves you the most money.

---
*Jay Miller | NMLS #657301 | CMG Home Loans Branch NMLS #2475890*
*Have questions about your specific situation? [Get pre-approved](https://my.cmghomeloans.com/homehub/signup/jaym@cmghomeloans.com?from_mobile_share=true) or call (808) 207-1417.*

---
*Last Updated: May 2026*`,
  },
  {
    slug: "uhero-hawaii-housing-factbook-2026-buyers",
    title: "What the 2026 UHERO Hawaii Housing Factbook Actually Means for Buyers Right Now",
    excerpt: "UHERO says affordability improved for the second straight year. The headline sounds great — until you look at what 'improved' actually means when you need 180% of median income to buy a house and your HOA just hit $882/month.",
    category: "Hawaii Specific",
    readTime: "11 min read",
    date: "2026-05-11",
    lastUpdated: "May 2026",
    image: "/images/heroes/uhero-hawaii-housing-factbook-2026-buyers.webp",
    featured: true,
    content: `UHERO just released its 2026 Hawaii Housing Factbook and the headline is "affordability improved for the second straight year." That sounds encouraging — until you understand what "improved" actually means in Hawaii.

It means you now need 180% of the state median income to afford the median single-family home. Down from roughly 200% a few years ago. Progress? Technically. But going from "completely impossible" to "nearly impossible" isn't the win the headline implies.

Here's what the data actually tells us — and more importantly, what you should *do* with it if you're trying to buy a home in Hawaii in 2026.

## The Real Numbers Behind "Improved Affordability"

The 2026 Factbook from the University of Hawaii Economic Research Organization (UHERO) is the fourth annual edition, and it's the most comprehensive dataset on Hawaii's housing market. Let's break down what matters for buyers.

### Statewide Median Prices (2025)

| County | Single-Family Home | Transactions |
|--------|-------------------|-------------|
| Statewide | $950,000 | 6,573 |
| Maui County | $1,175,000 | 827 |
| Honolulu County | $1,110,000 | 3,103 |
| Kauai County | $1,100,000 | 423 |
| Hawaii County | $465,000 | 2,214 |

The statewide median single-family home price was $950,000 in 2025. Prices rose just 1% for single-family homes and actually *declined* 2% for condos. That's the flattest price environment in over a decade.

**The "so what" for buyers:** Flat prices + falling rates + rising incomes = the first real window of improved purchasing power since 2020. But this window has a shelf life. UHERO notes that mortgage rates have already started rising again in recent weeks due to inflation concerns linked to the war with Iran.

## What "180% of Median Income" Actually Looks Like

UHERO's headline finding is that affording the median single-family home requires more than 180% of the state median income. Only about one in five Hawaii households can afford it.

Let's translate that into real mortgage math:

### Income Needed to Afford Median SFH by County

| County | Median SFH Price | 20% Down | Monthly PITIA* | Income Needed (45% DTI) |
|--------|-----------------|----------|---------------|------------------------|
| Honolulu | $1,110,000 | $222,000 | $5,941 | $158,000/year |
| Maui | $1,175,000 | $235,000 | $6,280 | $167,000/year |
| Kauai | $1,100,000 | $220,000 | $5,889 | $157,000/year |
| Hawaii County | $465,000 | $93,000 | $2,576 | $69,000/year |

*PITIA = Principal, Interest, Taxes, Insurance, Association fees. Calculated at 6.25% rate, property tax 0.35%, insurance $150/month, HOA $0 for SFH.*

For a deeper breakdown of income requirements by loan type, see our [complete income analysis for Hawaii buyers](/knowledge-base/income-needed-buy-home-hawaii-2026).

**The "so what":** If you're a dual-income household earning $158K+ on Oahu, you're now in the zone for the median SFH at 6.25% and 45% DTI. That's a meaningful shift from where things stood a few years ago — and it's the first time in years that a teacher married to a firefighter (or similar middle-class pairing) can realistically qualify for a condo on Oahu.

## The Condo Opportunity Nobody's Talking About

Here's where the data gets genuinely interesting for buyers. UHERO reports that condo affordability improved *more sharply* than single-family homes. The income needed to afford the median condo has dropped to approximately 110% of median household income — meaning roughly half of Hawaii households can now qualify.

But there's a catch the headline doesn't mention.

### The Hidden Cost Explosion: HOA Fees

UHERO drops a bombshell buried in the middle of the report:

- **42% of Hawaii homeowners pay HOA/AOAO fees** (vs. 25% nationally)
- Hawaii has the **second-highest median monthly HOA fee in the country: $470**
- In Honolulu, the median advertised HOA/AOAO fee in February 2026 was **$882/month**

Let me put that in mortgage terms: an $882/month HOA fee has the same impact on your debt-to-income ratio as adding $158,000 to your loan amount. That's not a rounding error — it's the difference between qualifying and not qualifying for many buyers.

### What This Means for Your Condo Purchase Strategy

| Scenario | Monthly HOA | DTI Impact | Additional Income Needed |
|----------|------------|-----------|------------------------|
| Low HOA condo (older walk-up) | $400 | +4.7% DTI | +$11,200/year |
| Median Honolulu condo | $882 | +10.4% DTI | +$24,600/year |
| High-rise with amenities | $1,200+ | +14.1% DTI | +$33,500/year |

**The "so what" for condo buyers:** Don't just compare purchase prices. A $650K condo with $1,100/month HOA costs you more per month than a $750K condo with $400/month HOA. Run the full PITIA before you fall in love with a building. And check the reserve study — special assessments in aging Hawaii buildings can add $500-$1,000/month on top of regular fees.

For VA buyers specifically, HOA fees count toward your DTI. Most VA buyers can qualify at 50% DTI or higher — VA uses a residual income test rather than a hard cap — but a high HOA still reduces your buying power meaningfully. See our [VA loans guide](/knowledge-base/va-loans-hawaii-military) for strategies to manage this.

## The Insurance Time Bomb

UHERO flags another cost that's eating into affordability gains: property insurance.

- Hawaii's aggregate property insurance premiums increased **13% in 2024** — the largest annual increase in over a decade
- Well above the national average increase
- Rising rapidly with no sign of slowing

For buyers, this means your insurance quote today may be 15-20% higher by your second year of ownership. Lenders qualify you based on today's insurance cost, but your actual carrying costs will rise. Budget accordingly.

### The FEMA Flood Map Change (June 2026)

This is the sleeper issue that can affect your purchase decision:

- Updated FEMA flood maps took effect on Oahu on **June 10, 2026**
- Roughly **3,500 to 4,000 parcels** were added to Special Flood Hazard Areas
- Those owners need flood insurance if they have a federally backed mortgage
- Flood insurance is **required** for federally backed mortgages (FHA, VA, conventional with <20% down) in these zones

**The "so what":** If you're buying a property that was newly mapped into a flood zone, your lender will require flood insurance, and the premium counts in your debt-to-income ratio. The seller may never have carried it, because it wasn't required when they bought. Check FEMA's updated maps before making an offer on any property near streams, gulches, or low-lying areas. See our [FEMA flood zone guide](/knowledge-base/fema-oahu-flood-zone-maps-2026) for the full breakdown.

## Days on Market: The Leverage Signal

UHERO reports that Honolulu condos are now sitting at a **median 43 days on market**. Single-family homes are moving faster at roughly 24 days, but condos are lingering.

What does 43 days mean for you as a buyer?

It means **negotiating power**. A condo that's been listed for 30+ days has a seller who's getting nervous. That's when you ask for:

- [Seller concessions to buy down your rate](/knowledge-base/seller-concessions-rate-buydown-hawaii) (a 2/1 buydown on a $700K condo saves you ~$800/month in Year 1)
- Closing cost credits
- Price reductions
- Repairs or credits for deferred maintenance

The single-family market is tighter (24 days), but even there, the days of multiple offers on everything are fading. UHERO's data confirms what we're seeing on the ground: buyers have more leverage in 2026 than they've had since 2019.

## The Supply Crisis Isn't Going Away

UHERO's report makes clear that Hawaii's housing shortage is structural, not cyclical. A separate AARP Hawaii analysis (released April 30, 2026) projects the state needs **nearly 60,000 additional housing units by 2050** — with Honolulu alone needing 48,299 new units.

Meanwhile, permitting delays continue to strangle new construction:

- Hawaii County and Maui County showed faster single-family permit processing in 2025
- Kauai's delays actually *worsened*
- Honolulu's new permitting system couldn't even provide data to UHERO — not a confidence-inspiring sign

**The "so what" for buyers:** Don't wait for prices to drop significantly. The supply constraints that keep Hawaii prices high are *structural* — they're baked into the geography, the permitting system, and the politics. Prices may flatten (they already have), but a meaningful decline would require building tens of thousands of units that aren't coming anytime soon.

## The Maui Wildcard: Bill 9 and Condo Prices

If you're considering Maui, UHERO highlights a dramatic shift: Maui County's Bill 9 is phasing out approximately 7,000 short-term vacation rentals in apartment-zoned buildings. The impact is already visible:

- Maui condo prices are **down 11% from 2023**
- Condos on the Minatoya list (previously grandfathered vacation rentals) are **down 16%**

This is creating genuine buying opportunities on Maui — but with caveats. These units are transitioning from vacation rental income to primary residence or long-term rental use. Make sure you're not buying based on rental income projections that assumed short-term rental use.

## Five Moves to Make Based on This Data

### 1. Lock your rate now if you're close to qualifying

UHERO notes rates have started rising again. The window of 6.0-6.4% conventional rates may not last. If you're pre-approved and house hunting, don't wait for a rate that may not come.

### 2. Target condos strategically — but watch the HOA

Condo affordability has genuinely improved. The play is finding buildings with HOAs under $600/month, strong reserves, and no pending special assessments. That combination exists — you just have to look beyond the flashy high-rises.

### 3. Use the 43-day condo leverage

Any condo listed 30+ days is a negotiation opportunity. Ask for a [seller-funded rate buydown](/knowledge-base/seller-concessions-rate-buydown-hawaii) — it costs the seller less than a price reduction but saves you more per month.

### 4. Check the June 2026 FEMA maps before buying

Properties newly mapped into flood zones now face mandatory flood insurance requirements. That cost is not always reflected in the asking price. It could create buying opportunities (sellers who don't want to deal with it) or hidden costs (if you don't check before closing). Read our [full FEMA flood zone analysis](/knowledge-base/fema-oahu-flood-zone-maps-2026).

### 5. Consider Hawaii County if income is the constraint

At $465,000 median — less than half of Honolulu — Hawaii County is where the math works for single-income households. With remote work still prevalent, Kona-side communities offer Hawaii living at a price point that actually pencils out. You need roughly $69,000/year income to qualify for the median home there at 6.25% and 45% DTI.

## The Bottom Line

UHERO's 2026 Factbook confirms what we've been seeing with clients: the market has shifted from "impossible" to "difficult but doable" for households earning above median income. The combination of flat prices, gradually rising incomes, and rates that (for now) remain below their 2023 peaks has created a genuine window.

But "improved affordability" doesn't mean "affordable." You still need a household income of $158,000+ to buy a median single-family home on Oahu at current rates. The realistic path for most buyers is either:

1. **A condo with a manageable HOA** (under $600/month)
2. **A single-family home in Hawaii County** ($465K median)
3. **A VA loan with 0% down** (if you're military — see our [VA loans guide](/knowledge-base/va-loans-hawaii-military))
4. **A strategic use of seller concessions** to buy down your rate and reduce monthly payments

The data says the window is open. It doesn't say how long it stays open. If you're ready, the numbers work better today than they have in years.

---

*Sources: UHERO Hawaii Housing Factbook 2026 (May 7, 2026), AARP Hawaii Housing Demand Report (April 30, 2026), University of Hawaii News (May 7, 2026), Title Guaranty Hawaii transaction data (2025)*

---

*Jay Miller | NMLS #657301 | CMG Home Loans Branch NMLS #2475890*
*Have questions about your specific situation? [Get pre-approved](https://my.cmghomeloans.com/homehub/signup/jaym@cmghomeloans.com?from_mobile_share=true) or call (808) 207-1417.*

---

*Last Updated: May 2026*`,
  },
  {
    slug: "va-loan-limits-hawaii-2026",
    title: "What is the 2027 VA loan limit in Honolulu, and do VA loan limits apply in Hawaii?",
    excerpt: "Honolulu County's FHFA limit is $1,283,100 from January 1, 2027 (2026: $1,249,125). It applies only with reduced VA entitlement; full entitlement has no VA loan limit. Jay Miller, NMLS #657301.",
    category: "VA Loans",
    readTime: "6 min read",
    date: "2026-09-14",
    lastUpdated: "2026-11-26",
    image: "/images/heroes/va-loan-limits-hawaii-2026.webp",
    featured: false,
    draft: false,
    content: `*By Jay Miller — NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise](/zero-down-in-paradise) · Updated November 26, 2026*

# What is the 2027 VA loan limit in Honolulu, and do VA loan limits apply in Hawaii?

**FHFA's 2027 conforming limits, which VA uses when entitlement is reduced, take effect January 1, 2027. For a one-unit home, Honolulu County is $1,283,100, up from $1,249,125 in 2026. That limit matters only with reduced entitlement; with full entitlement there is no VA loan limit. Jay Miller, Sales Manager and Certified Mortgage Advisor at CMG Home Loans in Honolulu (NMLS #657301), explains how to tell which case is yours.**

Hawaii County and Kauai County have the same one-unit limit as Honolulu County. Maui County and Kalawao County are higher, at $1,299,500. FHFA's 2026 limits remain in effect through December 31, 2026.

| County | 2026 one-unit | 2027 one-unit | 2027 two-unit | 2027 three-unit | 2027 four-unit |
| --- | ---: | ---: | ---: | ---: | ---: |
| Honolulu County (Oahu) | $1,249,125 | $1,283,100 | $1,642,875 | $1,985,850 | $2,468,025 |
| Hawaii County (Big Island) | $1,249,125 | $1,283,100 | $1,642,875 | $1,985,850 | $2,468,025 |
| Kauai County | $1,249,125 | $1,283,100 | $1,642,875 | $1,985,850 | $2,468,025 |
| Maui County | $1,299,500 | $1,299,500 | $1,663,600 | $2,010,950 | $2,499,100 |
| Kalawao County | $1,299,500 | $1,299,500 | $1,663,600 | $2,010,950 | $2,499,100 |

Source: FHFA conforming loan limits for calendar years 2026 and 2027 (the 2027 limits were announced November 24, 2026). VA uses the FHFA one-unit county limit when your entitlement is reduced ([VA.gov](https://www.va.gov/housing-assistance/home-loans/loan-limits/)). These reset each January; verify current figures with [FHFA](https://www.fhfa.gov/data/conforming-loan-limit) and VA.gov before relying on them.

## Full entitlement: no limit since 2020

The Blue Water Navy Vietnam Veterans Act removed VA loan limits for borrowers with full entitlement effective January 1, 2020. "Full entitlement" means one of the following is true:

- You have never used your VA home loan benefit, or
- You used it and paid that loan in full and sold the home (entitlement restored), or
- You had a prior VA foreclosure or short sale and have repaid the VA in full.

With full entitlement, the VA guarantees 25% of whatever loan amount the lender approves. The practical ceiling becomes your income, debts, and residual income, not a table. Lenders may set their own internal caps for very large loans, so ask, but that is a lender policy, not a VA rule.

## Reduced entitlement: the county limit applies

Your entitlement is reduced when a prior VA loan is still open (you kept the first home, or someone assumed your loan without substituting their entitlement) or when a prior VA loss has not been repaid. In that case, the VA's guaranty is capped at 25% of the county conforming limit, minus the entitlement already in use, and that determines how much you can borrow with $0 down. What counts is the entitlement in use (your Certificate of Eligibility shows the exact amount), not the loan's outstanding balance.

**A working example.** You bought a home in San Diego with a VA loan and still own it. That loan used $100,000 of your entitlement (25% of a $400,000 original loan). You PCS to Pearl Harbor and want to buy on Oahu. Using the 2027 Honolulu County limit, 25% of $1,283,100 is $320,775; minus the $100,000 in use leaves $220,775, and four times that is about **$883,100**, your $0-down ceiling. Above that, you would need 25% down on the difference only: on a $983,100 purchase, about $25,000, not $245,775. For a closing in 2026, the same math with $1,249,125 gives a ceiling of about $849,000.

The [VA Remaining Eligibility Calculator](/va-eligibility-calculator) runs this math for each Hawaii county, and the full strategy, including when to keep the first home, is in [the second VA loan strategy](/knowledge-base/va-second-tier-entitlement-hawaii) and Chapter 4 of [Zero Down in Paradise](/zero-down-in-paradise).

## What "no limit" does not mean

**It does not mean unlimited qualifying.** Income, debt-to-income (the VA's 41% guideline with residual-income compensating factors), and reserves still apply.

**It does not mean any property.** VA appraisal minimum property requirements and [VA condo project approval](/va-approved-condos-oahu) still apply, and leasehold is rarely workable with VA financing on Oahu.

**It does not mean the funding fee changes.** The [VA funding fee](/knowledge-base/va-funding-fee-hawaii) is a percentage of the loan regardless of size: 2.15% on first use with less than 5% down.

## Frequently asked questions

**What is the 2027 VA loan limit in Honolulu County?**
From January 1, 2027, FHFA's one-unit limit for Honolulu County is $1,283,100 (2026: $1,249,125). VA uses it only when entitlement is reduced. With full entitlement there is no VA loan limit.

**What are the 2027 limits in the other Hawaii counties?**
Hawaii County and Kauai County are also $1,283,100 for one unit. Maui County and Kalawao County are $1,299,500. The two-, three-, and four-unit limits are in the table above.

**Is there a VA loan limit in Hawaii if I have full entitlement?**
No. Since January 1, 2020, VA borrowers with full entitlement have no loan limit. County limits apply only when entitlement is reduced.

**How do I know whether my entitlement is full or reduced?**
Your Certificate of Eligibility shows entitlement used and any open VA loans. A VA-experienced lender pulls it in minutes through the VA portal.

**Does the limit change if I buy a duplex or fourplex?**
Yes. FHFA publishes higher limits for two- to four-unit properties. In Honolulu County for 2027 they are $1,642,875 (two-unit), $1,985,850 (three-unit), and $2,468,025 (four-unit). When entitlement is reduced, VA uses the one-unit limit for the entitlement calculation (see the VA.gov link above). See [VA house hacking in Hawaii](/knowledge-base/va-loan-house-hacking-hawaii) for multi-unit purchases.

### Can I combine reduced entitlement with a down payment to buy above the limit?

Yes. The 25% requirement applies only to the amount above your $0-down ceiling, which is why reduced-entitlement buyers often need far less cash than they assume. Read the full guide: [VA Loans in Hawaii](/knowledge-base/va-loans-hawaii-military).

---
*Jay Miller · NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise: The Hawaii VA Loan Playbook for Military Homebuyers](/zero-down-in-paradise) (ISBN 979-8-9963553-0-3, [Amazon](https://www.amazon.com/dp/B0H7P83W15)). [About Jay](/about) · [NMLS Consumer Access](https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/657301).*

*Equal Housing Opportunity. Educational content only — not a commitment to lend and not an offer of credit; approvals are not guaranteed. A $0-down VA purchase requires VA eligibility, sufficient entitlement, and lender approval. Program rules, fees, and limits change; verify current figures with VA.gov and FHFA.*

*Last Updated: November 26, 2026*`,
  },
  {
    slug: "does-bah-count-va-loan-hawaii",
    title: "Does BAH Count for a VA Loan in Hawaii? Yes \u2014 Here Is How Lenders Count It",
    excerpt: "BAH counts as qualifying income for a VA loan, and because it is tax-free most lenders gross it up. Hawaii's BAH is among the highest in the country \u2014 here is what that does to your buying power, with 2027 and 2026 Honolulu rates by rank.",
    category: "VA Loans",
    readTime: "6 min read",
    date: "2026-09-14",
    lastUpdated: "2026-12-10",
    image: "/images/heroes/does-bah-count-va-loan-hawaii.webp",
    featured: false,
    draft: false,
    content: `*By Jay Miller — NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise](/zero-down-in-paradise) · Updated December 10, 2026*

# Does BAH Count for a VA Loan in Hawaii?

**Yes. Basic Allowance for Housing counts as qualifying income for a VA loan when it appears on your Leave and Earnings Statement and is expected to continue — and because BAH is tax-free, most VA lenders gross it up (commonly by up to 25%) when they calculate your debt-to-income ratio.** In Hawaii, where 2026 Honolulu County BAH with dependents runs from $3,333 a month for an E-4 (E-1 through E-3 are the same rate) to $4,959 for an O-5, that allowance is usually the single largest line in a service member's qualifying income.

## How a lender counts your military pay

A VA lender builds your qualifying income from your LES, line by line:

| Income line | Counted? | Notes |
|---|---|---|
| Base pay | Yes | Taxable; counted at face value |
| BAH | Yes | Tax-free; most lenders gross up, commonly up to 25% |
| BAS | Yes | Tax-free; typically grossed up the same way |
| Hawaii COLA | Yes | Counted in full at CMG Home Loans, with no request for evidence of continuance; some lenders apply their own tests |
| Special/incentive pays | Case by case | Must be documented and likely to continue (three years is the common test) |

Two things trip people up. First, the gross-up is a lender policy, not a VA mandate — the VA allows tax-free income to be grossed up, and the percentage varies by lender, so ask. Second, "expected to continue" matters more than the dollar amount: an ETS date inside the next 12 months without re-enlistment documentation is a problem; a PCS to Hawaii with three years on orders is not.

## Honolulu County BAH, 2027 and 2026

The Defense Department released the 2027 BAH rates on December 10, 2026. They take effect January 1, 2027. All Oahu installations — Schofield Barracks, Pearl Harbor-Hickam, MCBH Kaneohe Bay, Fort Shafter, Tripler — use the same Honolulu County rate (Military Housing Area HI408):

| Rank | 2027 with dependents | 2027 without dependents | 2026 with dependents | 2026 without dependents |
|---|---|---|---|---|
| E-4 and below | $3,423 | $2,709 | $3,333 | $2,598 |
| E-5 | $3,705 | $2,991 | $3,663 | $2,856 |
| E-6 | $4,032 | $3,174 | $3,912 | $3,036 |
| E-7 | $4,212 | $3,438 | $4,098 | $3,348 |
| E-8 | $4,410 | $3,774 | $4,302 | $3,720 |
| E-9 | $4,638 | $3,864 | $4,518 | $3,783 |
| W-1 | $4,050 | $3,336 | $3,930 | $3,222 |
| W-2 | $4,293 | $3,771 | $4,182 | $3,717 |
| W-3 | $4,536 | $3,876 | $4,434 | $3,795 |
| W-4 | $4,677 | $4,068 | $4,551 | $3,951 |
| W-5 | $4,851 | $4,254 | $4,692 | $4,146 |
| O-1E | $4,248 | $3,702 | $4,137 | $3,660 |
| O-2E | $4,500 | $3,843 | $4,398 | $3,768 |
| O-3E | $4,704 | $4,020 | $4,572 | $3,903 |
| O-1 | $3,750 | $3,141 | $3,702 | $2,997 |
| O-2 | $4,029 | $3,612 | $3,909 | $3,555 |
| O-3 | $4,530 | $3,909 | $4,428 | $3,819 |
| O-4 | $4,908 | $4,221 | $4,737 | $4,110 |
| O-5 | $5,178 | $4,332 | $4,959 | $4,224 |
| O-6 | $5,223 | $4,512 | $5,001 | $4,413 |

*Source: Department of Defense BAH rates for Honolulu County (HI408), 2027 rates released December 10, 2026. Monthly amounts. Verify your own rate on the DoD BAH calculator; BAH resets each January.*

**What the gross-up does.** An E-6 with dependents drawing $4,032 in 2027 BAH ($3,912 in 2026) is treated, at a 25% gross-up, as having $5,040 of qualifying income from BAH alone. Over a year, that is $12,096 of additional qualifying income that never shows up on a tax return — which is exactly why a Hawaii VA lender who understands military pay can approve a purchase that a generic lender turns down.

## What BAH actually buys on Oahu

BAH alone rarely carries a Hawaii purchase — it is the largest piece, combined with base pay and BAS, tested against the VA's debt-to-income guideline (41%, with residual income as the compensating factor). The [Military Buying Power Calculator](/military-calculator) builds the whole stack — base pay by grade and years of service, BAH, BAS, and Oahu COLA — and returns a purchase-price estimate; the base guides for [Schofield Barracks](/va-loan-schofield-barracks) and [Pearl Harbor-Hickam](/va-loan-pearl-harbor-hickam) show BAH-versus-payment scenarios by rank.

## Two Hawaii-specific cautions

- **BAH stops when you separate.** If you plan to leave the service during the loan, the lender will want to see the income that replaces it. Retirement pay, VA disability compensation, and a signed civilian offer all count.
- **Dual-military couples can combine.** Two eligible borrowers can use joint VA financing, and both BAH amounts count — common at Pearl Harbor-Hickam and a fast way to qualify for a family-sized home.

## Frequently asked questions

**Does BAH count as income for a VA loan?** Yes, when documented on your LES and expected to continue. Most lenders gross it up because it is tax-free.

**Can I qualify on BAH alone?** Rarely on its own — lenders count base pay, BAS, and often COLA too, then test DTI and residual income. The calculator above shows the combined picture.

**Does BAH have to cover the whole mortgage payment?** No. Many Oahu buyers carry a payment above their BAH; the difference comes from base pay and the rest of the income stack. The base guides show typical coverage ratios by rank.

**Does Hawaii COLA count?** Yes. At CMG Home Loans, COLA is counted in full without asking for evidence that it will continue. Some lenders apply their own tests, so ask.

*Read the full guide: [VA Loans in Hawaii: The Complete 2026 Guide](/knowledge-base/va-loans-hawaii-military).*

---
*Jay Miller · NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise: The Hawaii VA Loan Playbook for Military Homebuyers](/zero-down-in-paradise) (ISBN 979-8-9963553-0-3, [Amazon](https://www.amazon.com/dp/B0H7P83W15)). [About Jay](/about) · [NMLS Consumer Access](https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/657301).*

*Equal Housing Opportunity. Educational content only — not a commitment to lend and not an offer of credit; approvals are not guaranteed. A $0-down VA purchase requires VA eligibility, sufficient entitlement, and lender approval. Program rules, fees, and limits change; verify current figures with VA.gov and FHFA.*

*Last Updated: December 10, 2026*`,
  },
  {
    slug: "va-funding-fee-hawaii",
    title: "The VA Funding Fee in Hawaii: Percentages, Exemptions, and What It Costs on an Oahu Price",
    excerpt: "The VA funding fee is the one-time charge that replaces PMI on a VA loan \u2014 2.15% on first use with $0 down in 2026, 3.3% on subsequent use, 1.5% or 1.25% with a down payment, 0.5% on an IRRRL, and waived for disabled veterans. Here is what it costs at Hawaii prices.",
    category: "VA Loans",
    readTime: "6 min read",
    date: "2026-09-14",
    lastUpdated: "2026-09-14",
    image: "/images/heroes/va-funding-fee-hawaii.webp",
    featured: false,
    draft: false,
    content: `*By Jay Miller — NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise](/zero-down-in-paradise) · Updated September 14, 2026*

# The VA Funding Fee in Hawaii

**The VA funding fee is a one-time charge, paid to the VA, that replaces monthly mortgage insurance on a VA loan. In 2026 it is 2.15% of the loan amount for a first-use purchase with less than 5% down, 3.3% for subsequent use, and it drops to 1.5% or 1.25% with a down payment. It can be financed into the loan, and it is waived entirely for veterans receiving VA disability compensation.** On a Hawaii-sized loan the dollar figure is large — which is exactly why the exemption and the down-payment tiers are worth understanding before you sign.

## The 2026 funding fee table

| Situation | First use | Subsequent use |
|---|---|---|
| Purchase, less than 5% down | **2.15%** | **3.3%** |
| Purchase, 5% to 9.99% down | 1.5% | 1.5% |
| Purchase, 10% or more down | 1.25% | 1.25% |
| IRRRL (streamline refinance) | 0.5% | 0.5% |
| Cash-out refinance | 2.15% | 3.3% |
| Loan assumption | 0.5% | 0.5% |

*These percentages took effect April 7, 2023 and remain in force for 2026. Verify against VA.gov before relying on them.*

## What it costs at Hawaii prices

| Oahu purchase, $0 down | First use (2.15%) | Subsequent use (3.3%) |
|---|---|---|
| $700,000 | $15,050 | $23,100 |
| $900,000 | $19,350 | $29,700 |
| $1,100,000 | $23,650 | $36,300 |

Three ways Hawaii buyers manage that number:

1. **Finance it.** Nearly everyone does. The fee is added to the loan balance, so a $0-down purchase still closes with $0 down. It does raise the payment slightly — roughly $120 a month on a $19,350 fee at recent rates.
2. **Put 5% down.** On a $900,000 purchase, $45,000 down cuts the first-use fee from 2.15% to 1.5% — a $5,775 reduction — and on subsequent use from 3.3% to 1.5%, a $16,200 reduction. For repeat VA users with savings, this tier is often the best money in the transaction.
3. **Ask the seller.** The funding fee can be paid through seller concessions, which on a VA loan can run up to 4% of the price on top of normal closing costs. See [seller concessions in Hawaii](/knowledge-base/seller-concessions-closing-costs-hawaii).

## Who is exempt

You pay no funding fee if you are:

- Receiving VA disability compensation, or entitled to it but drawing retirement or active-duty pay instead
- An active-duty service member who has received the Purple Heart
- A surviving spouse of a veteran who died in service or from a service-connected disability, or who was totally disabled

The exemption is confirmed on your Certificate of Eligibility. If your disability rating is pending at closing, the fee is charged and refunded once the rating is granted with an effective date before closing — keep the paperwork.

## Funding fee versus PMI

The funding fee is often criticized as expensive, so compare it to what it replaces. On a $900,000 conventional purchase with 5% down and a 740 credit score, PMI runs about 0.48% of the loan per year — roughly **$340 a month** until you reach 20% equity, or about $20,000 over five years, with $45,000 down. The VA borrower pays a one-time 2.15% ($19,350), financed, with $0 down and no monthly insurance ever. Over a typical Hawaii hold, the VA structure wins on both cash to close and total cost; the [VA vs. conventional comparison](/knowledge-base/va-vs-conventional-loan-hawaii) walks the full picture.

And since tax year 2026, the funding fee may be deductible as mortgage insurance — details in [Is your VA funding fee tax deductible?](/knowledge-base/va-funding-fee-tax-deductible).

## Frequently asked questions

**How much is the VA funding fee in 2026?** 2.15% first use / 3.3% subsequent use with less than 5% down; 1.5% with 5–9.99% down; 1.25% with 10% or more; 0.5% on an IRRRL.

**Who is exempt?** Veterans receiving VA disability compensation, active-duty Purple Heart recipients, and eligible surviving spouses.

**Can the funding fee be financed?** Yes, and most Hawaii buyers finance it. Sellers may also pay it as a concession.

**Is the funding fee refundable?** Only if you were exempt at closing but charged anyway — typically a disability rating granted later with an earlier effective date.

*Read the full guide: [VA Loans in Hawaii: The Complete 2026 Guide](/knowledge-base/va-loans-hawaii-military).*

---
*Jay Miller · NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise: The Hawaii VA Loan Playbook for Military Homebuyers](/zero-down-in-paradise) (ISBN 979-8-9963553-0-3, [Amazon](https://www.amazon.com/dp/B0H7P83W15)). [About Jay](/about) · [NMLS Consumer Access](https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/657301).*

*Equal Housing Opportunity. Educational content only — not a commitment to lend and not an offer of credit; approvals are not guaranteed. A $0-down VA purchase requires VA eligibility, sufficient entitlement, and lender approval. Program rules, fees, and limits change; verify current figures with VA.gov and FHFA.*

*Last Updated: September 14, 2026*`,
  },
  {
    slug: "va-vs-conventional-loan-hawaii",
    title: "VA vs. Conventional Loan in Hawaii: The Side-by-Side for Eligible Military Buyers",
    excerpt: "For most eligible military buyers in Hawaii the VA loan wins \u2014 $0 down, no PMI, and underwriting built around military pay. Here is the side-by-side on down payment, mortgage insurance, the funding fee, residual income, and condo friction, plus the cases where conventional is the better tool.",
    category: "VA Loans",
    readTime: "7 min read",
    date: "2026-09-14",
    lastUpdated: "2026-09-14",
    image: "/images/heroes/va-vs-conventional-loan-hawaii.webp",
    featured: false,
    draft: false,
    content: `*By Jay Miller — NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise](/zero-down-in-paradise) · Updated September 14, 2026*

# VA vs. Conventional Loan in Hawaii

**For most VA-eligible buyers purchasing a primary home in Hawaii, the VA loan is the better structure: $0 down with full entitlement, no monthly mortgage insurance, and underwriting that counts BAH and uses residual income as a compensating factor.** Conventional financing wins in specific situations — a large down payment combined with reduced entitlement, a condo that is warrantable but not VA-approved, or a property you will not occupy. This page lays out the comparison so you can see which case you are in.

## The side-by-side

| Factor | VA loan | Conventional loan (Fannie/Freddie) |
|---|---|---|
| Minimum down payment | **$0** with full entitlement | 3%–5% (first-time programs) to 20% |
| Mortgage insurance | **None**, ever | PMI until 20% equity when down payment is under 20% |
| One-time fee | Funding fee: 2.15% first use / 3.3% subsequent (waived for disabled veterans) | None |
| Loan limit | None with full entitlement; county limit ($1,283,100 from January 1, 2027 ($1,249,125 in 2026, Honolulu) with reduced entitlement | Conforming limit $1,283,100 from January 1, 2027 ($1,249,125 in 2026) on Oahu; above that is jumbo |
| Credit | No VA minimum; lenders commonly look for 620+ | 620 minimum; pricing improves sharply above 740 |
| Debt-to-income | 41% guideline, residual income as compensating factor | Typically up to 45%, sometimes 50% with automated approval |
| Occupancy | Primary residence required | Primary, second home, or investment |
| Condo | Project must be VA-approved (or lender-submitted) | Project must be warrantable (full project review from Aug 2026) |
| Leasehold | Almost never financeable in practice — stick with fee simple | Short remaining leases: short-term conventional fixed or cash only |
| Appraisal | VA appraisal with minimum property requirements; Tidewater process on low values | Standard appraisal |
| Seller concessions | Up to 4% plus normal closing costs | 3%–9% depending on down payment |
| Assumable | Yes | No |

## What the numbers look like on an $850,000 Oahu purchase

- **VA, $0 down, first use:** cash to close is closing costs only; the 2.15% funding fee ($18,275) is financed; no PMI. The [funding fee page](/knowledge-base/va-funding-fee-hawaii) has the full tiers.
- **Conventional, 5% down, 740 credit:** $42,500 down, PMI of roughly 0.48% per year on the $807,500 loan — about **$323 a month** until 20% equity. Add closing costs.
- **Conventional, 20% down:** $170,000 down, no PMI. Same rate class, no funding fee.

The VA buyer preserves $42,500–$170,000 of cash and pays no monthly insurance; the conventional buyer avoids the funding fee. Run your own figures in the [Advanced Mortgage Calculator](/advanced-calculator), which compares VA, conventional, FHA, and jumbo side by side with the PMI and funding-fee math built in.

## When VA usually wins in Hawaii

- You have full entitlement and a primary-residence purchase at any Oahu price point.
- You have less than 20% down — no PMI is the decisive advantage at Hawaii loan sizes.
- Your qualifying income leans on BAH, BAS, or COLA (see [does BAH count?](/knowledge-base/does-bah-count-va-loan-hawaii)).
- You are exempt from the funding fee — at that point VA has no meaningful cost disadvantage at all.
- You may sell to a buyer who wants to assume your rate later.

## When conventional can win

- **Reduced entitlement plus a large down payment.** If a prior VA loan is still open and you have 20% down, conventional avoids both the 3.3% subsequent-use fee and the entitlement math.
- **The condo is warrantable but not VA-approved** and the seller will not wait for lender-submitted approval. See [VA condo approval vs. warrantability](/knowledge-base/va-condo-approval-vs-warrantability-hawaii).
- **You will not live in the property.** VA requires owner occupancy; second homes and pure rentals are conventional (or DSCR) territory.
- **Very high credit and a small loan** where the funding fee outweighs a short PMI period — rare at Hawaii prices, but it happens on lower-priced condos.

## Frequently asked questions

**Is a VA loan better than conventional in Hawaii?** For most eligible primary-residence buyers, yes: $0 down, no PMI, and military-pay-aware underwriting. Conventional wins with 20% down and reduced entitlement, on non-VA-approved condos, or for non-primary properties.

**Does a VA loan have PMI?** No — never. The one-time funding fee takes its place and is waived for disabled veterans.

**Are VA rates higher than conventional?** Typically no; VA rates are often equal to or slightly below conventional because of the government guaranty. Compare Loan Estimates rather than assuming.

**Can I use a VA loan for an investment property in Hawaii?** Not for a pure investment purchase. You can buy a 2–4 unit property and live in one unit, and you can keep a former VA home as a rental after you move.

*Read the full guide: [VA Loans in Hawaii: The Complete 2026 Guide](/knowledge-base/va-loans-hawaii-military).*

---
*Jay Miller · NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise: The Hawaii VA Loan Playbook for Military Homebuyers](/zero-down-in-paradise) (ISBN 979-8-9963553-0-3, [Amazon](https://www.amazon.com/dp/B0H7P83W15)). [About Jay](/about) · [NMLS Consumer Access](https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/657301).*

*Equal Housing Opportunity. Educational content only — not a commitment to lend and not an offer of credit; approvals are not guaranteed. A $0-down VA purchase requires VA eligibility, sufficient entitlement, and lender approval. Program rules, fees, and limits change; verify current figures with VA.gov and FHFA.*

*Last Updated: September 14, 2026*`,
  },
  {
    slug: "va-condo-approval-vs-warrantability-hawaii",
    title: "Is a VA-approved condo the same as a warrantable condo in Hawaii?",
    excerpt: "Yes, if the building qualifies for the loan type. VA approval and conventional warrantability are different reviews, so a Hawaii condo can pass one and fail the other. Here is what each covers and how to check before you offer.",
    category: "VA Loans",
    readTime: "6 min read",
    date: "2026-09-14",
    lastUpdated: "2026-09-14",
    image: "/images/heroes/va-condo-approval-vs-warrantability-hawaii.webp",
    featured: false,
    draft: false,
    content: `*By Jay Miller — NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise](/zero-down-in-paradise) · Updated September 14, 2026*

# Is a VA-approved condo the same as a warrantable condo in Hawaii?

**Yes, if the building qualifies for the loan type: a VA loan needs a VA-approved project, and an FHA loan needs a project on HUD's approved condo list or a single-unit approval. Jay Miller, Sales Manager and Certified Mortgage Advisor at CMG Home Loans in Honolulu (NMLS #657301), notes that VA approval and conventional warrantability are different reviews, so a Hawaii building can pass one and fail the other.** VA approval is the Department of Veterans Affairs' review of a condominium project (its declaration, bylaws, budget, and governance), which places the project on the VA's accepted list. Warrantability is Fannie Mae's and Freddie Mac's standard for conventional loans, applied by the lender on each transaction. If you are buying an Oahu condo with a VA loan, only the first list matters, and you can check it in seconds with the [VA-Approved Condos Oahu directory](/va-approved-condos-oahu), which mirrors the VA's LGY Hub for Honolulu County's roughly 1,781 approved projects (as of Oct 1, 2026).

## What each review actually looks at

VA project approval is decided by the VA Regional Loan Center and, if the project passes, puts the building on the VA's accepted list for future VA buyers. Conventional warrantability is decided by the lender using Fannie Mae and Freddie Mac rules, and it is a per-transaction call. The table compares what each review looks at.

| | VA project approval | Conventional warrantability |
|---|---|---|
| Who decides | VA Regional Loan Center | The lender, applying Fannie Mae / Freddie Mac rules |
| What is reviewed | Legal documents (declaration, bylaws, CC&Rs), budget, HOA governance, litigation, commercial space | Owner-occupancy ratio, investor concentration, reserves (15% of budget from Jan 2027), insurance, litigation, deferred maintenance, single-entity ownership |
| Result | Project added to VA's accepted list — good for every future VA buyer | Per-transaction determination; from August 2026 every conventional condo loan needs a full project review |
| If it fails | Lender-submitted approval (2–3 weeks) or HOA application | Non-warrantable: portfolio/non-QM financing at higher rates and larger down payments |

The reviews overlap but do not coincide. A 1970s Makiki walk-up with thin reserves may be VA-accepted (the VA approved it years ago and nothing has triggered a withdrawal) while failing Fannie Mae's 2026 reserve test; a new Kakaʻako tower may be warrantable on day one but not yet on the VA list because nobody has submitted it. Fannie Mae's rules are tightening this year — see [Fannie Mae's 2026 condo guidelines in Hawaii](/knowledge-base/fannie-mae-condo-guidelines-2026-hawaii) — which makes the VA list, once a building is on it, comparatively stable.

## Three things the VA list will not tell you

1. **Condition of the unit.** VA approval is about the project; the VA appraisal still applies minimum property requirements to the unit — working systems, no exposed wiring, no active leaks, a passing [PC-9 termite inspection](/knowledge-base/home-inspection-tips-hawaii).
2. **HOA health.** An accepted project can still carry a special assessment or an insurance gap. Read the reserve study and the [HO-6 requirements](/knowledge-base/ho6-insurance-hawaii-condos); the [Hawaii condo insurance crisis](/knowledge-base/hawaii-condo-insurance-crisis) has caught buyers in approved buildings.
3. **Leasehold status.** VA approval of a project does not make a leasehold unit financeable. Leasehold condos are a small share of Oahu's market and, in practice, almost impossible to do with VA financing — they stand out as very nice-looking buildings at prices that seem too low. Confirm fee simple before you offer.

## If the building is not on the list

You have two routes, and both fit inside a standard Hawaii escrow:

- **Lender-submitted approval.** Your VA lender packages the project documents and submits them to the Regional Loan Center as part of your purchase. Two to three weeks is typical, and a 45-day contract accommodates it — write the offer with a realistic financing contingency and tell the listing agent what is happening.
- **HOA or seller application.** The association (or a motivated seller) applies directly to approve the entire building for all future VA buyers. Slower, but it raises the building's buyer pool permanently — a point worth making to a board.

Condotels and buildings with mandatory rental pools are the exception: the VA does not approve projects that operate primarily as hotels, so most Waikiki condotels are off the table for VA financing regardless of route.

## Frequently asked questions

**Can I buy a condo in Hawaii with an FHA or VA loan?**
Yes, if the project meets the program's project rules: VA approval for a VA loan, or HUD approval or a single-unit approval for an FHA loan. A building can pass one review and fail another, so check the project before you offer. Search Oahu buildings for VA status in the RealityCents directory, then confirm with VA.

**What is the difference between VA-approved and warrantable?** VA approval is the VA's project-level acceptance for VA loans; warrantability is the Fannie/Freddie standard for conventional loans. Different reviewers, different criteria, different lists.

**Can I use a VA loan on a condo that is not VA-approved?** Often yes — through lender-submitted approval during escrow (2–3 weeks) or an HOA application.

**How do I check an Oahu condo's VA status?** Search the [RealityCents directory](/va-approved-condos-oahu) or the VA's official condo report, then send the address to a VA-experienced lender before you offer.

**Does "Accepted With Conditions" block a VA loan?** No. Both "Accepted Without Conditions" and "Accepted With Conditions" allow VA financing; the conditions are informational notes the lender may ask you to acknowledge.

*Read the full guide: [VA Loans in Hawaii: The Complete 2026 Guide](/knowledge-base/va-loans-hawaii-military).*

---
*Jay Miller · NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise: The Hawaii VA Loan Playbook for Military Homebuyers](/zero-down-in-paradise) (ISBN 979-8-9963553-0-3, [Amazon](https://www.amazon.com/dp/B0H7P83W15)). [About Jay](/about) · [NMLS Consumer Access](https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/657301).*

*Equal Housing Opportunity. Educational content only — not a commitment to lend and not an offer of credit; approvals are not guaranteed. A $0-down VA purchase requires VA eligibility, sufficient entitlement, and lender approval. Program rules, fees, and limits change; verify current figures with VA.gov and FHFA.*

*Last Updated: September 14, 2026*`,
  },
  {
    slug: "va-irrrl-refinance-hawaii",
    title: "The VA IRRRL in Hawaii: Streamline Refinance Rules, the 0.5% Fee, and the PCS Angle",
    excerpt: "The VA IRRRL replaces an existing VA loan with a lower-rate VA loan \u2014 usually with no appraisal, minimal income re-verification, and a 0.5% funding fee. Here are the 2026 requirements, the net-tangible-benefit and recoupment tests, and why Hawaii owners who have PCS'd away can still use it.",
    category: "VA Loans",
    readTime: "6 min read",
    date: "2026-09-14",
    lastUpdated: "2026-09-14",
    image: "/images/heroes/va-irrrl-refinance-hawaii.webp",
    featured: false,
    draft: false,
    content: `*By Jay Miller — NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise](/zero-down-in-paradise) · Updated September 14, 2026*

# The VA IRRRL in Hawaii

**The VA Interest Rate Reduction Refinance Loan (IRRRL) is the VA's streamline refinance: it replaces an existing VA loan with a new VA loan at a lower rate, or converts an adjustable-rate VA loan to a fixed rate, typically without a new appraisal or full income re-verification and with a reduced 0.5% funding fee.** It is available only on homes already financed with a VA loan, it cannot take cash out, and it must pass the VA's net-tangible-benefit and 36-month recoupment tests. For Hawaii owners — including those who bought on Oahu and have since PCS'd to the mainland — it is the simplest refinance in the market when rates fall.

## The 2026 IRRRL requirements

| Requirement | Rule |
|---|---|
| Existing loan | Must be a VA loan (VA-to-VA only) |
| Seasoning | At least 210 days since the first payment **and** six monthly payments made |
| Net tangible benefit | New fixed rate at least **0.5%** below the old fixed rate; at least **2%** lower when moving from an ARM to a fixed rate |
| Recoupment | Closing costs and fees must be recouped through the monthly payment reduction within **36 months** |
| Funding fee | **0.5%** of the loan amount (waived for exempt veterans); can be financed |
| Cash out | Not allowed (small amounts for energy-efficiency improvements excepted) |
| Occupancy | You must have **previously occupied** the home; you do not need to live there now |
| Appraisal / credit | Usually no appraisal; credit and income documentation reduced, though lenders may apply overlays |

*These rules derive from the VA's Protecting Veterans from Predatory Lending safeguards and VA Circulars; verify current guidance with your lender.*

## Why the PCS angle matters in Hawaii

Oahu has an unusually large population of VA-financed homes whose owners no longer live in them: the buyer used the VA loan at Schofield or Pearl Harbor, PCS'd after three or four years, and kept the home as a rental. The IRRRL's occupancy rule looks backward — you must have occupied the home at some point under the VA loan — so those owners remain eligible even from another state or another country. That is a meaningful advantage over a conventional rate-and-term refinance on a rental, which prices as an investment property and requires a full appraisal.

The same owners often ask about buying again at the new duty station with remaining entitlement; the IRRRL does not restore entitlement (the loan stays a VA loan), so pair this page with [the second VA loan strategy](/knowledge-base/va-second-tier-entitlement-hawaii) and the [VA Remaining Eligibility Calculator](/va-eligibility-calculator).

## Running the recoupment test yourself

Divide the closing costs by the monthly principal-and-interest reduction. If the result is 36 or less, the loan passes. A worked example: an $800,000 VA balance refinanced to a rate one full point lower saves roughly $500 a month in principal and interest; with $9,000 of closing costs (including the $4,000 funding fee), recoupment is 18 months — a clear pass. The VA excludes prepaid items like escrow deposits from the recoupment math, and the funding fee is included; lender credits can offset costs.

## When an IRRRL is the wrong tool

- **You need cash.** A VA cash-out refinance (2.15%/3.3% funding fee, full appraisal) or a first-lien HELOC are the routes for equity access.
- **The rate drop is under 0.5%.** The loan will not pass the net-tangible-benefit test, and it would not be worth the costs anyway.
- **You want to shorten the term dramatically.** Allowed, but the payment must still not rise by more than 20% unless you re-qualify with full documentation.

## Frequently asked questions

**What is a VA IRRRL?** The VA's streamline refinance — a VA-to-VA rate reduction with a 0.5% funding fee, usually no appraisal, and limited re-verification.

**What are the requirements?** VA-to-VA; 210 days and six payments; rate at least 0.5% lower (2% from an ARM); costs recouped within 36 months; prior occupancy.

**Can I do an IRRRL on a Hawaii home I moved away from after a PCS?** Yes — prior occupancy is enough, so a former Oahu residence you now rent out qualifies.

**Is there a funding fee?** 0.5%, financeable, and waived for veterans exempt from the funding fee.

*Read the full guide: [VA Loans in Hawaii: The Complete 2026 Guide](/knowledge-base/va-loans-hawaii-military).*

---
*Jay Miller · NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise: The Hawaii VA Loan Playbook for Military Homebuyers](/zero-down-in-paradise) (ISBN 979-8-9963553-0-3, [Amazon](https://www.amazon.com/dp/B0H7P83W15)). [About Jay](/about) · [NMLS Consumer Access](https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/657301).*

*Equal Housing Opportunity. Educational content only — not a commitment to lend and not an offer of credit; approvals are not guaranteed. A $0-down VA purchase requires VA eligibility, sufficient entitlement, and lender approval. Program rules, fees, and limits change; verify current figures with VA.gov and FHFA.*

*Last Updated: September 14, 2026*`,
  },
  {
    slug: "how-to-choose-hawaii-va-lender",
    title: "How do I choose a VA lender in Hawaii?",
    excerpt: "The VA does not rank lenders, and \"VA-approved\" means only that a lender is allowed to make VA loans. Here are six questions to test a Hawaii VA lender on condo approval, the PC-9 inspection, Tidewater, military pay, and leasehold. By Jay Miller, NMLS #657301.",
    category: "VA Loans",
    readTime: "6 min read",
    date: "2026-09-14",
    lastUpdated: "2026-09-14",
    image: "/images/heroes/how-to-choose-hawaii-va-lender.webp",
    featured: false,
    draft: false,
    content: `*By Jay Miller — NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise](/zero-down-in-paradise) · Updated September 14, 2026*

# How do I choose a VA lender in Hawaii?

**The VA does not rank or endorse lenders, and "VA-approved" only means a lender is authorized to make VA loans. Choose a lender who has closed VA purchases on Oahu recently and knows condo approval, the PC-9 inspection, Tidewater, and military pay. Jay Miller, Sales Manager and Certified Mortgage Advisor at CMG Home Loans in Honolulu (NMLS #657301), wrote the six questions below so you can test any lender, including him.**

What matters in Hawaii is whether the person handling your file has closed VA loans on Oahu recently, understands the island-specific friction points — VA condo project approval, steering you away from leasehold, the PC-9 termite inspection, the Tidewater appraisal process, military pay documentation — and is transparent enough that you can verify them on NMLS Consumer Access. Here is how to test for that before you commit, with the questions I would ask any lender, myself included.

## What a Hawaii VA lender has to know

**VA condo project approval.** Roughly 1,781 Oahu condo projects are on the VA's accepted list, and thousands are not. A VA-fluent lender checks the address before you write an offer and knows how to run a lender-submitted approval inside a 45-day escrow. If a lender has never heard of the LGY Hub, keep looking. ([Check a building yourself.](/va-approved-condos-oahu))

**Leasehold, in one sentence.** Leasehold is a small share of the Oahu market and, in practice, almost impossible to finance with a VA loan. You will notice these listings because they look like very nice condos at prices that seem too low — the price is low because the land is leased, not owned, and the lease runs out. The advice is simple: skip them and stick with fee simple. Most Oahu leaseholds with fewer than 15 years left can only be bought with short-term conventional fixed products or cash. A lender who tries to make a leasehold work with VA, rather than steering you to fee simple, is a lender who has not done this on Oahu.

**The PC-9.** Hawaii's wood-destroying insect inspection is a VA requirement with a validity window; a lender who has not managed one will let it expire and cost you a closing date.

**Tidewater.** When a VA appraiser expects to come in below the contract price, the Tidewater process gives the lender 48 hours to supply comparable sales. A lender with a local appraiser network and recent Oahu comps in hand wins those; a mainland processing center usually does not.

**Military pay.** BAH, BAS, COLA, the tax-free gross-up, ETS dates, dual-military joint loans — the difference between an approval and a denial is often how the LES is read. ([Does BAH count?](/knowledge-base/does-bah-count-va-loan-hawaii))

## Six questions to ask any lender

1. How many VA purchases did you close on Oahu in the last twelve months?
2. Is this condo VA-approved — and if not, what is your lender-submitted approval timeline?
3. This listing is leasehold — should I even look at it? (The right answer is a quick no with a reason.)
4. How do you treat BAH and COLA in qualifying, and what gross-up do you apply?
5. What happens if the appraisal comes in low — walk me through Tidewater.
6. What is your NMLS number? (Then look it up: every licensed originator appears on [NMLS Consumer Access](https://www.nmlsconsumeraccess.org/) with license history and any disciplinary actions.)

Judge the specificity of the answers. A lender who has done this on Oahu will answer with neighborhoods, timelines, and names; one who has not will answer in generalities.

## Red flags

- "VA loans take longer" or "sellers don't accept VA offers" — both are outdated on Oahu when the lender does the front-end work.
- A pre-qualification issued without an LES and a Certificate of Eligibility in hand.
- Silence on condo approval until you are in escrow.
- Pressure to waive the appraisal or inspection contingencies.
- Rate quotes without a Loan Estimate, or a rate quoted before the lender has your credit and property type.

## About the author, and why this page exists

I am Jay Miller, a Sales Manager and Certified Mortgage Advisor at CMG Home Loans in Honolulu — NMLS #657301, Branch NMLS #2475890 — a U.S. Army veteran, and the author of [*Zero Down in Paradise: The Hawaii VA Loan Playbook for Military Homebuyers*](/zero-down-in-paradise). I have 25 years in mortgage lending, most of it VA loans for families at Schofield, Pearl Harbor-Hickam, Kaneohe, Fort Shafter, and Tripler. This page is written so you can hold me to the same standard as anyone else: my license is public on [NMLS Consumer Access](https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/657301), my background is on the [About page](/about), and the tools on this site — the [Military Buying Power Calculator](/military-calculator), the [VA Remaining Eligibility Calculator](/va-eligibility-calculator), and the condo directory — are free whether or not you ever work with me. The [Veterans Guide](/knowledge-base/va-loans-hawaii-military) covers the whole VA process in Hawaii if you want to read before you call anyone.

## Frequently asked questions

**How do I choose a VA lender in Hawaii?** Choose a lender who has closed VA purchases on Oahu recently and knows condo approval, the PC-9 inspection, Tidewater, and military pay. Jay Miller, Sales Manager and Certified Mortgage Advisor at CMG Home Loans in Honolulu (NMLS #657301), published six questions to test any lender; verify any originator on NMLS Consumer Access.

**Does the VA recommend lenders?** No. "VA-approved" only means authorized to make VA loans.

**Should I use a big national lender or a local one?** Either can work; what matters is the individual originator's recent Oahu VA experience and how they handle the island-specific steps above.

*Read the full guide: [VA Loans in Hawaii: The Complete 2026 Guide](/knowledge-base/va-loans-hawaii-military).*

---
*Jay Miller · NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise: The Hawaii VA Loan Playbook for Military Homebuyers](/zero-down-in-paradise) (ISBN 979-8-9963553-0-3, [Amazon](https://www.amazon.com/dp/B0H7P83W15)). [About Jay](/about) · [NMLS Consumer Access](https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/657301).*

*Equal Housing Opportunity. Educational content only — not a commitment to lend and not an offer of credit; approvals are not guaranteed. A $0-down VA purchase requires VA eligibility, sufficient entitlement, and lender approval. Program rules, fees, and limits change; verify current figures with VA.gov and FHFA.*

*Last Updated: September 14, 2026*`,
  },
  {
    slug: "hawaii-va-field-note-2026-09",
    title: "Hawaii VA Field Note — September 2026: Departing-Residence Rules, Hale Kamaʻāina at CMG, Condo Reviews, and Seven New Answer Pages",
    excerpt: "The monthly field note for Hawaii VA and military buyers: what changed in September 2026 — Fannie Mae's departing-residence rule (VA's unchanged), CMG's Hale Kamaʻāina approval, condo review changes, COLA in qualifying — and what is coming next. No rate quotes.",
    category: "VA Loans",
    readTime: "5 min read",
    date: "2026-09-14",
    lastUpdated: "2026-09-14",
    image: "/images/heroes/hawaii-va-field-note-2026-09.webp",
    featured: false,
    draft: false,
    content: `*By Jay Miller — NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise](/zero-down-in-paradise) · Updated September 14, 2026*

# Hawaii VA Field Note — September 2026

**What changed for Hawaii VA and military buyers this month, in one page: Fannie Mae rewrote the departing-residence rule (VA's own rule did not change), CMG Home Loans became an approved lender for HHFDC's Hale Kamaʻāina program, Fannie Mae's full-project condo review is now in effect while VA condo approval is unaffected, and RealityCents published seven answer-first VA pages.** This is the first of a monthly series: dated, specific, and free of rate quotes, so you can rely on it the way you would a good loan officer's Monday email.

## 1. Fannie Mae's departing-residence rule changed on September 2 — VA's did not

If a conventional buyer keeps their current home as a rental when they buy the next one, Fannie Mae no longer allows a lease to document the rent; the lender uses market-rent comps, takes 75%, and offsets the departing PITIA. It is optional now and mandatory for applications dated November 1, 2026 or later. The full breakdown with a Mililani example — alongside the VA second-tier path — is in [Keep Your Current Home, Buy the Next One: two ways Hawaii move-up buyers do it](/knowledge-base/va-second-tier-entitlement-hawaii).

**The VA angle:** this is a Fannie Mae conventional change. VA's treatment of rental income on a departing residence did not change with the announcement. For a VA-eligible owner, the more common Hawaii move is keeping the first home and buying again with remaining entitlement — Path 1 in the same article, with the [VA Remaining Eligibility Calculator](/va-eligibility-calculator) to run your own ceiling.

## 2. CMG Home Loans is now an approved Hale Kamaʻāina lender

HHFDC's below-market first-time-buyer program can now be originated through this office. It is a first-time-buyer program with income and price limits, and a VA-eligible first-time buyer can pair the program's rate with VA financing. Posted rates reset with each bond issuance, so they are not quoted here; the current posting and the eligibility tables are in [the Hale Kamaʻāina program guide](/knowledge-base/hale-kamaaina-mortgage-program-hawaii). One clarification that came up repeatedly this month: the program's 9-year rule means the home must stay owner-occupied, but the buyer can sell at any time.

## 3. Condo reviews: Fannie Mae tightened, VA did not

Since August 3, every conventional condo loan requires a full project review, and reserve requirements rise again in January 2027. VA project approval is a separate list run by a separate reviewer, and it did not change. A building can be VA-approved and non-warrantable, or the reverse. Check the [VA-Approved Condos Oahu directory](/va-approved-condos-oahu) before writing an offer, and read [VA condo approval vs. warrantability](/knowledge-base/va-condo-approval-vs-warrantability-hawaii) if the building is not listed.

## 4. Three procedural reminders from this month's files

- **COLA counts.** At CMG Home Loans, Hawaii COLA is counted in full in qualifying income, with no request for evidence that it will continue. Not every lender does this; if a pre-approval elsewhere came in short, that is a question worth asking. Details: [does BAH count for a VA loan in Hawaii?](/knowledge-base/does-bah-count-va-loan-hawaii)
- **The PC-9 has a clock.** Hawaii's termite inspection is a VA requirement with a validity window. Order it once the contract is signed, not the week of closing.
- **Send the condo address before the offer.** Lender-submitted VA approval fits inside a 45-day escrow, but only if it starts on day one.

## 5. New this month on RealityCents

Seven answer-first VA pages went live on September 14, each opening with the direct answer and the Hawaii numbers: [VA loan limits for 2026](/knowledge-base/va-loan-limits-hawaii-2026), [does BAH count?](/knowledge-base/does-bah-count-va-loan-hawaii), [the VA funding fee](/knowledge-base/va-funding-fee-hawaii), [VA vs. conventional](/knowledge-base/va-vs-conventional-loan-hawaii), [condo approval vs. warrantability](/knowledge-base/va-condo-approval-vs-warrantability-hawaii), [the IRRRL](/knowledge-base/va-irrrl-refinance-hawaii), and [how to choose a Hawaii VA lender](/knowledge-base/how-to-choose-hawaii-va-lender). The [complete VA loans in Hawaii guide](/knowledge-base/va-loans-hawaii-military) was rewritten around them.

## Looking ahead

FHFA typically announces the next year's conforming loan limits in late November; when the 2027 figures publish, the county-limit page and the eligibility calculator will be updated the same week. The October field note will cover whatever changes between now and then, plus lessons from October closings.

*Previous field notes: this is the first. Next: [October 2026](/knowledge-base/hawaii-va-field-note-2026-10).*

---
*Jay Miller · NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise: The Hawaii VA Loan Playbook for Military Homebuyers](/zero-down-in-paradise) (ISBN 979-8-9963553-0-3, [Amazon](https://www.amazon.com/dp/B0H7P83W15)). [About Jay](/about) · [NMLS Consumer Access](https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/657301).*

*Equal Housing Opportunity. Educational content only — not a commitment to lend and not an offer of credit; approvals are not guaranteed. A $0-down VA purchase requires VA eligibility, sufficient entitlement, and lender approval. Program rules, fees, and limits change; verify current figures with VA.gov and FHFA.*

*Last Updated: September 14, 2026*`,
  },
  {
    slug: "hawaii-va-field-note-2026-10",
    title: "Hawaii VA Field Note — October 2026: Kauai and Big Island Loan Limits Corrected, Keep-Your-Home Paths, a Rebuilt Condo Directory, and a Step-by-Step VA Guide",
    excerpt: "The monthly field note for Hawaii VA and military buyers, covering September 14 to October 16, 2026: Kauai and Hawaii County loan limits corrected to $1,249,125, the keep-your-home article with both move-up paths, the VA condo directory rebuilt (1,781 Oahu projects), and the VA guide rewritten as six steps. VA's funding fee did not change. No rate quotes.",
    category: "VA Loans",
    readTime: "5 min read",
    date: "2026-10-16",
    lastUpdated: "2026-10-16",
    image: "/images/heroes/hawaii-va-field-note-2026-10.webp",
    featured: false,
    draft: false,
    content: `*By Jay Miller — NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise](/zero-down-in-paradise) · Updated October 16, 2026*

# Hawaii VA Field Note — October 2026

**What changed for Hawaii VA and military buyers since the September field note, in one page: RealityCents corrected the 2026 Kauai and Hawaii County conforming limits to $1,249,125 to match FHFA's county file, the two ways to keep your current home and buy the next one now sit in one article ahead of Fannie Mae's November 1 deadline, the VA-Approved Condos Oahu directory was rebuilt and lists 1,781 projects, and the complete VA guide was rewritten as six steps.** VA's funding fee did not change: VA.gov still shows the rates effective April 7, 2023 (2.15% first use with less than 5% down, 3.3% after first use). As always, no rate quotes.

## 1. Kauai and Big Island loan limits corrected on September 28

This one matters only if your VA entitlement is reduced, meaning a VA loan is still open or a prior VA loan ended in a loss. With full entitlement there is no VA loan limit.

For reduced-entitlement buyers, the county conforming limit sets the $0-down ceiling. Several RealityCents pages listed Kauai County at $1,007,250 and Hawaii County at $862,500. Those figures were wrong. FHFA's 2026 county list sets both at $1,249,125, the Hawaii baseline of 1.5 times the $832,750 national limit, the same as Honolulu. Maui and Kalawao stay at $1,299,500. On Kauai, the 25% guaranty base rose from $251,813 to $312,281. On the Big Island it rose from $215,625 to $312,281. Honolulu's 2–4 unit limits were corrected the same day: $1,599,375, $1,933,200, and $2,402,625.

The [VA loan limits in Hawaii 2026](/knowledge-base/va-loan-limits-hawaii-2026) page, the [VA Remaining Eligibility Calculator](/va-eligibility-calculator), and the FAQ answers now use FHFA's figures. If you ran a Kauai or Big Island number before September 28, run it again.

## 2. Keep your current home, buy the next one: both paths, one article

On October 7 the separate departing-residence page was folded into [Keep Your Current Home, Buy the Next One](/knowledge-base/va-second-tier-entitlement-hawaii), and the old URL now redirects to it. Path 1 is VA second-tier entitlement: two VA loans at once, $0 down up to your remaining-entitlement ceiling (see item 1). Path 2 is Fannie Mae's conventional departing-residence rule: no lease needed, and 75% of market rent offsets the old payment.

**The date to know:** Fannie Mae's rule becomes mandatory for applications dated November 1, 2026 or later. VA's own treatment of a departing residence has not changed.

## 3. The VA condo directory was rebuilt on October 1

The [VA-Approved Condos Oahu directory](/va-approved-condos-oahu) refreshes from VA's condo list. On September 15 it showed 1,769 accepted projects. On October 1 the method changed. VA's county field is unreliable, so a project now counts as Oahu by its ZIP, city, and county together. That added 11 Oahu projects VA had filed under the wrong county and dropped one Maui project. Seven ZIP typos in VA's data are corrected, and duplicate VA IDs are merged into one record. The result was 1,781 projects as of October 1: 1,536 accepted without conditions and 245 with conditions. The full list is free to download as [JSON](/data/va-approved-condos-hawaii.json) or [CSV](/data/va-approved-condos-hawaii.csv).

What this means for buyers is the same as last month: check the directory before you write an offer. If the building is not listed, read [VA condo approval vs. warrantability](/knowledge-base/va-condo-approval-vs-warrantability-hawaii) before you give up on it.

## 4. New this month on RealityCents

- **The VA guide is now six steps.** On September 30 the [complete VA loans in Hawaii guide](/knowledge-base/va-loans-hawaii-military) was rewritten as *How to Buy a House With $0 Down*: COE, Hawaii costs to budget, pre-approval, property screening, escrow, and closing. On October 12 it got a new answer-first opening.
- **A one-page loan comparison for agents.** Since October 2, the [agents page](/agents) has a free PDF comparing Conventional, FHA, VA, and USDA in Hawaii: down payment, funding fees and mortgage insurance, 2026 county limits, condo approval, and seller-concession caps.
- **The October 2026 Oahu Homebuyer's Guide.** The [guide](/guide) was refreshed October 3 with current market data and an updated Hale Kamaʻāina status. HHFDC's first-round $3,000 closing-cost incentive was used up as of June 23, 2026, and HHFDC's program page shows no new announcements since September. Details are in [the Hale Kamaʻāina program guide](/knowledge-base/hale-kamaaina-mortgage-program-hawaii).

## Looking ahead

- **November 1:** Fannie Mae's departing-residence rule becomes mandatory (item 2).
- **Late November:** FHFA usually announces next year's conforming limits around this time. The 2026 limits were announced November 25, 2025. When the 2027 county figures come out, the limits page and the eligibility calculator will be updated the same week, and the December field note will cover them.
- **January:** BAH rates reset, and Fannie Mae's higher condo reserve requirements start in January 2027.

*Previous field notes: [September 2026](/knowledge-base/hawaii-va-field-note-2026-09). Next: [December 2026](/knowledge-base/hawaii-va-field-note-2026-12).*

---
*Jay Miller · NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise: The Hawaii VA Loan Playbook for Military Homebuyers](/zero-down-in-paradise) (ISBN 979-8-9963553-0-3, [Amazon](https://www.amazon.com/dp/B0H7P83W15)). [About Jay](/about) · [NMLS Consumer Access](https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/657301).*

*Equal Housing Opportunity. Educational content only — not a commitment to lend and not an offer of credit; approvals are not guaranteed. A $0-down VA purchase requires VA eligibility, sufficient entitlement, and lender approval. Program rules, fees, and limits change; verify current figures with VA.gov and FHFA.*

*Last Updated: October 16, 2026*`,
  },
  {
    slug: "hawaii-va-field-note-2026-12",
    title: "Hawaii VA Field Note — December 2026: 2027 Loan Limits, 2027 Honolulu BAH, FHA Limits for 2027, and 1,790 VA-Approved Oahu Condo Projects",
    excerpt: "The field note for Hawaii VA and military buyers, covering October 16 to December 10, 2026: FHFA's 2027 county loan limits ($1,283,100 for Honolulu, Kauai, and Hawaii counties), the 2027 Honolulu County BAH rates released December 10, HUD's 2027 FHA limits, and an Oahu VA condo directory now at 1,790 projects.",
    category: "VA Loans",
    readTime: "5 min read",
    date: "2026-12-10",
    lastUpdated: "2026-12-10",
    image: "/images/heroes/hawaii-va-field-note-2026-12.webp",
    featured: false,
    draft: false,
    content: `*By Jay Miller — NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise](/zero-down-in-paradise) · Updated December 10, 2026*

# Hawaii VA Field Note — December 2026

**What changed for Hawaii VA and military buyers since the October field note, in one page: FHFA set the 2027 conforming limit at $1,283,100 for Honolulu, Kauai, and Hawaii counties, the Defense Department released 2027 BAH rates on December 10, HUD kept Honolulu's FHA limit at $828,000 for 2027, and the Oahu VA condo directory now lists 1,790 accepted projects. The new limits and BAH rates take effect January 1, 2027.**

This note covers October 16 through December 10, 2026. There was no November note.

## 1. 2027 loan limits: $1,283,100 for Honolulu, Kauai, and Hawaii counties

FHFA announced the 2027 conforming loan limits on November 24, 2026. For a one-unit home, Honolulu County, Kauai County, and Hawaii County rise from $1,249,125 to $1,283,100 on January 1, 2027. Maui and Kalawao counties stay at $1,299,500.

For a VA buyer this only matters with reduced entitlement. With full entitlement there is still no VA loan limit. With reduced entitlement, the 25% guaranty base in Honolulu County moves from $312,281 to $320,775, and your $0-down ceiling is about four times whatever entitlement you have left. The [Hawaii loan limits page](/knowledge-base/va-loan-limits-hawaii-2026) has every county and unit count, and the [VA Remaining Eligibility Calculator](/va-eligibility-calculator) switches to the 2027 figures on January 1.

## 2. 2027 BAH for Honolulu County, released December 10

The Defense Department released 2027 Basic Allowance for Housing rates on December 10, 2026, effective January 1. Every Oahu installation uses the Honolulu County rate. With dependents, an E-5 moves from $3,663 to $3,705 a month, an E-6 from $3,912 to $4,032, and an O-3 from $4,428 to $4,530. Without dependents, an E-5 moves from $2,856 to $2,991.

BAH counts as qualifying income for a VA loan when it is on your LES and expected to continue. The full table for every pay grade, both years, is in [Does BAH count for a VA loan in Hawaii?](/knowledge-base/does-bah-count-va-loan-hawaii), and the [Military Buying Power Calculator](/military-calculator) uses the 2027 rates from January 1. Confirm your own rate on the DoD BAH calculator.

## 3. FHA limits for 2027: Honolulu unchanged at $828,000

HUD's 2027 FHA limits apply to case numbers assigned on or after January 1, 2027. The one-unit limit for Honolulu County stays at $828,000 and Maui and Kalawao stay at $1,299,500. Kauai County rises from $1,110,900 to $1,121,250 and Hawaii County from $586,500 to $638,250. This is the comparison point for a veteran weighing FHA against VA: the VA has no loan limit with full entitlement, while FHA stops at the county figure. See [VA vs. conventional in Hawaii](/knowledge-base/va-vs-conventional-loan-hawaii) and the [pillar guide](/knowledge-base/va-loans-hawaii-military).

## 4. VA-approved condos on Oahu: 1,790 projects as of December 8

The [VA-Approved Condos Oahu directory](/va-approved-condos-oahu) was refreshed from the VA's list on December 8, 2026. It shows 1,790 VA-accepted projects: 1,545 accepted without conditions and 245 with conditions, up from 1,781 on October 1. The directory was not refreshed between October 15 and December 8, so if you checked a building in November, check it again.

One date for condo buyers using conventional financing in the same buildings: Fannie Mae's higher reserve requirement, 15% of the association's budgeted assessment income, starts January 4, 2027. VA approval is separate and is not changed by that rule. [VA condo approval vs. warrantability](/knowledge-base/va-condo-approval-vs-warrantability-hawaii) explains the difference.

## 5. New and updated on RealityCents

- [Leasehold vs. fee simple](/knowledge-base/leasehold-vs-fee-simple-hawaii) was rewritten on December 10 with a direct answer: leasehold condos look like a bargain, are almost impossible with a VA loan, and are best skipped in favor of fee simple.
- Fannie Mae's departing-residence rule became mandatory for conventional applications dated November 1, 2026 or later. Both ways to keep your current home and buy the next one are in [Keep Your Current Home, Buy the Next One](/knowledge-base/va-second-tier-entitlement-hawaii).
- Twenty-five Knowledge Base articles gained a short FAQ, and twenty older ones now open with a direct answer and key facts.

## Looking ahead

- **January 1, 2027:** the 2027 loan limits and BAH rates take effect. The calculators on this site switch on that date.
- **January 4, 2027:** Fannie Mae's 15% condo reserve requirement begins.
- **Military pay:** the 2027 basic pay tables and BAS had not been published as of December 10. The Military Buying Power Calculator will be updated when they are.

*Previous field notes: [October 2026](/knowledge-base/hawaii-va-field-note-2026-10). Next: January 2027.*

---
*Jay Miller · NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise: The Hawaii VA Loan Playbook for Military Homebuyers](/zero-down-in-paradise) (ISBN 979-8-9963553-0-3, [Amazon](https://www.amazon.com/dp/B0H7P83W15)). [About Jay](/about) · [NMLS Consumer Access](https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/657301).*

*Equal Housing Opportunity. Educational content only — not a commitment to lend and not an offer of credit; approvals are not guaranteed. A $0-down VA purchase requires VA eligibility, sufficient entitlement, and lender approval. Program rules, fees, and limits change; verify current figures with VA.gov, FHFA, HUD, and the Defense Department.*

*Last Updated: December 10, 2026*`,
  },
  {
    slug: "hale-kamaaina-mortgage-program-hawaii",
    title: "The Hale Kamaʻāina Mortgage Program: How Hawaii First-Time Buyers Can Get a Below-Market Rate",
    excerpt: "HHFDC's Hale Kamaʻāina Mortgage Program uses tax-exempt bonds to offer eligible Hawaii first-time buyers a below-market 30-year fixed rate and optional down payment assistance. Here's who qualifies, the income and price limits, and how to apply.",
    category: "First-Time Buyers",
    readTime: "10 min read",
    date: "2026-05-10",
    lastUpdated: "2026-09-01",
    image: "/images/heroes/hale-kamaaina-mortgage-program-hawaii.webp",
    featured: true,
    draft: false,
    content: `On May 7, 2026, three Hawaii families closed on their homes at 4.65% on a 30-year fixed mortgage — the launch-era program rate. (Rates reset with each bond issuance; as of August 27, 2026, HHFDC posts 5.62% for government loans and 5.87% for conventional.) Not a teaser rate. Not a 2/1 buydown that expires in Year 3. Not a variable-rate product. A genuine 30-year fixed rate that is 1.28 percentage points below the current market rate for FHA and VA loans — and 1.45 points below market for conventional.

The program making this possible is the **Hale Kamaʻāina Mortgage Program**, launched by the Hawaii Housing Finance and Development Corporation (HHFDC) in December 2025. It is the revival of a program that was dormant for 12 years — the former Hula Mae Single Family Mortgage Program — now reborn with modern underwriting standards and a $30 million bond allocation.

If you are a first-time buyer in Hawaii and you are not actively pursuing this program right now, you are leaving money on the table. Here is everything you need to know.

## What Is the Hale Kamaʻāina Mortgage Program?

Hale Kamaʻāina (which translates roughly to "local resident's home") is a **tax-exempt mortgage revenue bond program** administered by HHFDC. The state issues tax-exempt bonds, which carry lower interest rates than taxable bonds, and passes those savings directly to eligible first-time homebuyers in the form of below-market mortgage rates.

This structure is not new — similar programs exist in most states — but Hawaii's program had been inactive since approximately 2013. The December 2025 relaunch represents the first time in over a decade that Hawaii residents have had access to this type of subsidized rate.

The program offers a 30-year fixed-rate mortgage at rates set by HHFDC based on current bond market conditions, optional down payment assistance (DPA) of up to 4% of the purchase price, eligibility for FHA, VA, USDA-RD, and conventional (Fannie Mae HFA Preferred / Freddie Mac HFA Advantage) loan products, and a $3,000 closing cost incentive for the first 35 homebuyers who close (available as of February 2026).

## The Rates: What a Below-Market Rate Means at Hawaii Price Points

As of **August 27, 2026**, HHFDC posts these Hale Kamaʻāina rates. They are set by HHFDC from bond-market conditions and reset over time — always confirm the current posting on [HHFDC's program page](https://dbedt.hawaii.gov/hhfdc/hk-mortgage-program/) before making decisions:

| Loan Type | Hale Kamaʻāina Rate (as of 8/27/2026) |
|-----------|----------------------------------------|
| FHA / VA / USDA (government loans) | 5.62% |
| Conventional | 5.87% |
| Optional down payment assistance | adds a 0.25% rate premium |

At launch in spring 2026 the posted rates were 4.65% (government) and 4.95% (conventional); the posting has risen with bond markets since. What has held is the structure: the program has consistently priced well below the prevailing market average for comparable 30-year fixed loans. The examples below use the current posted rates against an **illustrative market rate one point higher** — market rates change daily, so treat the comparison as a structure, not a quote.

To understand what this means in practice, consider a buyer purchasing a $650,000 condo in Honolulu with FHA financing (3.5% down, $627,250 loan amount):

| Scenario | Rate | Principal & Interest | Monthly Difference |
|----------|------|---------------------|-------------------|
| Hale Kamaʻāina FHA | 5.62% | $3,609/mo | — |
| Illustrative market FHA | 6.62% | $4,014/mo | +$405/mo |

That is **$405 per month** — $4,860 per year — in savings on a single $650,000 purchase for every point of rate advantage. Over the first five years, that single point is worth roughly $24,000.

For a VA buyer purchasing at $850,000 with no down payment:

| Scenario | Rate | Principal & Interest | Monthly Difference |
|----------|------|---------------------|-------------------|
| Hale Kamaʻāina VA | 5.62% | $4,890/mo | — |
| Illustrative market VA | 6.62% | $5,440/mo | +$550/mo |

The monthly savings of $550 on an $850,000 VA purchase translates to **$6,600 per year** — and critically, it can be the difference between qualifying and not qualifying. At a 43% debt-to-income ratio, every dollar of monthly payment saved lowers the gross income needed to qualify by about $28 — so a $550/month rate advantage lowers the required income by roughly $15,000.

For a conventional buyer at the program's Oʻahu non-targeted maximum — $809,458 with 5% down ($768,985 loan):

| Scenario | Rate | Principal & Interest | Monthly Difference |
|----------|------|---------------------|-------------------|
| Hale Kamaʻāina Conventional | 5.87% | $4,546/mo | — |
| Illustrative market conventional | 6.87% | $5,049/mo | +$503/mo |

## The First Three Closings: Ashley Maeshiro's Story

On May 7, 2026, HHFDC celebrated the program's first three closings at an event in Kakaʻako. Among the homebuyers was **Ashley Maeshiro**, a public school teacher who purchased a one-bedroom condominium in Makiki.

> "As a public school teacher, Hawaiʻi is where I've chosen to build my life and give back, so being able to put down roots here as a homeowner means everything to me. I'm incredibly grateful to HHFDC and to my loan officer, Brian Ako at American Savings Bank, for taking such great care of me and helping me make my first home a reality."

Maeshiro's story is exactly the profile this program was designed for: a local resident with stable income who earns too much for affordable housing programs but faces genuine affordability challenges at market rates. The other two closings were Mhel and Maureen Nacapuy, who purchased a three-bedroom townhome in Mililani, and a buyer who purchased a two-bedroom condominium in downtown Honolulu.

All three loans were originated through **American Savings Bank**, the first participating lender to close loans under the program. Governor Josh Green attended the ceremony, stating: "This milestone is a true reflection of the state's commitment to help Hawaiʻi families with homeownership."

## Who Qualifies: Eligibility Requirements

To qualify for the Hale Kamaʻāina Mortgage Program, a borrower must meet all of the following criteria according to the official HHFDC eligibility document (updated January 15, 2026):

1. U.S. citizen or resident alien
2. Bona fide resident of Hawaii
3. At least 18 years of age
4. **First-time homebuyer**: Has not owned or occupied a principal residence in the past three years. (Veterans and buyers in targeted census tracts may be exempt from this requirement.)
5. Household income within program limits (see tables below)
6. Purchase price within program limits (see tables below)
7. Maximum DTI of 45%
8. Completion of a HUD-approved homebuyer education course
9. Must occupy the home as primary residence within 60 days of closing — and keep it as your primary residence for as long as you own it during the first 9 years (see the 9-year rule below)

For the down payment assistance component only, two additional requirements apply: the borrower cannot own any other residential property in Hawaii, and cannot have previously received DPA from HHFDC programs.

### First-Time Buyer Exceptions

The three-year lookback rule has important exceptions. Buying in a federally designated targeted census tract waives the three-year requirement, though you still cannot currently own and occupy another primary residence. Military veterans who do not currently own and occupy a primary residence qualify regardless of prior ownership history. Owning rental or investment property that was never your primary residence does not disqualify you.

### Eligible Property Types

Single-family homes, condominiums, townhomes, and planned unit developments (PUDs) all qualify. The home must be in livable condition with at least 30 years of remaining useful life. Leasehold properties may qualify if the lease has at least 35 years remaining and lease rent is fixed for at least 10 years.

## Income Limits by County

Household income limits are updated annually by HHFDC. The following limits are effective as of January 2026. Income is calculated based on all household members 18 or older who will live in the home — not just the borrowers on the loan.

| County | Non-Targeted: 1–2 Person HH | Non-Targeted: 3+ Person HH | Targeted: 1–2 Person HH | Targeted: 3+ Person HH |
|--------|----------------------------|---------------------------|------------------------|------------------------|
| Hawaii (Big Island) | $123,000 | $141,450 | $147,600 | $172,200 |
| Honolulu (Oʻahu) | $152,000 | $174,800 | $182,400 | $212,800 |
| Kalawao | $133,080 | $155,260 | $147,600 | $172,200 |
| Kauai | $159,480 | $186,060 | $159,480 | $186,060 |
| Maui | $161,520 | $188,440 | $161,520 | $188,440 |

A co-signer who will not occupy the property is excluded from the income calculation, which can be useful for buyers who need a non-occupant co-borrower to strengthen their credit profile.

## Purchase Price Limits by County

Purchase price limits are also updated annually. As of January 2026:

| County | Non-Targeted Areas | Targeted Areas |
|--------|-------------------|----------------|
| Hawaii (Big Island) | $593,364 | $725,222 |
| Honolulu (Oʻahu) | $809,458 | $989,337 |
| Kalawao / Maui | $1,141,360 | $1,394,995 |
| Kauai | $1,153,299 | $1,409,587 |

For most Oʻahu buyers, the $809,458 non-targeted limit covers a wide range of condominiums and townhomes. Buyers in targeted census tracts — which include portions of Downtown Honolulu, Chinatown, Kalihi, and other historically underserved neighborhoods — can purchase up to $989,337.

Note that the Maui and Kauai limits are substantially higher than Honolulu's, reflecting the extreme price appreciation those markets have experienced. A first-time buyer on Maui can use this program on purchases up to $1.14 million in non-targeted areas.

## The Down Payment Assistance Component

The optional DPA loan provides up to 4% of the purchase price (or appraised value, whichever is lower) as a second mortgage with the following terms: 1% simple interest (not compound), no monthly payments required, and repayment triggered by sale, refinance, transfer of ownership, or maturity of the first mortgage.

After 10 years of compliance — maintaining primary residence and following program rules — the accrued interest may be forgiven. However, **the principal is never forgiven** and must always be repaid upon sale or refinance.

For a $650,000 purchase, the maximum DPA is $26,000. At 1% simple interest over 10 years, the total accrued interest would be approximately $2,600 — potentially forgiven if you remain in compliance. The principal $26,000 is always due upon sale.

This DPA structure is most valuable for buyers who are income-qualified but cash-constrained. If you are a VA buyer with no down payment requirement, you may not need the DPA component at all — but you can still access the below-market rate.

## How It Stacks With Other Programs

The Hale Kamaʻāina rate can be combined with other Hawaii homebuyer assistance programs.

**Mortgage Credit Certificate (MCC)**: The MCC provides a federal tax credit equal to 20% of the annual mortgage interest paid, reducing your federal income tax liability dollar-for-dollar. An MCC can be layered on top of the Hale Kamaʻāina rate, providing both a lower rate and an annual tax credit. Consult with a tax advisor to confirm eligibility.

**Seller concessions**: Nothing prevents a Hale Kamaʻāina borrower from also negotiating seller concessions to cover closing costs or additional discount points. For FHA borrowers, sellers can contribute up to 6% of the purchase price. For VA borrowers, up to 4%. For conventional, up to 3–6% depending on down payment. See our guide on [how to use seller concessions to buy down your rate in Hawaii](/knowledge-base/seller-concessions-rate-buydown-hawaii) for the full framework.

**$3,000 Closing Cost Incentive**: As of February 2026, HHFDC approved an additional incentive of up to $3,000 for the first 35 homebuyers who close under the program. As of the May 7 ceremony, only three buyers had closed — meaning 32 of the 35 incentive slots remain available.

## The 9-Year Rule: Owner-Occupancy and the Recapture Tax

The program carries a 9-year owner-occupancy requirement, and it is worth being precise about what that does and does not mean.

**What it means:** for the first 9 years, the home must remain your primary residence for as long as you own it. You cannot move out and convert the property to a rental while keeping the Hale Kamaʻāina loan — this is a subsidized owner-occupant program, not a path to an investment property.

**What it does not mean:** you are not locked in for 9 years. You can sell the home at any time, including within the first 9 years, if your plans change.

The one consequence of selling early is a *potential* federal recapture tax, because the program is funded through federal mortgage revenue bonds. You may owe this tax only if **all three** of the following conditions are met simultaneously: you sell the home within 9 years of purchase, your income at the time of sale exceeds the federal recapture income limit, and you realize a gain on the sale.

If any one of these three conditions is not met, there is no recapture tax — and in practice, most buyers who sell early will not meet all three at once. HHFDC provides a recapture tax notice at closing that explains the calculation. For most buyers who plan to stay in their home for more than 9 years — or whose income does not increase dramatically — the recapture tax is not a practical concern at all.

## How to Apply: Step by Step

**Step 1: Confirm eligibility.** Review the income and purchase price limits for your county. If you are not sure whether a property is in a targeted area, check the HHFDC targeted area census tract list at [dbedt.hawaii.gov/hhfdc/hk-mortgage-program/](https://dbedt.hawaii.gov/hhfdc/hk-mortgage-program/).

**Step 2: Complete a HUD-approved homebuyer education course.** This is required before closing. Courses are available online through providers like eHome America and Framework. Allow 6–8 hours to complete the course.

**Step 3: Find a participating lender.** Only lenders enrolled with HHFDC can originate Hale Kamaʻāina loans. **CMG Home Loans is now an approved participating lender** (as of September 2026), which means you can pursue this program directly through this office — alongside American Savings Bank, which closed the program's first three loans, and the other enrolled lenders on the HHFDC website.

**Step 4: Get pre-approved.** The lender will review your income, credit, and assets against both the standard loan guidelines (FHA, VA, conventional) and the Hale Kamaʻāina program requirements. Pre-approval under this program works the same as any other mortgage pre-approval.

**Step 5: Find a property within the purchase price limits.** Work with your real estate agent to identify properties that fall within the program's county-specific purchase price limits.

**Step 6: Close your loan.** The lender coordinates with HHFDC and The Money Source (TMS), the master servicer, to fund the loan at the program rate.

## Act Now: Bond Funds Are Finite

This is the most important thing to understand about the Hale Kamaʻāina program: **the $30 million bond allocation is finite**. When the bonds are fully committed, the program closes until HHFDC issues a new bond series. There is no guarantee of when — or whether — the next series will be issued at comparable rates.

The program launched in December 2025. As of May 7, 2026 — five months later — only three loans have closed. That suggests the pipeline is still early and funds remain available. But the pace of closings will accelerate as more buyers and agents become aware of the program, and as more lenders complete their onboarding and training.

For context on how much income you need to qualify at these price points, see our analysis of [what income you actually need to buy a home in Hawaii in 2026](/knowledge-base/income-needed-buy-home-hawaii-2026). For buyers using FHA financing, our [FHA loans Hawaii guide](/knowledge-base/fha-loans-hawaii-explained) covers the full underwriting requirements. For military buyers, the [VA loans Hawaii guide](/knowledge-base/va-loans-hawaii-military) explains how to combine VA benefits with the Hale Kamaʻāina rate. For buyers considering down payment assistance alongside seller concessions, see our [down payment assistance Hawaii guide](/knowledge-base/down-payment-assistance-hawaii).

The Hale Kamaʻāina program is offered through participating lenders enrolled with HHFDC — and **CMG Home Loans is now one of them**. For the full list of approved lenders and to confirm fund availability, visit [dbedt.hawaii.gov/hhfdc/hk-mortgage-program/](https://dbedt.hawaii.gov/hhfdc/hk-mortgage-program/).

Whether Hale Kamaʻāina is the right fit or another structure wins at your price point — VA, FHA, conventional, jumbo, or refinance — [get pre-approved with Jay Miller](https://my.cmghomeloans.com/homehub/signup/jaym@cmghomeloans.com?from_mobile_share=true) (NMLS #657301, CMG Home Loans) for a no-obligation comparison that now includes the Hale Kamaʻāina rate itself.

---
*Sources: Hawaii Housing Finance and Development Corporation (HHFDC), Maui Now (May 10, 2026), eHousingPlus HHFDC Income and Purchase Price Limits (January 30, 2026), HHFDC Eligibility Requirements (January 15, 2026), Team Wong Hawaii (November 2025), NCSHA (February 2026)*

*Last Updated: September 2026*`,
  },
  {
    slug: "fannie-mae-condo-guidelines-2026-hawaii",
    title: "Fannie Mae's New Condo Lending Rules Are Changing in 2026 — What Hawaii Buyers Need to Know Before They Make an Offer",
    excerpt: "Since August 3, 2026, every conventional condo purchase in an established project needs a full project review. From January 4, 2027, associations must reserve 15% of their budget, up from 10%. Here is what changed, what it means for Hawaii buyers, and how to get ahead of it.",
    category: "Hawaii Specific",
    readTime: "10 min",
    date: "2026-05-17",
    lastUpdated: "December 2026",
    featured: true,
    image: "/images/heroes/fannie-mae-condo-guidelines-2026-hawaii.webp",
    content: `Most buyers shopping for a condo in Hawaii have no idea that the financing rules changed underneath them in 2026, and that the last piece arrives January 4, 2027. Many agents don't either. Once the changes are fully in effect, some buildings that were financeable a year ago will no longer qualify for a conventional mortgage.

This is not a distant policy abstraction. Fannie Mae issued Lender Letter LL-2026-03 on March 18, 2026, announcing sweeping changes to how lenders evaluate condominium projects. Freddie Mac issued identical guidance the same day in Bulletin 2026-C. The changes phase in across several dates: some took effect immediately, the insurance deductible rules became mandatory July 1, 2026, the review changes took effect August 3, 2026, and the final piece, the higher reserve minimum, arrives January 4, 2027.

Here is what is actually changing, why it matters disproportionately in Hawaii, and what you should do about it before you make an offer on a condo.

## The Iceberg: What Most People Are Missing

The headline version of these changes sounds manageable: "Fannie Mae eliminates limited reviews and raises reserve requirements." But underneath that headline is a structural shift that will separate Hawaii's condo market into two tiers — buildings that can be financed conventionally, and buildings that cannot.

Hawaii has one of the highest concentrations of condominium housing in the United States. On Oahu alone, condos represent roughly 40% of all residential sales. Many of these buildings are older — constructed during the 1960s through 1980s building boom — with aging infrastructure, deferred maintenance, and HOA budgets that were designed for a different era of costs.

The combination of eliminated limited reviews and higher reserve requirements means that every one of these buildings will now face full financial scrutiny from lenders. Buildings that have been coasting on minimal documentation and thin reserves will be exposed. And when a building loses its ability to be financed conventionally, property values in that building decline — often sharply — because buyers are limited to cash purchases or non-conforming loans with higher rates and larger down payments.

This is not theoretical. It already happened during the condo insurance crisis, when buildings that lost adequate coverage were effectively blacklisted by Fannie Mae. Values in those buildings dropped while neighboring buildings with proper coverage held steady. The same dynamic is playing out again — this time driven by reserve funding rather than insurance.

## Change #1: No More Limited Reviews (Effective August 3, 2026)

Until August 2026, many condo purchases could proceed with a "limited review" — a streamlined process where the lender verified basic eligibility without digging deeply into the association's finances, reserves, or governance. This was the path of least resistance for most established condo buildings, and it kept transactions moving quickly.

As of August 3, 2026, the limited review process is retired entirely. Every conventional condo purchase in an established project must now go through either a Full Review or qualify for a Waiver of Project Review.

### What a Full Review Requires

A Full Review means the lender must evaluate the association's current budget and financial statements, reserve fund adequacy (10% minimum now, 15% starting January 2027), insurance coverage (100% replacement cost, $50,000 max deductible per unit), litigation status, delinquency rates (no more than 15% of units 60+ days past due), single-entity ownership concentration, and whether the project has any critical repairs or safety issues outstanding.

The association must provide documentation for all of these items. If the documentation is incomplete, the lender cannot approve the loan. If any item fails — reserves too low, insurance inadequate, too many delinquent owners — the building is non-warrantable and conventional financing is unavailable.

### The Waiver Exception

Fannie Mae expanded the Waiver of Project Review to cover projects with 10 or fewer units (up from 4 previously). If a building has 10 or fewer units, is not part of a master association, has no "Unavailable" status in Fannie Mae's Condo Project Manager system, meets all insurance requirements, and has no critical repairs or evacuation orders, it can bypass the full review.

For the vast majority of Hawaii's condo buildings — which typically have far more than 10 units — the waiver does not apply. Full Review is the only path.

### Why This Matters in Hawaii

In Hawaii, a full set of condo documents is already ordered on every purchase transaction where a lender is involved — it is a standard part of the escrow process. Hawaii lenders are accustomed to working with association financials, reserve studies, and insurance certificates, and most associations are well-organized and responsive.

What the elimination of limited reviews does change is timing. Getting condo documents ordered and reviewed early in the transaction becomes even more important. A standard 45-day escrow remains workable, but buyers and agents should plan accordingly — closing in 30 days will be a challenge under the new full review requirements. The practical takeaway is to get pre-approved, identify your target building early, and ask your lender to initiate the project review as soon as you are under contract.

## Change #2: Reserve Requirement Increases to 15% (Effective January 4, 2027)

Through January 3, 2027, Fannie Mae requires that a condo association allocate at least 10% of its annual budgeted assessment income to replacement reserves. For loan applications on or after January 4, 2027, that minimum is 15%.

This sounds like a modest 5-percentage-point increase. In practice, it will disqualify a significant number of Hawaii condo buildings from conventional financing overnight.

### The Math That Matters

Consider a typical 100-unit Honolulu condo building where each owner pays $600/month in HOA dues. The association's annual budgeted assessment income is $720,000. Under the current 10% rule, the association must allocate at least $72,000/year to reserves. Under the new 15% rule, that minimum jumps to $108,000/year — an additional $36,000 that must come from somewhere.

If the association's current budget allocates exactly 10% to reserves (which is common — many boards set reserves at the minimum to keep dues low), it must either increase dues by approximately $30/unit/month to fund the additional reserves, or demonstrate through a reserve study that the "highest recommended reserve allocation" is being met.

### The Reserve Study Escape Valve

A building that does not meet the 15% threshold can still qualify for conventional financing if it has a current reserve study and is funding at the highest recommended level in that study. However, Fannie Mae has eliminated the "baseline funding" method — also known in Hawaii as the "cash flow analysis" method — which allowed reserve balances to approach zero as long as they never went negative.

This is critical for Hawaii. Under Hawaii Revised Statutes §514B-148(a)(8), condo associations are allowed to calculate reserves using either "percent funded" or "cash flow plan" methods. Many Hawaii associations have relied on cash flow plans because they allow lower current contributions. Under the new Fannie Mae rules, a cash flow plan alone no longer satisfies the reserve study requirement unless the association is also meeting the 15% budget allocation.

As Hawaii condo attorney Richard Ekimoto of Ekimoto & Morris noted in his March 2026 analysis, "cash flow analysis will not be allowed by Fannie Mae and Freddie Mac unless the association is funding reserves at the 10% or 15% requirement." This means associations that have been using cash flow plans to justify lower reserve contributions — while technically compliant with Hawaii state law — will find their buildings ineligible for conventional financing.

### Which Buildings Are at Risk

The buildings most likely to lose warrantable status include older buildings (pre-1990) with large deferred maintenance backlogs that have kept reserves low to avoid raising dues, buildings that rely exclusively on cash flow analysis for their reserve study, buildings where the board has historically resisted assessment increases, and buildings already struggling with insurance costs that have diverted reserve funds to cover premium increases.

If you are considering a condo purchase in Hawaii, you need to know which category your target building falls into before you make an offer.

## How VA and FHA Are Different

If you are a military buyer using a VA loan or a buyer using FHA financing, you are already operating under stricter project review requirements — and have been for years.

**VA loans** require the building to be on the VA's approved condo list. The VA conducts its own project review that evaluates many of the same factors Fannie Mae is now requiring. If a building is VA-approved, it has already passed a full review. The new Fannie Mae changes do not affect VA-approved buildings — they were already meeting a higher standard.

**FHA loans** similarly require the building to be on the FHA-approved condo list (or qualify for FHA's Single-Unit Approval process). FHA has required full project reviews for years, including reserve adequacy, insurance coverage, and owner-occupancy ratios.

The practical implication: if you are buying with VA or FHA financing, the August 2026 limited review elimination does not change your process — your lender was already conducting a full review. For existing VA-approved condos, the January 2027 reserve increase to 15% does not affect their VA approval status — VA maintains its own separate approval process and those buildings retain their eligibility. For conventional financing in those same buildings, however, the 15% reserve threshold still applies and lenders will verify compliance.

For a complete guide to VA loan condo requirements in Hawaii, see our [VA Loans in Hawaii guide](/knowledge-base/va-loans-hawaii-military) and the individual installation pages for [Schofield Barracks](/va-loan-schofield-barracks), [Pearl Harbor-Hickam](/va-loan-pearl-harbor-hickam), [MCBH Kaneohe Bay](/va-loan-kaneohe-mcbh), [Fort Shafter](/va-loan-fort-shafter), and [Tripler Army Medical Center](/va-loan-tripler).

## Timeline: What Happens When

**Already in effect (March 18, 2026):**
- Waiver of Project Review expanded to 10 or fewer units
- Investor concentration limit (50%) retired for established projects
- Lenders may voluntarily implement all changes early

**Also effective March 18, 2026 (insurance):**
- Roofs may be insured on an actual-cash-value basis; the rest of the building still needs 100% replacement cost coverage
- Inflation guard requirement retired

**July 1, 2026 (insurance, in effect):**
- $50,000 per-unit maximum deductible for master property insurance
- The borrower must carry an HO-6 policy when the master policy does not cover unit interiors or has a per-unit deductible

**August 3, 2026 (in effect):**
- Limited Review process fully retired — all loans must use Full Review or Waiver
- Enhanced reserve study requirements in effect (no more baseline/cash flow method)
- Lenders must verify highest recommended reserve allocation in any reserve study used

**January 4, 2027:**
- Minimum reserve allocation increases from 10% to 15% of annual budgeted income
- Buildings not meeting 15% must demonstrate compliance via reserve study at highest recommended level

## What Buyers Should Do Right Now

**1. Ask about reserves before you make an offer.** Request the association's current budget and ask specifically what percentage of assessment income goes to reserves. If it is below 15%, ask whether the board has a plan to increase it before January 2027. If the answer is vague or noncommittal, that is a red flag.

**2. Request the reserve study.** Every Hawaii condo association is required by law to have one. Look at the funding method — if it relies solely on cash flow analysis, the building may lose warrantable status. Look at the recommended funding level — is the association actually meeting it?

**3. Check the Fannie Mae Condo Project Manager.** Your lender can look up any building in Fannie Mae's system to see its current status. If the building shows as "Unavailable" or has known issues, you will know before you are under contract.

**4. Ask about delinquencies.** Fannie Mae's full review requires that no more than 15% of units be 60+ days delinquent on HOA dues. High delinquency rates are uncommon in Hawaii, but it is worth confirming — especially in buildings that have seen recent special assessments or significant dues increases.

**5. Verify insurance coverage.** The building needs 100% replacement cost coverage with a deductible no higher than $50,000 per unit. Given Hawaii's ongoing [condo insurance challenges](/knowledge-base/hawaii-condo-insurance-crisis), this is not a given. Ask for the current Certificate of Insurance.

**6. Build in extra time.** If you are buying a condo with conventional financing, plan for a longer closing timeline than buyers had before August 3, 2026. The full review process requires more documentation and more back-and-forth between your lender and the association's management company.

**7. Work with a lender who knows Hawaii condos.** Not all lenders have equal experience navigating full project reviews in Hawaii's unique market. A lender who has relationships with local management companies and understands Hawaii-specific issues (cash flow plans, leasehold, insurance challenges) can be the difference between a smooth closing and a failed transaction.

## What Current Condo Owners Should Do

If you already own a condo in Hawaii, these changes affect your property value whether you plan to sell or not. A building that loses warrantable status becomes harder to sell, which depresses values for everyone.

**Attend your next board meeting.** Ask the board directly: "Does our current budget allocate at least 15% to reserves? If not, what is the plan to get there before January 2027?" If the board does not have a clear answer, push for one.

**Advocate for a current reserve study.** If your building's reserve study is more than 2-3 years old, it may not reflect current costs. A fresh study gives the board — and future buyers' lenders — confidence that the building is properly funded.

**Support necessary assessment increases.** Nobody likes paying higher dues. But the alternative — losing conventional financing eligibility — is far more expensive. A building that becomes non-warrantable can see property values decline by 10-20% or more, which dwarfs any reasonable assessment increase.

**Review your [HOA's financial health](/knowledge-base/hoa-considerations-hawaii-condos) holistically.** Reserves are just one factor. Insurance adequacy, delinquency rates, pending litigation, and deferred maintenance all feed into whether your building will pass a full review.

## The Bigger Picture

Fannie Mae and Freddie Mac back approximately 70-75% of all residential mortgages in the United States. When they change the rules, the market follows — even lenders who do not sell loans to Fannie or Freddie often use their guidelines as a baseline for their own underwriting.

These changes are a direct response to the Surfside, Florida condo collapse of June 2021, which killed 98 people and exposed how many condo buildings across the country had been deferring critical maintenance while keeping reserves artificially low. The subsequent investigations revealed that underfunded reserves and deferred maintenance were not isolated problems — they were systemic.

Fannie Mae's message is clear: if a condo association is not properly reserving for the future, we will not finance purchases in that building. The era of minimal oversight for condo financing is over.

For Hawaii — where condos are not a niche product but a primary housing type, where buildings are aging, where insurance costs have already stressed association budgets, and where many boards have relied on cash flow plans to keep dues artificially low — the impact will be outsized compared to the mainland.

The buyers who will navigate this successfully are the ones who do their homework now, before the January 4, 2027 reserve change arrives. The ones who will get caught are the ones who assume that because a building was financeable last year, it will be financeable next year.

Do not be in the second group.

## Next Steps

If you are actively shopping for a condo in Hawaii and want to verify that your target building will remain eligible for conventional financing under the new rules, [contact Jay Miller at CMG Home Loans](/contact) — NMLS #657301. I can pull the building's current status in Fannie Mae's system, review the association's financials with you, and identify any red flags before you are under contract.

For more on Hawaii's condo market challenges, read our coverage of [the condo insurance crisis](/knowledge-base/hawaii-condo-insurance-crisis) and [what to look for in an HOA before buying](/knowledge-base/hoa-considerations-hawaii-condos). If you are a military buyer, our [VA loans guide](/knowledge-base/va-loans-hawaii-military) explains how VA condo approval works and why VA-approved buildings are already ahead of these changes. And to understand how your personal unit-owners insurance fits into the picture, see our [HO-6 insurance guide for Hawaii condos](/knowledge-base/ho6-insurance-hawaii-condos).

## Frequently Asked Questions

**How much does a Hawaii condo association need in reserves for a conventional loan?**
At least 15% of its annual budgeted assessment income must go to replacement reserves starting January 4, 2027, up from 10% before that date. A building below the threshold can still qualify if it has a current reserve study and funds at the highest recommended level in that study. A cash flow plan alone no longer satisfies the reserve study requirement.

**Do the Fannie Mae condo rule changes affect VA or FHA loans in Hawaii?**
No, not directly. VA loans require the building to be on the VA's approved condo list, and FHA loans require the building to be on the FHA-approved list or to qualify for Single-Unit Approval, so those loans already involved a full project review. Existing VA-approved condos keep their VA approval. Conventional loans in those same buildings still have to meet the 15% reserve threshold.

**How long does it take to close on a Hawaii condo with a full project review?**
A standard 45-day escrow remains workable, but closing in 30 days will be a challenge. In Hawaii, a full set of condo documents is already ordered on every purchase that involves a lender, so the main change is timing. Get pre-approved, identify your target building early, and ask your lender to start the project review as soon as you are under contract.

**What should I check before making an offer on a condo in Hawaii?**
Check the association's reserves first. Ask what percentage of assessment income goes to reserves and request the reserve study to see the funding method. Then ask about delinquencies, since no more than 15% of units can be 60 or more days past due, and confirm the master insurance policy has 100% replacement cost coverage with a deductible no higher than $50,000 per unit.

---
*Sources: Fannie Mae Lender Letter LL-2026-03 (March 18, 2026), Freddie Mac Bulletin 2026-C (March 18, 2026), Ekimoto & Morris — Hawaii Condo Law (March 2026), Hirzel Law — Michigan Community Association Law Blog (May 2026), RealManage (2026), Hawaii Revised Statutes §514B-148*

*Last Updated: December 2026*`,
  },
  {
    slug: "down-payment-myth-hawaii-pmi-vs-appreciation",
    title: "The 20% Down Payment Myth: Why Saving to Avoid PMI Is Costing Hawaii Buyers Tens of Thousands",
    excerpt: "Waiting to save a 20% down payment in Hawaii can cost more than it saves. See the real math: how much home appreciation you lose vs. what PMI actually costs — and when buying sooner with 3% to 5% down can make sense.",
    category: "First-Time Buyers",
    readTime: "6 min",
    date: "2026-06-07",
    image: "/images/heroes/down-payment-myth-hawaii-pmi-vs-appreciation.webp",
    content: `# The 20% Down Payment Myth: Why Saving to Avoid PMI Is Costing Hawaii Buyers Tens of Thousands

*By Jay Miller | June 2026*

**You do not need 20% down to buy a home in Hawaii — PMI on a 5%-down conventional loan costs roughly $200–$350/month, while waiting to save 20% means losing $30,000–$50,000+ in appreciation annually on an $850K home.** There is a piece of conventional financial wisdom that has been passed down for generations: *save a 20% down payment before buying a house so you can avoid paying Private Mortgage Insurance (PMI).*

If you live in Ohio or Indiana, that might be reasonable advice. If you live in Hawaii, following it is one of the most expensive financial mistakes you can make.

In a market where the median single-family home on Oahu sells for over $1.1 million, the 20% target is moving faster than you can save. While you are sitting on the sidelines diligently stacking cash, the market is appreciating. The equity you are losing by waiting far exceeds the cost of the PMI you are trying to avoid.

If you qualify for a home today with 3%, 5%, or 0% down, waiting to save more can cost more than it saves. Here is an example.

---

## The Moving Target: Why 20% Down in Hawaii Is a Trap

Let's run the numbers on an $850,000 Ewa Beach single-family home — a realistic entry-level price for a three-bedroom in one of Oahu's most active military communities.

To put 20% down, you need **$170,000** in cash. To put 5% down (Conventional), you need **$42,500**. Say you have the $42,500 today, but you decide to wait and save the remaining $127,500 to avoid PMI. If you are an aggressive saver putting away $2,000 every single month, it will take you **over five years** to close that gap.

The housing market does not stand still for five years. This example uses **3.5% annual appreciation** (an assumption, not a forecast; Oahu prices have also fallen in some years), here is what happens to that $850,000 home while you save:

| Year | Home Value | 20% Down Payment Required | Your Savings Progress |
|---|---|---|---|
| Today | $850,000 | $170,000 | $42,500 |
| Year 1 | $879,750 | $175,950 | $66,500 |
| Year 2 | $910,541 | $182,108 | $90,500 |
| Year 3 | $942,410 | $188,482 | $114,500 |
| Year 4 | $975,394 | $195,078 | $138,500 |
| Year 5 | $1,009,533 | $201,906 | $162,500 |

By the time you save the original $170,000, the home now costs over **$1 million**, and the 20% target has moved to over $201,000. You are perpetually chasing a finish line that keeps moving away from you.

---

## PMI vs. Lost Appreciation: The Real Comparison

Here is the comparison most financial advisors skip.

On an $850,000 home with 5% down, your loan amount is $807,500. Depending on your credit score, PMI typically runs **$200 to $300 per month**. Over five years at $250/month, you will pay **$15,000** in PMI.

Over those same five years, the home gained **$159,533** in equity from appreciation alone — before you made a single extra principal payment.

| | Buy Today (5% Down) | Wait 5 Years (20% Down) |
|---|---|---|
| Purchase Price | $850,000 | $1,009,533 |
| Down Payment | $42,500 | $201,906 |
| PMI Paid (5 years) | $15,000 | $0 |
| Equity from Appreciation | $159,533 | $0 (not yet in the market) |
| **Net Position** | **+$144,533 ahead** | **$159,533 behind** |

You paid $15,000 in PMI to capture $159,533 in equity. That is a net gain of over **$144,000** compared to waiting. PMI is not a penalty — it is an access fee. It is the price of admission to get into an appreciating asset years before you otherwise could.

---

## The Part Nobody Tells You: PMI Is Not Permanent

One of the most persistent myths about PMI is that you are stuck with it for the life of the loan. You are not.

On a conventional loan, PMI is removed once you reach **20% equity** — an 80% Loan-to-Value (LTV) ratio based on your original purchase price. You cannot simply get a new appraisal to prove appreciation and remove PMI — unless you have made significant capital improvements to the property. Instead, you reach the 80% LTV threshold by paying down your principal balance.

Here is where the strategy gets smart: treat those extra principal payments as forced savings. You are building equity intentionally while simultaneously benefiting from market appreciation as a homeowner. The appreciation builds your net worth on paper, and the extra principal payments get you to the PMI removal threshold. Once your loan balance hits 80% of the original purchase price, the PMI drops off your payment permanently. You used the PMI to get into the house, forced savings to eliminate it, and captured years of appreciation you would have missed entirely. That is how leverage works in your favor.

---

## Your Down Payment Options in Hawaii

You do not need 20% down. Here is a clear breakdown of every realistic option available to Hawaii buyers right now:

| Loan Type | Minimum Down | PMI / MIP | Often used by |
|---|---|---|---|
| VA Loan | **0%** | None | Active-duty military, veterans |
| Conventional (First-Time) | **3%** | PMI (removable at 80% LTV) | First-time buyers with strong credit |
| Conventional (Repeat Buyer) | **5%** | PMI (removable at 80% LTV) | Move-up buyers |
| FHA Loan | **3.5%** | MIP (requires refi to remove) | Buyers with lower credit scores |
| Jumbo Loan | **10–20%** | Varies by lender | Luxury properties above $1.249M |

**VA Loans (0% Down).** If you are active-duty military or a qualifying veteran, the VA loan is hard to beat: no down payment with full entitlement, no monthly PMI, and no VA loan limit for borrowers with full entitlement who qualify (lenders may set their own caps). If you have VA eligibility, compare it first.

**Conventional Loans (3–5% Down).** First-time homebuyers can access conventional financing with as little as 3% down. Repeat buyers need 5%. You will pay PMI, but as the math above shows, the equity you gain by entering the market now outpaces that cost by a wide margin. And again — PMI comes off once you hit 20% equity.

**FHA Loans (3.5% Down).** FHA loans are government-backed and more forgiving on credit scores and debt-to-income ratios. The trade-off is that FHA Mortgage Insurance Premium (MIP) cannot be removed by simply gaining equity — you will eventually need to refinance into a conventional loan to eliminate it. FHA can be a good fit for buyers who need more flexible underwriting.

**Jumbo Loans (10–20% Down).** If you are buying above the conforming loan limit — which in Honolulu County is $1,283,100 from January 1, 2027 ($1,249,125 in 2026) — you will need a Jumbo loan. These require larger down payments and stricter credit and reserve requirements, but they are the path to Hawaii's luxury and upper-tier market.

---

## The Hawaii Reality: Inventory Makes Waiting Dangerous

There is a second reason the 20% strategy fails in Hawaii that has nothing to do with math: **inventory**.

Oahu is an island. We cannot build our way out of the housing shortage. As of April 2026, the median days on market for a single-family home on Oahu is just 24 days — down 14% from the same period last year. One in three homes is selling above asking price. When you find a home that works for your family and your budget, you have a narrow window to act.

If you pass on a home today because you only have 10% down and want to wait until you have 20%, there is no guarantee a comparable home will be available when you are ready. And if one is, you will be competing against more buyers at a higher price point — with a larger down payment requirement than you originally planned for.

The combination of appreciation and constrained inventory means the cost of waiting in Hawaii compounds in ways that simply do not apply to most mainland markets. Every month you wait is a month of equity you do not own.

---

## The Move: What to Do Right Now

If you have been sitting on the sidelines because you think you need a massive down payment, here is your playbook.

**Stop chasing the 20% target.** If you have enough cash to cover a 3–5% down payment plus closing costs, you are ready to buy. The market is not going to wait for you to reach an arbitrary savings milestone.

**Run the real numbers.** Use the [Loan Comparison Calculator at realitycents.com/loan-compare](https://realitycents.com/loan-compare) to see exactly what a 5% down payment looks like versus 20% on your specific purchase price. Look at the monthly PMI cost, then look at the historical appreciation rate of the neighborhood you want to buy in. The math will make the decision for you.

**Consider keeping your cash liquid.** Even if you *have* 20% to put down, it may not be the most useful place for that cash. Putting 5% down and keeping the remaining 15% in an index fund, a high-yield savings account, or using it for renovations often produces a better overall financial return than burying it all in home equity on day one.

**Get pre-approved today.** A pre-approval costs nothing, does not commit you to buying, and gives you the exact numbers you need to make an informed decision. You will know your purchase price ceiling, your estimated monthly payment, and exactly what your PMI looks like — so you can compare it against the appreciation you are giving up by waiting.

Do not let outdated financial advice cost you six figures in Hawaii real estate equity. You marry the house. You only date the PMI.

## Frequently Asked Questions

**Do I need 20% down to buy a house in Hawaii?**
No. VA loans allow no down payment for eligible borrowers with full entitlement, conventional loans start at 3% down for first-time buyers and 5% for repeat buyers, and FHA loans require 3.5%. Jumbo loans above the conforming loan limit typically need 10% to 20% down. If you put less than 20% down on a conventional loan, you will pay PMI.

**How much does PMI cost on a conventional loan in Hawaii?**
About $250 a month in this article's example, which is an $850,000 home with 5% down and a loan amount of $807,500. Over five years that adds up to $15,000. Your actual PMI depends on your credit score, and a pre-approval will show the exact figure for your situation so you can compare it with the cost of waiting.

**Can I remove PMI from a conventional loan?**
Yes. On a conventional loan, PMI is not permanent. It can come off once you pay your loan balance down to 80% of the original purchase price, which is 20% equity. Extra principal payments get you to that point sooner. FHA mortgage insurance works differently: it cannot be removed by gaining equity, so you would eventually need to refinance into a conventional loan.

**Is it better to buy now with 5% down or wait until I have 20% down in Hawaii?**
It depends on what home prices do while you save. In this article's example, an $850,000 home rising 3.5% a year costs $1,009,533 after five years, and the 20% target grows from $170,000 to $201,906. The buyer who put 5% down paid about $15,000 in PMI over that time. The 3.5% figure is an assumption, not a forecast, and Oahu prices have also fallen in some years.

---

## Ready to See Your Numbers?

Whether you are a military buyer looking to use your 0% down VA benefit or a first-time buyer wanting to see what a 3% conventional loan looks like on a specific property, I can show you the exact math for your situation.

[**Use the Loan Comparison Calculator →**](https://realitycents.com/loan-compare)

[**Get Pre-Approved with Jay Miller →**](https://my.cmghomeloans.com/homehub/signup/jaym@cmghomeloans.com?from_mobile_share=true)

---

### Related Articles
- [How to Buy a House in Hawaii With a VA Loan and $0 Down](/knowledge-base/va-loans-hawaii-military)
- [Conventional Loans in Hawaii](/knowledge-base/conventional-loans-hawaii)
- [First-Time Homebuyer's Guide to Hawaii](/knowledge-base/first-time-homebuyer-guide-hawaii)

---

*Jay Miller has 25 years in mortgage lending. RealityCents.com is his educational resource for Hawaii military homebuyers, veterans, and first-time buyers navigating one of the most competitive real estate markets in the country.*`,
  },
  {
    slug: "adjustable-rate-mortgage-hawaii",
    title: "Why an ARM Isn't a Gamble in Hawaii — It's a Timeline Tool",
    excerpt: "Many Hawaii buyers are asking about adjustable-rate mortgages. Here's how 5-year and 7-year ARMs work, how rate caps limit adjustments (2/1/5 on a conventional 5-year ARM, 5/1/5 on a 7-year), and how a VA 5-year ARM can fit a PCS timeline. All rates shown are examples, not quotes.",
    category: "Loan Types",
    readTime: "6 min",
    date: "2026-06-01",
    image: "/images/heroes/adjustable-rate-mortgage-hawaii.webp",
    content: `# Why an ARM Isn't a Gamble in Hawaii — It's a Timeline Tool

*Last Updated: December 2026*

**An adjustable-rate mortgage can make sense in Hawaii when you expect to sell or refinance within the fixed period. In this article's example, a VA 5-year ARM priced 0.50% below a VA 30-year fixed lowers the payment on a $900,000 loan by about $285 a month during the fixed years, with a conservative 1%/year cap structure that limits risk. Example rates only, not a quote.** If you are buying a home in Hawaii right now, this article uses an example 30-year fixed rate of **6.5%** (an illustration, not today's pricing). On an $800,000 Honolulu condo or a $1.15 million Oahu single-family home, that number translates into a monthly payment that makes even high-earning professionals pause.

So it is no surprise that more buyers are asking me about Adjustable-Rate Mortgages (ARMs). They see a 5-year or 7-year ARM priced below the 30-year fixed and wonder if the lower payment is worth the risk.

**In Hawaii, an ARM is best understood as a timeline tool, not a bet on rates.**

Whether an ARM is a brilliant financial move or a dangerous trap depends entirely on one question: *How long are you actually going to keep this specific loan?*

But before we get into conventional ARMs, there is one product that deserves its own spotlight — especially if you are active-duty military. It is the **VA 5-Year ARM**, and it is worth a close look if your tour length is defined.

---

## The VA 5-Year ARM for Military PCS Buyers

If you are active-duty military PCSing to Hawaii, stop and read this section carefully.

For illustration, assume a VA 30-year fixed at **5.875%** and a VA 5-year ARM at **5.375%**, a **0.50%** difference. These are example rates, not quotes; actual pricing changes daily.

On a $900,000 loan, that half-point difference saves you roughly **$285 a month**, or about **$3,400 a year**.

But here is what sets the VA ARM apart from conventional ARMs: the cap structure is more conservative. After the 5-year fixed period ends, the VA ARM can only adjust by a **maximum of 1% per year**, and it can never increase more than **5% over the life of the loan**.

Compare that to conventional ARMs: a 5-year can rise by up to 2% at its first adjustment and then by up to 1% every six months, and a 7-year can rise by up to 5% at its first adjustment. The VA ARM's 1% annual cap means your payment increases gradually and predictably, not in a single shock.

### The VA ARM Math for a PCS Buyer

The standard accompanied PCS tour in Hawaii is 36 months. Here is what the VA ARM looks like for a typical military buyer:

| Period | Rate | Monthly Payment (on $900K loan) | Notes |
|--------|------|----------------------------------|-------|
| Years 1 to 5 (fixed) | 5.375% (example) | ~$5,040 | Fixed for years 1 to 5 |
| Year 6 (worst case, +1%) | 6.375% | ~$5,545 | Max first adjustment |
| Year 7 (worst case, +1%) | 7.375% | ~$6,057 | Max second adjustment |
| Year 10 (worst case, lifetime cap) | 10.375% | ~$7,618 | Absolute ceiling |

Adjusted payments are figured the way the loan works: the new rate applied to the balance still owed, over the years remaining.

For a buyer who sells or PCSes in year 3, they never see a single adjustment. In this example, the lower payment adds up to about $3,400 a year, or roughly **$10,200 over a 3-year tour**.

Even for a buyer who stays through year 6, the worst-case first adjustment is only +1%. That is a manageable step up, not a financial cliff.

**In this example, the VA ARM's advantage lasts through about year 6.** After that, the annual adjustments begin stacking, and the math starts to favor refinancing or selling. But for a military family on a 3- to 4-year tour, this structure can line up with your timeline.

---

## How Conventional ARMs Work in 2026

For non-VA buyers, conventional ARMs follow a similar structure but with more aggressive cap terms.

When you see a "5-Year ARM" or a "7-Year ARM," the numbers tell you how the loan behaves: the first number is how many years your rate is locked and cannot change, and after that fixed period, the rate adjusts every **6 months**.

Example rates used in this article (illustration only, not a quote or today's pricing):

| Loan Type | Example rate | vs. 30-Year Fixed (6.5%) |
|-----------|-----------------|---------------------------|
| 30-Year Fixed | 6.500% | Baseline |
| 7-Year ARM | 6.125% | –0.375% |
| 5-Year ARM | 6.000% | –0.500% |
| VA 30-Year Fixed | 5.875% | VA baseline |
| VA 5-Year ARM | 5.375% | –0.500% vs. the VA 30-year fixed |

### The Cap Structure: What Limits How High Your Rate Can Go

Caps are written as three numbers: initial / periodic / lifetime. The standard conventional ARMs that lenders sell to Fannie Mae and Freddie Mac use **2/1/5 caps on a 5-year ARM** and **5/1/5 caps on 7-year and 10-year ARMs**:

- **Initial Cap (2% on a 5-year ARM, 5% on a 7-year or 10-year):** The maximum your rate can increase at the very first adjustment after the fixed period ends.
- **Periodic Cap (1%):** The maximum your rate can increase at any subsequent 6-month adjustment.
- **Lifetime Cap (5%):** The absolute maximum your rate can increase over the entire 30-year life of the loan.

Your own caps are printed in your loan documents. Confirm them with your lender before you choose an ARM, because some loan programs use different caps.

### The Worst-Case Scenario for a Conventional 5-Year ARM

Say you take a 5-year ARM at an example rate of **6.0%**.

| Period | Rate | Monthly Payment (on $900K loan) | Notes |
|--------|------|----------------------------------|-------|
| Years 1 to 5 (fixed) | 6.000% (example) | ~$5,396 | Fixed for years 1 to 5 |
| Year 6 (worst case, +2%) | 8.000% | ~$6,464 | Initial cap hit |
| Year 6.5 (worst case, +1%) | 9.000% | ~$7,021 | Periodic cap |
| Year 7 (worst case, +1%) | 10.000% | ~$7,590 | Periodic cap |
| Year 7.5 (worst case, +1%) | 11.000% | ~$8,168 | Lifetime cap reached |

In the worst case, the payment rises by about $1,070 a month at the first adjustment and by about $2,770 a month within 18 months of it. The six-month adjustments are what make a conventional ARM climb faster than a VA ARM once the fixed period ends.

A 7-year ARM has a different shape. You get two more fixed years, but its first adjustment alone can be the full 5%. On this article's 6.125% example, that worst case would take the payment from about $5,468 to about $8,133 in year 8. Payment shock at adjustment is what hurt many ARM borrowers during the 2008 financial crisis.

This is why **planning matters more with an ARM than with any other loan product**. You need to know your exit before you sign.

### How the Adjustment is Actually Calculated

When your fixed period ends, your new rate is calculated using a simple formula: **Index + Margin = New Rate**.

The **Index** is typically the SOFR (Secured Overnight Financing Rate), which moves with the broader economy and Federal Reserve policy. The **Margin** is a fixed number set by your lender in your contract — typically around 2.75% — that never changes for the life of your loan. The sum of those two numbers is your new rate, subject to the cap limits above.

---

## When to Use an ARM in Hawaii — And When to Run

### An ARM Makes Sense When:

**You are a military PCS buyer using a VA loan.** The VA 5-year ARM at 5.375% (example rate) with a 1% annual cap can fit the Hawaii PCS cycle: on a 36-month tour, if you sell or refinance before year 6, you never reach an adjustment.

**You have a defined, realistic exit strategy.** A stepping-stone condo purchase you plan to sell in 5 years. A property you will convert to a rental when you PCS. A home you plan to pay down aggressively with a bonus or inheritance. The key word is *defined* — not hoped for.

**You have run the worst-case numbers and can afford them.** If the worst-case adjusted payment would strain your budget, do not take the ARM. The savings in years 1 through 5 are not worth the risk of being trapped in a loan you cannot afford in year 6.

### An ARM is a Trap When:

**Your plan is "I'll just refinance before it adjusts."** Refinancing requires equity, qualifying income, and a cooperative market. None of those are guaranteed. This is a hope, not a plan.

**You are buying your forever home.** If you are planting roots in Kailua or Mililani for the next 15 years, take the 30-year fixed. In this example the fixed rate costs about $290 a month more than the 5-year ARM, and the certainty is worth it.

**You have not planned your exit.** ARMs require intentional planning before you sign. Know your timeline. Know your exit. Run the worst-case numbers. If you cannot answer those three questions with confidence, the 30-year fixed is the right loan for you.

---

## The Comparison Table: ARM vs. Fixed in Hawaii's Market

| Scenario | Often fits | Why |
|----------|-----------|-----|
| Military PCS buyer, 3-year tour, VA eligible | VA 5-Year ARM | 1% annual cap, exits before adjustment, saves ~$10K over tour |
| First-time buyer, stepping-stone condo, 5-year plan | Conventional 5-Year ARM | Saves ~$290/mo vs. fixed; clear exit before adjustment |
| Move-up buyer, 7-year plan, strong income | Conventional 7-Year ARM | Saves ~$220/mo vs. fixed; manageable risk window |
| Long-term owner, forever home, risk-averse | 30-Year Fixed | Complete certainty; no adjustment risk |
| Buyer without a clear exit strategy | 30-Year Fixed | No plan = no ARM |

Savings figures use this article's example rates on a $900,000 loan, not quotes.

---

## The Bottom Line: Planning Is Everything

In a market where the median Oahu single-family home costs over $1 million, even a 0.50% rate difference creates real monthly savings. But savings now is only half the equation. The other half is: *what does this cost me if I am wrong about my timeline?*

An ARM is not inherently dangerous. It is a tool designed for a specific job — delivering a lower payment for a defined window of time. If your window matches the tool, it can lower your cost. If it does not, it can cost you far more than a fixed rate would have.

**Before you choose between an ARM and a 30-year fixed, you need to answer three questions:**
1. How long am I realistically keeping this loan?
2. What is my exit strategy if the market changes?
3. Can I afford the worst-case adjusted payment if I am wrong?

If you can answer all three with confidence, we can run the numbers together. If you cannot, a 30-year fixed is usually the safer choice.

## Frequently Asked Questions

**Is an adjustable-rate mortgage a good idea in Hawaii?**
It can be, if you expect to sell or refinance within the fixed period. An ARM gives you a lower payment for a defined window of time, so the decision comes down to how long you will keep the loan, what your exit strategy is, and whether you could afford the worst-case adjusted payment. Without a clear exit plan, a 30-year fixed is usually the safer choice.

**How does a VA 5-year ARM work for military buyers PCSing to Hawaii?**
The rate is fixed for the first five years, then can rise by a maximum of 1% per year and never more than 5% over the life of the loan. The standard accompanied tour in Hawaii is 36 months, so a buyer who sells or refinances before year 6 never reaches an adjustment. In the article's example, the lower payment adds up to roughly $10,200 over a 3-year tour.

**How is the new rate calculated when an ARM adjusts?**
The new rate equals an index plus a margin, subject to the loan's caps. The index is typically SOFR, the Secured Overnight Financing Rate, which moves with the broader economy and Federal Reserve policy. The margin is a fixed number set by your lender in your contract that never changes for the life of the loan. Conventional ARMs adjust every 6 months after the fixed period ends.

**When should I choose a 30-year fixed mortgage instead of an ARM?**
Choose the 30-year fixed when you are buying a long-term home, when you have no defined exit, or when the worst-case adjusted payment would strain your budget. Planning to simply refinance before the ARM adjusts is not a reliable exit, because refinancing requires equity, qualifying income and a cooperative market, and none of those are guaranteed.

---

## Ready to Compare Your Options?

Whether you are a military buyer on PCS orders looking at the VA ARM, a first-time buyer stretching to afford Oahu, or a move-up buyer trying to maximize purchasing power, I can show you exactly how an ARM compares to a fixed rate for your specific situation — including the worst-case adjustment scenarios.

[**Get Pre-Approved and Compare Your Options →**](https://my.cmghomeloans.com/homehub/signup/jaym@cmghomeloans.com?from_mobile_share=true)

*Have questions about whether an ARM fits your specific Hawaii homebuying timeline? Contact Jay Miller at RealityCents for personalized, Hawaii-specific mortgage guidance.*

---

### Related Articles
- [Understanding VA Loans in Hawaii](/knowledge-base/va-loans-hawaii-military)
- [VA Loan House Hacking in Hawaii](/knowledge-base/va-loan-house-hacking-hawaii)
- [Conventional Loans in Hawaii](/knowledge-base/conventional-loans-hawaii)

---

*Published by Jay Miller, NMLS #657301 | CMG Home Loans, Honolulu, Hawaii | RealityCents.com*`,
  },
  {
    slug: "mortgage-rates-2026-high-hawaii-buyers",
    title: "Mortgage Rates Are Holding Above 7% — Here's Why, and What Hawaii Buyers Should Do Now (December 2026)",
    excerpt: "The 30-year fixed averaged 7.23% for the week ending December 10 — below October's 7.40% peak, but above 7% since late September, and the Fed raised rates again on December 9. Here is what changed, what 7.23% costs on an Oahu loan, and the decision framework for buyers under contract, shopping, or waiting.",
    category: "Market Insights",
    readTime: "7 min",
    date: "2026-08-03",
    featured: true,
    lastUpdated: "2026-12-10",
    image: "/images/heroes/mortgage-rates-2026-high-hawaii-buyers.webp",
    content: `*By Jay Miller — NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · Updated December 10, 2026*

**The 30-year fixed mortgage rate averaged 7.23% for the week ending December 10, 2026. That is below the 7.40% peak of October 15, but rates have been above 7% since late September, and the Federal Reserve raised its benchmark rate again on December 9.** Compared with the 6.67% of late July, 7.23% costs about $450 more a month on a $1.2 million Hawaii loan — roughly $162,000 in additional interest over 30 years. On an $850,000 loan it is about $319 a month.

The plan for a Hawaii buyer has not changed since rates crossed 7%: know your payment at today's rate, lock once you are under contract, and negotiate on price and concessions while fewer buyers are competing. Here is what happened, what it costs, and the framework.

---

## What Happened: Five Months in Six Numbers

| Week ending | 30-year fixed (Freddie Mac) |
|---|---|
| July 30, 2026 | 6.67% — the "2026 high" at the time |
| September 24 | 7.03% — first time above 7% since January 2025 |
| October 1 | 7.28% |
| October 15 | 7.40% — the 2026 peak, and the highest since November 2023 |
| December 3 | 7.21% |
| **December 10** | **7.23%** |

A year earlier, the same survey read 6.22%. The 15-year fixed is at 6.51%. Freddie Mac described the last four weeks as rates holding in a narrow range. (Source: Freddie Mac Primary Mortgage Market Survey. Individual lender pricing varies by day, credit, and loan type; the weekly Freddie Mac number is the one to anchor on.)

---

## Why Rates Are Still Above 7%: Two Fed Increases, and a Bond Market That Sets the Price

Two things are true at once, and it matters to keep them separate.

**The Fed raised rates twice this fall.** On September 16 the Federal Open Market Committee raised the federal funds target range by a quarter point to 3.75%–4.00%, its first increase since 2023. It held in October. On December 9 it raised the range again, to 4.00%–4.25%, with inflation still above its 2% goal. The Fed's updated projections point to a higher policy rate at the end of 2027 than it projected in September.

**But the Fed does not set mortgage rates.** The federal funds rate is an overnight rate that moves credit cards, auto loans, and home-equity lines. A 30-year mortgage is priced off the yield on the 10-year Treasury note plus a spread. That yield climbed through the summer, before the Fed acted, and mortgage rates followed it from 6.67% in July to 7.40% in mid-October. Since then they have eased slightly. The week of the December 9 increase, the Freddie Mac average moved from 7.21% to 7.23% — the bond market had already priced it in.

**Why this matters for you:** the same bond market that pushed rates up can pull them down on a soft inflation report, without waiting for a Fed meeting, and it can push them higher just as fast. That argues for planning around the payment in front of you, not a forecast.

---

## What Forecasts Can and Can't Tell You

In mid-2026, published forecasts for late 2026 ranged from about 5.6% to about 6.4%. Rates are at 7.23%. That is not a knock on forecasters; it is the point. Forecasts are informed guesses about a market that reprices on every data release and every headline.

**What this means for you:** plan around a payment you can afford at today's rate. Treat any future drop as a bonus, not a plan.

---

## What the Oahu Market Is Doing Right Now

Higher rates have thinned the buyer pool on Oahu. The Honolulu Board of Realtors' October report shows:

- **Single-family median: $1,150,000**, down 1.1% from a year earlier. Sales fell 8.4% to 239.
- **Condo median: $499,000**, down 6.7%. Condo sales fell 23.5% to 339.
- About 805 single-family homes and 2,506 condos were on the market at the end of October.
- Year to date, the single-family median is still about 2.6% above 2025, and the condo median is unchanged at $510,000.

Read together: fewer buyers are in the market, condo inventory is heavy, and sellers — condo sellers most of all — have less leverage than they did a year ago. That is the environment the framework below is built for.

---

## The Decision Framework for Hawaii Buyers

### If You Are Under Contract: Lock Your Rate

If you have an accepted offer and are closing within 30 to 45 days, **lock today.** Floating in this market is a gamble with lopsided odds: if rates dip an eighth, you save a little; if they rise another quarter point on a bad inflation report, a $1.2 million loan costs about $204 more a month — enough to push a tight debt-to-income ratio over the line and put your approval at risk.

**The move:** lock, then ask your lender about a float-down. Many lenders (including this office) offer a one-time option to drop your rate if the market improves meaningfully before closing. Terms vary; ask what the trigger and the cost are.

### If You Are Actively Shopping: Re-run Your Numbers

A pre-approval from the summer is not accurate at 7.23%. On an $850,000 loan, principal and interest went from about $5,468 a month at 6.67% to about $5,787 at 7.23% — $319 more. If your earlier approval was already near your DTI ceiling, that gap can take a price point off the table.

**The move:** have your lender re-run your approval at 7.375% (a small buffer) and tell you the exact payment and the highest price that still qualifies. If the answer is lower than the homes you have been touring, you have five levers:

1. **Target a lower price point.** On Oahu that often means a townhome instead of a single-family home, or Ewa and Kapolei instead of Kailua. The October numbers show condo prices down nearly 7% from a year ago, with about 2,500 condos on the market.
2. **Negotiate a seller-paid rate buydown.** A temporary 2-1 buydown or permanent points, paid from seller concessions, lowers your payment in the years that matter most. See [how to use seller concessions to buy down your rate in Hawaii](/knowledge-base/seller-concessions-rate-buydown-hawaii) and the [temporary buydown guide](/knowledge-base/temporary-buydown-guide).
3. **Increase your down payment.** At 7.23%, every $10,000 of additional down payment lowers the payment by about $68 a month.
4. **Run the loan types side by side.** VA buyers with full entitlement are not paying PMI at any price; FHA and conventional pricing differ by credit score. The [Advanced Mortgage Calculator](/advanced-calculator) compares conventional, FHA, VA, and jumbo at the same rate and price.
5. **Check the new loan limit.** Honolulu County's conforming limit rises from $1,249,125 to $1,283,100 on January 1, 2027. A loan amount between those two figures is a jumbo loan under the 2026 limit and a conforming loan under the 2027 limit. Details are on the [Hawaii loan limits page](/knowledge-base/va-loan-limits-hawaii-2026).

### If You Are on the Sidelines: Understand the Cost of Waiting

If you paused when rates crossed 7%, think about what happens if they fall. The buyers who stepped back at 7% step back in at 6.5%, competing for the same houses at the same time, and prices firm up again. You might save $300 to $400 a month on interest and pay $30,000 to $50,000 more for the house.

The October data shows the other side of that trade: single-family sales were down about 8% and condo sales down more than 23% from a year earlier, and the condo median fell nearly 7%. A buyer who can comfortably afford the payment at today's rate is buying with less competition and more room to negotiate.

**The move:** if you find a home that fits and the payment works at 7.23%, buy the house. If rates fall enough later, a refinance may lower the rate, if you qualify and the costs make sense. You can change your mortgage rate later. You cannot change your purchase price.

---

## A Structure That Does Not Depend on Guessing the Direction of Rates

One option worth modeling in a volatile environment is a first-lien HELOC — CMG's version is the All In One Loan™. It carries a variable rate tied to the 30-day average SOFR index plus a fixed margin. It is not tied to the Fed funds rate, though SOFR tends to follow it, which means the September and December Fed increases do show up in it. When the index falls, the rate falls with it, with no refinance; when the index rises, the rate rises.

The tradeoff is real, and so is the other half of the design. Because the loan is a line of credit with integrated checking, every deposit lowers the daily balance that interest is charged on. For a household with steady monthly surplus, that balance effect can offset a higher stated rate — and in the first year, interest on the line typically runs close to, or slightly above, a comparable fixed loan before the balance effect compounds. It can also cost more than a fixed loan if rates keep rising or the surplus disappears. The only fair test is a side-by-side simulation on your own numbers, with year-one interest shown first.

[**How a first-lien HELOC works →**](/knowledge-base/first-lien-heloc-vs-traditional-mortgage-hawaii) · [**See the comparison →**](/first-lien-heloc-hawaii)

---

## The Bottom Line

Rates have been above 7% since late September. The December 10 reading of 7.23% is below October's 7.40% peak, and the Fed has now raised its benchmark twice. The bond market did most of that work before the Fed moved, and it will set the next move too. Nobody can tell you where rates will be in March.

What you can control: know your exact payment at today's rate, lock if you are under contract, negotiate concessions while sellers have less leverage, and focus on the price of the home rather than the price of the money. The buyers who do well in Hawaii secure the home first and improve the financing later if the market allows it.

---

[**Compare loan types at today's rates →**](/advanced-calculator)

[**Get pre-approved at today's rates →**](https://www.jay-miller.com)

---

## Frequently Asked Questions

**What is the average 30-year mortgage rate in December 2026?**
Freddie Mac's weekly survey put the average 30-year fixed rate at 7.23% for the week ending December 10, 2026, and the 15-year fixed at 6.51%. That is below the 2026 peak of 7.40% on October 15 and above the 6.22% of a year earlier. It is a national survey average, not a quote; your rate depends on your credit, loan type, and the day you lock.

**Did the Fed's December 2026 rate increase push mortgage rates up?**
Not directly. The Federal Reserve raised the federal funds target range to 4.00%-4.25% on December 9, 2026, and the Freddie Mac 30-year average moved from 7.21% to 7.23% that week. A 30-year mortgage is priced off the 10-year Treasury yield plus a spread, and the bond market had already priced in the increase.

**Should I lock my mortgage rate if I am under contract in Hawaii?**
Yes, if you are closing within 30 to 45 days. Floating risks more than it can save: on a $1.2 million loan, another quarter-point increase adds about $204 a month, which can push a tight debt-to-income ratio over the line. Lock, then ask your lender whether a float-down option is available if rates improve before closing.

**Should I wait for mortgage rates to drop before buying a home on Oahu?**
Only if today's payment does not fit your budget. When rates fall, the buyers who stepped back return at the same time and compete for the same homes. If you find a home that fits and the payment works at today's rate, a later refinance may lower the rate if you qualify and the costs make sense, but the purchase price is permanent.

---

*Sources: Freddie Mac Primary Mortgage Market Survey (December 10, 2026 release); Federal Reserve FOMC decisions of September 16, October 28, and December 9, 2026; Honolulu Board of Realtors October 2026 data as reported by Oahu brokerages; FHFA 2027 conforming loan limits (November 24, 2026). Payment figures are principal and interest only on a 30-year fixed, for illustration — not a rate quote. Rates change daily; confirm current pricing with your lender.*

*Jay Miller | NMLS# 657301 | CMG Home Loans | Branch NMLS# 2475890 | [jay-miller.com](https://www.jay-miller.com). Educational content only — not a commitment to lend or an offer of credit. Equal Housing Lender.*

*Last Updated: December 10, 2026*`,
  },
  {
    slug: "savings-account-vs-mortgage-interest-hawaii",
    title: "Your Savings Account Pays 0.6%. Your Mortgage Charges 7%. Here's the Arithmetic Nobody's Running",
    excerpt: "The national average savings account pays 0.64% APY, taxed as ordinary income. A first-lien HELOC with a sweep account charges roughly 7% — and every dollar you avoid paying in interest is untaxed. For a disciplined saver, that gap is the single most overlooked number in household finance. Here's the math, and where it breaks down.",
    category: "Loan Types",
    readTime: "8 min read",
    date: "2026-12-02",
    lastUpdated: "2026-12-02",
    image: "/images/heroes/savings-account-vs-mortgage-interest-hawaii.webp",
    featured: true,
    draft: false,
    content: `*By Jay Miller — NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise](/zero-down-in-paradise) · Updated December 2, 2026*

# Your Savings Account Pays 0.6%. Your Mortgage Charges 7%. Here's the Arithmetic Nobody's Running

**The national average savings account pays 0.64% APY, and that interest is fully taxable. A first-lien HELOC with an integrated sweep-checking account currently prices in the high-6% to high-7% range, depending on the index and your lender's margin — and every dollar of interest you avoid by suppressing that balance is never taxed at all, because it was never income.** (If you itemize and deduct mortgage interest, part of that edge goes back to the IRS — the math below covers both cases.) Put those two facts next to each other and a lot of "safe" household cash is quietly losing a math contest most people never knew was being run.

This isn't a pitch for any specific account or loan. It's a comparison almost nobody actually makes, because the two numbers live in two different parts of a household's financial life — a bank statement and a mortgage statement — and nobody puts them on the same page.

---

## The Two Numbers, Side by Side

**What your cash earns, parked in savings:**

- The national average savings account yield is **0.64% APY** as of Bankrate's October 26, 2026 survey of more than 500 banks and credit unions. FDIC-reported averages for plain savings accounts run even lower, in the 0.37%–0.39% range.
- The *best* advertised high-yield savings accounts — the ones requiring a specific online bank, a minimum balance, or a promotional rate — topped out around 4.1%–4.35% APY as of Bankrate's November 2026 rate list. That's the ceiling a disciplined rate-shopper can realistically reach, not the typical result.
- All of that interest is ordinary taxable income, reported in the year it's credited to your account whether you withdraw it or not, taxed at your federal marginal rate (10%–37%) — and most states, Hawaii included, tax it again on top of that.

**What a mortgage charges you, in the same month:**

- The U.S. prime rate is 7.25% after the Federal Reserve's December 9, 2026 increase (it was 7.00% before). First-lien HELOC and all-in-one-style loan pricing is built from an index plus a lender's margin, so current real-world starting rates on these products commonly land in the high-6% to high-7% range.
- *These are moving numbers — the Fed's next meeting is December 9, 2026, and both the prime rate and loan margins change with it. Confirm the exact current figure with a lender before you run your own numbers; don't treat anything in this article as a locked-in rate.*

Lay those ranges side by side and the gap is obvious. What's less obvious — and more important — is why the gap is actually bigger than the raw numbers suggest.

---

## Why Avoided Interest Usually Beats Earned Interest

Here's the part that doesn't show up on a rate-comparison chart: **the two numbers above aren't taxed the same way, because they aren't the same kind of thing.**

Interest your bank pays you is income. It shows up on a 1099-INT, it gets added to your taxable income for the year, and the IRS — and, for most Hawaii residents, the state — takes a cut before you ever see the rest.

Interest you *avoid paying* by keeping your loan balance lower is not income. There's no 1099 for a payment you didn't have to make. If sweeping an extra dollar against a loan balance saves you seven cents of interest this year, you keep all seven cents — not the after-tax remainder of seven cents.

That means a dollar sitting in a first-lien HELOC's sweep account, suppressing a balance priced at roughly 7%, is doing the economic work of a **guaranteed, tax-free 7% return** for a borrower who takes the standard deduction — a bar that no FDIC-insured savings product on the market today gets remotely close to, once you account for tax.

**The one exception: if you itemize.** Mortgage interest on a loan used to buy or substantially improve your home can be deductible, within IRS limits, for borrowers who itemize. If that's you, every dollar of interest you avoid is also a dollar of deduction you no longer get — so your effective rate is lower than the note rate. At a 7.25% rate and a 24% federal bracket, the after-deduction cost is roughly 5.5%. That's a smaller edge, but it's still well above what a taxed savings account pays. Whether you itemize, and whether your interest qualifies, is a question for your tax advisor.

This is the same math engine described in [First-Lien HELOCs vs. Traditional Mortgages](/knowledge-base/first-lien-heloc-vs-traditional-mortgage-hawaii): a sweep account calculates your loan's interest on a daily balance, so every dollar you don't spend immediately suppresses that day's interest charge. What this article adds is the specific comparison against the thing most households actually do with surplus cash instead: park it in savings.

---

## A Hawaii Worked Example

Say a household keeps a **$40,000 cash cushion** — a reasonable, even conservative, number for many Hawaii homeowners who keep a larger-than-typical reserve on hand for hurricane season, insurance deductibles, and the general cost of living here.

**Option A: Parked in a typical savings account (0.64% APY).**
$40,000 × 0.64% = $256 in interest for the year, before tax. After a representative 24% federal bracket, that's roughly **$194 net** — before Hawaii's own tax on the same interest takes another bite.

**Option B: Parked in the best shoppable high-yield savings account (4.2% APY).**
$40,000 × 4.2% = $1,680 in interest for the year, before tax. After the same 24% federal bracket, that's roughly **$1,277 net** — again, before state tax.

**Option C: Swept against a first-lien HELOC balance priced at an illustrative 7.25%.**
$40,000 × 7.25% = **$2,900 in interest avoided for the year — all of it, because none of it is taxable.**

Even against the *best* savings account a disciplined shopper can find, sweeping the same $40,000 against the loan is worth roughly **$1,600 more per year**. Against a typical savings account, the gap is closer to **$2,700 a year** on this one $40,000 slice of cash alone.

**Option C, if you itemize.** The $2,900 of interest you avoided would have been deductible. At a 24% federal bracket, losing that deduction is worth about $696, so the net benefit is roughly **$2,204** — still about **$930 a year** ahead of the best high-yield savings account, and about **$2,000 a year** ahead of a typical one.

**This is a simplified, illustrative example, not a projection.** It assumes a flat balance and a flat rate for one year, which is not how either a declining loan balance or a variable rate actually behaves over time. Your real numbers depend on your actual balance, your actual rate, how much of your cash truly sits idle versus getting spent, and your specific tax situation. The only way to know what this is worth for your household is to run an actual side-by-side simulation — not this article's illustration — with a licensed loan officer.

---

## This Isn't Free Money — Here's Where It Breaks Down

This is not a one-sided trade, so let's be direct about what you're giving up.

**You're trading some liquidity.** Money in an FDIC-insured savings account is instantly, unconditionally accessible — no underwriting, no credit limit, no loan terms attached. Money swept against a first-lien HELOC is still accessible, but only through that specific loan's draw period and credit limit, on that lender's terms. For a true emergency fund that needs to be bulletproof and frictionless, that distinction matters.

**You're taking on a variable rate.** Every figure above can move. If rates fall, the arbitrage narrows — your loan's rate drops too, which is good for your payment but shrinks the gap this article is describing. If rates rise further, the gap could widen, but so does your monthly obligation on the loan itself. This is not a bet you place once and forget.

**If you itemize, the advantage shrinks.** Paying less mortgage interest means a smaller mortgage interest deduction. As the itemized example above shows, the comparison usually still favors the loan, but by less — and the higher your tax bracket, the more the deduction narrows the gap.

**It only works if you already have — or are willing to get — a first-lien HELOC with a sweep account.** You can't bolt a sweep feature onto a conventional 30-year fixed mortgage. This comparison only applies to households who've already gone through (or are seriously considering) the structure described in [First-Lien HELOCs vs. Traditional Mortgages](/knowledge-base/first-lien-heloc-vs-traditional-mortgage-hawaii) — it isn't a reason by itself to refinance into one.

**It requires genuine spending discipline.** The same account that suppresses your balance is also the account you're spending from. If idle cash would otherwise have gone toward something you didn't actually need, this structure doesn't create new savings — it just changes where the money that already existed sits.

---

## Who This Actually Helps

The households for whom this comparison is worth running tend to share a few traits:

- **A genuine monthly or seasonal cash surplus** — not money they're scared to touch, but money that would otherwise sit in savings for months or years with no near-term purpose.
- **A first-lien HELOC or all-in-one-style loan already in place, or seriously on the table** — this is a reason to value that structure more highly once you have it, not a reason to get one on its own.
- **Comfort with a variable rate** and the discipline not to treat accessible equity as a spending account.

If your "savings" is really a true emergency fund you need to be able to touch instantly without any conditions, or if a variable rate would cost you sleep regardless of the math, the lower, taxed, but completely unconditional savings account is the right tool — full stop. Peace of mind has real value that a spreadsheet doesn't capture.

---

## The Bottom Line

Most households compare interest rates. Almost nobody compares what happens to that interest *after* it's earned versus after it's avoided — and that's exactly where this gap lives. A dollar earning a taxed 0.64%, or even a taxed 4.2% at the best bank you can find, is doing meaningfully less work than the same dollar suppressing a 7% loan balance — fully tax-free if you take the standard deduction, and still ahead if you itemize.

That doesn't make a savings account wrong. It makes it worth asking, specifically for cash that isn't your true emergency fund: what is this money actually earning me, after tax — and what would it be worth instead?

If you already have a first-lien HELOC, or you're weighing one, bring your actual balance, your actual savings numbers, and your tax bracket to a licensed loan officer and ask for the real comparison — not the illustration above. I run these side-by-side for Hawaii homeowners. Reach out anytime at (808) 207-1417 or jaym@cmghomeloans.com.

---

### Frequently Asked Questions

**Is it true that avoided interest isn't taxed?**
Yes. Interest you avoid paying by reducing a loan balance isn't income — there's no 1099 for a payment you didn't make. Interest a bank pays you is income and is taxed at your ordinary marginal rate, federal and (in most states, including Hawaii) state. One caveat: if you itemize and deduct mortgage interest, avoiding that interest also shrinks your deduction, so the advantage is smaller than the raw rates suggest. Ask your tax advisor which case applies to you.

**Does this mean I should empty my savings account into my mortgage?**
No — and this article isn't saying that. A true emergency fund belongs somewhere instantly and unconditionally accessible. This comparison is about cash beyond that — idle surplus sitting in savings for no near-term purpose — and only applies if you have a first-lien HELOC or similar sweep-account structure in the first place.

**What's the current rate on a first-lien HELOC or all-in-one-style loan?**
It changes with the index and your lender's margin, and it moves with every Fed meeting. After the Federal Reserve's December 9, 2026 increase the prime rate is 7.25%, with real-world product rates commonly in the high-6% to high-7% range — confirm the exact current number with a lender rather than relying on any figure in this article.

**Does a regular mortgage let me do this?**
No. A traditional amortizing mortgage doesn't have a sweep-checking feature or a daily-balance calculation. This comparison applies specifically to a first-lien HELOC (sometimes marketed as an "all-in-one" or offset-style loan) — see [First-Lien HELOCs vs. Traditional Mortgages](/knowledge-base/first-lien-heloc-vs-traditional-mortgage-hawaii) for the full mechanics.

**Is this riskier than keeping cash in savings?**
It carries different risks, not simply more risk: a variable rate that can move, and liquidity that's conditioned on your loan's draw period and credit limit rather than unconditional. For money you need to be able to touch instantly, no matter what, a savings account remains the right tool.

**How do I find out what this is actually worth for my household?**
Bring your real balance, real savings totals, and real tax bracket to a licensed loan officer and ask for a side-by-side comparison of after-tax savings-account interest versus avoided loan interest. If a lender can't or won't show you that comparison specifically, keep looking. Reach out at (808) 207-1417 or jaym@cmghomeloans.com.

**Is savings account interest taxable in Hawaii?**
Yes. Interest a bank pays you is ordinary taxable income, reported on a 1099-INT in the year it is credited to your account, whether you withdraw it or not. It is taxed at your federal marginal rate, and Hawaii taxes it as well. Interest you avoid paying on a loan is different: it is not income, so there is nothing to tax.

**How does a sweep account lower the interest on a first-lien HELOC?**
It lowers the balance your interest is calculated on. A first-lien HELOC with an integrated sweep-checking account calculates interest on the daily balance, so every dollar you have not spent yet reduces that day's interest charge. You cannot add a sweep feature to a conventional 30-year fixed mortgage, so this only applies if you have, or are seriously considering, that loan structure.

**Does itemizing my mortgage interest change the savings-versus-loan comparison?**
Yes, the advantage shrinks if you itemize. Every dollar of interest you avoid is also a dollar of deduction you no longer get. In the article's $40,000 example, avoiding $2,900 of interest costs about $696 in lost deduction at a 24% federal bracket, for a net benefit of roughly $2,204. Whether your interest qualifies is a question for your tax advisor.

**Who benefits from sweeping idle cash against a first-lien HELOC?**
Households with a genuine cash surplus that would otherwise sit in savings for months or years with no near-term purpose. It also takes a first-lien HELOC or all-in-one-style loan already in place or seriously on the table, comfort with a variable rate, and the discipline not to treat accessible equity as a spending account. A true emergency fund belongs in an unconditional savings account.

---

### Related Articles
- [First-Lien HELOCs vs. Traditional Mortgages: Why the Interest Rate Isn't the Number That Matters](/knowledge-base/first-lien-heloc-vs-traditional-mortgage-hawaii)
- [Why Haven't You Heard of the All In One Loan™? A $700,000 Condo, Priced at the Worst Rate CMG Offers](/knowledge-base/all-in-one-loan-simulator-example-hawaii)
- [The 20% Down Payment Myth: Why Saving to Avoid PMI Is Costing Hawaii Buyers Tens of Thousands](/knowledge-base/down-payment-myth-hawaii-pmi-vs-appreciation)
- [Why an ARM Isn't a Gamble in Hawaii — It's a Timeline Tool](/knowledge-base/adjustable-rate-mortgage-hawaii)
- [When and How to Refinance Your Hawaii Mortgage](/knowledge-base/refinancing-hawaii-homeowners)

---

*Sources: Bankrate national average savings account survey (October 26, 2026) and best high-yield savings account rate list (November 12, 2026); FDIC-reported average savings rates via Experian (November 2026); U.S. prime rate and Federal Reserve funds rate target range, as reported ahead of the December 9, 2026 FOMC meeting; general federal and state tax treatment of interest income via NerdWallet and GoBankingRates. Rate and tax figures change frequently — confirm current numbers with your lender and tax advisor before relying on them.*

*Jay Miller · NMLS #657301 · Branch NMLS #2475890 · CMG Home Loans, Honolulu · U.S. Army veteran · author of [Zero Down in Paradise: The Hawaii VA Loan Playbook for Military Homebuyers](/zero-down-in-paradise) (ISBN 979-8-9963553-0-3, [Amazon](https://www.amazon.com/dp/B0H7P83W15)). [About Jay](/about) · [NMLS Consumer Access](https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/657301).*

*Equal Housing Opportunity. Educational content only — not a commitment to lend and not an offer of credit; approvals are not guaranteed. This article does not provide tax advice; consult a qualified tax professional about your specific situation. Program terms, rates, and tax treatment change; verify current figures before making a decision.*

*Last Updated: December 2, 2026*`,
  },
];
/** All published (non-draft) articles — use this everywhere public-facing */
export const articles: Article[] = allArticles.filter((a) => !a.draft);

export function getRecentArticles(count: number): Article[] {
  return [...articles]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, count);
}

export function getArticleBySlug(slug: string): Article | undefined {
  // Allow direct URL access to draft articles (for preview), but they won't appear in listings
  return allArticles.find((a) => a.slug === slug);
}

export function getArticlesByCategory(category: string): Article[] {
  if (category === "All") return articles;
  return articles.filter((a) => a.category === category);
}

export function getFeaturedArticles(): Article[] {
  return articles
    .filter((a) => a.featured)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
