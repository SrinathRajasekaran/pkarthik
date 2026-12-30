import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, Clock, MessageCircle, Search, X } from 'lucide-react';
import { INSIGHTS, INSIGHT_CATEGORIES } from '../data/insightsData';
import { usePageSEO } from '../hooks/usePageSEO';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function InsightsPage() {
  usePageSEO({
    title: 'Knowledge Hub — GST Blog, Income Tax Updates & Business News',
    description:
      'Read practical GST knowledge guides, Income Tax updates, and MSME / Corporate compliance news curated by PKARTHICK ASSOCIATES, Avinashi.',
    keywords:
      'GST Knowledge Blog, GSTR-2B ITC Reconciliation, Old vs New Tax Regime, MSME 43B(h) UDYAM Updates, Income Tax Updates Avinashi',
    path: '/insights',
  });

  const [searchParams] = useSearchParams();
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState(null);

  useEffect(() => {
    const id = searchParams.get('article');
    if (id) {
      const found = INSIGHTS.find((a) => a.id === id);
      if (found) setActiveArticle(found);
    }
  }, [searchParams]);

  const filtered = INSIGHTS.filter((item) => {
    const catOk = category === 'All' || item.category === category;
    const q = query.trim().toLowerCase();
    const qOk =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.excerpt.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return catOk && qOk;
  });

  return (
    <>
      {/* Hero */}
      <section className="bg-navy-950 text-ivory py-16 sm:py-20 bg-architectural-grid">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl animate-fade-up">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
              Knowledge Hub
            </span>
            <h1 className="mt-2 font-serif text-4xl font-bold text-white sm:text-5xl">
              GST Knowledge Blog, Income Tax Updates &amp; Business News
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ivory/80 sm:text-lg">
              Clear, jargon-free briefings crafted for taxpayers, traders, manufacturers, and
              founders across Tamil Nadu.
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Articles */}
      <section className="bg-ivory py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-xs ring-1 ring-navy-900/10 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {INSIGHT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    category === cat
                      ? 'bg-navy-900 text-ivory ring-1 ring-gold/50'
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
                placeholder="Search GSTR-2B, ITR, MSME..."
                className="w-full rounded-lg border border-navy-900/15 bg-ivory/70 py-2 pl-9 pr-3 text-sm text-navy-900 outline-none focus:border-gold focus:bg-white"
              />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((post) => (
              <article
                key={post.id}
                className="flex flex-col justify-between rounded-2xl bg-white p-6 shadow-xs ring-1 ring-navy-900/10 hover:ring-gold hover:shadow-lg transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider">
                    <span className="inline-flex items-center gap-1.5 text-gold-dark">
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>{post.category}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-body">
                      <Clock className="h-3 w-3" />
                      <span>{post.readTime}</span>
                    </span>
                  </div>

                  <h2 className="mt-3 font-serif text-2xl font-bold text-navy-900 leading-snug">
                    {post.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-body">{post.excerpt}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-navy-900/10 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-body">{post.date}</span>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(post)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy-900 hover:text-gold-dark cursor-pointer"
                  >
                    <span>Read Brief</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/75 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl ring-1 ring-gold/40"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-navy-900 px-6 py-5 text-ivory sm:px-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-gold-light">
                    {activeArticle.category} &bull; {activeArticle.readTime}
                  </span>
                  <h2 className="mt-1 font-serif text-2xl font-bold text-white sm:text-3xl">
                    {activeArticle.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="rounded-lg p-1.5 text-ivory/75 hover:bg-navy-800 hover:text-white"
                  aria-label="Close article"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="space-y-5 p-6 sm:p-8">
              <div className="rounded-xl bg-ivory p-4 ring-1 ring-gold/30">
                <div className="text-xs font-bold uppercase tracking-wider text-gold-dark mb-2">
                  Key Takeaways
                </div>
                <ul className="space-y-1.5">
                  {activeArticle.keyTakeaways.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-xs sm:text-sm text-navy-900">
                      <CheckCircle2 className="h-4 w-4 text-gold-dark shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3.5 text-sm leading-relaxed text-slate-body sm:text-base">
                {activeArticle.content.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <div className="flex flex-col gap-3 pt-4 border-t border-navy-900/10 sm:flex-row">
                <Link
                  to="/contact?tab=appointment"
                  onClick={() => setActiveArticle(null)}
                  className="inline-flex flex-1 items-center justify-center rounded-lg bg-navy-900 px-5 py-3 text-sm font-semibold text-ivory hover:bg-navy-800"
                >
                  Discuss With an Advisor
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    `Hello PKARTHICK ASSOCIATES, I read "${activeArticle.title}" and would like advisory assistance.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-emerald-600/40 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-900 hover:bg-emerald-100"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-700" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
