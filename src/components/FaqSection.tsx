import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { MUMBAI_FAQS } from '../data/enkonData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(MUMBAI_FAQS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="faq" className="py-20 bg-background border-t border-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-2">
          <span aria-hidden="true" className="h-px w-6 bg-accent" />
          <p className="text-xs font-semibold tracking-wider text-primary uppercase">
            Frequently Asked Questions
          </p>
        </div>
        <h2 className="text-2xl sm:text-3xl font-semibold text-navy text-balance">
          ISO Consultant in Mumbai &mdash; Common Questions
        </h2>
        <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
          Quick answers on timelines, standards, documentation, and local support across Mumbai,
          Thane, Navi Mumbai, and India.
        </p>

        <div className="mt-8 space-y-3">
          {MUMBAI_FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-xl border border-border bg-surface overflow-hidden transition-colors"
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    id={`faq-trigger-${item.id}`}
                    onClick={() => toggleItem(item.id)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer hover:bg-muted/40 transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
                  >
                    <span className="text-sm sm:text-base font-semibold text-navy">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-primary shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={`faq-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${item.id}`}
                  hidden={!isOpen}
                  className="px-5 pb-4 text-sm text-ink-muted leading-relaxed border-t border-border/60 pt-3"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
