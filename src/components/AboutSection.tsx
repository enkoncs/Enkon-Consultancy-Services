import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CERTIFICATION_POSTERS, GALLERY_PHOTOS } from '../data/enkonData';

interface SessionVideo {
  id: string;
  src: string;
  poster: string;
  title: string;
  description: string;
  duration: string;
}

const LANDSCAPE_SESSION_VIDEOS: SessionVideo[] = [
  {
    id: 'audit-opening-briefing',
    src: '/assets/aistudio/enkon_audit_briefing_muted.mp4',
    poster: '/assets/aistudio/enkon_audit_briefing_poster.jpg',
    title: 'On-Site ISO Audit Opening Briefing',
    description:
      'Rohan T. Consultant walking a client team through fire safety, evacuation readiness, and HIRA audit compliance.',
    duration: '0:12',
  },
  {
    id: 'boardroom-safety-briefing',
    src: '/assets/aistudio/enkon_session_boardroom_20s_muted.mp4',
    poster: '/assets/aistudio/enkon_session_boardroom_poster.jpg',
    title: 'Boardroom Health & Safety Audit Briefing',
    description:
      'Full-team opening session reviewing workplace safety controls and ISO audit expectations around the boardroom table.',
    duration: '0:20',
  },
  {
    id: 'mock-drill-verification',
    src: '/assets/aistudio/enkon_session_mock_drill_20s_muted.mp4',
    poster: '/assets/aistudio/enkon_session_mock_drill_poster.jpg',
    title: 'Safety Mock Drill & Document Verification',
    description:
      'Cross-functional client briefing covering mock drill records, verification checklists, and department readiness.',
    duration: '0:20',
  },
  {
    id: 'fire-hira-review',
    src: '/assets/aistudio/enkon_session_fire_hira_20s_muted.mp4',
    poster: '/assets/aistudio/enkon_session_fire_hira_poster.jpg',
    title: 'Fire Safety, Evacuation & HIRA Review',
    description:
      'Focused walkthrough of fire safety documentation, evacuation routes, and hazard identification risk assessment.',
    duration: '0:20',
  },
];

const PORTRAIT_SESSION_VIDEOS: SessionVideo[] = [
  {
    id: 'schedule-documentation-briefing',
    src: '/assets/aistudio/enkon_session_schedule_20s_muted.mp4',
    poster: '/assets/aistudio/enkon_session_schedule_poster.jpg',
    title: 'Audit Schedule & Documentation Briefing',
    description:
      'On-site briefing aligning plant staff on audit timelines, department schedules, and required documentation.',
    duration: '0:20',
  },
  {
    id: 'reporting-evidence-session',
    src: '/assets/aistudio/enkon_session_evidence_20s_muted.mp4',
    poster: '/assets/aistudio/enkon_session_evidence_poster.jpg',
    title: 'Sales & Reporting Audit Evidence Session',
    description:
      'Interactive review guiding teams through evidence collection for sales and management reporting audits.',
    duration: '0:15',
  },
  {
    id: 'team-management-briefing',
    src: '/assets/aistudio/enkon_session_leadership_20s_muted.mp4',
    poster: '/assets/aistudio/enkon_session_leadership_poster.jpg',
    title: 'Team Management & Compliance Briefing',
    description:
      'Leadership discussion strengthening accountability, operational coordination, and ongoing compliance habits.',
    duration: '0:20',
  },
];

function AutoPlayVideo({
  video,
  aspectClass,
}: {
  video: SessionVideo;
  aspectClass: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = true;

    if (typeof IntersectionObserver === 'undefined') {
      el.play().catch(() => {});
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.muted = true;
            el.play().catch(() => {});
          } else {
            el.pause();
          }
        });
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      src={video.src}
      poster={video.poster}
      controls
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={video.title}
      className={`w-full ${aspectClass} object-cover bg-black block`}
    >
      Your browser does not support embedded video playback.
    </video>
  );
}

export function AboutSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMarqueePaused, setIsMarqueePaused] = useState(false);
  const [activePosterIdx, setActivePosterIdx] = useState<number | null>(null);
  const track1Ref = useRef<HTMLDivElement>(null);
  const firstSet1Ref = useRef<HTMLDivElement>(null);
  const offset1Ref = useRef(0);
  const track2Ref = useRef<HTMLDivElement>(null);
  const firstSet2Ref = useRef<HTMLDivElement>(null);
  const offset2Ref = useRef(0);

  const slideCount = GALLERY_PHOTOS.length;
  const posterCount = CERTIFICATION_POSTERS.length;
  const rowSplitIndex = Math.ceil(posterCount / 2);
  const row1Posters = CERTIFICATION_POSTERS.slice(0, rowSplitIndex).map((poster, i) => ({
    poster,
    globalIdx: i,
  }));
  const row2Posters = CERTIFICATION_POSTERS.slice(rowSplitIndex).map((poster, i) => ({
    poster,
    globalIdx: rowSplitIndex + i,
  }));

  useEffect(() => {
    if (isMarqueePaused || activePosterIdx !== null) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 160;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const track1 = track1Ref.current;
      const firstSet1 = firstSet1Ref.current;
      if (track1 && firstSet1) {
        const loopWidth1 = firstSet1.offsetWidth;
        if (loopWidth1 > 0) {
          offset1Ref.current = (offset1Ref.current + speedPxPerSec * dt) % loopWidth1;
          track1.style.transform = `translate3d(-${offset1Ref.current}px, 0, 0)`;
        }
      }

      const track2 = track2Ref.current;
      const firstSet2 = firstSet2Ref.current;
      if (track2 && firstSet2) {
        const loopWidth2 = firstSet2.offsetWidth;
        if (loopWidth2 > 0) {
          offset2Ref.current =
            (offset2Ref.current - speedPxPerSec * dt + loopWidth2) % loopWidth2;
          track2.style.transform = `translate3d(-${offset2Ref.current}px, 0, 0)`;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isMarqueePaused, activePosterIdx]);

  const stepMarquee = (direction: -1 | 1) => {
    const stepPx = 280;
    const track1 = track1Ref.current;
    const firstSet1 = firstSet1Ref.current;
    if (track1 && firstSet1) {
      const loopWidth1 = firstSet1.offsetWidth;
      if (loopWidth1 > 0) {
        offset1Ref.current = (offset1Ref.current + direction * stepPx + loopWidth1) % loopWidth1;
        track1.style.transform = `translate3d(-${offset1Ref.current}px, 0, 0)`;
      }
    }

    const track2 = track2Ref.current;
    const firstSet2 = firstSet2Ref.current;
    if (track2 && firstSet2) {
      const loopWidth2 = firstSet2.offsetWidth;
      if (loopWidth2 > 0) {
        offset2Ref.current = (offset2Ref.current + direction * stepPx + loopWidth2) % loopWidth2;
        track2.style.transform = `translate3d(-${offset2Ref.current}px, 0, 0)`;
      }
    }
  };

  useEffect(() => {
    if (activePosterIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePosterIdx(null);
      } else if (e.key === 'ArrowRight') {
        setActivePosterIdx((prev) => (prev === null ? null : (prev + 1) % posterCount));
      } else if (e.key === 'ArrowLeft') {
        setActivePosterIdx((prev) =>
          prev === null ? null : (prev - 1 + posterCount) % posterCount,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activePosterIdx, posterCount]);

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

        {/* Certification Highlights */}
        <div className="mt-16 pt-14 border-t border-border">
          {/* Horizontal Auto-Scrolling Certification Posters */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span aria-hidden="true" className="h-px w-6 bg-accent" />
                  <p className="text-xs font-semibold tracking-wider text-primary">
                    Global &amp; Indian Approvals
                  </p>
                </div>
                <h3 className="text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-navy leading-[1.2]">
                  Product Certification &amp; Regulatory Guides
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsMarqueePaused((prev) => !prev)}
                  aria-label={isMarqueePaused ? 'Resume horizontal scroll' : 'Pause horizontal scroll'}
                  title={isMarqueePaused ? 'Resume scroll' : 'Pause scroll'}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border bg-surface text-xs font-semibold text-navy hover:border-accent hover:text-primary transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {isMarqueePaused ? (
                    <>
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Play</span>
                    </>
                  ) : (
                    <>
                      <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => stepMarquee(-1)}
                  aria-label="Scroll posters left"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-border bg-surface text-navy hover:border-accent hover:text-primary transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => stepMarquee(1)}
                  aria-label="Scroll posters right"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-border bg-surface text-navy hover:border-accent hover:text-primary transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              className="relative overflow-hidden py-2 space-y-5"
              role="region"
              aria-label="Auto-scrolling certification posters in two rows"
            >
              {/* Soft edge fade masks */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-14 bg-gradient-to-r from-background to-transparent z-10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-14 bg-gradient-to-l from-background to-transparent z-10"
              />

              {[
                {
                  id: 'row-1',
                  items: row1Posters,
                  trackRef: track1Ref,
                  firstSetRef: firstSet1Ref,
                },
                {
                  id: 'row-2',
                  items: row2Posters,
                  trackRef: track2Ref,
                  firstSetRef: firstSet2Ref,
                },
              ].map((row) => (
                <div key={row.id} ref={row.trackRef} className="flex w-max will-change-transform">
                  {[0, 1].map((dupIdx) => (
                    <div
                      key={dupIdx}
                      ref={dupIdx === 0 ? row.firstSetRef : undefined}
                      aria-hidden={dupIdx === 1}
                      className="flex gap-4 sm:gap-5 pr-4 sm:pr-5 shrink-0"
                    >
                      {row.items.map(({ poster, globalIdx }) => (
                        <button
                          key={`${row.id}-${dupIdx}-${poster.id}`}
                          type="button"
                          tabIndex={dupIdx === 1 ? -1 : 0}
                          onClick={() => setActivePosterIdx(globalIdx)}
                          aria-label={`Enlarge ${poster.title}`}
                          className="group w-[200px] sm:w-[240px] lg:w-[260px] shrink-0 rounded-2xl border border-border bg-surface p-2 shadow-sm hover:border-accent hover:shadow-md transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                        >
                          <div className="overflow-hidden rounded-xl bg-white aspect-[507/540]">
                            <img
                              src={poster.src}
                              alt={poster.alt}
                              width={507}
                              height={540}
                              loading="eager"
                              decoding="async"
                              className="w-full h-full object-contain block group-hover:scale-[1.02] transition-transform duration-300"
                            />
                          </div>
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* On-Site Session Videos */}
          <div className="mt-16 pt-14 border-t border-border">
            <div className="flex items-center gap-3 mb-2">
              <span aria-hidden="true" className="h-px w-6 bg-accent" />
              <p className="text-xs font-semibold tracking-wider text-primary">
                On-Site Video Highlights
              </p>
            </div>
            <h3 className="text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-navy leading-[1.2]">
              Live ISO Audit &amp; Training Sessions
            </h3>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {LANDSCAPE_SESSION_VIDEOS.map((video) => (
                <div
                  key={video.id}
                  className="card-editorial rounded-2xl overflow-hidden border border-border bg-surface p-2 sm:p-2.5 flex flex-col"
                >
                  <div className="rounded-xl overflow-hidden bg-black">
                    <AutoPlayVideo video={video} aspectClass="aspect-video" />
                  </div>
                  <div className="px-3 pt-3 pb-1.5 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-navy">{video.title}</p>
                      <span className="font-mono text-[11px] text-ink-muted tabular-nums shrink-0">
                        {video.duration}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-ink-muted leading-relaxed">
                      {video.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {PORTRAIT_SESSION_VIDEOS.map((video) => (
                <div
                  key={video.id}
                  className="card-editorial rounded-2xl overflow-hidden border border-border bg-surface p-2 sm:p-2.5 flex flex-col"
                >
                  <div className="rounded-xl overflow-hidden bg-black">
                    <AutoPlayVideo video={video} aspectClass="aspect-[9/16]" />
                  </div>
                  <div className="px-3 pt-3 pb-1.5 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-navy">{video.title}</p>
                      <span className="font-mono text-[11px] text-ink-muted tabular-nums shrink-0">
                        {video.duration}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-ink-muted leading-relaxed">
                      {video.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Poster Lightbox Modal */}
      {activePosterIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/90 backdrop-blur-sm p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={CERTIFICATION_POSTERS[activePosterIdx].title}
          onClick={() => setActivePosterIdx(null)}
        >
          <div
            className="relative w-full max-w-2xl flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between gap-4 text-white">
              <p className="text-sm sm:text-base font-semibold truncate">
                {CERTIFICATION_POSTERS[activePosterIdx].title}
              </p>
              <button
                type="button"
                onClick={() => setActivePosterIdx(null)}
                aria-label="Close poster preview"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/25 bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative w-full flex items-center justify-center">
              <button
                type="button"
                onClick={() =>
                  setActivePosterIdx((prev) =>
                    prev === null ? null : (prev - 1 + posterCount) % posterCount,
                  )
                }
                aria-label="Previous poster"
                className="absolute left-0 sm:-left-12 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/25 bg-navy/80 text-white hover:bg-accent hover:text-[#111C14] hover:border-accent transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <img
                src={CERTIFICATION_POSTERS[activePosterIdx].src}
                alt={CERTIFICATION_POSTERS[activePosterIdx].alt}
                className="max-h-[78vh] w-auto max-w-full rounded-xl bg-white shadow-2xl object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setActivePosterIdx((prev) => (prev === null ? null : (prev + 1) % posterCount))
                }
                aria-label="Next poster"
                className="absolute right-0 sm:-right-12 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/25 bg-navy/80 text-white hover:bg-accent hover:text-[#111C14] hover:border-accent transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <p className="font-mono text-xs text-white/75 tabular-nums">
              {String(activePosterIdx + 1).padStart(2, '0')} / {String(posterCount).padStart(2, '0')}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
