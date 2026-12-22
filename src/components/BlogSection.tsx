import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { BLOG_POSTERS } from '../data/blogData';

interface BlogSectionProps {
  onSelectStandard: (standardLabel: string) => void;
  onBackHome?: () => void;
}

export function BlogSection({ onSelectStandard, onBackHome }: BlogSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activePoster = activeIndex !== null ? BLOG_POSTERS[activeIndex] : null;
  const total = BLOG_POSTERS.length;

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % total));
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + total) % total
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, total]);

  const handleRequestConsultation = (standardLabel: string) => {
    setActiveIndex(null);
    onSelectStandard(standardLabel);
  };

  return (
    <section id="blog" className="pt-28 md:pt-32 pb-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {onBackHome && (
          <button
            type="button"
            onClick={onBackHome}
            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-navy transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </button>
        )}

        {/* Section Heading */}
        <div className="max-w-3xl pb-10 border-b border-border">
          <div className="flex items-center gap-3 mb-3">
            <span aria-hidden="true" className="h-px w-7 bg-accent" />
            <p className="text-xs font-semibold tracking-wider text-primary">
              Blog / Compliance Guides
            </p>
          </div>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-navy text-balance leading-[1.15]">
            Enkon Compliance &amp; Certification Guides
          </h2>
          <p className="mt-4 text-base text-ink-muted leading-relaxed">
            Click any infographic below to view it full screen.
          </p>
        </div>

        {/* Responsive Uncropped Poster Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-start">
          {BLOG_POSTERS.map((poster, index) => (
            <article
              key={poster.id}
              className="card-editorial group rounded-2xl overflow-hidden border border-border bg-surface hover:border-accent/80 transition-colors"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="w-full text-left block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
                aria-label={`View full size: ${poster.title}`}
              >
                <div className="relative bg-white overflow-hidden">
                  <img
                    src={poster.src}
                    alt={poster.alt}
                    width={poster.width}
                    height={poster.height}
                    loading={index < 3 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.015]"
                  />
                  <span
                    aria-hidden="true"
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-navy/85 text-white shadow-sm"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </div>

                <div className="px-5 py-4 border-t border-border/75">
                  <h3 className="text-base font-semibold text-navy leading-snug group-hover:text-primary transition-colors">
                    {poster.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-ink-muted leading-snug">
                    {poster.subtitle}
                  </p>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Full-Screen Lightbox Viewer */}
      {activePoster && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0B1726]/88 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={activePoster.title}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[94vh] flex flex-col rounded-2xl bg-surface border border-border overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Lightbox Header */}
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-border bg-surface shrink-0">
              <div className="min-w-0">
                <p className="font-mono text-[11px] font-semibold text-accent tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </p>
                <h3 className="text-sm sm:text-base font-semibold text-navy truncate">
                  {activePoster.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close image viewer"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-border bg-background text-navy hover:bg-navy hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Full Image Area */}
            <div className="relative flex-1 overflow-auto bg-[#0D1A2B] flex items-center justify-center p-3 sm:p-5">
              <img
                src={activePoster.src}
                alt={activePoster.alt}
                width={activePoster.width}
                height={activePoster.height}
                className="max-h-[70vh] w-auto max-w-full object-contain rounded-lg block mx-auto"
              />

              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex - 1 + total) % total)}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-navy/85 text-white hover:bg-accent hover:text-[#111C14] transition-colors cursor-pointer shadow-md"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % total)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-navy/85 text-white hover:bg-accent hover:text-[#111C14] transition-colors cursor-pointer shadow-md"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Lightbox Footer CTA */}
            <div className="px-5 py-3.5 border-t border-border bg-surface flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
              <p className="text-xs sm:text-sm text-ink-muted">
                {activePoster.subtitle}
              </p>
              <button
                type="button"
                onClick={() => handleRequestConsultation(activePoster.relatedStandard)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-primary-foreground bg-primary hover:bg-primary-hover rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Request Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
