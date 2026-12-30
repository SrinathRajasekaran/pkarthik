import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, CheckCircle2, Layers, ShieldAlert } from 'lucide-react';
import RevealSection from '../components/RevealSection';
import { BUSINESS_SOLUTIONS, COMPLIANCE_CALENDAR } from '../data/firmData';
import { usePageSEO } from '../hooks/usePageSEO';

export default function SolutionsPage() {
  usePageSEO({
    title: 'Business Solutions & Indian Statutory Tax Calendar',
    description:
      'Startup Business Support, Small Business Accounting, Company Compliance Management, Business Growth Consultancy & Financial Management Support by PKARTHICK ASSOCIATES, Avinashi.',
    keywords:
      'Business Solutions Avinashi, Startup Support Tamil Nadu, Small Business Accounting Avinashi, GST Due Date Calendar India, ROC Compliance Calendar',
    path: '/solutions',
  });

  const [activePeriod, setActivePeriod] = useState(COMPLIANCE_CALENDAR[0].period);
  const currentSchedule =
    COMPLIANCE_CALENDAR.find((c) => c.period === activePeriod) || COMPLIANCE_CALENDAR[0];

  return (
    <>
      {/* Hero */}
      <section className="bg-navy-950 text-ivory py-16 sm:py-20 bg-architectural-grid">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl animate-fade-up">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
              Business Solutions
            </span>
            <h1 className="mt-2 font-serif text-4xl font-bold text-white sm:text-5xl">
              End-to-End Financial Architecture From Startup to Scale
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ivory/80 sm:text-lg">
              Purpose-built advisory bundles designed for Avinashi startups, retail traders,
              manufacturing units, and Private Limited companies.
            </p>
          </div>
        </div>
      </section>

      {/* 5 Business Solutions */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BUSINESS_SOLUTIONS.map((sol, idx) => (
              <div
                key={sol.id}
                className={`flex flex-col justify-between rounded-2xl p-7 shadow-xs ring-1 transition-all ${
                  idx === 2
                    ? 'bg-navy-900 text-ivory ring-gold/50 shadow-xl'
                    : 'bg-white text-navy-900 ring-navy-900/10 hover:ring-gold'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                        idx === 2
                          ? 'bg-gold/20 text-gold-light ring-1 ring-gold/40'
                          : 'bg-ivory text-gold-dark ring-1 ring-gold/30'
                      }`}
                    >
                      <Layers className="h-3 w-3" />
                      <span>{sol.badge}</span>
                    </span>
                    <span
                      className={`font-serif text-2xl font-bold tabular-nums ${
                        idx === 2 ? 'text-gold/40' : 'text-navy-900/20'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>

                  <h2
                    className={`mt-4 font-serif text-2xl font-bold ${
                      idx === 2 ? 'text-white' : 'text-navy-900'
                    }`}
                  >
                    {sol.title}
                  </h2>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      idx === 2 ? 'text-ivory/80' : 'text-slate-body'
                    }`}
                  >
                    {sol.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-current/10 pt-4">
                    {sol.outcomes.map((out) => (
                      <li key={out} className="flex items-start gap-2 text-xs sm:text-sm">
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 mt-0.5 ${
                            idx === 2 ? 'text-gold' : 'text-gold-dark'
                          }`}
                        />
                        <span>{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-current/10">
                  <Link
                    to={`/contact?tab=appointment`}
                    className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${
                      idx === 2
                        ? 'text-gold-light hover:text-gold'
                        : 'text-navy-900 hover:text-gold-dark'
                    }`}
                  >
                    <span>Discuss This Solution</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Statutory Compliance Calendar */}
      <section id="compliance-calendar" className="bg-white py-16 sm:py-20 border-t border-navy-900/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
                  <CalendarDays className="h-3.5 w-3.5" />
                  <span>Interactive Statutory Desk</span>
                </span>
                <h2 className="mt-2 font-serif text-3xl font-bold text-navy-900 sm:text-4xl">
                  Indian Tax &amp; ROC Compliance Calendar
                </h2>
                <p className="mt-2 text-sm text-slate-body">
                  Stay ahead of GST, TDS, Advance Tax, Income Tax, and MCA due dates. Switch
                  cadence below to review recurring deadlines.
                </p>
              </div>

              <div className="inline-flex rounded-xl bg-ivory p-1.5 ring-1 ring-navy-900/10">
                {COMPLIANCE_CALENDAR.map((group) => (
                  <button
                    key={group.period}
                    type="button"
                    onClick={() => setActivePeriod(group.period)}
                    className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      activePeriod === group.period
                        ? 'bg-navy-900 text-ivory shadow-xs'
                        : 'text-slate-body hover:text-navy-900'
                    }`}
                  >
                    {group.period}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
              {currentSchedule.items.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-2xl border border-navy-900/10 bg-ivory/60 p-5 hover:border-gold/50 transition-colors"
                >
                  <div className="shrink-0 rounded-xl bg-navy-900 px-3.5 py-2.5 text-center text-ivory ring-1 ring-gold/40 min-w-[92px]">
                    <div className="text-[10px] uppercase tracking-wider text-gold-light">Due</div>
                    <div className="text-sm font-bold tabular-nums">{item.due}</div>
                  </div>
                  <div>
                    <div className="inline-block rounded-md bg-white px-2 py-0.5 text-[11px] font-bold text-gold-dark ring-1 ring-gold/30">
                      {item.code}
                    </div>
                    <h3 className="mt-1 font-serif text-xl font-bold text-navy-900">{item.title}</h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-body">{item.note}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl bg-stone/70 p-4 text-xs text-slate-body ring-1 ring-navy-900/10">
              <ShieldAlert className="h-4 w-4 text-gold-dark shrink-0 mt-0.5" />
              <span>
                Statutory due dates are subject to CBDT, CBIC, and MCA notifications/extensions.
                Contact our desk on <strong>8870393866</strong> for entity-specific compliance
                reminders.
              </span>
            </div>
          </RevealSection>
        </div>
      </section>
    </>
  );
}
