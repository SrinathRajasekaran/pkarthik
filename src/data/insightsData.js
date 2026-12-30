export const INSIGHT_CATEGORIES = [
  'All',
  'GST Knowledge Blog',
  'Income Tax Updates',
  'Business & Tax News',
];

export const INSIGHTS = [
  {
    id: 'gstr-2b-itc-reconciliation-guide',
    category: 'GST Knowledge Blog',
    title: 'Mastering GSTR-2B Reconciliation: How Avinashi Traders & Manufacturers Protect Input Tax Credit',
    date: 'Updated Guide',
    readTime: '4 min read',
    excerpt:
      'Claiming Input Tax Credit blindly from purchase registers leads to Rule 36(4) mismatches and GST notices. Learn a practical 3-step monthly reconciliation workflow.',
    keyTakeaways: [
      'Always match vendor invoices against auto-drafted GSTR-2B before filing GSTR-3B.',
      'Hold payment of the GST component to chronic non-filers until GSTR-1 reflects.',
      'Track credit notes and RCM liabilities separately every month.',
    ],
    content: [
      'For wholesale traders, knitwear manufacturers, and job-work units in the Avinashi–Tiruppur belt, Input Tax Credit (ITC) directly impacts working capital. Even a small mismatch between your purchase register and your supplier’s GSTR-1 can trigger automated DRC-01C intimations.',
      'First, reconcile invoice numbers, GSTINs, taxable values, and IGST/CGST/SGST splits against GSTR-2B before the 18th of every month—giving your team a 2-day buffer prior to the GSTR-3B due date on the 20th.',
      'Second, monitor vendors who opt for the QRMP scheme. Their B2B invoices may only appear after quarter-end unless uploaded via the Invoice Furnishing Facility (IFF) by the 13th. Structuring vendor payment terms around timely GST upload keeps your cash flow protected.',
      'At PKARTHICK ASSOCIATES, our monthly GST desk performs line-by-line GSTR-2B matching and flags missing vendor credits before returns are submitted.',
    ],
  },
  {
    id: 'old-vs-new-tax-regime-checklist',
    category: 'Income Tax Updates',
    title: 'Old vs. New Income Tax Regime: A Practical Decision Framework for Salaried & Business Taxpayers',
    date: 'FY Advisory',
    readTime: '5 min read',
    excerpt:
      'Choosing the wrong tax regime can cost thousands in avoidable tax. Understand break-even deduction thresholds, AIS checks, and business taxpayer switching rules.',
    keyTakeaways: [
      'Individual taxpayers with minimal Chapter VI-A deductions often benefit from New Regime slabs.',
      'Business and professional taxpayers (ITR-3 / ITR-4) have restricted switching options via Form 10-IEA.',
      'Always cross-verify Form 26AS and AIS interest/dividend entries before finalizing.',
    ],
    content: [
      'With revised slab rates and standard deduction adjustments under the New Tax Regime, the automatic assumption that the Old Regime always saves more tax no longer holds true.',
      'For salaried individuals, the decision hinges on total eligible exemptions—such as HRA, Section 80C, Section 80D health insurance, and home loan interest under Section 24(b). Running a side-by-side computation before filing ensures you pay the lowest lawful tax.',
      'Crucially, proprietors and professionals earning business income (ITR-3 or ITR-4) cannot switch back and forth every year freely; opting out of the default New Regime requires filing Form 10-IEA before the due date.',
      'Our Income Tax desk runs a complete Regime Comparison alongside AIS & TIS verification for every client.',
    ],
  },
  {
    id: 'msme-udyam-section-43bh-compliance',
    category: 'Business & Tax News',
    title: 'MSME UDYAM Registration & Section 43B(h): What SMEs and Suppliers Need to Know',
    date: 'Regulatory Brief',
    readTime: '4 min read',
    excerpt:
      'How Micro and Small Enterprise suppliers benefit from timely payment rules—and how buyers must track MSME vendor aging before March 31 to avoid tax disallowance.',
    keyTakeaways: [
      'Obtain and verify UDYAM Certificates for both your own business and your key suppliers.',
      'Payments to registered Micro & Small suppliers must align with agreed credit periods (max 45 days).',
      'Proper MSME classification unlocks credit support and tender advantages.',
    ],
    content: [
      'Section 43B(h) of the Income Tax Act has made MSME vendor tracking a priority for every SME, manufacturer, and trader. Sums payable to Micro or Small enterprises beyond the statutory time limit (15 days without written agreement, or up to 45 days with written agreement) are only allowed as a tax deduction in the year of actual payment.',
      'For suppliers in Avinashi’s textile, packaging, and engineering ecosystem, holding a valid UDYAM Registration Certificate strengthens your collection cycle and qualifies your unit for MSME credit schemes.',
      'We help clients register under UDYAM accurately with the right NIC codes and set up simple vendor-aging tags inside their accounting ledgers so year-end tax surprises are eliminated.',
    ],
  },
  {
    id: 'pvt-ltd-vs-llp-structuring-avinashi',
    category: 'Business & Tax News',
    title: 'Choosing Between Proprietorship, LLP & Private Limited Company for Growing Enterprises',
    date: 'Founder Guide',
    readTime: '5 min read',
    excerpt:
      'Scaling beyond local trade? Evaluate liability protection, annual ROC compliance costs, bank financing credibility, and tax impact before incorporating.',
    keyTakeaways: [
      'Startups seeking external equity or institutional contracts typically favor Private Limited.',
      'Service partnerships and family JVs often prefer LLP for limited liability with lighter compliance.',
      'Transitioning cleanly preserves GST continuity and customer trust.',
    ],
    content: [
      'Many successful businesses in Avinashi begin as sole proprietorships and reach a stage where turnover, export contracts, or multi-partner ownership calls for a formal corporate structure.',
      'A Private Limited Company offers separate legal identity, perpetual succession, and maximum credibility with banks and corporate buyers—balanced against structured MCA compliance (AOC-4, MGT-7, statutory audit, and board minutes).',
      'A Limited Liability Partnership (LLP) bridges the gap for closely held ventures wanting limited liability without heavy board formalities or dividend distribution complexities.',
      'Before incorporating, PKARTHICK ASSOCIATES models your projected profit, compliance cost, and banking needs so you choose a structure built for the next 5 years.',
    ],
  },
  {
    id: 'tds-quarterly-mistakes-to-avoid',
    category: 'Income Tax Updates',
    title: '5 Common TDS Compliance Mistakes That Trigger TRACES Notices & Expense Disallowance',
    date: 'Compliance Note',
    readTime: '3 min read',
    excerpt:
      'Late monthly challan deposits, wrong section codes, and missing PAN verification can lead to 1.5% monthly interest and 30% expense disallowance.',
    keyTakeaways: [
      'Verify vendor PAN status and Section 194C vs 194J thresholds prior to invoice settlement.',
      'Deposit TDS via Challan 281 by the 7th of the following month.',
      'Issue Form 16A promptly after quarterly 26Q filing.',
    ],
    content: [
      'TDS compliance isn’t just for large corporations. Any business subject to tax audit—or crossing specified payment thresholds for rent, contractors, commission, or professional fees—must deduct and remit TDS accurately.',
      'The most frequent triggers for TRACES default notices are short-deduction due to wrong section classification (such as confusing contractor services under 194C with technical/professional fees under 194J), delayed challan deposits, and filing returns with invalid PANs.',
      'A structured monthly TDS tracker prevents costly 30% disallowances under Section 40(a)(ia) during annual income tax computation.',
    ],
  },
  {
    id: 'gst-e-invoicing-eway-bill-discipline',
    category: 'GST Knowledge Blog',
    title: 'E-Way Bill & E-Invoicing Readiness for Regional Distributors and Manufacturers',
    date: 'Operations Brief',
    readTime: '4 min read',
    excerpt:
      'Avoid transit detentions and penalty proceedings by keeping HSN codes, vehicle updates, and e-Invoice IRN validation disciplined at dispatch.',
    keyTakeaways: [
      'Validate 6-digit / 4-digit HSN codes accurately on every tax invoice.',
      'Ensure E-Way Bill Part-B vehicle details are updated before goods move.',
      'Cross-check aggregate turnover thresholds annually for e-Invoicing applicability.',
    ],
    content: [
      'Goods movement across Avinashi, Tiruppur, and Coimbatore highways undergoes regular GST verification. Missing Part-B vehicle details, expired E-Way Bills, or mismatched invoice values can stall consignments and lead to heavy penalties.',
      'Equally important is monitoring your aggregate turnover across all GSTINs under the same PAN. Once your turnover crosses the notified e-Invoicing threshold, regular B2B invoices without an IRN and QR code are treated as invalid—directly blocking your buyer’s Input Tax Credit.',
      'Our GST advisory team reviews dispatch billing formats and configures clean HSN and turnover checks for growing trading and manufacturing units.',
    ],
  },
];
