import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Search, Scale } from 'lucide-react';
import RevealSection from '../components/RevealSection';
import ServiceDetailModal from '../components/ServiceDetailModal';
import ServiceIcon from '../components/ServiceIcon';
import { ENTITY_COMPARISON, SERVICES } from '../data/firmData';
import { usePageSEO } from '../hooks/usePageSEO';

const CATEGORIES = [
  'All Services',
  'Taxation & GST',
  'Accounting & Reporting',
  'Registrations & Licensing',
  'Corporate & Advisory',
];

export default function ServicesPage() {
  usePageSEO({
    title: 'Our Services — GST, Income Tax, TDS, Bookkeeping & Company Registration',
    description:
      'Explore all 12 services offered by PKARTHICK ASSOCIATES in Avinashi: GST Registration & Returns, ITR Filing, TDS, Bookkeeping, Company & LLP Registration, MSME UDYAM, Financial Statements & Business Advisory.',
    keywords:
      'GST Registration Avinashi, Income Tax Return Filing Avinashi, TDS Return Filing, Accounting Bookkeeping Avinashi, Private Limited Company Registration Avinashi, MSME UDYAM Registration',
    path: '/services',
  });

  const [searchParams] = useSearchParams();
  const [category, setCategory] = useState('All Services');
  const [query, setQuery] = useState('');
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    const focusId = searchParams.get('focus');
    if (focusId) {
      const found = SERVICES.find((s) => s.id === focusId);
      if (found) setSelectedService(found);
    }
  }, [searchParams]);

  const filteredServices = SERVICES.filter((svc) => {
    const matchesCategory = category === 'All Services' || svc.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      svc.title.toLowerCase().includes(q) ||
      svc.shortDesc.toLowerCase().includes(q) ||
      svc.idealFor.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  return (
    <>
      {/* Header */}
      <section className="bg-navy-950 text-ivory py-16 sm:py-20 bg-architectural-grid">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl animate-fade-up">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
              Our Services (01 – 12)
            </span>
            <h1 className="mt-2 font-serif text-4xl font-bold text-white sm:text-5xl">
              Comprehensive Taxation, Accounting &amp; Corporate Compliance
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ivory/80 sm:text-lg">
              Click any service card below to inspect exact deliverables, required documents, and
              typical turnaround times, or submit a direct service request.
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Services Grid */}
      <section className="bg-ivory py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Controls */}
          <div className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-xs ring-1 ring-navy-900/10 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    category === cat
                      ? 'bg-navy-900 text-ivory shadow-xs ring-1 ring-gold/50'
                      : 'bg-ivory text-navy-900 hover:bg-stone'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-body" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search GST, ITR, UDYAM, ROC..."
                className="w-full rounded-lg border border-navy-900/15 bg-ivory/70 py-2 pl-9 pr-3 text-sm text-navy-900 outline-none focus:border-gold focus:bg-white"
              />
            </div>
          </div>

          {/* Grid */}
          {filteredServices.length === 0 ? (
            <div className="mt-10 rounded-2xl bg-white p-10 text-center ring-1 ring-navy-900/10">
              <p className="text-sm text-slate-body">
                No matching services found for &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All Services');
                  setQuery('');
                }}
                className="mt-3 text-xs font-bold uppercase tracking-wider text-gold-dark hover:underline cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredServices.map((svc) => (
                <div
                  key={svc.id}
                  className="flex flex-col justify-between rounded-2xl bg-white p-6 shadow-xs ring-1 ring-navy-900/10 hover:ring-gold hover:shadow-lg transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold">
                        <ServiceIcon id={svc.id} className="h-5 w-5" />
                      </div>
                      <span className="font-serif text-2xl font-bold text-navy-900/25 tabular-nums">
                        {svc.number}
                      </span>
                    </div>

                    <div className="mt-4 text-[11px] font-bold uppercase tracking-wider text-gold-dark">
                      {svc.category}
                    </div>
                    <h2 className="mt-1 font-serif text-2xl font-bold text-navy-900">
                      {svc.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-body">{svc.shortDesc}</p>

                    <ul className="mt-4 space-y-1.5 border-t border-navy-900/10 pt-4">
                      {svc.deliverables.slice(0, 2).map((deliv) => (
                        <li key={deliv} className="flex items-start gap-2 text-xs text-navy-900">
                          <CheckCircle2 className="h-3.5 w-3.5 text-gold-dark shrink-0 mt-0.5" />
                          <span>{deliv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-2 border-t border-navy-900/10 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedService(svc)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy-900 hover:text-gold-dark cursor-pointer"
                    >
                      <span>View Checklist</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <Link
                      to={`/contact?tab=service&service=${encodeURIComponent(svc.title)}`}
                      className="rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-semibold text-ivory hover:bg-navy-800 transition-colors"
                    >
                      Request Service
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Interactive Business Entity Comparison Guide */}
      <section className="bg-white py-16 sm:py-20 border-t border-navy-900/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
                  <Scale className="h-3.5 w-3.5" />
                  <span>Registration Decision Matrix</span>
                </span>
                <h2 className="mt-2 font-serif text-3xl font-bold text-navy-900 sm:text-4xl">
                  Proprietorship vs. LLP vs. Private Limited Company
                </h2>
              </div>
              <Link
                to="/contact?tab=appointment"
                className="text-sm font-semibold text-navy-900 hover:text-gold-dark"
              >
                Need help choosing? Book advisory &rarr;
              </Link>
            </div>

            {/* Mobile Stacked Comparison Cards */}
            <div className="mt-8 space-y-4 md:hidden">
              {ENTITY_COMPARISON.map((row) => (
                <div
                  key={row.feature}
                  className="rounded-2xl border border-navy-900/12 bg-ivory/70 p-4 space-y-2.5"
                >
                  <div className="text-xs font-extrabold uppercase tracking-wider text-gold-dark">
                    {row.feature}
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="rounded-lg bg-white p-2.5 ring-1 ring-navy-900/10">
                      <span className="font-bold text-navy-900">Sole Proprietorship: </span>
                      <span className="text-slate-body">{row.proprietorship}</span>
                    </div>
                    <div className="rounded-lg bg-white p-2.5 ring-1 ring-navy-900/10">
                      <span className="font-bold text-navy-900">LLP: </span>
                      <span className="text-slate-body">{row.llp}</span>
                    </div>
                    <div className="rounded-lg bg-navy-900 p-2.5 text-ivory">
                      <span className="font-bold text-gold-light">Private Limited: </span>
                      <span>{row.pvtLtd}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Tablet, Laptop & Desktop Comparison Table */}
            <div className="mt-8 hidden md:block overflow-x-auto rounded-2xl border border-navy-900/15 shadow-xs">
              <table className="w-full text-left text-sm">
                <thead className="bg-navy-900 text-ivory">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Evaluation Criteria</th>
                    <th className="px-5 py-4 font-semibold">Sole Proprietorship</th>
                    <th className="px-5 py-4 font-semibold">LLP</th>
                    <th className="px-5 py-4 font-semibold text-gold-light">Private Limited</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-900/10 bg-white">
                  {ENTITY_COMPARISON.map((row) => (
                    <tr key={row.feature} className="hover:bg-ivory/70">
                      <td className="px-5 py-4 font-bold text-navy-900">{row.feature}</td>
                      <td className="px-5 py-4 text-slate-body">{row.proprietorship}</td>
                      <td className="px-5 py-4 text-slate-body">{row.llp}</td>
                      <td className="px-5 py-4 font-medium text-navy-900">{row.pvtLtd}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </RevealSection>
        </div>
      </section>

      <ServiceDetailModal service={selectedService} onClose={() => setSelectedService(null)} />
    </>
  );
}
