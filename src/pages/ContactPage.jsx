import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Clock, MapPin, MessageCircle, Phone, Star } from 'lucide-react';
import ConsultationDesk from '../components/ConsultationDesk';
import { FIRM_INFO } from '../data/firmData';
import { usePageSEO } from '../hooks/usePageSEO';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function ContactPage() {
  usePageSEO({
    title: 'Contact Us — Book Appointment & Office Location in Avinashi',
    description:
      'Contact PKARTHICK ASSOCIATES at First Floor, Balamurugan Complex, Avinashi, Tamil Nadu – 641654. Call or WhatsApp 8870393866. Book an appointment or submit a service request.',
    keywords:
      'PKARTHICK ASSOCIATES Contact Number 8870393866, Tax Consultant Balamurugan Complex Avinashi, Book Tax Consultation Avinashi 641654',
    path: '/contact',
  });

  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'enquiry';
  const initialService = searchParams.get('service') || '';

  const whatsappDirect = buildWhatsAppUrl(
    'Hello PKARTHICK ASSOCIATES, I would like to connect regarding tax / accounting consultation.'
  );

  return (
    <>
      {/* Hero */}
      <section className="bg-navy-950 text-ivory py-16 sm:py-20 bg-architectural-grid">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl animate-fade-up">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
              Contact &amp; Appointment Desk
            </span>
            <h1 className="mt-2 font-serif text-4xl font-bold text-white sm:text-5xl">
              Connect With PKARTHICK ASSOCIATES
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ivory/80 sm:text-lg">
              Visit our Avinashi office, book an online or in-person consultation slot, or reach our
              WhatsApp advisory desk directly.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="bg-ivory py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Office Info + Google Maps */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-navy-900 p-7 text-ivory shadow-xl ring-1 ring-gold/35">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
                  Avinashi Office
                </span>
                <h2 className="mt-2 font-serif text-3xl font-bold text-white">
                  {FIRM_INFO.name}
                </h2>
                <p className="mt-1 text-xs text-gold-light">{FIRM_INFO.industry}</p>

                <div className="mt-6 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-white">{FIRM_INFO.addressLine1}</div>
                      <div className="text-ivory/80">{FIRM_INFO.addressLine2}</div>
                      <div className="text-ivory/80">{FIRM_INFO.statePin}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-gold shrink-0" />
                    <div>
                      <div className="text-xs text-ivory/65">Direct Phone</div>
                      <a
                        href={`tel:+91${FIRM_INFO.phoneRaw}`}
                        className="text-lg font-bold text-white hover:text-gold-light tabular-nums"
                      >
                        {FIRM_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-gold shrink-0" />
                    <div>
                      <div className="text-xs text-ivory/65">Consultation Hours</div>
                      <div className="font-medium text-white">{FIRM_INFO.officeHours}</div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappDirect}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp Direct</span>
                  </a>
                  <a
                    href={FIRM_INFO.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-gold/50 px-4 py-3 text-sm font-semibold text-gold-light hover:bg-navy-800 transition-colors"
                  >
                    <span>Google Business</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-navy-900/10">
                <div className="flex items-center justify-between border-b border-navy-900/10 px-5 py-3.5">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-gold-dark">
                      Google Maps Integration
                    </div>
                    <div className="text-sm font-bold text-navy-900">
                      Balamurugan Complex, Avinashi – 641654
                    </div>
                  </div>
                  <a
                    href={FIRM_INFO.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-navy-900 hover:text-gold-dark"
                  >
                    <span>Directions</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
                <iframe
                  title="PKARTHICK ASSOCIATES Location — Balamurugan Complex, Avinashi"
                  src={FIRM_INFO.mapsEmbedUrl}
                  className="h-72 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="flex items-center justify-between bg-ivory px-5 py-3 text-xs text-slate-body">
                  <span className="inline-flex items-center gap-1.5 font-medium text-navy-900">
                    <Star className="h-3.5 w-3.5 text-gold-dark fill-gold" />
                    <span>Google Business Profile Ready — Avinashi, TN</span>
                  </span>
                  <span className="tabular-nums">PIN 641654</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Enquiry / Appointment / Service Request Desk */}
            <div className="lg:col-span-7">
              <ConsultationDesk initialTab={initialTab} initialService={initialService} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
