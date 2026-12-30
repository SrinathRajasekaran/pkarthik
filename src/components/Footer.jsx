import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import LogoCrest from './LogoCrest';
import { FIRM_INFO, SERVICES } from '../data/firmData';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function Footer() {
  const whatsappLink = buildWhatsAppUrl(
    'Hello PKARTHICK ASSOCIATES, I would like to enquire about your accounting and tax consultancy services.'
  );

  return (
    <footer className="bg-navy-950 text-ivory border-t border-gold/25 pb-24 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <LogoCrest light className="h-12" />
            <p className="text-sm leading-relaxed text-ivory/75">
              {FIRM_INFO.heroSubheadline} Delivering trusted GST, Income Tax, Statutory Compliance, and Business Advisory in Avinashi &amp; Tiruppur.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-navy-900/90 px-3.5 py-1.5 text-xs font-medium text-gold-light">
              <ShieldCheck className="h-3.5 w-3.5 text-gold" />
              <span>{FIRM_INFO.tagline}</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-4">Firm Navigation</h3>
            <ul className="space-y-2.5 text-sm text-ivory/75">
              <li>
                <Link to="/" className="hover:text-gold-light transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-gold-light transition-colors">
                  About Us &amp; Our Approach
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-gold-light transition-colors">
                  All 12 Advisory Services
                </Link>
              </li>
              <li>
                <Link to="/solutions" className="hover:text-gold-light transition-colors">
                  Business Solutions &amp; Tax Calendar
                </Link>
              </li>
              <li>
                <Link to="/insights" className="hover:text-gold-light transition-colors">
                  GST &amp; Income Tax Knowledge Hub
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-gold-light transition-colors">
                  Contact &amp; Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Key Services */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-4">Core Practice Areas</h3>
            <ul className="space-y-2.5 text-sm text-ivory/75">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services?focus=${service.id}`}
                    className="hover:text-gold-light transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Office Details */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-4">Avinashi Office</h3>
            <div className="space-y-3 text-sm text-ivory/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-white">{FIRM_INFO.addressLine1}</p>
                  <p>{FIRM_INFO.addressLine2}</p>
                  <p>{FIRM_INFO.statePin}</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-gold shrink-0" />
                <a
                  href={`tel:+91${FIRM_INFO.phoneRaw}`}
                  className="font-semibold text-white hover:text-gold-light transition-colors tabular-nums"
                >
                  {FIRM_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-gold shrink-0" />
                <span>{FIRM_INFO.officeHours}</span>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-gold px-3.5 py-2 text-xs font-bold text-navy-950 hover:bg-gold-light transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp Enquiry</span>
              </a>
              <a
                href={FIRM_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-gold/40 px-3 py-2 text-xs font-semibold text-ivory hover:border-gold hover:text-gold-light transition-colors"
              >
                <span>Google Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="gold-hairline my-10" />

        <div className="flex flex-col gap-3 text-xs text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {FIRM_INFO.name}. All rights reserved.
          </p>
          <p>
            Trust &bull; Transparency &bull; Accuracy &bull; Professionalism &mdash; Avinashi, Tamil Nadu – 641654
          </p>
        </div>
      </div>
    </footer>
  );
}
