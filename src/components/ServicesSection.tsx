import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CONSULTATION_STANDARDS, SERVICE_CATEGORIES } from '../data/enkonData';

interface ServicesSectionProps {
  onSelectStandard?: (standardLabel: string) => void;
}

const VALID_STANDARDS = new Set<string>(CONSULTATION_STANDARDS);

export function ServicesSection({ onSelectStandard }: ServicesSectionProps) {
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
            Consultancy &amp; certification of all ISO national &amp; international standards.
          </h2>
          <p className="mt-4 text-base text-ink-muted leading-relaxed">
            From quality and safety to information security, food and pharma, environmental
            compliance and product marking — we deliver the certifications, licenses and
            registrations your business needs to win work and grow.
          </p>
        </div>

        {/* 4-Category Structured Executive Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SERVICE_CATEGORIES.map((category, idx) => (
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
              className="card-editorial relative overflow-hidden bg-[#FEF7DC] border border-[#E8D082] hover:border-accent rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
            >
              {/* Subtle top hairline brass accent bar */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-primary via-accent to-navy opacity-90"
              />

              <div>
                <div className="flex items-center justify-between gap-3 text-xs text-[#4A4633] font-mono tabular-nums">
                  <span className="font-semibold text-[#8F6314]">{category.number}</span>
                  <span>
                    {category.id === 'trademark-filing'
                      ? `${category.items.length} Inclusions`
                      : `${category.items.length} Services`}
                  </span>
                </div>

                <h3 className="mt-3 text-2xl font-semibold text-navy leading-snug">
                  {category.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#4A4633]">{category.subtitle}</p>

                <ul className="mt-6 divide-y divide-[#E8D597] border-t border-b border-[#E8D597]">
                  {category.items.map((item) => {
                    const isDirectStandard = VALID_STANDARDS.has(item);
                    return (
                      <li key={item}>
                        {isDirectStandard ? (
                          <button
                            type="button"
                            onClick={() => handleInquire(item, category.title)}
                            className="group w-full py-3 px-2 -mx-2 flex items-center justify-between gap-3 text-left text-sm sm:text-[0.9375rem] text-ink hover:text-primary hover:bg-[#F8EBBD] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-lg"
                          >
                            <span className="font-medium">{item}</span>
                            <ArrowUpRight
                              className="w-4 h-4 text-[#8F6314] group-hover:text-primary shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </button>
                        ) : (
                          <div className="py-2.5 flex items-center justify-between gap-3 text-sm sm:text-[0.9375rem] text-ink">
                            <span>{item}</span>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="mt-6 flex items-center justify-end">
                <button
                  type="button"
                  onClick={() =>
                    handleInquire(
                      category.id === 'trademark-filing'
                        ? 'Trademark Application Filing'
                        : category.items[0],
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
          ))}
        </div>
      </div>
    </section>
  );
}
