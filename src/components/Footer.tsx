import { ENKON_CONTACT } from '../data/enkonData';
import { EnkonLogo } from './EnkonLogo';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNavClick = (id: string) => {
    onNavigate(id);
  };

  return (
    <footer className="bg-navy text-primary-foreground border-t-2 border-accent/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('hero');
              }}
              className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-light rounded"
              aria-label="Enkon Consultancy Services — Back to top"
            >
              <EnkonLogo variant="light" />
            </a>
            <p className="mt-4 text-sm text-[#CFD8E2] leading-relaxed max-w-sm">
              ENKON is a leading Business Management Consultant in India, offering high-quality
              services to over 800+ organizations for 10+ years. We specialize in consultancy,
              documentation, certification, performance improvement, and business promotion, with
              a focus on client growth and sustainability.
            </p>
            <p className="mt-4 text-xs font-medium text-accent-light">
              Consultancy &middot; Training &middot; Certification
            </p>
          </div>

          {/* Navigation Mirror */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-xs font-semibold tracking-wider text-accent-light">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { id: 'hero', label: 'Home' },
                { id: 'services', label: 'Services' },
                { id: 'process', label: 'Process' },
                { id: 'about', label: 'About' },
                { id: 'contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                    className="text-[#E2E8F0] hover:text-accent-light transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Core ISO Standards */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-wider text-accent-light">
              ISO Standards
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E2E8F0]">
              <li>ISO 9001 Quality Management</li>
              <li>ISO 14001 Environmental</li>
              <li>ISO 45001 Health &amp; Safety</li>
              <li>ISO/IEC 27001 Information Security</li>
              <li>ISO 22000 &amp; HACCP Food Safety</li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-wider text-accent-light">
              Direct Contact
            </h2>
            <div className="mt-4 space-y-2.5 text-sm text-[#E2E8F0]">
              <p className="font-semibold text-white">{ENKON_CONTACT.consultantName}</p>
              <p className="text-xs text-[#C7D2DF]">{ENKON_CONTACT.consultantRole}</p>
              <p className="pt-1">
                <a
                  href={ENKON_CONTACT.phoneHref}
                  className="hover:text-accent-light underline underline-offset-4 decoration-white/30 hover:decoration-accent-light tabular-nums transition-colors"
                >
                  Call or WhatsApp {ENKON_CONTACT.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={ENKON_CONTACT.emailHref}
                  className="hover:text-accent-light underline underline-offset-4 decoration-white/30 hover:decoration-accent-light transition-colors"
                >
                  {ENKON_CONTACT.email}
                </a>
              </p>
              <p>Location: {ENKON_CONTACT.location}</p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A8B6C7]">
          <p>&copy; {new Date().getFullYear()} Enkon Consultancy Services. All rights reserved.</p>
          <p>Independent ISO Management Systems Consultancy &amp; Training</p>
        </div>
      </div>
    </footer>
  );
}
