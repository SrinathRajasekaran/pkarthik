import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Eye,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Target,
} from 'lucide-react';
import RevealSection from '../components/RevealSection';
import { FIRM_INFO } from '../data/firmData';
import { usePageSEO } from '../hooks/usePageSEO';

const APPROACH_STEPS = [
  {
    step: '01',
    title: 'Assess & Understand',
    desc: 'We review your business model, transaction flow, past returns, and upcoming compliance exposure in detail.',
  },
  {
    step: '02',
    title: 'Structure & Plan',
    desc: 'We map the right entity framework, tax regime, accounting chart, and statutory calendar with upfront fee clarity.',
  },
  {
    step: '03',
    title: 'Execute & Reconcile',
    desc: 'Monthly bookkeeping, GST matching, TDS filings, and MCA returns are verified before every deadline.',
  },
  {
    step: '04',
    title: 'Review & Advise',
    desc: 'Periodic financial statements, tax optimization insights, and growth guidance keep you ahead all year.',
  },
];

const SECTORS = [
  'Knitwear, Apparel & Textile Units',
  'Wholesale & Retail Traders',
  'Manufacturing & Engineering Workshops',
  'Startups & D2C Entrepreneurs',
  'Private Limited Companies & LLPs',
  'Salaried Professionals & Individual Taxpayers',
];

export default function AboutPage() {
  usePageSEO({
    title: 'About Us — Tax, Accounting & Advisory Firm in Avinashi',
    description:
      'Learn about PKARTHICK ASSOCIATES in Avinashi, Tamil Nadu (641654) — our vision, mission, commitment to Trust, Transparency, Accuracy & Professionalism, and 4-step advisory approach.',
    keywords:
      'About PKARTHICK ASSOCIATES, Accounting Firm Avinashi 641654, Tax Consultancy Tiruppur, Balamurugan Complex Avinashi',
    path: '/about',
  });

  return (
    <>
      {/* Page Hero */}
      <section className="bg-navy-950 text-ivory py-16 sm:py-20 bg-architectural-grid">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl animate-fade-up">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
              About PKARTHICK ASSOCIATES
            </span>
            <h1 className="mt-2 font-serif text-4xl font-bold text-white sm:text-5xl">
              Principled Tax, Accounting &amp; Business Advisory in Avinashi
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ivory/80 sm:text-lg">
              Located at <strong>{FIRM_INFO.fullAddress}</strong>, PKARTHICK ASSOCIATES partners
              with ambitious individuals and growing enterprises to bring clarity, compliance
              certainty, and sustainable financial strength.
            </p>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
                Company Introduction
              </span>
              <h2 className="font-serif text-3xl font-bold text-navy-900 sm:text-4xl">
                Built for Businesses That Value Accuracy Over Shortcuts
              </h2>
              <p className="text-sm leading-relaxed text-slate-body sm:text-base">
                Avinashi and the surrounding Tiruppur–Coimbatore corridor represent one of Tamil
                Nadu&rsquo;s most dynamic trading and manufacturing hubs. Businesses here operate
                across tight supply chains, GST job-work cycles, MSME credit requirements, and
                evolving statutory mandates.
              </p>
              <p className="text-sm leading-relaxed text-slate-body sm:text-base">
                PKARTHICK ASSOCIATES was established to give regional business owners, startups,
                and individual taxpayers access to corporate-standard accounting, GST &amp; Income
                Tax precision, and strategic advisory—without the impersonal complexity of distant
                firms.
              </p>
              <div className="inline-flex items-center gap-2 rounded-xl bg-ivory px-4 py-3 text-sm font-semibold text-navy-900 ring-1 ring-gold/40">
                <MapPin className="h-4 w-4 text-gold-dark shrink-0" />
                <span>{FIRM_INFO.fullAddress}</span>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-navy-900 p-7 text-ivory shadow-xl ring-1 ring-gold/30">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
                Regional Industries Served
              </div>
              <h3 className="mt-2 font-serif text-2xl font-bold text-white">
                Deep Familiarity With Local Commerce
              </h3>
              <ul className="mt-5 space-y-3">
                {SECTORS.map((sector) => (
                  <li key={sector} className="flex items-center gap-2.5 text-sm text-ivory/85">
                    <CheckCircle2 className="h-4 w-4 text-gold shrink-0" />
                    <span>{sector}</span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-ivory py-16 sm:py-20 border-y border-navy-900/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl bg-white p-8 shadow-xs ring-1 ring-navy-900/10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-serif text-3xl font-bold text-navy-900">Our Vision</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-body sm:text-base">
                To be the most trusted regional accounting, tax consultancy, and business advisory
                brand in Tamil Nadu—recognized for uncompromising compliance accuracy, ethical
                counsel, and measurable contribution to our clients&rsquo; long-term growth.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-xs ring-1 ring-navy-900/10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold">
                <Target className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-serif text-3xl font-bold text-navy-900">Our Mission</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-body sm:text-base">
                To simplify taxation, bookkeeping, and corporate governance for individuals, SMEs,
                manufacturers, and startups through proactive timelines, transparent pricing, and
                practical financial advisory—delivering on our promise:{' '}
                <em className="font-semibold text-navy-900">{FIRM_INFO.tagline}</em>
              </p>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Our Commitment to Clients */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
                Our Commitment to Clients
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-navy-900 sm:text-4xl">
                Four Pillars Behind Every Engagement
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {FIRM_INFO.pillars.map((pillar, idx) => {
                const icons = [HeartHandshake, ShieldCheck, Compass, Building2];
                const Icon = icons[idx] || ShieldCheck;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-navy-900/10 bg-ivory/60 p-6"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-serif text-2xl font-bold text-navy-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-body">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Our Professional Approach */}
      <section className="bg-navy-900 text-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
                  Our Professional Approach
                </span>
                <h2 className="mt-2 font-serif text-3xl font-bold text-white sm:text-4xl">
                  How We Work With Your Business
                </h2>
              </div>
              <Link
                to="/contact?tab=appointment"
                className="inline-flex items-center gap-2 rounded-lg bg-gold px-5 py-3 text-sm font-bold text-navy-950 hover:bg-gold-light transition-colors"
              >
                <span>Schedule Discovery Call</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {APPROACH_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-gold/25 bg-navy-950/75 p-6"
                >
                  <div className="font-serif text-3xl font-bold text-gold tabular-nums">
                    {item.step}
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/75">{item.desc}</p>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>
    </>
  );
}
