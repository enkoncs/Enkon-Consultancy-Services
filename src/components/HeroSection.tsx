import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { ENKON_IMAGES, HERO_METRICS } from '../data/enkonData';

interface HeroSectionProps {
  onBookConsultation: () => void;
  onExploreServices: () => void;
}

export function HeroSection({
  onBookConsultation,
  onExploreServices,
}: HeroSectionProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col bg-navy overflow-hidden"
    >
      {/* Full-bleed boardroom photography with resilient fallback */}
      {!heroImgFailed ? (
        <img
          src={ENKON_IMAGES.hero}
          alt="Rohan T. Consultant addressing a corporate leadership team across a conference room table during an ISO consultancy session"
          width={1920}
          height={885}
          referrerPolicy="no-referrer"
          fetchPriority="high"
          decoding="async"
          onError={() => setHeroImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover object-[center_28%]"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#0F1E32] via-[#173623] to-[#0C1826]"
        />
      )}

      {/* Measured executive navy-to-forest architectural scrim for high legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#0F1E30]/55 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0B1726]/92 via-[#122923]/76 to-[#0E1E2E]/45 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0B1726]/80 via-transparent to-[#0B1726]/35 pointer-events-none"
      />

      {/* Primary Hero Content */}
      <div className="relative z-10 flex-1 flex items-center pt-28 pb-12 md:pt-32 md:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-5">
              <span aria-hidden="true" className="h-px w-8 bg-accent-light" />
              <p className="text-xs sm:text-sm font-medium tracking-wider text-accent-light">
                Enkon Consultancy Services &middot; Consultancy, Training &amp; Certification
              </p>
            </div>

            <h1 className="text-[clamp(2.4rem,4.7vw,4.25rem)] font-semibold leading-[1.08] tracking-tight text-white text-balance">
              Get Certified. Get Recognized. Grow Your Business.
            </h1>

            <p className="mt-5 text-lg sm:text-xl font-medium text-[#F4F1E8] leading-snug">
              Leading ISO consultant in Mumbai &mdash; consultancy, auditing and certification
              support across all ISO standards.
            </p>

            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#DCE4EB] max-w-2xl">
              ENKON is a leading Business Management Consultant in India, offering high-quality
              services to over 800+ organizations for 10+ years. We specialize in consultancy,
              documentation, certification, performance improvement, and business promotion,
              with a focus on client growth and sustainability.
            </p>

            <p className="mt-5 font-display italic text-lg sm:text-xl text-accent-light">
              Don&apos;t just run a business. Build a standard.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onBookConsultation}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#111C14] bg-accent hover:bg-[#D49F38] rounded-lg shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light"
              >
                <span>Request Scope &amp; Timeline</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center gap-2 px-2 py-3 text-sm sm:text-base font-medium text-[#F1EEE6] hover:text-accent-light underline underline-offset-8 decoration-white/35 hover:decoration-accent-light transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded"
              >
                Explore ISO Standards
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Full-Width Frosted Executive Proof Bar */}
      <div className="relative z-10 bg-[#0B1726]/72 backdrop-blur-md border-t border-accent-light/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {HERO_METRICS.map((metric) => (
              <div
                key={metric.value}
                className="border-t border-white/15 pt-3 lg:border-t-0 lg:pt-0"
              >
                <dt className="text-xs sm:text-sm text-[#CBD5E0] leading-snug">
                  {metric.label}
                </dt>
                <dd className="mt-1 font-display text-xl sm:text-2xl font-semibold text-accent-light tabular-nums">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
