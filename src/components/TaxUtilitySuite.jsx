import { useState } from 'react';
import { Calculator, CheckCircle2, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const GST_SLABS = [5, 12, 18, 28];

const ENTITY_OPTIONS = [
  { id: 'trader', label: 'Trader / Retail Shop' },
  { id: 'manufacturer', label: 'Manufacturer / Textile Unit' },
  { id: 'startup', label: 'New Startup / Founder' },
  { id: 'pvtltd', label: 'Private Limited / LLP' },
];

const TURNOVER_OPTIONS = [
  { id: 'under20', label: 'Below ₹20 Lakhs' },
  { id: '20to150', label: '₹20L – ₹1.5 Crore' },
  { id: 'above150', label: 'Above ₹1.5 Crore' },
];

function getReadinessRecommendations(entity, turnover) {
  const items = ['PAN & Business Bank Account Hygiene', 'Annual Income Tax Return (ITR) & AIS Matching'];
  if (turnover !== 'under20' || entity === 'manufacturer' || entity === 'pvtltd') {
    items.unshift('GST Registration, GSTR-1 & GSTR-2B ITC Matching');
  } else {
    items.unshift('Voluntary GST Check & MSME / UDYAM Registration');
  }

  if (entity === 'manufacturer') {
    items.push('ITC-04 Job-Work Tracking & MSME 43B(h) Vendor Aging');
  } else if (entity === 'startup') {
    items.push('Entity Comparison (Proprietorship vs. LLP vs. Pvt Ltd)');
  } else if (entity === 'pvtltd') {
    items.push('MCA / ROC Annual Filings (AOC-4, MGT-7 & DIR-3 KYC)');
  } else {
    items.push('Monthly Ledger & Cash-Flow Tracking');
  }

  if (turnover === 'above150') {
    items.push('Quarterly TDS (24Q/26Q) & Tax Audit Readiness');
  }
  return items;
}

export default function TaxUtilitySuite() {
  const [activeTool, setActiveTool] = useState('gst');

  // GST Calculator State
  const [amount, setAmount] = useState('50000');
  const [gstRate, setGstRate] = useState(18);
  const [taxMode, setTaxMode] = useState('exclusive'); // 'exclusive' | 'inclusive'
  const [supplyType, setSupplyType] = useState('intra'); // 'intra' | 'inter'

  // Compliance Readiness State
  const [entity, setEntity] = useState('manufacturer');
  const [turnover, setTurnover] = useState('20to150');

  const numericAmount = Math.max(0, parseFloat(amount) || 0);
  let baseAmount = 0;
  let totalGst = 0;
  let grandTotal = 0;

  if (taxMode === 'exclusive') {
    baseAmount = numericAmount;
    totalGst = (baseAmount * gstRate) / 100;
    grandTotal = baseAmount + totalGst;
  } else {
    grandTotal = numericAmount;
    baseAmount = grandTotal / (1 + gstRate / 100);
    totalGst = grandTotal - baseAmount;
  }

  const halfGst = totalGst / 2;
  const fmt = (val) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2,
    }).format(val);

  const checklistItems = getReadinessRecommendations(entity, turnover);

  return (
    <div className="rounded-3xl border border-navy-900/12 bg-white shadow-xl overflow-hidden">
      {/* Top Switcher */}
      <div className="flex flex-col gap-3 bg-navy-900 px-6 py-5 text-white sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/20 text-gold-light ring-1 ring-gold/40">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold-light">
              Interactive Client Toolkit
            </div>
            <h3 className="font-display text-lg font-bold text-white">
              Instant GST Calculator &amp; Compliance Readiness Check
            </h3>
          </div>
        </div>

        <div className="inline-flex rounded-xl bg-navy-950/80 p-1 ring-1 ring-gold/25">
          <button
            type="button"
            onClick={() => setActiveTool('gst')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
              activeTool === 'gst'
                ? 'bg-gold text-navy-950 shadow-xs'
                : 'text-ivory/80 hover:text-white'
            }`}
          >
            <Calculator className="h-3.5 w-3.5" />
            <span>GST Calculator</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTool('readiness')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
              activeTool === 'readiness'
                ? 'bg-gold text-navy-950 shadow-xs'
                : 'text-ivory/80 hover:text-white'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Compliance Check</span>
          </button>
        </div>
      </div>

      {activeTool === 'gst' ? (
        <div className="grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-navy-900 mb-2">
                Invoice / Taxable Amount (₹)
              </label>
              <input
                type="number"
                min="0"
                step="any"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full rounded-xl border border-navy-900/15 bg-ivory px-4 py-3 text-lg font-bold text-navy-900 tabular-nums outline-none focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/25"
                placeholder="Enter amount in INR"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-navy-900 mb-2">
                  GST Rate Slab
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {GST_SLABS.map((slab) => (
                    <button
                      key={slab}
                      type="button"
                      onClick={() => setGstRate(slab)}
                      className={`rounded-lg py-2.5 text-xs font-bold tabular-nums transition-all cursor-pointer ${
                        gstRate === slab
                          ? 'bg-navy-900 text-gold-light ring-1 ring-gold'
                          : 'bg-ivory text-navy-900 ring-1 ring-navy-900/10 hover:bg-stone'
                      }`}
                    >
                      {slab}%
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-navy-900 mb-2">
                  Calculation Type
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setTaxMode('exclusive')}
                    className={`rounded-lg py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                      taxMode === 'exclusive'
                        ? 'bg-navy-900 text-white'
                        : 'bg-ivory text-navy-900 ring-1 ring-navy-900/10'
                    }`}
                  >
                    + Add GST
                  </button>
                  <button
                    type="button"
                    onClick={() => setTaxMode('inclusive')}
                    className={`rounded-lg py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                      taxMode === 'inclusive'
                        ? 'bg-navy-900 text-white'
                        : 'bg-ivory text-navy-900 ring-1 ring-navy-900/10'
                    }`}
                  >
                    Inclusive GST
                  </button>
                </div>
              </div>
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-navy-900 mb-2">
                Supply Jurisdiction
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setSupplyType('intra')}
                  className={`rounded-lg px-3 py-2.5 text-xs font-semibold text-left transition-all cursor-pointer ${
                    supplyType === 'intra'
                      ? 'bg-navy-900 text-white ring-1 ring-gold/60'
                      : 'bg-ivory text-navy-900 ring-1 ring-navy-900/10'
                  }`}
                >
                  Intra-State (Tamil Nadu: CGST + SGST)
                </button>
                <button
                  type="button"
                  onClick={() => setSupplyType('inter')}
                  className={`rounded-lg px-3 py-2.5 text-xs font-semibold text-left transition-all cursor-pointer ${
                    supplyType === 'inter'
                      ? 'bg-navy-900 text-white ring-1 ring-gold/60'
                      : 'bg-ivory text-navy-900 ring-1 ring-navy-900/10'
                  }`}
                >
                  Inter-State (Outside TN: IGST)
                </button>
              </div>
            </div>
          </div>

          {/* Live Breakdown */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-navy-950 p-6 text-ivory ring-1 ring-gold/30">
            <div className="space-y-3.5">
              <div className="text-xs font-bold uppercase tracking-widest text-gold-light">
                GST Tax Breakdown ({gstRate}%)
              </div>
              <div className="flex items-center justify-between text-sm border-b border-white/10 pb-2.5">
                <span className="text-ivory/75">Taxable Base Value</span>
                <span className="font-bold text-white tabular-nums">{fmt(baseAmount)}</span>
              </div>

              {supplyType === 'intra' ? (
                <>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-ivory/75">CGST ({gstRate / 2}%)</span>
                    <span className="font-semibold text-gold-light tabular-nums">
                      {fmt(halfGst)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm border-b border-white/10 pb-2.5">
                    <span className="text-ivory/75">SGST ({gstRate / 2}%)</span>
                    <span className="font-semibold text-gold-light tabular-nums">
                      {fmt(halfGst)}
                    </span>
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-between text-sm border-b border-white/10 pb-2.5">
                  <span className="text-ivory/75">IGST ({gstRate}%)</span>
                  <span className="font-semibold text-gold-light tabular-nums">
                    {fmt(totalGst)}
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between pt-1">
                <span className="text-sm font-semibold text-ivory">Net Invoice Value</span>
                <span className="font-display text-2xl font-bold text-gold-light tabular-nums">
                  {fmt(grandTotal)}
                </span>
              </div>
            </div>

            <a
              href={buildWhatsAppUrl(
                `Hello PKARTHICK ASSOCIATES, I need GST billing/filing assistance (Sample Invoice: ${fmt(
                  grandTotal
                )} at ${gstRate}% GST).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-4 py-3 text-xs font-bold text-navy-950 hover:bg-gold-light transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Need GST Filing Help? Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-navy-900 mb-2">
                1. Your Business Type
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {ENTITY_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setEntity(opt.id)}
                    className={`rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition-all cursor-pointer ${
                      entity === opt.id
                        ? 'bg-navy-900 text-white ring-1 ring-gold'
                        : 'bg-ivory text-navy-900 ring-1 ring-navy-900/10 hover:bg-stone'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-navy-900 mb-2">
                2. Annual Turnover Band
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {TURNOVER_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTurnover(opt.id)}
                    className={`rounded-xl px-3 py-2.5 text-center text-xs font-semibold transition-all cursor-pointer ${
                      turnover === opt.id
                        ? 'bg-navy-900 text-gold-light ring-1 ring-gold'
                        : 'bg-ivory text-navy-900 ring-1 ring-navy-900/10 hover:bg-stone'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between rounded-2xl bg-ivory p-6 ring-1 ring-navy-900/10">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-gold-dark mb-3">
                Recommended Priority Compliance Stack
              </div>
              <ul className="space-y-2.5">
                {checklistItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-navy-900">
                    <CheckCircle2 className="h-4 w-4 text-gold-dark shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={buildWhatsAppUrl(
                `Hello PKARTHICK ASSOCIATES, please share a customized compliance checklist for my ${
                  ENTITY_OPTIONS.find((e) => e.id === entity)?.label
                } (${TURNOVER_OPTIONS.find((t) => t.id === turnover)?.label}).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-3 text-xs font-bold text-ivory ring-1 ring-gold/50 hover:bg-navy-800 transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-gold-light" />
              <span>Send This Profile to Our Advisor</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
