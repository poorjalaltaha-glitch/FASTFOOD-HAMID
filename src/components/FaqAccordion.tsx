import { useState } from 'react';
import type { FaqItem } from '../data/hamidData';

interface FaqAccordionProps {
  items: FaqItem[];
  variant?: 'home' | 'page';
}

export function FaqAccordion({ items, variant = 'page' }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className={`flex flex-col ${variant === 'home' ? 'gap-3' : 'gap-3.5'}`}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        const question =
          variant === 'home' && item.homeQuestion ? item.homeQuestion : item.question;
        const answer =
          variant === 'home' && item.homeAnswer ? item.homeAnswer : item.answer;

        return (
          <div
            key={item.id}
            className={`bg-surface-container border border-outline-variant overflow-hidden ${
              variant === 'home' ? 'rounded-lg' : 'rounded-xl'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className={`w-full flex items-center justify-between gap-4 ${
                variant === 'home' ? 'p-5' : 'p-5 md:p-6'
              } text-right hover:bg-surface-container-high transition-colors duration-state-change`}
            >
              <div className="flex items-center gap-3">
                {variant === 'page' && (
                  <span
                    className="material-symbols-outlined text-secondary text-[22px] shrink-0"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                )}
                <span className="font-headline text-title-md text-on-surface">
                  {question}
                </span>
              </div>
              <span
                className={`material-symbols-outlined text-secondary text-[22px] shrink-0 transition-transform duration-state-change ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>

            {isOpen && (
              <div
                className={`${
                  variant === 'home' ? 'px-5 pb-5 pt-1' : 'px-6 pb-6 pt-2'
                } border-t border-outline-variant/50`}
              >
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {answer}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
