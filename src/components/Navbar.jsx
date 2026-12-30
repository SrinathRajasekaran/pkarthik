import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck,
  ChevronDown,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import LogoCrest from './LogoCrest';
import ServiceIcon from './ServiceIcon';
import { FIRM_INFO, SERVICES } from '../data/firmData';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services', hasMega: true },
  { to: '/solutions', label: 'Solutions' },
  { to: '/insights', label: 'Knowledge Hub' },
  { to: '/contact', label: 'Contact' },
];

const SERVICE_GROUPS = [
  {
    title: 'Taxation & GST',
    items: SERVICES.filter((s) => s.category === 'Taxation & GST'),
  },
  {
    title: 'Accounting & Reports',
    items: SERVICES.filter((s) => s.category === 'Accounting & Reporting'),
  },
  {
    title: 'Registrations & Licensing',
    items: SERVICES.filter((s) => s.category === 'Registrations & Licensing'),
  },
  {
    title: 'Corporate & Advisory',
    items: SERVICES.filter((s) => s.category === 'Corporate & Advisory'),
  },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.round((y / docHeight) * 100)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappDirect = buildWhatsAppUrl(
    'Hello PKARTHICK ASSOCIATES, I would like to enquire about your tax and accounting services.'
  );

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Executive Information Strip (hides smoothly on scroll for clean floating dock) */}
      <div
        className={`bg-navy-950 text-ivory/85 border-b border-gold/25 text-xs transition-all duration-300 overflow-hidden ${
          scrolled ? 'max-h-0 opacity-0 border-b-0' : 'max-h-20 opacity-100'
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-gold" />
              <span>{FIRM_INFO.fullAddress}</span>
            </span>
            <span className="hidden md:inline-block text-ivory/35">|</span>
            <span className="hidden md:inline-block text-ivory/75">{FIRM_INFO.officeHours}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-block text-[11px] font-semibold uppercase tracking-wider text-gold-light/85">
              {FIRM_INFO.tagline}
            </span>
            <a
              href={`tel:+91${FIRM_INFO.phoneRaw}`}
              className="inline-flex items-center gap-1.5 font-bold text-gold-light hover:text-gold transition-colors tabular-nums"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{FIRM_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Floating Architectural Pill Navigation Dock */}
      <div
        className={`pointer-events-none px-3 sm:px-6 lg:px-8 transition-all duration-300 ${
          scrolled ? 'pt-2.5' : 'pt-3'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          onMouseLeave={() => setMegaOpen(false)}
          className={`pointer-events-auto relative mx-auto max-w-7xl rounded-2xl border transition-all duration-300 ${
            scrolled
              ? 'border-gold/40 bg-white/95 shadow-[0_14px_40px_-12px_rgba(2,31,81,0.22)] backdrop-blur-xl'
              : 'border-navy-900/12 bg-white/98 shadow-[0_8px_28px_-10px_rgba(2,31,81,0.12)] backdrop-blur-md'
          }`}
        >
          <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 sm:px-5 xl:px-6">
            {/* Brand Transparent Logo */}
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              aria-label="PKARTHICK ASSOCIATES Home"
              className="flex items-center shrink-0 py-0.5"
            >
              <LogoCrest className="h-8 sm:h-10 xl:h-11" />
            </Link>

            {/* Centered Capsule Route Switcher (Laptop & Desktop) */}
            <div className="hidden lg:flex items-center gap-0.5 xl:gap-1 rounded-full bg-ivory p-1 ring-1 ring-navy-900/10">
              {NAV_LINKS.map((item) =>
                item.hasMega ? (
                  <div
                    key={item.to}
                    className="relative"
                    onMouseEnter={() => setMegaOpen(true)}
                  >
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        `inline-flex items-center gap-1 rounded-full px-2.5 xl:px-3.5 py-1.5 text-xs font-bold tracking-wide transition-all whitespace-nowrap ${
                          isActive || megaOpen
                            ? 'bg-navy-900 text-gold-light shadow-xs'
                            : 'text-navy-900/80 hover:text-navy-900 hover:bg-white'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${
                          megaOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </NavLink>
                  </div>
                ) : (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onMouseEnter={() => setMegaOpen(false)}
                    className={({ isActive }) =>
                      `rounded-full px-2.5 xl:px-3.5 py-1.5 text-xs font-bold tracking-wide transition-all whitespace-nowrap ${
                        isActive
                          ? 'bg-navy-900 text-gold-light shadow-xs'
                          : 'text-navy-900/80 hover:text-navy-900 hover:bg-white'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                )
              )}
            </div>

            {/* Right Split Action Dock (Tablet & Desktop) */}
            <div className="flex items-center gap-2">
              <a
                href={whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                title="WhatsApp Enquiry (8870393866)"
                className="hidden md:inline-flex h-9 w-9 xl:h-10 xl:w-10 items-center justify-center rounded-xl border border-emerald-600/30 bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white transition-all"
                aria-label="WhatsApp Enquiry"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <Link
                to="/contact?tab=appointment"
                className="hidden md:inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-3.5 py-2 xl:px-4 xl:py-2.5 text-xs font-bold uppercase tracking-wider text-ivory shadow-sm ring-1 ring-gold/50 hover:bg-navy-800 hover:ring-gold transition-all whitespace-nowrap"
              >
                <CalendarCheck className="h-4 w-4 text-gold-light" />
                <span>Book Desk</span>
              </Link>

              {/* Mobile & Tablet Menu Button */}
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="lg:hidden inline-flex items-center justify-center rounded-xl border border-navy-900/15 bg-ivory p-2 text-navy-900 hover:bg-stone transition-colors"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Interactive 12-Service Mega-Dropdown (Desktop) */}
          {megaOpen && (
            <div className="hidden lg:block border-t border-navy-900/10 bg-white/98 px-6 py-6 rounded-b-2xl shadow-xl">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-dark">
                    Complete Practice Portfolio (12 Services)
                  </span>
                  <div className="font-display text-lg font-bold text-navy-900">
                    Select Any Practice Area to Inspect Deliverables &amp; Checklists
                  </div>
                </div>
                <Link
                  to="/services"
                  onClick={() => setMegaOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-ivory px-3.5 py-2 text-xs font-bold text-navy-900 ring-1 ring-navy-900/10 hover:ring-gold"
                >
                  <span>Full Service Directory</span>
                  <ArrowRight className="h-3.5 w-3.5 text-gold-dark" />
                </Link>
              </div>

              <div className="grid grid-cols-4 gap-5">
                {SERVICE_GROUPS.map((group) => (
                  <div key={group.title} className="space-y-2.5">
                    <div className="border-b border-gold/30 pb-1.5 text-[11px] font-extrabold uppercase tracking-wider text-gold-dark">
                      {group.title}
                    </div>
                    <ul className="space-y-1.5">
                      {group.items.map((svc) => (
                        <li key={svc.id}>
                          <Link
                            to={`/services?focus=${svc.id}`}
                            onClick={() => setMegaOpen(false)}
                            className="group flex items-start gap-2.5 rounded-xl p-2 hover:bg-ivory transition-colors"
                          >
                            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-navy-900/5 text-navy-900 group-hover:bg-navy-900 group-hover:text-gold-light transition-colors">
                              <ServiceIcon id={svc.id} className="h-3.5 w-3.5" />
                            </span>
                            <div className="leading-snug">
                              <div className="text-xs font-bold text-navy-900 group-hover:text-navy-700">
                                {svc.title}
                              </div>
                              <div className="text-[11px] text-slate-body line-clamp-1">
                                {svc.turnaround}
                              </div>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Mobile Drawer */}
          {mobileOpen && (
            <div className="lg:hidden max-h-[75vh] overflow-y-auto border-t border-navy-900/10 bg-white px-4 pb-5 pt-3 rounded-b-2xl">
              <div className="flex flex-col space-y-1">
                {NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-navy-900 text-gold-light'
                          : 'text-navy-900 hover:bg-ivory'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-navy-900/10 grid grid-cols-2 gap-2.5">
                <Link
                  to="/contact?tab=appointment"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-navy-900 px-3 py-2.5 text-xs font-bold text-ivory ring-1 ring-gold/40"
                >
                  <CalendarCheck className="h-4 w-4 text-gold-light" />
                  <span>Book Desk</span>
                </Link>
                <a
                  href={`tel:+91${FIRM_INFO.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-gold/50 bg-ivory px-3 py-2.5 text-xs font-bold text-navy-900 tabular-nums"
                >
                  <Phone className="h-4 w-4 text-gold-dark" />
                  <span>{FIRM_INFO.phoneRaw}</span>
                </a>
              </div>
            </div>
          )}

          {/* Scroll Reading Progress Hairline */}
          <div className="h-[2px] w-full overflow-hidden rounded-b-2xl bg-transparent">
            <div
              className="h-full bg-gradient-to-r from-navy-700 via-gold to-gold-light transition-all duration-150"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>
        </nav>
      </div>
    </header>
  );
}
