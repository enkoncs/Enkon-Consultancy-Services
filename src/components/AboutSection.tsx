import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import { GALLERY_PHOTOS } from '../data/enkonData';

export function AboutSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slideCount = GALLERY_PHOTOS.length;

  const isSlideNearActive = (idx: number) => {
    const forwardDist = (idx - activeSlide + slideCount) % slideCount;
    const backwardDist = (activeSlide - idx + slideCount) % slideCount;
    return forwardDist <= 2 || backwardDist === 1;
  };

  useEffect(() => {
    if (isPaused || slideCount <= 1) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slideCount);
    }, 1500);

    return () => window.clearInterval(timer);
  }, [isPaused, slideCount]);

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + slideCount) % slideCount);
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slideCount);
  };

  return (
    <section id="about" className="py-24 bg-background border-t border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Auto-Sliding Photo Gallery of On-Site Sessions */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span aria-hidden="true" className="h-px w-6 bg-accent" />
                <p className="text-xs font-semibold tracking-wider text-primary">
                  Client Outcomes &amp; On-Site Sessions
                </p>
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-navy">
                Client engagements &amp; ISO audit sessions across Mumbai and India.
              </h2>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center gap-2 shrink-0">
              <span className="font-mono text-xs font-medium text-ink-muted tabular-nums mr-2">
                {String(activeSlide + 1).padStart(2, '0')} / {String(slideCount).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Resume automatic slideshow' : 'Pause automatic slideshow'}
                title={isPaused ? 'Play slideshow' : 'Pause slideshow'}
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-border bg-surface text-navy hover:border-accent hover:text-primary transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {isPaused ? (
                  <Play className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Pause className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="Previous photo"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-border bg-surface text-navy hover:border-accent hover:text-primary transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNextSlide}
                aria-label="Next photo"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-border bg-surface text-navy hover:border-accent hover:text-primary transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Executive Auto-Sliding Photo Gallery */}
          <div
            className="card-editorial relative rounded-2xl border border-border bg-surface p-2 sm:p-3 overflow-hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={() => setIsPaused(false)}
            role="region"
            aria-roledescription="carousel"
            aria-label="Enkon Consultancy Services Client Sessions Photo Gallery"
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-navy via-accent to-primary opacity-85"
            />

            <div className="relative overflow-hidden rounded-xl bg-navy w-full h-[300px] sm:h-[440px] lg:h-[520px]">
              {GALLERY_PHOTOS.map((photo, idx) => {
                const isActive = idx === activeSlide;
                const shouldPreload = isSlideNearActive(idx);
                return (
                  <div
                    key={photo.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 w-full h-full transition-opacity duration-500 ease-out motion-reduce:transition-none ${
                      isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading={shouldPreload ? 'eager' : 'lazy'}
                      decoding="async"
                      className={`w-full h-full object-cover block ${
                        photo.objectPosition ?? 'object-[50%_25%]'
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0D1A2B]/90 via-[#0D1A2B]/45 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-accent-light">
                          {photo.tag}
                        </p>
                        <p className="mt-0.5 font-display text-lg sm:text-xl font-semibold text-white">
                          {photo.caption}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Slide Indicator Bars */}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2" role="tablist" aria-label="Choose a photo slide">
              {GALLERY_PHOTOS.map((photo, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View slide ${idx + 1}: ${photo.caption}`}
                    onClick={() => setActiveSlide(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      isActive ? 'w-8 bg-accent' : 'w-2.5 bg-border hover:bg-navy/40'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Customized ISO Certification Cost Estimate & Cost Factors in India */}
        <div className="mt-16 pt-14 border-t border-border grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Customized Cost Estimate Panel */}
          <div className="lg:col-span-5 relative overflow-hidden rounded-2xl bg-navy text-white p-7 sm:p-9 flex flex-col justify-between shadow-sm">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-accent via-accent-light to-primary"
            />
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span aria-hidden="true" className="h-px w-6 bg-accent" />
                <p className="text-xs font-semibold tracking-wider text-accent-light">
                  Transparent Pricing
                </p>
              </div>
              <h3 className="text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-white leading-[1.2]">
                Get a Customized ISO Certification Cost Estimate
              </h3>

              <p className="mt-5 text-sm sm:text-[0.9375rem] text-white/85 leading-relaxed">
                Share your project requirements with us, including your organization size, number
                of employees, teams, locations, and scope of services. Our experts will provide a
                detailed written cost estimate tailored to your business needs.
              </p>

              <p className="mt-4 text-sm sm:text-[0.9375rem] text-white/80 leading-relaxed">
                From the initial gap assessment and documentation to certification support and
                annual maintenance, ENKON guides you through every stage with transparent pricing,
                clear deliverables, and no hidden surprises.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#111C14] bg-accent hover:bg-accent-light rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light"
              >
                <span>Request Written Cost Estimate</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Factors Affecting ISO Certification Costs in India */}
          <div className="lg:col-span-7 card-editorial relative overflow-hidden rounded-2xl bg-surface border border-border p-7 sm:p-9 flex flex-col justify-between">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-primary via-accent to-navy opacity-85"
            />
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span aria-hidden="true" className="h-px w-6 bg-accent" />
                <p className="text-xs font-semibold tracking-wider text-primary">
                  Cost Breakdown Guide
                </p>
              </div>
              <h3 className="text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-navy leading-[1.2]">
                Factors Affecting ISO Certification Costs in India
              </h3>
              <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
                The cost of ISO certification depends on several factors, including:
              </p>

              <ol className="mt-6 divide-y divide-border/80 border-t border-border/80">
                <li className="py-5 flex items-start gap-4">
                  <span className="font-mono text-xs font-semibold text-accent pt-1 shrink-0 tabular-nums">
                    01.
                  </span>
                  <div>
                    <h4 className="text-base sm:text-lg font-semibold text-navy">
                      Organization Size
                    </h4>
                    <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                      The size of the organization, number of employees, operational locations, and
                      complexity of business activities.
                    </p>
                  </div>
                </li>

                <li className="py-5 flex items-start gap-4">
                  <span className="font-mono text-xs font-semibold text-accent pt-1 shrink-0 tabular-nums">
                    02.
                  </span>
                  <div>
                    <h4 className="text-base sm:text-lg font-semibold text-navy">
                      Industry Risk Factors
                    </h4>
                    <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                      High-risk industries such as healthcare, food processing, and manufacturing may
                      require additional audit time, detailed documentation, and compliance
                      assessments.
                    </p>
                  </div>
                </li>

                <li className="pt-5 flex items-start gap-4">
                  <span className="font-mono text-xs font-semibold text-accent pt-1 shrink-0 tabular-nums">
                    03.
                  </span>
                  <div>
                    <h4 className="text-base sm:text-lg font-semibold text-navy">
                      Certification Type
                    </h4>
                    <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                      Costs vary depending on whether an organization requires certification for a
                      single ISO standard or an integrated management system covering multiple
                      standards.
                    </p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
