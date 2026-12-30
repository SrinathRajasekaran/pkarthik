import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  Layers,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';
import RevealSection from '../components/RevealSection';
import ServiceIcon from '../components/ServiceIcon';
import ServiceDetailModal from '../components/ServiceDetailModal';
import TaxUtilitySuite from '../components/TaxUtilitySuite';
import {
  BUSINESS_SOLUTIONS,
  CLIENT_SEGMENTS,
  FAQS,
  FIRM_INFO,
  PKA_COMPARISON,
  SERVICES,
  TESTIMONIALS,
  WHY_CHOOSE_US,
} from '../data/firmData';
import { INSIGHTS } from '../data/insightsData';
import { usePageSEO } from '../hooks/usePageSEO';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const LOCAL_CORRIDOR = [
  'Avinashi – 641654',
  'Tiruppur Textile Belt',
  'Perumanallur',
  'Cheyur',
  'Annur',
  'Coimbatore Corridor',
];

const HERO_TRACKS = [
  {
    id: 'tax',
    label: 'GST & Tax',
    category: 'Taxation & GST',
    headline: 'Zero-Mismatch GST, ITR & TDS Compliance',
    highlight: 'GSTR-1/3B/2B • ITR 1–7 • 24Q/26Q',
  },
  {
    id: 'accounts',
    label: 'Accounts & MIS',
    category: 'Accounting & Reporting',
    headline: 'Decision-Grade Books & Bank CMA Reports',
    highlight: 'Monthly P&L • Reconciliation • CMA Data',
  },
  {
    id: 'setup',
    label: 'Registrations',
    category: 'Registrations & Licensing',
    headline: 'Seamless Company, LLP, UDYAM & Licenses',
    highlight: 'SPICe+ • LLP • MSME • IEC / FSSAI',
  },
  {
    id: 'advisory',
    label: 'ROC & Growth',
    category: 'Corporate & Advisory',
    headline: 'Proactive ROC Governance & Tax Strategy',
    highlight: 'AOC-4/MGT-7 • Tax Planning • CFO Advisory',
  },
];

const LEDGER_CATEGORIES = [
  'All 12 Services',
  'Taxation & GST',
  'Accounting & Reporting',
  'Registrations & Licensing',
  'Corporate & Advisory',
];

export default function HomePage() {
  usePageSEO({
    title: 'Accounting, Tax Consultancy & Business Advisory in Avinashi (641654)',
    description:
      'Welcome to PKARTHICK ASSOCIATES, First Floor, Balamurugan Complex, Avinashi, Tamil Nadu – 641654. Trusted GST Registration & Returns, Income Tax Filing, TDS, Bookkeeping, Company & LLP Registration, and Business Advisory. Call 8870393866.',
    keywords:
      'PKARTHICK ASSOCIATES, Tax Consultant in Avinashi, GST Registration Avinashi 641654, Income Tax Filing Avinashi, Accounting Firm Tiruppur, Business Advisory Avinashi',
    path: '/',
  });

  const [heroTrackId, setHeroTrackId] = useState(HERO_TRACKS[0].id);
  const [ledgerCategory, setLedgerCategory] = useState('All 12 Services');
  const [activeServiceId, setActiveServiceId] = useState(SERVICES[0].id);
  const [activeSegmentId, setActiveSegmentId] = useState(CLIENT_SEGMENTS[0].id);
  const [selectedServiceModal, setSelectedServiceModal] = useState(null);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  const activeTrack = HERO_TRACKS.find((t) => t.id === heroTrackId) || HERO_TRACKS[0];
  const trackServices = SERVICES.filter((s) => s.category === activeTrack.category);

  const ledgerServices = SERVICES.filter(
    (s) => ledgerCategory === 'All 12 Services' || s.category === ledgerCategory
  );
  const spotlightService =
    ledgerServices.find((s) => s.id === activeServiceId) || ledgerServices[0] || SERVICES[0];

  const activeSegment =
    CLIENT_SEGMENTS.find((seg) => seg.id === activeSegmentId) || CLIENT_SEGMENTS[0];
  const recommendedServices = SERVICES.filter((s) =>
    activeSegment.recommendedServiceIds.includes(s.id)
  );

  return (
    <>
      {/* 1. UNIQUE ARCHITECTURAL SPLIT HERO WITH LIVE PRACTICE COMMAND CARD */}
      <section className="relative overflow-hidden bg-navy-950 text-ivory bg-architectural-grid">
        {/* Diagonal Gold K-Angle Motif inspired by PK Logo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-full w-1/2 -skew-x-12 bg-gradient-to-b from-navy-900/70 via-navy-900/40 to-transparent border-l border-gold/20 hidden lg:block"
        />
        <img
          src="/pk-icon-light.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-6 top-1/2 hidden w-[420px] -translate-y-1/2 opacity-[0.045] select-none lg:block animate-float-slow"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Editorial Copy */}
            <div className="lg:col-span-7 space-y-6 animate-fade-up">
              <div className="inline-flex items-center gap-3 rounded-2xl sm:rounded-full border border-gold/45 bg-navy-900/90 px-3.5 py-2 sm:px-4 sm:py-1.5 text-[11px] sm:text-xs font-bold tracking-wider text-gold-light uppercase max-w-full">
                <span className="flex h-8 w-8 sm:h-auto sm:w-auto shrink-0 items-center justify-center rounded-xl bg-navy-950/90 sm:bg-transparent px-1 sm:px-0 ring-1 ring-gold/30 sm:ring-0">
                  <img src="/pk-icon-light.png" alt="PK Monogram" className="h-3.5 w-auto" />
                </span>
                <div className="min-w-0 leading-snug">
                  <span className="block sm:inline">Welcome to PKARTHICK ASSOCIATES</span>
                  <span className="hidden sm:inline mx-1.5 text-gold/70">&bull;</span>
                  <span className="block sm:inline text-[10px] sm:text-xs font-semibold text-ivory/80 sm:text-gold-light mt-0.5 sm:mt-0">
                    {FIRM_INFO.locationShort}
                  </span>
                </div>
              </div>

              <h1 className="font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
                Precision Taxation,{' '}
                <span className="bg-gradient-to-r from-gold-light via-gold to-gold-light bg-clip-text text-transparent">
                  Clean Accounting
                </span>{' '}
                &amp; Strategic Growth.
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg">
                <strong className="text-white">{FIRM_INFO.tagline}</strong> Your Trusted Partner in
                Taxation, Accounting &amp; Business Growth—delivering GST, Income Tax, TDS,
                Bookkeeping, Company &amp; LLP Incorporation, MSME UDYAM, and Advisory with
                uncompromising accuracy.
              </p>

              {/* Hero CTAs */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-1">
                <Link
                  to="/contact?tab=appointment"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-sm font-bold text-navy-950 shadow-lg hover:bg-gold-light transition-all"
                >
                  <CalendarCheck className="h-4 w-4" />
                  <span>Book Consultation</span>
                </Link>
                <a
                  href="#practice-ledger"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-gold/50 bg-navy-900/80 px-5 py-3.5 text-sm font-semibold text-ivory hover:border-gold hover:bg-navy-800 transition-all"
                >
                  <span>Explore 12 Services</span>
                  <ArrowRight className="h-4 w-4 text-gold" />
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hello PKARTHICK ASSOCIATES, I would like to enquire about your tax and accounting services.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-950/60 px-4 py-3.5 text-sm font-semibold text-emerald-200 hover:bg-emerald-900/60 transition-all"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  <span>WhatsApp</span>
                </a>
              </div>

              {/* 4 Brand Pillars */}
              <div className="grid grid-cols-2 gap-3 pt-6 border-t border-gold/20 sm:grid-cols-4">
                {FIRM_INFO.pillars.map((pillar) => (
                  <div key={pillar.title} className="space-y-0.5">
                    <div className="text-sm font-bold text-gold-light">{pillar.title}</div>
                    <div className="text-xs text-ivory/65 leading-snug">
                      {pillar.title === 'Trust' && 'Ethical & Confidential'}
                      {pillar.title === 'Transparency' && 'Upfront Fee Clarity'}
                      {pillar.title === 'Accuracy' && 'Multi-Check Filings'}
                      {pillar.title === 'Professionalism' && 'Zero-Rush Deadlines'}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Interactive 4-Track Practice Explorer */}
            <div className="lg:col-span-5 animate-fade-up" style={{ animationDelay: '120ms' }}>
              <div className="rounded-3xl border border-gold/40 bg-navy-900/95 p-5 shadow-2xl backdrop-blur-xl sm:p-6">
                <div className="flex items-center justify-between border-b border-gold/20 pb-4">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-light">
                      Interactive Practice Explorer
                    </div>
                    <div className="mt-0.5 font-display text-lg font-bold text-white">
                      12 Services Across 4 Divisions
                    </div>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1.5 ring-1 ring-gold/50">
                    <img src="/pk-icon.png" alt="PK Monogram" className="h-6 w-auto" />
                  </div>
                </div>

                {/* 4 Interactive Track Tabs */}
                <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-xl bg-navy-950/90 p-1.5 ring-1 ring-white/10 sm:grid-cols-4">
                  {HERO_TRACKS.map((track) => {
                    const active = track.id === activeTrack.id;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        onClick={() => setHeroTrackId(track.id)}
                        className={`rounded-lg px-2 py-2 text-[11px] font-bold transition-all cursor-pointer ${
                          active
                            ? 'bg-gold text-navy-950 shadow-xs'
                            : 'text-ivory/75 hover:text-white hover:bg-navy-900'
                        }`}
                      >
                        {track.label}
                      </button>
                    );
                  })}
                </div>

                {/* Active Track Spotlight */}
                <div className="mt-4 space-y-3">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-gold-light">
                      {activeTrack.highlight}
                    </div>
                    <div className="mt-0.5 font-display text-base font-bold text-white">
                      {activeTrack.headline}
                    </div>
                  </div>

                  <div className="space-y-2">
                    {trackServices.map((svc) => (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => setSelectedServiceModal(svc)}
                        className="w-full flex items-center justify-between gap-3 rounded-xl bg-navy-950/85 px-3.5 py-2.5 text-left ring-1 ring-white/10 hover:ring-gold/70 transition-all cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="text-xs font-extrabold text-gold-light tabular-nums">
                            {svc.number}
                          </span>
                          <span className="text-xs sm:text-sm font-semibold text-white truncate">
                            {svc.title}
                          </span>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 text-gold shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4 rounded-2xl bg-navy-800/80 p-3.5 ring-1 ring-gold/25 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-ivory/65">
                      Direct Advisory Desk
                    </div>
                    <a
                      href={`tel:+91${FIRM_INFO.phoneRaw}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-white hover:text-gold-light tabular-nums"
                    >
                      <Phone className="h-3.5 w-3.5 text-gold" />
                      <span>{FIRM_INFO.phoneDisplay}</span>
                    </a>
                  </div>
                  <Link
                    to="/contact?tab=service"
                    className="rounded-lg bg-gold/15 px-3 py-1.5 text-xs font-bold text-gold-light ring-1 ring-gold/35 hover:bg-gold hover:text-navy-950 transition-colors"
                  >
                    Request Service &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Regional Local SEO Footprint Bar */}
        <div className="border-t border-gold/20 bg-navy-900/80 py-3.5">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 text-xs sm:px-6 lg:px-8">
            <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-gold-light">
              <MapPin className="h-3.5 w-3.5" />
              <span>Serving Businesses Across:</span>
            </span>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-ivory/80 font-medium">
              {LOCAL_CORRIDOR.map((place) => (
                <span key={place} className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  <span>{place}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. SIGNATURE INTERACTIVE 12-SERVICE ARCHITECTURAL LEDGER */}
      <section id="practice-ledger" className="bg-white py-16 sm:py-20 border-b border-navy-900/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
                  <Layers className="h-3.5 w-3.5" />
                  <span>Practice Ledger &bull; Services 01 to 12</span>
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold text-navy-900 sm:text-4xl">
                  Inspect Every Service, Deliverable &amp; Document Checklist
                </h2>
                <p className="mt-2 text-sm text-slate-body sm:text-base">
                  Select any of our 12 specialized services on the left to inspect exact scope,
                  required documents, and the PKARTHICK ASSOCIATES standard on the right.
                </p>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-xl border border-navy-900/15 bg-ivory px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-navy-900 hover:border-gold transition-colors"
              >
                <span>Open Full Services Directory</span>
                <ArrowRight className="h-3.5 w-3.5 text-gold-dark" />
              </Link>
            </div>

            {/* Category Filter Bar */}
            <div className="mt-7 flex flex-wrap gap-2">
              {LEDGER_CATEGORIES.map((cat) => {
                const active = ledgerCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setLedgerCategory(cat);
                      const firstMatch = SERVICES.find(
                        (s) => cat === 'All 12 Services' || s.category === cat
                      );
                      if (firstMatch) setActiveServiceId(firstMatch.id);
                    }}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-navy-900 text-gold-light ring-1 ring-gold shadow-xs'
                        : 'bg-ivory text-navy-900 ring-1 ring-navy-900/10 hover:bg-stone'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* 2-Column Interactive Ledger + Sticky Spotlight */}
            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
              {/* Left Service Index List (Compact 2-col on mobile/tablet, vertical list on laptop/desktop) */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                {ledgerServices.map((svc) => {
                  const isActive = svc.id === spotlightService.id;
                  return (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => {
                        setActiveServiceId(svc.id);
                        if (typeof window !== 'undefined' && window.innerWidth < 1024) {
                          document
                            .getElementById('ledger-spotlight')
                            ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                        }
                      }}
                      className={`w-full flex items-center justify-between gap-2.5 rounded-2xl px-3.5 py-3 text-left transition-all cursor-pointer ${
                        isActive
                          ? 'bg-navy-900 text-white shadow-lg ring-1 ring-gold'
                          : 'bg-ivory/75 text-navy-900 ring-1 ring-navy-900/10 hover:bg-ivory hover:ring-gold/50'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold tabular-nums ${
                            isActive
                              ? 'bg-gold text-navy-950'
                              : 'bg-white text-navy-900 ring-1 ring-navy-900/10'
                          }`}
                        >
                          {svc.number}
                        </span>
                        <div className="min-w-0">
                          <div
                            className={`text-[10px] font-bold uppercase tracking-wider truncate ${
                              isActive ? 'text-gold-light' : 'text-gold-dark'
                            }`}
                          >
                            {svc.category}
                          </div>
                          <div className="text-xs sm:text-sm font-bold truncate">{svc.title}</div>
                        </div>
                      </div>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 transition-transform ${
                          isActive ? 'text-gold-light translate-x-0.5' : 'text-slate-body/60'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Right Active Service Spotlight */}
              <div
                id="ledger-spotlight"
                className="lg:col-span-7 lg:sticky lg:top-28 rounded-3xl border border-navy-900/12 bg-ivory p-5 shadow-xl sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-navy-900/10 pb-5">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy-900 text-gold-light shadow-sm">
                      <ServiceIcon id={spotlightService.id} className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold-dark">
                        Practice Area {spotlightService.number} &bull; {spotlightService.category}
                      </span>
                      <h3 className="mt-1 font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                        {spotlightService.title}
                      </h3>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-navy-900 ring-1 ring-navy-900/10">
                    <Clock className="h-3.5 w-3.5 text-gold-dark" />
                    <span>{spotlightService.turnaround}</span>
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-slate-body sm:text-base">
                  {spotlightService.overview}
                </p>

                {/* Unique PKA Advantage Callout */}
                <div className="mt-5 rounded-2xl border-l-4 border-gold bg-navy-900 p-4 text-ivory">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-gold-light">
                    Why PKARTHICK ASSOCIATES Is Different Here
                  </div>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-ivory/90">
                    {spotlightService.pkaAdvantage}
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <div className="text-xs font-extrabold uppercase tracking-wider text-navy-900 mb-2.5">
                      Key Deliverables
                    </div>
                    <ul className="space-y-2">
                      {spotlightService.deliverables.map((deliv) => (
                        <li key={deliv} className="flex items-start gap-2 text-xs sm:text-sm text-navy-900">
                          <CheckCircle2 className="h-4 w-4 text-gold-dark shrink-0 mt-0.5" />
                          <span>{deliv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="text-xs font-extrabold uppercase tracking-wider text-navy-900 mb-2.5">
                      Typical Documents Needed
                    </div>
                    <div className="space-y-2">
                      {spotlightService.documents.map((doc) => (
                        <div
                          key={doc}
                          className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-navy-900 ring-1 ring-navy-900/10"
                        >
                          <FileText className="h-3.5 w-3.5 text-gold-dark shrink-0" />
                          <span>{doc}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 text-xs text-slate-body">
                      <strong className="text-navy-900">Ideal For:</strong> {spotlightService.idealFor}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-navy-900/10 flex flex-col gap-3 sm:flex-row">
                  <Link
                    to={`/contact?tab=service&service=${encodeURIComponent(spotlightService.title)}`}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-bold text-ivory hover:bg-navy-800 transition-colors"
                  >
                    <span>Request {spotlightService.title}</span>
                    <ArrowRight className="h-4 w-4 text-gold-light" />
                  </Link>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello PKARTHICK ASSOCIATES, I would like details and fees for "${spotlightService.title}".`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-600/40 bg-emerald-50 px-5 py-3 text-sm font-bold text-emerald-900 hover:bg-emerald-100 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-700" />
                    <span>WhatsApp Desk</span>
                  </a>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 3. WHY WE ARE DIFFERENT — TYPICAL TAX FILERS VS PKARTHICK ASSOCIATES */}
      <section className="bg-navy-900 text-ivory py-16 sm:py-20 bg-architectural-grid">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-light">
                  Beyond Ordinary Return Filing
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                  Many Firms File Forms. We Protect Your Business Year-Round.
                </h2>
              </div>
              <div className="lg:col-span-5 text-sm text-ivory/75">
                Compare reactive compliance with the structured, transparent standard we uphold at
                First Floor, Balamurugan Complex, Avinashi.
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {PKA_COMPARISON.map((row) => (
                <div
                  key={row.dimension}
                  className="rounded-2xl border border-gold/25 bg-navy-950/85 p-6 space-y-4"
                >
                  <div className="text-xs font-extrabold uppercase tracking-wider text-gold-light">
                    {row.dimension}
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-xl bg-white/5 p-3.5 ring-1 ring-white/10">
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-300">
                        <XCircle className="h-3.5 w-3.5" />
                        <span>Typical Filers</span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-ivory/70">{row.typical}</p>
                    </div>
                    <div className="rounded-xl bg-gold/12 p-3.5 ring-1 ring-gold/45">
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-gold-light">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>PKARTHICK ASSOCIATES</span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-white font-medium">
                        {row.pka}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 5 Why Choose Us Pillars Bento */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {WHY_CHOOSE_US.map((item, idx) => (
                <div
                  key={item.id}
                  className="bento-card rounded-2xl border border-gold/25 bg-navy-950/65 p-5 hover:border-gold"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-gold-light">
                      <Award className="h-3.5 w-3.5" />
                      <span>{item.metric}</span>
                    </span>
                    <span className="text-xs font-bold text-gold/40 tabular-nums">0{idx + 1}</span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ivory/75">{item.summary}</p>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 4. INTERACTIVE CLIENT PROFILE NAVIGATOR */}
      <section className="bg-ivory py-16 sm:py-20 bg-light-grid">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Tailored Advisory Navigator</span>
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-navy-900 sm:text-4xl">
                Built for Individuals, Traders, Manufacturers, Startups &amp; Corporates
              </h2>
            </div>

            <div className="mt-7 flex flex-wrap gap-2.5">
              {CLIENT_SEGMENTS.map((segment) => {
                const active = segment.id === activeSegment.id;
                return (
                  <button
                    key={segment.id}
                    type="button"
                    onClick={() => setActiveSegmentId(segment.id)}
                    className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-navy-900 text-ivory shadow-md ring-1 ring-gold'
                        : 'bg-white text-navy-900 ring-1 ring-navy-900/15 hover:ring-gold/60'
                    }`}
                  >
                    {segment.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 rounded-3xl bg-white p-6 shadow-md ring-1 ring-navy-900/10 lg:grid-cols-12 lg:p-8">
              <div className="lg:col-span-6 space-y-4">
                <span className="inline-block rounded-md bg-stone px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold-dark">
                  {activeSegment.label}
                </span>
                <h3 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                  {activeSegment.headline}
                </h3>
                <p className="text-sm leading-relaxed text-slate-body">
                  {activeSegment.description}
                </p>

                <div className="pt-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-navy-900 mb-2.5">
                    Priority Compliance Focus
                  </div>
                  <ul className="space-y-2">
                    {activeSegment.checklist.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-navy-900">
                        <CheckCircle2 className="h-4 w-4 text-gold-dark shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-between rounded-2xl bg-ivory p-5 ring-1 ring-navy-900/10">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-gold-dark mb-3">
                    Recommended Services for {activeSegment.label}
                  </div>
                  <div className="space-y-2.5">
                    {recommendedServices.map((svc) => (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => setSelectedServiceModal(svc)}
                        className="w-full flex items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 text-left ring-1 ring-navy-900/10 hover:ring-gold transition-all cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-gold-light">
                            <ServiceIcon id={svc.id} className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-navy-900">{svc.title}</div>
                            <div className="text-xs text-slate-body line-clamp-1">{svc.shortDesc}</div>
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-gold-dark shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-navy-900/10 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-slate-body">Need a customized scope?</span>
                  <Link
                    to="/contact?tab=appointment"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy-900 hover:text-gold-dark"
                  >
                    <span>Book Profile Consultation</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 5. INTERACTIVE GST & COMPLIANCE UTILITY SUITE */}
      <section className="bg-white py-14 sm:py-16 border-y border-navy-900/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <TaxUtilitySuite />
          </RevealSection>
        </div>
      </section>

      {/* 6. BUSINESS SOLUTIONS BENTO */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
                  Business Solutions
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold text-navy-900 sm:text-4xl">
                  Structured Financial Ecosystems for Every Stage
                </h2>
              </div>
              <Link
                to="/solutions"
                className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-dark"
              >
                <span>Solutions &amp; Statutory Calendar</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
              {BUSINESS_SOLUTIONS.map((sol, idx) => (
                <div
                  key={sol.id}
                  className={`bento-card rounded-2xl bg-white p-6 shadow-xs ring-1 ring-navy-900/10 hover:ring-gold/70 hover:shadow-lg ${
                    idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2'
                  }`}
                >
                  <span className="inline-block rounded-md bg-navy-900 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-gold-light">
                    {sol.badge}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-navy-900">{sol.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-body">{sol.summary}</p>
                  <ul className="mt-4 space-y-1.5 border-t border-navy-900/10 pt-4">
                    {sol.outcomes.map((out) => (
                      <li key={out} className="flex items-start gap-2 text-xs font-medium text-navy-900">
                        <CheckCircle2 className="h-3.5 w-3.5 text-gold-dark shrink-0 mt-0.5" />
                        <span>{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 7. CLIENT TESTIMONIALS */}
      <section className="bg-white py-16 sm:py-20 border-y border-navy-900/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
                Regional Client Confidence
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-navy-900 sm:text-4xl">
                Trusted Across Avinashi &amp; Tiruppur Businesses
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((item) => (
                <div
                  key={item.author}
                  className="bento-card flex flex-col justify-between rounded-2xl bg-ivory p-6 ring-1 ring-navy-900/10 hover:ring-gold/50"
                >
                  <div>
                    <Quote className="h-7 w-7 text-gold/80" />
                    <p className="mt-4 text-sm leading-relaxed text-navy-900">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-navy-900/10">
                    <div className="font-bold text-sm text-navy-900">{item.author}</div>
                    <div className="text-xs text-slate-body mt-0.5">{item.role}</div>
                    <div className="mt-2 inline-block rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-gold-dark ring-1 ring-gold/30">
                      {item.service}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 8. KNOWLEDGE HUB PREVIEW & FAQ */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
                    Knowledge Hub
                  </span>
                  <h2 className="mt-1 font-display text-3xl font-bold text-navy-900">
                    GST &amp; Income Tax Updates
                  </h2>
                </div>
                <Link
                  to="/insights"
                  className="text-xs font-bold uppercase tracking-wider text-navy-900 hover:text-gold-dark"
                >
                  All Articles &rarr;
                </Link>
              </div>

              <div className="space-y-4">
                {INSIGHTS.slice(0, 3).map((post) => (
                  <Link
                    key={post.id}
                    to={`/insights?article=${post.id}`}
                    className="bento-card block rounded-2xl bg-white p-5 ring-1 ring-navy-900/10 hover:ring-gold"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-gold-dark">
                      <span className="inline-flex items-center gap-1.5">
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>{post.category}</span>
                      </span>
                      <span className="text-slate-body">{post.readTime}</span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-navy-900 leading-snug">
                      {post.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-body line-clamp-2">
                      {post.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
                  Common Questions
                </span>
                <h2 className="mt-1 font-display text-3xl font-bold text-navy-900">
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="space-y-3">
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={faq.question}
                      className="rounded-xl bg-white ring-1 ring-navy-900/10 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                        aria-expanded={isOpen}
                      >
                        <span className="text-sm font-bold text-navy-900">{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 text-gold-dark shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-sm leading-relaxed text-slate-body border-t border-navy-900/5 pt-3">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FINAL EXECUTIVE CTA BANNER */}
      <section className="bg-navy-950 text-ivory py-14 sm:py-16 border-t border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-gold/35 bg-navy-900/90 p-7 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-light">
                <ShieldCheck className="h-4 w-4 text-gold" />
                <span>{FIRM_INFO.tagline}</span>
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                Ready for Clearer Books &amp; Timely Compliance?
              </h2>
              <p className="mt-2 text-sm text-ivory/75 sm:text-base">
                Visit us at {FIRM_INFO.fullAddress} or connect with our advisory desk on{' '}
                <span className="font-semibold text-gold-light tabular-nums">
                  {FIRM_INFO.phoneDisplay}
                </span>.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact?tab=appointment"
                className="inline-flex items-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-sm font-bold text-navy-950 hover:bg-gold-light transition-colors"
              >
                <CalendarCheck className="h-4 w-4" />
                <span>Book Consultation</span>
              </Link>
              <a
                href={`tel:+91${FIRM_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-xl border border-gold/50 px-5 py-3.5 text-sm font-semibold text-white hover:bg-navy-800 transition-colors tabular-nums"
              >
                <Phone className="h-4 w-4 text-gold" />
                <span>Call {FIRM_INFO.phoneRaw}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <ServiceDetailModal
        service={selectedServiceModal}
        onClose={() => setSelectedServiceModal(null)}
      />
    </>
  );
}
