import { ArrowRight, Check } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ENKON_IMAGES, PROCESS_STEPS } from '../data/enkonData';

interface ProcessSectionProps {
  onApplyEstimate: (standard: string, teamSize: string) => void;
}

const STANDARD_OPTIONS = [
  { label: 'ISO 9001 Quality Management', baseWeeks: 6 },
  { label: 'ISO 14001 Environmental', baseWeeks: 8 },
  { label: 'ISO 45001 Health & Safety', baseWeeks: 8 },
  { label: 'ISO/IEC 27001 Information Security', baseWeeks: 10 },
  { label: 'ISO 22000 Food Safety', baseWeeks: 8 },
  { label: 'Integrated Management System (Multi-Standard)', baseWeeks: 12 },
] as const;

const TEAM_SIZE_OPTIONS = [
  { label: '1–20 employees', extraWeeks: 0, auditDays: '1.5–2 days' },
  { label: '21–50 employees', extraWeeks: 2, auditDays: '2–3 days' },
  { label: '51–200 employees', extraWeeks: 4, auditDays: '3–5 days' },
  { label: '200+ employees', extraWeeks: 6, auditDays: '5–7 days' },
] as const;

export function ProcessSection({ onApplyEstimate }: ProcessSectionProps) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [selectedStandardIdx, setSelectedStandardIdx] = useState(0);
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(1);
  const [videoFailed, setVideoFailed] = useState(false);

  const estimate = useMemo(() => {
    const std = STANDARD_OPTIONS[selectedStandardIdx];
    const size = TEAM_SIZE_OPTIONS[selectedSizeIdx];
    const minWeeks = std.baseWeeks + size.extraWeeks;
    const maxWeeks = minWeeks + 2;
    return {
      standardLabel: std.label,
      teamSizeLabel: size.label,
      weeksRange: `${minWeeks}–${maxWeeks} weeks`,
      auditDays: size.auditDays,
    };
  }, [selectedStandardIdx, selectedSizeIdx]);

  return (
    <section id="process" className="py-24 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl pb-12">
          <div className="flex items-center gap-3 mb-3">
            <span aria-hidden="true" className="h-px w-7 bg-accent" />
            <p className="text-xs font-semibold tracking-wider text-primary">
              Process / Certification Roadmap
            </p>
          </div>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-navy text-balance leading-[1.15]">
            A structured five-stage path from initial gap analysis to accredited certificate.
          </h2>
          <p className="mt-4 text-base text-ink-muted leading-relaxed">
            Every engagement follows clear weekly milestones so leadership knows what is
            complete, what requires team input, and when your organisation is ready for external
            audit.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: 5-Step Interactive Roadmap */}
          <div className="lg:col-span-7 flex flex-col gap-3.5">
            {PROCESS_STEPS.map((item, index) => {
              const isActive = activeStepIndex === index;
              return (
                <div
                  key={item.step}
                  className={`rounded-2xl border transition-all duration-150 ${
                    isActive
                      ? 'bg-surface border-accent/70 shadow-sm'
                      : 'bg-background/85 border-border hover:bg-surface hover:border-border'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveStepIndex(index)}
                    aria-expanded={isActive}
                    className="w-full text-left px-6 py-5 flex items-start justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-2xl"
                  >
                    <span className="flex items-baseline gap-3.5 min-w-0">
                      <span
                        className={`font-mono text-sm font-semibold tabular-nums shrink-0 ${
                          isActive ? 'text-accent' : 'text-primary'
                        }`}
                      >
                        {item.step}.
                      </span>
                      <span className="block min-w-0">
                        <span className="block font-display text-lg sm:text-xl font-semibold text-navy leading-snug">
                          {item.title}
                        </span>
                        <span className="mt-1.5 block text-sm sm:text-base font-normal text-ink-muted leading-relaxed">
                          {item.summary}
                        </span>
                      </span>
                    </span>
                    <span className="font-mono text-xs text-ink-muted tabular-nums whitespace-nowrap shrink-0 pt-1">
                      {item.duration}
                    </span>
                  </button>

                  {isActive && (
                    <div className="px-6 pb-6 pt-4 border-t border-border/75">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs font-semibold text-navy mb-2">
                            Stage Deliverables
                          </p>
                          <ul className="space-y-1.5 text-sm text-ink-muted">
                            {item.deliverables.map((deliv) => (
                              <li key={deliv} className="flex items-start gap-2">
                                <Check
                                  className="w-4 h-4 text-primary shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>{deliv}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-navy mb-2">
                            Client Team Involvement
                          </p>
                          <p className="text-sm text-ink-muted leading-relaxed">
                            {item.clientRole}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Live On-Site Audit Briefing Video + Executive Navy Timeline Estimator */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="card-editorial rounded-2xl overflow-hidden border border-border bg-surface p-2">
              <div className="rounded-xl overflow-hidden bg-black">
                {!videoFailed ? (
                  <video
                    src={ENKON_IMAGES.processVideo}
                    controls
                    muted
                    playsInline
                    preload="metadata"
                    onError={() => setVideoFailed(true)}
                    className="w-full aspect-video object-cover bg-black"
                  >
                    Your browser does not support embedded video playback.
                  </video>
                ) : (
                  <div className="w-full aspect-video bg-icon-tile flex items-center justify-center p-6 text-center">
                    <p className="font-display text-lg text-primary">
                      On-Site Process Alignment &amp; Internal Auditor Training
                    </p>
                  </div>
                )}
              </div>
              <div className="px-3 pt-3 pb-1.5">
                <p className="text-xs font-semibold text-navy">
                  On-Site ISO Audit Opening Briefing
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">
                  Rohan T. Consultant walking a client team through fire safety, evacuation
                  readiness, and HIRA audit compliance.
                </p>
              </div>
            </div>

            {/* Deep Executive Navy Certification Timeline Estimator */}
            <div className="bg-navy text-white border border-navy-soft rounded-2xl p-6 sm:p-7 flex-1 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="h-px w-5 bg-accent-light" />
                  <p className="text-xs font-semibold tracking-wider text-accent-light">
                    Planning Estimator
                  </p>
                </div>
                <h3 className="mt-2.5 text-2xl font-semibold text-white">
                  Estimate your certification timeline
                </h3>
                <p className="mt-1.5 text-sm text-[#C7D2DF]">
                  Select your target ISO standard and headcount for an indicative implementation
                  window.
                </p>

                <div className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="estimator-standard"
                      className="block text-xs font-semibold text-[#E8EEF4] mb-1.5"
                    >
                      Target ISO Standard
                    </label>
                    <select
                      id="estimator-standard"
                      value={selectedStandardIdx}
                      onChange={(e) => setSelectedStandardIdx(Number(e.target.value))}
                      className="w-full rounded-lg border border-white/20 bg-navy-soft px-3.5 py-2.5 text-sm text-white focus:border-accent-light focus:outline-none"
                    >
                      {STANDARD_OPTIONS.map((opt, idx) => (
                        <option key={opt.label} value={idx} className="bg-navy text-white">
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-[#E8EEF4] mb-1.5">
                      Organisation Headcount
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {TEAM_SIZE_OPTIONS.map((opt, idx) => {
                        const isSelected = selectedSizeIdx === idx;
                        return (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() => setSelectedSizeIdx(idx)}
                            className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                              isSelected
                                ? 'bg-accent text-[#111C14] border-accent font-semibold'
                                : 'bg-navy-soft/80 text-[#D4DEE9] border-white/15 hover:border-accent-light/60 hover:text-white'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <dl className="mt-6 pt-5 border-t border-white/15 grid grid-cols-2 gap-4">
                  <div>
                    <dt className="text-xs text-[#C7D2DF]">Implementation Window</dt>
                    <dd className="mt-1 font-mono text-xl font-medium text-accent-light tabular-nums">
                      {estimate.weeksRange}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#C7D2DF]">Typical External Audit</dt>
                    <dd className="mt-1 font-mono text-xl font-medium text-white tabular-nums">
                      {estimate.auditDays}
                    </dd>
                  </div>
                </dl>
              </div>

              <button
                type="button"
                onClick={() =>
                  onApplyEstimate(estimate.standardLabel, estimate.teamSizeLabel)
                }
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#111C14] bg-accent hover:bg-[#D49F38] rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light"
              >
                <span>Confirm exact timeline with Rohan</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
