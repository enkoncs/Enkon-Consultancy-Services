import { Mail, Menu, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ENKON_CONTACT } from '../data/enkonData';
import { EnkonLogo } from './EnkonLogo';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.95L0 24l6.3-1.65a11.87 11.87 0 0 0 5.75 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.46-8.42ZM12.06 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.84 9.84 0 0 1-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.87-9.9 9.87Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

const NAV_ITEMS = [
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-background/95 backdrop-blur-md border-border shadow-sm'
          : 'bg-background/90 backdrop-blur-md border-border/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 lg:gap-8 h-16 md:h-20">
          {/* Zone 1: Brand wordmark + direct contact details immediately to its right */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0 min-w-0">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('hero');
              }}
              className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded"
              aria-label="Enkon Consultancy Services — Home"
            >
              <EnkonLogo variant="dark" />
            </a>

            <span
              aria-hidden="true"
              className="h-7 sm:h-8 w-px bg-border shrink-0"
            />

            <div className="flex flex-col justify-center leading-tight shrink-0">
              <div className="inline-flex items-center gap-2">
                <a
                  href={ENKON_CONTACT.phoneHref}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-navy hover:text-primary transition-colors whitespace-nowrap tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded"
                  aria-label={`Call ${ENKON_CONTACT.phoneDisplay}`}
                >
                  <Phone className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
                  <span>{ENKON_CONTACT.phoneDisplay}</span>
                </a>
                <a
                  href={ENKON_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Chat on WhatsApp"
                  aria-label={`Message ${ENKON_CONTACT.phoneDisplay} on WhatsApp`}
                  className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#25D366]/15 text-[#179C49] hover:bg-[#25D366] hover:text-white transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#179C49]"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                </a>
              </div>
              <a
                href={ENKON_CONTACT.emailHref}
                className="hidden sm:inline-flex items-center gap-1.5 mt-0.5 text-[11px] sm:text-xs font-medium text-ink-muted hover:text-primary transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded"
                aria-label={`Email ${ENKON_CONTACT.email}`}
              >
                <Mail className="w-3 h-3 text-accent shrink-0" aria-hidden="true" />
                <span>{ENKON_CONTACT.email}</span>
              </a>
            </div>
          </div>

          {/* Zone 2: Primary single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-5 lg:gap-8 text-sm font-medium text-ink-muted"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded ${
                    isActive ? 'text-navy font-semibold' : ''
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-accent transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action & Mobile Drawer Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="hidden sm:inline-flex items-center justify-center px-4 lg:px-5 py-2.5 text-sm font-semibold text-primary-foreground bg-primary rounded-lg hover:bg-primary-hover shadow-xs transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Book Consultation
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-ink hover:bg-muted transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-background border-t border-border shadow-md">
          <nav
            aria-label="Mobile Navigation"
            className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`px-3 py-3 text-base font-medium rounded-lg transition-colors ${
                  activeSection === item.id
                    ? 'bg-muted text-primary font-semibold'
                    : 'text-ink hover:bg-muted/70'
                }`}
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 pt-3 border-t border-border/80 flex flex-col gap-2.5 px-3 text-sm">
              <div className="flex items-center gap-4">
                <a
                  href={ENKON_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 font-semibold text-navy hover:text-primary tabular-nums"
                >
                  <Phone className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                  <span>Call: {ENKON_CONTACT.phoneDisplay}</span>
                </a>
                <a
                  href={ENKON_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#179C49] hover:text-[#12803B]"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </div>
              <a
                href={ENKON_CONTACT.emailHref}
                className="inline-flex items-center gap-2 font-medium text-ink-muted hover:text-primary"
              >
                <Mail className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                <span>{ENKON_CONTACT.email}</span>
              </a>
            </div>
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="mt-3 w-full py-3 px-4 text-sm font-medium text-primary-foreground bg-primary rounded-lg hover:bg-primary-hover transition-colors cursor-pointer"
            >
              Book Consultation
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
