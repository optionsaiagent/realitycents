/**
 * Article-level schema metadata for JSON-LD structured data.
 * Each key is an article slug. All articles use @type "Article" (not BlogPosting)
 * because all current KB content is evergreen educational/guide material.
 */

export interface ArticleSchemaAbout {
  name: string;
  sameAs?: string;
}

export interface ArticleSchemaMeta {
  wordCount: number;
  keywords: string;
  about: ArticleSchemaAbout[];
  faqSchema?: Array<{ question: string; answer: string }>;
}

export const articleSchemaData: Record<string, ArticleSchemaMeta> = {
  "zero-down-home-buying-hawaii": {
    wordCount: 2600,
    keywords: "zero down payment Hawaii, buy home no money down Hawaii, VA loan zero down Hawaii, VA loan limit Hawaii 2026, down payment assistance Hawaii 2026, Hale Kamaaina HHFDC program, seller concessions closing costs Hawaii, FHA gift funds down payment, zero out of pocket home purchase Hawaii, VA funding fee exempt disability",
    about: [
      { name: "VA loan", sameAs: "https://en.wikipedia.org/wiki/VA_loan" },
      { name: "Down payment", sameAs: "https://en.wikipedia.org/wiki/Down_payment" },
      { name: "FHA insured loan", sameAs: "https://en.wikipedia.org/wiki/FHA_insured_loan" },
      { name: "Closing costs", sameAs: "https://en.wikipedia.org/wiki/Closing_costs" },
      { name: "Hawaii Housing Finance and Development Corporation", sameAs: "https://en.wikipedia.org/wiki/Hawaii_Housing_Finance_and_Development_Corporation" },
    ],
    faqSchema: [
      { question: "Can you really buy a home in Hawaii with zero down payment?", answer: "Yes, for eligible buyers. VA loans require no down payment, and with full entitlement there is no VA loan limit, so this works even above Honolulu County's conforming limit ($1,249,125 in 2026, $1,283,100 from January 1, 2027) if your income qualifies. USDA loans also offer zero down in eligible rural areas. For non-VA and non-USDA buyers, FHA's 3.5% minimum combined with gift funds, plus seller concessions for closing costs, can cover most or all of the cash to close." },
      { question: "Is there a maximum VA loan amount in Hawaii?", answer: "Not if you have full entitlement. Since 2020, the VA places no loan limit on borrowers with full entitlement, so the loan amount is limited only by what you qualify for. The county conforming limit ($1,249,125 for Honolulu County in 2026, $1,283,100 from January 1, 2027) only matters if you have reduced entitlement, such as an active VA loan you haven't paid off or restored." },
      { question: "What is the VA funding fee and can it be avoided?", answer: "The VA funding fee is 2.15% of the loan amount for first-time use with less than 5% down (3.3% for subsequent use). It can be financed into the loan or paid by the seller within the 4% concession allowance. Veterans receiving VA compensation for a service-connected disability are fully exempt, as are active-duty Purple Heart recipients and surviving spouses receiving DIC. As of 2026, the fee is also tax-deductible for borrowers who itemize." },
      { question: "Do I have to be active-duty military to use a VA loan?", answer: "No. VA loan eligibility extends to veterans who have separated from service (with qualifying service length), National Guard and Reserve members (with qualifying service), and eligible surviving spouses." },
      { question: "What down payment assistance programs are available in Hawaii?", answer: "The flagship program is HHFDC's Hale Kama\u02bbaina Mortgage Program, which offers below-market fixed rates (see HHFDC for current program terms: https://dbedt.hawaii.gov/hhfdc/) to eligible first-time buyers, with an optional down payment assistance loan. Note that the DPA option currently requires a 5% buyer contribution, so its main value today is the rate. County programs exist but funding varies. Programs change frequently \u2014 verify current availability with a participating lender." },
      { question: "Can I use gift money for my entire down payment?", answer: "On FHA loans, yes \u2014 your entire 3.5% down payment can come from gift funds from a family member or approved source. On conventional loans for a one-unit primary residence, the entire down payment can also come from gifts with no minimum contribution from your own funds (Fannie Mae Selling Guide B3-4.3-04). A minimum borrower contribution only applies to certain multi-unit properties and second homes." },
      { question: "What's the catch with zero-down buying?", answer: "Higher monthly payments (larger loan balance), mortgage insurance on FHA/conventional loans, the VA funding fee, and less equity cushion if the market dips. Zero down doesn't mean free \u2014 it means structuring the deal so cash doesn't leave your pocket at closing. The costs are spread over time rather than paid upfront." },
    ],
  },
  "first-lien-heloc-vs-traditional-mortgage-hawaii": {
    wordCount: 2400,
    keywords: "first lien HELOC Hawaii, offset mortgage Hawaii, daily balance mortgage calculation, sweep checking account mortgage, pay off mortgage faster Hawaii, variable rate HELOC vs fixed mortgage, home equity liquidity Hawaii, total interest paid mortgage, alternative mortgage structures Hawaii",
    about: [
      { name: "Home equity line of credit", sameAs: "https://en.wikipedia.org/wiki/Home_equity_line_of_credit" },
      { name: "Mortgage loan", sameAs: "https://en.wikipedia.org/wiki/Mortgage_loan" },
      { name: "Offset mortgage", sameAs: "https://en.wikipedia.org/wiki/Offset_mortgage" },
      { name: "Amortization calculator", sameAs: "https://en.wikipedia.org/wiki/Amortization_calculator" },
    ],
    faqSchema: [
      { question: "What is a first-lien HELOC?", answer: "It's a home equity line of credit that replaces your primary mortgage, sitting in first lien position on your home's title. Instead of a traditional amortized loan, it functions as a revolving credit line \u2014 often paired with integrated banking features and available for both purchases and refinances." },
      { question: "How does a sweep-checking account work with a mortgage?", answer: "Your income is deposited directly into an account integrated with the loan, immediately reducing the principal balance. The money remains available for bills and everyday expenses through debit card, checks, and bill pay \u2014 but until you spend it, it's lowering the balance your daily interest is calculated on." },
      { question: "How is interest calculated on a first-lien HELOC?", answer: "On products built for this strategy, interest is computed daily on the outstanding balance \u2014 often each day's ending balance \u2014 then totaled and billed monthly. This is why lowering the daily balance matters more here than on a traditional mortgage's monthly amortization schedule." },
      { question: "Is the rate fixed or variable on a first-lien HELOC?", answer: "Variable \u2014 an index plus a margin. Product features vary, so ask any specific lender about lifetime rate caps, whether the margin is fixed for the life of the loan, initial fixed-rate options, prepayment penalties, and balloon payments before you commit." },
      { question: "Can I access my equity after I pay the balance down?", answer: "Yes \u2014 that's the core liquidity advantage. Principal you pay down remains available as open credit during the draw period, subject to your credit limit. Draw period length varies significantly by product, so confirm how long yours lasts and when the available credit begins to reduce." },
      { question: "Who should avoid a first-lien HELOC?", answer: "Households without consistent positive monthly cash flow, borrowers who lack spending discipline, and anyone who needs the absolute payment certainty of a fixed-rate mortgage. The strategy only works with a genuine monthly surplus." },
      { question: "How do I find out if a first-lien HELOC makes sense for me?", answer: "Ask a licensed loan officer to run a side-by-side simulation using your actual balance, income, and spending \u2014 comparing total interest paid and payoff timeline against a traditional mortgage. That comparison, not the note rate, is the decision." },
    ],
  },
  "all-in-one-loan-simulator-example-hawaii": {
    wordCount: 2300,
    keywords: "All In One Loan simulator, CMG Interactive Comparison Simulator, All In One Loan example Hawaii, first lien HELOC condo example, All In One Loan margin, All In One Loan breakeven rate, pay off mortgage in 11 years, All In One Loan worst case pricing, SOFR margin HELOC Hawaii",
    about: [
      { name: "Home equity line of credit", sameAs: "https://en.wikipedia.org/wiki/Home_equity_line_of_credit" },
      { name: "Offset mortgage", sameAs: "https://en.wikipedia.org/wiki/Offset_mortgage" },
      { name: "SOFR", sameAs: "https://en.wikipedia.org/wiki/SOFR" },
      { name: "Amortization calculator", sameAs: "https://en.wikipedia.org/wiki/Amortization_calculator" },
    ],
    faqSchema: [
      { question: "What is CMG's Interactive Comparison Simulator?", answer: "It's the tool CMG uses to run a side-by-side comparison between the All In One Loan™ and a traditional mortgage using a household's actual income, expenses, purchase price, and rate inputs. A saved simulator key code lets anyone reload a specific scenario at allinoneloan.com and change any input to see their own numbers." },
      { question: "Why did the video use CMG's highest margin instead of a lower one?", answer: "To show the floor, not the ceiling. A 4.000% margin is worst-case pricing for this product — if the math still works out favorably there, it only improves with a lower, bought-down margin." },
      { question: "Is the All In One Loan's rate ever fixed?", answer: "No — it's a variable rate, 30-day average SOFR plus a fixed margin, resetting monthly within a floor and a lifetime cap. The margin itself is fixed for the life of the loan once chosen; only the index component moves." },
      { question: "What happens if the index rises sharply and stays there?", answer: "Modeling the index returning to its 25-year high and staying there for the life of the loan still shows meaningfully less total interest than a comparable fixed-rate loan, though the payoff timeline stretches out. A lifetime cap sets the hard limit past which the rate cannot climb further." },
      { question: "Couldn't I get the same result by paying extra on a fixed-rate loan?", answer: "Possibly, if you send your entire monthly surplus to principal every month for more than a decade, and especially if your fixed rate is low. The trade-offs: money paid into a fixed loan can't be reached again without selling or taking out a new loan, a lower rate later requires a paid refinance, and the result depends on making a large extra payment every month rather than happening automatically as you earn and spend." },
      { question: "Who should not consider this loan?", answer: "Households without consistent positive monthly cash flow, anyone who would treat open credit access as spending money, and borrowers who need the absolute payment certainty of a fixed rate regardless of the math." },
    ],
  },
  "seller-concessions-closing-costs-hawaii": {
    wordCount: 2400,
    keywords: "seller concessions Hawaii, seller credits closing costs Hawaii, VA loan seller pays closing costs, how to get seller to pay closing costs Hawaii, seller concession limits VA FHA conventional, zero out of pocket VA loan Hawaii, Oahu condo buyer market 2026, Hawaii closing costs negotiation, military buyer zero closing costs Hawaii",
    about: [
      { name: "Closing costs", sameAs: "https://en.wikipedia.org/wiki/Closing_costs" },
      { name: "VA loan", sameAs: "https://en.wikipedia.org/wiki/VA_loan" },
      { name: "FHA insured loan", sameAs: "https://en.wikipedia.org/wiki/FHA_insured_loan" },
      { name: "Conventional mortgage", sameAs: "https://en.wikipedia.org/wiki/Conventional_mortgage" },
      { name: "Real estate appraisal", sameAs: "https://en.wikipedia.org/wiki/Real_estate_appraisal" },
    ],
    faqSchema: [
      { question: "Can seller concessions be used for the down payment in Hawaii?", answer: "No. Seller concessions can only be used for closing costs, prepaid items (taxes and insurance), discount points, and the VA funding fee. You must still provide your own down payment — unless you are using a 0% down VA loan, which requires no down payment at all." },
      { question: "What is the maximum seller concession on a VA loan?", answer: "On a VA loan, the seller can pay ALL of the buyer's normal closing costs with no limit. On top of that, the seller can contribute up to 4% of the property's reasonable value in additional concessions covering the VA funding fee, prepaids, discount points, and even buyer debts. This means a VA buyer can potentially close with zero out-of-pocket costs." },
      { question: "What happens if the seller credit exceeds my actual closing costs?", answer: "You cannot receive cash back at closing. If your closing costs total $15,000 and the seller agreed to a $20,000 credit, the remaining $5,000 must be applied to discount points (to buy down your interest rate) or the credit must be reduced to match your actual costs." },
      { question: "Does asking for seller concessions make my offer weaker?", answer: "It depends on the market. In a multiple-offer situation, a clean offer with no concession request is stronger. But in today's Oahu condo market where inventory is rising and properties are sitting longer, a full-price offer with a reasonable seller credit is often accepted without pushback. The key is structuring it so the seller's net proceeds remain competitive." },
      { question: "Do seller concessions affect the home appraisal?", answer: "Appraisers note seller concessions in their report and may adjust comparable sales that also included concessions. The property must still justify the gross purchase price based on comparable sales. Large concessions above 3-6% may receive additional scrutiny from the appraiser." },
    ],
  },
  "dti-killing-hawaii-mortgage-applications": {
    wordCount: 2200,
    keywords: "DTI ratio mortgage Hawaii, debt-to-income Hawaii, HOA fees mortgage qualification Hawaii, PITIA Hawaii condo, student loans mortgage DTI, VA residual income Hawaii, DTI creep escrow, how to lower DTI Hawaii, FHA DTI limits, conventional DTI limits Hawaii, Fannie Mae Freddie Mac student loans",
    about: [
      { name: "Debt-to-income ratio", sameAs: "https://en.wikipedia.org/wiki/Debt-to-income_ratio" },
      { name: "Mortgage loan", sameAs: "https://en.wikipedia.org/wiki/Mortgage_loan" },
      { name: "FHA insured loan", sameAs: "https://en.wikipedia.org/wiki/FHA_insured_loan" },
      { name: "VA loan", sameAs: "https://en.wikipedia.org/wiki/VA_loan" },
      { name: "Homeowner association", sameAs: "https://en.wikipedia.org/wiki/Homeowner_association" },
    ],
    faqSchema: [
      { question: "What is debt-to-income ratio (DTI)?", answer: "DTI is your total monthly debt obligations divided by your gross monthly income. Lenders use it to determine how much mortgage payment you can handle. In Hawaii, where home prices push most buyers near program limits, DTI is often the deciding factor in qualification." },
      { question: "What counts toward my DTI?", answer: "Your proposed full housing payment (PITIA \u2014 principal, interest, taxes, insurance, and association/HOA fees) plus all recurring monthly obligations: car loans, student loans, minimum credit card payments, personal loans, and co-signed debts. It does not include utilities, groceries, or subscriptions." },
      { question: "How do student loans affect my DTI in Hawaii?", answer: "It depends entirely on your loan program and documentation. Conventional (Fannie Mae) may count $0 for a documented IDR plan, while the same loan in deferment counts at 1% of the balance. FHA uses 0.5% if the payment is $0. VA can exclude deferred loans entirely under certain conditions. The program you choose can swing your DTI by hundreds of dollars per month." },
      { question: "What is the maximum DTI for a mortgage?", answer: "Conventional loans cap at 50% (Fannie Mae DU). FHA can approve up to 56.99% with strong compensating factors. VA has no hard DTI cap \u2014 it underwrites to residual income instead. The right program choice depends on your full financial picture." },
      { question: "Why do HOA fees matter so much for Hawaii condos?", answer: "Because HOA/maintenance fees are included in your PITIA and directly increase your DTI. In Hawaii, condo maintenance fees commonly range from $400 to $1,800+ per month. A $600/month difference in fees has roughly the same qualification impact as adding $100,000 to your loan amount." },
      { question: "How can I lower my DTI before buying?", answer: "Focus on eliminating monthly payments, not just reducing balances. Pay off small debts with fixed payments (credit cards, personal loans). Document IDR student loan payments. Remove co-signed debts by proving 12 months of payments by the other party. And choose the loan program that calculates your specific debts most favorably." },
    ],
  },
  "first-time-homebuyer-guide-hawaii": {
    wordCount: 2200,
    keywords: "first-time homebuyer Hawaii, buying a home in Honolulu, Hawaii first-time buyer programs, down payment assistance Hawaii, FHA loan Hawaii",
    about: [
      { name: "First-time home buyer", sameAs: "https://en.wikipedia.org/wiki/First-time_home_buyer" },
      { name: "Mortgage loan", sameAs: "https://en.wikipedia.org/wiki/Mortgage_loan" },
    ],
    faqSchema: [
      { question: "What is the first step to buying your first home in Hawaii?", answer: "Getting pre-approved for a mortgage is the first step. A pre-approval sets your budget and shows sellers you are a serious, qualified buyer, which can give you an edge in multiple-offer situations. Gather two years of tax returns, recent pay stubs, two months of bank statements and employment verification before you start. The pre-approval process typically takes 1 to 3 business days." },
      { question: "How much down payment does a first-time homebuyer need in Hawaii?", answer: "Many first-time buyer programs allow 3% to 5% down. On a $600,000 home that is $18,000 to $30,000, compared with $120,000 at 20% down. FHA loans allow 3.5% down, Conventional 97 loans allow 3% down for first-time buyers with good credit, and eligible veterans with full VA entitlement can buy with $0 down, subject to lender approval. Plan for closing costs of 2% to 5% as well." },
      { question: "What credit score do I need to buy a house in Hawaii?", answer: "Aim for a credit score of 680 or higher for the most favorable conventional loan pricing. FHA loans may accept scores as low as 580 with a 3.5% down payment. Most lenders also prefer a debt-to-income ratio of 43% or lower, which you calculate by dividing your total monthly debt payments by your gross monthly income. Review your credit reports from all three bureaus and dispute any errors." },
      { question: "What is the FHA loan limit in Honolulu?", answer: "The FHA loan limit for Honolulu County is $828,000 for a one-unit home or condo in both 2026 and 2027. That is below the conforming loan limit, which is $1,249,125 for 2026 and $1,283,100 from January 1, 2027. FHA financing fits many entry-level Oahu condos but not the whole market, and it is popular with first-time buyers because of its lower credit score requirements." },
    ],
  },
  "va-loans-hawaii-military": {
    wordCount: 2657,
    keywords: "how to buy a house in Hawaii with a VA loan, VA loan zero down Hawaii, VA loan Hawaii, VA home loan Honolulu, military home buying Hawaii, VA loan limits 2026, VA funding fee 2026",
    about: [
      { name: "VA loan", sameAs: "https://en.wikipedia.org/wiki/VA_loan" },
      { name: "United States Department of Veterans Affairs", sameAs: "https://en.wikipedia.org/wiki/United_States_Department_of_Veterans_Affairs" },
    ],
    faqSchema: [
      { question: "How do I buy a house in Hawaii with a VA loan and zero down?", answer: "Get a Certificate of Eligibility, then get pre-approved by a Hawaii VA lender such as Jay Miller, Sales Manager and Certified Mortgage Advisor at CMG Home Loans in Honolulu (NMLS #657301), an Army veteran and author of Zero Down in Paradise. Before you shop, build Hawaii's extra costs into your pre-approval: homeowners and hurricane insurance, flood insurance in a flood zone, lava-zone insurance for Big Island homes in lava zones 1 and 2, condo association (HOA/AOAO) dues, and the 2.15% first-use funding fee unless you're exempt." },
      { question: "Can I buy a home in Hawaii with $0 down using a VA loan?", answer: "Yes, if you have full entitlement and qualify; with full entitlement there is no VA loan limit. With reduced entitlement, your $0-down ceiling is figured from the county conforming limit ($1,283,100 in Honolulu County from January 1, 2027; $1,249,125 in 2026) and the entitlement you already have in use." },
      { question: "What extra costs should I budget for a VA purchase in Hawaii?", answer: "Homeowners and hurricane insurance, flood insurance if the home is in a FEMA flood zone, condo HOA/AOAO dues (which count in your debt-to-income ratio), property tax, closing costs, and the VA funding fee unless you are exempt. On the Big Island, homes in lava zones 1 and 2 also raise insurance and financing issues." },
      { question: "Is there PMI on a VA loan?", answer: "No. A one-time funding fee (2.15% on first use with $0 down) takes its place; it can be financed and is waived for veterans receiving VA disability compensation." },
      { question: "Does BAH count?", answer: "Yes, when it is on your LES and expected to continue, and many lenders gross it up by up to 25% because it is tax-free." },
      { question: "Can I use a VA loan on a Hawaii condo?", answer: "Yes, if the project is VA-approved; check the directory, or have your lender submit the building." },
      { question: "Can a VA loan be used on leasehold property?", answer: "Rarely in practice. Leasehold is a small share of the market, the low prices are the tell, and most VA buyers stick with fee simple." },
      { question: "Do the VA rules differ on Maui, Kauai, or the Big Island?", answer: "No, the VA rules are the same statewide. Costs differ by county, lava zones 1 and 2 matter only on the Big Island, and with reduced entitlement Maui's county limit is higher at $1,299,500." },
      { question: "How long does a VA purchase take in Hawaii?", answer: "Typically 30–45 days from accepted offer to closing, about the same as a conventional loan when the front-end work is done." },
      { question: "Can I use my VA loan more than once?", answer: "Yes, with restored or remaining entitlement. See the second VA loan strategy and VA house hacking in Hawaii." },
    ],
  },
  "fha-loans-hawaii-explained": {
    wordCount: 1800,
    keywords: "FHA loan Hawaii, FHA loan limits Honolulu, FHA mortgage Oahu, low down payment Hawaii, FHA condo approval Hawaii",
    about: [
      { name: "FHA insured loan", sameAs: "https://en.wikipedia.org/wiki/FHA_insured_loan" },
      { name: "Federal Housing Administration", sameAs: "https://en.wikipedia.org/wiki/Federal_Housing_Administration" },
    ],
    faqSchema: [
      { question: "What is an FHA loan?", answer: "An FHA loan is a mortgage insured by the Federal Housing Administration. FHA loans are popular for first-time homebuyers because they require a lower down payment (3.5% with a 580+ credit score) and are more flexible with credit requirements than conventional loans." },
      // Honolulu 1-unit and condo FHA $828,000 — keep in sync with HONOLULU_FHA_LIMIT_2026 in constants.ts
      { question: "What are the FHA loan limits in Hawaii?", answer: "The FHA loan limit for a single-family home in Honolulu County is $828,000 in both 2026 and 2027. For condos, the single-unit limit is the same $828,000. That is below the conforming limit ($1,249,125 in 2026, $1,283,100 from January 1, 2027), so with 3.5% down an FHA purchase in Honolulu tops out around $858,000; above that, buyers need conventional, VA, or jumbo. Other 1-unit limits: Maui and Kalawao $1,299,500 in both years, Kauai $1,110,900 in 2026 and $1,121,250 in 2027, and Hawaii County $586,500 in 2026 and $638,250 in 2027. The national floor is $541,287 for 2026 and $556,010 for 2027." },
      { question: "Can I use an FHA loan to buy a condo in Hawaii?", answer: "Yes, FHA loans can be used for condo purchases in Hawaii, but the condo project must be FHA-approved. Your lender can verify FHA approval status. Most Honolulu condo buildings are FHA-approved, but it's important to check before making an offer." }
    ],
  },
  "conventional-loans-hawaii": {
    wordCount: 1800,
    keywords: "conventional loan Hawaii, conforming loan limits Honolulu 2026, Fannie Mae Freddie Mac Hawaii, conventional mortgage Oahu, PMI Hawaii",
    about: [
      { name: "Conventional mortgage", sameAs: "https://en.wikipedia.org/wiki/Conventional_mortgage" },
      { name: "Conforming loan", sameAs: "https://en.wikipedia.org/wiki/Conforming_loan" },
    ],
    faqSchema: [
      { question: "What is a conventional loan?", answer: "A conventional loan is a mortgage not insured or guaranteed by the government. Conventional loans are offered by banks, credit unions, and mortgage companies. They typically require a higher credit score and larger down payment than FHA or VA loans, but offer competitive interest rates for well-qualified borrowers." },
      { question: "What is the conforming loan limit in Hawaii?", answer: "From January 1, 2027, the conforming loan limit for a single-family home in Honolulu County is $1,283,100, up from $1,249,125 in 2026. Loans above this limit are considered jumbo loans and have different qualification requirements. Hawaii's limit is 1.5 times the national baseline ($855,400 for 2027, $832,750 for 2026) because it's a high-cost state." },
      { question: "How much down payment do I need for a conventional loan in Hawaii?", answer: "Conventional loans typically require a minimum down payment of 3-5% for first-time buyers, though some lenders offer 3% down programs. With 20% down, you avoid PMI (private mortgage insurance). Down payment requirements vary based on credit score, debt-to-income ratio, and property type." }
    ],
  },
  "jumbo-loans-hawaii-luxury": {
    wordCount: 1800,
    keywords: "jumbo loan Hawaii, jumbo mortgage Honolulu, luxury home financing Oahu, non-conforming loan Hawaii, high-value property Hawaii",
    about: [
      { name: "Jumbo mortgage", sameAs: "https://en.wikipedia.org/wiki/Jumbo_mortgage" },
      { name: "Real estate in Hawaii" },
    ],
    faqSchema: [
      { question: "What loan amount counts as a jumbo loan in Hawaii?", answer: "Any loan above the conforming loan limit is a jumbo loan. For a one-unit home in Honolulu, Kauai and Hawaii counties, that limit is $1,249,125 for 2026 and $1,283,100 from January 1, 2027. In Maui and Kalawao counties it is $1,299,500 in both years. What matters is the loan amount: if your purchase requires a loan above the limit, you need jumbo financing." },
      { question: "What credit score and down payment do you need for a jumbo loan in Hawaii?", answer: "Most lenders require a credit score of 700 or above for a jumbo loan, with the most favorable rates typically reserved for 740 and above. A down payment of 10% to 20% is standard, though some programs go as low as 5% for well-qualified borrowers. Lenders also typically expect a debt-to-income ratio of 43% or lower and cash reserves equal to 6 to 12 months of mortgage payments." },
      { question: "Are jumbo loan rates higher than conforming loan rates?", answer: "Not necessarily. Jumbo loan rates are often competitive with conforming rates and are sometimes lower. The reason is that jumbo borrowers tend to be lower-risk, with excellent credit, substantial assets and stable income. Not all lenders offer competitive jumbo products, and the most favorable rates are typically reserved for credit scores of 740 and above." },
      { question: "How can I avoid a jumbo loan when buying a home in Hawaii?", answer: "One option is a piggyback structure. You combine a conforming first mortgage with a smaller second mortgage, such as a HELOC, so the first loan stays out of jumbo territory. This can sometimes result in better overall terms than a single jumbo loan. It does not work out better in every case, so compare both structures side by side with your lender." },
    ],
  },
  "credit-tips-mortgage-approval": {
    wordCount: 1500,
    keywords: "credit score mortgage, credit tips home buying, improve credit for mortgage, credit mistakes to avoid, mortgage approval credit score",
    about: [
      { name: "Credit score", sameAs: "https://en.wikipedia.org/wiki/Credit_score" },
      { name: "Mortgage underwriting" },
    ],
    faqSchema: [
      { question: "Can I buy a car or furniture on credit while I am in escrow on a home in Hawaii?", answer: "No, wait until after closing. Lenders pull your credit again just before closing, and new debt raises your debt-to-income ratio and can lower your credit score. That combination can disqualify you from the loan you were already approved for, even if you can afford the payment. Hold off on any large purchase on credit from pre-approval until you have the keys." },
      { question: "Should I open or close a credit card before closing on a house?", answer: "No, do neither. Opening a new card, including a store card, creates a hard inquiry that lowers your score and changes your credit utilization. Closing an old account reduces your total available credit, which can raise your utilization ratio and shorten your credit history. Keep your accounts exactly as they are from pre-approval through closing." },
      { question: "Should I pay off old collections before applying for a mortgage?", answer: "Not without talking to your mortgage lender first. A payment on an old collection updates its last-activity date, which can make the negative item look more recent to scoring models and temporarily lower your score. Your lender can advise on the approach, and sometimes it is better to leave old collections alone until after closing." },
      { question: "How can I improve my credit score before buying a home in Hawaii?", answer: "Check your credit reports regularly and dispute any errors or unauthorized accounts through the credit bureaus. Correcting errors is one of the fastest legitimate ways to improve your score. Free credit monitoring through your bank can help you spot problems early. Once you are pre-approved, keep your credit profile stable and ask your lender before any financial move that could affect it." },
    ],
  },
  "down-payment-assistance-hawaii": {
    wordCount: 1500,
    keywords: "down payment assistance Hawaii, HHFDC programs, Hawaii first-time buyer grants, low down payment Hawaii, USDA loan Hawaii",
    about: [
      { name: "Down payment", sameAs: "https://en.wikipedia.org/wiki/Down_payment" },
      { name: "Hawaii Housing Finance and Development Corporation" },
    ],
    faqSchema: [
      { question: "How much down payment assistance can I get in Honolulu?", answer: "Up to $40,000. The City and County of Honolulu down payment loan program provides eligible applicants a zero-fee, zero-interest loan with a 20-year term. You must be a first-time homebuyer or not have owned a home in the past 3 years, meet income limits, buy a home within the City and County of Honolulu, and complete a homebuyer education course." },
      { question: "Does Hawaii have a state down payment assistance program?", answer: "Yes. The Hawaii Housing Finance and Development Corporation, or HHFDC, offers a mortgage program for eligible Hawaii residents with fixed interest rates below conventional market rates and optional down payment assistance in the form of a second mortgage. Income limits are based on area median income, and the program is open to first-time and repeat buyers who meet the income requirements." },
      { question: "Can I buy a home in Hawaii with no down payment?", answer: "Yes, if you are eligible for a VA or USDA loan. Both offer 100% financing, meaning no down payment at all. VA loans are available to veterans, active-duty service members and eligible spouses. USDA loans are available for properties in designated rural areas of Hawaii. Other buyers typically need a down payment, which assistance programs or gift funds may help cover." },
      { question: "Can you combine down payment assistance programs in Hawaii?", answer: "Yes, where the programs allow it. One example is using HHFDC financing together with a Honolulu down payment loan. Many programs require a homebuyer education course, so complete it early. Because the available programs change regularly, confirm current options and your eligibility with a lender experienced in Hawaii assistance programs before you count on a specific amount." },
    ],
  },
  "gift-funds-home-purchase": {
    wordCount: 1200,
    keywords: "gift funds mortgage, gift letter home purchase, family gift down payment, FHA gift funds rules, VA gift funds rules Hawaii",
    about: [
      { name: "Down payment", sameAs: "https://en.wikipedia.org/wiki/Down_payment" },
      { name: "Mortgage loan", sameAs: "https://en.wikipedia.org/wiki/Mortgage_loan" },
    ],
    faqSchema: [
      { question: "Can I use gift money for a down payment on a house in Hawaii?", answer: "Yes, gift funds are acceptable on most loan types. FHA loans allow a gift to cover 100% of the 3.5% down payment. Conventional loans allow gift funds toward the down payment, and many programs now allow the down payment to be entirely gifted. VA loans require no down payment, so gifts are less commonly needed but can be used for closing costs." },
      { question: "Who is allowed to give gift funds for a mortgage?", answer: "It depends on the loan type. For a conventional loan, the gift must come from a family member, domestic partner or fiancé. FHA loans accept gifts from family members, employers, labor unions, close friends with a documented interest, and charitable organizations. VA loans have fewer restrictions on who can give. Do not accept a gift from a source your loan type does not allow." },
      { question: "What needs to be in a mortgage gift letter?", answer: "A gift letter must include the donor's name, address and relationship to you, the dollar amount of the gift, a statement that no repayment is expected, the property address, the donor's signature and the date. Your lender will provide a template, and both the donor and the borrower should sign it. Complete the letter before the funds are transferred." },
      { question: "When should gift funds be deposited before I apply for a mortgage?", answer: "If possible, at least one full bank statement cycle before you apply. That creates a cleaner paper trail and can simplify underwriting. Use a check or wire transfer, never cash, and do not mix the gift with other large deposits. Lenders typically ask for the donor's statement showing the withdrawal, your statement showing the deposit, and a copy of the check or wire confirmation." },
    ],
  },
  "escrow-process-hawaii": {
    wordCount: 1500,
    keywords: "escrow process Hawaii, Hawaii escrow timeline, escrow company Honolulu, closing process Hawaii, title insurance Hawaii",
    about: [
      { name: "Escrow", sameAs: "https://en.wikipedia.org/wiki/Escrow" },
      { name: "Title insurance", sameAs: "https://en.wikipedia.org/wiki/Title_insurance" },
    ],
    faqSchema: [
      { question: "How long does escrow take in Hawaii?", answer: "A typical Hawaii escrow runs 30 to 45 days from accepted offer to closing. Escrow opens and your earnest money deposit is delivered in the first few days, inspections generally happen within the first two weeks, and loan processing and the appraisal run through about week three. Final loan approval and closing documents follow, then signing and recording." },
      { question: "Do you need an attorney to close on a house in Hawaii?", answer: "No. Hawaii uses licensed escrow companies rather than attorneys for real estate closings. The escrow company is a neutral third party that holds funds, documents and instructions from both buyer and seller until every condition of the purchase contract is met. The escrow officer coordinates the entire closing, including the settlement statement and recording." },
      { question: "How much are closing costs in Hawaii?", answer: "Typical closing costs in Hawaii range from 2% to 5% of the purchase price. They include escrow fees, which are split between buyer and seller, plus title insurance, recording fees, transfer taxes, prorated property taxes and lender fees. Your lender provides a Closing Disclosure listing every cost at least three business days before you sign." },
      { question: "When do you get the keys after signing closing documents in Hawaii?", answer: "Typically two full business days after signing. In Hawaii, signing and closing do not happen on the same day as they do in many mainland states. The gap allows time for the documents to be recorded with the Bureau of Conveyances. Once recording is complete, funds are disbursed and the keys are transferred to you." },
    ],
  },
  "leasehold-vs-fee-simple-hawaii": {
    wordCount: 800,
    keywords: "leasehold vs fee simple Hawaii, should I buy a leasehold condo in Hawaii, leasehold condo Oahu, why are leasehold condos cheap, leasehold VA loan Hawaii, leasehold mortgage Hawaii",
    about: [
      { name: "Leasehold estate", sameAs: "https://en.wikipedia.org/wiki/Leasehold_estate" },
      { name: "Fee simple", sameAs: "https://en.wikipedia.org/wiki/Fee_simple" },
    ],
    faqSchema: [
      { question: "Why are leasehold condos in Hawaii so cheap?", answer: "Because you are buying the unit but not the land. The land is leased, the lease has an end date, and you pay lease rent on top of your mortgage and maintenance fees. As the remaining term gets shorter, fewer lenders will finance the unit and fewer buyers can purchase it, so the price is far below a comparable fee simple condo." },
      { question: "Can I buy a leasehold condo in Hawaii with a VA loan?", answer: "In practice, almost never. Leasehold is very rarely workable with VA financing, so VA buyers should plan on fee simple property. For a condo, the project also needs to be on the VA's approved list." },
      { question: "Can you get a mortgage on a leasehold property on Oahu?", answer: "Sometimes, with limits. In most cases a leasehold purchase on Oahu can only be financed with a shorter-term conventional fixed loan. When fewer than 15 years remain before the lease expires, it is typically an all-cash purchase." },
      { question: "How do I tell whether a Hawaii listing is leasehold or fee simple?", answer: "Look at the land tenure line on the listing: FS means fee simple and LH means leasehold. If it is leasehold, ask your agent for the lease expiration date and the current lease rent before you spend any more time on it." },
      { question: "What happens when a leasehold ends?", answer: "The unit goes back to the landowner unless the lease is extended or the owners are offered the chance to buy the fee. That end date is the reason leasehold units sell at a steep discount and the reason most buyers are better off with fee simple." },
    ],
  },
  "hoa-considerations-hawaii-condos": {
    wordCount: 1500,
    keywords: "HOA Hawaii condo, condo HOA fees Honolulu, Hawaii condo warrantability, Fannie Mae condo approval, condo buying tips Hawaii",
    about: [
      { name: "Homeowner association", sameAs: "https://en.wikipedia.org/wiki/Homeowner_association" },
      { name: "Condominium", sameAs: "https://en.wikipedia.org/wiki/Condominium" },
    ],
    faqSchema: [
      { question: "Do HOA fees affect how much mortgage I can qualify for in Hawaii?", answer: "Yes. Your lender includes the monthly HOA fee in your debt-to-income calculation, so a $600 monthly fee has the same effect on your qualification as $600 of other monthly debt. Fees for Hawaii condos range from a few hundred dollars to over $1,000 a month for luxury buildings, so build the fee into your budget from the start." },
      { question: "Why would a lender refuse to finance a condo in Hawaii?", answer: "A lender can decline a condo loan because of problems with the association itself, since the HOA is reviewed as part of mortgage approval. Examples include more than 15% of units behind on dues, pending litigation, inadequate insurance coverage, a single entity owning too many units, and, for FHA or VA loans, a building that lacks FHA or VA approval." },
      { question: "What is a special assessment on a Hawaii condo?", answer: "A special assessment is a one-time charge the HOA levies for unexpected or major expenses that the reserve fund does not cover. In Hawaii these can include building envelope repairs from salt air corrosion, plumbing system replacements and post-storm repairs. Assessments can run into thousands or tens of thousands of dollars, and underfunded reserves make them more likely." },
      { question: "What HOA documents should I review before buying a condo in Hawaii?", answer: "Review the Declaration of Condominium Property Regime, the bylaws, recent board meeting minutes, the current operating budget, the reserve study, and any pending or recent special assessments. Look for underfunded reserves, a high share of owners behind on dues, pending lawsuits, and rules on rentals, pets or renovations that you could not live with." },
    ],
  },
  "home-inspection-tips-hawaii": {
    wordCount: 1500,
    keywords: "home inspection Hawaii, Hawaii home inspection checklist, termite inspection Oahu, property inspection tips, Hawaii home buying inspection",
    about: [
      { name: "Home inspection", sameAs: "https://en.wikipedia.org/wiki/Home_inspection" },
      { name: "Termite", sameAs: "https://en.wikipedia.org/wiki/Termite" },
    ],
    faqSchema: [
      { question: "Do I need a termite inspection when buying a house in Hawaii?", answer: "Yes. Both drywood and subterranean termites are prevalent in Hawaii, and the damage can be extensive and expensive to repair, so a professional termite inspection is essential for any purchase. The inspection should look for active infestations, past damage and repairs, and treatment history. Ask whether the home has an ongoing termite treatment contract and whether it is transferable." },
      { question: "What do lava zones mean when buying a home on the Big Island?", answer: "Big Island properties are categorized into lava zones 1 through 9 based on the likelihood of lava flow. Zone 1 carries the highest risk and Zone 9 the lowest. The zone affects insurance availability and cost as well as property values, so find out which zone a property is in and what that means before you commit to buying it." },
      { question: "What does a home inspection cover in Hawaii?", answer: "A general home inspection covers the structure and foundation, roof condition and remaining life, electrical, plumbing, HVAC, windows and doors, and the interior and exterior. In Hawaii, pay extra attention to moisture intrusion and mold: musty odors, visible mold, water stains and poor bathroom ventilation. If mold is suspected, a specialized mold inspection with air quality testing may be warranted." },
      { question: "What should I check on a home near the ocean in Hawaii?", answer: "Check for salt air corrosion, wind resistance and flood zone status. Salt air can corrode roofing, railings, structural metal, electrical panels, HVAC equipment and plumbing fixtures. Have the inspector look at the roof's wind resistance, hurricane clips or straps, and window and door impact resistance. Look up the property on the FEMA flood maps, because flood insurance can be a significant added expense." },
    ],
  },
  "mortgage-pre-approval-process": {
    wordCount: 1500,
    keywords: "mortgage pre-approval, pre-approval process Hawaii, pre-approval vs pre-qualification, mortgage pre-approval documents, get pre-approved Honolulu",
    about: [
      { name: "Pre-approval", sameAs: "https://en.wikipedia.org/wiki/Pre-approval" },
      { name: "Mortgage loan", sameAs: "https://en.wikipedia.org/wiki/Mortgage_loan" },
    ],
    faqSchema: [
      { question: "What is the difference between pre-qualification and pre-approval?", answer: "Pre-qualification is a quick, informal estimate of what you might borrow, based on financial information you report yourself, and it carries little weight with sellers. Pre-approval is a thorough review of your actual financial documents by a lender that results in a conditional commitment to lend a specific amount. In Hawaii's competitive market, sellers want to see a pre-approval." },
      { question: "What documents do I need for a mortgage pre-approval in Hawaii?", answer: "You need two years of federal tax returns with all pages and schedules, W-2s or 1099s for the past two years, pay stubs covering at least 30 days, the last two months of bank statements, investment and retirement account statements, and a valid government-issued ID. If you are self-employed, add profit and loss statements and business tax returns." },
      { question: "How long is a mortgage pre-approval letter good for?", answer: "Most pre-approval letters are valid for 60 to 90 days. If yours expires before you find a home, your lender can usually update it quickly, as long as your financial situation has not changed significantly. Getting the original pre-approval typically takes 1 to 3 business days, and having your documents ready can speed that up." },
      { question: "Does getting pre-approved by more than one lender hurt my credit score?", answer: "Typically no, as long as you shop within a short window. Credit inquiries for mortgage purposes made within a 14 to 45 day window, depending on the scoring model, count as a single inquiry. That means you can get pre-approved by multiple lenders to compare offers without each application counting separately against your score." },
    ],
  },
  "understanding-closing-costs-hawaii": {
    wordCount: 1500,
    keywords: "closing costs Hawaii, Hawaii closing costs breakdown, escrow fees Honolulu, title insurance Hawaii, buyer closing costs Oahu",
    about: [
      { name: "Closing costs", sameAs: "https://en.wikipedia.org/wiki/Closing_costs" },
      { name: "Escrow", sameAs: "https://en.wikipedia.org/wiki/Escrow" },
    ],
    faqSchema: [
      { question: "How much are closing costs in Hawaii?", answer: "Closing costs in Hawaii typically range from 2% to 5% of the purchase price, paid in addition to your down payment. A common rule of thumb is to budget 3% to 4%. On a $700,000 home, that works out to $21,000 to $28,000. Keep this money set aside separately from your down payment funds so closing goes smoothly." },
      { question: "What fees are included in closing costs when you buy a home in Hawaii?", answer: "Closing costs fall into four groups: lender fees, title and escrow fees, government fees and prepaid items. Lender fees include an origination fee, typically 0.5% to 1% of the loan amount, plus appraisal, credit report, underwriting and processing fees. Title and escrow fees cover the title search, title insurance and escrow. Prepaid items include prorated property taxes, the first year of homeowner's insurance, prorated HOA dues and prepaid interest." },
      { question: "How can I lower my closing costs on a Hawaii home purchase?", answer: "You have four main ways to reduce closing costs. Negotiate seller credits, since in some market conditions sellers may agree to pay a portion. Get Loan Estimates from multiple lenders and compare their fees. Ask about lender credits, where you accept a slightly higher interest rate in exchange for the lender covering some costs. Look into closing cost assistance programs offered through HHFDC and other organizations." },
      { question: "When do I receive the Closing Disclosure before I sign?", answer: "Your lender must provide the Closing Disclosure at least three business days before your signing date. It details every cost associated with your loan. Review it carefully and compare it with the Loan Estimate you received when you applied. If anything looks different or unclear, ask your lender to explain it before you sign." },
    ],
  },
  "refinancing-hawaii-homeowners": {
    wordCount: 1500,
    keywords: "refinance Hawaii, refinancing mortgage Honolulu, cash-out refinance Hawaii, rate-and-term refinance, when to refinance Hawaii",
    about: [
      { name: "Refinancing", sameAs: "https://en.wikipedia.org/wiki/Refinancing" },
      { name: "Mortgage loan", sameAs: "https://en.wikipedia.org/wiki/Mortgage_loan" },
    ],
    faqSchema: [
      { question: "How much does my rate need to drop before refinancing is worth it?", answer: "The classic rule of thumb is a rate reduction of at least 0.5 to 0.75 of a percentage point, but the break-even point matters more. Divide your total closing costs by your monthly savings. If refinancing costs $8,000 and saves $200 a month, you break even in 40 months. If you plan to stay longer than that, refinancing likely makes financial sense." },
      { question: "How much does it cost to refinance a mortgage in Hawaii?", answer: "Refinancing typically costs 2% to 3% of the loan amount. Because Hawaii property values are high, that can be a substantial sum in absolute dollars, though the potential savings are larger too. Appraisal costs may be higher for unique Hawaii properties, and title insurance rates are based on the loan amount. Compare offers from your current lender and at least two others." },
      { question: "What is the difference between a rate-and-term, cash-out and streamline refinance?", answer: "A rate-and-term refinance replaces your mortgage with a new one at a different rate, term or both, usually to lower the payment or pay off the home faster. A cash-out refinance borrows more than you owe and gives you the difference in cash. A streamline refinance, available for FHA and VA loans, uses simplified underwriting and less documentation for borrowers who are current on their loans." },
      { question: "Is a cash-out refinance a good idea for Hawaii homeowners?", answer: "Only when the cash improves your financial position. A cash-out refinance lets you borrow more than you owe and take the difference in cash, and Hawaii's appreciation has given many owners significant equity. Suitable uses include high-return home improvements or consolidating high-interest debt. Be cautious about treating your home as an ATM for other spending." },
    ],
  },
  "hawaii-condo-insurance-crisis": {
    wordCount: 2800,
    keywords: "Hawaii condo insurance crisis, condo insurance Honolulu 2026, special assessment Hawaii, master policy condo Hawaii, insurance costs Oahu condos",
    about: [
      { name: "Condominium", sameAs: "https://en.wikipedia.org/wiki/Condominium" },
      { name: "Insurance", sameAs: "https://en.wikipedia.org/wiki/Insurance" },
    ],
    faqSchema: [
      { question: "Why is condo insurance so expensive in Hawaii?", answer: "Four factors are driving it. Global reinsurance prices have surged since 2022, and Hawaii's small, isolated market is especially sensitive to them. Insurers repriced risk across the islands after the August 2023 Maui wildfires. Several major carriers reduced their Hawaii exposure or stopped writing new condo master policies. Many older buildings from the 1960s and 1970s have deferred maintenance, which insurers treat as higher risk." },
      { question: "Can I get a mortgage on a Hawaii condo that does not have full insurance coverage?", answer: "It may be difficult or impossible with a conventional loan. Fannie Mae and Freddie Mac require the building's master policy to provide 100% replacement cost coverage. When a building falls short, lenders cannot sell those mortgages on the secondary market, so they either stop lending in the building or impose significantly stricter terms. Ask your lender whether the building is approved for conventional, FHA or VA financing." },
      { question: "What does SB 1044 do for Hawaii condo buildings?", answer: "SB 1044, enacted July 7, 2025, creates state backstops for condo insurance. It lets the Hawaii Property Insurance Association write non-hurricane property coverage for eligible condo buildings, limited to 60 months per building. It reactivated the Hawaii Hurricane Relief Fund to offer hurricane policies to high-rise condos. It also created a Condominium Loan Program for repairs such as pipe replacement, fire sprinklers and roofing." },
      { question: "What insurance documents should I review before buying a condo in Hawaii?", answer: "Request the building's master insurance policy and current Certificate of Insurance before you make an offer, and verify that the building carries 100% replacement cost coverage. Check whether the master policy is bare walls-in or all-in, since that determines how much HO-6 coverage you need. Also review the association's operating budget, reserve study and recent meeting minutes, and ask about pending or recent special assessments." },
    ],
  },
  "how-lenders-calculate-income": {
    wordCount: 2500,
    keywords: "how lenders calculate income, mortgage income calculation, DTI ratio mortgage, self-employed mortgage income, W-2 income mortgage qualification",
    about: [
      { name: "Debt-to-income ratio", sameAs: "https://en.wikipedia.org/wiki/Debt-to-income_ratio" },
      { name: "Mortgage underwriting" },
    ],
    faqSchema: [
      { question: "How do mortgage lenders calculate income if I am self-employed?", answer: "Lenders use your taxable income, not your gross revenue. They require personal and business tax returns for the most recent two years and average the net income, adding back non-cash deductions such as depreciation. Most other write-offs reduce your qualifying income. If the second year is lower than the first, expect the lender to use the lower year or ask for an explanation of the decline." },
      { question: "Does overtime, bonus or commission income count toward a mortgage in Hawaii?", answer: "Yes, if you have a two-year history of receiving it. Lenders typically average variable income over the most recent 24 months, so $12,000 of overtime one year and $18,000 the next counts as $1,250 a month. They also look at the trend. If the income is declining, the lender may use the lower year or exclude it entirely." },
      { question: "What debt-to-income ratio do I need to qualify for a mortgage?", answer: "It depends on the loan type. Conventional guidelines are 28% for housing and 36% for total debt, though automated underwriting may approve total ratios up to 50% with strong compensating factors. FHA guidelines are 31% and 43%, with approvals possible up to 56.99% with compensating factors. VA loans have no strict housing ratio and a 41% guideline for total debt." },
      { question: "Can I use a second job or part-time income to qualify for a mortgage in Hawaii?", answer: "Yes, if you can show a two-year history of working the additional job alongside your primary job. The lender needs to see that you have consistently held both positions and that the income is likely to continue. Income from a part-time job you recently started generally cannot be used until you have a 24-month track record, with limited exceptions for work in the same field." },
    ],
  },
  "va-assumable-loans-pros-cons": {
    wordCount: 2800,
    keywords: "VA assumable loan, VA loan assumption process, assumable mortgage Hawaii, VA loan transfer, VA assumption pros cons",
    about: [
      { name: "VA loan", sameAs: "https://en.wikipedia.org/wiki/VA_loan" },
      { name: "Assumable mortgage" },
    ],
    faqSchema: [
      { question: "Can a non-veteran assume a VA loan in Hawaii?", answer: "Yes. Both veterans and non-veterans can assume a VA loan, and you do not need to be VA-eligible. You must qualify with the loan's existing servicer, which reviews your income, credit and assets, and the assumption must be approved before closing. You take over the remaining balance, the interest rate and the repayment terms, and you must occupy the home." },
      { question: "What happens to the seller's VA entitlement when a VA loan is assumed?", answer: "It depends on who assumes the loan. If the buyer is a VA-eligible veteran with sufficient remaining entitlement, they can substitute their own entitlement and release the seller's. If the buyer is a non-veteran, the seller's entitlement stays tied to the assumed loan until it is paid off in full, which could be decades. Sellers who need their VA benefit again should consider only VA-eligible buyers." },
      { question: "How much cash do I need to assume a VA loan on Oahu?", answer: "You need enough to cover the equity gap, which is the difference between the sale price and the remaining loan balance. On a $750,000 sale with a $450,000 VA loan balance, that gap is $300,000. It can come from cash savings, proceeds from another property or a second mortgage, though finding a lender for a second mortgage behind an assumed VA loan can be challenging." },
      { question: "How long does a VA loan assumption take and what is the funding fee?", answer: "A VA loan assumption typically takes 60 to 90 days, significantly longer than a standard purchase. The seller requests an assumption package from the loan servicer, the buyer applies and is underwritten, and the assumption is approved before closing. The VA charges a 0.5% funding fee on assumptions, compared with 2.15% on a first-use VA purchase loan with less than 5% down." },
    ],
  },
  "ho6-insurance-hawaii-condos": {
    wordCount: 2200,
    keywords: "HO-6 insurance Hawaii, condo insurance Honolulu, walls-in coverage Hawaii, HO-6 policy requirements, condo buyer insurance Oahu",
    about: [
      { name: "Condominium", sameAs: "https://en.wikipedia.org/wiki/Condominium" },
      { name: "Insurance", sameAs: "https://en.wikipedia.org/wiki/Insurance" },
    ],
    faqSchema: [
      { question: "Is HO-6 insurance required to buy a condo in Hawaii?", answer: "Yes, if you have a mortgage. Lenders require HO-6 insurance as a condition of the loan because the unit is their collateral. They typically require dwelling coverage at least equal to the replacement cost of the unit's interior, the lender named as mortgagee and continuous coverage for the life of the loan. If your policy lapses, the lender will buy force-placed insurance, which costs significantly more and provides minimal coverage." },
      { question: "What is the difference between a bare walls-in and an all-in master policy?", answer: "A bare walls-in master policy covers only the building's structure and common areas, so your HO-6 must insure everything from the drywall inward, including flooring, cabinets, fixtures and appliances. An all-in policy also covers the original fixtures and installations, so your HO-6 mainly covers personal property, your own upgrades and liability. The master policy's declarations page shows which type your building has." },
      { question: "How much loss assessment coverage should a Hawaii condo owner carry?", answer: "Standard HO-6 policies include only $1,000 of loss assessment coverage, and increasing it to $25,000 to $50,000 or more is strongly recommended in Hawaii. This coverage helps pay your share when the association assesses owners, for example to cover the master policy deductible after a major loss. A building that once carried a $25,000 deductible may now carry $250,000 or even $500,000." },
      { question: "Is HO-6 insurance included in my monthly mortgage payment?", answer: "It is if your lender requires an escrow account, which is common for loans with less than 20% down. In that case the premium is collected monthly with your mortgage payment and paid by the servicer when due. Without an escrow account, you pay the insurer directly. Either way, lenders include the HO-6 premium in your housing cost when they calculate your debt-to-income ratio." },
    ],
  },
  "temporary-buydown-guide": {
    wordCount: 2500,
    keywords: "temporary buydown mortgage, 2-1 buydown Hawaii, 3-2-1 buydown explained, seller concession buydown, interest rate buydown Honolulu",
    about: [
      { name: "Mortgage loan", sameAs: "https://en.wikipedia.org/wiki/Mortgage_loan" },
      { name: "Interest rate", sameAs: "https://en.wikipedia.org/wiki/Interest_rate" },
    ],
    faqSchema: [
      { question: "Should I ask for a temporary buydown or a price reduction?", answer: "A buydown usually does more for your early cash flow, while a price reduction lowers your loan amount and long-term interest cost. In one worked example, a $16,000 price cut on a $700,000 purchase lowered the payment by about $98 a month, while the same credit used for a 2/1 buydown saved about $866 a month in year one and $445 in year two." },
      { question: "How much does a 2/1 buydown cost and who pays for it?", answer: "The cost equals the total monthly payment savings over the buydown period, and in most cases the seller or builder pays it as a closing cost concession. In a worked example on a $700,000 30-year loan, the seller credit for a 2/1 buydown came to about $15,732. The funds sit in an escrow account and the servicer draws from it each month." },
      { question: "How much can a seller contribute toward a buydown in Hawaii?", answer: "Conventional loan guidelines generally allow seller credits of up to 3% of the purchase price with less than 10% down and up to 6% with 10% or more down. VA loans allow up to 4% in seller concessions, and FHA loans allow up to 6%. Confirm the specific limit for your loan program and down payment with your lender before you write the offer." },
      { question: "Do I qualify at the buydown rate or the full note rate?", answer: "You qualify at the full note rate for most loan programs. A temporary buydown does not change the rate on your loan documents. It only subsidizes your payment for the first one to three years, after which the payment returns to the full note rate amount. Know what that full payment will be and make sure it fits comfortably in your budget." },
    ],
  },
  "dscr-loans-hawaii": {
    wordCount: 3200,
    keywords: "DSCR loan Hawaii, debt service coverage ratio loan, investment property loan Hawaii, vacation rental financing Oahu, DSCR loan requirements",
    about: [
      { name: "Debt service coverage ratio", sameAs: "https://en.wikipedia.org/wiki/Debt_service_coverage_ratio" },
      { name: "Investment property", sameAs: "https://en.wikipedia.org/wiki/Investment_(disambiguation)" },
    ],
    faqSchema: [
      { question: "Can I use short-term rental income to qualify for a DSCR loan in Hawaii?", answer: "Only if the property can legally operate as a short-term rental. Many DSCR programs allow projected short-term rental income or a market rent analysis, but the lender's appraiser verifies zoning and legal use. If the property is not legally zoned for short-term rentals, the lender uses the lower long-term market rent, which can push the ratio below 1.0. Verify zoning and permit status before you make an offer." },
      { question: "What credit score and down payment do I need for a DSCR loan in Hawaii?", answer: "Lenders typically look for a minimum credit score of 660 to 680 and a down payment of 20% to 25%. Foreign nationals may need 25% to 30% down. Expect to show 3 to 6 months of PITIA payments in liquid reserves. Guidelines vary by lender, and some accept a DSCR as low as 0.75 with a higher down payment." },
      { question: "Do DSCR loans require tax returns or proof of personal income?", answer: "No. A DSCR loan requires no tax returns, W-2s or personal income verification. You qualify on the property's cash flow, measured by dividing expected monthly rent by the monthly payment of principal, interest, taxes, insurance and HOA dues. That makes it a fit for self-employed investors whose write-offs reduce their income on paper. The loan can also be closed under an LLC or corporate entity." },
      { question: "What are the downsides of a DSCR loan for a Hawaii investment property?", answer: "The main trade-offs are cost and due diligence. Interest rates are higher than on conventional loans, and you typically need at least 20% down. DSCR loans often include prepayment penalties, though these can sometimes be bought out at closing. Appraisal requirements on market rent and zoning compliance are strict, and Hawaii's short-term rental rules add another layer of checking." },
    ],
  },
  "va-funding-fee-tax-deductible": {
    wordCount: 1400,
    keywords: "VA funding fee tax deduction, VA loan tax deduction 2026, VA funding fee deductible, Schedule A VA funding fee, VA loan tax benefits Hawaii, mortgage insurance premium deduction, VA funding fee itemized deduction",
    about: [
      { name: "VA loan", sameAs: "https://en.wikipedia.org/wiki/VA_loan" },
      { name: "Tax deduction", sameAs: "https://en.wikipedia.org/wiki/Tax_deduction" },
      { name: "Mortgage insurance", sameAs: "https://en.wikipedia.org/wiki/Mortgage_insurance" },
      { name: "Itemized deduction", sameAs: "https://en.wikipedia.org/wiki/Itemized_deduction" },
    ],
    faqSchema: [
      { question: "Is the VA funding fee tax deductible?", answer: "Yes, the VA funding fee can be deducted as a mortgage insurance premium on Schedule A (itemized deductions). You must itemize deductions rather than take the standard deduction to claim it." },
      { question: "What is the VA funding fee and how much is it?", answer: "The VA funding fee is a one-time charge paid to the VA to offset the cost of the loan guarantee program. For 2026, it ranges from 1.4% to 3.6% of the loan amount depending on your service history, down payment, and whether it's your first VA loan." },
      { question: "Can I deduct the VA funding fee if I pay it upfront?", answer: "Yes. If you pay the VA funding fee upfront at closing, you can deduct it in the year you paid it. If you roll it into your loan, you can deduct it over the life of the loan as part of your mortgage interest deduction." }
    ],
  },
  "va-loan-house-hacking-hawaii": {
    wordCount: 1600,
    keywords: "VA loan house hacking Hawaii, VA loan multi-family Hawaii, duplex VA loan Hawaii, BAH qualifying income Hawaii, VA loan Honolulu 2026, Hawaii military home buying, VA loan triplex fourplex",
    about: [
      { name: "VA loan", sameAs: "https://en.wikipedia.org/wiki/VA_loan" },
      { name: "House hacking" },
      { name: "Basic Allowance for Housing", sameAs: "https://en.wikipedia.org/wiki/Basic_Allowance_for_Housing" },
      { name: "Multi-family residential", sameAs: "https://en.wikipedia.org/wiki/Multi-family_residential" },
    ],
    faqSchema: [
      { question: "How many units can you buy with a VA loan in Hawaii?", answer: "Up to four. The VA will guarantee a loan on a property with as many as four residential units, and anything with five or more units is commercial real estate that is not eligible for standard VA residential financing. Teaming up with another veteran on a joint VA loan does not raise the cap. You must also live in one of the units as your primary residence." },
      { question: "Does rent from the other units count as income on a VA loan?", answer: "Yes, partly. Lenders typically count 75% of the appraiser's fair market rent opinion, or 75% of documented prior rents, for the units you do not live in. To use that income, lenders usually require cash reserves, often six months of the total mortgage payment. The unit must also be legally permitted, so rent from an unpermitted ohana unit or ADU cannot be counted." },
      { question: "Is there a VA loan limit for a duplex or fourplex on Oahu?", answer: "Not if you have full VA entitlement. With partial entitlement, the VA uses the single-unit conforming limit to calculate your remaining guaranty, even on a duplex or fourplex. For Honolulu County that limit is $1,249,125 in 2026 and $1,283,100 from January 1, 2027. If the price exceeds your remaining entitlement limit, you make a down payment of 25% of the difference." },
      { question: "Can I rent out my VA-financed home after I PCS from Hawaii?", answer: "Yes, once you have met the occupancy requirement. You generally must move in within 60 days of closing and live in the property for at least 12 months. After that you are free to move out and rent your unit to a tenant. You may then be able to use your remaining VA entitlement to buy a primary residence at your next duty station." },
    ],
  },
  "401k-loan-home-purchase": {
    wordCount: 1100,
    keywords: "401k loan home purchase, borrowing from 401k for down payment, 401k mortgage qualification, retirement savings home buying, 401k loan DTI mortgage, 401k home purchase Hawaii",
    about: [
      { name: "401(k)", sameAs: "https://en.wikipedia.org/wiki/401(k)" },
      { name: "Down payment", sameAs: "https://en.wikipedia.org/wiki/Down_payment" },
      { name: "Debt-to-income ratio", sameAs: "https://en.wikipedia.org/wiki/Debt-to-income_ratio" },
      { name: "Mortgage loan", sameAs: "https://en.wikipedia.org/wiki/Mortgage_loan" },
    ],
    faqSchema: [
      { question: "Can I use a 401k loan for my down payment on a home in Hawaii?", answer: "Yes. Once you receive the funds, a 401k loan can be used for your down payment, closing costs, prepaid items or reserves. It is not limited to first-time buyers or to a specific loan type, so it can work alongside a VA, FHA or conventional mortgage. Your employer's plan has to allow loans, so check your plan documents first." },
      { question: "How much can I borrow from my 401k to buy a house?", answer: "Up to 50% of your vested balance, with an IRS cap of $50,000 total. With a vested balance of $80,000, you could potentially borrow up to $40,000. With $120,000 or more, the loan caps at $50,000. Only vested funds count, so if your employer match is not fully vested, your limit may be lower than your total account balance suggests." },
      { question: "Does a 401k loan count against my debt-to-income ratio when I apply for a mortgage?", answer: "Generally no. With most mortgage programs, the repayment on a 401k loan is excluded from your debt-to-income ratio, so it does not reduce your buying power the way a personal loan or car payment would. Your lender will still need to see the loan statement and the deposit into your account as source-of-funds documentation." },
      { question: "What are the risks of borrowing from my 401k to buy a home?", answer: "The main risk is leaving your job before the loan is repaid. Most plans then require full repayment within a short window, and any balance you cannot repay is treated as a distribution, triggering income tax and potentially a 10% early withdrawal penalty. The borrowed funds are also out of the market, so you miss any growth on that portion while the loan is outstanding." },
    ],
  },
  "fema-oahu-flood-zone-maps-2026": {
    wordCount: 1600,
    keywords: "FEMA flood zone maps Oahu, Hawaii flood insurance mortgage, Special Flood Hazard Area Hawaii, NFIP Hawaii, Oahu flood maps June 2026, force-placed flood insurance, flood zone mortgage requirements Hawaii, newly mapped flood zone discount",
    about: [
      { name: "Flood insurance", sameAs: "https://en.wikipedia.org/wiki/Flood_insurance" },
      { name: "Federal Emergency Management Agency", sameAs: "https://en.wikipedia.org/wiki/Federal_Emergency_Management_Agency" },
      { name: "National Flood Insurance Program", sameAs: "https://en.wikipedia.org/wiki/National_Flood_Insurance_Program" },
      { name: "Mortgage loan", sameAs: "https://en.wikipedia.org/wiki/Mortgage_loan" },
    ],
    faqSchema: [
      { question: "When did FEMA's new Oahu flood maps take effect?", answer: "June 10, 2026. FEMA issued its Letter of Final Determination on December 10, 2025, and the revised Flood Insurance Rate Maps for the City and County of Honolulu became effective six months later. The update covers stream flooding along nearly 100 miles of Oahu streams and added roughly 3,500 parcels to Special Flood Hazard Areas." },
      { question: "Do I need flood insurance if my Oahu home is in a flood zone?", answer: "If the home is in a Special Flood Hazard Area (typically Zones A, AE, V or VE) and you have a federally backed mortgage, yes. That covers conventional, FHA, VA and USDA loans. In a low-to-moderate risk zone, typically Zone X, flood insurance is optional. If a required policy is not in place, the servicer can force-place one after a 45-day notice." },
      { question: "How do I check whether an Oahu property is in a flood zone?", answer: "Look up the address on the city's Resilient Oahu pages (resilientoahu.org/firm-update) or the FEMA Flood Map Service Center (msc.fema.gov). Both show the maps that took effect June 10, 2026. Check before you make an offer, because flood insurance counts in your debt-to-income ratio." },
      { question: "What is the Newly Mapped discount, and how long do I have to use it?", answer: "It is an NFIP discount for a primary residence newly mapped into a high-risk zone. For the Oahu change, FEMA lists it as 70% on the first $35,000 of building coverage and the first $10,000 of contents coverage. The policy generally must be bought by June 10, 2027, or within 45 days of a lender's notice. After the first year the premium rises toward the full-risk rate, with most annual increases limited to 18%." }
    ],
  },
  "uhero-hawaii-housing-factbook-2026-buyers": {
    wordCount: 2800,
    keywords: "UHERO Hawaii Housing Factbook 2026, Hawaii housing affordability 2026, Hawaii median home price 2026, Oahu condo market 2026, Hawaii HOA fees, FEMA flood maps Oahu 2026, Hawaii housing supply shortage, Hawaii buyer leverage 2026, Hawaii mortgage affordability, UHERO housing data Hawaii",
    about: [
      { name: "University of Hawaii Economic Research Organization", sameAs: "https://en.wikipedia.org/wiki/University_of_Hawaii_Economic_Research_Organization" },
      { name: "Housing affordability index", sameAs: "https://en.wikipedia.org/wiki/Housing_affordability_index" },
      { name: "Condominium", sameAs: "https://en.wikipedia.org/wiki/Condominium" },
      { name: "Homeowner association", sameAs: "https://en.wikipedia.org/wiki/Homeowner_association" },
      { name: "Flood insurance", sameAs: "https://en.wikipedia.org/wiki/Flood_insurance" },
    ],
    faqSchema: [
      { question: "How much income do you need to buy a home on Oahu in 2026?", answer: "According to UHERO's 2026 Housing Factbook, affording the median single-family home on Oahu ($1,110,000) requires more than 150% of the state median income — approximately $158,000/year gross household income assuming 20% down, 6.25% rate, and 45% DTI. Only about one in five Hawaii households currently earn enough to qualify." },
      { question: "Are Hawaii home prices going down in 2026?", answer: "Statewide single-family home prices rose just 1% in 2025, while condo prices declined 2%. UHERO's Repeat Sales Index shows existing-home values were perfectly flat (0.0% appreciation). Prices have effectively plateaued after a decade of increases, but a significant decline is unlikely given Hawaii's structural housing shortage of 60,000 units." },
      { question: "What is the average HOA fee in Honolulu?", answer: "The median advertised HOA/AOAO fee in Honolulu was $882/month in February 2026, according to UHERO's analysis of real estate listings. Hawaii has the second-highest median HOA fee nationally at $470/month, and 42% of Hawaii homeowners pay HOA fees compared to 25% nationally. An $882/month HOA has the same DTI impact as adding $158,000 to your loan amount." },
    ],
  },
  "va-second-tier-entitlement-hawaii": {
    wordCount: 2300,
    keywords: "keep current home buy next one Hawaii, VA second tier entitlement Hawaii, two VA loans at once, bonus entitlement Hawaii, Fannie Mae departing residence 2026, departing residence rental income rules, convert home to rental buy new home Hawaii, move-up buyer Hawaii, market rent 75 percent offset, Fannie Mae B3-3.8-05, SEL-2026-08, Oahu move-up buyer mortgage",
    about: [
      { name: "VA loan", sameAs: "https://en.wikipedia.org/wiki/VA_loan" },
      { name: "Fannie Mae", sameAs: "https://en.wikipedia.org/wiki/Fannie_Mae" },
      { name: "Debt-to-income ratio", sameAs: "https://en.wikipedia.org/wiki/Debt-to-income_ratio" },
      { name: "Renting", sameAs: "https://en.wikipedia.org/wiki/Renting" },
      { name: "Oahu", sameAs: "https://en.wikipedia.org/wiki/Oahu" },
    ],
    faqSchema: [
      { question: "Can I have two VA loans at the same time?", answer: "Yes. With remaining entitlement you can keep a VA-financed home as a rental and buy a new primary residence with a second VA loan. Your $0-down ceiling is four times your remaining entitlement, based on the county conforming limit \u2014 $1,283,100 in Honolulu County from January 1, 2027 ($1,249,125 in 2026). Above that ceiling you put 25% down on the difference only." },
      { question: "Do I need a signed lease to count rent from my departing residence?", answer: "On a VA or FHA loan, usually yes. On a Fannie Mae conventional loan, as of September 2, 2026 (Selling Guide B3-3.8-05), a lease is not permitted \u2014 the lender documents market rent with comps or an appraisal rent schedule and counts 75% of it against the departing home's PITIA. The rule is mandatory for applications dated November 1, 2026 or later." },
      { question: "Did the VA change its departing-residence rental income rule in 2026?", answer: "No. The September 2, 2026 change was Fannie Mae's and applies to conventional loans. VA's treatment of rental income on a departing residence did not change with that announcement." },
      { question: "How much of my home's market rent counts under the Fannie Mae rule?", answer: "75% of documented market rent, minus the full PITIA (principal, interest, taxes, insurance, association dues). If it covers the payment, the payment leaves your debt-to-income ratio; surplus does not count as income; a shortfall is added to your debts. First-time landlords also need six months of the departing PITIA in reserves." },
      { question: "Does the VA funding fee increase on a second VA loan?", answer: "Yes. On subsequent use the fee is 3.3% with less than 5% down, 1.5% with 5% to 9.99% down, and 1.25% with 10% or more. Veterans receiving VA disability compensation are exempt." },
    ],
  },
  "va-loan-limits-hawaii-2026": {
    wordCount: 1100,
    keywords: "VA loan limits Hawaii 2026, Honolulu County conforming limit 2026, VA loan limit Oahu, VA full entitlement no limit, VA reduced entitlement Hawaii, FHFA 2026 loan limits Hawaii, Maui Kauai Big Island loan limits 2026",
    about: [
      { name: "VA loan", sameAs: "https://en.wikipedia.org/wiki/VA_loan" },
      { name: "United States Department of Veterans Affairs", sameAs: "https://en.wikipedia.org/wiki/United_States_Department_of_Veterans_Affairs" },
      { name: "Mortgage loan", sameAs: "https://en.wikipedia.org/wiki/Mortgage_loan" },
      { name: "Oahu", sameAs: "https://en.wikipedia.org/wiki/Oahu" },
    ],
    faqSchema: [
      { question: "What is the 2027 VA loan limit in Honolulu County?", answer: "From January 1, 2027, FHFA's one-unit limit for Honolulu County is $1,283,100 (2026: $1,249,125). VA uses it only when entitlement is reduced. With full entitlement there is no VA loan limit." },
      { question: "What are the 2027 limits in the other Hawaii counties?", answer: "Hawaii County and Kauai County are also $1,283,100 for one unit. Maui County and Kalawao County are $1,299,500. The two-, three-, and four-unit limits are in the table above." },
      { question: "Is there a VA loan limit in Hawaii if I have full entitlement?", answer: "No. Since January 1, 2020, VA borrowers with full entitlement have no loan limit. County limits apply only when entitlement is reduced." },
      { question: "How do I know whether my entitlement is full or reduced?", answer: "Your Certificate of Eligibility shows entitlement used and any open VA loans. A VA-experienced lender pulls it in minutes through the VA portal." },
      { question: "Does the limit change if I buy a duplex or fourplex?", answer: "Yes. FHFA publishes higher limits for two- to four-unit properties. In Honolulu County for 2027 they are $1,642,875 (two-unit), $1,985,850 (three-unit), and $2,468,025 (four-unit). When entitlement is reduced, VA uses the one-unit limit for the entitlement calculation (see the VA.gov link above). See [VA house hacking in Hawaii](/knowledge-base/va-loan-house-hacking-hawaii) for multi-unit purchases." },
      { question: "Can I combine reduced entitlement with a down payment to buy above the limit?", answer: "Yes. The 25% requirement applies only to the amount above your $0-down ceiling, which is why reduced-entitlement buyers often need far less cash than they assume. Read the full guide: [VA Loans in Hawaii](/knowledge-base/va-loans-hawaii-military)." },
    ],
  },
  "does-bah-count-va-loan-hawaii": {
    wordCount: 1150,
    keywords: "does BAH count for VA loan, BAH income VA loan Hawaii, BAH gross up VA loan, military income mortgage qualification Hawaii, BAS COLA count mortgage, Hawaii BAH 2026 Honolulu, VA loan qualify on BAH",
    about: [
      { name: "VA loan", sameAs: "https://en.wikipedia.org/wiki/VA_loan" },
      { name: "United States Department of Veterans Affairs", sameAs: "https://en.wikipedia.org/wiki/United_States_Department_of_Veterans_Affairs" },
      { name: "Mortgage loan", sameAs: "https://en.wikipedia.org/wiki/Mortgage_loan" },
      { name: "Oahu", sameAs: "https://en.wikipedia.org/wiki/Oahu" },
    ],
    faqSchema: [
      { question: "Does BAH count as income for a VA loan?", answer: "Yes. Basic Allowance for Housing counts as qualifying income for a VA loan when it is documented on your Leave and Earnings Statement and expected to continue. Because BAH is tax-free, most VA lenders can gross it up \u2014 commonly by up to 25% \u2014 for qualifying purposes." },
      { question: "Can I qualify for a VA loan in Hawaii on BAH alone?", answer: "BAH alone is rarely the whole picture, but it is a large part of it. Lenders combine base pay, BAH, BAS, and Hawaii COLA (counted in full at CMG Home Loans, with no continuance test), then test debt-to-income. Whether BAH alone carries a specific price depends on your other debts." },
      // keep in sync with militaryPayData.getBAH — E-1..E-3 match E-4 ($3,333 / $2,598); O-5 is $4,959 / $4,224 in 2026; 2027 is $3,423 / $2,709 and $5,178 / $4,332
      { question: "What is Honolulu BAH in 2027?", answer: "All Oahu installations use the Honolulu County rate. From January 1, 2027, monthly BAH with dependents runs from $3,423 (E-4 and below) to $5,178 (O-5); without dependents from $2,709 to $4,332. The 2026 rates were $3,333 to $4,959 with dependents and $2,598 to $4,224 without. Verify your rate on the DoD BAH calculator." },
    ],
  },
  "va-funding-fee-hawaii": {
    wordCount: 1200,
    keywords: "VA funding fee Hawaii, VA funding fee 2026, VA funding fee first use 2.15, VA funding fee subsequent use 3.3, VA funding fee exemption disability, VA funding fee vs PMI, finance VA funding fee Hawaii",
    about: [
      { name: "VA loan", sameAs: "https://en.wikipedia.org/wiki/VA_loan" },
      { name: "United States Department of Veterans Affairs", sameAs: "https://en.wikipedia.org/wiki/United_States_Department_of_Veterans_Affairs" },
      { name: "Mortgage loan", sameAs: "https://en.wikipedia.org/wiki/Mortgage_loan" },
      { name: "Oahu", sameAs: "https://en.wikipedia.org/wiki/Oahu" },
    ],
    faqSchema: [
      { question: "How much is the VA funding fee in 2026?", answer: "For a purchase with less than 5% down, 2.15% of the loan amount on first use and 3.3% on subsequent use. With 5% to 9.99% down it is 1.5%, and with 10% or more down it is 1.25%, regardless of prior use. An IRRRL refinance is 0.5%. These percentages have been in effect since April 2023 and apply in Hawaii the same as everywhere." },
      { question: "Who is exempt from the VA funding fee?", answer: "Veterans receiving VA disability compensation (or entitled to it but for retirement pay), active-duty Purple Heart recipients, and eligible surviving spouses are exempt. The exemption is confirmed on your Certificate of Eligibility." },
      { question: "Can the VA funding fee be financed?", answer: "Yes. Most Hawaii buyers finance it into the loan, so a $0-down purchase still closes with $0 down. Paying it in cash is allowed, and sellers can pay it as a concession. Since tax year 2026 the fee may also be deductible as mortgage insurance \u2014 see the RealityCents article on VA funding fee deductibility." },
    ],
  },
  "va-vs-conventional-loan-hawaii": {
    wordCount: 1250,
    keywords: "VA vs conventional loan Hawaii, VA loan or conventional Hawaii, VA loan vs conventional comparison, no PMI VA loan Hawaii, conventional loan Hawaii condo, VA residual income Hawaii, which loan is better military buyer Hawaii",
    about: [
      { name: "VA loan", sameAs: "https://en.wikipedia.org/wiki/VA_loan" },
      { name: "United States Department of Veterans Affairs", sameAs: "https://en.wikipedia.org/wiki/United_States_Department_of_Veterans_Affairs" },
      { name: "Mortgage loan", sameAs: "https://en.wikipedia.org/wiki/Mortgage_loan" },
      { name: "Oahu", sameAs: "https://en.wikipedia.org/wiki/Oahu" },
    ],
    faqSchema: [
      { question: "Is a VA loan better than a conventional loan in Hawaii?", answer: "For most eligible military buyers, yes \u2014 $0 down with full entitlement, no monthly PMI, and underwriting that recognizes BAH and residual income. Conventional can win when you have 20% down and reduced entitlement, when the condo is warrantable but not VA-approved, or when you are buying a non-primary property." },
      { question: "Does a VA loan have PMI?", answer: "No. VA loans never carry private mortgage insurance. In its place is a one-time funding fee (2.15% on first use with less than 5% down in 2026), which can be financed and is waived for veterans with VA disability compensation." },
      { question: "Can I use a VA loan for an investment property in Hawaii?", answer: "Not for a pure investment purchase \u2014 VA loans require owner occupancy. You can buy a 2\u20134 unit property with a VA loan if you live in one unit, and you can keep a former VA-financed home as a rental after you move. Conventional or DSCR financing covers pure investment purchases." },
    ],
  },
  "va-condo-approval-vs-warrantability-hawaii": {
    wordCount: 1150,
    keywords: "VA condo approval Hawaii, VA approved condo vs warrantable, condo warrantability Hawaii, VA condo approval list Oahu, lender submitted condo approval VA, non-warrantable condo VA loan, Fannie Mae warrantable condo Hawaii",
    about: [
      { name: "VA loan", sameAs: "https://en.wikipedia.org/wiki/VA_loan" },
      { name: "United States Department of Veterans Affairs", sameAs: "https://en.wikipedia.org/wiki/United_States_Department_of_Veterans_Affairs" },
      { name: "Mortgage loan", sameAs: "https://en.wikipedia.org/wiki/Mortgage_loan" },
      { name: "Oahu", sameAs: "https://en.wikipedia.org/wiki/Oahu" },
    ],
    faqSchema: [
      { question: "Can I buy a condo in Hawaii with an FHA or VA loan?", answer: "Yes, if the project meets the program's project rules: VA approval for a VA loan, or HUD approval or a single-unit approval for an FHA loan. A building can pass one review and fail another, so check the project before you offer. Search Oahu buildings for VA status in the RealityCents directory, then confirm with VA." },
      { question: "What is the difference between VA-approved and warrantable?", answer: "They are two different reviews by two different bodies. VA project approval is a Department of Veterans Affairs review of a condo project's legal documents, budget, and governance, resulting in an accepted project on the VA's list. Warrantability is Fannie Mae's and Freddie Mac's standard for conventional loans. A building can be on one list and not the other." },
      { question: "Can I use a VA loan on a condo that is not VA-approved?", answer: "Often yes. Your lender can submit the project package to the VA Regional Loan Center as part of your purchase \u2014 lender-submitted approval typically takes two to three weeks, which fits inside a normal Hawaii escrow. The HOA or seller can also apply directly to approve the whole building." },
      { question: "How do I check whether an Oahu condo is VA-approved?", answer: "Use the RealityCents VA-Approved Condos Oahu directory, which mirrors the VA's LGY Hub for Honolulu County and can be filtered by neighborhood, or check the official VA condo report. Send the address to a VA-experienced lender before writing an offer." },
    ],
  },
  "va-irrrl-refinance-hawaii": {
    wordCount: 1150,
    keywords: "VA IRRRL Hawaii, VA streamline refinance Hawaii, IRRRL requirements 2026, VA interest rate reduction refinance loan, IRRRL funding fee 0.5, IRRRL seasoning 210 days, VA refinance Oahu",
    about: [
      { name: "VA loan", sameAs: "https://en.wikipedia.org/wiki/VA_loan" },
      { name: "United States Department of Veterans Affairs", sameAs: "https://en.wikipedia.org/wiki/United_States_Department_of_Veterans_Affairs" },
      { name: "Mortgage loan", sameAs: "https://en.wikipedia.org/wiki/Mortgage_loan" },
      { name: "Oahu", sameAs: "https://en.wikipedia.org/wiki/Oahu" },
    ],
    faqSchema: [
      { question: "What is a VA IRRRL?", answer: "The Interest Rate Reduction Refinance Loan is the VA's streamline refinance: it replaces an existing VA loan with a new VA loan at a lower rate (or moves an ARM to a fixed rate), usually without a new appraisal or full income re-verification, with a reduced 0.5% funding fee." },
      { question: "What are the IRRRL requirements?", answer: "The loan being refinanced must be a VA loan; at least 210 days must have passed since the first payment and six monthly payments made; the new fixed rate must be at least 0.5% lower than the old fixed rate (2% lower when moving from an ARM to a fixed); and closing costs must be recouped through the payment savings within 36 months. You must have previously occupied the home, but you do not need to live there now." },
      { question: "Can I do an IRRRL on a Hawaii home I moved away from after a PCS?", answer: "Yes, if the home was your residence when you bought it with the VA loan. Prior occupancy satisfies the IRRRL rule, so a home you now rent out after PCSing off-island can still be streamlined." },
    ],
  },
  "how-to-choose-hawaii-va-lender": {
    wordCount: 1100,
    keywords: "VA loan lender Hawaii, how to choose VA lender Hawaii, VA lender Oahu, VA loan specialist Honolulu, VA condo approval lender Hawaii, leasehold VA loan lender, NMLS consumer access lender",
    about: [
      { name: "VA loan", sameAs: "https://en.wikipedia.org/wiki/VA_loan" },
      { name: "United States Department of Veterans Affairs", sameAs: "https://en.wikipedia.org/wiki/United_States_Department_of_Veterans_Affairs" },
      { name: "Mortgage loan", sameAs: "https://en.wikipedia.org/wiki/Mortgage_loan" },
      { name: "Oahu", sameAs: "https://en.wikipedia.org/wiki/Oahu" },
    ],
    faqSchema: [
      { question: "How do I choose a VA lender in Hawaii?", answer: "Choose a lender who has closed VA purchases on Oahu recently and knows condo approval, the PC-9 inspection, Tidewater, and military pay. Jay Miller, Sales Manager and Certified Mortgage Advisor at CMG Home Loans in Honolulu (NMLS #657301), published six questions to test any lender; verify any originator on NMLS Consumer Access." },
      { question: "Does the VA recommend specific lenders?", answer: "No. The VA guarantees loans but does not endorse lenders. A lender describing itself as 'VA-approved' means only that it is authorized to make VA loans. Compare lenders on Hawaii experience, responsiveness, and the Loan Estimate." },
      { question: "Who is Jay Miller?", answer: "Jay Miller is a Sales Manager and Certified Mortgage Advisor at CMG Home Loans in Honolulu (NMLS #657301, Branch NMLS #2475890), a U.S. Army veteran with 25 years in mortgage lending, and the author of Zero Down in Paradise: The Hawaii VA Loan Playbook for Military Homebuyers." },
    ],
  },
  "hawaii-va-field-note-2026-09": {
    wordCount: 800,
    keywords: "Hawaii VA field note September 2026, Hawaii VA loan news 2026, VA loan update Hawaii, departing residence VA loan, Hale Kamaaina CMG Home Loans, VA condo approval 2026, COLA VA loan qualifying Hawaii",
    about: [
      { name: "VA loan", sameAs: "https://en.wikipedia.org/wiki/VA_loan" },
      { name: "Fannie Mae", sameAs: "https://en.wikipedia.org/wiki/Fannie_Mae" },
      { name: "Oahu", sameAs: "https://en.wikipedia.org/wiki/Oahu" },
    ],
    faqSchema: [
      { question: "Did the VA change its departing-residence rental income rule in September 2026?", answer: "No. The September 2, 2026 change was Fannie Mae's (Selling Guide SEL-2026-08) and applies to conventional loans: no lease, 75% of documented market rent offsets the departing PITIA, mandatory for applications dated November 1, 2026 or later. VA's treatment of a departing residence did not change with that announcement." },
      { question: "Does CMG Home Loans offer the Hale Kamaʻāina program?", answer: "Yes. As of September 2026, CMG Home Loans is an approved participating lender for HHFDC's Hale Kamaʻāina Mortgage Program, the below-market fixed-rate program for eligible Hawaii first-time buyers. Posted rates reset with each bond issuance." },
      { question: "Does Hawaii COLA count toward VA loan qualifying?", answer: "At CMG Home Loans, yes — Hawaii COLA is counted in full in qualifying income with no request for evidence of continuance. Some lenders apply their own continuance tests, so results can differ between lenders." },
    ],
  },
  "hawaii-va-field-note-2026-10": {
    wordCount: 800,
    keywords: "Hawaii VA field note October 2026, Hawaii VA loan news 2026, Kauai conforming loan limit 2026, Hawaii County conforming loan limit 2026, VA second-tier entitlement Hawaii, Fannie Mae departing residence November 1 2026, VA approved condos Oahu 2026",
    about: [
      { name: "VA loan", sameAs: "https://en.wikipedia.org/wiki/VA_loan" },
      { name: "Conforming loan", sameAs: "https://en.wikipedia.org/wiki/Conforming_loan" },
      { name: "Oahu", sameAs: "https://en.wikipedia.org/wiki/Oahu" },
    ],
    faqSchema: [
      { question: "What are the 2026 conforming loan limits for Kauai and the Big Island?", answer: "FHFA's 2026 county list sets Kauai County and Hawaii County (Big Island) at $1,249,125 for a single-family home, the Hawaii baseline of 1.5 times the $832,750 national limit and the same as Honolulu. Maui and Kalawao are $1,299,500. The limits matter for VA buyers only when entitlement is reduced; RealityCents corrected its pages to these figures on September 28, 2026." },
      { question: "When does Fannie Mae's new departing-residence rule become mandatory?", answer: "For conventional loan applications dated November 1, 2026 or later. The lender uses 75% of documented market rent, with no lease required, to offset the departing home's payment. VA's own treatment of a departing residence did not change; VA buyers can instead keep the first home and buy again with second-tier entitlement." },
      { question: "How many VA-approved condo projects are on Oahu?", answer: "As of October 1, 2026, the RealityCents VA-Approved Condos Oahu directory listed 1,781 VA-accepted projects (1,536 without conditions, 245 with conditions), with Oahu decided by ZIP, city, and county and duplicate VA IDs merged. Approvals change; confirm current status on VA's condo report." },
    ],
  },
  "fannie-mae-condo-guidelines-2026-hawaii": {
    wordCount: 3001,
    keywords: "savings account interest vs mortgage interest, first-lien HELOC Hawaii, sweep account mortgage, avoided interest taxes, Hawaii homeowner cash strategy",
    about: [
      { name: "Mortgage loan", sameAs: "https://en.wikipedia.org/wiki/Mortgage_loan" },
      { name: "Hawaii", sameAs: "https://en.wikipedia.org/wiki/Hawaii" },
    ],
    faqSchema: [
      { question: "How much does a Hawaii condo association need in reserves for a conventional loan?", answer: "At least 15% of its annual budgeted assessment income must go to replacement reserves starting January 4, 2027, up from 10% before that date. A building below the threshold can still qualify if it has a current reserve study and funds at the highest recommended level in that study. A cash flow plan alone no longer satisfies the reserve study requirement." },
      { question: "Do the Fannie Mae condo rule changes affect VA or FHA loans in Hawaii?", answer: "No, not directly. VA loans require the building to be on the VA's approved condo list, and FHA loans require the building to be on the FHA-approved list or to qualify for Single-Unit Approval, so those loans already involved a full project review. Existing VA-approved condos keep their VA approval. Conventional loans in those same buildings still have to meet the 15% reserve threshold." },
      { question: "How long does it take to close on a Hawaii condo with a full project review?", answer: "A standard 45-day escrow remains workable, but closing in 30 days will be a challenge. In Hawaii, a full set of condo documents is already ordered on every purchase that involves a lender, so the main change is timing. Get pre-approved, identify your target building early, and ask your lender to start the project review as soon as you are under contract." },
      { question: "What should I check before making an offer on a condo in Hawaii?", answer: "Check the association's reserves first. Ask what percentage of assessment income goes to reserves and request the reserve study to see the funding method. Then ask about delinquencies, since no more than 15% of units can be 60 or more days past due, and confirm the master insurance policy has 100% replacement cost coverage with a deductible no higher than $50,000 per unit." },
    ],
  },
  "down-payment-myth-hawaii-pmi-vs-appreciation": {
    wordCount: 2094,
    keywords: "savings account interest vs mortgage interest, first-lien HELOC Hawaii, sweep account mortgage, avoided interest taxes, Hawaii homeowner cash strategy",
    about: [
      { name: "Mortgage loan", sameAs: "https://en.wikipedia.org/wiki/Mortgage_loan" },
      { name: "Hawaii", sameAs: "https://en.wikipedia.org/wiki/Hawaii" },
    ],
    faqSchema: [
      { question: "Do I need 20% down to buy a house in Hawaii?", answer: "No. VA loans allow no down payment for eligible borrowers with full entitlement, conventional loans start at 3% down for first-time buyers and 5% for repeat buyers, and FHA loans require 3.5%. Jumbo loans above the conforming loan limit typically need 10% to 20% down. If you put less than 20% down on a conventional loan, you will pay PMI." },
      { question: "How much does PMI cost on a conventional loan in Hawaii?", answer: "About $250 a month in this article's example, which is an $850,000 home with 5% down and a loan amount of $807,500. Over five years that adds up to $15,000. Your actual PMI depends on your credit score, and a pre-approval will show the exact figure for your situation so you can compare it with the cost of waiting." },
      { question: "Can I remove PMI from a conventional loan?", answer: "Yes. On a conventional loan, PMI is not permanent. It can come off once you pay your loan balance down to 80% of the original purchase price, which is 20% equity. Extra principal payments get you to that point sooner. FHA mortgage insurance works differently: it cannot be removed by gaining equity, so you would eventually need to refinance into a conventional loan." },
      { question: "Is it better to buy now with 5% down or wait until I have 20% down in Hawaii?", answer: "It depends on what home prices do while you save. In this article's example, an $850,000 home rising 3.5% a year costs $1,009,533 after five years, and the 20% target grows from $170,000 to $201,906. The buyer who put 5% down paid about $15,000 in PMI over that time. The 3.5% figure is an assumption, not a forecast, and Oahu prices have also fallen in some years." },
    ],
  },
  "adjustable-rate-mortgage-hawaii": {
    wordCount: 2105,
    keywords: "savings account interest vs mortgage interest, first-lien HELOC Hawaii, sweep account mortgage, avoided interest taxes, Hawaii homeowner cash strategy",
    about: [
      { name: "Mortgage loan", sameAs: "https://en.wikipedia.org/wiki/Mortgage_loan" },
      { name: "Hawaii", sameAs: "https://en.wikipedia.org/wiki/Hawaii" },
    ],
    faqSchema: [
      { question: "Is an adjustable-rate mortgage a good idea in Hawaii?", answer: "It can be, if you expect to sell or refinance within the fixed period. An ARM gives you a lower payment for a defined window of time, so the decision comes down to how long you will keep the loan, what your exit strategy is, and whether you could afford the worst-case adjusted payment. Without a clear exit plan, a 30-year fixed is usually the safer choice." },
      { question: "How does a VA 5-year ARM work for military buyers PCSing to Hawaii?", answer: "The rate is fixed for the first five years, then can rise by a maximum of 1% per year and never more than 5% over the life of the loan. The standard accompanied tour in Hawaii is 36 months, so a buyer who sells or refinances before year 6 never reaches an adjustment. In the article's example, the lower payment adds up to roughly $10,200 over a 3-year tour." },
      { question: "How is the new rate calculated when an ARM adjusts?", answer: "The new rate equals an index plus a margin, subject to the loan's caps. The index is typically SOFR, the Secured Overnight Financing Rate, which moves with the broader economy and Federal Reserve policy. The margin is a fixed number set by your lender in your contract that never changes for the life of the loan. Conventional ARMs adjust every 6 months after the fixed period ends." },
      { question: "When should I choose a 30-year fixed mortgage instead of an ARM?", answer: "Choose the 30-year fixed when you are buying a long-term home, when you have no defined exit, or when the worst-case adjusted payment would strain your budget. Planning to simply refinance before the ARM adjusts is not a reliable exit, because refinancing requires equity, qualifying income and a cooperative market, and none of those are guaranteed." },
    ],
  },
  "savings-account-vs-mortgage-interest-hawaii": {
    wordCount: 2803,
    keywords: "savings account interest vs mortgage interest, first-lien HELOC Hawaii, sweep account mortgage, avoided interest taxes, Hawaii homeowner cash strategy",
    about: [
      { name: "Mortgage loan", sameAs: "https://en.wikipedia.org/wiki/Mortgage_loan" },
      { name: "Hawaii", sameAs: "https://en.wikipedia.org/wiki/Hawaii" },
    ],
    faqSchema: [
      { question: "Is savings account interest taxable in Hawaii?", answer: "Yes. Interest a bank pays you is ordinary taxable income, reported on a 1099-INT in the year it is credited to your account, whether you withdraw it or not. It is taxed at your federal marginal rate, and Hawaii taxes it as well. Interest you avoid paying on a loan is different: it is not income, so there is nothing to tax." },
      { question: "How does a sweep account lower the interest on a first-lien HELOC?", answer: "It lowers the balance your interest is calculated on. A first-lien HELOC with an integrated sweep-checking account calculates interest on the daily balance, so every dollar you have not spent yet reduces that day's interest charge. You cannot add a sweep feature to a conventional 30-year fixed mortgage, so this only applies if you have, or are seriously considering, that loan structure." },
      { question: "Does itemizing my mortgage interest change the savings-versus-loan comparison?", answer: "Yes, the advantage shrinks if you itemize. Every dollar of interest you avoid is also a dollar of deduction you no longer get. In the article's $40,000 example, avoiding $2,900 of interest costs about $696 in lost deduction at a 24% federal bracket, for a net benefit of roughly $2,204. Whether your interest qualifies is a question for your tax advisor." },
      { question: "Who benefits from sweeping idle cash against a first-lien HELOC?", answer: "Households with a genuine cash surplus that would otherwise sit in savings for months or years with no near-term purpose. It also takes a first-lien HELOC or all-in-one-style loan already in place or seriously on the table, comfort with a variable rate, and the discipline not to treat accessible equity as a spending account. A true emergency fund belongs in an unconditional savings account." },
    ],
  },
  "mortgage-rates-2026-high-hawaii-buyers": {
    wordCount: 2119,
    keywords: "mortgage rates December 2026, mortgage rates Hawaii, 30-year fixed rate 7 percent, Fed rate increase December 2026 mortgage, should I lock my rate Hawaii, Oahu housing market 2026, buying a home in Hawaii with high rates",
    about: [
      { name: "Mortgage loan", sameAs: "https://en.wikipedia.org/wiki/Mortgage_loan" },
      { name: "Interest rate", sameAs: "https://en.wikipedia.org/wiki/Interest_rate" },
      { name: "Oahu", sameAs: "https://en.wikipedia.org/wiki/Oahu" },
    ],
    faqSchema: [
      { question: "What is the average 30-year mortgage rate in December 2026?", answer: "Freddie Mac's weekly survey put the average 30-year fixed rate at 7.23% for the week ending December 10, 2026, and the 15-year fixed at 6.51%. That is below the 2026 peak of 7.40% on October 15 and above the 6.22% of a year earlier. It is a national survey average, not a quote; your rate depends on your credit, loan type, and the day you lock." },
      { question: "Did the Fed's December 2026 rate increase push mortgage rates up?", answer: "Not directly. The Federal Reserve raised the federal funds target range to 4.00%-4.25% on December 9, 2026, and the Freddie Mac 30-year average moved from 7.21% to 7.23% that week. A 30-year mortgage is priced off the 10-year Treasury yield plus a spread, and the bond market had already priced in the increase." },
      { question: "Should I lock my mortgage rate if I am under contract in Hawaii?", answer: "Yes, if you are closing within 30 to 45 days. Floating risks more than it can save: on a $1.2 million loan, another quarter-point increase adds about $204 a month, which can push a tight debt-to-income ratio over the line. Lock, then ask your lender whether a float-down option is available if rates improve before closing." },
      { question: "Should I wait for mortgage rates to drop before buying a home on Oahu?", answer: "Only if today's payment does not fit your budget. When rates fall, the buyers who stepped back return at the same time and compete for the same homes. If you find a home that fits and the payment works at today's rate, a later refinance may lower the rate if you qualify and the costs make sense, but the purchase price is permanent." },
    ],
  },
  "hawaii-va-field-note-2026-12": {
    wordCount: 874,
    keywords: "Hawaii VA field note December 2026, 2027 conforming loan limit Honolulu, 2027 VA loan limit Hawaii, 2027 BAH Honolulu County, 2027 FHA loan limit Honolulu, VA approved condos Oahu, Hawaii VA loan news",
    about: [
      { name: "VA loan", sameAs: "https://en.wikipedia.org/wiki/VA_loan" },
      { name: "Hawaii", sameAs: "https://en.wikipedia.org/wiki/Hawaii" },
      { name: "Oahu", sameAs: "https://en.wikipedia.org/wiki/Oahu" },
    ],
    faqSchema: [
      { question: "What is the 2027 conforming loan limit in Honolulu County?", answer: "FHFA set the 2027 one-unit conforming limit at $1,283,100 for Honolulu County, effective January 1, 2027, up from $1,249,125 in 2026. Kauai County and Hawaii County have the same limit, and Maui and Kalawao counties stay at $1,299,500. For VA buyers the limit only matters with reduced entitlement; with full entitlement there is no VA loan limit." },
      { question: "What is the 2027 BAH for Honolulu County?", answer: "The 2027 rates were released December 10, 2026 and take effect January 1, 2027. With dependents, monthly BAH for Honolulu County is $3,705 for an E-5, $4,032 for an E-6, and $4,530 for an O-3, up from $3,663, $3,912, and $4,428 in 2026. All Oahu installations use the Honolulu County rate. Confirm your own rate on the DoD BAH calculator." },
      { question: "How many VA-approved condo projects are on Oahu?", answer: "As of December 8, 2026, the RealityCents VA-Approved Condos Oahu directory listed 1,790 VA-accepted projects: 1,545 accepted without conditions and 245 with conditions. That is up from 1,781 on October 1, 2026. Check the specific building before you make an offer, because the VA's list changes." },
    ],
  },
  "hale-kamaaina-mortgage-program-hawaii": {
    wordCount: 2800,
    keywords: "Hale Kamaaina mortgage program Hawaii, HHFDC first time homebuyer Hawaii, Hawaii mortgage revenue bond program, below market rate Hawaii mortgage, HHFDC mortgage rate Hawaii, Hula Mae program Hawaii, HHFDC Hale Kamaaina eligibility, Hawaii first time buyer program 2026, Hale Kamaaina income limits, Hale Kamaaina purchase price limits",
    about: [
      { name: "Hawaii Housing Finance and Development Corporation", sameAs: "https://en.wikipedia.org/wiki/Hawaii_Housing_Finance_and_Development_Corporation" },
      { name: "Mortgage revenue bond", sameAs: "https://en.wikipedia.org/wiki/Mortgage_revenue_bond" },
      { name: "FHA insured loan", sameAs: "https://en.wikipedia.org/wiki/FHA_insured_loan" },
      { name: "VA loan", sameAs: "https://en.wikipedia.org/wiki/VA_loan" },
      { name: "Down payment", sameAs: "https://en.wikipedia.org/wiki/Down_payment" },
    ],
    faqSchema: [
      { question: "What is the Hale Kama\u02bb\u0101ina Mortgage Program?", answer: "The Hale Kama\u02bb\u0101ina Mortgage Program is a first-time homebuyer program administered by the Hawaii Housing Finance and Development Corporation (HHFDC). It uses tax-exempt mortgage revenue bonds to offer below-market 30-year fixed rates \u2014 5.62% for FHA/VA/USDA and 5.87% for conventional loans as of August 2026 (4.65%/4.95% at launch; the posting resets with each bond issuance) \u2014 plus optional down payment assistance of up to 4% of the purchase price." },
      { question: "Who qualifies for the Hale Kama\u02bb\u0101ina program?", answer: "To qualify, you must be a U.S. citizen or resident alien, a bona fide Hawaii resident, at least 18 years old, a first-time homebuyer (no primary residence ownership in the past 3 years), and meet household income and purchase price limits by county. Veterans and buyers in targeted census tracts are exempt from the first-time buyer requirement. Maximum DTI is 45% and a HUD-approved homebuyer education course is required." },
      { question: "What are the income limits for the Hale Kama\u02bb\u0101ina program on Oahu?", answer: "For Honolulu County (Oahu), the 2026 income limits are $152,000 for 1\u20132 person households and $174,800 for 3+ person households in non-targeted areas. In targeted census tracts, limits increase to $182,400 (1\u20132 person) and $212,800 (3+ person). Income includes all household members 18 or older who will live in the home." },
      { question: "Which lenders offer Hale Kama\u02bb\u0101ina loans?", answer: "Only lenders enrolled with HHFDC can originate Hale Kama\u02bb\u0101ina loans. CMG Home Loans is an approved participating lender as of September 2026, alongside American Savings Bank \u2014 which closed the program's first three loans \u2014 and other enrolled lenders listed on the HHFDC program page." },
      { question: "Can I sell a home purchased with the Hale Kama\u02bb\u0101ina program?", answer: "Yes \u2014 you can sell at any time, including within the first 9 years. The 9-year owner-occupancy rule means you cannot move out and convert the home to a rental while you own it under the program, but it is not a lock-in against selling. Selling within 9 years may trigger a federal recapture tax, but only if all three conditions are met at once: sale within 9 years, income above the federal recapture limit at the time of sale, and a gain on the sale. Most buyers who sell early will not meet all three." },
    ],
  },
  "seller-concessions-rate-buydown-hawaii": {
    wordCount: 2200,
    keywords: "seller concessions Hawaii, seller credits Hawaii mortgage, rate buydown Hawaii, 2-1 buydown Hawaii, discount points Hawaii, VA seller concessions Hawaii, FHA seller concessions Hawaii, conventional seller concessions Hawaii, negotiate rate buydown Hawaii, seller funded buydown Oahu 2026",
    about: [
      { name: "Seller concessions", sameAs: "https://en.wikipedia.org/wiki/Closing_costs" },
      { name: "Mortgage points", sameAs: "https://en.wikipedia.org/wiki/Mortgage_points" },
      { name: "Buydown mortgage", sameAs: "https://en.wikipedia.org/wiki/Buydown" },
      { name: "VA loan", sameAs: "https://en.wikipedia.org/wiki/VA_loan" },
      { name: "FHA insured loan", sameAs: "https://en.wikipedia.org/wiki/FHA_insured_loan" },
    ],
    faqSchema: [
      { question: "How much can a seller contribute toward closing costs in Hawaii?", answer: "It depends on your loan type. VA loans allow up to 4% of the purchase price. FHA loans allow up to 6%. Conventional loans allow 3% (less than 10% down), 6% (10\u201324.99% down), or 9% (25%+ down). These limits apply to the lower of the purchase price or appraised value." },
      { question: "Is it better to ask for a price reduction or seller concessions in Hawaii?", answer: "In most cases, seller concessions deliver more value than a price reduction. A $20,000 price reduction saves about $126/month on a $900K home at 6.5%. The same $20,000 as a 2/1 buydown saves approximately $1,000/month in Year 1 and $500/month in Year 2. For buyers who need cash flow relief in the early years, concessions almost always win." },
      { question: "Can a VA buyer ask the seller to pay the VA funding fee?", answer: "Yes. The VA funding fee can be included in the seller's 4% concession limit. On a $750,000 purchase, the first-time use funding fee is $16,125 (2.15%). The seller can cover this plus additional closing costs, all within the 4% cap of $30,000. This is a common, high-value use of VA seller concessions." },
    ],
  },
  "income-needed-buy-home-hawaii-2026": {
    wordCount: 3200,
    keywords: "income needed buy home Hawaii 2026, Hawaii home affordability, PITIA breakdown Hawaii, DTI ratio mortgage Hawaii, conventional loan income Hawaii, FHA loan income Hawaii, VA loan income Hawaii, Hawaii mortgage calculator, how much income to buy house Oahu, Hawaii housing affordability 2026",
    about: [
      { name: "Mortgage loan", sameAs: "https://en.wikipedia.org/wiki/Mortgage_loan" },
      { name: "Debt-to-income ratio", sameAs: "https://en.wikipedia.org/wiki/Debt-to-income_ratio" },
      { name: "FHA insured loan", sameAs: "https://en.wikipedia.org/wiki/FHA_insured_loan" },
      { name: "VA loan", sameAs: "https://en.wikipedia.org/wiki/VA_loan" },
      { name: "Housing affordability index", sameAs: "https://en.wikipedia.org/wiki/Housing_affordability_index" },
    ],
    faqSchema: [
      { question: "How much income do I need to buy a $700K home in Hawaii?", answer: "With 20% down on a conventional loan, you need approximately $116,500 in gross annual income at a 43% debt-to-income ratio with no other debts. That uses a 7.25% example rate (December 2026), which is for the math and is not a rate quote. With FHA financing at 3.5% down, the same home takes about $149,400 at 43% DTI or about $128,500 at 50% DTI. With a VA loan at $0 down, it takes about $153,100 at 41% DTI or about $139,500 at 45% DTI." },
      { question: "What is DTI and why does it matter for mortgage qualification?", answer: "DTI (Debt-to-Income ratio) is your total monthly debt payments divided by gross monthly income. Most lenders allow up to 43% DTI for conventional loans, 50% for FHA, and 41% for VA loans. Your mortgage payment, property taxes, insurance, HOA, and other debts all count toward DTI." },
      { question: "Does HOA affect my mortgage qualification?", answer: "Yes. HOA fees are counted as part of your housing expense in DTI calculations. A $500/month HOA increases the income you need by roughly $14,000 a year at a 43% DTI, compared with the same home with no HOA dues." }
    ],
  },
};
