export const FIRM_INFO = {
  name: 'PKARTHICK ASSOCIATES',
  shortName: 'PKA',
  industry: 'Accounting, Tax Consultancy & Business Advisory',
  tagline: 'Your Business. Our Expertise. Your Growth.',
  heroSubheadline: 'Your Trusted Partner in Taxation, Accounting & Business Growth.',
  locationShort: 'Avinashi, Tamil Nadu – 641654',
  addressLine1: 'First Floor, Balamurugan Complex',
  addressLine2: 'Avinashi, Tiruppur District',
  statePin: 'Tamil Nadu – 641654, India',
  fullAddress: 'First Floor, Balamurugan Complex, Avinashi, Tamil Nadu – 641654',
  phoneDisplay: '+91 88703 93866',
  phoneRaw: '8870393866',
  whatsappNumber: '918870393866',
  officeHours: 'Mon – Sat: 9:30 AM – 7:00 PM',
  mapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=Balamurugan+Complex+Avinashi+Tamil+Nadu+641654',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Balamurugan+Complex,+Avinashi,+Tamil+Nadu+641654&output=embed',
  pillars: [
    {
      title: 'Trust',
      description: 'Long-term advisory relationships built on confidentiality, ethical counsel, and dependable guidance.',
    },
    {
      title: 'Transparency',
      description: 'Clear scope, structured deliverables, and upfront fee clarity with zero hidden surprises.',
    },
    {
      title: 'Accuracy',
      description: 'Reconciled books, verified tax filings, and multi-stage review before every statutory submission.',
    },
    {
      title: 'Professionalism',
      description: 'Disciplined timelines, responsive communication, and corporate-standard documentation.',
    },
  ],
};

export const WHY_CHOOSE_US = [
  {
    id: 'professional-service',
    title: 'Professional Service',
    metric: 'Corporate Standard',
    summary:
      'Every GST filing, tax return, and statutory statement undergoes structured verification for complete compliance accuracy.',
  },
  {
    id: 'transparent-pricing',
    title: 'Transparent Pricing',
    metric: 'Upfront Clarity',
    summary:
      'Clear engagement scopes and predictable retainer or milestone fees tailored to your business size and filing volume.',
  },
  {
    id: 'timely-compliance',
    title: 'Timely Compliance',
    metric: 'Zero Last-Minute Rush',
    summary:
      'Proactive deadline reminders and early document collection help prevent late fees, interest, and compliance notices.',
  },
  {
    id: 'client-focused',
    title: 'Client-Focused Approach',
    metric: 'Dedicated Desk',
    summary:
      'Direct access to experienced tax and accounting advisors who understand Avinashi and Tiruppur trade workflows.',
  },
  {
    id: 'reliable-support',
    title: 'Reliable Business Support',
    metric: 'End-to-End Advisory',
    summary:
      'From initial MSME registration to annual Private Limited compliance and growth planning under one trusted roof.',
  },
];

export const CLIENT_SEGMENTS = [
  {
    id: 'individuals',
    label: 'Individual Taxpayers',
    headline: 'Accurate Income Tax Filing & Proactive Tax Savings',
    description:
      'Salaried professionals, property owners, consultants, and HUFs seeking error-free ITR filing, capital gains calculation, and advance tax planning.',
    recommendedServiceIds: ['income-tax-return', 'tax-planning', 'tds-compliance'],
    checklist: ['Form 16 / 26AS & AIS reconciliation', 'Old vs. New Tax Regime comparison', 'Capital gains & deduction review'],
  },
  {
    id: 'traders',
    label: 'Traders & Retailers',
    headline: 'Seamless GST Reconciliation & Margin Visibility',
    description:
      'Wholesale merchants, retail showrooms, and distributors in Avinashi requiring clean monthly GST filings, e-invoicing readiness, and ledger hygiene.',
    recommendedServiceIds: ['gst-services', 'accounting-bookkeeping', 'msme-udyam'],
    checklist: ['GSTR-1 & GSTR-3B timely filing', 'GSTR-2B input tax credit matching', 'Inventory & receivable tracking'],
  },
  {
    id: 'manufacturers',
    label: 'Manufacturers & Textile Units',
    headline: 'Job-Work Compliance, Costing & Working Capital Reports',
    description:
      'Knitwear units, spinning/sizing mills, job-workers, and industrial manufacturers across the Avinashi–Tiruppur belt needing accurate ITC, TDS, and CMA/bank reports.',
    recommendedServiceIds: ['gst-services', 'tds-compliance', 'financial-statements'],
    checklist: ['ITC-04 job-work & e-Way Bill compliance', 'MSME 43B(h) supplier tracking', 'Bank CMA data & provisional statements'],
  },
  {
    id: 'startups',
    label: 'Startups & Entrepreneurs',
    headline: 'Right Entity Structure & Day-One Licensing Readiness',
    description:
      'First-time founders launching D2C brands, tech ventures, or modern service enterprises who need fast registration and clean cap-table/compliance foundations.',
    recommendedServiceIds: ['company-registration', 'llp-registration', 'business-licensing', 'msme-udyam'],
    checklist: ['Entity selection (Proprietorship vs. LLP vs. Pvt Ltd)', 'UDYAM, GST & local trade licensing', 'Founder accounting & burn-rate setup'],
  },
  {
    id: 'pvt-ltd',
    label: 'Private Limited Companies',
    headline: 'Structured MCA/ROC Governance & Statutory Filings',
    description:
      'Incorporated companies managing board minutes, ROC annual returns, statutory registers, TDS schedules, and investor-ready financial reporting.',
    recommendedServiceIds: ['pvt-ltd-compliance', 'financial-statements', 'tax-planning', 'business-advisory'],
    checklist: ['AOC-4, MGT-7 & DIR-3 KYC timelines', 'Quarterly TDS & Advance Tax computation', 'Board & AGM statutory documentation'],
  },
  {
    id: 'smes',
    label: 'Small & Medium Enterprises',
    headline: 'Scalable Bookkeeping, Tax Planning & Growth Strategy',
    description:
      'Growing family enterprises and multi-branch SMEs transitioning from manual records to structured MIS reporting, compliance calendars, and profit advisory.',
    recommendedServiceIds: ['accounting-bookkeeping', 'business-advisory', 'financial-statements', 'tds-compliance'],
    checklist: ['Monthly P&L, cash flow & aging MIS', 'Tax efficiency & statutory audit readiness', 'Expansion & credit-facility advisory'],
  },
];

export const SERVICES = [
  {
    id: 'gst-services',
    number: '01',
    title: 'GST Registration & GST Returns',
    category: 'Taxation & GST',
    shortDesc:
      'New GST registration, amendments, monthly/quarterly GSTR-1 & GSTR-3B filings, GSTR-2B ITC reconciliation, and annual returns.',
    overview:
      'Complete Goods & Services Tax lifecycle management designed to protect your Input Tax Credit (ITC), avoid portal mismatches, and keep your business 100% compliant.',
    idealFor: 'Traders, Retailers, Manufacturers, Job-Workers, Contractors & E-Commerce Sellers',
    deliverables: [
      'New GSTIN registration, core/non-core amendments & LUT filing',
      'Monthly & QRMP filings (GSTR-1, GSTR-3B, CMP-08)',
      'Automated GSTR-2B vs. Purchase Register ITC reconciliation',
      'Annual GSTR-9 / 9C preparation & notice reply assistance',
    ],
    documents: ['PAN & Aadhaar of Proprietor/Directors', 'Business Address Proof & Electricity Bill', 'Bank Statement / Cancelled Cheque', 'Purchase & Sales Invoice Register'],
    turnaround: '3–7 Working Days (Registration)',
    pkaAdvantage:
      'Line-by-line GSTR-2B vs. Purchase Register reconciliation before every GSTR-3B submission so your Input Tax Credit stays protected from DRC-01C notices.',
  },
  {
    id: 'income-tax-return',
    number: '02',
    title: 'Income Tax Return Filing',
    category: 'Taxation & GST',
    shortDesc:
      'Accurate ITR preparation and filing for individuals, proprietors, firms, LLPs, and Private Limited companies with AIS/26AS matching.',
    overview:
      'Comprehensive direct tax filing that reconciles Form 26AS, AIS, and TIS data before submission—preventing defective return notices and maximizing eligible deductions.',
    idealFor: 'Salaried Individuals, Business Owners, Professionals, Partnership Firms & Corporates',
    deliverables: [
      'ITR-1 through ITR-7 preparation and e-verification support',
      'AIS / TIS / Form 26AS full reconciliation prior to filing',
      'Old vs. New Tax Regime optimization analysis',
      'Capital gains, rental income & presumptive tax (44AD/44ADA) computation',
    ],
    documents: ['PAN & Aadhaar', 'Form 16 / 16A & Bank Statements', 'AIS / TIS Summary', 'Investment & Deduction Proofs'],
    turnaround: '2–5 Working Days',
    pkaAdvantage:
      'Side-by-side Old vs. New Regime simulation and full AIS/TIS verification before upload—eliminating common interest, dividend, and capital-gain mismatches.',
  },
  {
    id: 'tds-compliance',
    number: '03',
    title: 'TDS Returns & Compliance',
    category: 'Taxation & GST',
    shortDesc:
      'End-to-end TDS calculation, monthly challan payments, quarterly Form 24Q/26Q/27Q filings, and Form 16/16A certificate generation.',
    overview:
      'Eliminate TDS defaults, late-deduction interest, and disallowance of expenses under Section 40(a)(ia) with disciplined monthly TDS tracking.',
    idealFor: 'Companies, Firms, Manufacturers & Businesses making contractor, rent, salary, or professional payments',
    deliverables: [
      'Section-wise TDS applicability review (192, 194C, 194H, 194I, 194J, 194Q)',
      'Monthly Challan 281 calculation & payment scheduling',
      'Quarterly 24Q, 26Q, 27Q return filing & TRACES Form 16/16A issuance',
      'TDS correction statements & default resolution',
    ],
    documents: ['TAN Details', 'Salary & Vendor Payment Ledgers', 'Challan Receipts', 'Vendor PAN Verification Sheet'],
    turnaround: 'Quarterly & Monthly Cycle',
    pkaAdvantage:
      'Pre-payment section checks (194C vs. 194J vs. 194I) and vendor PAN validation each month—preventing TRACES short-deduction notices and 30% expense disallowance.',
  },
  {
    id: 'accounting-bookkeeping',
    number: '04',
    title: 'Accounting & Bookkeeping',
    category: 'Accounting & Reporting',
    shortDesc:
      'Structured day-to-day bookkeeping, ledger scrutiny, bank reconciliation, receivables/payables tracking, and audit-ready books.',
    overview:
      'Clean, accurate accounting is the backbone of every profitable business. We maintain real-time books that give you clarity on cash flow, debtor aging, and margins.',
    idealFor: 'SMEs, Traders, Textile Units, Service Providers & Growing Businesses',
    deliverables: [
      'Sales, purchase, expense, and journal voucher accounting',
      'Bank, cash, and credit card reconciliation',
      'Sundry debtor & creditor aging schedules',
      'Year-end trial balance finalization and audit schedules',
    ],
    documents: ['Bank Statements', 'Sales & Purchase Bills', 'Expense Vouchers', 'Previous Year Balance Sheet'],
    turnaround: 'Weekly / Monthly Retainer',
    pkaAdvantage:
      'Books are maintained GST-synced and MSME 43B(h)-aware all year round—so you get real monthly profit & receivable visibility instead of waiting until March.',
  },
  {
    id: 'company-registration',
    number: '05',
    title: 'Company Registration',
    category: 'Registrations & Licensing',
    shortDesc:
      'Seamless incorporation of Private Limited, One Person Company (OPC), and Section 8 entities with PAN, TAN, DIN, and MOA/AOA.',
    overview:
      'Launch your corporate entity smoothly with guided name reservation, Digital Signature Certificates (DSC), SPICe+ filing, and post-incorporation bank readiness.',
    idealFor: 'Startups, Scaling Family Businesses, Exporters & Multi-Founder Ventures',
    deliverables: [
      'Name availability search & RUN / SPICe+ Part A reservation',
      'Director DSC & DIN allotment',
      'MOA, AOA drafting & Certificate of Incorporation with PAN/TAN',
      'INC-20A Commencement of Business & first board compliance',
    ],
    documents: ['Directors PAN, Aadhaar & Passport Photo', 'Bank Statement / Utility Bill (Director Address)', 'Registered Office NOC & Rental Agreement'],
    turnaround: '7–12 Working Days',
    pkaAdvantage:
      'Includes custom object-clause drafting, share-capital structuring, and post-incorporation INC-20A & GST/UDYAM coordination—not just a bare Certificate of Incorporation.',
  },
  {
    id: 'pvt-ltd-compliance',
    number: '06',
    title: 'Private Limited Company Compliance',
    category: 'Corporate & Advisory',
    shortDesc:
      'Annual ROC/MCA filings (AOC-4, MGT-7/7A), DIR-3 KYC, board meeting minutes, statutory registers, and event-based MCA forms.',
    overview:
      'Stay protected from heavy per-day MCA penalties and director disqualification with an organized annual secretarial and statutory calendar.',
    idealFor: 'Incorporated Private Limited Companies & OPCs',
    deliverables: [
      'Annual ROC filings (AOC-4, MGT-7 / MGT-7A, ADT-1)',
      'Director KYC (DIR-3 KYC) & DPT-3 annual return',
      'Board meeting notices, agendas, minutes & AGM documentation',
      'Share transfer, director appointment/resignation & capital increase filings',
    ],
    documents: ['Audited Financial Statements', 'Director DIN & DSC', 'Shareholding & Register Records'],
    turnaround: 'Ongoing Annual Calendar',
    pkaAdvantage:
      'Consolidated annual ROC + Income Tax + TDS calendar tracked proactively so directors never face ₹100/day MCA late-filing penalties or DIN deactivation.',
  },
  {
    id: 'llp-registration',
    number: '07',
    title: 'LLP Registration & Compliance',
    category: 'Registrations & Licensing',
    shortDesc:
      'Limited Liability Partnership formation, LLP Agreement drafting, Form 11 & Form 8 annual ROC filings, and partner changes.',
    overview:
      'Combine operational flexibility with limited liability protection. We handle incorporation through annual MCA compliance for LLPs.',
    idealFor: 'Professional Practices, Joint Ventures, Consultants & SME Partnerships',
    deliverables: [
      'FiLLiP incorporation, DPIN & LLP Name Approval',
      'Custom LLP Agreement drafting & Form 3 filing',
      'Annual Form 11 (Annual Return) & Form 8 (Statement of Accounts)',
      'Partner admission, retirement & capital contribution modifications',
    ],
    documents: ['Designated Partners PAN & ID/Address Proof', 'Office Address Proof & NOC', 'Capital Contribution Ratio'],
    turnaround: '10–14 Working Days (Setup)',
    pkaAdvantage:
      'Bespoke LLP Agreements covering profit-sharing, partner remuneration, and exit clauses paired with timely Form 3, Form 11, and Form 8 reminders.',
  },
  {
    id: 'msme-udyam',
    number: '08',
    title: 'MSME / UDYAM Registration',
    category: 'Registrations & Licensing',
    shortDesc:
      'Official UDYAM Registration, NIC code classification, certificate updates, and advisory on MSME scheme & payment protection benefits.',
    overview:
      'Unlock priority sector lending, collateral-free credit schemes, government tender preferences, and delayed-payment protection under the MSMED Act.',
    idealFor: 'Micro, Small & Medium Manufacturers, Traders & Service Enterprises',
    deliverables: [
      'Accurate NIC activity classification (Manufacturing / Services / Trading)',
      'Instant UDYAM Registration Certificate generation',
      'Existing Udyog Aadhaar migration & turnover/investment updates',
      'Guidance on Section 43B(h) & TReDS onboarding readiness',
    ],
    documents: ['Proprietor/Partner/Director Aadhaar & PAN', 'Business Bank Account Details', 'GSTIN (if applicable)'],
    turnaround: '1–2 Working Days',
    pkaAdvantage:
      'Verified NIC-code selection so your manufacturing or trading unit qualifies accurately for bank subsidies, tenders, and Section 43B(h) buyer-payment protection.',
  },
  {
    id: 'business-licensing',
    number: '09',
    title: 'Business Registration & Licensing Assistance',
    category: 'Registrations & Licensing',
    shortDesc:
      'Assistance for Partnership Firms, Trade Licenses, Import-Export Code (IEC), FSSAI, Shop & Establishment, and Professional Tax.',
    overview:
      'Single-window coordination for essential statutory registrations so your commercial operations in Tamil Nadu start without regulatory bottlenecks.',
    idealFor: 'New Shops, Exporters, Food Businesses, Warehouses & Local Service Providers',
    deliverables: [
      'Partnership Deed drafting & Firm Registration',
      'DGFT Import Export Code (IEC) registration & annual update',
      'FSSAI Basic/State registration & Trade License guidance',
      'PAN, TAN & Tamil Nadu Shops/Establishment compliance support',
    ],
    documents: ['Promoter KYC Documents', 'Premises Lease / Ownership Proof', 'Activity & Product Scope'],
    turnaround: '3–10 Working Days',
    pkaAdvantage:
      'Single-window coordination across DGFT IEC, FSSAI, Partnership Deeds, and local Tamil Nadu commercial licenses—saving founders weeks of fragmented follow-ups.',
  },
  {
    id: 'financial-statements',
    number: '10',
    title: 'Financial Statements & Business Reports',
    category: 'Accounting & Reporting',
    shortDesc:
      'Preparation of Balance Sheet, Profit & Loss Statements, Cash Flow, Provisional Financials, and CMA Data for bank finance.',
    overview:
      'Decision-grade financial statements and bank-ready project/CMA reports that communicate your business strength clearly to lenders and stakeholders.',
    idealFor: 'Businesses applying for CC/OD/Term Loans, Tenders, or Management Reviews',
    deliverables: [
      'Profit & Loss Account, Balance Sheet & Cash Flow Statement',
      'CMA Data & Projected Financials for bank credit facilities',
      'Monthly Management Information System (MIS) & ratio analysis',
      'Net-worth & turnover certification coordination',
    ],
    documents: ['Trial Balance & Ledger Extracts', 'Existing Loan Sanction Letters', '2–3 Years Historical Financials'],
    turnaround: '4–7 Working Days',
    pkaAdvantage:
      'Banker-ready CMA data, DSCR/current-ratio modeling, and clear provisional financials built to pass credit-appraisal scrutiny smoothly.',
  },
  {
    id: 'tax-planning',
    number: '11',
    title: 'Tax Planning & Consultancy',
    category: 'Corporate & Advisory',
    shortDesc:
      'Legitimate tax optimization, advance tax scheduling, capital gains structuring, and proactive advisory before financial year-end.',
    overview:
      'Tax planning should happen throughout the year—not on March 30. We structure remuneration, depreciation, deductions, and entity choices legally to optimize outflow.',
    idealFor: 'High-Income Individuals, Business Owners, Directors & Growing Firms',
    deliverables: [
      'Quarterly Advance Tax estimation & cash-outflow planning',
      'Salary vs. Dividend vs. Partner Remuneration structuring',
      'Capital Gains exemption planning (Sec 54 / 54EC / 54F)',
      'Notice assessment & tax risk health check',
    ],
    documents: ['Prior Year ITRs', 'YTD Profit Estimate', 'Asset Sale / Investment Plans'],
    turnaround: 'Scheduled Consultation',
    pkaAdvantage:
      'Year-round quarterly advance-tax reviews and lawful remuneration structuring rather than last-minute March adjustments.',
  },
  {
    id: 'business-advisory',
    number: '12',
    title: 'Business Advisory Services',
    category: 'Corporate & Advisory',
    shortDesc:
      'Strategic guidance on business structuring, unit economics, cash-flow governance, internal controls, and sustainable expansion.',
    overview:
      'Partnering beyond compliance to help Avinashi and Tiruppur entrepreneurs make confident financial, operational, and expansion decisions.',
    idealFor: 'Founders, Family Business Successors, Manufacturers & SME Management',
    deliverables: [
      'Business health diagnostics & profitability analysis',
      'Working capital cycle & inventory-to-cash optimization',
      'Proprietorship-to-Pvt Ltd conversion roadmap',
      'Quarterly CFO-style advisory review sessions',
    ],
    documents: ['Current Financial & MIS Reports', 'Growth / Expansion Objectives'],
    turnaround: 'Ongoing / Project Basis',
    pkaAdvantage:
      'Virtual CFO-style margin diagnostics, job-work/inventory cycle reviews, and expansion roadmaps tailored specifically to regional SMEs.',
  },
];

export const PKA_COMPARISON = [
  {
    dimension: 'GST & Input Tax Credit',
    typical: 'Files GSTR-3B directly from purchase register without checking supplier uploads.',
    pka: 'Runs line-by-line GSTR-2B reconciliation & QRMP vendor alerts before every filing.',
  },
  {
    dimension: 'Tax Planning Timing',
    typical: 'Last-minute calculation in March/July with limited options left to save tax.',
    pka: 'Quarterly advance-tax reviews, regime modeling & capital gains structuring all year.',
  },
  {
    dimension: 'Accounting & MIS',
    typical: 'Year-end data entry only—owners have no mid-year profit or debtor clarity.',
    pka: 'Monthly GST-synced bookkeeping, cash-flow visibility & MSME 43B(h) vendor tracking.',
  },
  {
    dimension: 'Pricing & Accountability',
    typical: 'Unclear fee scope, missed calls, and reactive handling after notices arrive.',
    pka: 'Written upfront scope, proactive due-date reminders & direct Avinashi advisor access.',
  },
];

export const BUSINESS_SOLUTIONS = [
  {
    id: 'startup-support',
    title: 'Startup Business Support',
    badge: 'Launch & Structure',
    summary:
      'Complete launchpad for entrepreneurs—choosing between Proprietorship, LLP, or Private Limited, obtaining PAN/TAN/GST/UDYAM, and establishing clean accounting from day one.',
    outcomes: [
      'Right legal entity & tax registration roadmap',
      'Zero compliance blind spots in Year 1',
      'Investor and bank-ready documentation setup',
    ],
  },
  {
    id: 'small-business-accounting',
    title: 'Small Business Accounting',
    badge: 'Daily Clarity',
    summary:
      'Reliable monthly bookkeeping, GST-synced invoicing discipline, bank reconciliation, and receivables tracking designed for traders, retail shops, and local service firms.',
    outcomes: [
      'Clean monthly Profit & Loss and cash summary',
      'Early alerts on overdue customer payments',
      'Smooth, stress-free year-end tax finalization',
    ],
  },
  {
    id: 'company-compliance',
    title: 'Company Compliance Management',
    badge: 'Zero-Penalty Governance',
    summary:
      'A single managed calendar covering GST, TDS, Advance Tax, PF/ESI coordination, and MCA/ROC statutory filings so promoters never miss a deadline.',
    outcomes: [
      'Pre-deadline document checklists every month',
      'Consolidated status tracker for directors',
      'Protection from statutory interest & late fees',
    ],
  },
  {
    id: 'business-growth',
    title: 'Business Growth Consultancy',
    badge: 'Scale with Confidence',
    summary:
      'Margin diagnostics, product/job-work costing review, credit-readiness CMA reporting, and expansion structuring for growing Avinashi & Tiruppur enterprises.',
    outcomes: [
      'Clearer visibility on profitable lines & cost leaks',
      'Structured financials for bank OD/Term Loans',
      'Strategic guidance for multi-unit expansion',
    ],
  },
  {
    id: 'financial-management',
    title: 'Financial Management Support',
    badge: 'Virtual Finance Desk',
    summary:
      'Ongoing MIS reporting, cash-flow forecasting, working-capital budgeting, and vendor/MSME payment compliance without hiring a full-time senior finance controller.',
    outcomes: [
      'Monthly board-grade financial packs',
      'Cash-flow runway & working-capital discipline',
      'Actionable review calls with senior advisors',
    ],
  },
];

export const ENTITY_COMPARISON = [
  {
    feature: 'Legal Liability',
    proprietorship: 'Unlimited personal liability',
    llp: 'Limited to partner contribution',
    pvtLtd: 'Limited to share capital',
  },
  {
    feature: 'Ideal For',
    proprietorship: 'Solo traders, local shops & freelancers',
    llp: 'Joint ventures, agencies & SME firms',
    pvtLtd: 'Growth startups, exporters & scalable SMEs',
  },
  {
    feature: 'Annual Compliance',
    proprietorship: 'ITR + GST (if applicable)',
    llp: 'ITR + Form 8 & Form 11 (MCA)',
    pvtLtd: 'ITR + AOC-4, MGT-7, Board Meetings & Audit',
  },
  {
    feature: 'Bank & Investor Credibility',
    proprietorship: 'Moderate (owner-dependent)',
    llp: 'High for banking & tenders',
    pvtLtd: 'Highest for equity funding & corporate contracts',
  },
  {
    feature: 'Setup Timeline',
    proprietorship: '2–4 Working Days',
    llp: '10–14 Working Days',
    pvtLtd: '7–12 Working Days',
  },
];

export const COMPLIANCE_CALENDAR = [
  {
    period: 'Monthly',
    items: [
      { due: '7th', title: 'TDS / TCS Payment', code: 'Challan 281', note: 'Deposit tax deducted during the preceding month.' },
      { due: '11th', title: 'GSTR-1 Filing', code: 'Outward Supplies', note: 'Monthly return for regular GST taxpayers (turnover > ₹5 Cr or opted monthly).' },
      { due: '13th', title: 'IFF (QRMP)', code: 'Optional B2B Invoices', note: 'Invoice Furnishing Facility for quarterly GST filers.' },
      { due: '20th', title: 'GSTR-3B Filing & Payment', code: 'Summary Return', note: 'Monthly GST tax payment & ITC set-off after 2B reconciliation.' },
    ],
  },
  {
    period: 'Quarterly',
    items: [
      { due: '22nd / 24th', title: 'QRMP GSTR-3B', code: 'Tamil Nadu: 22nd', note: 'Quarterly GST return for Tamil Nadu QRMP taxpayers.' },
      { due: '31st (Jul/Oct/Jan/May)', title: 'TDS Returns (24Q / 26Q)', code: 'TRACES Filing', note: 'Quarterly statement of salary and non-salary tax deductions.' },
      { due: '15th (Jun/Sep/Dec/Mar)', title: 'Advance Tax Installments', code: '15% / 45% / 75% / 100%', note: 'Applies if estimated annual tax liability exceeds ₹10,000.' },
    ],
  },
  {
    period: 'Annual',
    items: [
      { due: '30th May', title: 'LLP Form 11', code: 'MCA Annual Return', note: 'Mandatory annual summary of partners and contributions.' },
      { due: '31st July', title: 'Non-Audit ITR Due Date', code: 'Individuals / SMEs', note: 'Annual Income Tax Return for non-audit taxpayers.' },
      { due: '30th Sept', title: 'DIR-3 KYC & AGM', code: 'Directors / Pvt Ltd', note: 'Annual KYC for every DIN holder and Annual General Meeting.' },
      { due: '30th Oct / Nov', title: 'AOC-4, MGT-7 & LLP Form 8', code: 'ROC Financials', note: 'Annual financial statement & return filings with Registrar of Companies.' },
      { due: '31st Dec', title: 'GST Annual Return (GSTR-9/9C)', code: 'Annual GST', note: 'Annual GST reconciliation & self-certified statement (where applicable).' },
    ],
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'PKARTHICK ASSOCIATES streamlined our monthly GSTR-1 and 2B reconciliations completely. We no longer worry about vendor credit mismatches or missed TDS dates.',
    author: 'R. Muruganandam',
    role: 'Managing Partner, Knitwear & Apparel Unit — Avinashi',
    service: 'GST & Bookkeeping',
  },
  {
    quote:
      'From our Private Limited incorporation and UDYAM registration to quarterly board compliance and CMA bank reports, their clarity and turnaround time have been exemplary.',
    author: 'S. Karthikeyan',
    role: 'Director, Precision Engineering & Components — Tiruppur Road',
    service: 'Company Registration & ROC',
  },
  {
    quote:
      'What sets them apart is transparent fees and proactive tax planning. Instead of rushing in March, we review our advance tax and margins every quarter.',
    author: 'V. Lakshmi Narayanan',
    role: 'Proprietor, Wholesale Textile & Hardware Trading — Avinashi',
    service: 'Tax Planning & Financial Reports',
  },
];

export const FAQS = [
  {
    question: 'Where is PKARTHICK ASSOCIATES located, and do you serve clients outside Avinashi?',
    answer:
      'Our office is located at First Floor, Balamurugan Complex, Avinashi, Tamil Nadu – 641654. While we actively serve businesses across Avinashi, Tiruppur, and Coimbatore in person, we also support clients across Tamil Nadu and India via digital document sharing and online video consultations.',
  },
  {
    question: 'What documents are needed to start GST Registration or Income Tax Return filing?',
    answer:
      'For GST Registration, we typically need PAN, Aadhaar, passport photo, business address proof (rental agreement/NOC and electricity bill), and bank account proof. For ITR filing, PAN, Aadhaar, bank statements, Form 16/16A, and investment details are sufficient to get started. Book a quick call and we will send you a customized checklist.',
  },
  {
    question: 'How do you price your accounting, GST, and advisory services?',
    answer:
      'We follow transparent, upfront pricing based on your entity type, transaction volume, and filing scope. Before onboarding, we share a clear written proposal covering one-time setup fees or monthly retainers with zero hidden charges.',
  },
  {
    question: 'Can you help convert my existing Proprietorship or Partnership into a Private Limited Company or LLP?',
    answer:
      'Yes. We evaluate your turnover, tax impact, banking requirements, and liability goals before guiding you through entity conversion, fresh PAN/TAN/GST transition, and ROC compliance.',
  },
  {
    question: 'How quickly can I book an appointment or send a service enquiry?',
    answer:
      'You can schedule an in-person, phone, or video consultation directly on our Contact page or reach us immediately on +91 88703 93866 via call or WhatsApp.',
  },
];
