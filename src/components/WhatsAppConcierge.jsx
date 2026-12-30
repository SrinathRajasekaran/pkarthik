import { Link } from 'react-router-dom';
import { CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { FIRM_INFO } from '../data/firmData';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function WhatsAppConcierge() {
  const waUrl = buildWhatsAppUrl(
    'Hello PKARTHICK ASSOCIATES, I would like to schedule a tax/accounting consultation.'
  );

  return (
    <>
      {/* Desktop Floating WhatsApp Concierge */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden lg:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 rounded-full bg-navy-900 px-4 py-3 text-sm font-semibold text-ivory shadow-xl ring-1 ring-gold/60 hover:bg-navy-800 hover:scale-[1.02] transition-all"
        aria-label="Chat on WhatsApp with PKARTHICK ASSOCIATES"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white">
          <MessageCircle className="h-4 w-4" />
        </span>
        <div className="text-left leading-tight pr-1">
          <div className="text-[11px] uppercase tracking-wider text-gold-light">WhatsApp Desk</div>
          <div className="text-xs font-semibold tabular-nums">{FIRM_INFO.phoneRaw}</div>
        </div>
      </a>

      {/* Mobile Sticky Action Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-gold/30 bg-navy-950/95 backdrop-blur-md px-3 py-2 shadow-2xl">
        <div className="grid grid-cols-3 gap-2">
          <a
            href={`tel:+91${FIRM_INFO.phoneRaw}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-gold/35 bg-navy-900 py-2.5 text-xs font-semibold text-ivory"
          >
            <Phone className="h-3.5 w-3.5 text-gold" />
            <span>Call</span>
          </a>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 py-2.5 text-xs font-semibold text-white"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp</span>
          </a>
          <Link
            to="/contact?tab=appointment"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-gold py-2.5 text-xs font-bold text-navy-950"
          >
            <CalendarCheck className="h-3.5 w-3.5" />
            <span>Book</span>
          </Link>
        </div>
      </div>
    </>
  );
}
