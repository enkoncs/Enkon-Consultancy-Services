import { motion } from 'motion/react';
import { useState } from 'react';
import {
  CLIENT_OUTCOMES,
  ENKON_CONTACT,
  ENKON_IMAGES,
  INDUSTRIES_SERVED,
} from '../data/enkonData';

export function AboutSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="about" className="py-24 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Matted Documentary Consultation Photo */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="card-editorial flex-1 rounded-2xl overflow-hidden border border-border bg-surface p-2">
              <div className="h-full rounded-xl overflow-hidden">
                {!imgFailed ? (
                  <img
                    src={ENKON_IMAGES.about}
                    alt="Rohan T. Consultant reviewing ISO documentation and compliance records one-on-one with a client"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full min-h-[340px] object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full min-h-[340px] bg-icon-tile flex items-center justify-center p-8 text-center">
                    <p className="font-display text-xl text-primary">
                      Hands-On Plant &amp; Operations Audits
                    </p>
                  </div>
                )}
              </div>
            </div>
            <p className="mt-3 text-xs text-ink-muted">
              Direct one-on-one documentation reviews, on-site walkthroughs, and leadership
              alignment across industrial and corporate sites.
            </p>
          </div>

          {/* Right: Principal Consultant Story & Principles */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span aria-hidden="true" className="h-px w-7 bg-accent" />
                <p className="text-xs font-semibold tracking-wider text-primary">
                  About / Enkon Consultancy Services
                </p>
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-navy text-balance leading-[1.15]">
                Hands-on management consulting led directly by an experienced Lead Auditor.
              </h2>

              <p className="mt-5 text-base text-ink-muted leading-relaxed">
                Many businesses treat ISO certification as a once-a-year paperwork exercise that
                sits untouched in a cupboard. At Enkon Consultancy Services,{' '}
                <strong className="font-semibold text-navy">
                  {ENKON_CONTACT.consultantName}
                </strong>{' '}
                works directly with founders, plant heads, and quality teams to turn international
                standards into clear day-to-day habits that improve delivery reliability, customer
                trust, and audit confidence.
              </p>

              {/* Three Practical Advisory Pillars */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-border">
                <div>
                  <span className="font-mono text-xs font-semibold text-accent">01.</span>
                  <h3 className="mt-1.5 text-lg font-semibold text-navy">Zero Bloat</h3>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                    Concise SOPs and registers shaped around your existing operations—never generic
                    copy-paste manuals.
                  </p>
                </div>
                <div>
                  <span className="font-mono text-xs font-semibold text-accent">02.</span>
                  <h3 className="mt-1.5 text-lg font-semibold text-navy">Auditor Insight</h3>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                    Every clause is reviewed through a Lead Auditor lens so Stage 1 and Stage 2
                    assessments hold zero surprises.
                  </p>
                </div>
                <div>
                  <span className="font-mono text-xs font-semibold text-accent">03.</span>
                  <h3 className="mt-1.5 text-lg font-semibold text-navy">Lasting Ownership</h3>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                    We train internal champions and coach leadership so your team owns the system
                    long after certification day.
                  </p>
                </div>
              </div>
            </div>

            {/* Clean Unboxed Industries List */}
            <div className="mt-10 pt-6 border-t border-border">
              <p className="text-xs font-semibold text-navy mb-2.5">Industries Served</p>
              <p className="text-sm text-ink-muted leading-relaxed">
                {INDUSTRIES_SERVED.map((sector, idx) => (
                  <span key={sector}>
                    {sector}
                    {idx < INDUSTRIES_SERVED.length - 1 && (
                      <span aria-hidden="true" className="mx-2 text-accent/70">
                        &middot;
                      </span>
                    )}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>

        {/* Adjacent Client Outcomes & Attributable Proof */}
        <div className="mt-16 pt-14 border-t border-border">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span aria-hidden="true" className="h-px w-6 bg-accent" />
                <p className="text-xs font-semibold tracking-wider text-primary">
                  Client Outcomes
                </p>
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-navy">
                Measured audit results across manufacturing and logistics.
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {CLIENT_OUTCOMES.map((outcome, idx) => (
              <motion.figure
                key={outcome.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="card-editorial relative overflow-hidden bg-surface border border-border hover:border-accent/60 rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-navy via-accent to-primary opacity-80"
                />
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-border/80">
                    <span className="font-display text-2xl sm:text-3xl font-semibold text-primary tabular-nums">
                      {outcome.metric}
                    </span>
                    <span className="font-mono text-xs font-medium text-accent tabular-nums">
                      {outcome.timeframe}
                    </span>
                  </div>

                  <p className="mt-4 text-xs font-medium text-ink-muted">{outcome.sector}</p>

                  <blockquote className="mt-3 text-sm sm:text-base text-ink leading-relaxed">
                    &ldquo;{outcome.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-6 pt-4 border-t border-border/60 text-sm">
                  <span className="font-semibold text-navy">{outcome.author}</span>
                  <span aria-hidden="true" className="mx-2 text-accent">
                    &middot;
                  </span>
                  <span className="text-ink-muted">
                    {outcome.role}, {outcome.organisation}
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
