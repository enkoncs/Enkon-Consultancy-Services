import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import {
  CONSULTATION_STANDARDS,
  SERVICE_CATEGORIES,
  type ServiceCategoryEntry,
} from '../data/enkonData';

interface ServicesSectionProps {
  onSelectStandard?: (standardLabel: string) => void;
}

const VALID_STANDARDS = new Set<string>(CONSULTATION_STANDARDS);

function normalizeEntry(entry: ServiceCategoryEntry): { name: string; description?: string } {
  return typeof entry === 'string' ? { name: entry } : entry;
}

export function ServicesSection({ onSelectStandard }: ServicesSectionProps) {
  const [expandedLongList, setExpandedLongList] = useState(false);

  const handleInquire = (label: string, fallbackCategoryTitle: string) => {
    if (!onSelectStandard) return;
    if (VALID_STANDARDS.has(label)) {
      onSelectStandard(label);
    } else if (VALID_STANDARDS.has(fallbackCategoryTitle)) {
      onSelectStandard(fallbackCategoryTitle);
    } else {
      onSelectStandard(CONSULTATION_STANDARDS[0]);
    }
  };

  return (
    <section id="services" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl pb-12 border-b border-border">
          <div className="flex items-center gap-3 mb-3">
            <span aria-hidden="true" className="h-px w-7 bg-accent" />
            <p className="text-xs font-semibold tracking-wider text-primary">
              Services / ISO Certification &amp; Advisory
            </p>
          </div>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-navy text-balance leading-[1.15]">
            Consultancy + Certification of all Standards
          </h2>
          <p className="mt-4 text-base sm:text-lg font-bold text-navy leading-relaxed">
            Product Certification | Regulatory Approvals | Testing &amp; Compliance | Documentation
            Support
          </p>
        </div>

        {/* 3-Category Structured Executive Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          {SERVICE_CATEGORIES.map((category, idx) => {
            const isTrademark = category.id === 'trademark-filing';
            const isLongList = category.items.length > 10;
            const firstItemName = normalizeEntry(category.items[0]).name;

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`card-editorial relative overflow-hidden rounded-2xl p-6 sm:p-8 flex flex-col justify-between border ${
                  isTrademark
                    ? 'bg-[#E9F6EC] border-[#B5DEC0] hover:border-primary/60'
                    : 'bg-[#FEF7DC] border-[#E8D082] hover:border-accent'
                }`}
              >
                {/* Subtle top hairline brass accent bar */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-primary via-accent to-navy opacity-90"
                />

                <div>
                  <div
                    className={`flex items-center justify-between gap-3 text-xs font-mono tabular-nums ${
                      isTrademark ? 'text-[#35523D]' : 'text-[#4A4633]'
                    }`}
                  >
                    <span
                      className={`font-semibold ${
                        isTrademark ? 'text-primary' : 'text-[#8F6314]'
                      }`}
                    >
                      {category.number}
                    </span>
                    <span>
                      {isTrademark
                        ? `${category.items.length} Inclusions`
                        : `${category.items.length} Services`}
                    </span>
                  </div>

                  <h3 className="mt-3 text-2xl font-semibold text-navy leading-snug">
                    {category.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-sm ${
                      isTrademark ? 'text-[#35523D]' : 'text-[#4A4633]'
                    }`}
                  >
                    {category.subtitle}
                  </p>

                  {category.image && (
                    <div
                      className={`mt-5 overflow-hidden rounded-xl border bg-[#0B0B0B] shadow-xs ${
                        isTrademark ? 'border-[#B5DEC0]' : 'border-[#E8D082]'
                      }`}
                    >
                      <img
                        src={category.image.src}
                        alt={category.image.alt}
                        width={1200}
                        height={678}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto block"
                      />
                    </div>
                  )}

                  <ul
                    className={`mt-6 divide-y border-t border-b ${
                      isTrademark
                        ? 'divide-[#C6E5CE] border-[#C6E5CE]'
                        : 'divide-[#E8D597] border-[#E8D597]'
                    } ${
                      isLongList && !expandedLongList
                        ? 'max-h-[480px] overflow-y-auto pr-1.5'
                        : ''
                    }`}
                  >
                    {category.items.map((rawEntry) => {
                      const entry = normalizeEntry(rawEntry);
                      const isDirectStandard = VALID_STANDARDS.has(entry.name);
                      return (
                        <li key={entry.name}>
                          {isDirectStandard ? (
                            <button
                              type="button"
                              onClick={() => handleInquire(entry.name, category.title)}
                              className={`group w-full py-3 px-2 -mx-2 flex items-start justify-between gap-3 text-left text-ink hover:text-primary transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-lg ${
                                isTrademark ? 'hover:bg-[#DAF0DF]' : 'hover:bg-[#F8EBBD]'
                              }`}
                            >
                              <span className="min-w-0">
                                <span className="block text-sm sm:text-[0.9375rem] font-semibold text-navy group-hover:text-primary leading-snug">
                                  {entry.name}
                                </span>
                                {entry.description && (
                                  <span className="mt-0.5 block text-xs text-[#4A4633] leading-relaxed">
                                    {entry.description}
                                  </span>
                                )}
                              </span>
                              <ArrowUpRight
                                className={`w-4 h-4 mt-0.5 group-hover:text-primary shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                                  isTrademark ? 'text-primary/80' : 'text-[#8F6314]'
                                }`}
                                aria-hidden="true"
                              />
                            </button>
                          ) : (
                            <div className="py-2.5 flex items-center justify-between gap-3 text-sm sm:text-[0.9375rem] text-ink">
                              <span>{entry.name}</span>
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>

                  {isLongList && (
                    <button
                      type="button"
                      onClick={() => setExpandedLongList((prev) => !prev)}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#8F6314] hover:text-primary transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded"
                    >
                      {expandedLongList ? (
                        <>
                          <span>Show Compact Scrollable List</span>
                          <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                        </>
                      ) : (
                        <>
                          <span>Expand All {category.items.length} Certifications</span>
                          <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      handleInquire(
                        isTrademark ? 'Trademark Application Filing' : firstItemName,
                        category.title
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-primary-foreground bg-primary hover:bg-primary-hover rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <span>Inquire About {category.title.split(' ')[0]}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
