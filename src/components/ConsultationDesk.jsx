import { useEffect, useState } from 'react';
import {
  Briefcase,
  Calendar,
  Check,
  CheckCircle2,
  ClipboardCopy,
  Clock,
  MessageCircle,
  Send,
  UserCheck,
} from 'lucide-react';
import { CLIENT_SEGMENTS, FIRM_INFO, SERVICES } from '../data/firmData';
import { buildWhatsAppUrl, getLocalSubmissions, saveLocalSubmission } from '../utils/whatsapp';

const TIME_SLOTS = [
  '10:00 AM – 11:00 AM',
  '11:30 AM – 12:30 PM',
  '02:30 PM – 03:30 PM',
  '04:00 PM – 05:00 PM',
  '05:30 PM – 06:30 PM',
];

const CONSULTATION_MODES = [
  'In-Person (Balamurugan Complex, Avinashi)',
  'Phone Consultation',
  'Video Call (Google Meet)',
];

const TABS = [
  { id: 'enquiry', label: 'Client Enquiry', icon: Send },
  { id: 'appointment', label: 'Book Appointment', icon: Calendar },
  { id: 'service', label: 'Service Request', icon: Briefcase },
];

export default function ConsultationDesk({ initialTab = 'enquiry', initialService = '' }) {
  const [activeTab, setActiveTab] = useState(
    TABS.some((t) => t.id === initialTab) ? initialTab : 'enquiry'
  );
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    businessName: '',
    clientType: CLIENT_SEGMENTS[0].label,
    service: initialService || SERVICES[0].title,
    date: '',
    timeSlot: TIME_SLOTS[0],
    mode: CONSULTATION_MODES[0],
    message: '',
  });
  const [error, setError] = useState('');
  const [submittedTicket, setSubmittedTicket] = useState(null);
  const [recentSubmissions, setRecentSubmissions] = useState(() => getLocalSubmissions());
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (TABS.some((t) => t.id === initialTab)) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  useEffect(() => {
    if (initialService) {
      setForm((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (error) setError('');
  };

  const buildSummaryText = (ticket) => {
    const lines = [
      `*PKARTHICK ASSOCIATES — ${ticket.typeLabel}*`,
      `Reference ID: ${ticket.referenceId}`,
      `Name: ${ticket.name}`,
      `Phone: ${ticket.phone}`,
    ];
    if (ticket.businessName) lines.push(`Business: ${ticket.businessName}`);
    if (ticket.email) lines.push(`Email: ${ticket.email}`);
    lines.push(`Client Category: ${ticket.clientType}`);

    if (ticket.tab === 'appointment') {
      lines.push(`Preferred Date: ${ticket.date}`);
      lines.push(`Time Slot: ${ticket.timeSlot}`);
      lines.push(`Mode: ${ticket.mode}`);
      lines.push(`Topic / Service: ${ticket.service}`);
    } else if (ticket.tab === 'service') {
      lines.push(`Requested Service: ${ticket.service}`);
    }

    if (ticket.message) lines.push(`Notes: ${ticket.message}`);
    return lines.join('\n');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanedPhone = form.phone.replace(/\D/g, '');
    if (!form.name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (activeTab === 'appointment' && !form.date) {
      setError('Please select a preferred appointment date.');
      return;
    }

    const typeLabel =
      activeTab === 'appointment'
        ? 'Appointment Booking'
        : activeTab === 'service'
        ? 'Service Request'
        : 'Client Enquiry';

    const ticket = {
      referenceId: `PKA-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      tab: activeTab,
      typeLabel,
      createdAt: new Date().toLocaleString('en-IN'),
      ...form,
    };

    const updated = saveLocalSubmission(ticket);
    setRecentSubmissions(updated);
    setSubmittedTicket(ticket);
  };

  const handleCopy = async () => {
    if (!submittedTicket) return;
    try {
      await navigator.clipboard.writeText(buildSummaryText(submittedTicket));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <div className="rounded-2xl bg-white shadow-xl ring-1 ring-navy-900/10 overflow-hidden">
      {/* Tab Selector */}
      <div className="grid grid-cols-3 border-b border-navy-900/10 bg-stone/70">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                setSubmittedTicket(null);
                setError('');
              }}
              className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-2 py-3 sm:px-3 sm:py-4 text-[11px] sm:text-sm font-semibold transition-all border-b-2 text-center ${
                isActive
                  ? 'border-gold bg-white text-navy-900'
                  : 'border-transparent text-slate-body hover:text-navy-900 hover:bg-white/60'
              }`}
            >
              <Icon className={`h-4 w-4 ${isActive ? 'text-gold-dark' : 'text-slate-body'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="p-6 sm:p-8">
        {submittedTicket ? (
          <div className="space-y-5 animate-fade-up">
            <div className="flex items-start gap-3.5 rounded-xl bg-emerald-50 p-4 ring-1 ring-emerald-200">
              <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                  Request Prepared &bull; {submittedTicket.referenceId}
                </div>
                <h3 className="mt-0.5 font-serif text-xl font-bold text-navy-900">
                  Thank you, {submittedTicket.name}.
                </h3>
                <p className="mt-1 text-sm text-slate-body">
                  Your {submittedTicket.typeLabel.toLowerCase()} summary is ready. Send it directly to our Avinashi WhatsApp desk for immediate confirmation, or call{' '}
                  <a href={`tel:+91${FIRM_INFO.phoneRaw}`} className="font-semibold text-navy-900 underline tabular-nums">
                    {FIRM_INFO.phoneDisplay}
                  </a>.
                </p>
              </div>
            </div>

            <pre className="whitespace-pre-wrap rounded-xl bg-ivory p-4 text-xs leading-relaxed text-navy-900 ring-1 ring-navy-900/10 font-sans">
              {buildSummaryText(submittedTicket)}
            </pre>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={buildWhatsAppUrl(buildSummaryText(submittedTicket))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send via WhatsApp ({FIRM_INFO.phoneRaw})</span>
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-navy-900/15 bg-white px-4 py-3 text-sm font-semibold text-navy-900 hover:bg-stone transition-colors"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <ClipboardCopy className="h-4 w-4" />}
                <span>{copied ? 'Copied' : 'Copy Summary'}</span>
              </button>
              <button
                type="button"
                onClick={() => setSubmittedTicket(null)}
                className="inline-flex items-center justify-center rounded-lg bg-navy-900 px-4 py-3 text-sm font-semibold text-ivory hover:bg-navy-800 transition-colors"
              >
                New Request
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center justify-between gap-2 pb-2">
              <div>
                <h3 className="font-serif text-2xl font-bold text-navy-900">
                  {activeTab === 'appointment'
                    ? 'Schedule Your Consultation'
                    : activeTab === 'service'
                    ? 'Request a Specific Service'
                    : 'Send an Advisory Enquiry'}
                </h3>
                <p className="text-xs text-slate-body mt-0.5">
                  Direct desk for {FIRM_INFO.locationShort} &bull; Response within business hours.
                </p>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-ivory px-3 py-1 text-[11px] font-semibold text-gold-dark ring-1 ring-gold/30">
                <UserCheck className="h-3.5 w-3.5" />
                <span>Confidential</span>
              </span>
            </div>

            {error && (
              <div className="rounded-lg bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700 ring-1 ring-red-200">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder="e.g., Karthikeyan S"
                  className="w-full rounded-lg border border-navy-900/15 bg-ivory/60 px-3.5 py-2.5 text-sm text-navy-900 outline-none focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/25"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                  Mobile / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full rounded-lg border border-navy-900/15 bg-ivory/60 px-3.5 py-2.5 text-sm text-navy-900 tabular-nums outline-none focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/25"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                  Business / Firm Name
                </label>
                <input
                  type="text"
                  value={form.businessName}
                  onChange={(e) => handleChange('businessName', e.target.value)}
                  placeholder="Optional (Company / Shop / Unit)"
                  className="w-full rounded-lg border border-navy-900/15 bg-ivory/60 px-3.5 py-2.5 text-sm text-navy-900 outline-none focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/25"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                  Client Profile
                </label>
                <select
                  value={form.clientType}
                  onChange={(e) => handleChange('clientType', e.target.value)}
                  className="w-full rounded-lg border border-navy-900/15 bg-ivory/60 px-3.5 py-2.5 text-sm text-navy-900 outline-none focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/25"
                >
                  {CLIENT_SEGMENTS.map((seg) => (
                    <option key={seg.id} value={seg.label}>
                      {seg.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {(activeTab === 'service' || activeTab === 'appointment') && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                  Select Service / Consultation Topic
                </label>
                <select
                  value={form.service}
                  onChange={(e) => handleChange('service', e.target.value)}
                  className="w-full rounded-lg border border-navy-900/15 bg-ivory/60 px-3.5 py-2.5 text-sm text-navy-900 outline-none focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/25"
                >
                  {SERVICES.map((svc) => (
                    <option key={svc.id} value={svc.title}>
                      {svc.number}. {svc.title}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {activeTab === 'appointment' && (
              <div className="grid grid-cols-1 gap-4 rounded-xl bg-ivory p-4 ring-1 ring-gold/30 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    min={minDate}
                    required
                    value={form.date}
                    onChange={(e) => handleChange('date', e.target.value)}
                    className="w-full rounded-lg border border-navy-900/15 bg-white px-3 py-2 text-sm text-navy-900 outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                    Time Slot
                  </label>
                  <select
                    value={form.timeSlot}
                    onChange={(e) => handleChange('timeSlot', e.target.value)}
                    className="w-full rounded-lg border border-navy-900/15 bg-white px-3 py-2 text-sm text-navy-900 outline-none focus:border-gold"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                    Meeting Mode
                  </label>
                  <select
                    value={form.mode}
                    onChange={(e) => handleChange('mode', e.target.value)}
                    className="w-full rounded-lg border border-navy-900/15 bg-white px-3 py-2 text-sm text-navy-900 outline-none focus:border-gold"
                  >
                    {CONSULTATION_MODES.map((mode) => (
                      <option key={mode} value={mode}>
                        {mode}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                How Can We Assist You?
              </label>
              <textarea
                rows={3}
                value={form.message}
                onChange={(e) => handleChange('message', e.target.value)}
                placeholder="Share your requirement (e.g., New GST registration, ITR filing, Pvt Ltd annual compliance, CMA report)..."
                className="w-full rounded-lg border border-navy-900/15 bg-ivory/60 px-3.5 py-2.5 text-sm text-navy-900 outline-none focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/25"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-6 py-3.5 text-sm font-semibold text-ivory shadow-md ring-1 ring-gold/40 hover:bg-navy-800 transition-all cursor-pointer"
            >
              <Clock className="h-4 w-4 text-gold" />
              <span>
                {activeTab === 'appointment'
                  ? 'Confirm Appointment Slot'
                  : activeTab === 'service'
                  ? 'Submit Service Request'
                  : 'Submit Enquiry'}
              </span>
            </button>
          </form>
        )}

        {/* Recent Local Submissions History (for instant user clarity without a backend DB) */}
        {recentSubmissions.length > 0 && (
          <div className="mt-6 border-t border-navy-900/10 pt-4">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-body mb-2">
              Your Recent Saved Requests (This Browser)
            </div>
            <div className="space-y-2">
              {recentSubmissions.slice(0, 2).map((item) => (
                <div
                  key={item.referenceId}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-ivory px-3 py-2 text-xs ring-1 ring-navy-900/10"
                >
                  <div>
                    <span className="font-bold text-navy-900 tabular-nums">{item.referenceId}</span>
                    <span className="mx-2 text-slate-body">&bull;</span>
                    <span className="text-navy-900">{item.typeLabel}</span>
                    {item.service && <span className="text-slate-body"> ({item.service})</span>}
                  </div>
                  <span className="text-[11px] text-slate-body tabular-nums">{item.createdAt}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
