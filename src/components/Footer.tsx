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

          {/* Google Maps Location */}
          <div className="md:col-span-2 lg:col-span-5">
            <h2 className="font-sans text-xs font-semibold tracking-wider text-accent-light">
              Our Location
            </h2>
            <div className="mt-4 h-52 sm:h-56 w-full rounded-xl overflow-hidden border border-white/15 bg-white/5 shadow-sm">
              <iframe
                src={ENKON_CONTACT.mapsEmbedUrl}
                title="ENKON Consultancy Services Location on Google Maps"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <p className="mt-3 text-xs text-[#CFD8E2]">
              <a
                href={ENKON_CONTACT.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-accent-light underline underline-offset-4 decoration-white/30 hover:decoration-accent-light transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light rounded"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-3.5 h-3.5 fill-none stroke-current stroke-2 shrink-0"
                  aria-hidden="true"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>Open ENKON Consultancy Services in Google Maps</span>
              </a>
            </p>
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
              <div className="pt-2 flex items-center gap-3">
                <a
                  href={ENKON_CONTACT.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Connect with Enkon Consultancy Services on LinkedIn"
                  title="LinkedIn"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/20 bg-white/5 text-[#E2E8F0] hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <a
                  href={ENKON_CONTACT.facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Enkon Consultancy Services on Facebook"
                  title="Facebook"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/20 bg-white/5 text-[#E2E8F0] hover:bg-[#1877F2] hover:border-[#1877F2] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
              </div>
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
