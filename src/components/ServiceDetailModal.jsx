import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, FileText, MessageCircle, X } from 'lucide-react';
import ServiceIcon from './ServiceIcon';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function ServiceDetailModal({ service, onClose }) {
  if (!service) return null;

  const waUrl = buildWhatsAppUrl(
    `Hello PKARTHICK ASSOCIATES, I would like to request details for "${service.title}".`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/75 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl ring-1 ring-gold/35"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-navy-900 px-6 py-5 text-ivory sm:px-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold ring-1 ring-gold/40">
                <ServiceIcon id={service.id} className="h-5 w-5" />
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-gold-light">
                  Service {service.number} &bull; {service.category}
                </span>
                <h3 id="service-modal-title" className="mt-1 font-serif text-2xl font-bold text-white">
                  {service.title}
                </h3>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-ivory/70 hover:bg-navy-800 hover:text-white transition-colors"
              aria-label="Close service details"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <p className="text-sm leading-relaxed text-slate-body">{service.overview}</p>

          {service.pkaAdvantage && (
            <div className="rounded-xl border-l-4 border-gold bg-navy-900 px-4 py-3.5 text-ivory">
              <div className="text-[11px] font-bold uppercase tracking-wider text-gold-light">
                The PKARTHICK ASSOCIATES Advantage
              </div>
              <p className="mt-1 text-xs sm:text-sm leading-relaxed text-ivory/90">
                {service.pkaAdvantage}
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 gap-3 rounded-xl bg-ivory p-4 ring-1 ring-navy-900/10 sm:grid-cols-2">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-gold-dark">Ideal For</div>
              <div className="mt-1 text-xs font-medium text-navy-900">{service.idealFor}</div>
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-gold-dark">Typical Timeline</div>
              <div className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900">
                <Clock className="h-3.5 w-3.5 text-gold-dark" />
                <span>{service.turnaround}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-3">
              Key Deliverables
            </h4>
            <ul className="space-y-2.5">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-body">
                  <CheckCircle2 className="h-4 w-4 text-gold-dark shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900 mb-3">
              Standard Documents Checklist
            </h4>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {service.documents.map((doc) => (
                <div
                  key={doc}
                  className="flex items-center gap-2 rounded-lg border border-navy-900/10 bg-stone/50 px-3 py-2 text-xs font-medium text-navy-900"
                >
                  <FileText className="h-3.5 w-3.5 text-gold-dark shrink-0" />
                  <span>{doc}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-2 border-t border-navy-900/10 sm:flex-row">
            <Link
              to={`/contact?tab=service&service=${encodeURIComponent(service.title)}`}
              onClick={onClose}
              className="inline-flex flex-1 items-center justify-center rounded-lg bg-navy-900 px-5 py-3 text-sm font-semibold text-ivory hover:bg-navy-800 transition-colors"
            >
              Request This Service
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-emerald-600/40 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-900 hover:bg-emerald-100 transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-emerald-700" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
